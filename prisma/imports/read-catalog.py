import json
import posixpath
import re
import sys
from collections import Counter
from datetime import date
from decimal import Decimal
from xml.etree import ElementTree as ET
from zipfile import ZipFile


MAIN = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
OFFICE_REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
CATALOG = "Каталог"
PRICES = "Прайс (детально)"
AUDIENCE = {"Не указан": None, "Женский": "women", "Мужской": "men", "Унисекс": "unisex"}
CONCENTRATION = {
    "Eau de Parfum": "Парфюмерная вода",
    "Eau de Toilette": "Туалетная вода",
    "Eau de Cologne": "Одеколон",
    "Parfum": "Духи (Parfum)",
    "Extrait de Parfum": "Духи (Extrait de Parfum)",
    "не указана": "Парфюмерия",
}
FORMATS = {"Флакон": "bottle", "Тестер": "tester", "Миниатюра": "miniature",
           "Рефил": "refill", "Отливант": "decant"}


def sheet_paths(workbook):
    relationships = ET.fromstring(workbook.read("xl/_rels/workbook.xml.rels"))
    targets = {rel.get("Id"): rel.get("Target") for rel in relationships}
    content = ET.fromstring(workbook.read("xl/workbook.xml"))
    paths = {}
    for sheet in content.findall(f"{MAIN}sheets/{MAIN}sheet"):
        target = targets[sheet.get(f"{OFFICE_REL}id")]
        paths[sheet.get("name")] = (target[1:] if target.startswith("/")
                                    else posixpath.normpath(posixpath.join("xl", target)))
    return paths


def text_runs(element):
    return "".join(run.text or "" for run in element.iter(f"{MAIN}t"))


def rows(workbook, path, strings, headers):
    with workbook.open(path) as xml:
        sheet_data = None
        header_found = False
        for event, element in ET.iterparse(xml, events=("start", "end")):
            if event == "start" and element.tag == f"{MAIN}sheetData":
                sheet_data = element
            if event != "end" or element.tag != f"{MAIN}row":
                continue
            cells = {}
            for cell in element:
                column = cell.get("r").rstrip("0123456789")
                if column not in "ABCDEFGHIJKL" or len(column) != 1:
                    continue
                kind = cell.get("t", "n")
                value = cell.findtext(f"{MAIN}v", "")
                if cell.find(f"{MAIN}f") is not None or kind == "e":
                    raise ValueError(f"{path}, {cell.get('r')}: формула или ошибка Excel")
                if kind == "inlineStr":
                    value = text_runs(cell)
                if kind == "s":
                    value = strings[int(value)]
                cells[column] = (kind, value.strip())
            number = int(element.get("r"))
            sheet_data.remove(element)
            if not any(value for _, value in cells.values()):
                continue
            if not header_found:
                actual = [cells.get(column, ("", ""))[1] for column in "ABCDEFGHIJKL"]
                for column, header in headers.items():
                    if actual[ord(column) - ord("A")] != header:
                        raise ValueError(f"{path}: ожидался заголовок «{header}» в колонке {column}")
                header_found = True
                continue
            yield number, cells
        if not header_found:
            raise ValueError(f"{path}: отсутствует строка заголовков")


def value(cells, column, kinds):
    kind, text = cells.get(column, ("", ""))
    if kind not in kinds or not text:
        raise ValueError(f"не заполнена колонка {column} или неверный тип ячейки")
    return text


def text(cells, column):
    return value(cells, column, {"inlineStr", "s", "str"})


def positive_decimal(cells, column):
    number = Decimal(value(cells, column, {"n"}))
    if not number.is_finite() or number <= 0:
        raise ValueError(f"{column}: ожидалось положительное число")
    return number


def read_catalog(workbook, paths, strings):
    products = {}
    headers = dict(zip("ABCDEF", ("ID", "Бренд", "Аромат", "Концентрация", "Пол", "Полное название")))
    headers["L"] = "Примечание"
    for row, cells in rows(workbook, paths[CATALOG], strings, headers):
        try:
            source_id, brand, name, concentration, audience, full_name = (text(cells, col) for col in "ABCDEF")
            if not re.fullmatch(r"P[0-9]{5,}", source_id) or source_id in products:
                raise ValueError(f"повтор или неверный ID {source_id}")
            products[source_id] = {
                "source_id": source_id,
                "brand": brand,
                "name": name,
                "full_name": full_name,
                "audience": AUDIENCE[audience],
                "type_label": CONCENTRATION[concentration],
                "import_note": cells.get("L", ("", ""))[1] or None,
                "position": len(products),
                "source_identity": (brand, name, concentration, audience),
            }
        except (ValueError, KeyError) as error:
            raise ValueError(f"«{CATALOG}», строка {row}: {error}") from error
    return products


def read_prices(workbook, paths, strings, products):
    headers = dict(zip("ABCDEFGHIJKL", (
        "ID", "Бренд", "Аромат", "Концентрация", "Пол", "Формат", "Объём, мл",
        "Мин. цена, $", "Поставщик (мин. цена)", "Поставщиков", "Все поставщики", "Дата прайса",
    )))
    variants = []
    seen = set()
    counts = Counter()
    for row, cells in rows(workbook, paths[PRICES], strings, headers):
        try:
            source_id = text(cells, "A")
            if source_id not in products:
                raise ValueError(f"для {source_id} отсутствует карточка")
            identity = tuple(text(cells, col) for col in "BCDE")
            if identity != products[source_id]["source_identity"]:
                raise ValueError(f"для {source_id} данные расходятся с карточкой")
            format_label = text(cells, "F")
            volume = format(positive_decimal(cells, "G"), "f")
            if "." in volume:
                volume = volume.rstrip("0").rstrip(".")
            sku = f"catalog-{source_id.lower()}-{FORMATS[format_label]}-{volume}"
            if sku in seen:
                raise ValueError(f"повтор формата и объёма для {source_id}: {format_label} {volume} мл")
            seen.add(sku)
            suppliers = [entry.strip() for entry in text(cells, "K").split(",")]
            best_supplier = text(cells, "I")
            if len(suppliers) != positive_decimal(cells, "J") or not all(suppliers) or best_supplier not in suppliers:
                raise ValueError(f"для {source_id} не сходится список поставщиков")
            label = f"{volume.replace('.', ',')} мл"
            if format_label != "Флакон":
                label += f" · {format_label.lower()}"
            variants.append({
                "source_id": source_id, "sku": sku, "label": label, "format_label": format_label,
                "volume_ml": volume, "minimum_usd": format(positive_decimal(cells, "H"), "f"),
                "best_supplier": best_supplier, "suppliers": suppliers,
                "price_date": date.fromisoformat(text(cells, "L")).isoformat(),
                "position": counts[source_id],
            })
            counts[source_id] += 1
        except (ArithmeticError, ValueError, KeyError) as error:
            raise ValueError(f"«{PRICES}», строка {row}: {error}") from error
    missing = products.keys() - counts.keys()
    if missing:
        raise ValueError(f"Карточки без вариантов: {len(missing)}, например {min(missing)}")
    return variants


def main(path):
    with ZipFile(path) as workbook:
        paths = sheet_paths(workbook)
        if CATALOG not in paths or PRICES not in paths:
            raise ValueError(f"Нужны листы «{CATALOG}» и «{PRICES}»")
        try:
            strings = [text_runs(item) for item in ET.fromstring(workbook.read("xl/sharedStrings.xml"))]
        except KeyError:
            strings = []
        products = read_catalog(workbook, paths, strings)
        if not products:
            raise ValueError("В листе каталога нет товаров")
        variants = read_prices(workbook, paths, strings, products)
        identities = Counter(tuple(part.casefold() for part in product.pop("source_identity"))
                             for product in products.values())
        json.dump({"products": list(products.values()), "variants": variants,
                   "repeatedIdentities": sum(count - 1 for count in identities.values())},
                  sys.stdout, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    try:
        main(sys.argv[1])
    except (OSError, ValueError, KeyError, ET.ParseError) as error:
        sys.exit(str(error))

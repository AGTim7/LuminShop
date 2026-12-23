import ExcelJS from "exceljs";
import { maxSupplierPriceNameLength } from "@/shared/config";
import type { SupplierPriceOffer } from "@/types";

const sheetName = "Сводный прайс-лист";
const headings = ["Дата", "Поставщик", "Наименование", "Цена,$"];
const maxRows = 250_000;
const maxPriceUsd = 100_000_000;
const serialDateOrigin = Date.UTC(1899, 11, 30);
const dayMs = 86_400_000;

export class SupplierPriceWorkbookError extends Error {}

function cellText(value: ExcelJS.CellValue) {
  if (typeof value === "string") return value.trim();
  if (value && typeof value === "object" && "richText" in value) {
    return value.richText
      .map(({ text }) => text)
      .join("")
      .trim();
  }
  return "";
}

function offerDate(value: ExcelJS.CellValue) {
  const date =
    value instanceof Date
      ? value
      : typeof value === "number" && Number.isInteger(value) && value >= 61
        ? new Date(serialDateOrigin + value * dayMs)
        : typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())
          ? new Date(value.trim())
          : null;
  if (!date || !Number.isFinite(date.getTime()) || date.getUTCFullYear() > 9999) return null;
  const iso = date.toISOString().slice(0, 10);
  return typeof value === "string" && iso !== value.trim() ? null : iso;
}

function readPrice(value: ExcelJS.CellValue) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 && value <= maxPriceUsd
    ? value
    : null;
}

export async function readSupplierPriceWorkbook(file: Buffer) {
  const workbook = new ExcelJS.Workbook();
  try {
    await workbook.xlsx.load(new Uint8Array(file).buffer);
  } catch {
    throw new SupplierPriceWorkbookError("Не удалось прочитать файл .xlsx.");
  }
  const sheet = workbook.getWorksheet(sheetName);
  if (!sheet)
    throw new SupplierPriceWorkbookError(`В Excel нужен лист «${sheetName}» с заголовками.`);
  if (sheet.rowCount > maxRows)
    throw new SupplierPriceWorkbookError("В Excel слишком много строк.");

  const offers: SupplierPriceOffer[] = [];
  let invalidRows = 0;
  let foundHeader = false;
  sheet.eachRow((row) => {
    const values = headings.map((_, index) => row.getCell(index + 1).value);
    if (!foundHeader) {
      if (!headings.every((heading, index) => cellText(values[index]) === heading)) {
        throw new SupplierPriceWorkbookError(
          "Ожидаются колонки «Дата», «Поставщик», «Наименование» и «Цена,$».",
        );
      }
      foundHeader = true;
      return;
    }
    const [dateCell, supplierCell, nameCell, priceCell] = values;
    const supplier = cellText(supplierCell);
    const name = cellText(nameCell);
    const date = offerDate(dateCell);
    const usd = readPrice(priceCell);
    if (
      !date ||
      usd === null ||
      !supplier ||
      supplier.length > maxSupplierPriceNameLength ||
      !name ||
      name.length > maxSupplierPriceNameLength
    ) {
      invalidRows++;
      return;
    }
    offers.push({ supplier, name, date, usd });
  });
  if (!offers.length && !invalidRows) {
    throw new SupplierPriceWorkbookError("В прайсе нет строк с предложениями.");
  }
  return { offers, invalidRows };
}

import Link from "next/link";
import { catalogFilters, publicDirectories } from "@/shared/data";
import { compareRussianNames, firstParam } from "@/shared/lib";
import type { CatalogFilterOption, CatalogScope, DirectoryEntry, Query } from "@/types";
import { SearchableFilter } from "@/shared/components/catalog/client";

const noteOptions = [
  { value: "", label: "Все ноты" },
  ...publicDirectories.notes.map(([, name]) => ({ value: name, label: name })),
];

const productFields = [
  ["type", "Тип"],
  ["volume", "Объём"],
  ["feature", "Особенности флакона"],
] as const;

function NativeFilter({
  name,
  label,
  value,
}: {
  name: keyof typeof catalogFilters;
  label: string;
  value: string;
}) {
  return (
    <label className="filter-field">
      <span>{label}</span>
      <select name={name} defaultValue={value}>
        {catalogFilters[name].map(([value, title]) => (
          <option value={value} key={value}>
            {title}
          </option>
        ))}
      </select>
    </label>
  );
}

function includeSelected(options: CatalogFilterOption[], value: string, label = value) {
  return options.some((option) => option.value === value)
    ? options
    : [...options, { value, label }];
}

export function CatalogFields({
  path,
  query,
  scope,
  brands,
}: {
  path: string;
  query: Query;
  scope?: CatalogScope;
  brands: DirectoryEntry[];
}) {
  const brand = scope?.brand ?? firstParam(query.brand);
  const note = firstParam(query.note);
  const brandOptions = [
    { value: "", label: "Все бренды" },
    ...brands
      .toSorted((a, b) => compareRussianNames(a.name, b.name))
      .map(({ slug, name }) => ({ value: slug, label: name })),
  ];
  const brandLabel = publicDirectories.brands.find(([slug]) => slug === brand)?.[1] ?? brand;

  return (
    <>
      <div className="filter-heading">
        Фильтры
        <Link className="filter-reset" href={path}>
          Сбросить
        </Link>
      </div>
      <label className="filter-field">
        <span>Поиск в разделе</span>
        <input
          type="search"
          name="q"
          defaultValue={firstParam(query.q)}
          placeholder="Аромат, бренд или нота"
        />
      </label>
      <NativeFilter
        name="gender"
        label="Для кого"
        value={scope?.audience ?? firstParam(query.gender)}
      />
      <SearchableFilter
        key={"brand:" + brand}
        name="brand"
        label="Бренд"
        placeholder="Найти бренд"
        options={includeSelected(brandOptions, brand, brandLabel)}
        defaultValue={brand}
      />
      {productFields.map(([name, label]) => (
        <NativeFilter key={name} name={name} label={label} value={firstParam(query[name])} />
      ))}
      <SearchableFilter
        key={"note:" + note}
        name="note"
        label="Ноты"
        placeholder="Найти ноту"
        options={includeSelected(noteOptions, note)}
        defaultValue={note}
      />
      <fieldset>
        <legend>Цена, ₽</legend>
        <div className="filter-pair">
          <input
            type="number"
            min="0"
            name="min"
            defaultValue={firstParam(query.min)}
            placeholder="От"
            aria-label="Цена от"
          />
          <input
            type="number"
            min="0"
            name="max"
            defaultValue={firstParam(query.max)}
            placeholder="До"
            aria-label="Цена до"
          />
        </div>
      </fieldset>
      <button type="submit" className="btn full">
        Показать товары
      </button>
      <p className="small muted filter-disclaimer">
        Цены указаны в рублях. Наличие и срок отправки подтверждаются перед заказом.
      </p>
    </>
  );
}

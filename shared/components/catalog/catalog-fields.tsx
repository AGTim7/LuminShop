import Link from "next/link";
import fixedOptions from "@/shared/data/catalog-filters.json";
import directory from "@/shared/data/public-directories.json";
import { firstParam } from "@/shared/lib/format";
import type { Query } from "@/types/models";
import type { CatalogScope } from "@/services/catalog.server";

const options = {
  ...fixedOptions,
  brand: [["", "Все бренды"], ...directory.brands],
  note: [["", "Все"], ...directory.notes.map(([, name]) => [name, name])],
};

const fields = [
  ["gender", "Для кого"], ["brand", "Бренд"], ["type", "Тип"], ["volume", "Объём"],
  ["feature", "Особенности флакона"], ["note", "Ноты"],
] as const;

export function CatalogFields({ path, query, scope }: { path: string; query: Query; scope?: CatalogScope }) {
  const selected: Query = { ...query, ...(scope?.audience && { gender: scope.audience }), ...(scope?.brand && { brand: scope.brand }) };

  return <>
    <div className="filter-heading">Фильтры<Link className="filter-reset" href={path}>Сбросить</Link></div>
    <label className="filter-field">
      <span>Поиск в разделе</span>
      <input type="search" name="q" defaultValue={firstParam(query.q)} placeholder="Аромат, бренд или нота" />
    </label>
    {fields.map(([name, label]) => <label className="filter-field" key={name}>
      <span>{label}</span>
      <select name={name} defaultValue={firstParam(selected[name])}>
        {options[name].map(([value, title]) => <option value={value} key={value}>{title}</option>)}
      </select>
    </label>)}
    <fieldset>
      <legend>Цена, ₽</legend>
      <div className="filter-pair">
        <input type="number" min="0" name="min" defaultValue={firstParam(query.min)} placeholder="От" aria-label="Цена от" />
        <input type="number" min="0" name="max" defaultValue={firstParam(query.max)} placeholder="До" aria-label="Цена до" />
      </div>
    </fieldset>
    <button type="submit" className="btn full">Показать товары</button>
    <p className="small muted filter-disclaimer">Цены указаны в рублях. Наличие и срок отправки подтверждаются перед заказом.</p>
  </>;
}

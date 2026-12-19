"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "react-hot-toast";
import { useShop } from "@/shared/store/shop";
import { brandPath, normalize } from "@/shared/lib/format";
import { catalogSearchTerms, matchesCatalogSearch } from "@/shared/lib/catalog-search";
import { HeartIcon, SearchIcon } from "@/shared/components/ui/storefront-icons";

type Brand = { slug: string; name: string; count: number };

const categories = [
  ["", "Все"], ["favorite", "Любимые"], ["popular", "Популярные"],
  ["elite", "Элитные"], ["selective", "Селективные"], ["oriental", "Восточные"],
];
const numberFormat = new Intl.NumberFormat("ru-RU");
const alphabet = new Intl.Collator("ru", { numeric: true, sensitivity: "base" });

export function BrandDirectory({ category, brands }: { category: string; brands: Brand[] }) {
  const [query, setQuery] = useState("");
  const favorites = useShop(state => state.favoriteBrands);
  const toggle = useShop(state => state.toggleBrand);
  const favoriteSlugs = new Set(favorites);
  const terms = catalogSearchTerms(query);
  const visible = brands.filter(brand =>
    matchesCatalogSearch(normalize(brand.name), terms) && (category !== "favorite" || favoriteSlugs.has(brand.slug)),
  ).sort((a, b) => alphabet.compare(a.name, b.name));
  const groups = new Map<string, Brand[]>();
  for (const brand of visible) {
    const first = brand.name.normalize("NFD").match(/[\p{L}\p{N}]/u)?.[0] ?? "#";
    const letter = /\p{N}/u.test(first) ? "0–9" : first.toLocaleUpperCase("ru");
    const entries = groups.get(letter) ?? [];
    entries.push(brand);
    groups.set(letter, entries);
  }
  const sections = [...groups].sort(([a], [b]) => alphabet.compare(a, b));

  return <>
    <nav className="collection-tabs brand-tabs" aria-label="Категории брендов">
      {categories.map(([id, title]) => <Link key={id}
        href={id ? "/brands/?category=" + id : "/brands/"} aria-current={category === id ? "page" : undefined}>{title}</Link>)}
    </nav>
    <div className="directory-toolbar">
      <label className="directory-search">
        <SearchIcon />
        <input id="brand-search" type="search" value={query} onChange={event => setQuery(event.target.value)} aria-label="Найти бренд" placeholder="Найти бренд" />
      </label>
      <span className="small muted" id="brand-count">{`${numberFormat.format(visible.length)} брендов`}</span>
    </div>
    <nav className="alphabet" aria-label="Алфавит брендов">
      {sections.map(([letter]) => <a key={letter} href={"#brand-letter-" + encodeURIComponent(letter)}>{letter}</a>)}
    </nav>
    <div className="brand-directory" data-brand-category={category}>
      {sections.map(([letter, entries]) => <section key={letter} className="brand-letter-group" id={"brand-letter-" + letter}>
        <h2>{letter}</h2>
        <div>{entries.map(brand => <div key={brand.slug} className="brand-entry" data-brand-name={brand.name} data-brand-id={brand.slug}>
          <Link href={brandPath(brand.slug)} prefetch={false}>{brand.name}<small>{numberFormat.format(brand.count)}</small></Link>
          <button type="button" className="icon-btn favorite" data-favorite-brand={brand.slug}
            aria-pressed={favoriteSlugs.has(brand.slug)} aria-label={"В любимые бренды: " + brand.name}
            onClick={() => {
              const selected = favoriteSlugs.has(brand.slug);
              toggle(brand.slug);
              toast.success(selected ? "Бренд удалён из любимых" : "Бренд добавлен в любимые", { id: "favorite-brand" });
            }}><HeartIcon /></button>
        </div>)}</div>
      </section>)}
    </div>
    {!visible.length && <div className="catalog-empty" id="brand-empty">
      {terms.length > 0 ? <><h2>Бренд не найден</h2><p>Попробуйте другое название.</p></>
        : <h2>{category === "favorite" ? "Пока нет любимых брендов" : "В этой подборке пока нет брендов"}</h2>}
    </div>}
  </>;
}

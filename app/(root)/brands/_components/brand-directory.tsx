"use client";

import { useState } from "react";
import Link from "next/link";
import { useShop } from "@/shared/store/shop";
import { normalize } from "@/shared/lib/format";
import { HeartIcon, SearchIcon } from "@/shared/components/ui/storefront-icons";

type BrandGroup = {
  id: string;
  label: string;
  entries: { slug: string; name: string; href: string; count: string }[];
};

const categories = [
  ["", "Все"], ["favorite", "Любимые"], ["popular", "Популярные"],
  ["elite", "Элитные"], ["selective", "Селективные"], ["oriental", "Восточные"],
];
const numberFormat = new Intl.NumberFormat("ru-RU");

export function BrandDirectory({ category, groups }: { category: string; groups: BrandGroup[] }) {
  const [query, setQuery] = useState("");
  const favorites = useShop(state => state.favoriteBrands);
  const toggle = useShop(state => state.toggleBrand);
  const favoriteSlugs = new Set(favorites);
  const term = normalize(query);
  const visible = groups.map(group => ({
    ...group,
    entries: group.entries.filter(brand =>
      normalize(brand.name).includes(term) && (category !== "favorite" || favoriteSlugs.has(brand.slug))),
  }));
  const count = visible.reduce((total, group) => total + group.entries.length, 0);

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
      <span className="small muted" id="brand-count">{`${numberFormat.format(count)} брендов`}</span>
    </div>
    <nav className="alphabet" aria-label="Алфавит брендов">
      {visible.map(group => <a key={group.id} href={"#" + encodeURIComponent(group.id)} className={group.entries.length ? undefined : "is-muted"}>{group.label}</a>)}
    </nav>
    <div className="brand-directory" data-brand-category={category}>
      {visible.map(group => <section key={group.id} className="brand-letter-group" id={group.id} hidden={!group.entries.length}>
        <h2>{group.label}</h2>
        <div>{group.entries.map(brand => <div key={brand.slug} className="brand-entry" data-brand-name={brand.name} data-brand-id={brand.slug}>
          <Link href={brand.href} prefetch={false}>{brand.name}<small>{brand.count}</small></Link>
          <button type="button" className="icon-btn favorite" data-favorite-brand={brand.slug}
            aria-pressed={favoriteSlugs.has(brand.slug)} aria-label={"В любимые бренды: " + brand.name}
            onClick={() => toggle(brand.slug)}><HeartIcon /></button>
        </div>)}</div>
      </section>)}
    </div>
    <div className="catalog-empty" id="brand-empty" hidden={count > 0}><h2>Бренд не найден</h2><p>Попробуйте другое название.</p></div>
  </>;
}

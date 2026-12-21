"use client";

import Link from "next/link";
import { HeartIcon, SearchIcon } from "@/shared/components/ui/storefront-icons";
import { brandCategories } from "@/shared/config";
import { useBrandDirectory } from "@/shared/hooks";
import { brandPath, formatNumber } from "@/shared/lib";
import type { BrandDirectoryEntry } from "@/types";

export function BrandDirectory({
  category,
  brands,
}: {
  category: string;
  brands: BrandDirectoryEntry[];
}) {
  const { query, setQuery, sections, count, hasSearch, favoriteSlugs, toggleFavorite } =
    useBrandDirectory(brands, category);

  return (
    <>
      <nav className="collection-tabs brand-tabs" aria-label="Категории брендов">
        {brandCategories.map(([id, title]) => (
          <Link
            key={id}
            href={id ? "/brands/?category=" + id : "/brands/"}
            aria-current={category === id ? "page" : undefined}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className="directory-toolbar">
        <label className="directory-search">
          <SearchIcon />
          <input
            id="brand-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Найти бренд"
            placeholder="Найти бренд"
          />
        </label>
        <span className="small muted" id="brand-count">{`${formatNumber(count)} брендов`}</span>
      </div>
      <nav className="alphabet" aria-label="Алфавит брендов">
        {sections.map(([letter]) => (
          <a key={letter} href={"#brand-letter-" + encodeURIComponent(letter)}>
            {letter}
          </a>
        ))}
      </nav>
      <div className="brand-directory" data-brand-category={category}>
        {sections.map(([letter, entries]) => (
          <section key={letter} className="brand-letter-group" id={"brand-letter-" + letter}>
            <h2>{letter}</h2>
            <div>
              {entries.map((brand) => (
                <div
                  key={brand.slug}
                  className="brand-entry"
                  data-brand-name={brand.name}
                  data-brand-id={brand.slug}
                >
                  <Link href={brandPath(brand.slug)} prefetch={false}>
                    {brand.name}
                    <small>{formatNumber(brand.count)}</small>
                  </Link>
                  <button
                    type="button"
                    className="icon-btn favorite"
                    data-favorite-brand={brand.slug}
                    aria-pressed={favoriteSlugs.has(brand.slug)}
                    aria-label={"В любимые бренды: " + brand.name}
                    onClick={() => toggleFavorite(brand.slug)}
                  >
                    <HeartIcon />
                  </button>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      {!count && (
        <div className="catalog-empty" id="brand-empty">
          {hasSearch ? (
            <>
              <h2>Бренд не найден</h2>
              <p>Попробуйте другое название.</p>
            </>
          ) : (
            <h2>
              {category === "favorite"
                ? "Пока нет любимых брендов"
                : "В этой подборке пока нет брендов"}
            </h2>
          )}
        </div>
      )}
    </>
  );
}

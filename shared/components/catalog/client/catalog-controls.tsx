"use client";

import { useState, type ReactNode } from "react";

export function CatalogLayout({
  path,
  fields,
  children,
}: {
  path: string;
  fields: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className="filter-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="filters"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 17h16M8 4v6M16 14v6" />
        </svg>
        Фильтры
      </button>
      <div className="catalog-layout">
        <form id="filters" className={open ? "filters open" : "filters"} action={path} method="get">
          {fields}
        </form>
        {children}
      </div>
    </>
  );
}

export function CatalogSort({ value }: { value: string }) {
  return (
    <label>
      <span className="sr-only">Сортировка</span>
      <select
        id="sort"
        name="sort"
        form="filters"
        defaultValue={value || "popular"}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <option value="popular">По популярности</option>
        <option value="price-asc">Сначала дешевле</option>
        <option value="price-desc">Сначала дороже</option>
        <option value="name">По названию</option>
        <option value="new">Сначала новинки</option>
      </select>
    </label>
  );
}

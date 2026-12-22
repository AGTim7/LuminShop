"use client";

import { useState } from "react";
import Link from "next/link";
import { formatProductCount, normalize } from "@/shared/lib";
import { SearchIcon } from "@/shared/components/ui/storefront-icons";

export function SearchableDirectory({
  entries,
}: {
  entries: { name: string; href: string; count: string }[];
}) {
  const [query, setQuery] = useState<string>();
  const term = normalize(query ?? "");
  const matches = term ? entries.filter((entry) => normalize(entry.name).includes(term)) : entries;

  return (
    <>
      <label className="directory-search">
        <SearchIcon />
        <input
          data-directory-search=""
          type="search"
          value={query ?? ""}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Найти в справочнике"
          placeholder="Начните вводить название"
        />
      </label>
      <div className="directory-grid">
        {matches.map((entry) => (
          <Link
            className="directory-item"
            key={entry.href}
            href={entry.href}
            data-directory-name={entry.name}
            prefetch={false}
          >
            <h2>{entry.name}</h2>
            <span>{formatProductCount(Number(entry.count.replace(/\D/g, "")))}</span>
          </Link>
        ))}
      </div>
      <p className="directory-empty" hidden={query === undefined || matches.length > 0}>
        Ничего не найдено. Попробуйте другое название.
      </p>
    </>
  );
}

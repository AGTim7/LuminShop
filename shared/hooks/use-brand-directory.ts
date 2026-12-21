"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { catalogSearchTerms, compareRussianNames, filterCatalogEntries } from "@/shared/lib";
import { useShop } from "@/shared/store/shop";
import type { BrandDirectoryEntry } from "@/types";

export function useBrandDirectory(brands: BrandDirectoryEntry[], category: string) {
  const [query, setQuery] = useState("");
  const favorites = useShop((state) => state.favoriteBrands);
  const toggle = useShop((state) => state.toggleBrand);
  const favoriteSlugs = new Set(favorites);
  const terms = catalogSearchTerms(query);
  const visible = filterCatalogEntries(brands, terms, (brand) => brand.name)
    .filter((brand) => category !== "favorite" || favoriteSlugs.has(brand.slug))
    .toSorted((a, b) => compareRussianNames(a.name, b.name));
  const groups = new Map<string, BrandDirectoryEntry[]>();
  for (const brand of visible) {
    const first = brand.name.normalize("NFD").match(/[\p{L}\p{N}]/u)?.[0] ?? "#";
    const letter = /\p{N}/u.test(first) ? "0–9" : first.toLocaleUpperCase("ru");
    const entries = groups.get(letter) ?? [];
    entries.push(brand);
    groups.set(letter, entries);
  }
  const sections = [...groups].sort(([a], [b]) => compareRussianNames(a, b));

  function toggleFavorite(slug: string) {
    const selected = favoriteSlugs.has(slug);
    toggle(slug);
    toast.success(selected ? "Бренд удалён из любимых" : "Бренд добавлен в любимые", {
      id: "favorite-brand",
    });
  }

  return {
    query,
    setQuery,
    sections,
    count: visible.length,
    hasSearch: terms.length > 0,
    favoriteSlugs,
    toggleFavorite,
  };
}

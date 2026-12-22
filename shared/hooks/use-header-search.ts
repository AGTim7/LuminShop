"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { catalogSearch } from "@/shared/config";
import type { Product } from "@/types";

type Suggestion = Pick<Product, "id" | "url" | "name" | "brand" | "image">;
type SearchResult = { query: string; products: Suggestion[]; failed?: boolean };

export function useHeaderSearch() {
  const dialogId = useId();
  const titleId = useId();
  const panelId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<SearchResult>();
  const query = value.trim();
  const showResults = query.length >= catalogSearch.minQueryLength;
  const current = result?.query === query ? result : undefined;
  const products = current?.products ?? [];
  const catalogHref = "/catalog/?" + new URLSearchParams({ q: query });

  useEffect(() => {
    if (!open || !showResults) return;

    const request = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/products/search/?" + new URLSearchParams({ query }), {
          signal: request.signal,
        });
        if (!response.ok) throw new Error("Search request failed");
        const matches: Suggestion[] = await response.json();
        if (!request.signal.aborted)
          setResult({ query, products: matches.slice(0, catalogSearch.visibleSuggestions) });
      } catch {
        if (!request.signal.aborted) setResult({ query, products: [], failed: true });
      }
    }, catalogSearch.debounceMs);

    return () => {
      window.clearTimeout(timer);
      request.abort();
    };
  }, [open, query, showResults]);

  function showSearch() {
    dialog.current?.showModal();
    setOpen(true);
    field.current?.focus();
  }

  function closeSearch() {
    dialog.current?.close();
    setOpen(false);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeSearch();
      return;
    }
    if (!showResults) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    const index = links.findIndex((link) => link === event.target);
    if (!links.length || (index === -1 && event.target !== field.current)) return;
    event.preventDefault();
    if (event.key === "ArrowDown") links[Math.min(index + 1, links.length - 1)].focus();
    else if (index === 0) field.current?.focus();
    else links[index < 0 ? links.length - 1 : index - 1].focus();
  }

  const message = !current
    ? "Ищем ароматы…"
    : current.failed
      ? "Не удалось загрузить подсказки."
      : products.length === 0
        ? "Совпадений пока нет."
        : "";

  return {
    dialogId,
    titleId,
    panelId,
    dialog,
    field,
    panel,
    value,
    setValue,
    maxLength: catalogSearch.maxQueryLength,
    showResults,
    products,
    catalogHref,
    query,
    message,
    showSearch,
    closeSearch,
    handleKeys,
    onClose: () => setOpen(false),
  };
}

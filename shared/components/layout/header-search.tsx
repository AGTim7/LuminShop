"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { SearchIcon } from "@/shared/components/ui/storefront-icons";
import type { Product } from "@/types/models";

type Suggestion = Pick<Product, "id" | "url" | "name" | "brand" | "image">;
type SearchResult = { query: string; products: Suggestion[]; failed?: boolean };

export function HeaderSearch() {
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
  const showResults = query.length >= 2;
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
        if (!request.signal.aborted) setResult({ query, products: matches.slice(0, 4) });
      } catch {
        if (!request.signal.aborted) setResult({ query, products: [], failed: true });
      }
    }, 220);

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
    if (!showResults || event.nativeEvent.isComposing) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(panel.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    const index = links.findIndex(link => link === event.target);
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
      : products.length === 0 ? "Совпадений пока нет." : "";

  return (
    <>
      <button className="icon-btn header-search-trigger" type="button" aria-label="Открыть поиск"
        aria-haspopup="dialog" aria-controls={dialogId} onClick={showSearch}><SearchIcon /></button>
      <dialog ref={dialog} className="header-search-dialog" id={dialogId} aria-labelledby={titleId}
        onClose={() => setOpen(false)} onKeyDown={handleKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeSearch();
        }}>
        <div className="header-search-content">
          <div className="header-search-heading">
            <h2 id={titleId}>Поиск по каталогу</h2>
            <button type="button" className="icon-btn header-search-close" aria-label="Закрыть поиск"
              onClick={closeSearch}><span aria-hidden="true">×</span></button>
          </div>
          <form className="header-search-form" action="/catalog/" role="search"
            onSubmit={(event) => {
              if (!query) event.preventDefault();
              else closeSearch();
            }}>
            <input ref={field} type="search" name="q" value={value} autoComplete="off" maxLength={120}
              aria-label="Аромат, бренд или нота" aria-controls={showResults ? panelId : undefined}
              placeholder="Аромат, бренд или нота" onChange={(event) => setValue(event.target.value)} />
            <button className="icon-btn" type="submit" aria-label="Найти"><SearchIcon /></button>
          </form>
          {showResults && (
            <div ref={panel} className="header-search-panel" id={panelId}>
              <p role="status" className={message ? "header-search-message" : "tw:sr-only"}>
                {message || `Товаров в подсказках: ${products.length}`}
              </p>
              {products.length > 0 && (
                <ul className="header-search-results" aria-label="Подходящие ароматы">
                  {products.map(product => (
                    <li key={product.id}>
                      <Link href={product.url} prefetch={false} onClick={closeSearch}>
                        <span className="header-search-thumbnail">
                          {/* eslint-disable-next-line @next/next/no-img-element -- Catalog photos can come from the private photo route or remote URLs. */}
                          <img src={product.image} alt="" width={54} height={58} />
                        </span>
                        <span className="header-search-product">
                          <span className="header-search-brand">{product.brand}</span>
                          <span>{product.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link className="header-search-all" href={catalogHref} prefetch={false} onClick={closeSearch}>
                Все результаты <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

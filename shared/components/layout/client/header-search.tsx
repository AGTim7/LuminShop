"use client";

import Link from "next/link";
import { SearchIcon } from "@/shared/components/ui/storefront-icons";
import { useHeaderSearch } from "@/shared/hooks";

export function HeaderSearch() {
  const {
    dialogId,
    titleId,
    panelId,
    dialog,
    field,
    panel,
    value,
    setValue,
    maxLength,
    showResults,
    products,
    catalogHref,
    query,
    message,
    showSearch,
    closeSearch,
    handleKeys,
    onClose,
  } = useHeaderSearch();

  return (
    <>
      <button
        className="icon-btn header-search-trigger"
        type="button"
        aria-label="Открыть поиск"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        onClick={showSearch}
      >
        <SearchIcon />
      </button>
      <dialog
        ref={dialog}
        className="header-search-dialog tw:bg-shop-surface tw:text-shop-ink"
        id={dialogId}
        aria-labelledby={titleId}
        onClose={onClose}
        onKeyDown={handleKeys}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeSearch();
        }}
      >
        <div className="header-search-content">
          <div className="header-search-heading">
            <h2 id={titleId}>Поиск по каталогу</h2>
            <button
              type="button"
              className="icon-btn header-search-close"
              aria-label="Закрыть поиск"
              onClick={closeSearch}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <form
            className="header-search-form"
            action="/catalog/"
            role="search"
            onSubmit={(event) => {
              if (!query) event.preventDefault();
              else closeSearch();
            }}
          >
            <input
              ref={field}
              type="search"
              name="q"
              value={value}
              autoComplete="off"
              maxLength={maxLength}
              aria-label="Аромат, бренд или нота"
              aria-controls={showResults ? panelId : undefined}
              placeholder="Аромат, бренд или нота"
              onChange={(event) => setValue(event.target.value)}
            />
            <button className="icon-btn" type="submit" aria-label="Найти">
              <SearchIcon />
            </button>
          </form>
          {showResults && (
            <div ref={panel} className="header-search-panel" id={panelId}>
              <p role="status" className={message ? "header-search-message" : "tw:sr-only"}>
                {message || `Товаров в подсказках: ${products.length}`}
              </p>
              {products.length > 0 && (
                <ul className="header-search-results" aria-label="Подходящие ароматы">
                  {products.map((product) => (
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
              <Link
                className="header-search-all"
                href={catalogHref}
                prefetch={false}
                onClick={closeSearch}
              >
                Все результаты <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

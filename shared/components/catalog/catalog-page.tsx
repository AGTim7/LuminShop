import { formatNumber, firstParam } from "@/shared/lib";
import { Fragment } from "react";
import Link from "next/link";
import { catalog, filterCatalog } from "@/services";
import type { CatalogScope, Query } from "@/types";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { CatalogLayout, CatalogSort } from "@/shared/components/catalog/client";
import { CatalogFields } from "./catalog-fields";
import { ProductCards } from "./product-card";

const perfumeTabs = [
  ["/perfume/", "Все"],
  ["/perfume/women/", "Женские"],
  ["/perfume/men/", "Мужские"],
  ["/perfume/men-woman/", "Унисекс"],
];

function pageNumbers(current: number, last: number) {
  if (last <= 7) return Array.from({ length: last }, (_, index) => index + 1);
  const start = Math.max(2, Math.min(current - 1, last - 3));
  const end = Math.min(last - 1, Math.max(current + 1, 4));
  return [
    1,
    ...Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => start + index),
    last,
  ];
}

export async function CatalogPage({
  title,
  path,
  query,
  scope,
}: {
  title: string;
  path: string;
  query: Query;
  scope?: CatalogScope;
}) {
  const [{ products, offerSkus, total, page, pageCount }, brands] = await Promise.all([
    filterCatalog(query, scope),
    catalog.brands(),
  ]);
  const pageParams = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    const first = firstParam(value);
    if (name !== "page" && first) pageParams.set(name, first);
  }
  const pages = pageNumbers(page, pageCount);

  return (
    <main id="main">
      <div className="wrap" data-catalog="" data-base-path={path}>
        <Breadcrumbs current={title} />
        <div className="page-head">
          <div>
            <p className="eyebrow">Lumin · Коллекция</p>
            <h1>{title}</h1>
            <p>Парфюмерия из ассортимента Lumin. Выбирайте бренд, концентрацию и объём.</p>
          </div>
        </div>
        {perfumeTabs.some(([href]) => href === path) && (
          <nav className="category-tabs" aria-label="Разделы Парфюмерия">
            {perfumeTabs.map(([href, label]) => (
              <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>
        )}
        <CatalogLayout
          path={path}
          fields={<CatalogFields path={path} query={query} scope={scope} brands={brands} />}
        >
          <div className="catalog-products">
            <div className="catalog-toolbar">
              <span id="result-count" role="status">{`${formatNumber(total)} товаров`}</span>
              <CatalogSort value={firstParam(query.sort)} />
            </div>
            <div className="product-grid" id="catalog-grid">
              <ProductCards products={products} offerSkus={offerSkus} />
            </div>
            {!products.length && (
              <div className="catalog-empty">
                <h2>Пока ничего не нашлось</h2>
                <p>Попробуйте другое название или уберите часть фильтров.</p>
                <Link className="btn outline" href={path}>
                  Сбросить фильтры
                </Link>
              </div>
            )}
            {pageCount > 1 && (
              <nav className="pagination" aria-label="Страницы каталога">
                {pages.map((number, index) => {
                  const params = new URLSearchParams(pageParams);
                  if (number > 1) params.set("page", String(number));
                  const search = params.toString();
                  return (
                    <Fragment key={number}>
                      {index > 0 && number - pages[index - 1] > 1 && (
                        <span aria-hidden="true">…</span>
                      )}
                      <Link
                        href={search ? path + "?" + search : path}
                        aria-current={page === number ? "page" : undefined}
                        prefetch={false}
                      >
                        {number}
                      </Link>
                    </Fragment>
                  );
                })}
              </nav>
            )}
          </div>
        </CatalogLayout>
      </div>
    </main>
  );
}

import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { AdminProductPhoto, SupplierPriceImportDialog } from "@/shared/components/admin";
import { adminPhotoSrc, listAdminProducts } from "@/services";
import { firstParam } from "@/shared/lib";
import type { Query } from "@/types";

export default async function CatalogPage({ searchParams }: { searchParams: Promise<Query> }) {
  const params = await searchParams;
  const search = firstParam(params.q).slice(0, 120);
  const status = firstParam(params.status);
  const photo = firstParam(params.photo);
  const price = firstParam(params.price);
  const requestedPage = Number(firstParam(params.page));
  const result = await listAdminProducts({
    search,
    status,
    photo,
    price,
    page: Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1,
  });

  function pageHref(page: number) {
    const query = new URLSearchParams({ page: page.toString() });
    if (search) query.set("q", search);
    if (status) query.set("status", status);
    if (photo) query.set("photo", photo);
    if (price) query.set("price", price);
    return "/admin/catalog/?" + query;
  }

  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>Каталог</h1>
          {result && <p>Найдено товаров · {result.total.toLocaleString("ru-RU")}</p>}
        </div>
        {result && (
          <div className="tw:flex tw:flex-wrap tw:gap-2">
            <SupplierPriceImportDialog />
            <Link href="/admin/catalog/new/" className="admin-button">
              <Plus aria-hidden="true" /> Добавить товар
            </Link>
          </div>
        )}
      </header>
      {!result ? (
        <section className="admin-panel">
          <p>Для управления каталогом подключите PostgreSQL.</p>
        </section>
      ) : (
        <>
          <form
            className="admin-toolbar admin-catalog-filters"
            action="/admin/catalog/"
            method="get"
            role="search"
          >
            <label className="admin-field">
              Поиск
              <input
                type="search"
                name="q"
                maxLength={120}
                defaultValue={search}
                placeholder="Товар, бренд или SKU"
              />
            </label>
            <label className="admin-field">
              Публикация
              <select name="status" defaultValue={status}>
                <option value="">Все товары</option>
                <option value="published">Опубликованные</option>
                <option value="draft">Снятые с витрины</option>
              </select>
            </label>
            <label className="admin-field">
              Фотографии
              <select name="photo" defaultValue={photo}>
                <option value="">Все</option>
                <option value="missing">Нет фото</option>
              </select>
            </label>
            <label className="admin-field">
              Цены
              <select name="price" defaultValue={price}>
                <option value="">Все</option>
                <option value="missing">Есть варианты без цены</option>
              </select>
            </label>
            <button className="admin-button" type="submit">
              <Search aria-hidden="true" /> Найти
            </button>
            {(search || status || photo || price) && (
              <Link href="/admin/catalog/" className="admin-button admin-button-secondary">
                Сбросить
              </Link>
            )}
          </form>
          <section
            className={result.products.length ? "admin-catalog" : "admin-panel"}
            aria-label="Товары"
          >
            {result.products.length ? (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th scope="col">Товар</th>
                      <th scope="col">Бренд</th>
                      <th scope="col">Варианты</th>
                      <th scope="col">Статус</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.products.map((product) => {
                      const src = adminPhotoSrc(product);
                      return (
                        <tr key={product.id.toString()}>
                          <th scope="row">
                            <Link
                              className="admin-product-link"
                              prefetch={false}
                              href={`/admin/catalog/${product.id}/`}
                            >
                              <AdminProductPhoto src={src} />
                              <span>{product.name}</span>
                            </Link>
                          </th>
                          <td>{product.brand.name}</td>
                          <td>
                            <span className="admin-mobile-label">Вариантов · </span>
                            {product._count.variants}
                          </td>
                          <td>
                            <span className="admin-publication" data-live={product.isPublished}>
                              {product.isPublished ? "Опубликован" : "Снят с витрины"}
                            </span>
                            {!src && <span className="admin-muted"> · Без фото</span>}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <p>По выбранным условиям товаров нет.</p>
            )}
          </section>
          {result.pageCount > 1 && (
            <nav className="admin-pagination" aria-label="Страницы каталога">
              {result.page > 1 && (
                <Link
                  className="admin-button admin-button-secondary"
                  href={pageHref(result.page - 1)}
                >
                  Назад
                </Link>
              )}
              <span className="admin-muted">
                {result.page} из {result.pageCount}
              </span>
              {result.page < result.pageCount && (
                <Link
                  className="admin-button admin-button-secondary"
                  href={pageHref(result.page + 1)}
                >
                  Дальше
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </>
  );
}

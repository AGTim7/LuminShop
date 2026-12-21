"use client";

import { useActionState } from "react";
import { productFlagLabels } from "@/shared/config";
import { ProductNotes } from "./product-notes";
import type { AdminCatalogOption, CatalogFormAction } from "@/types";

type ProductFields = {
  slug: string;
  name: string;
  brandId: string;
  audience: string;
  typeLabel: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  flags: string;
  notes: string;
  isPublished: boolean;
};

export function ProductForm({
  action,
  brands,
  notes,
  product,
  privatePhoto,
}: {
  action: CatalogFormAction;
  brands: AdminCatalogOption[];
  notes: AdminCatalogOption[];
  product?: ProductFields;
  privatePhoto?: boolean;
}) {
  const [state, submit, pending] = useActionState(action, {});
  const fields = state.fields;
  const selectedFlags = (fields?.flags ?? product?.flags ?? "").split(",");
  const published = fields ? fields.isPublished === "on" : product?.isPublished;

  return (
    <form action={submit} key={JSON.stringify(state)} className="admin-stack">
      {state.error && (
        <p className="admin-danger" role="alert">
          {state.error}
        </p>
      )}
      <section className="admin-panel admin-stack">
        <h2>Карточка товара</h2>
        <div className="admin-grid">
          <label className="admin-field">
            Название
            <input
              name="name"
              required
              maxLength={160}
              defaultValue={fields?.name ?? product?.name}
            />
          </label>
          <label className="admin-field">
            Адрес карточки
            {product ? (
              <input value={product.slug} readOnly />
            ) : (
              <input
                name="slug"
                required
                maxLength={100}
                pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                defaultValue={fields?.slug}
                placeholder="liquid-brun-edp"
              />
            )}
          </label>
          <label className="admin-field">
            Бренд
            <select
              name="brandId"
              defaultValue={fields?.brandId ?? product?.brandId ?? ""}
              required={Boolean(product)}
            >
              <option value="">Выберите бренд</option>
              {brands.map((brand) => (
                <option value={brand.id} key={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </label>
          <label className="admin-field">
            Для кого
            <select name="audience" defaultValue={fields?.audience ?? product?.audience ?? ""}>
              <option value="">Не указано</option>
              <option value="women">Для неё</option>
              <option value="men">Для него</option>
              <option value="unisex">Унисекс</option>
            </select>
          </label>
          <label className="admin-field">
            Тип товара
            <input
              name="typeLabel"
              required
              maxLength={120}
              defaultValue={fields?.typeLabel ?? product?.typeLabel}
              placeholder="Парфюмерная вода"
            />
          </label>
        </div>
        {!product && (
          <details open={Boolean(fields?.newBrandName || fields?.newBrandSlug)}>
            <summary>Создать новый бренд</summary>
            <p className="admin-muted">Оставьте выбор бренда пустым и заполните эти поля.</p>
            <div className="admin-grid">
              <label className="admin-field">
                Название бренда
                <input name="newBrandName" maxLength={120} defaultValue={fields?.newBrandName} />
              </label>
              <label className="admin-field">
                Адрес бренда
                <input
                  name="newBrandSlug"
                  maxLength={100}
                  pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                  defaultValue={fields?.newBrandSlug}
                  placeholder="french-avenue"
                />
              </label>
            </div>
          </details>
        )}
        <fieldset className="admin-stack">
          <legend>Разделы витрины</legend>
          <div className="tw:flex tw:flex-wrap tw:gap-4">
            {Object.entries(productFlagLabels).map(([value, label]) => (
              <label key={value} className="tw:admin-inline-field">
                <input
                  type="checkbox"
                  name="flags"
                  value={value}
                  defaultChecked={selectedFlags.includes(value)}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </section>
      <ProductNotes options={notes} selected={(fields?.notes ?? product?.notes ?? "").split(",")} />
      <section className="admin-panel admin-stack">
        <h2>Фотографии и SEO</h2>
        <label className="admin-field">
          Ссылки на фото
          <textarea
            name="image"
            rows={3}
            maxLength={6250}
            defaultValue={fields?.image ?? product?.image}
          />
          <span className="admin-muted">
            До трёх прямых HTTPS-ссылок, по одной на строку. Первая фотография будет обложкой.
          </span>
        </label>
        {privatePhoto && (
          <p className="admin-muted">
            Подключено фото из архива. Оно используется, пока поле со ссылками пустое.
          </p>
        )}
        <label className="admin-field">
          SEO-заголовок
          <input
            name="seoTitle"
            required
            maxLength={200}
            defaultValue={fields?.seoTitle ?? product?.seoTitle}
          />
        </label>
        <label className="admin-field">
          SEO-описание
          <textarea
            name="seoDescription"
            rows={3}
            maxLength={600}
            defaultValue={fields?.seoDescription ?? product?.seoDescription}
          />
        </label>
      </section>
      {product && (
        <section className="admin-panel admin-stack">
          <h2>Публикация</h2>
          <label className="tw:admin-inline-field">
            <input name="isPublished" type="checkbox" defaultChecked={published} /> Показывать на
            витрине
          </label>
          <p className="admin-muted">
            Для публикации нужны фото и хотя бы один вариант. Снятие с витрины сохраняет карточку и
            историю заказов.
          </p>
        </section>
      )}
      <div>
        <button className="admin-button" type="submit" disabled={pending}>
          {pending ? "Сохраняем…" : product ? "Сохранить карточку" : "Создать черновик"}
        </button>
      </div>
    </form>
  );
}

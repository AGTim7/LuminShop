"use client";

import { useActionState, useState } from "react";
import type { CatalogFormState } from "@/services/admin-catalog.server";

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

const flags = [
  { value: "new", label: "Новинки" },
  { value: "sale", label: "Распродажа" },
  { value: "selective", label: "Селективная парфюмерия" },
];

type Choice = { id: string; name: string };

function ProductNotes({ options, selected }: { options: Choice[]; selected: string[] }) {
  const labels = new Map(options.map(({ id, name }) => [id, name]));
  const [notes, setNotes] = useState(selected.filter(id => labels.has(id)));
  const [chosenNote, setChosenNote] = useState("");

  function move(index: number, offset: number) {
    setNotes(previous => {
      const next = [...previous];
      [next[index], next[index + offset]] = [next[index + offset], next[index]];
      return next;
    });
  }

  return <section className="admin-panel admin-stack">
    <h2>Ноты</h2>
    {!notes.length && <p className="admin-muted">Ноты для этой карточки пока не выбраны.</p>}
    {notes.length > 0 && <ol className="tw:grid tw:gap-2">
      {notes.map((id, index) => <li key={id} className="tw:flex tw:flex-wrap tw:items-center tw:gap-2">
        <input type="hidden" name="notes" value={id} />
        <span className="tw:mr-auto">{index + 1}. {labels.get(id)}</span>
        <button type="button" className="admin-button admin-button-secondary" disabled={index === 0}
          aria-label={`Поднять: ${labels.get(id)}`} onClick={() => move(index, -1)}>↑</button>
        <button type="button" className="admin-button admin-button-secondary" disabled={index === notes.length - 1}
          aria-label={`Опустить: ${labels.get(id)}`} onClick={() => move(index, 1)}>↓</button>
        <button type="button" className="admin-button admin-button-secondary" aria-label={`Убрать: ${labels.get(id)}`}
          onClick={() => setNotes(previous => previous.filter(note => note !== id))}>Убрать</button>
      </li>)}
    </ol>}
    {notes.length < 70 && <div className="admin-toolbar">
      <label className="admin-field">Нота из справочника
        <select value={chosenNote} onChange={event => setChosenNote(event.target.value)}>
          <option value="">Выберите ноту</option>
          {options.filter(({ id }) => !notes.includes(id)).map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
        </select>
      </label>
      <button type="button" className="admin-button admin-button-secondary" disabled={!chosenNote} onClick={() => {
        setNotes(previous => [...previous, chosenNote]);
        setChosenNote("");
      }}>Добавить ноту</button>
    </div>}
  </section>;
}

export function ProductForm({ action, brands, notes, product, privatePhoto }: {
  action: (state: CatalogFormState, data: FormData) => Promise<CatalogFormState>;
  brands: Choice[];
  notes: Choice[];
  product?: ProductFields;
  privatePhoto?: boolean;
}) {
  const [state, submit, pending] = useActionState(action, {});
  const fields = state.fields;
  const selectedFlags = (fields?.flags ?? product?.flags ?? "").split(",");
  const published = fields ? fields.isPublished === "on" : product?.isPublished;

  return <form action={submit} key={JSON.stringify(state)} className="admin-stack">
    {state.error && <p className="admin-danger" role="alert">{state.error}</p>}
    <section className="admin-panel admin-stack">
      <h2>Карточка товара</h2>
      <div className="admin-grid">
        <label className="admin-field">Название
          <input name="name" required maxLength={160} defaultValue={fields?.name ?? product?.name} />
        </label>
        <label className="admin-field">Адрес карточки
          {product
            ? <input value={product.slug} readOnly />
            : <input name="slug" required maxLength={100} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" defaultValue={fields?.slug} placeholder="liquid-brun-edp" />}
        </label>
        <label className="admin-field">Бренд
          <select name="brandId" defaultValue={fields?.brandId ?? product?.brandId ?? ""} required={Boolean(product)}>
            <option value="">Выберите бренд</option>
            {brands.map(brand => <option value={brand.id} key={brand.id}>{brand.name}</option>)}
          </select>
        </label>
        <label className="admin-field">Для кого
          <select name="audience" defaultValue={fields?.audience ?? product?.audience ?? ""}>
            <option value="">Не указано</option>
            <option value="women">Для неё</option>
            <option value="men">Для него</option>
            <option value="unisex">Унисекс</option>
          </select>
        </label>
        <label className="admin-field">Тип товара
          <input name="typeLabel" required maxLength={120} defaultValue={fields?.typeLabel ?? product?.typeLabel} placeholder="Парфюмерная вода" />
        </label>
      </div>
      {!product && <details open={Boolean(fields?.newBrandName || fields?.newBrandSlug)}>
        <summary>Создать новый бренд</summary>
        <p className="admin-muted">Оставьте выбор бренда пустым и заполните эти поля.</p>
        <div className="admin-grid">
          <label className="admin-field">Название бренда
            <input name="newBrandName" maxLength={120} defaultValue={fields?.newBrandName} />
          </label>
          <label className="admin-field">Адрес бренда
            <input name="newBrandSlug" maxLength={100} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" defaultValue={fields?.newBrandSlug} placeholder="french-avenue" />
          </label>
        </div>
      </details>}
      <fieldset className="admin-stack">
        <legend>Разделы витрины</legend>
        <div className="tw:flex tw:flex-wrap tw:gap-4">
          {flags.map(flag => <label key={flag.value} className="tw:flex tw:items-center tw:gap-2">
            <input type="checkbox" name="flags" value={flag.value} defaultChecked={selectedFlags.includes(flag.value)} />
            {flag.label}
          </label>)}
        </div>
      </fieldset>
    </section>
    <ProductNotes options={notes} selected={(fields?.notes ?? product?.notes ?? "").split(",")} />
    <section className="admin-panel admin-stack">
      <h2>Фотографии и SEO</h2>
      <label className="admin-field">Ссылки на фото
        <textarea name="image" rows={3} maxLength={6250} defaultValue={fields?.image ?? product?.image} />
        <span className="admin-muted">До трёх прямых HTTPS-ссылок, по одной на строку. Первая фотография будет обложкой.</span>
      </label>
      {privatePhoto && <p className="admin-muted">Подключено фото из архива. Оно используется, пока поле со ссылками пустое.</p>}
      <label className="admin-field">SEO-заголовок
        <input name="seoTitle" required maxLength={200} defaultValue={fields?.seoTitle ?? product?.seoTitle} />
      </label>
      <label className="admin-field">SEO-описание
        <textarea name="seoDescription" rows={3} maxLength={600} defaultValue={fields?.seoDescription ?? product?.seoDescription} />
      </label>
    </section>
    {product && <section className="admin-panel admin-stack">
      <h2>Публикация</h2>
      <label className="tw:flex tw:items-center tw:gap-2">
        <input name="isPublished" type="checkbox" defaultChecked={published} /> Показывать на витрине
      </label>
      <p className="admin-muted">Для публикации нужны фото и хотя бы один вариант. Снятие с витрины сохраняет карточку и историю заказов.</p>
    </section>}
    <div><button className="admin-button" type="submit" disabled={pending}>
      {pending ? "Сохраняем…" : product ? "Сохранить карточку" : "Создать черновик"}
    </button></div>
  </form>;
}

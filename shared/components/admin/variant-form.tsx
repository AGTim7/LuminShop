"use client";

import { useActionState } from "react";
import { maxSupplierPriceNameLength, maxSupplierPriceNames } from "@/shared/config";
import type { CatalogFormAction } from "@/types";

type VariantFields = {
  sku: string;
  label: string;
  typeLabel: string;
  formatLabel: string;
  volumeMl: string;
  price: string;
  availability: string;
  preview: boolean;
  supplier?: string;
  basePrice?: string;
  supplierPriceNames?: string;
};

export function VariantForm({
  action,
  variant,
}: {
  action: CatalogFormAction;
  variant?: VariantFields;
}) {
  const [state, submit, pending] = useActionState(action, {});
  const fields = state.fields;
  const preview = fields ? fields.preview === "on" : variant?.preview;

  return (
    <form action={submit} key={JSON.stringify(state)} className="admin-stack tw:mt-4">
      {state.error && (
        <p className="admin-danger" role="alert">
          {state.error}
        </p>
      )}
      <div className="admin-grid">
        <label className="admin-field">
          SKU
          {variant ? (
            <input value={variant.sku} readOnly />
          ) : (
            <input name="sku" required maxLength={120} defaultValue={fields?.sku} />
          )}
        </label>
        <label className="admin-field">
          Подпись варианта
          <input
            name="label"
            required
            maxLength={120}
            defaultValue={fields?.label ?? variant?.label}
            placeholder="100 мл · флакон"
          />
        </label>
        <label className="admin-field">
          Тип
          <input
            name="typeLabel"
            required
            maxLength={120}
            defaultValue={fields?.typeLabel ?? variant?.typeLabel}
            placeholder="Парфюмерная вода"
          />
        </label>
        <label className="admin-field">
          Особенность флакона
          <input
            name="formatLabel"
            required
            maxLength={120}
            defaultValue={fields?.formatLabel ?? variant?.formatLabel}
            placeholder="Флакон, тестер или отливант"
          />
        </label>
        <label className="admin-field">
          Объём, мл
          <input
            name="volumeMl"
            inputMode="decimal"
            maxLength={9}
            defaultValue={fields?.volumeMl ?? variant?.volumeMl}
          />
        </label>
        <label className="admin-field">
          Розничная цена, ₽
          {variant?.supplier ? (
            <input value={variant.price} readOnly />
          ) : (
            <input
              name="price"
              inputMode="decimal"
              maxLength={12}
              defaultValue={fields?.price ?? variant?.price}
              placeholder="Подлежит уточнению"
            />
          )}
        </label>
        <label className="admin-field">
          Наличие
          <select
            name="availability"
            defaultValue={fields?.availability ?? variant?.availability ?? "unknown"}
          >
            <option value="available">В наличии</option>
            <option value="unknown">Уточняется</option>
            <option value="unavailable">Недоступен</option>
          </select>
        </label>
      </div>
      {variant?.supplier && (
        <p className="admin-muted">
          Поставщик · {variant.supplier}. Цена рассчитывается автоматически.
        </p>
      )}
      {variant?.basePrice && <p className="admin-muted">Закупочная цена · {variant.basePrice} ₽</p>}
      {variant && (
        <label className="admin-field">
          Наименования из прайса
          <textarea
            name="supplierPriceNames"
            rows={2}
            maxLength={(maxSupplierPriceNameLength + 1) * maxSupplierPriceNames}
            defaultValue={fields?.supplierPriceNames ?? variant.supplierPriceNames}
          />
          <small>Для ручного сопоставления с этим SKU. По одному наименованию на строку.</small>
        </label>
      )}
      <label className="tw:admin-inline-field">
        <input type="checkbox" name="preview" defaultChecked={preview} /> Показывать вариант в
        карточке каталога
      </label>
      <div>
        <button className="admin-button" type="submit" disabled={pending}>
          {pending ? "Сохраняем…" : variant ? "Сохранить вариант" : "Добавить вариант"}
        </button>
      </div>
    </form>
  );
}

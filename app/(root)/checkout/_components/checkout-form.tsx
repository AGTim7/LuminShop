"use client";

import { useRef, useState, type FormEvent } from "react";
import { createOrder } from "@/app/actions";
import { OrderSummary } from "@/shared/components/cart/order-summary";
import { CheckoutEmpty } from "./checkout-empty";
import { cartDetails } from "@/shared/lib/cart";
import { useCatalogProducts } from "@/shared/lib/use-catalog-products";
import { useShop } from "@/shared/store/shop";

export function CheckoutContents({ enabled }: { enabled: boolean }) {
  const cart = useShop((state) => state.cart);
  const clearCart = useShop((state) => state.clear);
  const { products, loading, failed } = useCatalogProducts(cart.map(line => line.productId));
  const totals = cartDetails(cart, products);
  const active = useRef(false);
  const request = useRef<{ id: string; payload: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [number, setNumber] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    if (!enabled || active.current || !target.reportValidity()) return;

    const fields = new FormData(target);
    const input = {
      fullName: String(fields.get("fullName") ?? "").trim(),
      phone: String(fields.get("phone") ?? "").trim(),
      pickupCity: String(fields.get("pickupCity") ?? "").trim(),
      pickupAddress: String(fields.get("pickupAddress") ?? "").trim(),
      pickupCode: String(fields.get("pickupCode") ?? "").trim(),
      russianPickup: fields.has("russianPickup"),
      items: totals.lines.map(({ sku, quantity }) => ({ sku, quantity })),
    };
    const payload = JSON.stringify(input);
    if (request.current?.payload !== payload) request.current = { id: crypto.randomUUID(), payload };

    active.current = true;
    setPending(true);
    setError("");
    try {
      const result = await createOrder({ ...input, requestId: request.current.id });
      if (result.ok) {
        setNumber(result.number);
        clearCart();
      } else {
        setError(result.error);
      }
    } catch {
      setError("Не удалось получить ответ. Попробуйте отправить заявку ещё раз.");
    } finally {
      active.current = false;
      setPending(false);
    }
  }

  if (number) return <div className="success-box" role="status">
    <h2>Заявка №{number} принята</h2>
    <p>Проверим наличие и пункт выдачи. Оплата на сайте не проводилась.</p>
  </div>;
  if (loading || failed) return <p role="status">{failed ? "Не удалось загрузить товары. Обновите страницу." : "Загружаем товары…"}</p>;

  if (!totals.units) return <CheckoutEmpty />;

  return <div id="checkout-layout" className="cart-layout">
    <div style={{ display: "contents" }}>
      <form id="checkout-form" className="checkout-form" data-orders-enabled={enabled} noValidate onSubmit={submit}>
        <h2>Получатель</h2>
        <div className="form-grid">
          <label className="wide">ФИО<input name="fullName" required maxLength={120} autoComplete="name" placeholder="Фамилия Имя Отчество" /></label>
          <label className="wide">Номер телефона<input name="phone" type="tel" inputMode="tel" required maxLength={24} autoComplete="tel" placeholder="+7 999 123-45-67" /></label>
        </div>
        <h2>Пункт выдачи СДЭК</h2>
        <p className="small muted">
          Откройте <a href="https://www.cdek.ru/ru/offices/" target="_blank" rel="noopener noreferrer">карту ПВЗ СДЭК</a>, найдите пункт в России и перенесите сюда его город и полный адрес. При создании накладной мы проверим выбранный пункт.
        </p>
        <div className="form-grid cdek-fields">
          <label className="wide">Город получения<input name="pickupCity" required maxLength={80} autoComplete="address-level2" placeholder="Например, Москва" /></label>
          <label className="wide">Полный адрес ПВЗ<input name="pickupAddress" required maxLength={220} autoComplete="street-address" placeholder="Улица, дом, пункт выдачи СДЭК" /></label>
          <label className="wide">Код ПВЗ, если указан на карте<input name="pickupCode" maxLength={25} placeholder="Например, MSK123" /></label>
        </div>
        <label className="checkout-consent"><input type="checkbox" name="russianPickup" required />Подтверждаю, что выбранный ПВЗ находится в России.</label>
        <h2>Оплата</h2>
        <p className="muted">На сайте оплата пока не проводится. Стоимость доставки и наличие подтвердим после заявки.</p>
        <div className="sr-only" aria-hidden="true"><label>Не заполняйте<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="btn checkout-submit" type="submit" disabled={!enabled || pending}>
          {enabled ? (pending ? "Отправляем заявку…" : "Отправить заявку") : "Оформление скоро откроется"}
        </button>
        <p id="checkout-feedback" className="small checkout-feedback" role="alert" hidden />
        <p className="small muted checkout-privacy">
          {enabled ? "Данные нужны для обработки заявки и связи с получателем." : "Вводимые данные пока никуда не отправляются."}
        </p>
      </form>
      {error && <p className="small checkout-feedback" role="alert">{error}</p>}
    </div>
    <OrderSummary {...totals} checkout enabled={enabled} />
  </div>;
}

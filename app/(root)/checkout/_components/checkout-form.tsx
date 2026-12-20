"use client";

import { useRef, useState, type FormEvent } from "react";
import { createOrder } from "@/app/actions";
import { OrderSummary } from "@/shared/components/cart/order-summary";
import { CheckoutEmpty } from "./checkout-empty";
import { cartDetails } from "@/shared/lib/cart";
import { money } from "@/shared/lib/format";
import { useCatalogProducts } from "@/shared/lib/use-catalog-products";
import { useShop } from "@/shared/store/shop";

export function CheckoutContents({ enabled }: { enabled: boolean }) {
  const cart = useShop((state) => state.cart);
  const removeSubmitted = useShop((state) => state.removeSubmitted);
  const setQuantity = useShop((state) => state.quantity);
  const { products, loading, failed } = useCatalogProducts(cart.map(line => line.productId));
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [prices, setPrices] = useState<Record<string, number>>({});
  const currentProducts = products.map(product => ({
    ...product,
    volumes: product.volumes.map(offer => Object.hasOwn(prices, offer.sku)
      ? { ...offer, price: prices[offer.sku] / 100 }
      : offer),
  }));
  const totals = cartDetails(cart, currentProducts);
  const pricedSkus = new Set(totals.lines.filter(({ offer }) => offer.price && offer.price > 0).map(({ sku }) => sku));
  const blocked = loading || failed ? [] : cart.filter(({ sku }) => !pricedSkus.has(sku) || unavailable.includes(sku));
  const changed = totals.lines.filter(({ sku }) => Object.hasOwn(prices, sku));
  const active = useRef(false);
  const request = useRef<{ id: string; payload: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [number, setNumber] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const target = event.currentTarget;
    if (!enabled || active.current || loading || failed || blocked.length || !totals.units || !target.reportValidity()) return;

    const fields = new FormData(target);
    const [city, ...addressParts] = String(fields.get("pickupLocation") ?? "").split(",");
    const pickupCity = city.trim();
    const pickupAddress = addressParts.join(",").trim();
    if (!pickupCity || !pickupAddress || pickupCity.length > 80 || pickupAddress.length > 220) {
      setError("Укажите город и полный адрес ПВЗ через запятую.");
      target.querySelector<HTMLInputElement>("#checkout-pickup-location")?.focus();
      return;
    }
    const input = {
      fullName: String(fields.get("fullName") ?? "").trim(),
      phone: String(fields.get("phone") ?? "").trim(),
      receiptEmail: String(fields.get("receiptEmail") ?? "").trim() || undefined,
      pickupCity,
      pickupAddress,
      pickupCode: String(fields.get("pickupCode") ?? "").trim(),
      russianPickup: fields.has("russianPickup"),
      items: totals.lines.map(({ sku, quantity, offer }) => ({
        sku,
        quantity,
        expectedPriceMinor: Math.round(offer.price! * 100),
      })),
    };
    const payload = JSON.stringify({ ...input, items: cart });
    if (request.current?.payload !== payload) request.current = { id: crypto.randomUUID(), payload };

    active.current = true;
    setPending(true);
    setError("");
    try {
      const result = await createOrder({ ...input, requestId: request.current.id });
      if (result.ok) {
        setNumber(result.number);
        removeSubmitted(input.items);
      } else {
        setError(result.error);
        if ("review" in result && result.review) {
          setUnavailable(previous => [...new Set([...previous, ...result.review.unavailableSkus])]);
          setPrices(previous => ({
            ...previous,
            ...Object.fromEntries(result.review.changedPrices.map(({ sku, priceMinor }) => [sku, priceMinor])),
          }));
        }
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
  if (!cart.length) return <CheckoutEmpty />;

  return <div id="checkout-layout" className="cart-layout">
    <div className="checkout-details">
      <form id="checkout-form" className="checkout-form" data-orders-enabled={enabled} noValidate onSubmit={submit}>
        <h2>Получатель</h2>
        <div className="form-grid">
          <label className="wide">ФИО<input name="fullName" required maxLength={120} autoComplete="name" placeholder="Фамилия Имя Отчество" /></label>
          <label className="wide">Номер телефона<input name="phone" type="tel" inputMode="tel" required maxLength={24} autoComplete="tel" placeholder="+7 999 123-45-67" /></label>
        </div>
        <h2>Пункт выдачи СДЭК</h2>
        <div className="form-grid">
          <label className="wide">
            Город и адрес ПВЗ
            <input id="checkout-pickup-location" name="pickupLocation" required maxLength={302}
              disabled={pending} placeholder="Например, Москва, ул. Тверская, 10" />
          </label>
          <label className="wide">
            Код ПВЗ
            <input name="pickupCode" required pattern=".*\S.*" maxLength={25} autoComplete="off"
              disabled={pending} placeholder="Например, MSK123" />
          </label>
        </div>
        <label className="checkout-consent">
          <input type="checkbox" name="russianPickup" required disabled={pending} />
          Подтверждаю, что выбранный ПВЗ находится в России.
        </label>
        <h2>Оплата</h2>
        <p className="muted">На сайте оплата пока не проводится. Стоимость доставки и наличие подтвердим после заявки.</p>
        {(loading || failed) && <p role="status">{failed ? "Не удалось загрузить товары. Обновите страницу." : "Загружаем товары…"}</p>}
        {blocked.length > 0 && <div role="status">
          <p>Удалите недоступные позиции и позиции без цены, чтобы отправить заявку.</p>
          <ul>{blocked.map(({ productId, sku }) => {
            const product = products.find(item => item.id === productId);
            const offer = product?.volumes.find(item => item.sku === sku);
            return <li key={sku}>
              {product?.name ?? sku}{offer && " · " + offer.label}{" "}
              <button type="button" className="remove-btn" disabled={pending} onClick={() => {
                setQuantity(sku, 0);
                setUnavailable(previous => previous.filter(item => item !== sku));
                setError("");
              }}>Удалить</button>
            </li>;
          })}</ul>
        </div>}
        {changed.length > 0 && <div role="status">
          <p>Проверьте новые цены за единицу. Отправка заявки подтверждает обновлённую сумму.</p>
          <ul>{changed.map(({ sku, product, offer }) => <li key={sku}>{product.name} · {offer.label} · {money(offer.price)}</li>)}</ul>
        </div>}
        <div className="sr-only" aria-hidden="true"><label>Не заполняйте<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </form>
    </div>
    <div className="checkout-sidebar">
      <OrderSummary {...totals} checkout enabled={enabled} />
      <div className="form-grid checkout-receipt">
        <label className="wide">
          Почта для чека (необязательно)
          <input form="checkout-form" name="receiptEmail" type="email" autoComplete="email" maxLength={254}
            disabled={pending} placeholder="name@example.com" />
        </label>
      </div>
    </div>
    <div className="checkout-actions">
      <button form="checkout-form" className="btn checkout-submit" type="submit" disabled={!enabled || pending || loading || failed || blocked.length > 0}>
        {enabled ? (pending ? "Отправляем заявку…" : "Отправить заявку") : "Оформление скоро откроется"}
      </button>
      <p className="small muted checkout-privacy">
        {enabled ? "Данные нужны для обработки заявки и связи с получателем." : "Вводимые данные пока никуда не отправляются."}
      </p>
      {error && <p className="small checkout-feedback" role="alert">{error}</p>}
    </div>
  </div>;
}

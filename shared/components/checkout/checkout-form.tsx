"use client";

import { OrderSummary } from "@/shared/components/cart/order-summary";
import { checkoutLimits } from "@/shared/config";
import { useCheckout } from "@/shared/hooks";
import { money } from "@/shared/lib";
import { CheckoutEmpty } from "./checkout-empty";

export function CheckoutContents({ enabled }: { enabled: boolean }) {
  const {
    hasItems,
    loading,
    failed,
    totals,
    blocked,
    changed,
    pending,
    error,
    number,
    submit,
    removeBlocked,
  } = useCheckout(enabled);

  if (number)
    return (
      <div className="success-box" role="status">
        <h2>Заявка №{number} принята</h2>
        <p>Проверим наличие и пункт выдачи. Оплата на сайте не проводилась.</p>
      </div>
    );
  if (!hasItems) return <CheckoutEmpty />;

  return (
    <div id="checkout-layout" className="cart-layout">
      <div className="checkout-details">
        <form
          id="checkout-form"
          className="checkout-form"
          data-orders-enabled={enabled}
          noValidate
          onSubmit={submit}
        >
          <h2>Получатель</h2>
          <div className="form-grid">
            <label className="wide">
              ФИО
              <input
                name="fullName"
                required
                maxLength={checkoutLimits.fullName}
                autoComplete="name"
                placeholder="Фамилия Имя Отчество"
              />
            </label>
            <label className="wide">
              Номер телефона
              <input
                name="phone"
                type="tel"
                inputMode="tel"
                required
                maxLength={checkoutLimits.phone}
                autoComplete="tel"
                placeholder="+7 999 123-45-67"
              />
            </label>
          </div>
          <h2>Пункт выдачи СДЭК</h2>
          <div className="form-grid">
            <label className="wide">
              Город и адрес ПВЗ
              <input
                id="checkout-pickup-location"
                name="pickupLocation"
                required
                maxLength={checkoutLimits.pickupCity + checkoutLimits.pickupAddress + 2}
                disabled={pending}
                placeholder="Например, Москва, ул. Тверская, 10"
              />
            </label>
            <label className="wide">
              Код ПВЗ
              <input
                name="pickupCode"
                required
                pattern=".*\S.*"
                maxLength={checkoutLimits.pickupCode}
                autoComplete="off"
                disabled={pending}
                placeholder="Например, MSK123"
              />
            </label>
          </div>
          <label className="checkout-consent">
            <input type="checkbox" name="russianPickup" required disabled={pending} />
            Подтверждаю, что выбранный ПВЗ находится в России.
          </label>
          <h2>Оплата</h2>
          <p className="muted">
            На сайте оплата пока не проводится. Стоимость доставки и наличие подтвердим после
            заявки.
          </p>
          {(loading || failed) && (
            <p role="status">
              {failed ? "Не удалось загрузить товары. Обновите страницу." : "Загружаем товары…"}
            </p>
          )}
          {blocked.length > 0 && (
            <div role="status">
              <p>Удалите недоступные позиции и позиции без цены, чтобы отправить заявку.</p>
              <ul>
                {blocked.map(({ sku, name, label }) => (
                  <li key={sku}>
                    {name}
                    {label && " · " + label}{" "}
                    <button
                      type="button"
                      className="remove-btn"
                      disabled={pending}
                      onClick={() => removeBlocked(sku)}
                    >
                      Удалить
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {changed.length > 0 && (
            <div role="status">
              <p>
                Проверьте новые цены за единицу. Отправка заявки подтверждает обновлённую сумму.
              </p>
              <ul>
                {changed.map(({ sku, product, offer }) => (
                  <li key={sku}>
                    {product.name} · {offer.label} · {money(offer.price)}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="sr-only" aria-hidden="true">
            <label>
              Не заполняйте
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </form>
      </div>
      <div className="checkout-sidebar">
        <OrderSummary {...totals} checkout enabled={enabled} />
        <div className="form-grid checkout-receipt">
          <label className="wide">
            Почта для чека (необязательно)
            <input
              form="checkout-form"
              name="receiptEmail"
              type="email"
              autoComplete="email"
              maxLength={checkoutLimits.receiptEmail}
              disabled={pending}
              placeholder="name@example.com"
            />
          </label>
        </div>
      </div>
      <div className="checkout-actions">
        <button
          form="checkout-form"
          className="btn checkout-submit"
          type="submit"
          disabled={!enabled || pending || loading || failed || blocked.length > 0}
        >
          {enabled
            ? pending
              ? "Отправляем заявку…"
              : "Отправить заявку"
            : "Оформление скоро откроется"}
        </button>
        <p className="small muted checkout-privacy">
          {enabled
            ? "Данные нужны для обработки заявки и связи с получателем."
            : "Вводимые данные пока никуда не отправляются."}
        </p>
        {error && (
          <p className="small checkout-feedback" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

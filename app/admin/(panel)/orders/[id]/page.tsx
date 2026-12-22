import { ArrowLeft } from "lucide-react";
import { AdminProductPhoto } from "@/shared/components/admin";
import { formatMoscowDate, firstParam } from "@/shared/lib";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  adminPhotoSrc,
  formatOrderMoney,
  getAdminOrder,
  orderStatusLabels,
  parseOrderStatus,
} from "@/services";
import type { Query } from "@/types";
import { updateOrder } from "./actions";

const feedback = {
  state: "Статус заявки уже изменился. Проверьте текущее состояние и повторите действие.",
  delivery: "Введите стоимость доставки в рублях с точностью до двух знаков после запятой.",
  failed: "Не удалось сохранить изменения. Попробуйте ещё раз.",
};

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Query>;
}) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const order = await getAdminOrder(id);
  if (!order) notFound();

  const status = parseOrderStatus(order.status);
  const error = firstParam(query.error);
  const errorText = Object.hasOwn(feedback, error) ? feedback[error as keyof typeof feedback] : "";
  const updated = Boolean(status && firstParam(query.updated) === status);
  const orderId = order.id.toString();
  const telephone = "tel:" + order.recipientPhone.replace(/[^\d+]/g, "");

  return (
    <div className="admin-stack">
      <Link href="/admin/orders/" className="admin-back-link">
        <ArrowLeft aria-hidden="true" /> К заказам
      </Link>
      <header className="admin-page-header">
        <div>
          <h1>Заявка №{orderId}</h1>
          <p>
            <time dateTime={order.createdAt.toISOString()}>
              {formatMoscowDate(order.createdAt, "long")}
            </time>{" "}
            МСК
          </p>
        </div>
        <span className="admin-badge" data-status={order.status}>
          {status ? orderStatusLabels[status] : order.status}
        </span>
      </header>

      {errorText && (
        <p className="admin-danger" role="alert">
          {errorText}
        </p>
      )}
      {updated && (
        <p className="admin-panel" role="status">
          Статус заявки обновлён.
        </p>
      )}

      <div className="admin-order-layout">
        <section className="admin-stack admin-order-items" aria-labelledby="order-items">
          <h2 id="order-items">
            Состав заказа <span className="admin-muted">· {order.items.length}</span>
          </h2>
          <ul className="admin-order-list">
            {order.items.map((item) => {
              const product = item.variant.product;
              return (
                <li className="admin-panel admin-order-item" key={item.variantId.toString()}>
                  <Link
                    href={`/admin/catalog/${product.id}/`}
                    className="admin-product-link"
                    prefetch={false}
                  >
                    <AdminProductPhoto src={adminPhotoSrc(product)} />
                    <span className="admin-item-info">
                      <span className="admin-item-brand">{item.brandNameSnapshot}</span>
                      <strong>{item.productNameSnapshot}</strong>
                      <span>{item.variantLabelSnapshot}</span>
                      <span className="admin-item-sku admin-muted">SKU {item.skuSnapshot}</span>
                    </span>
                  </Link>
                  <div className="admin-item-price">
                    <strong>{formatOrderMoney(item.unitPriceMinor * BigInt(item.quantity))}</strong>
                    <span className="admin-muted">
                      {item.quantity} шт. × {formatOrderMoney(item.unitPriceMinor)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        <div className="admin-order-details admin-stack">
          <section className="admin-panel admin-stack admin-totals">
            <h2>Сумма заявки</h2>
            <dl className="admin-stack">
              <div>
                <dt className="admin-muted">Товары</dt>
                <dd>{formatOrderMoney(order.itemsSubtotalMinor)}</dd>
              </div>
              <div>
                <dt className="admin-muted">Доставка</dt>
                <dd>{formatOrderMoney(order.deliveryMinor)}</dd>
              </div>
              <div>
                <dt className="admin-muted">Итого</dt>
                <dd>
                  <strong>{formatOrderMoney(order.totalMinor)}</strong>
                </dd>
              </div>
            </dl>
          </section>
          <section className="admin-panel admin-stack admin-recipient">
            <h2>Получатель</h2>
            <dl className="admin-stack">
              <div>
                <dt className="admin-muted">ФИО</dt>
                <dd>{order.recipientName}</dd>
              </div>
              <div>
                <dt className="admin-muted">Телефон</dt>
                <dd>
                  <a href={telephone}>{order.recipientPhone}</a>
                </dd>
              </div>
              {order.receiptEmail && (
                <div>
                  <dt className="admin-muted">Почта для чека</dt>
                  <dd>{order.receiptEmail}</dd>
                </div>
              )}
              <div>
                <dt className="admin-muted">Пункт выдачи СДЭК</dt>
                <dd>
                  {order.pickupCity}, {order.pickupAddress}
                </dd>
              </div>
              {order.pickupCode && (
                <div>
                  <dt className="admin-muted">Код пункта выдачи</dt>
                  <dd>{order.pickupCode}</dd>
                </div>
              )}
            </dl>
          </section>
        </div>

        {(status === "requested" || status === "confirmed") && (
          <section className="admin-panel admin-stack">
            <h2>Обработка заявки</h2>
            {status === "requested" ? (
              <>
                <p className="admin-muted">
                  Подтвердите наличие и адрес ПВЗ, затем согласуйте стоимость доставки с
                  покупателем.
                </p>
                <form
                  className="admin-toolbar"
                  action={updateOrder.bind(null, orderId, status, "confirmed")}
                >
                  <label className="admin-field">
                    Стоимость доставки, ₽
                    <input
                      name="delivery"
                      type="text"
                      inputMode="decimal"
                      placeholder="0, если бесплатно"
                      maxLength={12}
                      pattern="[0-9]{1,9}([,.][0-9]{1,2})?"
                      required
                    />
                  </label>
                  <button type="submit" className="admin-button">
                    Подтвердить заявку
                  </button>
                </form>
              </>
            ) : (
              <form action={updateOrder.bind(null, orderId, status, "completed")}>
                <button type="submit" className="admin-button">
                  Завершить заявку
                </button>
              </form>
            )}
            <details>
              <summary>Отменить заявку</summary>
              <form
                className="admin-stack"
                action={updateOrder.bind(null, orderId, status, "cancelled")}
              >
                <p>Отменённая заявка останется в списке со статусом «Отменена».</p>
                <div>
                  <button
                    type="submit"
                    className="admin-button admin-button-secondary admin-danger"
                  >
                    Подтвердить отмену
                  </button>
                </div>
              </form>
            </details>
          </section>
        )}
      </div>

      <p className="admin-muted">
        Обновлено{" "}
        <time dateTime={order.updatedAt.toISOString()}>
          {formatMoscowDate(order.updatedAt, "long")}
        </time>{" "}
        МСК
      </p>
    </div>
  );
}

import { formatMoscowDate, firstParam } from "@/shared/lib";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatOrderMoney, getAdminOrder, orderStatusLabels, parseOrderStatus } from "@/services";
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
      <Link href="/admin/orders/" className="admin-muted">
        ← К заказам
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

      <div className="admin-grid">
        <section className="admin-panel admin-stack">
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

        <section className="admin-panel admin-stack">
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
      </div>

      <section className="admin-panel admin-stack">
        <h2>Позиции заявки</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Товар</th>
                <th>Вариант</th>
                <th>SKU</th>
                <th>Количество</th>
                <th>Цена за единицу</th>
                <th>Сумма</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.skuSnapshot}>
                  <th scope="row">
                    {item.brandNameSnapshot} · {item.productNameSnapshot}
                  </th>
                  <td>{item.variantLabelSnapshot}</td>
                  <td>{item.skuSnapshot}</td>
                  <td>{item.quantity}</td>
                  <td>{formatOrderMoney(item.unitPriceMinor)}</td>
                  <td>{formatOrderMoney(item.unitPriceMinor * BigInt(item.quantity))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {(status === "requested" || status === "confirmed") && (
        <section className="admin-panel admin-stack">
          <h2>Обработка заявки</h2>
          {status === "requested" ? (
            <>
              <p className="admin-muted">
                Подтвердите наличие и адрес ПВЗ, затем согласуйте стоимость доставки с покупателем.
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
                    placeholder="0 для бесплатной доставки"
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
                <button type="submit" className="admin-button admin-button-secondary admin-danger">
                  Подтвердить отмену
                </button>
              </div>
            </form>
          </details>
        </section>
      )}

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

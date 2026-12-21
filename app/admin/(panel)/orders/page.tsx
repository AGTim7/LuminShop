import { formatMoscowDate, firstParam } from "@/shared/lib";
import Link from "next/link";
import {
  formatOrderMoney,
  listAdminOrders,
  orderStatusLabels,
  orderStatuses,
  parseOrderStatus,
} from "@/services";
import type { Query } from "@/types";

export default async function OrdersPage({ searchParams }: { searchParams: Promise<Query> }) {
  const filters = await searchParams;
  const status = parseOrderStatus(firstParam(filters.status));
  const number = firstParam(filters.number).trim().replace(/^№\s*/, "").slice(0, 20);
  const requestedPage = Number(firstParam(filters.page));
  const result = await listAdminOrders({
    status,
    number,
    page: Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1,
  });

  function pageHref(page: number) {
    const query = new URLSearchParams();
    if (status) query.set("status", status);
    if (number) query.set("number", number);
    if (page > 1) query.set("page", String(page));
    return query.size ? "/admin/orders/?" + query : "/admin/orders/";
  }

  return (
    <div className="admin-stack">
      <header className="admin-page-header">
        <div>
          <h1>Заказы</h1>
          <p>Проверяйте заявки, рассчитывайте доставку и обновляйте статусы.</p>
        </div>
      </header>

      {result ? (
        <section className="admin-panel admin-stack" aria-label="Список заказов">
          <form className="admin-toolbar" action="/admin/orders/">
            <label className="admin-field">
              Номер заявки
              <input
                name="number"
                defaultValue={number}
                placeholder="Например, 123"
                inputMode="numeric"
                maxLength={20}
              />
            </label>
            <label className="admin-field">
              Статус
              <select name="status" defaultValue={status ?? ""}>
                <option value="">Все статусы</option>
                {orderStatuses.map((value) => (
                  <option key={value} value={value}>
                    {orderStatusLabels[value]}
                  </option>
                ))}
              </select>
            </label>
            <button className="admin-button" type="submit">
              Найти
            </button>
            {(number || status) && (
              <Link className="admin-button admin-button-secondary" href="/admin/orders/">
                Сбросить
              </Link>
            )}
          </form>

          {result.invalidNumber ? (
            <p role="status">Введите номер заявки цифрами, например 123.</p>
          ) : result.orders.length ? (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Заявка</th>
                    <th>Дата и время (МСК)</th>
                    <th>Получатель</th>
                    <th>Город</th>
                    <th>Позиций</th>
                    <th>Статус</th>
                    <th>Товары</th>
                    <th>Итого</th>
                  </tr>
                </thead>
                <tbody>
                  {result.orders.map((order) => {
                    const current = parseOrderStatus(order.status);
                    return (
                      <tr key={order.id.toString()}>
                        <th scope="row">
                          <Link href={`/admin/orders/${order.id}/`} prefetch={false}>
                            №{order.id.toString()}
                          </Link>
                        </th>
                        <td>
                          <time dateTime={order.createdAt.toISOString()}>
                            {formatMoscowDate(order.createdAt, "short")}
                          </time>
                        </td>
                        <td>{order.recipientName}</td>
                        <td>{order.pickupCity}</td>
                        <td>{order._count.items}</td>
                        <td>
                          <span className="admin-badge" data-status={order.status}>
                            {current ? orderStatusLabels[current] : order.status}
                          </span>
                        </td>
                        <td>{formatOrderMoney(order.itemsSubtotalMinor)}</td>
                        <td>{formatOrderMoney(order.totalMinor)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <p role="status">
              {status || number ? "По этим фильтрам заявок нет." : "Заявок пока нет."}
            </p>
          )}

          {result.count > 0 && (
            <nav className="admin-pagination" aria-label="Страницы заказов">
              <span className="admin-muted">
                Страница {result.page} из {result.pages} · заявок {result.count}
              </span>
              {result.page > 1 && (
                <Link
                  className="admin-button admin-button-secondary"
                  href={pageHref(result.page - 1)}
                >
                  Назад
                </Link>
              )}
              {result.page < result.pages && (
                <Link
                  className="admin-button admin-button-secondary"
                  href={pageHref(result.page + 1)}
                >
                  Дальше
                </Link>
              )}
            </nav>
          )}
        </section>
      ) : (
        <section className="admin-panel">
          <p>
            Для просмотра заявок подключите PostgreSQL через <code>DATABASE_URL</code>.
          </p>
        </section>
      )}
    </div>
  );
}

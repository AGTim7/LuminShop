import { formatMoscowDate, formatNumber } from "@/shared/lib";
import Link from "next/link";
import {
  readAdminDashboard,
  formatOrderMoney,
  orderStatuses,
  orderStatusLabels,
  parseOrderStatus,
} from "@/services";
import styles from "./dashboard.module.css";

const chartDate = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export default async function DashboardPage() {
  const dashboard = await readAdminDashboard();

  if (!dashboard)
    return (
      <>
        <header className="admin-page-header">
          <h1>Обзор</h1>
        </header>
        <section className="admin-panel">
          <h2>База данных не подключена</h2>
          <p className="admin-muted">
            После подключения PostgreSQL здесь появятся заявки и состояние каталога.
          </p>
        </section>
      </>
    );

  const count = (status: string) => dashboard.byStatus.get(status) ?? 0;
  const metrics = [
    {
      title: "Новые заявки",
      value: count("requested"),
      detail: "Ожидают подтверждения",
      href: "/admin/orders/?status=requested",
    },
    {
      title: "В работе",
      value: count("confirmed"),
      detail: "Подтверждённые заявки",
      href: "/admin/orders/?status=confirmed",
    },
    {
      title: "Опубликованные товары",
      value: dashboard.publishedProducts,
      detail: "Черновиков: " + formatNumber(dashboard.drafts),
      href: "/admin/catalog/?status=published",
    },
    {
      title: "Варианты без цены",
      value: dashboard.withoutPrice,
      detail: "У опубликованных товаров",
      href: "/admin/catalog/?status=published&price=missing",
    },
  ];
  const periodCount = dashboard.dailyOrders.reduce((sum, day) => sum + day.count, 0);
  const peak = Math.max(1, ...dashboard.dailyOrders.map((day) => day.count));

  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>Обзор</h1>
          <p>Заказы и состояние каталога Lumin Shop</p>
        </div>
        <span
          className="admin-badge"
          data-status={dashboard.acceptsOrders ? "confirmed" : undefined}
        >
          {dashboard.acceptsOrders ? "Приём заявок включён" : "Приём заявок выключен"}
        </span>
      </header>
      <section className="admin-stat-grid" aria-label="Показатели магазина">
        {metrics.map(({ title, value, detail, href }) => (
          <Link key={title} className="admin-stat" href={href} prefetch={false}>
            <span>{title}</span>
            <strong>{formatNumber(value)}</strong>
            <small className="admin-muted">{detail}</small>
          </Link>
        ))}
      </section>
      <div className={styles.activity}>
        <section className="admin-panel" aria-labelledby="admin-order-activity">
          <div className={styles.panelHeading}>
            <div>
              <h2 id="admin-order-activity">Поступление заявок</h2>
              <p className="admin-muted">Последние 14 дней по Москве</p>
            </div>
            <div className={styles.periodCount}>
              <strong>{formatNumber(periodCount)}</strong>
              <small className="admin-muted">за период</small>
            </div>
          </div>
          {periodCount > 0 ? (
            <ol className={styles.chart} aria-label="Количество заявок по дням">
              {dashboard.dailyOrders.map(({ day, count }, index) => {
                const label = chartDate.format(new Date(day + "T00:00:00Z"));
                return (
                  <li key={day}>
                    <span className={styles.visuallyHidden}>
                      {label} — {formatNumber(count)}
                    </span>
                    <div
                      className={styles.track}
                      title={label + " — " + formatNumber(count)}
                      aria-hidden="true"
                    >
                      {count > 0 && (
                        <span
                          className={styles.bar}
                          style={{ height: (count / peak) * 100 + "%" }}
                        />
                      )}
                    </div>
                    <span className={styles.day} aria-hidden="true">
                      {[0, 3, 6, 9, 13].includes(index) ? label : ""}
                    </span>
                  </li>
                );
              })}
            </ol>
          ) : (
            <p className={styles.chartEmpty}>За этот период заявок пока нет.</p>
          )}
        </section>
        <section className="admin-panel" aria-labelledby="admin-order-statuses">
          <h2 id="admin-order-statuses">Статусы заказов</h2>
          <ul className={styles.statusList}>
            {orderStatuses.map((status) => (
              <li key={status}>
                <Link href={"/admin/orders/?status=" + status} prefetch={false}>
                  <span className="admin-badge" data-status={status}>
                    {orderStatusLabels[status]}
                  </span>
                  <strong>{formatNumber(count(status))}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="admin-panel" aria-labelledby="admin-recent-orders">
        <div className={styles.panelHeading}>
          <h2 id="admin-recent-orders">Последние заявки</h2>
          <Link
            href="/admin/orders/"
            className="admin-button admin-button-secondary"
            prefetch={false}
          >
            Все заказы
          </Link>
        </div>
        {dashboard.recentOrders.length ? (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th scope="col">Номер</th>
                  <th scope="col">Дата (МСК)</th>
                  <th scope="col">Город</th>
                  <th scope="col">Статус</th>
                  <th scope="col">Сумма</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.recentOrders.map((order) => {
                  const status = parseOrderStatus(order.status);
                  return (
                    <tr key={order.id.toString()}>
                      <th scope="row">
                        <Link href={`/admin/orders/${order.id}/`} prefetch={false}>
                          №{order.id.toString()}
                        </Link>
                      </th>
                      <td>
                        <time dateTime={order.createdAt.toISOString()}>
                          {formatMoscowDate(order.createdAt, "medium")}
                        </time>
                      </td>
                      <td>{order.pickupCity}</td>
                      <td>
                        <span className="admin-badge" data-status={status}>
                          {status ? orderStatusLabels[status] : order.status}
                        </span>
                      </td>
                      <td>
                        {formatOrderMoney(order.totalMinor ?? order.itemsSubtotalMinor)}
                        <small className={styles.amountHint + " admin-muted"}>
                          {order.totalMinor === null ? "без доставки" : "с доставкой"}
                        </small>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className={styles.ordersEmpty + " admin-muted"}>
            Заявок пока нет. Новые заявки с витрины появятся здесь.
          </p>
        )}
      </section>
    </>
  );
}

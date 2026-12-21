import { getPrisma } from "@/prisma/prisma-client";
import { ordersEnabled, requireAdmin } from "@/shared/lib/server";

type DailyOrderCount = { day: string; count: number };

export async function readAdminDashboard() {
  await requireAdmin();
  if (!process.env.DATABASE_URL) return null;

  const prisma = getPrisma();
  const statusesQuery = prisma.order.groupBy({ by: ["status"], _count: { _all: true } });
  const productsQuery = prisma.product.groupBy({ by: ["isPublished"], _count: { _all: true } });
  const [statuses, products, withoutPrice, recentOrders, dailyOrders] = await prisma.$transaction(
    [
      statusesQuery,
      productsQuery,
      prisma.productVariant.count({
        where: {
          product: { isPublished: true },
          availability: { not: "unavailable" },
          OR: [{ priceMinor: null }, { priceMinor: { lte: 0 } }],
        },
      }),
      prisma.order.findMany({
        take: 8,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        select: {
          id: true,
          status: true,
          createdAt: true,
          pickupCity: true,
          itemsSubtotalMinor: true,
          totalMinor: true,
        },
      }),
      prisma.$queryRaw<DailyOrderCount[]>`
      WITH bounds AS (
        SELECT (now() AT TIME ZONE 'Europe/Moscow')::date AS today
      ),
      orders_by_day AS (
        SELECT (created_at AT TIME ZONE 'Europe/Moscow')::date AS day, count(*)::int AS count
        FROM orders, bounds
        WHERE created_at >= ((bounds.today - 13)::timestamp AT TIME ZONE 'Europe/Moscow')
          AND created_at < ((bounds.today + 1)::timestamp AT TIME ZONE 'Europe/Moscow')
        GROUP BY 1
      )
      SELECT to_char(bounds.today - offsets.days, 'YYYY-MM-DD') AS day,
        coalesce(orders_by_day.count, 0) AS count
      FROM bounds
      CROSS JOIN generate_series(13, 0, -1) AS offsets(days)
      LEFT JOIN orders_by_day ON orders_by_day.day = bounds.today - offsets.days
      ORDER BY day
    `,
    ],
    { isolationLevel: "RepeatableRead" },
  );

  const byStatus = new Map(statuses.map(({ status, _count }) => [status, _count._all]));
  return {
    byStatus,
    publishedProducts: products.find((product) => product.isPublished)?._count._all ?? 0,
    drafts: products.find((product) => !product.isPublished)?._count._all ?? 0,
    withoutPrice,
    recentOrders,
    dailyOrders,
    acceptsOrders: ordersEnabled(),
  };
}

import { adminPhotoSelect } from "./admin-catalog.server";
import { minorUnitsPerRuble } from "@/shared/config";
import { formatNumber } from "@/shared/lib";
import { getPrisma } from "@/prisma/prisma-client";
import { requireAdmin } from "@/shared/lib/server";

export const orderStatuses = ["requested", "confirmed", "completed", "cancelled"] as const;
export type OrderStatus = (typeof orderStatuses)[number];
export const orderStatusLabels: Record<OrderStatus, string> = {
  requested: "Новая",
  confirmed: "Подтверждена",
  completed: "Завершена",
  cancelled: "Отменена",
};

const pageSize = 20;
const maxBigInt = BigInt("9223372036854775807");
const minorPerRuble = BigInt(minorUnitsPerRuble);

export function formatOrderMoney(value: bigint | null) {
  if (value === null) return "Уточняется";
  const kopecks = value % minorPerRuble;
  const fraction = kopecks ? "," + kopecks.toString().padStart(2, "0") : "";
  return formatNumber(value / minorPerRuble) + fraction + " ₽";
}

export function parseOrderStatus(value: string) {
  return orderStatuses.find((status) => status === value);
}

function parseOrderId(value: string) {
  if (!/^[1-9]\d{0,18}$/.test(value)) return null;
  const id = BigInt(value);
  return id <= maxBigInt ? id : null;
}

export async function listAdminOrders(filters: {
  status?: OrderStatus;
  number: string;
  page: number;
}) {
  await requireAdmin();
  if (!process.env.DATABASE_URL) return null;
  const id = filters.number ? parseOrderId(filters.number) : undefined;
  if (id === null) return { invalidNumber: true as const, count: 0, page: 1, pages: 1, orders: [] };

  return getPrisma().$transaction(
    async (tx) => {
      const where = { id, status: filters.status };
      const count = await tx.order.count({ where });
      const pages = Math.max(1, Math.ceil(count / pageSize));
      const page = Math.min(filters.page, pages);
      const orders = await tx.order.findMany({
        where,
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          status: true,
          recipientName: true,
          pickupCity: true,
          createdAt: true,
          itemsSubtotalMinor: true,
          totalMinor: true,
          _count: { select: { items: true } },
        },
      });
      return { invalidNumber: false as const, count, page, pages, orders };
    },
    { isolationLevel: "RepeatableRead" },
  );
}

export async function getAdminOrder(value: string) {
  await requireAdmin();
  const id = parseOrderId(value);
  if (id === null || !process.env.DATABASE_URL) return null;

  return getPrisma().order.findUnique({
    where: { id },
    select: {
      id: true,
      status: true,
      recipientName: true,
      recipientPhone: true,
      receiptEmail: true,
      pickupCity: true,
      pickupAddress: true,
      pickupCode: true,
      createdAt: true,
      updatedAt: true,
      itemsSubtotalMinor: true,
      deliveryMinor: true,
      totalMinor: true,
      items: {
        orderBy: { skuSnapshot: "asc" },
        select: {
          variantId: true,
          variant: { select: { product: { select: adminPhotoSelect } } },
          skuSnapshot: true,
          brandNameSnapshot: true,
          productNameSnapshot: true,
          variantLabelSnapshot: true,
          quantity: true,
          unitPriceMinor: true,
        },
      },
    },
  });
}

const allowedTransitions: Record<OrderStatus, readonly OrderStatus[]> = {
  requested: ["confirmed", "cancelled"],
  confirmed: ["completed", "cancelled"],
  completed: [],
  cancelled: [],
};

function parseDeliveryMinor(value: FormDataEntryValue | null) {
  if (typeof value !== "string" || !/^\d{1,9}([,.]\d{1,2})?$/.test(value.trim())) return null;
  const [whole, fraction = ""] = value.trim().split(/[,.]/);
  return BigInt(whole) * minorPerRuble + BigInt(fraction.padEnd(2, "0"));
}

export async function transitionAdminOrder(
  value: string,
  expected: OrderStatus,
  target: OrderStatus,
  data: FormData,
) {
  await requireAdmin();
  const id = parseOrderId(value);
  if (!id) return "invalid";
  if (!parseOrderStatus(expected) || !allowedTransitions[expected].includes(target)) return "state";

  const deliveryMinor =
    target === "confirmed" && data instanceof FormData
      ? parseDeliveryMinor(data.get("delivery"))
      : null;
  if (target === "confirmed" && deliveryMinor === null) return "delivery";

  try {
    return await getPrisma().$transaction(async (tx) => {
      const current = await tx.order.findUnique({
        where: { id, status: expected },
        select: { itemsSubtotalMinor: true },
      });
      if (!current) return "state";

      const result = await tx.order.updateMany({
        where: { id, status: expected, itemsSubtotalMinor: current.itemsSubtotalMinor },
        data: {
          status: target,
          ...(deliveryMinor === null
            ? {}
            : {
                deliveryMinor,
                totalMinor: current.itemsSubtotalMinor + deliveryMinor,
              }),
        },
      });
      return result.count === 1 ? "updated" : "state";
    });
  } catch {
    return "failed";
  }
}

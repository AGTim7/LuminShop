import { checkoutLimits, maxCartQuantity } from "@/shared/config";
import { createHash } from "node:crypto";
import { z } from "zod";
import { getPrisma } from "@/prisma/prisma-client";

const checkoutSchema = z.object({
  requestId: z.uuid(),
  fullName: z.string().trim().min(2).max(checkoutLimits.fullName),
  phone: z
    .string()
    .trim()
    .max(checkoutLimits.phone)
    .regex(/^[+\d\s()-]+$/)
    .refine((value) => /^\d{10,15}$/.test(value.replace(/\D/g, ""))),
  receiptEmail: z.string().trim().max(checkoutLimits.receiptEmail).pipe(z.email()).optional(),
  pickupCity: z.string().trim().min(1).max(checkoutLimits.pickupCity),
  pickupAddress: z.string().trim().min(1).max(checkoutLimits.pickupAddress),
  pickupCode: z.string().trim().min(1).max(checkoutLimits.pickupCode),
  russianPickup: z.literal(true),
  items: z
    .array(
      z.object({
        sku: z.string().trim().min(1).max(120),
        quantity: z.number().int().min(1).max(maxCartQuantity),
        expectedPriceMinor: z.number().int().positive(),
      }),
    )
    .min(1)
    .max(checkoutLimits.orderLines),
});

export function ordersEnabled() {
  return Boolean(process.env.DATABASE_URL) && process.env.LUMIN_ENABLE_ORDERS === "true";
}

export async function submitOrder(input: unknown) {
  if (!ordersEnabled()) return { ok: false as const, error: "Приём заявок пока отключён." };
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success)
    return {
      ok: false as const,
      error: "Проверьте данные получателя, почту для чека, пункт выдачи и позиции корзины.",
    };

  const { requestId, items, ...recipient } = parsed.data;
  const requested = new Map<string, { quantity: number; expectedPriceMinor: number }>();
  for (const { sku, quantity, expectedPriceMinor } of items) {
    const previous = requested.get(sku);
    const combined = (previous?.quantity ?? 0) + quantity;
    if (combined > maxCartQuantity)
      return {
        ok: false as const,
        error: "Можно выбрать до " + maxCartQuantity + " единиц одного варианта.",
      };
    if (previous && previous.expectedPriceMinor !== expectedPriceMinor) {
      return {
        ok: false as const,
        error: "Для одного варианта указаны разные цены. Проверьте корзину.",
      };
    }
    requested.set(sku, { quantity: combined, expectedPriceMinor });
  }
  const lines = [...requested.entries()]
    .map(([sku, { quantity }]) => [sku, quantity] as const)
    .sort(([a], [b]) => a.localeCompare(b, "en"));
  const requestHash = createHash("sha256")
    .update(JSON.stringify([recipient, lines]))
    .digest("hex");
  const select = { id: true, requestHash: true } as const;

  try {
    return await getPrisma().$transaction(async (tx) => {
      // Serialize retries for the same key before looking up or creating an order.
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtextextended(${requestId.toLowerCase()}::text, 0))`;
      const existing = await tx.order.findUnique({ where: { requestId }, select });
      if (existing) {
        return existing.requestHash === requestHash
          ? { ok: true as const, number: existing.id.toString() }
          : {
              ok: false as const,
              error: "Состав заявки изменился. Отправьте её с новым номером запроса.",
            };
      }

      const variants = await tx.productVariant.findMany({
        where: {
          sku: { in: [...requested.keys()] },
          priceMinor: { gt: 0 },
          availability: { not: "unavailable" },
          product: { isPublished: true },
        },
        include: { product: { include: { brand: true } } },
      });
      const current = new Map(variants.map((variant) => [variant.sku, variant]));
      const unavailableSkus = [...requested.keys()].filter((sku) => !current.has(sku));
      const changedPrices = variants.flatMap(({ sku, priceMinor }) =>
        priceMinor === BigInt(requested.get(sku)!.expectedPriceMinor)
          ? []
          : [{ sku, priceMinor: Number(priceMinor) }],
      );
      if (unavailableSkus.length || changedPrices.length) {
        return {
          ok: false as const,
          error: "Состав или стоимость корзины изменились. Проверьте позиции перед отправкой.",
          review: { unavailableSkus, changedPrices },
        };
      }
      const snapshots = variants.map((variant) => ({
        variantId: variant.id,
        quantity: requested.get(variant.sku)!.quantity,
        skuSnapshot: variant.sku,
        brandNameSnapshot: variant.product.brand.name,
        productNameSnapshot: variant.product.name,
        variantLabelSnapshot: variant.label,
        unitPriceMinor: variant.priceMinor!,
      }));
      const subtotal = snapshots.reduce(
        (sum, line) => sum + line.unitPriceMinor * BigInt(line.quantity),
        BigInt(0),
      );
      const order = await tx.order.create({
        data: {
          requestId,
          requestHash,
          recipientName: recipient.fullName,
          recipientPhone: recipient.phone,
          receiptEmail: recipient.receiptEmail ?? null,
          pickupCity: recipient.pickupCity,
          pickupAddress: recipient.pickupAddress,
          pickupCode: recipient.pickupCode,
          itemsSubtotalMinor: subtotal,
          items: { createMany: { data: snapshots } },
        },
        select,
      });
      return { ok: true as const, number: order.id.toString() };
    });
  } catch {
    return {
      ok: false as const,
      error: "Заявка пока недоступна. Попробуйте отправить её ещё раз.",
    };
  }
}

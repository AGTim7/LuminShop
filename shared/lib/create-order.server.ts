import { createHash } from "node:crypto";
import { z } from "zod";
import { getPrisma } from "@/prisma/prisma-client";

const checkoutSchema = z.object({
  requestId: z.uuid(),
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(24).regex(/^[+\d\s()-]+$/).refine(value => /^\d{10,15}$/.test(value.replace(/\D/g, ""))),
  pickupCity: z.string().trim().min(1).max(80),
  pickupAddress: z.string().trim().min(1).max(220),
  pickupCode: z.string().trim().max(25),
  russianPickup: z.literal(true),
  items: z.array(z.object({ sku: z.string().trim().min(1).max(120), quantity: z.number().int().min(1).max(10) })).min(1).max(100),
});

export function ordersEnabled() {
  return Boolean(process.env.DATABASE_URL) && process.env.LUMIN_ENABLE_ORDERS === "true";
}

export async function submitOrder(input: unknown) {
  if (!ordersEnabled()) return { ok: false as const, error: "Приём заявок пока отключён." };
  const parsed = checkoutSchema.safeParse(input);
  if (!parsed.success) return { ok: false as const, error: "Проверьте данные получателя, пункт выдачи и позиции корзины." };

  const { requestId, items, ...recipient } = parsed.data;
  const quantities = new Map<string, number>();
  for (const { sku, quantity } of items) quantities.set(sku, (quantities.get(sku) ?? 0) + quantity);
  if ([...quantities.values()].some(quantity => quantity > 10)) {
    return { ok: false as const, error: "Можно выбрать до 10 единиц одного варианта." };
  }
  const lines = [...quantities.entries()].sort(([a], [b]) => a.localeCompare(b, "en"));
  const requestHash = createHash("sha256").update(JSON.stringify([recipient, lines])).digest("hex");
  const prisma = getPrisma();
  const select = { id: true, requestHash: true } as const;

  try {
    return await prisma.$transaction(async tx => {
      // Serialize retries for the same key before looking up or creating an order.
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(hashtextextended(${requestId.toLowerCase()}::text, 0))`;
      const existing = await tx.order.findUnique({ where: { requestId }, select });
      if (existing) {
        return existing.requestHash === requestHash
          ? { ok: true as const, number: existing.id.toString() }
          : { ok: false as const, error: "Состав заявки изменился. Отправьте её с новым номером запроса." };
      }

      const variants = await tx.productVariant.findMany({
        where: {
          sku: { in: [...quantities.keys()] },
          priceMinor: { gt: 0 },
          availability: { not: "unavailable" },
          product: { isPublished: true },
        },
        include: { product: { include: { brand: true } } },
      });
      if (variants.length !== lines.length) {
        return { ok: false as const, error: "Цена или наличие одного из вариантов изменились. Проверьте корзину." };
      }
      const snapshots = variants.map(variant => ({
        variantId: variant.id,
        quantity: quantities.get(variant.sku)!,
        skuSnapshot: variant.sku,
        brandNameSnapshot: variant.product.brand.name,
        productNameSnapshot: variant.product.name,
        variantLabelSnapshot: variant.label,
        unitPriceMinor: variant.priceMinor!,
      }));
      const subtotal = snapshots.reduce((sum, line) => sum + line.unitPriceMinor * BigInt(line.quantity), BigInt(0));
      const order = await tx.order.create({
        data: {
          requestId, requestHash, recipientName: recipient.fullName, recipientPhone: recipient.phone,
          pickupCity: recipient.pickupCity, pickupAddress: recipient.pickupAddress,
          pickupCode: recipient.pickupCode || null, itemsSubtotalMinor: subtotal,
          items: { createMany: { data: snapshots } },
        },
        select,
      });
      return { ok: true as const, number: order.id.toString() };
    });
  } catch {
    return { ok: false as const, error: "Заявка пока недоступна. Попробуйте отправить её ещё раз." };
  }
}

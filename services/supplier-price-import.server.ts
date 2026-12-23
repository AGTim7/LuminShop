import "server-only";

import { Prisma } from "@/prisma/generated/client";
import { getPrisma } from "@/prisma/prisma-client";
import { matchSupplierPrices } from "@/shared/lib/supplier-price-matching";
import { readSupplierPriceWorkbook } from "@/shared/lib/supplier-price-workbook.server";
import type { SupplierPriceImportResult, SupplierPriceVariant } from "@/types";

export async function importSupplierPrices(file: Buffer): Promise<SupplierPriceImportResult> {
  const { offers, invalidRows } = await readSupplierPriceWorkbook(file);
  return getPrisma().$transaction(
    async (tx) => {
      // Share the catalog import lock and the pricing trigger's exchange-rate lock.
      await tx.$queryRaw`SELECT 1 FROM pg_advisory_xact_lock(479895913044167540::bigint)`;
      await tx.$queryRaw`
        SELECT 1 FROM catalog_exchange_rates WHERE key = 'USD_RUB' FOR SHARE
      `;
      const variants: SupplierPriceVariant[] = await tx.productVariant.findMany({
        select: {
          id: true,
          volumeMl: true,
          typeLabel: true,
          formatLabel: true,
          supplierPriceNames: true,
          product: { select: { name: true, audience: true, brand: { select: { name: true } } } },
        },
      });
      const { updates, unmatched } = matchSupplierPrices(variants, offers);
      const result = { changed: 0, unchanged: 0, unmatched: invalidRows + unmatched };
      if (!updates.length) return result;

      const ids = JSON.stringify(updates.map(({ variantId }) => variantId));
      const before = await tx.$queryRaw<{ id: bigint; price_minor: bigint | null }[]>`
        SELECT id, price_minor FROM product_variants
        WHERE id IN (SELECT value::bigint FROM jsonb_array_elements_text(${ids}::jsonb))
        ORDER BY id FOR UPDATE
      `;

      await tx.$executeRaw`
        INSERT INTO catalog_supplier_prices (variant_id, minimum_usd, best_supplier, suppliers, price_date)
        SELECT variant.id, entry."minimumUsd", entry."bestSupplier", entry.suppliers, entry."priceDate"
        FROM jsonb_to_recordset(${JSON.stringify(updates)}::jsonb) AS entry(
          "variantId" bigint, "minimumUsd" numeric, "bestSupplier" text, suppliers text[], "priceDate" date
        )
        JOIN product_variants variant ON variant.id = entry."variantId"
        ON CONFLICT (variant_id) DO UPDATE
        SET minimum_usd = excluded.minimum_usd,
            best_supplier = excluded.best_supplier,
            suppliers = excluded.suppliers,
            price_date = excluded.price_date
        WHERE (catalog_supplier_prices.minimum_usd, catalog_supplier_prices.best_supplier,
               catalog_supplier_prices.suppliers, catalog_supplier_prices.price_date)
          IS DISTINCT FROM (excluded.minimum_usd, excluded.best_supplier, excluded.suppliers,
                            excluded.price_date)
      `;

      const after = await tx.$queryRaw<{ id: bigint; price_minor: bigint | null }[]>`
        SELECT id, price_minor FROM product_variants
        WHERE id IN (SELECT value::bigint FROM jsonb_array_elements_text(${ids}::jsonb))
      `;
      const previousPrices = new Map(before.map(({ id, price_minor }) => [id, price_minor]));
      for (const { id, price_minor } of after) {
        if (previousPrices.get(id) === price_minor) result.unchanged++;
        else result.changed++;
      }
      return result;
    },
    { isolationLevel: Prisma.TransactionIsolationLevel.Serializable, timeout: 60_000 },
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/shared/lib/admin-auth.server";
import {
  createAdminProduct,
  readCatalogId,
  saveAdminProduct,
  saveAdminVariant,
  type CatalogFormState,
} from "@/services/admin-catalog.server";

export async function createCatalogProduct(_: CatalogFormState, data: FormData): Promise<CatalogFormState> {
  const result = await createAdminProduct(data);
  if (!("id" in result)) return result;
  revalidatePath("/admin/catalog/");
  redirect(`/admin/catalog/${result.id}/`);
}

export async function updateCatalogProduct(
  product: string,
  version: string,
  _: CatalogFormState,
  data: FormData,
): Promise<CatalogFormState> {
  await requireAdmin();
  const id = readCatalogId(product);
  if (!id) return { error: "Карточка не найдена." };
  const result = await saveAdminProduct(id, version, data);
  if (result.error) return result;
  revalidatePath("/", "layout");
  redirect(`/admin/catalog/${product}/?saved=product`);
}

export async function updateCatalogVariant(
  product: string,
  variant: string | null,
  version: string | null,
  _: CatalogFormState,
  data: FormData,
): Promise<CatalogFormState> {
  await requireAdmin();
  const productId = readCatalogId(product);
  const variantId = variant ? readCatalogId(variant) : null;
  if (!productId || (variant && !variantId)) return { error: "Вариант не найден." };
  const result = await saveAdminVariant(productId, variantId ?? null, version, data);
  if (result.error) return result;
  revalidatePath("/", "layout");
  redirect(`/admin/catalog/${product}/?saved=variant#variants`);
}

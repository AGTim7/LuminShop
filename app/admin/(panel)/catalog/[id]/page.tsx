import Link from "next/link";
import { notFound } from "next/navigation";
import {
  adminPhotoSrc,
  catalogProductHasPhoto,
  productVersion,
  readAdminCatalogOptions,
  readAdminProduct,
  readCatalogId,
  variantVersion,
} from "@/services";
import { firstParam } from "@/shared/lib";
import type { Query } from "@/types";
import { AdminProductPhoto, ProductForm, VariantForm } from "@/shared/components/admin";
import { updateCatalogProduct, updateCatalogVariant } from "../actions";

function priceInRubles(minor: bigint | null) {
  if (minor === null) return "";
  const digits = minor.toString().padStart(3, "0");
  return `${digits.slice(0, -2)},${digits.slice(-2)}`;
}

const availabilityLabel = new Map([
  ["available", "В наличии"],
  ["unknown", "Наличие уточняется"],
  ["unavailable", "Недоступен"],
]);

export default async function CatalogProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Query>;
}) {
  const { id } = await params;
  const productId = readCatalogId(id);
  if (!productId) notFound();
  const [product, options, search] = await Promise.all([
    readAdminProduct(productId),
    readAdminCatalogOptions(),
    searchParams,
  ]);
  if (!product || !options) notFound();
  const saved = firstParam(search.saved);
  const productPath = "/product/" + encodeURIComponent(product.slug) + "/";
  const productRevision = productVersion(product);

  return (
    <>
      <header className="admin-page-header">
        <div className="admin-product-heading">
          <AdminProductPhoto src={adminPhotoSrc(product)} />
          <div>
            <h1>{product.name}</h1>
            <p>
              {product.brand.name} · {product.isPublished ? "Опубликован" : "Снят с витрины"}
              {!catalogProductHasPhoto(product) && " · Без фото"}
            </p>
          </div>
        </div>
        <div className="tw:flex tw:flex-wrap tw:gap-2">
          <a href="#variants" className="admin-button admin-button-secondary">
            К вариантам
          </a>
          {product.isPublished && (
            <Link href={productPath} className="admin-button admin-button-secondary">
              На витрине
            </Link>
          )}
          <Link href="/admin/catalog/" className="admin-button admin-button-secondary">
            К каталогу
          </Link>
        </div>
      </header>
      {saved === "product" && <p role="status">Карточка сохранена.</p>}
      <ProductForm
        key={productRevision}
        {...options}
        action={updateCatalogProduct.bind(null, id, productRevision)}
        privatePhoto={catalogProductHasPhoto({
          image: [],
          privateCatalogPhoto: product.privateCatalogPhoto,
        })}
        product={{
          slug: product.slug,
          name: product.name,
          brandId: product.brandId.toString(),
          audience: product.audience ?? "",
          typeLabel: product.typeLabel,
          seoTitle: product.seoTitle,
          seoDescription: product.seoDescription ?? "",
          image: product.image.join("\n"),
          flags: product.flags.map(({ flag }) => flag).join(","),
          notes: product.notes.map(({ noteId }) => noteId.toString()).join(","),
          isPublished: product.isPublished,
        }}
      />
      <section id="variants" className="admin-stack">
        <h2>Варианты товара</h2>
        {saved === "variant" && <p role="status">Вариант сохранён.</p>}
        {product.variants.map((item) => {
          const price = priceInRubles(item.priceMinor);
          const revision = variantVersion(item);
          return (
            <details key={`${item.id}:${revision}`} className="admin-panel">
              <summary>
                <strong>{item.label}</strong> · {item.sku} ·{" "}
                {price ? price + " ₽" : "Цена уточняется"} ·{" "}
                {availabilityLabel.get(item.availability)}
              </summary>
              {item._count.orderItems > 0 && (
                <p className="admin-muted">
                  Этот SKU используется в заказах. Чтобы остановить продажи, отметьте его
                  недоступным.
                </p>
              )}
              <VariantForm
                action={updateCatalogVariant.bind(null, id, item.id.toString(), revision)}
                variant={{
                  sku: item.sku,
                  label: item.label,
                  typeLabel: item.typeLabel,
                  formatLabel: item.formatLabel,
                  volumeMl: item.volumeMl?.toString() ?? "",
                  price,
                  availability: item.availability,
                  preview: item.previewPosition !== null,
                  supplier: item.supplierPrice?.bestSupplier,
                  basePrice: priceInRubles(item.basePriceMinor),
                  supplierPriceNames: item.supplierPriceNames.join("\n"),
                }}
              />
            </details>
          );
        })}
        <details
          className="admin-panel"
          open={!product.variants.length}
          key={product.variants.length}
        >
          <summary>Добавить вариант</summary>
          <VariantForm action={updateCatalogVariant.bind(null, id, null, null)} />
        </details>
      </section>
    </>
  );
}

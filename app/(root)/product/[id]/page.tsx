import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/services";
import { firstParam } from "@/shared/lib";
import type { Query } from "@/types";
import { ProductDetail } from "@/shared/components/product/product-detail";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await catalog.product((await params).id);
  if (!product) return {};
  const title = product.seo.title + " — Lumin";
  const description =
    product.seo.description ||
    [product.brand, product.name, product.type, product.notes.slice(0, 3).join(", ")]
      .filter(Boolean)
      .join(" · ");
  return { title, description, openGraph: { type: "website", title, description } };
}

export default async function ProductPage({ params, searchParams }: Props) {
  const product = await catalog.product((await params).id);
  if (!product) notFound();
  const sku = firstParam((await searchParams).sku);
  const initialSku = product.volumes.find((variant) => variant.sku === sku)?.sku;
  return <ProductDetail product={product} initialSku={initialSku} />;
}

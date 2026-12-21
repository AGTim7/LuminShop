import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/services";
import { brandPath } from "@/shared/lib";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types";

type Props = { params: Promise<{ brand: string }>; searchParams: Promise<Query> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await catalog.brand((await params).brand);
  return entry ? { title: entry.name + " — Lumin" } : {};
}

export default async function BrandPage({ params, searchParams }: Props) {
  const entry = await catalog.brand((await params).brand);
  if (!entry) notFound();
  return (
    <CatalogPage
      title={entry.name}
      path={brandPath(entry.slug)}
      query={await searchParams}
      scope={{ brand: entry.slug }}
    />
  );
}

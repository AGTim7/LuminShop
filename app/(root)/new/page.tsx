import { storefrontMetadata } from "@/shared/lib/storefront-metadata";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types/models";

export const metadata = storefrontMetadata("new");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  return <CatalogPage title="Новинки" path="/new/" query={await searchParams} scope={{"collection":"new"}} />;
}

import { storefrontMetadata } from "@/shared/lib/storefront-metadata";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types/models";

export const metadata = storefrontMetadata("catalog");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  return <CatalogPage title="Весь каталог" path="/catalog/" query={await searchParams} />;
}

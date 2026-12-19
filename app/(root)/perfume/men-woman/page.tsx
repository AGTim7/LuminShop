import { storefrontMetadata } from "@/shared/lib/storefront-metadata";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types/models";

export const metadata = storefrontMetadata("perfume_men-woman");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  return <CatalogPage title="Парфюмерия унисекс" path="/perfume/men-woman/" query={await searchParams} scope={{"audience":"unisex"}} />;
}

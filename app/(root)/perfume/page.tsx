import { storefrontMetadata } from "@/shared/lib";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types";

export const metadata = storefrontMetadata("perfume");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  return <CatalogPage title="Парфюмерия" path="/perfume/" query={await searchParams} />;
}

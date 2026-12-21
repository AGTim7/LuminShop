import { storefrontMetadata } from "@/shared/lib";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types";

export const metadata = storefrontMetadata("sale");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  return (
    <CatalogPage
      title="Распродажа"
      path="/sale/"
      query={await searchParams}
      scope={{ collection: "sale" }}
    />
  );
}

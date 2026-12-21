import { storefrontMetadata } from "@/shared/lib";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types";

export const metadata = storefrontMetadata("perfume_women");

export default async function Page({ searchParams }: { searchParams: Promise<Query> }) {
  return (
    <CatalogPage
      title="Парфюмерия для женщин"
      path="/perfume/women/"
      query={await searchParams}
      scope={{ audience: "women" }}
    />
  );
}

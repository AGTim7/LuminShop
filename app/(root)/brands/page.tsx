import { storefrontMetadata } from "@/shared/lib/storefront-metadata";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { catalog } from "@/services/catalog.server";
import { firstParam } from "@/shared/lib/format";
import type { Query } from "@/types/models";
import { BrandDirectory } from "./_components/brand-directory";

const categories = new Set(["favorite", "popular", "elite", "selective", "oriental"]);

export const metadata = storefrontMetadata("brands");

export default async function BrandsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const selection = firstParam((await searchParams).category);
  const category = categories.has(selection) ? selection : "";
  const brands = !category || category === "favorite" ? await catalog.brands() : [];
  return <main id="main">
    <div className="wrap">
      <Breadcrumbs current="Бренды" />
      <div className="page-head"><div>
        <p className="eyebrow">Имена, за которыми стоят истории</p>
        <h1>Бренды</h1>
        <p>У каждого дома свой почерк. Найдите знакомое имя или откройте новый мир парфюмерии.</p>
      </div></div>
      <BrandDirectory key={category} category={category} brands={brands} />
    </div>
  </main>;
}

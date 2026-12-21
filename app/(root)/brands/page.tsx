import { brandCategories } from "@/shared/config";
import { storefrontMetadata, firstParam } from "@/shared/lib";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { catalog } from "@/services";
import type { Query } from "@/types";
import { BrandDirectory } from "@/shared/components/brands/brand-directory";

export const metadata = storefrontMetadata("brands");

export default async function BrandsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const selection = firstParam((await searchParams).category);
  const category = brandCategories.some(([value]) => value === selection) ? selection : "";
  const brands = !category || category === "favorite" ? await catalog.brands() : [];
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs current="Бренды" />
        <div className="page-head">
          <div>
            <p className="eyebrow">Имена, за которыми стоят истории</p>
            <h1>Бренды</h1>
            <p>
              У каждого дома свой почерк. Найдите знакомое имя или откройте новый мир парфюмерии.
            </p>
          </div>
        </div>
        <BrandDirectory key={category} category={category} brands={brands} />
      </div>
    </main>
  );
}

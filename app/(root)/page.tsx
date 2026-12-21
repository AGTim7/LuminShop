import { homeProductLimit } from "@/shared/config";
import { catalog } from "@/services";
import { storefrontMetadata } from "@/shared/lib";
import { ProductCards } from "@/shared/components/catalog/product-card";
import { HomeCollections } from "@/shared/components/home/home-collections";
import { HomeContent } from "@/shared/components/home/home-content";

export const metadata = storefrontMetadata("home");

export default async function Home() {
  const [products, selective, stats] = await Promise.all([
    catalog.featured(homeProductLimit),
    catalog.featured(homeProductLimit, "selective"),
    catalog.stats(),
  ]);
  return (
    <HomeContent
      stats={stats}
      featured={<ProductCards products={products} />}
      collections={
        <HomeCollections products={products} selective={selective} limit={homeProductLimit} />
      }
    />
  );
}

import { catalog } from "@/services/catalog.server";
import { storefrontMetadata } from "@/shared/lib/storefront-metadata";
import { ProductCards } from "@/shared/components/catalog/product-card";
import { HomeCollections } from "./_components/home-collections";
import { HomeContent } from "./_components/home-content";

export const metadata = storefrontMetadata("home");

const productLimit = 6;

export default async function Home() {
  const [products, selective, stats] = await Promise.all([
    catalog.featured(productLimit),
    catalog.featured(productLimit, "selective"),
    catalog.stats(),
  ]);
  return <HomeContent stats={stats} featured={<ProductCards products={products} />}
    collections={<HomeCollections products={products} selective={selective} limit={productLimit} />} />;
}

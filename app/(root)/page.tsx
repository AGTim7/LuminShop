import { campaigns, homeProductLimit } from "@/shared/config";
import { catalog } from "@/services";
import { storefrontMetadata } from "@/shared/lib";
import { ProductCards } from "@/shared/components/catalog/product-card";
import { HomeCollections } from "@/shared/components/home";
import { HomeContent } from "@/shared/components/home/home-content";

export const metadata = storefrontMetadata("home");

export default async function Home() {
  const [products, selective, stats, stories, brands] = await Promise.all([
    catalog.featured(homeProductLimit * 2),
    catalog.featured(homeProductLimit, "selective"),
    catalog.stats(),
    catalog.byIds(campaigns.map(({ id }) => id)),
    catalog.brands(),
  ]);
  return (
    <HomeContent
      stats={stats}
      brands={brands.toSorted((a, b) => b.count - a.count).slice(0, 12)}
      slides={campaigns.flatMap((campaign) => {
        const product = stories.find((p) => p.id === campaign.id);
        return product
          ? [{ ...campaign, name: product.name, brand: product.brand, url: product.url }]
          : [];
      })}
      featured={<ProductCards products={products.slice(0, homeProductLimit)} />}
      collections={
        <HomeCollections products={products} selective={selective} limit={homeProductLimit} />
      }
    />
  );
}

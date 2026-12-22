import { ArrowUpRight } from "lucide-react";
import type { DirectoryEntry } from "@/types";
import { brandPath, formatNumber } from "@/shared/lib";
import type { Campaign } from "@/shared/config";
import Link from "next/link";
import type { ReactNode } from "react";
import { CampaignGallery } from "./campaign-gallery";
import { FeaturedRail } from "./featured-rail";

const categories = [
  ["women", "Для неё"],
  ["men", "Для него"],
  ["men-woman", "Унисекс"],
] as const;

export function HomeContent({
  featured,
  collections,
  stats,
  slides,
  brands,
}: {
  brands: DirectoryEntry[];
  featured: ReactNode;
  collections: ReactNode;
  stats: { productCount: number; brandCount: number };
  slides: Campaign[];
}) {
  return (
    <main id="main" data-page="home">
      <CampaignGallery slides={slides} />
      <div className="wrap">
        <FeaturedRail>{featured}</FeaturedRail>
      </div>
      <nav className="portrait-links" aria-label="Выбрать парфюмерию">
        {categories.map(([path, label]) => (
          <Link className="portrait" key={path} href={`/perfume/${path}/`}>
            <span>{label}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div className="wrap">
        <section className="store-section" id="collection">
          <div className="store-heading">
            <h2>Коллекция</h2>
            <Link href="/perfume/" className="text-link">
              Весь каталог <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          {collections}
        </section>
        <section className="store-directory" id="brands" aria-label="Каталог Lumin">
          <dl className="home-about-facts">
            <div>
              <dt>
                <Link href="/perfume/">
                  Ароматы <ArrowUpRight aria-hidden="true" />
                </Link>
              </dt>
              <dd>{formatNumber(stats.productCount)}</dd>
            </div>
            <div>
              <dt>
                <Link href="/brands/">
                  Парфюмерные дома <ArrowUpRight aria-hidden="true" />
                </Link>
              </dt>
              <dd>{formatNumber(stats.brandCount)}</dd>
            </div>
          </dl>
          <div className="brand-index">
            {brands.map((brand) => (
              <Link key={brand.slug} prefetch={false} href={brandPath(brand.slug)}>
                {brand.name}
              </Link>
            ))}
          </div>
          <Link href="/notes/" className="text-link">
            Поиск по нотам <ArrowUpRight aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}

import { ArrowUpRight } from "lucide-react";
import { FavoriteProductButton } from "@/shared/components/catalog/client";
import { highestPricedOffer, money } from "@/shared/lib";
import type { Product } from "@/types";

export function ProductCards({
  products,
  offerSkus,
}: {
  products: Product[];
  offerSkus?: ReadonlyMap<string, string>;
}) {
  return (
    <>
      {products.map((product) => {
        const title = `${product.brand.toLocaleUpperCase("ru")} ${product.name}`;
        const sku = offerSkus?.get(product.id);
        const offer =
          sku === undefined
            ? highestPricedOffer(product.volumes)
            : product.volumes.find((variant) => variant.sku === sku);
        const href = offer
          ? product.url + "?" + new URLSearchParams({ sku: offer.sku })
          : product.url;
        return (
          <article className="product-card" data-product-card={product.id} key={product.id}>
            <div className="product-visual">
              <a href={href} aria-label={title}>
                {/* eslint-disable-next-line @next/next/no-img-element -- Preserve the reference image layout and source URL. */}
                <img src={product.image} alt={title} width="360" height="420" loading="lazy" />
              </a>
              <span className="card-status">
                {offer?.available === true
                  ? "В наличии"
                  : offer?.available === null
                    ? "Наличие уточняется"
                    : "Нет в наличии"}
              </span>
              <FavoriteProductButton id={product.id} title={title} />
            </div>
            <div className="product-info">
              <p className="product-brand">{product.brand.toLocaleUpperCase("ru")}</p>
              <h3 className="product-name">
                <a href={href}>{product.name}</a>
              </h3>
              <div className="card-offers">
                {offer && (
                  <div className="card-offer">
                    <span>{offer.label}</span>
                    <strong>{money(offer.price)}</strong>
                  </div>
                )}
              </div>
              <a href={href} className="product-buy" aria-label={`Купить ${title}`}>
                <ArrowUpRight aria-hidden="true" />
                <span className="sr-only">Купить</span>
              </a>
            </div>
          </article>
        );
      })}
    </>
  );
}

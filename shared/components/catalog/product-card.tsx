import { FavoriteProductButton } from "./favorite-product-button";
import { money } from "@/shared/lib/format";
import type { Product } from "@/types/models";

export function ProductCards({ products }: { products: Product[] }) {
  return <>{products.map((product) => {
    const title = `${product.brand.toLocaleUpperCase("ru")} ${product.name}`;
    const offers = product.previewVolumes.flatMap(sku => product.volumes.filter(variant => variant.sku === sku));
    return <article className="product-card" data-product-card={product.id} key={product.id}>
      <div className="product-visual">
        <a href={product.url} aria-label={title}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Preserve the reference image layout and source URL. */}
          <img src={product.image} alt={title} width="360" height="420" loading="lazy" />
        </a>
        <span className="card-status">{product.volumes.some(offer => offer.available === true)
          ? "В наличии" : product.volumes.some(offer => offer.available === null) ? "Наличие уточняется" : "Нет в наличии"}</span>
        <FavoriteProductButton id={product.id} title={title} />
      </div>
      <div className="product-info">
        <p className="product-brand">{product.brand.toLocaleUpperCase("ru")}</p>
        <h3 className="product-name"><a href={product.url}>{product.name}</a></h3>
        <div className="card-offers">{offers.map(offer => <div className="card-offer" key={offer.sku}>
          <span>{offer.label}</span><strong>{money(offer.price)}</strong>
        </div>)}</div>
        <a href={product.url} className="product-buy" aria-label={`Купить ${title}`}>Купить</a>
      </div>
    </article>;
  })}</>;
}

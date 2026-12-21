"use client";

import Link from "next/link";
import { FavoriteProductButton } from "@/shared/components/catalog/client";
import { BagIcon } from "@/shared/components/ui/storefront-icons";
import { isPurchasableOffer, money } from "@/shared/lib";
import { useProductOptions } from "@/shared/hooks";
import type { Product } from "@/types";

export function ProductOptions({ product, initialSku }: { product: Product; initialSku?: string }) {
  const { selected, setSelected, offer, canAdd, addToCart } = useProductOptions(
    product,
    initialSku,
  );

  return (
    <>
      <div className="product-options">
        <p className="volume-heading small">Вариант и объём</p>
        <div className="volume-options" role="group" aria-label="Вариант товара">
          {product.volumes.map((variant, index) => (
            <button
              key={variant.sku}
              type="button"
              data-volume={index}
              aria-pressed={selected === index}
              disabled={!isPurchasableOffer(variant)}
              onClick={() => setSelected(index)}
            >
              <span className="volume-option-desktop">
                <span>{variant.label}</span>
                <small>{variant.type}</small>
              </span>
              <span className="volume-option-mobile">
                <span>{variant.label.split(" · ")[0]}</span>
                <small>{variant.featureLabel}</small>
              </span>
            </button>
          ))}
        </div>
        <p className="product-price-large" id="product-price" role="status" aria-atomic="true">
          {money(offer?.price)}
        </p>
      </div>
      <div className="product-purchase">
        <p className="small muted">Наличие и срок отправки подтверждаются перед заказом</p>
        <div className="product-actions">
          <button
            className="btn"
            data-add-cart={product.id}
            data-selected-volume={selected}
            disabled={!canAdd}
            onClick={addToCart}
          >
            <BagIcon />В корзину
          </button>
          <FavoriteProductButton id={product.id} title={product.brand + " " + product.name} />
        </div>
        <p className="small muted">Условия оформления и получения указаны в корзине.</p>
        <div className="detail-facts">
          <Link href="/delivery/">Доставка</Link>
          <Link href="/payment/">Оплата</Link>
          <Link href="/return/">Возврат</Link>
        </div>
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FavoriteProductButton } from "@/shared/components/catalog/favorite-product-button";
import { showShopToast } from "@/shared/components/layout/shop-toast";
import { BagIcon } from "@/shared/components/ui/storefront-icons";
import { money } from "@/shared/lib/format";
import { useShop } from "@/shared/store/shop";
import type { Product } from "@/types/models";

export function ProductOptions({ product }: { product: Product }) {
  const [selected, setSelected] = useState(() =>
    product.volumes.findIndex(variant => variant.available !== false && Boolean(variant.price)));
  const offer = product.volumes[selected];
  const canAdd = Boolean(offer?.price) && offer?.available !== false;

  useEffect(() => {
    const remember = () => useShop.getState().remember(product.id);
    const persist = useShop.persist;
    if (!persist || persist.hasHydrated()) {
      remember();
      return;
    }
    return persist.onFinishHydration(remember);
  }, [product.id]);

  function addToCart() {
    if (!offer || !canAdd) return;
    const shop = useShop.getState();
    if (shop.cart.some(row => row.sku === offer.sku && row.quantity >= 10)) {
      showShopToast("В примере можно выбрать до 10 единиц одного варианта.");
      return;
    }
    shop.add(product.id, offer.sku);
    showShopToast(product.brand.toLocaleUpperCase("ru") + " " + product.name + " добавлен в корзину", true);
  }

  return <>
    <div className="product-options">
      <p className="volume-heading small">Вариант и объём</p>
      <div className="volume-options" role="group" aria-label="Вариант товара">
        {product.volumes.map((variant, index) => <button key={variant.sku} type="button" data-volume={index}
          aria-pressed={selected === index} disabled={variant.available === false || !variant.price}
          onClick={() => setSelected(index)}>
          <span className="volume-option-desktop"><span>{variant.label}</span><small>{variant.type}</small></span>
          <span className="volume-option-mobile"><span>{variant.label.split(" · ")[0]}</span><small>{variant.featureLabel}</small></span>
        </button>)}
      </div>
      <p className="product-price-large" id="product-price" role="status" aria-atomic="true">{money(offer?.price)}</p>
    </div>
    <div className="product-purchase">
      <p className="small muted">Наличие и срок отправки подтверждаются перед заказом</p>
      <div className="product-actions">
        <button className="btn" data-add-cart={product.id} data-selected-volume={selected}
          disabled={!canAdd} onClick={addToCart}><BagIcon />В корзину</button>
        <FavoriteProductButton id={product.id} title={product.brand + " " + product.name} />
      </div>
      <p className="small muted">Можно собрать корзину и пройти пример оформления. Настоящие заказы пока не принимаются.</p>
      <div className="detail-facts"><Link href="/delivery/">Доставка</Link><Link href="/payment/">Оплата</Link><Link href="/return/">Возврат</Link></div>
    </div>
  </>;
}

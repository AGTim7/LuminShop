"use client";

import { ProductCards } from "@/shared/components/catalog/product-card";
import { useCatalogProducts } from "@/shared/lib/use-catalog-products";
import { useShop } from "@/shared/store/shop";

export function ViewedProducts({ productId }: { productId: string }) {
  const recent = useShop(state => state.recent).filter(id => id !== productId);
  const { products } = useCatalogProducts(recent);
  const items = recent.flatMap(id => products.filter(product => product.id === id)).slice(0, 4);

  return <section className="section recently-viewed" data-recent-exclude={productId} hidden={!items.length}>
    <div className="section-head"><div><p className="eyebrow">Ваши открытия</p><h2>Вы смотрели</h2></div></div>
    <div className="product-grid" id="recent-products"><ProductCards products={items} /></div>
  </section>;
}

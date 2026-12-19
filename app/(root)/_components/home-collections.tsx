"use client";

import { useState } from "react";
import { ProductCards } from "@/shared/components/catalog/product-card";
import { useCatalogProducts } from "@/shared/lib/use-catalog-products";
import { useShop } from "@/shared/store/shop";
import type { Product } from "@/types/models";

const choices = [
  ["new", "В каталоге"], ["hit", "В фокусе"], ["selective", "Селектив"], ["recent", "Вы смотрели"],
] as const;
type Choice = typeof choices[number][0];

export function HomeCollections({ products, selective, limit }: { products: Product[]; selective: Product[]; limit: number }) {
  const [choice, setChoice] = useState<Choice>("new");
  const recent = useShop((state) => state.recent);
  const viewed = useCatalogProducts(choice === "recent" ? recent : []);
  const items = {
    new: products,
    hit: products,
    selective,
    recent: recent.flatMap((id) => viewed.products.filter((product) => product.id === id)),
  }[choice].slice(0, limit);

  return <>
    <div className="collection-tabs" role="tablist" aria-label="Подборки ароматов">
      {choices.map(([id, label]) => <button key={id} role="tab" id={"home-tab-" + id} aria-controls="home-products"
        aria-selected={choice === id} data-home-tab={id} onClick={() => setChoice(id)}>{label}</button>)}
    </div>
    <div id="home-products" className="product-grid" role="tabpanel" aria-labelledby={"home-tab-" + choice}>
      <ProductCards products={items} />
    </div>
    <p className="collection-message muted" id="home-products-message" role="status" hidden={items.length > 0}>
      {choice === "recent"
        ? (viewed.loading ? "Загружаем просмотренные товары…" : viewed.failed ? "Не удалось загрузить просмотренные товары." : "Здесь появятся товары, которые вы посмотрели.")
        : "В этой подборке пока нет товаров."}
    </p>
  </>;
}

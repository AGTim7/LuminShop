"use client";

import { ProductCards } from "@/shared/components/catalog/product-card";
import { useHomeCollections } from "@/shared/hooks";
import { homeCollections } from "@/shared/config";
import type { Product } from "@/types";

export function HomeCollections({
  products,
  selective,
  limit,
}: {
  products: Product[];
  selective: Product[];
  limit: number;
}) {
  const { choice, setChoice, items, viewed } = useHomeCollections(products, selective, limit);

  return (
    <>
      <div className="collection-tabs" role="tablist" aria-label="Подборки ароматов">
        {homeCollections.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            id={"home-tab-" + id}
            aria-controls="home-products"
            aria-selected={choice === id}
            data-home-tab={id}
            onClick={() => setChoice(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div
        id="home-products"
        className="product-grid"
        role="tabpanel"
        aria-labelledby={"home-tab-" + choice}
      >
        <ProductCards products={items} />
      </div>
      <p
        className="collection-message muted"
        id="home-products-message"
        role="status"
        hidden={items.length > 0}
      >
        {choice === "recent"
          ? viewed.loading
            ? "Загружаем просмотренные товары…"
            : viewed.failed
              ? "Не удалось загрузить просмотренные товары."
              : "Здесь появятся товары, которые вы посмотрели."
          : "В этой подборке пока нет товаров."}
      </p>
    </>
  );
}

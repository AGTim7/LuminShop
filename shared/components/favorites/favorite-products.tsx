"use client";

import { ProductCards } from "@/shared/components/catalog/product-card";
import { FavoritesEmpty } from "./favorites-empty";
import { useCatalogProducts } from "@/shared/hooks";
import { useShop } from "@/shared/store/shop";

export function Favorites() {
  const ids = useShop((state) => state.favorites);
  const { products, loading, failed } = useCatalogProducts(ids);

  if (loading || failed)
    return (
      <p role="status">
        {failed ? "Не удалось загрузить избранное. Обновите страницу." : "Загружаем избранное…"}
      </p>
    );
  return (
    <>
      <div id="favorites-grid" className="product-grid saved-grid" hidden={!products.length}>
        <ProductCards products={products} />
      </div>
      {!products.length && <FavoritesEmpty />}
    </>
  );
}

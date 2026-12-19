"use client";

import { ProductCards } from "@/shared/components/catalog/product-card";
import { FavoritesEmpty } from "./favorites-empty";
import { useCatalogProducts } from "@/shared/lib/use-catalog-products";
import { useShop } from "@/shared/store/shop";

export function Favorites() {
  const ids = useShop((state) => state.favorites);
  const { products, loading, failed } = useCatalogProducts(ids);
  const items = ids.flatMap((id) => products.filter((product) => product.id === id));

  if (loading || failed) return <p role="status">{failed ? "Не удалось загрузить избранное. Обновите страницу." : "Загружаем избранное…"}</p>;
  return <>
    <div id="favorites-grid" className="product-grid saved-grid" hidden={!items.length}><ProductCards products={items} /></div>
    {!items.length && <FavoritesEmpty />}
  </>;
}

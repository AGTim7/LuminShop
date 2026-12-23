"use client";

import { useState } from "react";
import { homeCollections } from "@/shared/config";
import { useShop } from "@/shared/store/shop";
import type { Product } from "@/types";
import { useCatalogProducts } from "./use-catalog-products";

export function useHomeCollections(products: Product[], selective: Product[], limit: number) {
  const [choice, setChoice] = useState<(typeof homeCollections)[number][0]>("new");
  const recent = useShop((state) => state.recent);
  const viewed = useCatalogProducts(choice === "recent" ? recent : []);
  const items = {
    new: products.length > limit ? products.slice(limit) : products,
    hit: products,
    selective,
    recent: viewed.products,
  }[choice].slice(0, limit);

  return { choice, setChoice, items, viewed };
}

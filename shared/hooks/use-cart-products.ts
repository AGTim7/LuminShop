"use client";

import { useShop } from "@/shared/store/shop";
import { useCatalogProducts } from "./use-catalog-products";

export function useCartProducts() {
  const cart = useShop((state) => state.cart);
  return { cart, ...useCatalogProducts(cart.map((line) => line.productId)) };
}

"use client";

import { maxCartQuantity } from "@/shared/config";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";

interface ShopState {
  cart: CartLine[];
  favorites: string[];
  favoriteBrands: string[];
  recent: string[];
  add: (productId: string, sku: string) => void;
  quantity: (sku: string, quantity: number) => void;
  clear: () => void;
  removeSubmitted: (items: ReadonlyArray<Pick<CartLine, "sku" | "quantity">>) => void;
  toggleFavorite: (id: string) => void;
  toggleBrand: (slug: string) => void;
  remember: (id: string) => void;
}

const toggle = (items: string[], item: string) =>
  items.includes(item) ? items.filter((value) => value !== item) : [...items, item];

export const useShop = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      favorites: [],
      favoriteBrands: [],
      recent: [],
      add: (productId, sku) =>
        set(({ cart }) => ({
          cart: cart.some((line) => line.sku === sku)
            ? cart.map((line) =>
                line.sku === sku
                  ? { ...line, quantity: Math.min(maxCartQuantity, line.quantity + 1) }
                  : line,
              )
            : [...cart, { productId, sku, quantity: 1 }],
        })),
      quantity: (sku, quantity) =>
        set(({ cart }) => ({
          cart:
            quantity < 1
              ? cart.filter((line) => line.sku !== sku)
              : cart.map((line) =>
                  line.sku === sku
                    ? { ...line, quantity: Math.min(maxCartQuantity, Math.trunc(quantity)) }
                    : line,
                ),
        })),
      clear: () => set({ cart: [] }),
      removeSubmitted: (items) =>
        set(({ cart }) => {
          const submitted = new Map(items.map(({ sku, quantity }) => [sku, quantity]));
          return {
            cart: cart.flatMap((line) => {
              const quantity = line.quantity - (submitted.get(line.sku) ?? 0);
              return quantity > 0 ? [{ ...line, quantity }] : [];
            }),
          };
        }),
      toggleFavorite: (id) => set(({ favorites }) => ({ favorites: toggle(favorites, id) })),
      toggleBrand: (slug) =>
        set(({ favoriteBrands }) => ({ favoriteBrands: toggle(favoriteBrands, slug) })),
      remember: (id) =>
        set(({ recent }) => ({
          recent: [id, ...recent.filter((item) => item !== id)].slice(0, 24),
        })),
    }),
    { name: "lumin-shop-v2", skipHydration: true },
  ),
);

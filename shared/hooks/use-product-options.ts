"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { showCartAdded } from "@/shared/components/cart/client/cart-added-toast";
import { maxCartQuantity } from "@/shared/config";
import { isPurchasableOffer } from "@/shared/lib";
import { useShop } from "@/shared/store/shop";
import type { Product } from "@/types";

export function useProductOptions(product: Product, initialSku?: string) {
  const [selected, setSelected] = useState(() => {
    const initial = product.volumes.findIndex((variant) => variant.sku === initialSku);
    return initial >= 0
      ? initial
      : product.volumes.findIndex((variant) => isPurchasableOffer(variant));
  });
  const offer = product.volumes[selected];
  const canAdd = isPurchasableOffer(offer);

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
    if (shop.cart.some((row) => row.sku === offer.sku && row.quantity >= maxCartQuantity)) {
      toast.error("Можно добавить до " + maxCartQuantity + " единиц одного варианта.", {
        id: "cart-add",
      });
      return;
    }
    shop.add(product.id, offer.sku);
    showCartAdded(product.brand + " " + product.name);
  }

  return { selected, setSelected, offer, canAdd, addToCart };
}

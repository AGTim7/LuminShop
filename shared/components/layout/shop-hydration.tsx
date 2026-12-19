"use client";

import { useEffect } from "react";
import { useShop } from "@/shared/store/shop";

export function ShopHydration() {
  useEffect(() => {
    void useShop.persist?.rehydrate();
    function sync(event: StorageEvent) {
      if (event.key === useShop.persist?.getOptions().name) void useShop.persist?.rehydrate();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return null;
}

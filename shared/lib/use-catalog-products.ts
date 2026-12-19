"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/types/models";

export function useCatalogProducts(ids: string[]) {
  const key = JSON.stringify([...new Set(ids)].sort());
  const [result, setResult] = useState<{ key: string; products: Product[]; failed: boolean }>();

  useEffect(() => {
    const requested: string[] = JSON.parse(key);
    if (!requested.length) return;
    const controller = new AbortController();
    const groups = Array.from({ length: Math.ceil(requested.length / 100) }, (_, index) =>
      requested.slice(index * 100, (index + 1) * 100),
    );

    async function load() {
      try {
        const products = await Promise.all(groups.map(async group => {
          const response = await fetch("/api/products/lookup/", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(group),
            signal: controller.signal,
          });
          if (!response.ok) throw new Error("Не удалось загрузить товары.");
          return await response.json() as Product[];
        }));
        if (!controller.signal.aborted) setResult({ key, products: products.flat(), failed: false });
      } catch {
        if (!controller.signal.aborted) setResult({ key, products: [], failed: true });
      }
    }

    void load();
    return () => controller.abort();
  }, [key]);

  return {
    products: result?.key === key ? result.products : [],
    loading: ids.length > 0 && result?.key !== key,
    failed: result?.key === key && result.failed,
  };
}

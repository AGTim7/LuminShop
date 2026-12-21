"use client";

import { toast } from "react-hot-toast";
import { useShop } from "@/shared/store/shop";
import { HeartIcon } from "@/shared/components/ui/storefront-icons";

export function FavoriteProductButton({ id, title }: { id: string; title: string }) {
  const selected = useShop((state) => state.favorites.includes(id));
  const toggle = useShop((state) => state.toggleFavorite);
  return (
    <button
      type="button"
      className="icon-btn favorite"
      data-favorite={id}
      aria-label={(selected ? "Убрать из избранного: " : "В избранное: ") + title}
      aria-pressed={selected}
      onClick={() => {
        toggle(id);
        toast.success(selected ? "Товар удалён из избранного" : "Товар добавлен в избранное", {
          id: "favorite-product",
        });
      }}
    >
      <HeartIcon />
    </button>
  );
}

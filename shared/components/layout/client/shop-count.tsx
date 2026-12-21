"use client";

import { useShop } from "@/shared/store/shop";

export function ShopCount({
  kind,
  mobile = false,
}: {
  kind: "cart" | "favorite";
  mobile?: boolean;
}) {
  const count = useShop((state) =>
    kind === "cart"
      ? state.cart.reduce((total, item) => total + item.quantity, 0)
      : state.favorites.length,
  );
  if (mobile)
    return (
      <b data-cart-count="" hidden={!count}>
        {count}
      </b>
    );
  return (
    <span
      className="count"
      data-cart-count={kind === "cart" ? "" : undefined}
      data-favorite-count={kind === "favorite" ? "" : undefined}
      hidden={!count}
    >
      {count}
    </span>
  );
}

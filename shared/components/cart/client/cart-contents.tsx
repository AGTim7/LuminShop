"use client";

import { toast } from "react-hot-toast";
import { OrderSummary } from "../order-summary";
import { CartEmpty } from "../cart-empty";
import { cartDetails, money } from "@/shared/lib";
import { useCartProducts } from "@/shared/hooks";
import { maxCartQuantity } from "@/shared/config";
import { useShop } from "@/shared/store/shop";

export function ClearCart() {
  const hasItems = useShop((state) => state.cart.length > 0);
  const clear = useShop((state) => state.clear);
  return (
    <button
      className="clear-cart"
      type="button"
      id="clear-cart"
      hidden={!hasItems}
      onClick={() => {
        clear();
        toast.success("Корзина очищена", { id: "cart-remove" });
      }}
    >
      Очистить корзину
    </button>
  );
}

export function CartContents() {
  const setQuantity = useShop((state) => state.quantity);
  const { cart, products, loading, failed } = useCartProducts();
  const totals = cartDetails(cart, products);

  if (loading || failed)
    return (
      <p role="status">
        {failed ? "Не удалось загрузить корзину. Обновите страницу." : "Загружаем корзину…"}
      </p>
    );
  if (!totals.units) return <CartEmpty />;

  return (
    <div className="cart-layout" id="cart-layout">
      <div id="cart-items">
        {totals.lines.map(({ sku, product, offer, quantity }) => (
          <article className="cart-row" key={sku}>
            <a className="cart-image" href={product.url}>
              {/* eslint-disable-next-line @next/next/no-img-element -- retain the published asset and its intrinsic dimensions */}
              <img
                src={product.image}
                alt={product.brand.toLocaleUpperCase("ru") + " " + product.name}
              />
            </a>
            <div>
              <p className="product-brand">{product.brand.toLocaleUpperCase("ru")}</p>
              <h2>
                <a href={product.url}>{product.name}</a>
              </h2>
              <p className="small muted">
                {offer.label}
                {offer.type && " · " + offer.type}
              </p>
              <div className="quantity">
                <button
                  type="button"
                  aria-label={"Уменьшить количество " + product.name}
                  disabled={quantity === 1}
                  onClick={() => setQuantity(sku, quantity - 1)}
                >
                  −
                </button>
                <span aria-live="polite">{quantity}</span>
                <button
                  type="button"
                  aria-label={"Увеличить количество " + product.name}
                  disabled={quantity >= maxCartQuantity}
                  onClick={() => setQuantity(sku, quantity + 1)}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="remove-btn"
                onClick={() => {
                  setQuantity(sku, 0);
                  toast.success(product.name + " удалён из корзины", { id: "cart-remove" });
                }}
              >
                Удалить
              </button>
            </div>
            <p className="cart-line-total">{money((offer.price ?? 0) * quantity)}</p>
          </article>
        ))}
      </div>
      <OrderSummary {...totals} />
    </div>
  );
}

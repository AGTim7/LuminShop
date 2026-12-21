import { storefrontMetadata } from "@/shared/lib";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { CartContents, ClearCart } from "@/shared/components/cart/client/cart-contents";

export const metadata = storefrontMetadata("cart");

export default function CartPage() {
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs current="Корзина" />
        <div className="page-head">
          <div>
            <p className="eyebrow">Ваш выбор</p>
            <h1>Корзина</h1>
          </div>
          <ClearCart />
        </div>
        <p id="cart-status" className="muted" role="status" />
        <CartContents />
      </div>
    </main>
  );
}

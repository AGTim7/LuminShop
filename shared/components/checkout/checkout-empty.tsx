import Link from "next/link";

export function CheckoutEmpty() {
  return (
    <div id="checkout-empty" className="empty-state">
      <h2>Сначала выберите аромат</h2>
      <p>Для оформления нужна хотя бы одна позиция в корзине.</p>
      <Link className="btn" href="/catalog/">
        Перейти в каталог
      </Link>
    </div>
  );
}

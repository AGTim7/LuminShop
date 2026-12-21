import { connection } from "next/server";
import { ordersEnabled } from "@/shared/lib/server";
import { storefrontMetadata } from "@/shared/lib";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { CheckoutContents } from "@/shared/components/checkout/checkout-form";

export const metadata = storefrontMetadata("checkout");

export default async function CheckoutPage() {
  await connection();
  const enabled = ordersEnabled();
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs current="Оформление заказа" items={[{ href: "/cart/", label: "Корзина" }]} />
        <div className="page-head">
          <div>
            <p className="eyebrow">Последний шаг</p>
            <h1>Оформление заказа</h1>
            <p>
              {enabled
                ? "Заполните данные получателя и выберите пункт выдачи. Оплата на сайте пока отключена."
                : "Форму заявки можно посмотреть сейчас. Приём заявок откроется после подготовки условий обработки данных покупателей."}
            </p>
          </div>
        </div>
        <CheckoutContents enabled={enabled} />
        <p id="cart-status" className="muted" role="status" />
        <div id="checkout-result" className="success-box" hidden />
      </div>
    </main>
  );
}

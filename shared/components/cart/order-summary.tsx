import Link from "next/link";
import { money } from "@/shared/lib";

import type { OrderTotals } from "@/types";

export function OrderSummary({
  units,
  subtotal,
  unknown,
  checkout = false,
  enabled = false,
}: OrderTotals & { checkout?: boolean; enabled?: boolean }) {
  return (
    <aside id={checkout ? "checkout-summary" : "cart-summary"} className="summary-box">
      <h2>Ваш выбор</h2>
      <div className="summary-line">
        <span>Товаров</span>
        <span>{units}</span>
      </div>
      <div className="summary-line">
        <span>Доставка</span>
        <span>Уточняется</span>
      </div>
      <div className="summary-line summary-total">
        <span>{unknown ? "Известная сумма" : "Итого"}</span>
        <span>{money(subtotal)}</span>
      </div>
      {unknown && <p>Некоторые цены уточняются. Итоговая сумма пока не определена.</p>}
      {!checkout && (
        <Link className="btn full" href="/checkout/" prefetch={false}>
          К оформлению
        </Link>
      )}
      <p>
        {checkout && !enabled
          ? "Стоимость товаров без доставки. Приём заявок и оплата пока отключены."
          : "Стоимость товаров без доставки. Оплата пока отключена."}
      </p>
    </aside>
  );
}

import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("delivery");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Доставка</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Получение заказа</p>
          <h1>Доставка</h1>
          <p className="lede">Ваши ароматы должны приходить бережно и вовремя.</p>
          <p>
            В примере оформления представлены доставка курьером и пункт выдачи. География, службы
            доставки, тарифы и сроки будут опубликованы перед запуском магазина.
          </p>
          <div className="faq">
            <details open>
              <summary>Можно ли заказать доставку сейчас?</summary>
              <p>
                Пока нет. Оформление работает как демонстрация, заявка в службу доставки не
                передаётся.
              </p>
            </details>
            <details>
              <summary>Где посмотреть стоимость?</summary>
              <p>
                После подключения доставки стоимость будет рассчитываться при оформлении. Сейчас она
                указана как «Уточняется».
              </p>
            </details>
            <details>
              <summary>Как выбрать способ получения?</summary>
              <p>
                Добавьте товар в корзину и откройте пример оформления. Можно переключиться между
                курьером и пунктом выдачи.
              </p>
            </details>
          </div>
        </article>
      </div>
    </main>
  );
}

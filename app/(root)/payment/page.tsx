import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("payment");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Оплата</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Информация для покупателя</p>
          <h1>Оплата</h1>
          <p className="lede">Спокойный выбор начинается с понятных условий.</p>
          <p>
            Платёжный сервис пока не подключён. В этой версии Lumin можно собрать корзину и пройти
            пример оформления без списаний.
          </p>
          <h2>Цена в каталоге</h2>
          <p>
            Цены товаров указаны в рублях. Наличие и срок отправки подтверждаются перед заказом.
            Стоимость доставки рассчитывается отдельно.
          </p>
          <div className="callout">
            Банковские данные не запрашиваются. Пример оформления не создаёт настоящий заказ.
          </div>
        </article>
      </div>
    </main>
  );
}

import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("return");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Возврат</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Помощь покупателю</p>
          <h1>Возврат</h1>
          <p className="lede">Понятные условия — часть внимания к покупателю.</p>
          <p>
            Приём реальных заказов в Lumin ещё не начался. Условия возврата, обращения по качеству и
            контакты ответственного специалиста будут опубликованы перед запуском.
          </p>
          <h2>Что можно сделать сейчас</h2>
          <p>
            Если вы передумали во время знакомства с сайтом, удалите товар из корзины или измените
            его количество. Демонстрационное оформление не создаёт обязательств и не требует
            возврата средств.
          </p>
          <Link className="btn outline" href="/cart/">
            Перейти в корзину
          </Link>
        </article>
      </div>
    </main>
  );
}

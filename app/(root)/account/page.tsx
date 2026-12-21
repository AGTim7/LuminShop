import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("account");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Личный кабинет</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Ваше пространство</p>
          <h1>Личный кабинет</h1>
          <p className="lede">Всё, к чему хочется вернуться.</p>
          <div className="account-grid">
            <Link className="account-card" href="/favorites/">
              <h2>Избранное</h2>
              <p>Сохранённые ароматы и находки.</p>
            </Link>
            <Link className="account-card" href="/cart/">
              <h2>Корзина</h2>
              <p>Выбранные товары и объёмы.</p>
            </Link>
            <Link className="account-card" href="/brands/?category=favorite">
              <h2>Любимые бренды</h2>
              <p>Дома, чей почерк вам близок.</p>
            </Link>
          </div>
          <p>
            Ваш выбор сохраняется в этом браузере. Регистрация, история настоящих заказов и
            синхронизация появятся после запуска магазина.
          </p>
        </article>
      </div>
    </main>
  );
}

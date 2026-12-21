import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("contacts");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Контакты</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Будем на связи</p>
          <h1>Контакты</h1>
          <p className="lede">
            Мы готовим пространство для вашего следующего парфюмерного открытия.
          </p>
          <p>
            Телефон, электронная почта и каналы консультации Lumin будут опубликованы здесь перед
            запуском. Пока можно изучать коллекцию, сохранять находки и знакомиться с примером
            оформления.
          </p>
          <div className="callout">Контактные данные магазина ещё не добавлены.</div>
          <Link className="btn outline" href="/favorites/">
            Открыть избранное
          </Link>
        </article>
      </div>
    </main>
  );
}

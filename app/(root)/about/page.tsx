import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("about");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Ближе к Lumin</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Наша философия</p>
          <h1>Ближе к Lumin</h1>
          <p className="lede">
            Хороший аромат не меняет вас. Он помогает точнее почувствовать себя.
          </p>
          <p>
            Lumin — пространство для вдумчивого знакомства с парфюмерией. Здесь встречаются
            узнаваемые композиции и камерные открытия, выразительные древесные аккорды и прозрачные
            цветочные истории.
          </p>
          <h2>Выбирать по ощущению</h2>
          <p>
            Начните с любимой ноты, знакомого бренда или случайной находки. Сравните несколько
            композиций, сохраните их в избранное и вернитесь к выбору без спешки.
          </p>
          <h2>Внимание к деталям</h2>
          <p>
            В каталоге собраны ароматы для неё, для него и унисекс. Характеристики, объёмы и
            фотографии помогают познакомиться с каждым товаром. Молочный фон и глубокий бургунди
            оставляют главное место самому аромату.
          </p>
          <div className="callout">
            Сейчас Lumin работает в демонстрационном режиме. Приём заказов и оплата появятся после
            запуска магазина.
          </div>
          <Link className="btn" href="/perfume/">
            Познакомиться с коллекцией
          </Link>
        </article>
      </div>
    </main>
  );
}

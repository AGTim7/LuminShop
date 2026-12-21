import { formatNumber } from "@/shared/lib";
import Link from "next/link";
import type { ReactNode } from "react";

export function HomeContent({
  featured,
  collections,
  stats,
}: {
  featured: ReactNode;
  collections: ReactNode;
  stats: { productCount: number; brandCount: number };
}) {
  return (
    <main id="main" data-page="home">
      <section className="hero">
        <div className="hero-copy">
          <h1>
            Ваш характер.
            <br />В одном флаконе.
          </h1>
          <p>
            Знакомые имена и неожиданные открытия. Найдите аромат, который звучит в унисон с вами.
          </p>
          <Link className="btn light" href="/perfume/">
            Открыть коллекцию
          </Link>
        </div>
        <div className="hero-image">
          {/* eslint-disable-next-line @next/next/no-img-element -- Keep the original hero asset and intrinsic size. */}
          <img
            src="/assets/images/dior-ad-banner.jpg"
            alt="Парфюмерный флакон в тёплом золотистом свете"
            width="680"
            height="520"
            fetchPriority="high"
          />
          <Link className="hero-credit" href="/perfume/?q=Dior%20Homme">
            В фокусе — DIOR Homme Intense
          </Link>
        </div>
      </section>
      <div className="wrap">
        <section className="section home-popular" id="popular">
          <div className="section-head">
            <div>
              <p className="eyebrow">Выбор Lumin</p>
              <h2>Ароматы в фокусе</h2>
            </div>
            <Link className="text-link" href="/perfume/">
              Весь каталог
            </Link>
          </div>
          <div className="product-grid">{featured}</div>
        </section>
        <section className="section home-collection">
          <div className="section-head">
            <div>
              <p className="eyebrow">Найдите своё звучание</p>
              <h2>Коллекция Lumin</h2>
            </div>
            <Link className="text-link" href="/perfume/">
              Весь каталог
            </Link>
          </div>
          {collections}
        </section>
        <section className="home-discovery">
          <div className="section-head">
            <div>
              <p className="eyebrow">Личный выбор</p>
              <h2>Найдите свой аромат</h2>
            </div>
          </div>
          <div className="category-grid home-categories">
            <Link className="category" href="/perfume/women/">
              <div>
                <h3>Для неё</h3>
                <p>От прозрачных цветов до глубоких вечерних композиций.</p>
              </div>
              <span>Смотреть ароматы</span>
            </Link>
            <Link className="category" href="/perfume/men/">
              <div>
                <h3>Для него</h3>
                <p>Свежесть, пряность и выразительная древесная глубина.</p>
              </div>
              <span>Смотреть ароматы</span>
            </Link>
            <Link className="category" href="/perfume/men-woman/">
              <div>
                <h3>Унисекс</h3>
                <p>Композиции, которые выбирают по характеру.</p>
              </div>
              <span>Смотреть ароматы</span>
            </Link>
          </div>
        </section>
        <section className="section home-brands" id="brands">
          <div className="section-head">
            <div>
              <p className="eyebrow">Популярные марки</p>
              <h2>Парфюмерные дома</h2>
            </div>
            <Link className="text-link" href="/brands/">
              Все бренды
            </Link>
          </div>
          <div className="top-brand-list">
            <Link href="/chanel/">Chanel</Link>
            <Link href="/christian-dior/">Christian Dior</Link>
            <Link href="/tom-ford/">Tom Ford</Link>
            <Link href="/yves-saint-laurent/">Yves Saint Laurent</Link>
            <Link href="/giorgio-armani/">Giorgio Armani</Link>
            <Link href="/guerlain/">Guerlain</Link>
            <Link href="/gucci/">Gucci</Link>
            <Link href="/versace/">Versace</Link>
            <Link href="/dolce-and-gabbana/">Dolce &amp; Gabbana</Link>
            <Link href="/prada/">Prada</Link>
            <Link href="/givenchy/">Givenchy</Link>
            <Link href="/lancome/">Lancome</Link>
            <Link href="/hermes/">Hermes</Link>
            <Link href="/byredo-parfums/">Byredo Parfums</Link>
            <Link href="/jo-malone/">Jo Malone</Link>
            <Link href="/maison-francis-kurkdjian/">Maison Francis Kurkdjian</Link>
            <Link href="/kilian/">Kilian</Link>
            <Link href="/parfums-de-marly/">Parfums de Marly</Link>
            <Link href="/amouage/">Amouage</Link>
            <Link href="/montale/">Montale</Link>
            <Link href="/mancera/">Mancera</Link>
            <Link href="/ex-nihilo/">EX Nihilo</Link>
            <Link href="/escentric-molecules/">Escentric Molecules</Link>
            <Link href="/100bon/">100BON</Link>
          </div>
        </section>
        <section className="home-about" aria-labelledby="home-about-title">
          <div>
            <p className="eyebrow">О магазине</p>
            <h2 id="home-about-title">Знакомьтесь, Lumin</h2>
            <p>
              Пространство для знакомства с парфюмерией. Выбирайте по любимому бренду, сравнивайте
              композиции и сохраняйте находки в избранное.
            </p>
            <Link className="text-link" href="/about/">
              Больше о Lumin
            </Link>
          </div>
          <div className="home-about-details">
            <dl className="home-about-facts">
              <div>
                <dt>ароматов в каталоге</dt>
                <dd>{formatNumber(stats.productCount)}</dd>
              </div>
              <div>
                <dt>парфюмерных брендов</dt>
                <dd>{formatNumber(stats.brandCount)}</dd>
              </div>
            </dl>
            <p>
              В каталоге представлен ассортимент Lumin. Наличие подтверждается перед заказом. Приём
              заказов готовится к запуску.
            </p>
            <Link className="text-link" href="/contacts/">
              Связаться с нами
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("promotions");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Акции и спецпредложения</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Коллекции в фокусе</p>
          <h1>Акции и спецпредложения</h1>
          <p className="lede">Новое знакомство может начаться с неожиданной находки.</p>
          <div className="category-grid promotion-grid">
            <Link className="category" href="/new/">
              <div>
                <span className="eyebrow">В коллекции</span>
                <h3>Новинки</h3>
                <p>Ароматы, с которыми хочется познакомиться.</p>
              </div>
              <span>Смотреть</span>
            </Link>
            <Link className="category" href="/sale/">
              <div>
                <span className="eyebrow">Особые цены</span>
                <h3>Распродажа</h3>
                <p>Здесь появятся товары со специальными ценами Lumin.</p>
              </div>
              <span>Смотреть</span>
            </Link>
            <Link className="category" href="/brands/">
              <div>
                <span className="eyebrow">Свой почерк</span>
                <h3>Бренды</h3>
                <p>Откройте коллекцию любимого дома.</p>
              </div>
              <span>Смотреть</span>
            </Link>
          </div>
          <p className="small muted">
            Акции Lumin ещё не запущены. Специальные предложения будут опубликованы отдельно.
          </p>
        </article>
      </div>
    </main>
  );
}

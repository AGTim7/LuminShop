import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";

export const metadata = storefrontMetadata("rules");

export default function Page() {
  return (
    <main id="main">
      <div className="wrap">
        <nav className="breadcrumb" aria-label="Навигационная цепочка">
          <Link href="/">Главная</Link>
          <span aria-current="page">Конфиденциальность</span>
        </nav>
        <article className="content-page">
          <p className="eyebrow">Ваш выбор в Lumin</p>
          <h1>Конфиденциальность</h1>
          <p className="lede">В демонстрационной версии ваши списки остаются в этом браузере.</p>
          <p>
            Избранное, просмотренные товары и корзина сохраняются локально на устройстве. Они не
            создают учётную запись и не синхронизируются с другими браузерами.
          </p>
          <h2>Пример оформления</h2>
          <p>
            Имя, город и адрес в демонстрационной форме не отправляются и не сохраняются.
            Используйте вымышленные данные. Оплата и платёжные реквизиты не запрашиваются.
          </p>
          <h2>Владелец сайта</h2>
          <p>
            {"Шогенов Амир Музаринович, "}
            <a href="mailto:amirshog08@gmail.com">amirshog08@gmail.com</a>.
          </p>
          <h2>Перед запуском</h2>
          <p>
            Полная политика обработки персональных данных будет опубликована до подключения реальных
            заказов и регистрации.
          </p>
        </article>
      </div>
    </main>
  );
}

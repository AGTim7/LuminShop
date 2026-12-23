import Link from "next/link";
import { ArrowUp } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="store-footer">
      <div className="wrap">
        <div className="store-footer-links">
          <Link href="/" className="store-logo" aria-label="Lumin — главная">
            LUMIN
          </Link>
          <div>
            <h2>Коллекция</h2>
            <Link href="/perfume/">Парфюмерия</Link>
            <Link href="/new/">Новинки</Link>
            <Link href="/brands/">Бренды</Link>
            <Link href="/notes/">Ноты</Link>
          </div>
          <div>
            <h2>Покупателям</h2>
            <Link href="/delivery/">Доставка</Link>
            <Link href="/payment/">Оплата</Link>
            <Link href="/return/">Возврат</Link>
            <Link href="/account/">Личный кабинет</Link>
          </div>
          <div>
            <h2>Lumin</h2>
            <Link href="/about/">О магазине</Link>
            <Link href="/contacts/">Контакты</Link>
          </div>
          <a className="circle-control" href="#store" aria-label="Наверх">
            <ArrowUp aria-hidden="true" />
          </a>
        </div>
        <div className="store-legal">
          <span>© 2026 Lumin</span>
          <Link href="/rules/">Конфиденциальность</Link>
        </div>
      </div>
    </footer>
  );
}

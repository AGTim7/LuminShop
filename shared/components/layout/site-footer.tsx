import Link from "next/link";
import { ShopCount } from "@/shared/components/layout/client";

export function SiteFooter() {
  return (
    <>
      <footer className="footer">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Link className="brandmark" href="/">
              Lumin
            </Link>
          </div>
          <div className="footer-links">
            <h2 className="eyebrow">Каталог</h2>
            <Link href="/perfume/">Парфюмерия</Link>
            <Link href="/new/">Новинки</Link>
            <Link href="/brands/">Бренды</Link>
          </div>
          <div className="footer-links">
            <h2 className="eyebrow">Покупателю</h2>
            <Link href="/delivery/">Доставка</Link>
            <Link href="/payment/">Оплата</Link>
            <Link href="/return/">Возврат</Link>
            <Link href="/contacts/">Контакты</Link>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© 2026 Lumin</span>
          <Link href="/rules/">Конфиденциальность</Link>
        </div>
      </footer>
      <nav className="mobile-bottom" aria-label="Быстрые ссылки">
        <Link href="/catalog/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m16 16 5 5" />
          </svg>
          <span>Каталог</span>
        </Link>
        <Link href="/favorites/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>
          <span>Избранное</span>
        </Link>
        <Link href="/cart/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 7h14l1 14H4L5 7Z" />
            <path d="M8 8V6a4 4 0 0 1 8 0v2" />
          </svg>
          <span>Корзина</span>
          <ShopCount kind="cart" mobile />
        </Link>
        <Link href="/account/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </svg>
          <span>Кабинет</span>
        </Link>
      </nav>
    </>
  );
}

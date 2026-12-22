"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, ShoppingBag, UserRound, X } from "lucide-react";
import { HeaderSearch } from "./header-search";
import { ShopCount } from "./shop-count";
import { useHeaderNavigation } from "@/shared/hooks";

const sections = [
  ["/perfume/", "Вся парфюмерия"],
  ["/perfume/women/", "Для неё"],
  ["/perfume/men/", "Для него"],
  ["/perfume/men-woman/", "Унисекс"],
  ["/new/", "Новинки"],
  ["/brands/", "Бренды"],
  ["/notes/", "Ноты"],
] as const;

export function SiteHeader() {
  const { menu, path, scrolled } = useHeaderNavigation();
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <header className="store-header" data-clear={path === "/" && !scrolled}>
        <div className="store-header-inner">
          <div className="store-nav">
            <button
              className="catalog-trigger"
              aria-haspopup="dialog"
              aria-controls="store-menu"
              aria-label="Открыть каталог"
              onClick={() => menu.current?.showModal()}
            >
              <span className="catalog-lines" aria-hidden="true" />
              <span>Каталог</span>
            </button>
            <Link href="/brands/">Бренды</Link>
            <Link href="/new/">Новинки</Link>
          </div>
          <Link href="/" className="store-logo" aria-label="Lumin — главная">
            LUMIN
          </Link>
          <nav className="store-tools" aria-label="Покупки">
            <HeaderSearch />
            <Link href="/account/" aria-label="Личный кабинет" className="icon-btn account-link">
              <UserRound aria-hidden="true" />
            </Link>
            <Link href="/favorites/" aria-label="Избранное" className="icon-btn">
              <Heart aria-hidden="true" />
              <ShopCount kind="favorite" />
            </Link>
            <Link href="/cart/" aria-label="Корзина" className="icon-btn">
              <ShoppingBag aria-hidden="true" />
              <ShopCount kind="cart" />
            </Link>
          </nav>
        </div>
        <dialog
          id="store-menu"
          className="store-menu"
          ref={menu}
          aria-label="Каталог"
          onClick={(e) => {
            if (
              e.target === e.currentTarget ||
              (e.target instanceof Element && e.target.closest("a"))
            )
              menu.current?.close();
          }}
        >
          <div className="menu-sheet">
            <div className="menu-head">
              <span>Каталог</span>
              <button
                aria-label="Закрыть меню"
                className="icon-btn"
                onClick={() => menu.current?.close()}
              >
                <X aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Разделы каталога">
              {sections.map(([href, label]) => (
                <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <div className="menu-links">
              <Link href="/promotions/">Акции</Link>
              <Link href="/sale/">Распродажа</Link>
              <Link href="/perfumers/">Парфюмеры</Link>
              <Link href="/account/">Личный кабинет</Link>
              <Link href="/about/">О Lumin</Link>
              <Link href="/delivery/">Доставка</Link>
            </div>
          </div>
        </dialog>
      </header>
    </>
  );
}

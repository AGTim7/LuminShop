"use client";

import Link from "next/link";
import { ShopCount } from "./shop-count";
import { useHeaderNavigation } from "./use-header-navigation";

export function SiteHeader() {
  const { header, path, open, scrolled, toggle, close } = useHeaderNavigation();
  return (
    <>
      <a className="skip-link" href="#main">Перейти к содержимому</a>
      <div className="demo-bar">Коллекция Lumin · наличие уточняется · заказы пока не принимаются</div>
      <header ref={header} className={scrolled ? "masthead is-scrolled" : "masthead"}>
        <div className="wrap masthead-inner">
          <button className="icon-btn menu-toggle" type="button" aria-label={open ? "Закрыть меню" : "Открыть меню"} aria-expanded={open} aria-controls="main-nav" onClick={toggle}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
          <Link className="header-logo" href="/" aria-label="Lumin — главная">
            <svg className="header-emblem" viewBox="315 224 622 764" aria-hidden="true" focusable="false">
              <defs>
                <filter id="lumin-emblem-color" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                  <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 4 -4 0 0 -0.12" result="shape" />
                  <feFlood floodColor="currentColor" />
                  <feComposite in2="shape" operator="in" />
                </filter>
              </defs>
              <image href="/assets/images/lumin-emblem.png" width="1254" height="1254" filter="url(#lumin-emblem-color)" />
            </svg>
            <span className="header-wordmark">LUMIN</span>
          </Link>
          <div className="header-tools">
            <form className="search-form" action="/catalog/" role="search">
              <input type="search" name="q" aria-label="Поиск ароматов" placeholder="Аромат, бренд или нота" />
              <button className="icon-btn" aria-label="Найти">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 5 5" />
                </svg>
              </button>
            </form>
            <Link className="icon-btn account-link" href="/account/" aria-label="Личный кабинет">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0" />
              </svg>
            </Link>
            <Link className="icon-btn" href="/favorites/" aria-label="Избранное">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /></svg>
              <ShopCount kind="favorite" />
            </Link>
            <Link className="icon-btn" href="/cart/" aria-label="Корзина">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 7h14l1 14H4L5 7Z" />
                <path d="M8 8V6a4 4 0 0 1 8 0v2" />
              </svg>
              <ShopCount kind="cart" />
            </Link>
          </div>
        </div>
        <form className="mobile-search" action="/catalog/" role="search">
          <input name="q" type="search" placeholder="Аромат, бренд или нота" aria-label="Поиск по каталогу" />
          <button className="icon-btn" aria-label="Искать">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
        </form>
        <nav id="main-nav" className={open ? "nav wrap open" : "nav wrap"} aria-label="Главное меню" onClick={close}>
          <div className="nav-item"><Link href="/new/" aria-current={path === "/new/" ? "page" : undefined}>Новинки</Link></div>
          <div className="nav-item">
            <Link href="/perfume/" aria-current={path === "/perfume/" ? "page" : undefined}>Парфюмерия</Link>
            <div className="nav-submenu">
              <Link href="/perfume/">Все</Link>
              <Link href="/perfume/women/">Женские</Link>
              <Link href="/perfume/men/">Мужские</Link>
              <Link href="/perfume/men-woman/">Унисекс</Link>
            </div>
          </div>
          <div className="nav-item"><Link href="/promotions/" aria-current={path === "/promotions/" ? "page" : undefined}>Акции</Link></div>
          <div className="nav-item"><Link href="/sale/" aria-current={path === "/sale/" ? "page" : undefined}>Распродажа</Link></div>
          <div className="nav-item"><Link href="/brands/" aria-current={path === "/brands/" ? "page" : undefined}>Бренды</Link></div>
          <div className="mobile-nav-extras">
            <Link href="/perfumers/">Парфюмеры</Link>
            <Link href="/notes/">Ноты</Link>
          </div>
        </nav>
      </header>
    </>
  );
}

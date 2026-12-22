"use client";

import {
  ArrowUpRight,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  PanelLeft,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AdminThemeToggle } from "./admin-theme";
import { AdminButton } from "./admin-button";
import { logoutAdmin } from "@/app/admin/admin-actions";

const navigation = [
  { label: "Обзор", href: "/admin/dashboard/", icon: LayoutDashboard },
  { label: "Заказы", href: "/admin/orders/", icon: ClipboardList },
  { label: "Каталог", href: "/admin/catalog/", icon: Package },
];

export function AdminShell({ login, children }: { login: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const section = navigation.find(
    ({ href }) => pathname === href.slice(0, -1) || pathname.startsWith(href),
  );

  return (
    <div className="admin-shell" data-collapsed={collapsed}>
      <a className="admin-skip" href="#admin-content">
        Перейти к содержимому
      </a>
      <aside id="admin-sidebar" className="admin-sidebar">
        <Link href="/admin/dashboard/" className="admin-brand" aria-label="Lumin Shop — обзор">
          <span className="admin-emblem" aria-hidden="true" />
          <strong>Lumin</strong>
        </Link>
        <nav className="admin-nav" aria-label="Разделы админки">
          {navigation.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={section?.href === href ? "page" : undefined}
              aria-label={label}
              title={label}
            >
              <Icon size={17} aria-hidden="true" /> <span>{label}</span>
            </Link>
          ))}
        </nav>
        <form className="admin-sidebar-account" action={logoutAdmin}>
          <span className="admin-avatar" aria-hidden="true">
            {Array.from(login)[0]?.toLocaleUpperCase("ru")}
          </span>
          <span className="admin-account-login" title={login}>
            {login}
          </span>
          <AdminThemeToggle />
          <Link
            href="/"
            className="admin-button admin-button-secondary admin-mobile-store"
            aria-label="На витрину"
          >
            <span>На витрину</span> <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <AdminButton
            type="submit"
            variant="ghost"
            className="admin-icon-button"
            title="Выйти"
            aria-label="Выйти"
          >
            <LogOut size={17} aria-hidden="true" />
          </AdminButton>
        </form>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <AdminButton
            className="admin-icon-button admin-sidebar-toggle"
            variant="ghost"
            type="button"
            aria-label={collapsed ? "Развернуть меню" : "Свернуть меню"}
            aria-controls="admin-sidebar"
            aria-expanded={!collapsed}
            onClick={() => setCollapsed(!collapsed)}
          >
            <PanelLeft size={17} aria-hidden="true" />
          </AdminButton>
          <span className="admin-topbar-section">{section?.label ?? "Админка"}</span>
          <AdminThemeToggle />
          <Link href="/" className="admin-button admin-button-secondary admin-store-link">
            На витрину <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </header>
        <main className="admin-content" id="admin-content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}

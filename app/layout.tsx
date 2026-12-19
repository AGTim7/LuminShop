import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Искусство выбирать свой аромат — Lumin",
  description: "Коллекция ароматов Lumin. Парфюмерия, знакомые ноты и новые открытия.",
  icons: { icon: "/assets/images/lumin-emblem.png" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#6e1f2a" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru">
    <head><link rel="preload" href="/assets/fonts/literata-variable.ttf" as="font" type="font/ttf" crossOrigin="anonymous" /></head>
    <body>{children}</body>
  </html>;
}

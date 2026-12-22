import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Искусство выбирать свой аромат — Lumin",
  description: "Коллекция ароматов Lumin. Парфюмерия, знакомые ноты и новые открытия.",
  icons: { icon: "/assets/images/lumin-emblem.png" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#102328" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

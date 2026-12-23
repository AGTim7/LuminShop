import type { Viewport } from "next";
import { ShopHydration, ShopToaster, SiteHeader } from "@/shared/components/layout/client";
import { SiteFooter } from "@/shared/components/layout/site-footer";

export const viewport: Viewport = { themeColor: "#6e1f2a" };

export default function ShopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="store" id="store">
      <SiteHeader />
      {children}
      <SiteFooter />
      <ShopHydration />
      <ShopToaster />
    </div>
  );
}

import { ShopHydration, ShopToaster, SiteHeader } from "@/shared/components/layout/client";
import { SiteFooter } from "@/shared/components/layout/site-footer";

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

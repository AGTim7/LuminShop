import { ShopHydration } from "@/shared/components/layout/shop-hydration";
import { ShopToaster } from "@/shared/components/layout/shop-toast";
import { SiteHeader } from "@/shared/components/layout/site-header";
import { SiteFooter } from "@/shared/components/layout/site-footer";

export default function ShopLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><SiteHeader />{children}<SiteFooter /><ShopHydration /><ShopToaster /></>;
}

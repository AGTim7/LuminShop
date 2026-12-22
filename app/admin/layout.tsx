import { cookies } from "next/headers";
import { AdminTheme } from "@/shared/components/admin";
import { adminThemeCookie } from "@/shared/config";
import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = {
  title: { default: "Админка Lumin", template: "%s · Lumin" },
  description: "Управление магазином Lumin",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const initialDark = (await cookies()).get(adminThemeCookie)?.value === "dark";
  return <AdminTheme initialDark={initialDark}>{children}</AdminTheme>;
}

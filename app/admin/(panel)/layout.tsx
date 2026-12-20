import { requireAdmin } from "@/shared/lib/admin-auth.server";
import { AdminShell } from "../_components/admin-shell";

export default async function AdminPanelLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { login } = await requireAdmin();
  return <AdminShell login={login}>{children}</AdminShell>;
}

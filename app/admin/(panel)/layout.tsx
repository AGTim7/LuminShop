import { requireAdmin } from "@/shared/lib/server";
import { AdminShell, AdminToaster } from "@/shared/components/admin";

export default async function AdminPanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { login } = await requireAdmin();
  return (
    <>
      <AdminShell login={login}>{children}</AdminShell>
      <AdminToaster />
    </>
  );
}

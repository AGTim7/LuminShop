"use server";

import { redirect } from "next/navigation";
import { endAdminSession, startAdminSession } from "@/shared/lib/admin-auth.server";

export async function loginAdmin(_previous: string | null, form: FormData) {
  const error = await startAdminSession(form);
  if (error) return error;
  redirect("/admin/dashboard/");
}

export async function logoutAdmin() {
  await endAdminSession();
  redirect("/admin/");
}

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { transitionAdminOrder, type OrderStatus } from "@/services/admin-orders.server";

export async function updateOrder(id: string, expected: OrderStatus, target: OrderStatus, data: FormData) {
  const result = await transitionAdminOrder(id, expected, target, data);
  if (result === "invalid") redirect("/admin/orders/");
  const path = `/admin/orders/${id}/`;
  if (result !== "updated") redirect(path + "?error=" + result);

  revalidatePath("/admin/dashboard/");
  revalidatePath("/admin/orders/");
  revalidatePath(path);
  redirect(path + "?updated=" + target);
}

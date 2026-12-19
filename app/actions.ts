"use server";

import { submitOrder } from "@/shared/lib/create-order.server";

export async function createOrder(input: unknown) {
  return submitOrder(input);
}

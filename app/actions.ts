"use server";

import { submitOrder } from "@/shared/lib/server";

export async function createOrder(input: unknown) {
  return submitOrder(input);
}

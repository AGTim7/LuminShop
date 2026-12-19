"use client";

import Link from "next/link";
import { create } from "zustand";

const useToast = create<{ message: string; cartLink: boolean }>(() => ({ message: "", cartLink: false }));
let timeout: ReturnType<typeof setTimeout>;

export function showShopToast(message: string, cartLink = false) {
  clearTimeout(timeout);
  useToast.setState({ message, cartLink });
  timeout = setTimeout(() => useToast.setState({ message: "", cartLink: false }), 4200);
}

export function ShopToast() {
  const { message, cartLink } = useToast();
  return <div className="toast" id="toast" role="status" aria-live="polite" hidden={!message}>
    {message}{cartLink && <> <Link href="/cart/">В корзину</Link></>}
  </div>;
}

"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

export function useHeaderNavigation() {
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 24,
    () => false,
  );
  useEffect(() => {
    menu.current?.close();
  }, [path]);
  return { menu, path, scrolled };
}

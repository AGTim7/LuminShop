"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";

function subscribeToScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

export function useHeaderNavigation() {
  const header = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const [openedOn, setOpenedOn] = useState<string>();
  const open = openedOn === pathname;
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > 8,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    function onClick(event: MouseEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target))
        setOpenedOn(undefined);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenedOn(undefined);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const path = pathname.startsWith("/perfume/") ? "/perfume/" : pathname;
  return {
    header,
    path,
    open,
    scrolled,
    toggle: () => setOpenedOn(open ? undefined : pathname),
    close: (event: React.MouseEvent<HTMLElement>) => {
      if (event.target instanceof Element && event.target.closest("a")) setOpenedOn(undefined);
    },
  };
}

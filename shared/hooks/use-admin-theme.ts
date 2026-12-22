"use client";

import { useState } from "react";
import { adminThemeCookie } from "@/shared/config";

export function useAdminTheme(initialDark: boolean) {
  const [dark, setDark] = useState(initialDark);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.cookie =
      adminThemeCookie +
      "=" +
      (next ? "dark" : "light") +
      "; Path=/admin; Max-Age=31536000; SameSite=Lax";
  }
  return { dark, toggle };
}

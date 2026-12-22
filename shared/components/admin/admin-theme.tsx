"use client";

import { createContext, useContext } from "react";
import { Moon, Sun } from "lucide-react";
import { useAdminTheme } from "@/shared/hooks";
import { AdminButton } from "./admin-button";

const ThemeContext = createContext<ReturnType<typeof useAdminTheme> | null>(null);

export function AdminTheme({
  initialDark,
  children,
}: {
  initialDark: boolean;
  children: React.ReactNode;
}) {
  const theme = useAdminTheme(initialDark);
  return (
    <ThemeContext.Provider value={theme}>
      <div className="admin-root" data-theme={theme.dark ? "dark" : "light"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function AdminThemeToggle() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("AdminTheme is required");
  return (
    <AdminButton
      type="button"
      className="admin-theme-toggle"
      variant="outline"
      aria-label="Тёмная тема"
      aria-pressed={theme.dark}
      title={theme.dark ? "Включить светлую тему" : "Включить тёмную тему"}
      onClick={theme.toggle}
    >
      <Sun aria-hidden="true" />
      <Moon aria-hidden="true" />
    </AdminButton>
  );
}

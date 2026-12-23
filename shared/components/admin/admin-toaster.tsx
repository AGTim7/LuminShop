"use client";

import { Toaster } from "react-hot-toast";

export function AdminToaster() {
  return (
    <Toaster
      position="top-center"
      containerStyle={{ top: "calc(env(safe-area-inset-top, 0px) + 16px)", left: 12, right: 12 }}
      toastOptions={{
        duration: 6500,
        className: "admin-toast",
        success: {
          iconTheme: { primary: "var(--admin-positive)", secondary: "var(--admin-surface)" },
        },
      }}
    />
  );
}

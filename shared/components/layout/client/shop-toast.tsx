"use client";

import { toast, ToastBar, Toaster, type ToastOptions } from "react-hot-toast";

const iconTheme = {
  primary: "var(--burgundy)",
  secondary: "var(--bone)",
} satisfies ToastOptions["iconTheme"];

export function ShopToaster() {
  return (
    <Toaster
      position="top-center"
      containerStyle={{ top: "calc(env(safe-area-inset-top, 0px) + 16px)", left: 12, right: 12 }}
      toastOptions={{
        duration: 4200,
        style: {
          background: "var(--bone)",
          color: "var(--ink)",
          border: "1px solid var(--line)",
          borderTop: "2px solid var(--burgundy)",
          borderRadius: 2,
          fontSize: 14,
          maxWidth: 420,
          boxShadow: "0 6px 24px rgb(57 36 33 / 16%)",
        },
        success: { iconTheme },
        error: { iconTheme },
      }}
    >
      {(notification) => (
        <ToastBar toast={notification}>
          {({ icon, message }) => (
            <>
              {icon}
              {message}
              <button
                type="button"
                className="icon-btn tw:shrink-0 tw:text-shop-accent"
                aria-label="Закрыть уведомление"
                onClick={() => toast.dismiss(notification.id)}
              >
                <span aria-hidden="true">×</span>
              </button>
            </>
          )}
        </ToastBar>
      )}
    </Toaster>
  );
}

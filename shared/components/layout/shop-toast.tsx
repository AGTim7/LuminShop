"use client";

import Link from "next/link";
import { toast, ToastBar, Toaster } from "react-hot-toast";

export function showCartAdded(name: string) {
  toast.success(({ id }) => (
    <span>
      {name} добавлен в корзину.{" "}
      <Link className="tw:whitespace-nowrap tw:underline tw:underline-offset-4"
        href="/cart/" onClick={() => toast.dismiss(id)}>В корзину</Link>
    </span>
  ), { id: "cart-add" });
}

export function ShopToaster() {
  return (
    <Toaster position="top-center"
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
        success: { iconTheme: { primary: "var(--burgundy)", secondary: "var(--bone)" } },
        error: { iconTheme: { primary: "var(--burgundy)", secondary: "var(--bone)" } },
      }}>
      {(notification) => (
        <ToastBar toast={notification}>
          {({ icon, message }) => (
            <>
              {icon}
              {message}
              <button type="button" className="icon-btn tw:shrink-0 tw:text-[var(--burgundy)]"
                aria-label="Закрыть уведомление" onClick={() => toast.dismiss(notification.id)}>
                <span aria-hidden="true">×</span>
              </button>
            </>
          )}
        </ToastBar>
      )}
    </Toaster>
  );
}

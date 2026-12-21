"use client";

import { useActionState } from "react";
import { AdminButton } from "./admin-button";
import { loginAdmin } from "@/app/admin/admin-actions";

export function LoginForm() {
  const [error, submit, pending] = useActionState(loginAdmin, null);
  return (
    <form className="admin-stack" action={submit}>
      <label className="admin-field">
        Логин
        <input name="login" autoComplete="username" required maxLength={64} />
      </label>
      <label className="admin-field">
        Пароль
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={256}
        />
      </label>
      {error && (
        <p className="admin-feedback admin-feedback-error" role="alert">
          {error}
        </p>
      )}
      <AdminButton type="submit" disabled={pending}>
        {pending ? "Входим…" : "Войти"}
      </AdminButton>
    </form>
  );
}

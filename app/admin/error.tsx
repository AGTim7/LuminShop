"use client";

import { AdminButton } from "@/shared/components/admin";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section className="admin-panel admin-stack admin-error-panel" role="alert">
      <h1>Не удалось загрузить админку</h1>
      <p className="admin-muted">
        Повторите попытку. Если ошибка сохраняется, проверьте подключение к базе данных.
      </p>
      <AdminButton onClick={reset}>Повторить</AdminButton>
    </section>
  );
}

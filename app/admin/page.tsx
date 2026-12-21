import Link from "next/link";
import { ArrowLeft, Store } from "lucide-react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/shared/lib/server";
import { LoginForm } from "@/shared/components/admin";

export default async function AdminEntryPage() {
  if (await getAdminSession()) redirect("/admin/dashboard/");
  return (
    <main className="admin-login">
      <div className="admin-login-inner">
        <Link href="/" className="admin-back-link">
          <ArrowLeft size={16} /> На витрину
        </Link>
        <section
          className="admin-panel admin-login-card"
          data-slot="card"
          aria-labelledby="admin-login-heading"
        >
          <div className="admin-brand-icon">
            <Store size={19} aria-hidden="true" />
          </div>
          <div data-slot="card-header">
            <h1 id="admin-login-heading" data-slot="card-title">
              Вход в админку
            </h1>
            <p className="admin-muted" data-slot="card-description">
              Введите логин и пароль сотрудника Lumin Shop.
            </p>
          </div>
          <LoginForm />
        </section>
      </div>
    </main>
  );
}

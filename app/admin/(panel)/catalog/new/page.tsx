import Link from "next/link";
import { readAdminCatalogOptions } from "@/services";
import { createCatalogProduct } from "../actions";
import { ProductForm } from "@/shared/components/admin";

export default async function NewCatalogProductPage() {
  const options = await readAdminCatalogOptions();

  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>Новый товар</h1>
          <p>Создайте черновик, затем добавьте варианты и опубликуйте карточку.</p>
        </div>
        <Link href="/admin/catalog/" className="admin-button admin-button-secondary">
          К каталогу
        </Link>
      </header>
      {options ? (
        <ProductForm {...options} action={createCatalogProduct} />
      ) : (
        <section className="admin-panel">
          <p>Для управления каталогом подключите PostgreSQL.</p>
        </section>
      )}
    </>
  );
}

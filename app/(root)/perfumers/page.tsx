import Link from "next/link";
import { storefrontMetadata } from "@/shared/lib";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { SearchableDirectory } from "@/shared/components/directory/searchable-directory";

export const metadata = storefrontMetadata("perfumers");

export default function PerfumersPage() {
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs current="Парфюмеры" />
        <div className="page-head">
          <div>
            <p className="eyebrow">Парфюмерный путеводитель</p>
            <h1>Парфюмеры</h1>
            <p>
              За каждой композицией — свой авторский взгляд. Познакомьтесь с создателями ароматов.
            </p>
          </div>
        </div>
        <SearchableDirectory entries={[]} />
        <div className="empty-state">
          <h2>Знакомство скоро начнётся</h2>
          <p>Мы собираем этот справочник. Уже сейчас можно искать по названию в каталоге.</p>
          <Link className="btn" href="/perfume/">
            Перейти к ароматам
          </Link>
        </div>
      </div>
    </main>
  );
}

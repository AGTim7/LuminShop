import { storefrontMetadata } from "@/shared/lib";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { SearchableDirectory } from "@/shared/components/directory/searchable-directory";
import { directoryDisplay as directory } from "@/shared/data";

export const metadata = storefrontMetadata("notes");

export default function NotesPage() {
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs current="Ноты" />
        <div className="page-head">
          <div>
            <p className="eyebrow">Парфюмерный путеводитель</p>
            <h1>Ноты</h1>
            <p>
              От первой ассоциации до любимой композиции. Выберите ноту, с которой хочется начать.
            </p>
          </div>
        </div>
        <SearchableDirectory entries={directory.notes} />
      </div>
    </main>
  );
}

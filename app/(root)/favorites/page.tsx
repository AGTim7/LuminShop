import { storefrontMetadata } from "@/shared/lib";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { Favorites } from "@/shared/components/favorites/favorite-products";

export const metadata = storefrontMetadata("favorites");

export default function FavoritesPage() {
  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs current="Избранное" />
        <div className="page-head">
          <div>
            <p className="eyebrow">Ваш личный выбор</p>
            <h1>Избранные</h1>
            <p>Ароматы и находки, к которым вы захотели вернуться.</p>
          </div>
        </div>
        <p id="favorites-status" className="muted" role="status" />
        <Favorites />
      </div>
    </main>
  );
}

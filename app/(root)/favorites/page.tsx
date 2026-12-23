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
            <h1>Избранное</h1>
          </div>
        </div>
        <p id="favorites-status" className="muted" role="status" />
        <Favorites />
      </div>
    </main>
  );
}

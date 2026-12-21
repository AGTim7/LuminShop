import Link from "next/link";
import { Breadcrumbs } from "@/shared/components/layout/breadcrumbs";
import { brandPath, normalize } from "@/shared/lib";
import { productNotePyramids as pyramids } from "@/shared/data";
import type { Product } from "@/types";
import { ProductGallery } from "./product-gallery";
import { ProductOptions } from "./product-options";
import { ViewedProducts } from "./viewed-products";

const audienceLabels: Record<string, string> = {
  women: "Для неё",
  men: "Для него",
  unisex: "Унисекс",
};

function NoteTags({ notes }: { notes: string[] }) {
  return (
    <div className="note-tags">
      {notes.map((note, index) => (
        <Link
          className="note-tag"
          href={"/perfume/?note=" + encodeURIComponent(note)}
          key={note + index}
        >
          {note}
        </Link>
      ))}
    </div>
  );
}

export function ProductDetail({ product, initialSku }: { product: Product; initialSku?: string }) {
  const brand = product.brand.toLocaleUpperCase("ru");
  const brandUrl = brandPath(product.brandId);
  const audience = product.gender ? audienceLabels[product.gender] : undefined;
  const typeLabel = audience ? `${product.type} · ${audience}` : product.type;
  const pyramid = pyramids[product.id as keyof typeof pyramids];
  const referenceNotes = pyramid?.groups.flatMap((group) => group.notes);
  const showPyramid =
    referenceNotes?.length === product.notes.length &&
    referenceNotes.every((note, index) => normalize(note) === normalize(product.notes[index]));
  const notesTitle = showPyramid ? "Пирамида аромата" : "Ноты аромата";
  const images = product.images ?? [product.image];

  return (
    <main id="main">
      <div className="wrap">
        <Breadcrumbs
          current={product.name}
          items={[
            { href: "/perfume/", label: "Парфюмерия" },
            { href: brandUrl, label: brand },
          ]}
        />
        <section className="product-page">
          <ProductGallery
            key={product.id}
            image={product.image}
            images={images}
            brand={brand}
            name={product.name}
          />
          <div className="product-details">
            <div className="product-title">
              <Link className="eyebrow" href={brandUrl}>
                {brand}
              </Link>
              <h1>{product.name}</h1>
              <p className="product-meta-line muted">
                <strong className="product-meta-label">Тип</strong>
                <span>{` ${typeLabel}`}</span>
              </p>
              {(showPyramid || product.notes.length > 0) && (
                <p className="product-summary muted">
                  <strong>Ноты</strong>
                  {showPyramid ? (
                    " " + pyramid.summary
                  ) : (
                    <span>{" " + product.notes.slice(0, 3).join(", ")}</span>
                  )}
                </p>
              )}
            </div>
            <div className="product-intro">
              <p className="small muted">
                На фото — оригинальный флакон аромата. Отливант поставляется в отдельном атомайзере.
              </p>
            </div>
            <ProductOptions
              key={product.id + ":" + (initialSku ?? "")}
              product={product}
              initialSku={initialSku}
            />
          </div>
        </section>
        <nav className="detail-tabs" aria-label="О товаре">
          <a href="#product-description">Описание</a>
          <a href="#product-facts">Характеристики</a>
          <a href="#product-reviews">Отзывы</a>
        </nav>
        <section className="product-information">
          <div id="product-description">
            <h2>Характер аромата</h2>
            <p className="muted">
              Описание аромата пока не добавлено. Объём, концентрация и формат указаны в вариантах
              товара.
            </p>
            {(showPyramid || product.notes.length > 0) && (
              <section className="fragrance-notes" aria-label={notesTitle}>
                <h3 className="notes-title">{notesTitle}</h3>
                {showPyramid ? (
                  <div className="note-pyramid">
                    {pyramid.groups.map((group) => (
                      <div className="note-level" key={group.title}>
                        <h4>{group.title}</h4>
                        <NoteTags notes={group.notes} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <NoteTags notes={product.notes} />
                )}
              </section>
            )}
          </div>
          <div id="product-facts">
            <h2>Детали</h2>
            <dl className="fact-table">
              <div>
                <dt>Бренд</dt>
                <dd>{product.brand}</dd>
              </div>
              <div>
                <dt>Тип</dt>
                <dd>{product.type}</dd>
              </div>
              {audience && (
                <div>
                  <dt>Для кого</dt>
                  <dd>{audience}</dd>
                </div>
              )}
            </dl>
          </div>
        </section>
        <section className="product-review" id="product-reviews">
          <h2>Впечатления об аромате</h2>
          <p>
            Отзывы покупателей Lumin появятся после запуска магазина. Сохраните аромат в избранное,
            чтобы вернуться к нему позже.
          </p>
        </section>
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Продолжить знакомство</p>
              <h2>Вам также может понравиться</h2>
            </div>
          </div>
          <div className="product-grid" />
        </section>
        <ViewedProducts productId={product.id} />
      </div>
    </main>
  );
}

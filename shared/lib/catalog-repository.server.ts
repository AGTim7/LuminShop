import { minorUnitsPerRuble } from "@/shared/config";
import { cache } from "react";
import { connection } from "next/server";
import { getPrisma } from "@/prisma/prisma-client";
import { Prisma } from "@/prisma/generated/client";
import { placeholderImage, testProducts } from "@/shared/data";
import type { Product } from "@/types";
import { catalogPhotoBucket } from "./catalog-photo-storage.server";
import { normalize } from "./format";

const productDetails = {
  brand: true,
  variants: {
    orderBy: { position: "asc" },
    select: {
      sku: true,
      label: true,
      volumeMl: true,
      priceMinor: true,
      typeLabel: true,
      formatLabel: true,
      availability: true,
      previewPosition: true,
    },
  },
  notes: { orderBy: { position: "asc" }, include: { note: true } },
  flags: true,
  privateCatalogPhoto: {
    select: { photoObject: { select: { bucket: true } } },
  },
} satisfies Prisma.ProductInclude;

export const catalogPhotoPath = (slug: string) =>
  "/api/catalog-photo/" + encodeURIComponent(slug) + "/";

function storefrontProduct(
  product: Prisma.ProductGetPayload<{ include: typeof productDetails }>,
): Product {
  const bucket = catalogPhotoBucket();
  const archivePhoto =
    bucket && product.privateCatalogPhoto?.photoObject.bucket === bucket
      ? catalogPhotoPath(product.slug)
      : undefined;
  const images = product.image.length ? product.image : archivePhoto ? [archivePhoto] : [];
  return {
    id: product.slug,
    url: "/product/" + encodeURIComponent(product.slug) + "/",
    name: product.name,
    brand: product.brand.name,
    brandId: product.brand.slug,
    gender: product.audience,
    type: product.typeLabel,
    notes: product.notes.map(({ note }) => note.name),
    flags: product.flags.map(({ flag }) => flag),
    image: images[0] ?? placeholderImage,
    images,
    volumes: product.variants.map((variant) => ({
      sku: variant.sku,
      label: variant.label,
      ml: variant.volumeMl === null ? null : Number(variant.volumeMl),
      price: variant.priceMinor === null ? null : Number(variant.priceMinor) / minorUnitsPerRuble,
      type: variant.typeLabel,
      featureLabel: variant.formatLabel,
      available: variant.availability === "unknown" ? null : variant.availability === "available",
    })),
    previewVolumes: product.variants
      .filter((variant) => variant.previewPosition !== null)
      .sort((a, b) => a.previewPosition! - b.previewPosition!)
      .map((variant) => variant.sku),
    seo: { title: product.seoTitle, description: product.seoDescription ?? "" },
  };
}

export async function readProductsById(ids: string[]) {
  if (!ids.length) return [];
  if (!process.env.DATABASE_URL) return testProducts.filter((product) => ids.includes(product.id));
  const products = await getPrisma().product.findMany({
    where: { isPublished: true, slug: { in: ids } },
    include: productDetails,
  });
  return products.map(storefrontProduct);
}

export const readProduct = cache(async (id: string) => {
  await connection();
  return (await readProductsById([id]))[0];
});

async function readOrderedProducts(ids: string[]) {
  const found = new Map((await readProductsById(ids)).map((product) => [product.id, product]));
  return ids.flatMap((id) => found.get(id) ?? []);
}

function catalogPhotoFilter() {
  const bucket = catalogPhotoBucket();
  const hasPublicPhoto = Prisma.sql`btrim(product.image[1]) NOT IN ('', ${placeholderImage})`;
  return bucket
    ? Prisma.sql`(
    ${hasPublicPhoto} OR (cardinality(product.image) = 0 AND EXISTS (
      SELECT 1 FROM catalog_product_photos photo
      JOIN catalog_photo_objects object ON object.id = photo.photo_object_id
      WHERE photo.product_id = product.id AND object.bucket = ${bucket}
    ))
  )`
    : hasPublicPhoto;
}

const catalogProductFilter = () => Prisma.sql`product.is_published AND ${catalogPhotoFilter()}`;
const productHasVariants = Prisma.sql`EXISTS (
  SELECT 1 FROM product_variants variant WHERE variant.product_id = product.id
)`;

export async function readCatalogStats() {
  const [stats] = await getPrisma().$queryRaw<{ productCount: number; brandCount: number }[]>`
    SELECT count(*)::int AS "productCount", count(DISTINCT product.brand_id)::int AS "brandCount"
    FROM products product
    WHERE ${catalogProductFilter()} AND ${productHasVariants}
  `;
  return stats;
}

export async function readCatalogBrands() {
  return getPrisma().$queryRaw<{ slug: string; name: string; count: number }[]>`
    SELECT brand.slug, brand.name, count(*)::int AS count
    FROM products product JOIN brands brand ON brand.id = product.brand_id
    WHERE ${catalogProductFilter()} AND ${productHasVariants}
    GROUP BY brand.id
  `;
}

export const readFeaturedProducts = cache(async (limit: number, flag?: string) => {
  await connection();
  if (!process.env.DATABASE_URL) {
    return testProducts
      .filter(
        (product) =>
          product.image.trim() &&
          product.image !== placeholderImage &&
          (!flag || product.flags.includes(flag)),
      )
      .slice(0, limit);
  }
  const flagFilter = flag
    ? Prisma.sql`AND EXISTS (
    SELECT 1 FROM product_flags WHERE product_id = product.id AND flag = ${flag}
  )`
    : Prisma.empty;
  const rows = await getPrisma().$queryRaw<{ slug: string }[]>`
    SELECT product.slug
    FROM products product
    WHERE product.is_published AND ${catalogPhotoFilter()} ${flagFilter}
    ORDER BY product.sort_position, product.id
    LIMIT ${limit}
  `;
  return readOrderedProducts(rows.map(({ slug }) => slug));
});

export const readPublishedBrand = cache(async (slug: string) => {
  await connection();
  if (!process.env.DATABASE_URL) return undefined;
  return getPrisma().brand.findFirst({
    where: { slug, products: { some: { isPublished: true } } },
    select: { slug: true, name: true },
  });
});

type StorefrontSelection = {
  terms: string[][];
  audiences: string[];
  brand?: string;
  brandSlug?: string;
  notes: string[];
  collection?: string;
  type?: string;
  feature?: string;
  volume?: string;
  lowerPrice: number;
  upperPrice: number;
  priced: boolean;
  sort?: string;
  page: number;
  pageSize: number;
};

const normalizedSql = (expression: Prisma.Sql) =>
  Prisma.sql`replace(lower(btrim(${expression})), 'ё', 'е')`;

function catalogSearchFilter(terms: string[][]) {
  const names = normalizedSql(Prisma.sql`concat_ws(' ', product.name, brand.name)`);
  const note = normalizedSql(Prisma.sql`n.name`);
  return terms.map((alternatives) => {
    const nameMatches = alternatives.map((term) => Prisma.sql`strpos(${names}, ${term}) > 0`);
    const noteMatches = alternatives.map((term) => Prisma.sql`strpos(${note}, ${term}) > 0`);
    return Prisma.sql`(${Prisma.join(nameMatches, " OR ")} OR EXISTS (
      SELECT 1 FROM product_notes pn JOIN notes n ON n.id = pn.note_id
      WHERE pn.product_id = product.id AND (${Prisma.join(noteMatches, " OR ")})
    ))`;
  });
}

export async function readCatalogSuggestions(terms: string[][], limit: number) {
  const search = Prisma.join(catalogSearchFilter(terms), " AND ");
  const rows = await getPrisma().$queryRaw<
    { id: string; name: string; brand: string; image: string | null }[]
  >`
    SELECT product.slug AS id, product.name, brand.name AS brand, product.image[1] AS image
    FROM products product JOIN brands brand ON brand.id = product.brand_id
    WHERE ${catalogProductFilter()} AND ${search} AND ${productHasVariants}
    ORDER BY product.sort_position, product.id
    LIMIT ${limit}
  `;
  return rows.map(({ id, name, brand, image }) => ({
    id,
    name,
    brand,
    image: image ?? catalogPhotoPath(id),
    url: "/product/" + encodeURIComponent(id) + "/",
  }));
}

export async function readCatalogPage(selection: StorefrontSelection) {
  await connection();
  const clauses = [catalogProductFilter(), ...catalogSearchFilter(selection.terms)];
  for (const audience of selection.audiences)
    clauses.push(Prisma.sql`product.audience = ${audience}`);
  if (selection.brandSlug) clauses.push(Prisma.sql`brand.slug = ${selection.brandSlug}`);
  if (selection.brand) {
    const brand = selection.brand;
    clauses.push(
      Prisma.sql`(brand.slug = ${brand} OR ${normalizedSql(Prisma.sql`brand.name`)} = ${normalize(brand)})`,
    );
  }
  for (const note of selection.notes) {
    clauses.push(Prisma.sql`EXISTS (
      SELECT 1 FROM product_notes pn JOIN notes n ON n.id = pn.note_id
      WHERE pn.product_id = product.id AND ${normalizedSql(Prisma.sql`n.name`)} = ${note}
    )`);
  }
  if (selection.collection)
    clauses.push(Prisma.sql`EXISTS (
    SELECT 1 FROM product_flags flag WHERE flag.product_id = product.id AND flag.flag = ${selection.collection}
  )`);
  const offers = [Prisma.sql`variant.product_id = product.id`];
  if (selection.type) offers.push(Prisma.sql`variant.type_label = ${selection.type}`);
  if (selection.feature) offers.push(Prisma.sql`variant.format_label = ${selection.feature}`);
  if (selection.volume) {
    const volume = Number(selection.volume);
    offers.push(
      Number.isFinite(volume)
        ? Prisma.sql`variant.volume_ml = ${String(volume)}::numeric`
        : Prisma.sql`false`,
    );
  }
  if (selection.priced) offers.push(Prisma.sql`variant.price_minor IS NOT NULL`);
  if (selection.lowerPrice > 0)
    offers.push(
      Prisma.sql`variant.price_minor >= ${String(selection.lowerPrice)}::numeric * ${minorUnitsPerRuble}`,
    );
  if (Number.isFinite(selection.upperPrice))
    offers.push(
      Prisma.sql`variant.price_minor <= ${String(selection.upperPrice)}::numeric * ${minorUnitsPerRuble}`,
    );

  const offerFilter = Prisma.join(offers, " AND ");
  const newest =
    selection.sort === "new"
      ? Prisma.sql`EXISTS (
    SELECT 1 FROM product_flags flag WHERE flag.product_id = product.id AND flag.flag = 'new'
  ) AS newest,`
      : Prisma.empty;
  const orders = new Map([
    ["price-asc", Prisma.sql`price ASC NULLS LAST,`],
    ["price-desc", Prisma.sql`price DESC NULLS LAST,`],
    ["name", Prisma.sql`lower(name),`],
    ["new", Prisma.sql`newest DESC,`],
  ]);
  const sort = orders.get(selection.sort ?? "") ?? Prisma.empty;
  const offset = BigInt(selection.page - 1) * BigInt(selection.pageSize);
  const [result] = await getPrisma().$queryRaw<
    { total: number; items: { slug: string; sku: string }[] }[]
  >`
    WITH matches AS (
      SELECT ${newest} product.id, product.slug, product.name, product.sort_position, offer.price, offer.sku
      FROM products product JOIN brands brand ON brand.id = product.brand_id
      JOIN LATERAL (
        SELECT variant.sku, variant.price_minor AS price
        FROM product_variants variant
        WHERE ${offerFilter}
        ORDER BY variant.price_minor DESC NULLS LAST, variant.position
        LIMIT 1
      ) offer ON true
      WHERE ${Prisma.join(clauses, " AND ")}
    )
    SELECT count(*)::int AS total,
      COALESCE((
        SELECT json_agg(items) FROM (
          SELECT slug, sku FROM matches ORDER BY ${sort} sort_position, id
          LIMIT ${selection.pageSize} OFFSET ${offset}
        ) items
      ), '[]'::json) AS items
    FROM matches
  `;
  return {
    products: await readOrderedProducts(result.items.map(({ slug }) => slug)),
    offerSkus: new Map(result.items.map(({ slug, sku }) => [slug, sku])),
    total: result.total,
  };
}

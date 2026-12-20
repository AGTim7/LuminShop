import { connection } from "next/server";
import { readCatalogBrands, readCatalogPage, readCatalogStats, readCatalogSuggestions, readFeaturedProducts, readProduct, readProductsById, readPublishedBrand } from "@/shared/lib/catalog-repository.server";
import directory from "@/shared/data/public-directories.json";
import { placeholderImage, testProducts } from "@/shared/data/products";
import { firstParam, normalize } from "@/shared/lib/format";
import { catalogSearchTerms, matchesCatalogSearch } from "@/shared/lib/catalog-search";
import { highestPricedOffer } from "@/shared/lib/catalog-offers";
import type { Audience, DirectoryEntry, Product, Query } from "@/types/models";

const brandIndex = new Map(directory.brands.map(([slug, name]) => [slug, { slug, name }]));
const noteIndex = new Map(directory.notes.map(([slug, name]) => [slug, { slug, name }]));

function bySlug(index: Map<string, DirectoryEntry>, slug: string) {
  try {
    return index.get(slug) ?? index.get(decodeURIComponent(slug));
  } catch {
    return undefined;
  }
}

export const catalog = {
  featured: readFeaturedProducts,
  byIds: readProductsById,
  product: readProduct,
  brand: async (slug: string) => bySlug(brandIndex, slug) ?? readPublishedBrand(slug),
  brands: async () => {
    await connection();
    return process.env.DATABASE_URL ? readCatalogBrands() : demoCatalogBrands();
  },
  stats: async () => {
    await connection();
    if (process.env.DATABASE_URL) return readCatalogStats();
    const brands = demoCatalogBrands();
    return {
      productCount: brands.reduce((total, brand) => total + brand.count, 0),
      brandCount: brands.length,
    };
  },
  note: (slug: string) => bySlug(noteIndex, slug),
};

export interface CatalogScope {
  audience?: Audience;
  brand?: string;
  note?: string;
  collection?: "new" | "sale";
}

function hasCatalogPhoto(product: Product) {
  const image = product.image.trim();
  return Boolean(image && image !== placeholderImage);
}

function demoCatalogBrands() {
  const counts = new Map<string, DirectoryEntry & { count: number }>();
  for (const product of testProducts) {
    if (!hasCatalogPhoto(product) || !product.volumes.length) continue;
    const { brandId: slug, brand: name } = product;
    counts.set(slug, { slug, name, count: (counts.get(slug)?.count ?? 0) + 1 });
  }
  return [...counts.values()];
}

function photographedMatch(product: Product, terms: string[][]) {
  return hasCatalogPhoto(product) &&
    matchesCatalogSearch(normalize([product.name, product.brand, ...product.notes].join(" ")), terms);
}

export async function suggestCatalog(query: string, limit: number) {
  const terms = catalogSearchTerms(query);
  if (!terms.length) return [];
  if (process.env.DATABASE_URL) return readCatalogSuggestions(terms, limit);
  return testProducts.filter(product => photographedMatch(product, terms) && product.volumes.length > 0)
    .slice(0, limit)
    .map(({ id, name, brand, url, image }) => ({ id, name, brand, url, image }));
}

export async function filterCatalog(query: Query, scope: CatalogScope = {}) {
  const values = Object.fromEntries(
    Object.entries(query).map(([key, value]) => [key, firstParam(value).trim()]),
  );
  const { type, volume, feature, min, max, sort } = values;
  const terms = catalogSearchTerms(values.q ?? "");
  const selectedNotes = [scope.note, values.note].flatMap((note) => note ? [normalize(note)] : []);
  const lowerPrice = min && Number.isFinite(Number(min)) ? Math.max(0, Number(min)) : 0;
  const upperPrice = max && Number.isFinite(Number(max)) ? Math.max(0, Number(max)) : Infinity;

  const audiences = [scope.audience, values.gender].filter((value): value is string => Boolean(value));
  const brand = values.brand;
  const requestedPage = Number(values.page);
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const pageSize = 24;
  await connection();
  if (process.env.DATABASE_URL) {
    const result = await readCatalogPage({
      terms, audiences, brand, brandSlug: scope.brand, notes: selectedNotes, collection: scope.collection, type, volume,
      feature, lowerPrice, upperPrice, priced: Boolean(min || max), sort, page, pageSize,
    });
    return { ...result, page, pageCount: Math.ceil(result.total / pageSize) };
  }

  const matches = testProducts.flatMap((product) => {
    if (!photographedMatch(product, terms)) return [];
    if (audiences.some((audience) => product.gender !== audience)) return [];
    if (scope.brand && product.brandId !== scope.brand) return [];
    if (brand && product.brandId !== brand && normalize(product.brand) !== normalize(brand)) return [];
    if (!selectedNotes.every((note) => product.notes.some((item) => normalize(item) === note))) return [];
    if (scope.collection && !product.flags.includes(scope.collection)) return [];

    const offer = highestPricedOffer(product.volumes.filter((offer) =>
      (!type || offer.type === type) &&
      (!volume || offer.ml === Number(volume)) &&
      (!feature || offer.featureLabel === feature) &&
      (offer.price === null ? !min && !max : offer.price >= lowerPrice && offer.price <= upperPrice),
    ));
    return offer ? [{ product, offer }] : [];
  });

  if (sort === "price-asc") matches.sort((a, b) => (a.offer.price ?? Infinity) - (b.offer.price ?? Infinity));
  if (sort === "price-desc") matches.sort((a, b) => (b.offer.price ?? -Infinity) - (a.offer.price ?? -Infinity));
  if (sort === "name") matches.sort((a, b) => a.product.name.localeCompare(b.product.name, "ru"));
  if (sort === "new") matches.sort((a, b) => Number(b.product.flags.includes("new")) - Number(a.product.flags.includes("new")));

  const pageMatches = matches.slice((page - 1) * pageSize, page * pageSize);
  return {
    products: pageMatches.map(({ product }) => product),
    offerSkus: new Map(pageMatches.map(({ product, offer }) => [product.id, offer.sku])),
    total: matches.length,
    page,
    pageCount: Math.ceil(matches.length / pageSize),
  };
}

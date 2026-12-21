export type Audience = "women" | "men" | "unisex";

export interface Offer {
  sku: string;
  label: string;
  ml: number | null;
  price: number | null;
  type: string;
  featureLabel: string;
  available: boolean | null;
}

export interface Product {
  id: string;
  url: string;
  name: string;
  brand: string;
  brandId: string;
  gender: string | null;
  type: string;
  notes: string[];
  flags: string[];
  image: string;
  images?: string[];
  volumes: Offer[];
  previewVolumes: string[];
  seo: { title: string; description: string };
}

export interface CartLine {
  productId: string;
  sku: string;
  quantity: number;
}

export interface DirectoryEntry {
  slug: string;
  name: string;
}

export type Query = Record<string, string | string[] | undefined>;

export interface OrderTotals {
  units: number;
  subtotal: number;
  unknown: boolean;
}

export interface SupplierPriceImportResult {
  changed: number;
  unchanged: number;
  unmatched: number;
}

export interface SupplierPriceOffer {
  name: string;
  supplier: string;
  date: string;
  usd: number;
}

export interface SupplierPriceVariant {
  id: bigint;
  volumeMl: { toString(): string } | null;
  typeLabel: string;
  formatLabel: string;
  supplierPriceNames: string[];
  product: { name: string; audience: string | null; brand: { name: string } };
}

export interface SupplierPriceUpdate {
  variantId: string;
  minimumUsd: number;
  bestSupplier: string;
  suppliers: string[];
  priceDate: string;
}

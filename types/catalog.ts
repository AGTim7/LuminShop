import type { Audience, DirectoryEntry } from "./models";

export interface CatalogScope {
  audience?: Audience;
  brand?: string;
  note?: string;
  collection?: "new" | "sale";
}

export interface BrandDirectoryEntry extends DirectoryEntry {
  count: number;
}

export interface CatalogFilterOption {
  value: string;
  label: string;
}

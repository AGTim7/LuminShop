import type { Metadata } from "next";
import entries from "@/shared/data/storefront-metadata.json";

export function storefrontMetadata(key: keyof typeof entries): Metadata {
  const { title, description } = entries[key];
  return { title: title + " — Lumin", description };
}

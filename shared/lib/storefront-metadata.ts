import type { Metadata } from "next";
import { storefrontMetadataEntries } from "@/shared/data";

export function storefrontMetadata(key: keyof typeof storefrontMetadataEntries): Metadata {
  const { title, description } = storefrontMetadataEntries[key];
  return { title: title + " — Lumin", description };
}

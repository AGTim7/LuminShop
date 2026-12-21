import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog } from "@/services";
import { notePath } from "@/shared/lib";
import { CatalogPage } from "@/shared/components/catalog/catalog-page";
import type { Query } from "@/types";

type Props = { params: Promise<{ note: string }>; searchParams: Promise<Query> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = catalog.note((await params).note);
  return entry ? { title: entry.name + " — Lumin" } : {};
}

export default async function NotePage({ params, searchParams }: Props) {
  const entry = catalog.note((await params).note);
  if (!entry) notFound();
  return (
    <CatalogPage
      title={entry.name}
      path={notePath(entry.slug)}
      query={await searchParams}
      scope={{ note: entry.name }}
    />
  );
}

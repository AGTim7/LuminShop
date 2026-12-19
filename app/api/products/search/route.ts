import { filterCatalog } from "@/services/catalog.server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query")?.trim();
  if (!query) return Response.json([]);
  if (query.length > 120) return Response.json({ error: "Слишком длинный запрос" }, { status: 400 });

  const { products } = await filterCatalog({ q: query });
  return Response.json(products.slice(0, 5).map(({ id, url, name, brand, image }) => ({ id, url, name, brand, image })));
}

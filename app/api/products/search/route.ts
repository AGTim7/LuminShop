import { suggestCatalog } from "@/services/catalog.server";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query")?.trim();
  if (!query) return Response.json([]);
  if (query.length > 120) return Response.json({ error: "Слишком длинный запрос" }, { status: 400 });

  return Response.json(await suggestCatalog(query, 5));
}

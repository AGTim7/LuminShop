import { findAdminCatalogPhoto, readCatalogId } from "@/services";
import { fetchCatalogPhoto } from "@/shared/lib/server";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = readCatalogId((await params).id);
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  try {
    const photo = id && (await findAdminCatalogPhoto(id));
    const bytes = photo && (await fetchCatalogPhoto(photo));
    if (bytes)
      return new Response(bytes, { headers: { ...headers, "Content-Type": "image/webp" } });
  } catch (error) {
    console.error(
      "Admin photo request failed",
      error instanceof Error ? error.name : "UnknownError",
    );
  }
  return new Response(null, { status: 404, headers });
}

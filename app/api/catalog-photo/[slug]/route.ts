import { findPublishedCatalogPhoto } from "@/services";
import { fetchCatalogPhoto } from "@/shared/lib/server";

function placeholder() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: "/assets/images/product-placeholder.svg",
      "Cache-Control": "no-store",
    },
  });
}

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,199}$/u.test(slug)) return placeholder();

  try {
    const photo = await findPublishedCatalogPhoto(slug);
    if (!photo) return placeholder();

    const etag = '"' + photo.sha256 + '"';
    const cacheHeaders = { "Cache-Control": "public, max-age=3600, s-maxage=86400", ETag: etag };
    if (
      request.headers
        .get("if-none-match")
        ?.split(",")
        .some((tag) => {
          const value = tag.trim().replace(/^W\//, "");
          return value === etag || value === "*";
        })
    ) {
      return new Response(null, { status: 304, headers: cacheHeaders });
    }

    const bytes = await fetchCatalogPhoto(photo);
    if (bytes) {
      return new Response(bytes, {
        headers: {
          ...cacheHeaders,
          "Content-Type": "image/webp",
          "Content-Length": String(bytes.byteLength),
          "X-Content-Type-Options": "nosniff",
        },
      });
    }
  } catch (error) {
    console.error(
      "Catalog photo request failed",
      error instanceof Error ? error.name : "UnknownError",
    );
  }
  return placeholder();
}

import { getPrisma } from "@/prisma/prisma-client";
import { catalogPhotoBucket } from "@/shared/lib/catalog-photo-storage.server";

export async function findPublishedCatalogPhoto(slug: string) {
  const bucket = catalogPhotoBucket();
  if (!bucket || !process.env.DATABASE_URL) return;

  const product = await getPrisma().product.findUnique({
    where: { slug, isPublished: true, image: { isEmpty: true } },
    select: {
      privateCatalogPhoto: {
        select: {
          photoObject: {
            select: { bucket: true, objectKey: true, sha256: true, sizeBytes: true },
          },
        },
      },
    },
  });
  const photo = product?.privateCatalogPhoto?.photoObject;
  if (photo?.bucket === bucket) return photo;
}

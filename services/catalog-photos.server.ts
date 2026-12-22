import { getPrisma } from "@/prisma/prisma-client";
import { catalogPhotoBucket, getAdminSession } from "@/shared/lib/server";

export function findPublishedCatalogPhoto(slug: string) {
  return findPhoto({ slug, isPublished: true });
}

export async function findAdminCatalogPhoto(id: bigint) {
  if (!(await getAdminSession())) return;
  return findPhoto({ id });
}

async function findPhoto(where: { slug: string; isPublished: true } | { id: bigint }) {
  const bucket = catalogPhotoBucket();
  if (!bucket || !process.env.DATABASE_URL) return;

  const product = await getPrisma().product.findUnique({
    where: { ...where, image: { isEmpty: true } },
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

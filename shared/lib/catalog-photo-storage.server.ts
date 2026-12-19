import { createHash } from "node:crypto";
import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";

const archiveKey = /^lumin-archive-webp\/([a-f0-9])\/\1[a-f0-9]{63}\.webp$/;
const maxPhotoBytes = 2 * 1024 * 1024;
let client: S3Client | undefined;

export function catalogPhotoBucket() {
  if (process.env.CLOUDRU_S3_ACCESS_KEY_ID && process.env.CLOUDRU_S3_SECRET_ACCESS_KEY) {
    return process.env.CLOUDRU_S3_BUCKET;
  }
}

export async function fetchCatalogPhoto(photo: {
  bucket: string;
  objectKey: string;
  sha256: string;
  sizeBytes: number;
}) {
  if (photo.bucket !== catalogPhotoBucket() || !archiveKey.test(photo.objectKey) ||
      photo.sizeBytes < 12 || photo.sizeBytes > maxPhotoBytes) return;

  client ??= new S3Client({
    region: "ru-central-1",
    endpoint: "https://s3.cloud.ru",
    forcePathStyle: true,
    maxAttempts: 2,
    credentials: {
      accessKeyId: process.env.CLOUDRU_S3_ACCESS_KEY_ID!,
      secretAccessKey: process.env.CLOUDRU_S3_SECRET_ACCESS_KEY!,
    },
  });
  const response = await client.send(new GetObjectCommand({
    Bucket: photo.bucket,
    Key: photo.objectKey,
  }), { abortSignal: AbortSignal.timeout(6000) });
  if (!response.Body) return;

  const stream = response.Body.transformToWebStream();
  if (response.ContentType !== "image/webp" || response.ContentLength !== photo.sizeBytes) {
    await stream.cancel();
    return;
  }
  const bytes = await new Response(stream).arrayBuffer();
  if (bytes.byteLength === photo.sizeBytes &&
      createHash("sha256").update(new Uint8Array(bytes)).digest("hex") === photo.sha256) {
    return bytes;
  }
}

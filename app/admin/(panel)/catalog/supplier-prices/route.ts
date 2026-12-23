import { revalidatePath } from "next/cache";
import { importSupplierPrices } from "@/services";
import { supplierPriceFileType, supplierPriceMaxBytes } from "@/shared/config";
import { getAdminSession } from "@/shared/lib/server";
import { SupplierPriceWorkbookError } from "@/shared/lib/supplier-price-workbook.server";

export const runtime = "nodejs";
export const maxDuration = 120;

function failure(error: string, status: number) {
  return Response.json({ error }, { status });
}

async function priceFile(request: Request) {
  if (!request.body) return Buffer.alloc(0);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return Buffer.concat(chunks, bytes);
    bytes += value.byteLength;
    if (bytes > supplierPriceMaxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    new URL(origin).host !==
      (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))
  ) {
    return failure("Загрузите прайс со страницы каталога.", 403);
  }
  if (!(await getAdminSession())) return failure("Войдите в админку снова.", 401);
  if (request.headers.get("content-type") !== supplierPriceFileType) {
    return failure("Выберите файл .xlsx.", 415);
  }
  const tooLarge = "Размер файла превышает 4,4 МБ.";
  if (Number(request.headers.get("content-length")) > supplierPriceMaxBytes) {
    return failure(tooLarge, 413);
  }

  try {
    const file = await priceFile(request);
    if (file === null) return failure(tooLarge, 413);
    if (file.length < 4 || file.readUInt32LE(0) !== 0x04034b50) {
      return failure("Файл не распознан как .xlsx.", 400);
    }
    const result = await importSupplierPrices(file);
    if (result.changed) revalidatePath("/", "layout");
    return Response.json(result);
  } catch (error) {
    if (error instanceof SupplierPriceWorkbookError) return failure(error.message, 400);
    console.error("Supplier price import failed", error instanceof Error ? error.name : error);
    return failure("Не удалось обновить цены. Попробуйте загрузить файл ещё раз.", 500);
  }
}

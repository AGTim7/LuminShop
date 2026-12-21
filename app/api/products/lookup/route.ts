import { catalogLookupBatchSize } from "@/shared/config";
import { z } from "zod";
import { catalog } from "@/services";

const requestSchema = z.array(z.string().min(1).max(200)).max(catalogLookupBatchSize);

export async function POST(request: Request) {
  const parsed = requestSchema.safeParse(await request.json().catch(() => undefined));
  if (!parsed.success)
    return Response.json({ error: "Некорректный список товаров." }, { status: 400 });
  return Response.json(await catalog.byIds([...new Set(parsed.data)]));
}

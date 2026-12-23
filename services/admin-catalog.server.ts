import type { CatalogFormState } from "@/types";
import {
  maxProductNotes,
  maxSupplierPriceNameLength,
  maxSupplierPriceNames,
  minorUnitsPerRuble,
  productFlagLabels,
} from "@/shared/config";
import { createHash } from "node:crypto";
import { z } from "zod";
import { Prisma } from "@/prisma/generated/client";
import { getPrisma } from "@/prisma/prisma-client";
import { placeholderImage } from "@/shared/data";
import { catalogPhotoBucket, catalogPhotoPath, requireAdmin } from "@/shared/lib/server";
import { supplierPriceNameKey } from "@/shared/lib/supplier-price-matching";

const pageSize = 25;
const identifier = z
  .string()
  .regex(/^[1-9]\d{0,18}$/)
  .transform(BigInt)
  .refine((value) => value <= BigInt("9223372036854775807"));
const slug = z
  .string()
  .trim()
  .min(1)
  .max(100)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const availability = z.enum(["available", "unknown", "unavailable"]);
const flag = z.enum(Object.keys(productFlagLabels));
const version = z.string().regex(/^[a-f0-9]{64}$/);
const publicImages = z
  .string()
  .max(6250)
  .transform((value) =>
    value
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean),
  )
  .pipe(
    z
      .array(
        z
          .string()
          .max(2048)
          .regex(/^https:\/\/\S+$/)
          .pipe(z.url({ protocol: /^https$/ })),
      )
      .max(3),
  );
const productFields = z.object({
  name: z.string().trim().min(1).max(160),
  brandId: z.union([z.literal("").transform(() => null), identifier]),
  audience: z.enum(["", "women", "men", "unisex"]).transform((value) => value || null),
  typeLabel: z.string().trim().min(1).max(120),
  seoTitle: z.string().trim().min(1).max(200),
  seoDescription: z
    .string()
    .trim()
    .max(600)
    .transform((value) => value || null),
  image: z.string(),
  flags: z
    .array(flag)
    .max(3)
    .transform((values) => [...new Set(values)]),
  notes: z
    .array(identifier)
    .max(maxProductNotes)
    .transform((values) => [...new Set(values)]),
  isPublished: z.boolean(),
});
const brandFields = z.object({
  name: z.string().trim().min(1).max(120),
  slug,
});
const variantFields = z.object({
  label: z.string().trim().min(1).max(120),
  typeLabel: z.string().trim().min(1).max(120),
  formatLabel: z.string().trim().min(1).max(120),
  volumeMl: z
    .string()
    .trim()
    .transform((value) => value.replace(",", "."))
    .pipe(z.string().regex(/^(?:|\d{1,5}(?:\.\d{1,3})?)$/))
    .refine((value) => !value || Number(value) > 0),
  availability,
  preview: z.boolean(),
});
const rubles = z
  .string()
  .trim()
  .transform((value) => value.replace(",", "."))
  .pipe(z.string().regex(/^(?:|\d{1,9}(?:\.\d{1,2})?)$/))
  .transform((value) => {
    if (!value) return null;
    const [whole, fraction = ""] = value.split(".");
    return BigInt(whole) * BigInt(minorUnitsPerRuble) + BigInt(fraction.padEnd(2, "0"));
  })
  .refine((value) => value === null || value > BigInt(0));
const sku = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .regex(/^[^\s]+$/);
const supplierPriceNames = z
  .string()
  .transform((value) => [
    ...new Set(value.split(/\r?\n/).map(supplierPriceNameKey).filter(Boolean)),
  ])
  .pipe(z.array(z.string().max(maxSupplierPriceNameLength)).max(maxSupplierPriceNames));
const productInclude = {
  brand: true,
  flags: { orderBy: { flag: "asc" } },
  notes: { orderBy: { position: "asc" }, include: { note: true } },
  privateCatalogPhoto: { select: { photoObject: { select: { bucket: true } } } },
  variants: {
    orderBy: { position: "asc" },
    include: {
      supplierPrice: { select: { bestSupplier: true, priceDate: true } },
      _count: { select: { orderItems: true } },
    },
  },
} satisfies Prisma.ProductInclude;
type AdminProduct = Prisma.ProductGetPayload<{ include: typeof productInclude }>;
type AdminVariant = AdminProduct["variants"][number];
type PhotoFields = Pick<AdminProduct, "image" | "privateCatalogPhoto">;

export const adminPhotoSelect = {
  id: true,
  slug: true,
  isPublished: true,
  image: true,
  privateCatalogPhoto: productInclude.privateCatalogPhoto,
} satisfies Prisma.ProductSelect;

export function adminPhotoSrc(
  product: Prisma.ProductGetPayload<{ select: typeof adminPhotoSelect }>,
) {
  if (!catalogProductHasPhoto(product)) return;
  if (product.image.length) return product.image[0].trim();
  return product.isPublished ? catalogPhotoPath(product.slug) : "/admin/photos/" + product.id + "/";
}

function revision(values: unknown) {
  return createHash("sha256").update(JSON.stringify(values)).digest("hex");
}

export function productVersion(product: AdminProduct) {
  return revision([
    product.brandId.toString(),
    product.name,
    product.audience,
    product.typeLabel,
    product.seoTitle,
    product.seoDescription,
    product.image,
    product.isPublished,
    product.flags.map(({ flag }) => flag),
    product.notes.map(({ noteId }) => noteId.toString()),
  ]);
}

export function variantVersion(variant: AdminVariant) {
  return revision([
    variant.label,
    variant.typeLabel,
    variant.formatLabel,
    variant.volumeMl?.toString(),
    variant.priceMinor?.toString(),
    variant.basePriceMinor?.toString(),
    variant.supplierPriceNames,
    variant.availability,
    variant.previewPosition,
    variant.supplierPrice?.bestSupplier,
  ]);
}

export function catalogProductHasPhoto(product: PhotoFields) {
  const bucket = catalogPhotoBucket();
  const first = product.image[0]?.trim();
  return (
    Boolean(first && first !== placeholderImage) ||
    Boolean(
      !product.image.length && bucket && product.privateCatalogPhoto?.photoObject.bucket === bucket,
    )
  );
}

export function readCatalogId(id: string) {
  return identifier.safeParse(id).data;
}

export async function listAdminProducts(query: {
  search: string;
  status: string;
  photo: string;
  price: string;
  page: number;
}) {
  await requireAdmin();
  if (!process.env.DATABASE_URL) return null;
  const prisma = getPrisma();
  const contains = query.search.replace(/[\\_%]/g, "\\$&");
  const match = { contains, mode: "insensitive" } as const;
  const bucket = catalogPhotoBucket();
  const where: Prisma.ProductWhereInput = {
    OR: contains
      ? [
          { name: match },
          { slug: match },
          { brand: { name: match } },
          { variants: { some: { sku: match } } },
        ]
      : undefined,
    isPublished: query.status === "published" ? true : query.status === "draft" ? false : undefined,
    variants:
      query.price === "missing"
        ? { some: { priceMinor: null, availability: { not: "unavailable" } } }
        : undefined,
    image: query.photo === "missing" ? { isEmpty: true } : undefined,
    NOT:
      query.photo === "missing" && bucket
        ? { privateCatalogPhoto: { photoObject: { bucket } } }
        : undefined,
  };
  const total = await prisma.product.count({ where });
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(query.page, pageCount);
  const products = await prisma.product.findMany({
    where,
    skip: (page - 1) * pageSize,
    take: pageSize,
    orderBy: [{ sortPosition: "asc" }, { id: "asc" }],
    select: {
      ...adminPhotoSelect,
      name: true,
      brand: { select: { name: true } },
      _count: { select: { variants: true } },
    },
  });
  return { products, total, page, pageCount };
}

export async function readAdminCatalogOptions() {
  await requireAdmin();
  if (!process.env.DATABASE_URL) return null;
  const prisma = getPrisma();
  const [brands, notes] = await Promise.all([
    prisma.brand.findMany({
      orderBy: [{ name: "asc" }, { id: "asc" }],
      select: { id: true, name: true },
    }),
    prisma.note.findMany({
      orderBy: [{ name: "asc" }, { id: "asc" }],
      select: { id: true, name: true },
    }),
  ]);
  return {
    brands: brands.map((item) => ({ ...item, id: item.id.toString() })),
    notes: notes.map((item) => ({ ...item, id: item.id.toString() })),
  };
}

export async function readAdminProduct(id: bigint) {
  await requireAdmin();
  if (!process.env.DATABASE_URL) return null;
  return getPrisma().product.findUnique({ where: { id }, include: productInclude });
}

function formValues(data: FormData) {
  const fields = Object.fromEntries(
    [...data].filter(([key, value]) => !key.startsWith("$ACTION_") && typeof value === "string"),
  ) as Record<string, string>;
  fields.flags = data.getAll("flags").join(",");
  fields.notes = data.getAll("notes").join(",");
  return fields;
}

class CatalogError extends Error {}

function catalogFailure(error: unknown, fields: Record<string, string>): CatalogFormState {
  if (error instanceof CatalogError) return { error: error.message, fields };
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2034")
      return {
        error: "Запись изменилась во время сохранения. Откройте свежую версию и повторите.",
        fields,
      };
    if (error.code === "P2002")
      return {
        error: "Такой адрес, SKU или позиция уже заняты. Проверьте значения и обновите страницу.",
        fields,
      };
    if (error.code === "P2003")
      return { error: "Одна из связанных записей уже недоступна. Обновите страницу.", fields };
  }
  return { error: "Не удалось сохранить изменения. Попробуйте ещё раз.", fields };
}

function parseProduct(data: FormData, fields: Record<string, string>) {
  return productFields.safeParse({
    ...fields,
    isPublished: data.has("isPublished"),
    flags: data.getAll("flags"),
    notes: data.getAll("notes"),
  });
}

export async function createAdminProduct(data: FormData) {
  await requireAdmin();
  const fields = formValues(data);
  const product = parseProduct(data, fields);
  const path = slug.safeParse(fields.slug);
  const gallery = publicImages.safeParse(fields.image);
  if (!product.success) return { error: "Проверьте название, тип товара, ноты и SEO.", fields };
  if (!gallery.success)
    return { error: "В фотографиях укажите до трёх HTTPS-ссылок по одной на строку.", fields };
  if (!path.success)
    return {
      error: "В адресе используйте строчные латинские буквы, цифры и дефисы между словами.",
      fields,
    };
  const { brandId, flags, notes, name, audience, typeLabel, seoTitle, seoDescription } =
    product.data;
  const brand = brandFields.safeParse({ name: fields.newBrandName, slug: fields.newBrandSlug });
  if (!brandId && !brand.success) {
    return {
      error: "Выберите бренд из списка или укажите название и адрес нового бренда.",
      fields,
    };
  }

  try {
    const saved = await getPrisma().$transaction(async (tx) => {
      const selectedBrand =
        brandId ?? (await tx.brand.create({ data: brand.data!, select: { id: true } })).id;
      const { _max } = await tx.product.aggregate({ _max: { sortPosition: true } });
      return tx.product.create({
        data: {
          slug: path.data,
          brandId: selectedBrand,
          name,
          audience,
          typeLabel,
          seoTitle,
          seoDescription,
          image: gallery.data,
          sortPosition: (_max.sortPosition ?? -1) + 1,
          flags: { create: flags.map((flag) => ({ flag })) },
          notes: { create: notes.map((noteId, position) => ({ noteId, position })) },
        },
        select: { id: true },
      });
    });
    return { id: saved.id.toString() };
  } catch (error) {
    return catalogFailure(error, fields);
  }
}

export async function saveAdminProduct(id: bigint, expectedVersion: string, data: FormData) {
  await requireAdmin();
  const fields = formValues(data);
  const product = parseProduct(data, fields);
  if (!product.success || !product.data.brandId || !version.safeParse(expectedVersion).success) {
    return { error: "Проверьте название, бренд, тип товара, ноты и SEO.", fields };
  }
  const { flags, notes, image: imageInput, ...updates } = product.data;
  const { brandId, isPublished } = updates;

  try {
    await getPrisma().$transaction(
      async (tx) => {
        const current = await tx.product.findUnique({ where: { id }, include: productInclude });
        if (!current || productVersion(current) !== expectedVersion) {
          throw new CatalogError(
            "Карточка уже изменилась. Обновите страницу, чтобы увидеть актуальные данные.",
          );
        }
        const galleryChanged = imageInput.replaceAll("\r\n", "\n") !== current.image.join("\n");
        const gallery = galleryChanged ? publicImages.safeParse(imageInput) : undefined;
        if (gallery && !gallery.success) {
          throw new CatalogError("В фотографиях укажите до трёх HTTPS-ссылок по одной на строку.");
        }
        if (isPublished && (!current.isPublished || galleryChanged)) {
          if (
            !catalogProductHasPhoto({
              image: gallery?.data ?? current.image,
              privateCatalogPhoto: current.privateCatalogPhoto,
            })
          ) {
            throw new CatalogError("Для публикации добавьте фотографию по HTTPS-ссылке.");
          }
          if (!current.variants.length)
            throw new CatalogError("Для публикации добавьте хотя бы один вариант товара.");
        }
        const flagsChanged =
          flags.length !== current.flags.length ||
          flags.some((flag, index) => flag !== current.flags[index].flag);
        const notesChanged =
          notes.length !== current.notes.length ||
          notes.some((id, index) => id !== current.notes[index].noteId);
        await tx.product.update({
          where: { id },
          data: {
            ...updates,
            brandId: brandId!,
            image: gallery?.data,
            publishedAt: isPublished ? (current.publishedAt ?? new Date()) : current.publishedAt,
            flags: flagsChanged
              ? { deleteMany: {}, create: flags.map((flag) => ({ flag })) }
              : undefined,
            notes: notesChanged
              ? { deleteMany: {}, create: notes.map((noteId, position) => ({ noteId, position })) }
              : undefined,
          },
        });
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
    return {};
  } catch (error) {
    return catalogFailure(error, fields);
  }
}

export async function saveAdminVariant(
  productId: bigint,
  variantId: bigint | null,
  expectedVersion: string | null,
  data: FormData,
) {
  await requireAdmin();
  const fields = formValues(data);
  const variant = variantFields.safeParse({ ...fields, preview: data.has("preview") });
  const newSku = sku.safeParse(fields.sku);
  const priceNames = supplierPriceNames.optional().safeParse(fields.supplierPriceNames);
  if (!variant.success || (!variantId && !newSku.success)) {
    return { error: "Проверьте SKU, название, тип, особенности флакона и объём.", fields };
  }
  if (!priceNames.success) {
    return {
      error: `Укажите до ${maxSupplierPriceNames} наименований из прайса по ${maxSupplierPriceNameLength} символов, каждое с новой строки.`,
      fields,
    };
  }
  const { volumeMl, preview, ...updates } = variant.data;

  try {
    await getPrisma().$transaction(
      async (tx) => {
        const current = await tx.product.findUnique({
          where: { id: productId },
          include: productInclude,
        });
        if (!current) throw new CatalogError("Карточка больше не доступна.");
        const previous = current.variants.find((item) => item.id === variantId);
        if (variantId && (!previous || variantVersion(previous) !== expectedVersion)) {
          throw new CatalogError(
            "Вариант уже изменился. Обновите страницу, чтобы увидеть актуальные данные.",
          );
        }
        const price = rubles.safeParse(fields.price ?? "");
        if (!previous?.supplierPrice && !price.success) {
          throw new CatalogError("Введите цену в рублях с точностью до двух знаков после запятой.");
        }
        const base = previous?.basePriceMinor;
        const priceMinor = previous?.supplierPrice ? previous.priceMinor : (price.data ?? null);
        if (base != null && (priceMinor == null || priceMinor <= base)) {
          throw new CatalogError("Розничная цена должна быть выше закупочной.");
        }
        const nextPreview =
          current.variants.reduce((max, item) => Math.max(max, item.previewPosition ?? -1), -1) + 1;
        const values = {
          ...updates,
          volumeMl: volumeMl || null,
          priceMinor: previous?.supplierPrice ? undefined : priceMinor,
          supplierPriceNames: previous ? priceNames.data : undefined,
          previewPosition: preview ? (previous?.previewPosition ?? nextPreview) : null,
        };
        if (previous) {
          await tx.productVariant.update({ where: { id: previous.id }, data: values });
        } else {
          const position = (current.variants.at(-1)?.position ?? -1) + 1;
          await tx.productVariant.create({
            data: { ...values, productId, sku: newSku.data!, position },
          });
        }
      },
      { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );
    return {};
  } catch (error) {
    return catalogFailure(error, fields);
  }
}

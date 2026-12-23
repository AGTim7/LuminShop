import type { SupplierPriceOffer, SupplierPriceUpdate, SupplierPriceVariant } from "@/types";

const concentrations = {
  "парфюмерная вода": ["edp", "eau de parfum"],
  "туалетная вода": ["edt", "eau de toilette"],
  одеколон: ["edc", "eau de cologne"],
  "духи (parfum)": ["parfum", "perfume"],
  "духи (extrait de parfum)": ["extrait de parfum", "extrait"],
} as const;
const formats = {
  флакон: ["флакон", "bottle"],
  тестер: ["тестер", "tester"],
  миниатюра: ["миниатюра", "miniature", "mini"],
  рефил: ["рефил", "refill"],
  отливант: ["отливант", "decant"],
} as const;
const audiences = {
  men: ["men", "man", "муж", "мужской"],
  women: ["women", "woman", "lady", "жен", "женский"],
  unisex: ["unisex", "унисекс"],
} as const;
const volumeToken = /^(\d{1,5}(?:[.,]\d{1,3})?)\s*(?:ml|мл)$/u;
function tokenMap(groups: Record<string, readonly string[]>) {
  return new Map(
    Object.entries(groups).flatMap(([key, aliases]) =>
      [key, ...aliases].map((alias) => [alias, key]),
    ),
  );
}

const typeTokens = tokenMap(concentrations);
const formatTokens = tokenMap(formats);
const audienceTokens = tokenMap(audiences);
const suffixes = [...typeTokens.keys(), ...formatTokens.keys(), ...audienceTokens.keys()]
  .filter((token) => !token.includes("("))
  .sort((left, right) => right.length - left.length);
const suffixPattern = new RegExp(
  String.raw`(?:^|\s)(\d{1,5}(?:[.,]\d{1,3})?\s*(?:ml|мл)|${suffixes.join("|")})$`,
  "u",
);

export function supplierPriceNameKey(value: string) {
  return value.normalize("NFC").toLowerCase().trim().replace(/\s+/gu, " ");
}

function productNameKey(value: string) {
  return supplierPriceNameKey(value)
    .replace(/\s*&\s*/gu, " & ")
    .replace(/[.’']/gu, "")
    .replace(/\s+/gu, " ")
    .trim();
}

function identity(name: string, type: string, format: string, volume: number) {
  return JSON.stringify([productNameKey(name), type, format, volume]);
}

function offerIdentity(title: string) {
  let name = supplierPriceNameKey(title);
  let volume: number | undefined;
  let type: string | undefined;
  let format: string | undefined;
  let audience: string | undefined;
  for (let match = suffixPattern.exec(name); match; match = suffixPattern.exec(name)) {
    const token = match[1];
    const size = volumeToken.exec(token);
    if (size && volume === undefined) volume = Number(size[1].replace(",", "."));
    else if (!type && typeTokens.has(token)) type = typeTokens.get(token);
    else if (!format && formatTokens.has(token)) format = formatTokens.get(token);
    else if (!audience && audienceTokens.has(token)) audience = audienceTokens.get(token);
    else return;
    name = name.slice(0, match.index);
  }
  if (name && type && volume) {
    return { key: identity(name, type, format ?? "флакон", volume), audience };
  }
}

function indexVariant(
  index: Map<string, SupplierPriceVariant[]>,
  key: string,
  variant: SupplierPriceVariant,
) {
  const entries = index.get(key);
  if (entries) {
    if (!entries.includes(variant)) entries.push(variant);
  } else {
    index.set(key, [variant]);
  }
}

export function matchSupplierPrices(
  variants: SupplierPriceVariant[],
  offers: SupplierPriceOffer[],
) {
  const byName = new Map<string, SupplierPriceVariant[]>();
  const byIdentity = new Map<string, SupplierPriceVariant[]>();
  for (const variant of variants) {
    for (const name of variant.supplierPriceNames) {
      indexVariant(byName, supplierPriceNameKey(name), variant);
    }
    const type = typeTokens.get(supplierPriceNameKey(variant.typeLabel));
    const format = formatTokens.get(supplierPriceNameKey(variant.formatLabel));
    const volume = Number(variant.volumeMl?.toString());
    if (!type || !format || !volume) continue;
    const { brand, name } = variant.product;
    const fullName = productNameKey(name).startsWith(productNameKey(brand.name) + " ")
      ? name
      : brand.name + " " + name;
    indexVariant(byIdentity, identity(fullName, type, format, volume), variant);
  }

  const matched = new Map<bigint, Map<string, SupplierPriceOffer[]>>();
  let unmatched = 0;
  for (const offer of offers) {
    let candidates = byName.get(supplierPriceNameKey(offer.name));
    if (!candidates) {
      const parsed = offerIdentity(offer.name);
      if (parsed) {
        candidates = byIdentity
          .get(parsed.key)
          ?.filter((variant) => !parsed.audience || variant.product.audience === parsed.audience);
      }
    }
    if (candidates?.length !== 1) {
      unmatched++;
      continue;
    }
    const id = candidates[0].id;
    const bySupplier = matched.get(id) ?? new Map<string, SupplierPriceOffer[]>();
    const supplier = supplierPriceNameKey(offer.supplier);
    const group = bySupplier.get(supplier);
    if (group) group.push(offer);
    else bySupplier.set(supplier, [offer]);
    matched.set(id, bySupplier);
  }

  const updates: SupplierPriceUpdate[] = [];
  for (const [id, suppliers] of matched) {
    const valid: SupplierPriceOffer[] = [];
    for (const group of suppliers.values()) {
      const latest = group.reduce((left, right) => (left.date >= right.date ? left : right));
      if (group.some((offer) => offer.date === latest.date && offer.usd !== latest.usd)) {
        unmatched += group.length;
      } else {
        valid.push(latest);
      }
    }
    if (!valid.length) continue;
    valid.sort(
      (left, right) =>
        left.usd - right.usd ||
        right.date.localeCompare(left.date) ||
        left.supplier.localeCompare(right.supplier, "ru"),
    );
    const cheapest = valid[0];
    updates.push({
      variantId: id.toString(),
      minimumUsd: cheapest.usd,
      bestSupplier: cheapest.supplier,
      suppliers: valid.map((offer) => offer.supplier),
      priceDate: cheapest.date,
    });
  }
  return { updates, unmatched };
}

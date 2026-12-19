import { createWriteStream } from "node:fs";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { finished } from "node:stream/promises";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { load } from "cheerio";
import pg from "pg";

const origin = "https://randewoo.ru";
const sitemap = origin + "/uploads/sitemaps/main/sitemap.xml";
const aliases = new Map([
  ["christian-dior", "dior"], ["rabanne", "paco-rabanne"], ["lattafa-perfumes", "lattafa"],
]);
const alternateAliases = new Map([
  ...aliases,
  ["thierry-mugler", "mugler"],
  ["ysl", "yves-saint-laurent"],
  ["jpg", "jean-paul-gaultier"],
  ["dg", "dolce-gabbana"],
  ["d-g", "dolce-gabbana"],
  ["dolce-and-gabbana", "dolce-gabbana"],
  ["mfk", "maison-francis-kurkdjian"],
  ["maison-margiela-replica", "maison-margiela"],
  ["lancome-paris", "lancome"],
]);
const cyrillic = Object.fromEntries([...("абвгдежзийклмнопрстуфхцчшщъыьэюя")].map((letter, i) => [
  letter, ["a", "b", "v", "g", "d", "e", "zh", "z", "i", "y", "k", "l", "m", "n", "o", "p", "r", "s", "t", "u", "f", "kh", "ts", "ch", "sh", "shch", "", "y", "", "e", "yu", "ya"][i],
]));
const audiences = new Map([
  ["для мужчин", "men"], ["мужской", "men"], ["для женщин", "women"],
  ["женский", "women"], ["унисекс", "unisex"],
]);
const types = [
  ["Духи (Extrait de Parfum)", /\b(?:extrait(?:-de-parfum)?|экстракт)\b/u],
  ["Парфюмерная вода", /\b(?:eau-de-parfum|edp)\b|парфюмерная-вода/u],
  ["Туалетная вода", /\b(?:eau-de-toilette|edt)\b|туалетная-вода/u],
  ["Одеколон", /\b(?:eau-de-cologne|edc)\b|одеколон/u],
  ["Духи (Parfum)", /\b(?:parfum|pure-perfume)\b|(?:^|-)духи(?:-|$)/u],
];

function normalized(value) {
  return String(value ?? "").toLowerCase().normalize("NFKD").replace(/\p{M}/gu, "")
    .replace(/['’ʼ]/gu, "").replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

function nameKey(value) {
  return normalized(value)
    .replace(/\bclub-de-nuit-(?:man|men)-intense\b/g, "club-de-nuit-intense")
    .replace(/-(?:pour-homme|pour-femme|for-men|for-women|man|woman|women|men)$/g, "");
}

function concentration(key) {
  return types.find(([, pattern]) => pattern.test(key))?.[0] ?? null;
}

function baseName(value) {
  let key = normalized(value);
  const explicit = concentration(key);
  // A product name can contain "parfum" as part of the name. Keep a plain
  // concentration word unless it is the last component.
  const pattern = explicit === "Духи (Parfum)" ? /-(?:parfum|pure-perfume|духи)$/u :
    types.find(([type]) => type === explicit)?.[1];
  if (pattern) key = key.replace(pattern, "").replace(/-{2,}/g, "-");
  return nameKey(key);
}

function brandKey(value) {
  const key = normalized(value);
  return aliases.get(key) ?? key;
}

function latin(value) {
  return normalized(value).replace(/[а-я]/g, letter => cyrillic[letter] ?? letter);
}

function alternateBrand(value) {
  const key = latin(value);
  return alternateAliases.get(key) ?? key;
}

function alternateName(value) {
  return latin(nameKey(value)).replace(/-/g, "");
}

function spellingDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(row[j - 1] + 1, prev[j] + 1, prev[j - 1] + Number(a[i - 1] !== b[j - 1]));
    }
    if (Math.min(...row) > max) return max + 1;
    prev = row;
  }
  return prev[b.length];
}

function nameSignature(value) {
  const raw = normalized(value);
  const withoutYear = raw.replace(/-(?:19|20)\d{2}$/, "");
  const name = alternateName(raw);
  return { name, withoutYear: withoutYear === raw ? name : alternateName(withoutYear) };
}

function compareSpellings(expected, observed) {
  const target = expected.name;
  const source = observed.name;
  if (!target || !source) return null;
  if (target === source) return "normalized";
  if (expected.withoutYear && expected.withoutYear === observed.withoutYear) return "year_difference";
  if (target.length < 6 || source.length < 6) return null;
  const max = target.length < 11 ? 1 : target.length < 22 ? 2 : 3;
  return spellingDistance(target, source, max) <= max ? "similar_spelling" : null;
}

function sameBrandNames(brand) {
  return [brand, ...[...aliases].filter(([, canonical]) => canonical === brand).map(([alternate]) => alternate)];
}

async function fetchText(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000), redirect: "error" });
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status} for ${url}`);
    error.status = response.status;
    throw error;
  }
  return response.text();
}

function imageUrls(entry, $) {
  return entry.children().toArray()
    .filter(node => node.name === "image:image")
    .map(node => $(node).children().first().text().trim())
    .filter(value => /^https:\/\/cdn\d*\.randewoo\.ru\//i.test(value));
}

async function readSitemaps() {
  const index = load(await fetchText(sitemap), { xml: true });
  const files = index("sitemap > loc").toArray().map(node => index(node).text().trim())
    .filter(value => /^https:\/\/randewoo\.ru\/uploads\/sitemaps\/main\/product-(?:preferred-)?sitemap\d*\.xml$/.test(value));
  if (!files.length) throw new Error("Публичная карта товаров недоступна.");
  const pages = new Map();
  const preferred = new Map();
  for (const file of files) {
    const $ = load(await fetchText(file), { xml: true });
    for (const node of $("url").toArray()) {
      const entry = $(node);
      const loc = entry.children("loc").first().text().trim();
      if (!loc.startsWith(origin + "/product/")) continue;
      const url = new URL(loc);
      const imgs = imageUrls(entry, $);
      const canonical = origin + url.pathname;
      const article = url.searchParams.get("preferred");
      if (article) {
        if (imgs.length) {
          if (!preferred.has(canonical)) preferred.set(canonical, {});
          preferred.get(canonical)[article] = imgs[0];
        }
      } else {
        pages.set(canonical, { url: canonical, image: imgs[0] ?? null, lastModified: entry.children("lastmod").text().trim() });
      }
    }
  }
  return { pages, preferred };
}

async function readCatalog() {
  await import("dotenv/config");
  const client = new pg.Client({
    connectionString: process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL,
    connectionTimeoutMillis: 10_000,
  });
  await client.connect();
  try {
    await client.query("BEGIN READ ONLY");
    const { rows } = await client.query(`
      SELECT p.slug AS id, b.name AS brand, p.name, p.audience, p.type_label AS type,
        json_agg(json_build_object('sku', v.sku, 'type', v.type_label, 'format', v.format_label,
          'volumeMl', v.volume_ml::text) ORDER BY v.position) AS variants
      FROM products p JOIN brands b ON b.id = p.brand_id
      JOIN product_variants v ON v.product_id = p.id
      WHERE p.slug ~ '^catalog-p[0-9]+$'
      GROUP BY p.id, b.name ORDER BY p.id
    `);
    await client.query("COMMIT");
    return rows;
  } finally {
    await client.end();
  }
}

function indexPages(pages) {
  const index = new Map();
  for (const page of pages.values()) {
    const raw = decodeURIComponent(new URL(page.url).pathname.split("/").pop());
    const name = baseName(raw);
    const keys = new Set([name, name.replace(/-(?:19|20)\d{2}$/, "")]);
    for (const key of keys) {
      if (!index.has(key)) index.set(key, []);
      index.get(key).push({ ...page, typeHint: concentration(normalized(raw)) });
    }
  }
  return index;
}

function candidatesFor(product, index) {
  const names = sameBrandNames(brandKey(product.brand));
  const name = nameKey(product.name);
  const keys = [...names.flatMap(brand => [brand + "-" + name, name + "-" + brand]), name];
  const hits = new Map();
  for (const [rank, key] of keys.entries()) {
    for (const candidate of index.get(key) ?? []) {
      if (candidate.typeHint && product.type !== "Парфюмерия" && candidate.typeHint !== product.type) continue;
      const score = (rank < keys.length - 1 ? 4 : 0) + (candidate.typeHint === product.type ? 2 : 0);
      if (!hits.has(candidate.url) || hits.get(candidate.url).score < score) {
        hits.set(candidate.url, { ...candidate, score });
      }
    }
  }
  return [...hits.values()].sort((a, b) => b.score - a.score || a.url.localeCompare(b.url));
}

function alternateIndex(products, pages) {
  const labels = new Map();
  for (const product of products) {
    const raw = latin(product.brand);
    const key = alternateBrand(raw);
    if (raw) labels.set(raw, key);
    if (key) labels.set(key, key);
  }
  for (const [label, brand] of alternateAliases) {
    if (labels.has(brand)) labels.set(label, brand);
  }
  const maxWords = Math.max(1, ...[...labels.keys()].map(label => label.split("-").length));
  const groups = new Map();
  for (const page of pages.values()) {
    const raw = decodeURIComponent(new URL(page.url).pathname.split("/").pop());
    const words = latin(baseName(raw)).split("-");
    for (let size = Math.min(maxWords, words.length - 1); size > 0; size--) {
      const start = words.slice(0, size).join("-");
      const end = words.slice(-size).join("-");
      const prefix = labels.get(start);
      const suffix = labels.get(end);
      if (prefix && suffix && prefix !== suffix) break;
      const brand = prefix ?? suffix;
      if (!brand) continue;
      const name = (prefix ? words.slice(size) : words.slice(0, -size)).join("-");
      if (!groups.has(brand)) groups.set(brand, []);
      groups.get(brand).push({ ...page, signature: nameSignature(name), typeHint: concentration(normalized(raw)) });
      break;
    }
  }
  return groups;
}

function alternateCandidates(product, groups) {
  const previous = new Set(product.candidates.map(item => item.url));
  const group = groups.get(alternateBrand(product.brand)) ?? [];
  const expected = nameSignature(product.name);
  const matches = [];
  for (const page of group) {
    if (previous.has(page.url)) continue;
    if (page.typeHint && product.type !== "Парфюмерия" && page.typeHint !== product.type) continue;
    const reason = compareSpellings(expected, page.signature);
    if (!reason) continue;
    const score = (reason === "normalized" ? 6 : reason === "year_difference" ? 3 : 1)
      + Number(page.typeHint === product.type);
    matches.push({ ...page, score, reason });
  }
  return matches.sort((a, b) => b.score - a.score || a.url.localeCompare(b.url)).slice(0, 6);
}

function parsePage(html) {
  const $ = load(html);
  const records = $("script[type='application/ld+json']").toArray().flatMap(node => {
    try { return [JSON.parse($(node).text())]; } catch { return []; }
  }).flatMap(item => item["@graph"] ?? item);
  const product = records.find(item => item["@type"] === "Product");
  if (!product?.name || !product.brand) return null;
  const brand = typeof product.brand === "string" ? product.brand : product.brand.name;
  const audience = $("dt").filter((_, node) => $(node).text().trim() === "Пол").first().next("dd").text().trim().toLowerCase();
  const imageBySku = {};
  const urls = [product.image].flat().filter(url => typeof url === "string");
  for (const node of $("img").toArray()) {
    for (const attribute of ["src", "data-src"]) {
      const url = $(node).attr(attribute);
      if (url) urls.push(url);
    }
  }
  for (const url of urls) {
    const sku = /^https:\/\/cdn\d*\.randewoo\.ru\/+?(?:v1\/products\/(\d+)\/1\/|img\/(\d+)\/[^/]+\/1(?:[/?]|$))/i.exec(url);
    if (sku) imageBySku[sku[1] ?? sku[2]] ??= url;
  }
  return {
    brand, name: product.name, audience: audiences.get(audience) ?? null,
    imageBySku,
    offers: [product.offers].flat().filter(offer => offer?.sku && offer.name)
      .map(offer => ({ sku: String(offer.sku), name: offer.name })),
  };
}

function offerFormat(name) {
  if (/набор|уценка|подарочн/i.test(name)) return null;
  if (/тестер/i.test(name)) return "Тестер";
  if (/рефил|сменный блок|refill/i.test(name)) return "Рефил";
  if (/миниатюр|пробник|образец/i.test(name)) return "Миниатюра";
  if (/отливант|декант/i.test(name)) return "Отливант";
  const volume = Number(name.match(/([\d.,]+)\s*мл/i)?.[1]?.replace(",", "."));
  // Small unlabeled volumes do not reliably distinguish factory samples from decants.
  return volume >= 15 ? "Флакон" : null;
}

function matchesFor(product, candidate, page, preferred) {
  const canonicalize = candidate.reason ? alternateBrand : brandKey;
  if (!page || canonicalize(page.brand) !== canonicalize(product.brand)) return [];
  if (page.audience && product.audience && page.audience !== product.audience) return [];
  if (product.sameIdentityAndAudience > 1 || (product.sameIdentity > 1 && (!page.audience || !product.audience))) return [];
  let name = baseName(page.name);
  const sourceBrands = [...new Set([normalized(page.brand), ...sameBrandNames(brandKey(product.brand))])];
  for (const brand of sourceBrands) {
    if (name.startsWith(brand + "-")) {
      name = name.slice(brand.length + 1);
      break;
    }
  }
  const nameMatch = candidate.reason ? compareSpellings(nameSignature(product.name), nameSignature(name)) : nameKey(name) === nameKey(product.name) && "normalized";
  if (!nameMatch) return [];
  const images = preferred.get(candidate.url) ?? {};
  const listingSku = /\/img\/(\d+)\//.exec(candidate.image ?? "")?.[1];
  const matches = [];
  for (const offer of page.offers) {
    const volume = Number(offer.name.match(/([\d.,]+)\s*мл/i)?.[1]?.replace(",", "."));
    const type = concentration(normalized(offer.name));
    const format = offerFormat(offer.name);
    if (!volume || !type || !format) continue;
    for (const variant of product.variants) {
      if (variant.type !== type || variant.format !== format || Number(variant.volumeMl) !== volume) continue;
      const sitemapImage = images[offer.sku] ?? (listingSku === offer.sku ? candidate.image : null);
      const pageImage = page.imageBySku?.[offer.sku];
      matches.push({
        sku: variant.sku, sourceSku: offer.sku, sourceLabel: offer.name,
        sourceUrl: candidate.url + "?preferred=" + encodeURIComponent(offer.sku),
        imageUrl: sitemapImage ?? pageImage ?? null,
        imageStatus: sitemapImage ? "sitemap_sku" : pageImage ? "page_sku" : "missing",
        ...(candidate.reason && (candidate.reason !== "normalized" || nameMatch !== "normalized") &&
          { reviewRequired: true, reason: nameMatch !== "normalized" ? nameMatch : candidate.reason }),
      });
    }
  }
  return matches;
}

async function loadCache(path) {
  try {
    const file = await readFile(path, "utf8");
    return new Map(file.split(/\r?\n/).flatMap(line => {
      try { const row = JSON.parse(line); return [[row.url, row]]; } catch { return []; }
    }));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return new Map();
  }
}

async function verifyPages(queue, cache, file, maximum, saveProgress) {
  const pending = queue.filter(page => cache.get(page.url)?.lastModified !== page.lastModified).slice(0, maximum);
  const stream = createWriteStream(file, { flags: "a" });
  let attempts = 0;
  let completed = 0;
  let failed = 0;
  let nextStart = 0;
  let stopped = false;
  try {
    async function worker() {
      while (!stopped && attempts < pending.length) {
        const page = pending[attempts++];
        const start = Math.max(Date.now(), nextStart);
        nextStart = start + 650;
        if (start > Date.now()) await delay(start - Date.now());
        if (stopped) return;
        try {
          const parsed = parsePage(await fetchText(page.url));
          // A page returning a challenge or no product data stays eligible for a retry.
          if (!parsed) failed++;
          else {
            const record = { url: page.url, lastModified: page.lastModified, page: parsed };
            cache.set(page.url, record);
            if (!stream.write(JSON.stringify(record) + "\n")) await once(stream, "drain");
          }
        } catch (error) {
          failed++;
          if (error.status === 403 || error.status === 429) stopped = true;
        }
        completed++;
        if (completed % 100 === 0 && !stopped) await saveProgress({ attempts: completed, failed, stopped });
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    return { attempts: completed, failed, stopped };
  } finally {
    stream.end();
    await finished(stream);
  }
}

async function writeReport(directory, products, cache, preferred, verification, sourceCount) {
  const totals = {
    products: products.length, variants: 0, sourcePages: sourceCount, sourceVariantPagesWithImages: 0,
    productsWithCandidates: 0, productsWithVerifiedOffers: 0,
    productsWithUniqueVariantImages: 0, productsPendingVerification: 0,
    variantsWithUniqueImages: 0, variantsWithConflictingMatches: 0, variantsWithReviewCandidates: 0,
    candidatePages: verification.candidatePages, verifiedSourcePages: verification.verifiedSourcePages,
    verification,
  };
  totals.sourceVariantPagesWithImages = [...preferred.values()].reduce((sum, entries) => sum + Object.keys(entries).length, 0);
  const report = [];
  for (const product of products) {
    const { candidates } = product;
    const freshCache = page => cache.get(page.url)?.lastModified === page.lastModified;
    const matchesBySku = new Map();
    for (const page of candidates) {
      if (!freshCache(page)) continue;
      for (const match of matchesFor(product, page, cache.get(page.url).page, preferred)) {
        if (!matchesBySku.has(match.sku)) matchesBySku.set(match.sku, []);
        matchesBySku.get(match.sku).push(match);
      }
    }
    let hasImage = false;
    if (candidates.length) totals.productsWithCandidates++;
    if (candidates.some(page => !freshCache(page))) totals.productsPendingVerification++;
    if (matchesBySku.size) totals.productsWithVerifiedOffers++;
    totals.variants += product.variants.length;
    const variants = product.variants.map(variant => {
      const matches = matchesBySku.get(variant.sku) ?? [];
      if (matches.some(match => match.reviewRequired)) totals.variantsWithReviewCandidates++;
      if (matches.length > 1) totals.variantsWithConflictingMatches++;
      if (matches.length === 1 && matches[0].imageUrl && !matches[0].reviewRequired) {
        totals.variantsWithUniqueImages++;
        hasImage = true;
      }
      return { ...variant, matches };
    });
    if (hasImage) totals.productsWithUniqueVariantImages++;
    report.push(JSON.stringify({ id: product.id, brand: product.brand, name: product.name, type: product.type, audience: product.audience,
      candidates: candidates.map(page => ({
        url: page.url, imageUrl: page.image, typeHint: page.typeHint,
        verified: freshCache(page),
        ...(page.reason && { reason: page.reason }),
      })),
      variants,
    }));
  }
  for (const [file, content] of [
    ["matches.ndjson", report.join("\n") + "\n"],
    ["summary.json", JSON.stringify(totals, null, 2) + "\n"],
  ]) {
    const path = join(directory, file);
    const temporary = path + ".tmp";
    await writeFile(temporary, content, "utf8");
    await rename(temporary, path);
  }
  console.log(JSON.stringify(totals, null, 2));
}

async function readAlternateInput(primaryDirectory) {
  const file = await readFile(join(primaryDirectory, "matches.ndjson"), "utf8");
  return file.trimEnd().split(/\r?\n/).map(line => JSON.parse(line));
}

async function main() {
  const args = process.argv.slice(2);
  const alternate = args[0] === "--alternate";
  const primaryDirectory = alternate ? args[1] : undefined;
  const [output, count = "0", ...extra] = alternate ? args.slice(2) : args;
  if (!output || (count !== "all" && !/^\d+$/.test(count)) || extra.length) {
    throw new Error("npm run catalog:randewoo -- [--alternate <основной отчёт>] <каталог отчёта> [число страниц | all]");
  }
  const directory = resolve(output);
  if (alternate && resolve(primaryDirectory) === directory) throw new Error("Для второго прохода нужна отдельная папка отчёта.");
  await mkdir(directory, { recursive: true });
  const cacheFile = join(directory, "verified-pages.ndjson");
  const [catalog, sources, cache, primaryCache] = await Promise.all([
    alternate ? readAlternateInput(primaryDirectory) : readCatalog(),
    readSitemaps(), loadCache(cacheFile),
    alternate ? loadCache(join(primaryDirectory, "verified-pages.ndjson")) : new Map(),
  ]);
  for (const [url, entry] of primaryCache) {
    if (!cache.has(url)) cache.set(url, entry);
  }
  const canonicalize = alternate ? alternateBrand : brandKey;
  const nameForIdentity = alternate ? alternateName : nameKey;
  const identity = product => JSON.stringify([canonicalize(product.brand), nameForIdentity(product.name), product.type]);
  const identityAndAudience = product => JSON.stringify([identity(product), product.audience]);
  const counts = new Map();
  for (const product of catalog) {
    for (const key of [identity(product), identityAndAudience(product)]) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const remaining = alternate ? catalog.flatMap(product => {
    const variants = product.variants.filter(variant => !(
      variant.matches?.length === 1 && variant.matches[0].imageUrl && !variant.matches[0].reviewRequired
    ));
    return variants.length ? [{ ...product, variants }] : [];
  }) : catalog;
  const index = alternate ? alternateIndex(remaining, sources.pages) : indexPages(sources.pages);
  const products = remaining.map(product => ({
    ...product,
    candidates: alternate ? alternateCandidates(product, index) : candidatesFor(product, index),
    sameIdentity: counts.get(identity(product)),
    sameIdentityAndAudience: counts.get(identityAndAudience(product)),
  }));
  const queue = new Map();
  for (const product of products) {
    for (const page of product.candidates) {
      if (!queue.has(page.url) || page.score > queue.get(page.url).score) queue.set(page.url, page);
    }
  }
  const ordered = [...queue.values()].sort((a, b) => b.score - a.score);
  const maximum = count === "all" ? Infinity : Number(count);
  const progress = result => writeReport(directory, products, cache, sources.preferred, {
    ...result,
    candidatePages: ordered.length,
    verifiedSourcePages: ordered.filter(page => cache.get(page.url)?.lastModified === page.lastModified).length,
  }, sources.pages.size);
  // Make the complete sitemap-based report available before any page requests.
  await progress({ attempts: 0, failed: 0, stopped: false });
  if (maximum && ordered.length) {
    const verification = await verifyPages(ordered, cache, cacheFile, maximum, progress);
    await progress(verification);
  }
}

await main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { load } from "cheerio";

const baseUrl = process.env.LUMIN_TEST_URL ?? "http://localhost:3000";
const seededCatalog = process.env.LUMIN_TEST_CATALOG === "postgres";
const importedCatalog = process.env.LUMIN_TEST_CATALOG === "imported";
const databaseCatalog = seededCatalog || importedCatalog;
const map = await readFile(new URL("../docs/public-pages.md", import.meta.url), "utf8");
const fixedPaths = Array.from(map.matchAll(/^\| `(\/[^`]*)` \|/gm), ([, path]) => path);

async function get(path) {
  const response = await fetch(new URL(path, baseUrl), { signal: AbortSignal.timeout(10_000) });
  return { status: response.status, html: await response.text() };
}

test("all documented fixed pages render", { concurrency: 4 }, async (suite) => {
  assert.equal(fixedPaths.length, 22);
  await Promise.all(fixedPaths.map((path) => suite.test(path, async () => {
    const { status, html } = await get(path);
    assert.equal(status, 200);
    assert.match(html, /<h1(?:\s[^>]*)?>/u);
  })));
});

test("the homepage fills both perfume grids with photographed products", async () => {
  const { status, html } = await get("/");
  assert.equal(status, 200);
  const $ = load(html);
  for (const selector of ["#popular", "#home-products"]) {
    const cards = $(`${selector} .product-card`).toArray();
    assert.equal(cards.length, databaseCatalog ? 6 : 3, selector);
    for (const card of cards) {
      const image = $(card).find(".product-visual img").attr("src");
      assert.ok(image && image !== "/assets/images/product-placeholder.svg", selector);
    }
  }
});

test("the homepage and brand directory count visible catalog products", async () => {
  const [directory, catalog, homepage] = await Promise.all([get("/brands/"), get("/catalog/"), get("/")]);
  assert.equal(directory.status, 200);
  assert.equal(catalog.status, 200);
  assert.equal(homepage.status, 200);
  const $ = load(directory.html);
  const number = value => Number(value.replace(/\D/g, ""));
  const brands = $(".brand-entry > a").toArray().map(link => ({
    path: $(link).attr("href"),
    count: number($(link).find("small").text()),
  }));
  assert.ok(brands.length > 0);
  assert.ok(brands.every(brand => brand.count > 0));
  const total = number(load(catalog.html)("#result-count").text());
  assert.equal(brands.reduce((sum, brand) => sum + brand.count, 0), total);
  const $home = load(homepage.html);
  assert.deepEqual($home(".home-about-facts dd").toArray().map(item => number($home(item).text())), [total, brands.length]);

  const samples = new Set([brands[0], brands.at(-1), brands.find(brand => brand.path === "/lattafa-perfumes/")].filter(Boolean));
  await Promise.all([...samples].map(async ({ path, count }) => {
    const page = await get(path);
    assert.equal(page.status, 200, path);
    const $brand = load(page.html);
    assert.ok($brand("#catalog-grid .product-card").length, path);
    assert.equal(number($brand("#result-count").text()), count, path);
  }));
});

test("encoded Cyrillic note paths resolve and show their products", async () => {
  const { status, html } = await get("/notes/" + encodeURIComponent("ваниль") + "/");
  assert.equal(status, 200);
  assert.match(html, /<h1[^>]*>Ваниль<\/h1>/u);
  assert.match(html, /<h3[^>]*><a[^>]*>Khamrah<\/a><\/h3>/u);
});

test("unknown brand, note and product paths return a 404 and noindex", async () => {
  for (const path of ["/unknown-fixture/", "/notes/unknown-fixture/", "/product/unknown-fixture/"]) {
    const { status, html } = await get(path);
    assert.equal(status, 404, path);
    assert.ok(/<meta name="robots" content="noindex/u.test(html), path);
  }
});

test("the full demo catalog contains precisely three products with metadata", { skip: databaseCatalog }, async () => {
  const { html } = await get("/catalog/");
  const $ = load(html);
  const ids = $("#catalog-grid [data-product-card]").toArray().map(card => $(card).attr("data-product-card"));
  assert.deepEqual(ids, ["warehouse-224d0e8482085173", "warehouse-4fc9b1627e61e307", "warehouse-46ad20ea4e4b9e63"]);

  for (const id of ids) {
    const product = await get("/product/" + id + "/");
    assert.equal(product.status, 200);
    assert.match(product.html, /<meta name="description" content="[^"]+"/u);
    assert.match(product.html, /<meta property="og:title" content="[^"]+"/u);
  }
});

test("price filters show the highest matching SKU and select it on the product page", async () => {
  const id = "warehouse-224d0e8482085173";
  const lookup = await fetch(new URL("/api/products/lookup/", baseUrl), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([id]),
  });
  assert.equal(lookup.status, 200);
  const [product] = await lookup.json();
  const priced = product.volumes.filter(offer => offer.price > 0);
  const prices = [...new Set(priced.map(offer => offer.price))].sort((a, b) => b - a);
  assert.ok(prices.length >= 2);

  for (const [filters, price] of [
    [{}, prices[0]],
    [{ max: prices[0] + 1 }, prices[0]],
    [{ max: prices[1] }, prices[1]],
    [{ max: (prices[0] + prices[1]) / 2 }, prices[1]],
  ]) {
    const offer = priced.find(variant => variant.price === price);
    const { status, html } = await get("/catalog/?" + new URLSearchParams({ q: "liquid brun", ...filters }));
    assert.equal(status, 200);
    const $ = load(html);
    const card = $(`[data-product-card="${id}"]`);
    const amount = new Intl.NumberFormat("ru-RU").format(price) + " ₽";
    assert.equal(card.find(".card-offer").length, 1);
    assert.equal(card.find(".card-offer span").text(), offer.label);
    assert.equal(card.find(".card-offer strong").text(), amount);
    const links = card.find(".product-visual a, .product-name a, .product-buy").toArray();
    assert.equal(links.length, 3);
    for (const link of links) {
      assert.equal(new URL($(link).attr("href"), baseUrl).searchParams.get("sku"), offer.sku);
    }

    const detail = await get($(links[0]).attr("href"));
    assert.equal(detail.status, 200);
    const $detail = load(detail.html);
    assert.equal($detail("#product-price").text(), amount);
    assert.equal($detail("[data-volume][aria-pressed=true]").attr("data-volume"), String(product.volumes.indexOf(offer)));
    assert.equal($detail("[data-volume]").length, product.volumes.length);
  }
});

test("the seeded catalog links to 100 published products with database images and metadata", { skip: !seededCatalog }, async () => {
  const products = new Map();
  for (let page = 1; page <= 5; page++) {
    const { status, html } = await get(`/catalog/?page=${page}`);
    assert.equal(status, 200);
    const $ = load(html);
    const cards = $("#catalog-grid .product-card").toArray();
    assert.equal(cards.length, page === 5 ? 4 : 24);
    assert.match($("#result-count").text(), /100/);
    assert.equal($(".pagination [aria-current=page]").text(), String(page));
    for (const card of cards) {
      const path = new URL($(card).find(".product-name a").attr("href"), baseUrl).pathname;
      const name = $(card).find(".product-name").text();
      const image = $(card).find(".product-visual img").attr("src");
      assert.match(path, /^\/product\/[^/]+\/$/u);
      assert.match(image, /^https:\/\//u);
      assert.ok(!products.has(path), path);
      products.set(path, { name, image });
    }
  }
  assert.equal(products.size, 100);

  const entries = [...products];
  for (let start = 0; start < entries.length; start += 8) {
    await Promise.all(entries.slice(start, start + 8).map(async ([path, { name, image }]) => {
      const { status, html } = await get(path);
      assert.equal(status, 200, path);
      const $ = load(html);
      assert.equal($("h1").text(), name, path);
      assert.equal($("#main-product-image").attr("src"), image, path);
      assert.equal($("[data-add-cart]").attr("data-add-cart"), path.split("/")[2], path);
      assert.ok($("[data-volume]").length, path);
      assert.ok($('meta[name="description"]').attr("content"), path);
      assert.ok($('meta[property="og:title"]').attr("content"), path);
    }));
  }
});

test("product search returns matching pilot records and validates query length", async () => {
  const match = await fetch(new URL("/api/products/search/?query=liquid+brun", baseUrl));
  assert.equal(match.status, 200);
  const names = (await match.json()).map(({ name }) => name);
  if (importedCatalog) assert.equal(names[0], "Liquid Brun");
  else assert.deepEqual(names, ["Liquid Brun"]);

  const invalid = await fetch(new URL("/api/products/search/?query=" + "a".repeat(121), baseUrl));
  assert.equal(invalid.status, 400);
});

test("Russian spellings match products in suggestions and the catalog", async () => {
  const cases = [["латтафа khamrah", "Lattafa Perfumes"]];
  if (importedCatalog) cases.push(["шанель", "Chanel"], ["shanel", "Chanel"]);

  for (const [query, brand] of cases) {
    const suggestions = await get("/api/products/search/?" + new URLSearchParams({ query }));
    assert.equal(suggestions.status, 200);
    assert.ok(JSON.parse(suggestions.html).some(item => item.brand.toLowerCase() === brand.toLowerCase()));

    const catalog = await get("/catalog/?" + new URLSearchParams({ q: query }));
    assert.equal(catalog.status, 200);
    const $ = load(catalog.html);
    assert.ok($("#catalog-grid .product-brand").toArray()
      .some(item => $(item).text().trim().toLowerCase() === brand.toLowerCase()));
  }
});

test("the catalog and search hide imports without photos while direct access preserves retail prices", { skip: !importedCatalog }, async () => {
  const image = "/assets/images/product-placeholder.svg";
  const first = await get("/catalog/");
  const $first = load(first.html);
  assert.equal(first.status, 200);
  const total = Number($first("#result-count").text().replace(/\D/g, ""));
  assert.equal($first("#catalog-grid .product-card").length, Math.min(total, 24));
  const placeholder = `#catalog-grid .product-visual img[src="${image}"]`;
  assert.equal($first(placeholder).length, 0);
  if (total > 24) {
    assert.ok($first(".pagination a").length <= 7);
    const last = await get($first(".pagination a").last().attr("href"));
    const $last = load(last.html);
    assert.equal(last.status, 200);
    assert.equal($last("#catalog-grid .product-card").length, total % 24 || 24);
    assert.equal($last(placeholder).length, 0);
  }

  const id = "catalog-p00001";
  const path = `/product/${id}/`;
  const detail = await get(path);
  assert.equal(detail.status, 200);
  const $detail = load(detail.html);
  assert.equal($detail("#main-product-image").attr("src"), image);
  const search = await get("/api/products/search/?query=100+Bon+Ambre+Sensuel");
  assert.equal(search.status, 200);
  assert.ok(JSON.parse(search.html).every(item => item.id !== id && item.image !== image));

  const lookup = await fetch(new URL("/api/products/lookup/", baseUrl), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([id, "unknown-fixture"]),
  });
  assert.equal(lookup.status, 200);
  const [product, ...others] = await lookup.json();
  assert.equal(product.id, id);
  assert.equal(others.length, 0);
  assert.equal(product.image, image);
  assert.ok(product.volumes[0].price > 500);
  const retail = new Intl.NumberFormat("ru-RU").format(product.volumes[0].price);
  assert.equal($detail("#product-price").text(), retail + " ₽");
});

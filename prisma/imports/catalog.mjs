import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import "dotenv/config";
import pg from "pg";

const run = promisify(execFile);
const parser = fileURLToPath(new URL("read-catalog.py", import.meta.url));
const directory = new URL("../../shared/data/public-directories.json", import.meta.url);
const batchSize = 5_000;

function brandKey(name) {
  return name.normalize("NFC").trim().replace(/\s+/gu, " ").toLowerCase();
}

function importedBrandSlug(key) {
  return "catalog-brand-" + createHash("sha256").update(key).digest("hex").slice(0, 24);
}

function selectBrandSlugs(brands, existing, publicBrands) {
  const slugs = new Map(brands.map(name => {
    const key = brandKey(name);
    return [key, importedBrandSlug(key)];
  }));
  for (const entries of [publicBrands, existing.map(({ slug, name }) => [slug, name])]) {
    const matches = new Map();
    for (const [slug, name] of entries) {
      const key = brandKey(name);
      if (matches.has(key) && matches.get(key) !== slug) {
        matches.set(key, null);
      } else {
        matches.set(key, slug);
      }
    }
    for (const [key, slug] of matches) {
      if (slug && slugs.has(key)) slugs.set(key, slug);
    }
  }
  return slugs;
}

async function stage(client, rows, sql) {
  for (let start = 0; start < rows.length; start += batchSize) {
    await client.query(sql, [JSON.stringify(rows.slice(start, start + batchSize))]);
  }
}

async function importCatalog(products, variants) {
  const connectionString = process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL;
  if (!connectionString) throw new Error("Укажите DATABASE_URL или DIRECT_DATABASE_URL.");
  const publicBrands = JSON.parse(await readFile(directory, "utf8")).brands;
  const client = new pg.Client({ connectionString, connectionTimeoutMillis: 10_000 });

  try {
    await client.connect();
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(479895913044167540::bigint)");

    const existing = await client.query("SELECT slug, name FROM brands");
    const names = [...new Set(products.map(product => product.brand))];
    const slugs = selectBrandSlugs(names, existing.rows, publicBrands);
    const brandRows = [...new Map(names.map(name => [slugs.get(brandKey(name)), name]))]
      .map(([slug, name]) => ({ slug, name }));

    const brands = await client.query(`
      INSERT INTO brands (slug, name)
      SELECT slug, name FROM jsonb_to_recordset($1::jsonb) AS brand(slug text, name text)
      ON CONFLICT (slug) DO NOTHING
    `, [JSON.stringify(brandRows)]);

    await client.query(`
      CREATE TEMP TABLE imported_products (
        source_id text PRIMARY KEY, slug text NOT NULL UNIQUE, brand_slug text NOT NULL,
        name text NOT NULL, full_name text NOT NULL, audience text, type_label text NOT NULL,
        import_note text, position integer NOT NULL
      ) ON COMMIT DROP;
      CREATE TEMP TABLE imported_variants (
        source_id text NOT NULL, sku text PRIMARY KEY, label text NOT NULL,
        format_label text NOT NULL, volume_ml numeric NOT NULL, minimum_usd numeric NOT NULL,
        best_supplier text NOT NULL, suppliers text[] NOT NULL, price_date date NOT NULL,
        position integer NOT NULL
      ) ON COMMIT DROP;
    `);
    await stage(client, products.map(product => ({
      ...product,
      slug: `catalog-${product.source_id.toLowerCase()}`,
      brand_slug: slugs.get(brandKey(product.brand)),
    })), `
      INSERT INTO imported_products
      SELECT * FROM jsonb_populate_recordset(NULL::imported_products, $1::jsonb)
    `);
    await stage(client, variants, `
      INSERT INTO imported_variants
      SELECT * FROM jsonb_populate_recordset(NULL::imported_variants, $1::jsonb)
    `);
    await client.query("ANALYZE imported_products; ANALYZE imported_variants");

    const insertedProducts = await client.query(`
      WITH missing AS (
        SELECT entry.*, brand.id AS brand_id
        FROM imported_products entry
        JOIN brands brand ON brand.slug = entry.brand_slug
        LEFT JOIN products product ON product.slug = entry.slug
        WHERE product.id IS NULL
      ), last_position AS (
        SELECT COALESCE(max(sort_position), -1) AS position FROM products
      )
      INSERT INTO products (slug, brand_id, name, audience, type_label, seo_title,
                            catalog_import_note, sort_position)
      SELECT slug, brand_id, name, audience, type_label, full_name, import_note,
             last_position.position + row_number() OVER (ORDER BY missing.position)
      FROM missing CROSS JOIN last_position
      ON CONFLICT (slug) DO NOTHING
    `);
    const collision = await client.query(`
      SELECT entry.source_id
      FROM imported_products entry
      LEFT JOIN products product ON product.slug = entry.slug
      LEFT JOIN brands brand ON brand.id = product.brand_id
      WHERE (brand.slug, product.name, product.audience, product.type_label)
            IS DISTINCT FROM (entry.brand_slug, entry.name, entry.audience, entry.type_label)
      LIMIT 1
    `);
    if (collision.rowCount) throw new Error(`ID ${collision.rows[0].source_id} уже связан с другой карточкой.`);

    const insertedVariants = await client.query(`
      WITH positions AS (
        SELECT product.id, COALESCE(max(variant.position), -1) AS last_position
        FROM imported_products entry
        JOIN products product ON product.slug = entry.slug
        LEFT JOIN product_variants variant ON variant.product_id = product.id
        GROUP BY product.id
      ), missing AS (
        SELECT product.id AS product_id, product.type_label, variant.*,
               positions.last_position,
               row_number() OVER (PARTITION BY product.id ORDER BY variant.position) AS offset_position
        FROM imported_variants variant
        JOIN imported_products entry USING (source_id)
        JOIN products product ON product.slug = entry.slug
        JOIN positions ON positions.id = product.id
        LEFT JOIN product_variants existing ON existing.sku = variant.sku
        WHERE existing.id IS NULL
      )
      INSERT INTO product_variants (product_id, sku, label, type_label, format_label,
                                    volume_ml, position, preview_position)
      SELECT product_id, sku, label, type_label, format_label, volume_ml,
             last_position + offset_position,
             CASE WHEN last_position = -1 AND offset_position <= 2 THEN offset_position - 1 END
      FROM missing
      ON CONFLICT (sku) DO NOTHING
    `);
    const skuCollision = await client.query(`
      SELECT entry.sku
      FROM imported_variants entry
      JOIN imported_products source USING (source_id)
      JOIN products product ON product.slug = source.slug
      LEFT JOIN product_variants variant ON variant.sku = entry.sku
      WHERE (variant.product_id, variant.format_label, variant.volume_ml)
            IS DISTINCT FROM (product.id, entry.format_label, entry.volume_ml)
      LIMIT 1
    `);
    if (skuCollision.rowCount) throw new Error(`SKU ${skuCollision.rows[0].sku} уже связан с другим вариантом.`);

    const prices = await client.query(`
      INSERT INTO catalog_supplier_prices (variant_id, minimum_usd, best_supplier, suppliers, price_date)
      SELECT variant.id, entry.minimum_usd, entry.best_supplier, entry.suppliers, entry.price_date
      FROM imported_variants entry
      JOIN product_variants variant ON variant.sku = entry.sku
      LEFT JOIN catalog_supplier_prices price ON price.variant_id = variant.id
      WHERE price.variant_id IS NULL
      ON CONFLICT (variant_id) DO NOTHING
    `);
    const total = await client.query(`
      SELECT count(*)::integer AS prices
      FROM imported_variants entry
      JOIN product_variants variant ON variant.sku = entry.sku
      JOIN catalog_supplier_prices price ON price.variant_id = variant.id
    `);
    if (total.rows[0].prices !== variants.length) throw new Error("Число загруженных цен не совпало с Excel.");
    await client.query("COMMIT");
    console.log(`Добавлено: бренды — ${brands.rowCount}, карточки — ${insertedProducts.rowCount}, варианты — ${insertedVariants.rowCount}, цены поставщиков — ${prices.rowCount}.`);
  } catch (error) {
    await client.query("ROLLBACK").catch(() => undefined);
    throw error;
  } finally {
    await client.end();
  }
}

async function main() {
  const [file, mode = "--check", ...rest] = process.argv.slice(2);
  if (!file || rest.length || !["--check", "--write"].includes(mode)) {
    throw new Error('npm run db:import:catalog -- "путь к файлу.xlsx" [--check | --write]');
  }
  const { stdout } = await run(process.env.LUMIN_PYTHON || "python", [parser, file], {
    maxBuffer: 128 * 1024 * 1024,
  });
  const { products, variants, repeatedIdentities } = JSON.parse(stdout);
  const brandCount = new Set(products.map(product => brandKey(product.brand))).size;
  console.log(`Excel: ${products.length} карточек, ${variants.length} вариантов, ${brandCount} брендов.`);
  if (repeatedIdentities) {
    console.log(`Совпадающие карточки с разными ID: ${repeatedIdentities} сверх первых записей. Они сохранены как отдельные черновики.`);
  }
  if (mode === "--write") await importCatalog(products, variants);
}

await main().catch(error => {
  console.error(error.stderr?.trim() || error.message);
  process.exitCode = 1;
});

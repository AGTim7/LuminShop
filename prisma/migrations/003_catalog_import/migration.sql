BEGIN;

ALTER TABLE products
    ADD COLUMN catalog_import_note text,
    ALTER COLUMN image SET DEFAULT '{}'::text[],
    DROP CONSTRAINT products_image_urls,
    ADD CONSTRAINT products_image_urls CHECK (
        (NOT is_published AND cardinality(image) = 0)
        OR (
            array_ndims(image) = 1
            AND array_lower(image, 1) = 1
            AND cardinality(image) BETWEEN 1 AND 3
            AND array_position(image, NULL) IS NULL
            AND image[1] ~ '^https://[^[:space:]]+$'
            AND (image[2] IS NULL OR image[2] ~ '^https://[^[:space:]]+$')
            AND (image[3] IS NULL OR image[3] ~ '^https://[^[:space:]]+$')
        )
    );

CREATE TABLE catalog_supplier_prices (
    variant_id bigint PRIMARY KEY REFERENCES product_variants (id) ON DELETE CASCADE,
    minimum_usd numeric NOT NULL CHECK (minimum_usd > 0 AND minimum_usd < 'Infinity'::numeric),
    best_supplier text NOT NULL,
    suppliers text[] NOT NULL CHECK (cardinality(suppliers) > 0 AND best_supplier = ANY(suppliers)),
    price_date date NOT NULL
);

COMMIT;

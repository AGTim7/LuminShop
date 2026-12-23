ALTER TABLE product_variants
    ADD COLUMN supplier_price_names text[] NOT NULL DEFAULT ARRAY[]::text[];

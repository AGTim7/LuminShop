BEGIN;

CREATE TYPE catalog_exchange_rate_key AS ENUM ('USD_RUB');

CREATE TABLE catalog_exchange_rates (
    key catalog_exchange_rate_key PRIMARY KEY,
    rubles_per_unit numeric(12, 6) NOT NULL
        CHECK (rubles_per_unit > 0 AND rubles_per_unit < 'Infinity'::numeric)
);

-- Банк России, 16.12.2026.
INSERT INTO catalog_exchange_rates (key, rubles_per_unit) VALUES ('USD_RUB', 83.3603);

ALTER TABLE catalog_supplier_prices
    ADD COLUMN rate_key catalog_exchange_rate_key NOT NULL DEFAULT 'USD_RUB'
        REFERENCES catalog_exchange_rates (key) ON DELETE RESTRICT;

ALTER TABLE product_variants
    ADD COLUMN base_price_minor bigint CHECK (base_price_minor >= 0),
    ADD CONSTRAINT product_variant_retail_above_base CHECK (
        base_price_minor IS NULL OR (price_minor IS NOT NULL AND price_minor > base_price_minor)
    );

ALTER TABLE products
    DROP CONSTRAINT products_image_urls,
    ADD CONSTRAINT products_image_urls CHECK (
        cardinality(image) = 0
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

CREATE FUNCTION catalog_reprice_variants(affected_ids bigint[] DEFAULT NULL) RETURNS void
LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
DECLARE
    rate numeric;
BEGIN
    -- Keep supplier updates and rate changes ordered until both price fields are stored.
    SELECT rubles_per_unit INTO STRICT rate
    FROM catalog_exchange_rates WHERE key = 'USD_RUB' FOR SHARE;

    WITH converted AS (
        SELECT supplier.variant_id, round(supplier.minimum_usd * rate * 100)::bigint AS base_minor
        FROM catalog_supplier_prices supplier
        WHERE affected_ids IS NULL OR supplier.variant_id = ANY(affected_ids)
    ), prices AS (
        SELECT variant_id, base_minor, base_minor + CASE
            WHEN base_minor < 500000 THEN 50000
            WHEN base_minor < 1500000 THEN 100000
            ELSE 150000
        END AS retail_minor
        FROM converted
    )
    UPDATE product_variants variant
    SET base_price_minor = prices.base_minor, price_minor = prices.retail_minor
    FROM prices
    WHERE variant.id = prices.variant_id
      AND (variant.base_price_minor, variant.price_minor) IS DISTINCT FROM (prices.base_minor, prices.retail_minor);
END;
$$;

CREATE FUNCTION catalog_reprice_after_rate_update() RETURNS trigger
LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
    PERFORM catalog_reprice_variants();
    RETURN NULL;
END;
$$;

CREATE FUNCTION catalog_lock_rate_before_supplier_write() RETURNS trigger
LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
    PERFORM 1 FROM catalog_exchange_rates WHERE key = 'USD_RUB' FOR SHARE;
    RETURN NULL;
END;
$$;

CREATE FUNCTION catalog_reprice_after_supplier_write() RETURNS trigger
LANGUAGE plpgsql SET search_path = pg_catalog, public AS $$
BEGIN
    IF TG_OP IN ('UPDATE', 'DELETE') THEN
        UPDATE product_variants variant
        SET base_price_minor = NULL, price_minor = NULL
        FROM old_prices previous
        WHERE variant.id = previous.variant_id
          AND NOT EXISTS (
              SELECT 1 FROM catalog_supplier_prices supplier WHERE supplier.variant_id = variant.id
          );
    END IF;
    IF TG_OP IN ('INSERT', 'UPDATE') THEN
        PERFORM catalog_reprice_variants(ARRAY(SELECT variant_id FROM new_prices));
    END IF;
    RETURN NULL;
END;
$$;

CREATE TRIGGER catalog_exchange_rate_reprice
    AFTER UPDATE OF rubles_per_unit ON catalog_exchange_rates
    FOR EACH ROW WHEN (OLD.rubles_per_unit IS DISTINCT FROM NEW.rubles_per_unit)
    EXECUTE FUNCTION catalog_reprice_after_rate_update();

CREATE TRIGGER catalog_supplier_price_lock_rate
    BEFORE INSERT OR UPDATE OR DELETE ON catalog_supplier_prices
    FOR EACH STATEMENT EXECUTE FUNCTION catalog_lock_rate_before_supplier_write();

CREATE TRIGGER catalog_supplier_price_insert
    AFTER INSERT ON catalog_supplier_prices
    REFERENCING NEW TABLE AS new_prices
    FOR EACH STATEMENT EXECUTE FUNCTION catalog_reprice_after_supplier_write();

CREATE TRIGGER catalog_supplier_price_update
    AFTER UPDATE ON catalog_supplier_prices
    REFERENCING OLD TABLE AS old_prices NEW TABLE AS new_prices
    FOR EACH STATEMENT EXECUTE FUNCTION catalog_reprice_after_supplier_write();

CREATE TRIGGER catalog_supplier_price_delete
    AFTER DELETE ON catalog_supplier_prices
    REFERENCING OLD TABLE AS old_prices
    FOR EACH STATEMENT EXECUTE FUNCTION catalog_reprice_after_supplier_write();

SELECT catalog_reprice_variants();

ALTER TABLE catalog_supplier_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE catalog_exchange_rates ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON catalog_supplier_prices, catalog_exchange_rates FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION catalog_reprice_variants(bigint[]),
    catalog_lock_rate_before_supplier_write(),
    catalog_reprice_after_rate_update(), catalog_reprice_after_supplier_write() FROM PUBLIC;

-- Supabase grants client roles access to new objects in some projects.
DO $$
DECLARE
    client_role name;
BEGIN
    FOR client_role IN SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated') LOOP
        EXECUTE format('REVOKE ALL ON catalog_supplier_prices, catalog_exchange_rates FROM %I', client_role);
        EXECUTE format('REVOKE EXECUTE ON FUNCTION catalog_reprice_variants(bigint[]),
            catalog_lock_rate_before_supplier_write(),
            catalog_reprice_after_rate_update(), catalog_reprice_after_supplier_write() FROM %I', client_role);
    END LOOP;
END;
$$;

COMMIT;

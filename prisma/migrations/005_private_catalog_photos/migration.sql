BEGIN;

CREATE TABLE catalog_variant_photos (
    variant_id bigint PRIMARY KEY REFERENCES product_variants (id) ON DELETE CASCADE,
    bucket text NOT NULL CHECK (bucket <> ''),
    object_key text NOT NULL CHECK (object_key <> ''),
    source_sku text NOT NULL CHECK (source_sku <> ''),
    source_url text NOT NULL CHECK (source_url ~ '^https://[^[:space:]]+$'),
    source_image_url text NOT NULL CHECK (source_image_url ~ '^https://[^[:space:]]+$'),
    size_bytes integer NOT NULL CHECK (size_bytes > 0),
    sha256 text NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),
    UNIQUE (bucket, object_key)
);

ALTER TABLE catalog_variant_photos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON catalog_variant_photos FROM PUBLIC;

DO $$
DECLARE
    client_role name;
BEGIN
    FOR client_role IN SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated') LOOP
        EXECUTE format('REVOKE ALL ON catalog_variant_photos FROM %I', client_role);
    END LOOP;
END;
$$;

COMMIT;

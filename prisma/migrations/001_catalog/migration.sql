BEGIN;

CREATE TABLE brands (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    name text NOT NULL
);

CREATE TABLE products (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    brand_id bigint NOT NULL REFERENCES brands (id),
    name text NOT NULL,
    audience text CHECK (audience IN ('women', 'men', 'unisex')),
    type_label text NOT NULL,
    seo_title text NOT NULL,
    seo_description text,
    is_published boolean NOT NULL DEFAULT false,
    published_at timestamptz,
    sort_position integer NOT NULL CHECK (sort_position >= 0),
    image text[] NOT NULL,
    CHECK (NOT is_published OR published_at IS NOT NULL),
    CONSTRAINT products_image_urls CHECK (
        array_ndims(image) = 1
        AND array_lower(image, 1) = 1
        AND cardinality(image) BETWEEN 1 AND 3
        AND array_position(image, NULL) IS NULL
        AND image[1] ~ '^https://[^[:space:]]+$'
        AND (image[2] IS NULL OR image[2] ~ '^https://[^[:space:]]+$')
        AND (image[3] IS NULL OR image[3] ~ '^https://[^[:space:]]+$')
    )
);

CREATE TABLE product_variants (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    product_id bigint NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    sku text NOT NULL UNIQUE,
    label text NOT NULL,
    type_label text NOT NULL,
    format_label text NOT NULL,
    volume_ml numeric CHECK (volume_ml > 0 AND volume_ml < 'Infinity'::numeric),
    price_minor bigint CHECK (price_minor > 0),
    availability text NOT NULL DEFAULT 'unknown'
        CHECK (availability IN ('available', 'unavailable', 'unknown')),
    position integer NOT NULL CHECK (position >= 0),
    preview_position integer CHECK (preview_position >= 0),
    UNIQUE (product_id, position),
    UNIQUE (product_id, preview_position)
);

CREATE TABLE notes (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug text NOT NULL UNIQUE,
    name text NOT NULL
);

CREATE TABLE product_notes (
    product_id bigint NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    note_id bigint NOT NULL REFERENCES notes (id),
    position integer NOT NULL CHECK (position >= 0),
    PRIMARY KEY (product_id, note_id),
    UNIQUE (product_id, position)
);

CREATE TABLE product_flags (
    product_id bigint NOT NULL REFERENCES products (id) ON DELETE CASCADE,
    flag text NOT NULL CHECK (flag IN ('new', 'sale', 'selective')),
    PRIMARY KEY (product_id, flag)
);

CREATE INDEX products_published_order_idx ON products (sort_position, id) WHERE is_published;
CREATE INDEX products_brand_order_idx ON products (brand_id, sort_position, id);
CREATE INDEX products_audience_order_idx ON products (audience, sort_position, id);
CREATE INDEX product_notes_note_idx ON product_notes (note_id, product_id);
CREATE INDEX product_flags_flag_idx ON product_flags (flag, product_id);

COMMIT;

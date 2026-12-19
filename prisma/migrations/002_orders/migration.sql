BEGIN;

CREATE TABLE orders (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  request_id uuid NOT NULL UNIQUE,
  request_hash text NOT NULL,
  status text NOT NULL DEFAULT 'requested' CHECK (status IN ('requested', 'confirmed', 'completed', 'cancelled')),
  recipient_name text NOT NULL,
  recipient_phone text NOT NULL,
  pickup_city text NOT NULL,
  pickup_address text NOT NULL,
  pickup_code text,
  pickup_country text NOT NULL DEFAULT 'RU' CHECK (pickup_country = 'RU'),
  pickup_country_confirmed_at timestamptz NOT NULL DEFAULT now(),
  currency text NOT NULL DEFAULT 'RUB' CHECK (currency = 'RUB'),
  items_subtotal_minor bigint NOT NULL CHECK (items_subtotal_minor > 0),
  delivery_minor bigint CHECK (delivery_minor >= 0),
  total_minor bigint,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((delivery_minor IS NULL AND total_minor IS NULL)
    OR (delivery_minor IS NOT NULL AND total_minor IS NOT NULL AND total_minor = items_subtotal_minor + delivery_minor))
);

CREATE TABLE order_items (
  order_id bigint NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  variant_id bigint NOT NULL REFERENCES product_variants (id) ON DELETE RESTRICT,
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 10),
  sku_snapshot text NOT NULL,
  brand_name_snapshot text NOT NULL,
  product_name_snapshot text NOT NULL,
  variant_label_snapshot text NOT NULL,
  unit_price_minor bigint NOT NULL CHECK (unit_price_minor > 0),
  PRIMARY KEY (order_id, variant_id)
);

CREATE INDEX orders_status_created_idx ON orders (status, created_at, id);

COMMIT;

BEGIN;

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_login_attempts ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.orders, public.order_items, public.admin_sessions, public.admin_login_attempts FROM PUBLIC;
REVOKE ALL ON SEQUENCE public.orders_id_seq FROM PUBLIC;

DO $$
DECLARE
  api_role text;
BEGIN
  FOR api_role IN
    SELECT rolname FROM pg_roles WHERE rolname IN ('anon', 'authenticated', 'service_role')
  LOOP
    EXECUTE format(
      'REVOKE ALL ON TABLE public.orders, public.order_items, public.admin_sessions, public.admin_login_attempts FROM %I',
      api_role
    );
    EXECUTE format('REVOKE ALL ON SEQUENCE public.orders_id_seq FROM %I', api_role);
  END LOOP;
END
$$;

COMMIT;

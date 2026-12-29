CREATE TABLE public.afucloud_migration_items (
  source_path text PRIMARY KEY,
  source_url text NOT NULL,
  destination_url text,
  afucloud_id text,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'complete', 'failed')),
  error text,
  migrated_at timestamp with time zone,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX afucloud_migration_items_status_idx ON public.afucloud_migration_items (status);

GRANT SELECT ON public.afucloud_migration_items TO authenticated;
GRANT ALL ON public.afucloud_migration_items TO service_role;

ALTER TABLE public.afucloud_migration_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view Afucloud migration items"
ON public.afucloud_migration_items
FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::public.app_role));
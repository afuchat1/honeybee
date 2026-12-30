ALTER POLICY "Admins can view Afucloud migration items" ON public.afucloud_migration_items USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));
CREATE OR REPLACE FUNCTION public.complete_afucloud_migration(p_source_path text, p_destination_url text, p_afucloud_id text)
RETURNS void LANGUAGE plpgsql SECURITY INVOKER SET search_path = public AS $$
DECLARE old_url text; target record;
BEGIN
  SELECT source_url INTO STRICT old_url FROM public.afucloud_migration_items WHERE source_path = p_source_path FOR UPDATE;
  IF p_destination_url !~ '^https://' THEN RAISE EXCEPTION 'A secure destination URL is required'; END IF;
  FOR target IN SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = 'public' AND data_type IN ('text', 'character varying') AND table_name IN ('site_images','programs','program_gallery','impact_stories','story_gallery','gallery','governance_docs','vision_documents','site_settings','profiles','daily_prayers') LOOP
    EXECUTE format('UPDATE public.%I SET %I = replace(%I, $1, $2) WHERE strpos(%I, $1) > 0',target.table_name,target.column_name,target.column_name,target.column_name) USING old_url, p_destination_url;
  END LOOP;
  UPDATE public.afucloud_migration_items SET destination_url = p_destination_url, afucloud_id = p_afucloud_id, status = 'complete', error = NULL, migrated_at = now(), updated_at = now() WHERE source_path = p_source_path;
END; $$;
REVOKE ALL ON FUNCTION public.complete_afucloud_migration(text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.complete_afucloud_migration(text,text,text) TO service_role;
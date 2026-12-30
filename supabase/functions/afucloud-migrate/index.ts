import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { uploadFile } from "../_shared/afucloud.ts";
Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  if (request.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  const secret = Deno.env.get("AFUCLOUD_ACCESS_TOKEN");
  if (!secret || request.headers.get("x-migration-token") !== secret) return reply({ error: "Unauthorized" }, 401);
  const parsed = z.object({ sourcePath: z.string().min(1).max(1024) }).safeParse(await request.json().catch(() => null));
  if (!parsed.success) return reply({ error: "Invalid migration request" }, 400);
  const sourcePath = parsed.data.sourcePath;
  const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  try {
    const { data: item, error } = await client.from("afucloud_migration_items").select("*").eq("source_path", sourcePath).single();
    if (error || !item) return reply({ error: "File not found" }, 404);
    if (item.status === "complete") return reply({ complete: true });
    const { data: blob, error: downloadError } = await client.storage.from("uploads").download(sourcePath);
    if (downloadError || !blob) throw new Error("Original file download failed");
    const contentType = blob.type || "application/octet-stream";
    const uploaded = await uploadFile(sourcePath, blob, contentType);
    const check = await fetch(uploaded.url, { method: "GET", headers: { Range: "bytes=0-1023" } });
    if (!check.ok) throw new Error(`Migrated file is not accessible (${check.status})`);
    await check.body?.cancel();
    const { error: updateError } = await client.rpc("complete_afucloud_migration", { p_source_path: sourcePath, p_destination_url: uploaded.url, p_afucloud_id: uploaded.id });
    if (updateError) throw new Error("Content link update failed");
    return reply({ complete: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Migration failed";
    await client.from("afucloud_migration_items").update({ status: "failed", error: message, updated_at: new Date().toISOString() }).eq("source_path", sourcePath);
    return reply({ error: message }, 502);
  }
});

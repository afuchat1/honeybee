import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { AfucloudUploadLimitError, confirmUpload, prepareUpload, safePath } from "../_shared/afucloud.ts";
const metadata = z.object({
  path: z.string().max(1024).refine(safePath, "Invalid file path"),
  contentType: z.string().min(1).max(150), size: z.number().int().nonnegative().max(5 * 1024 ** 3),
});
const bodySchema = z.discriminatedUnion("action", [
  metadata.extend({ action: z.literal("prepare") }),
  metadata.extend({ action: z.literal("confirm"), key: z.string().min(1).max(2048), imageId: z.string().max(200).optional(), etag: z.string().max(200).nullable().optional() }),
]);
Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  if (request.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  try {
    const authorization = request.headers.get("Authorization");
    if (!authorization?.startsWith("Bearer ")) return reply({ error: "Sign in to upload files" }, 401);
    const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: authorization } } });
    const { data: { user }, error } = await client.auth.getUser();
    if (error || !user) return reply({ error: "Sign in to upload files" }, 401);
    const { data: allowed, error: roleError } = await client.rpc("is_admin_or_editor", { _user_id: user.id });
    if (roleError || !allowed) return reply({ error: "Only admins and editors can upload files" }, 403);
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return reply({ error: "Invalid upload request", fields: parsed.error.flatten() }, 400);
    const body = parsed.data;
    if (body.action === "prepare") return reply(await prepareUpload(body.path, body.contentType, body.size));
    return reply(await confirmUpload(body.path, body.contentType, body.size, body.key, body.imageId, body.etag));
  } catch (error) {
    if (error instanceof AfucloudUploadLimitError) return reply({ error: error.message }, 413);
    console.error("Afucloud upload failed:", error instanceof Error ? error.message : "Unknown error");
    return reply({ error: "Afucloud upload failed. Please try again." }, 502);
  }
});

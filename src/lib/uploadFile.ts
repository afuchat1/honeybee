import { supabase } from "@/integrations/supabase/client";

/** Every file goes to Afucloud; the user's credentials stay in Lovable Cloud. */
export async function uploadWebsiteFile(path: string, file: File): Promise<{ publicUrl: string | null; error: Error | null }> {
  try {
    const contentType = file.type || "application/octet-stream";
    const metadata = { path, contentType, size: file.size };
    const { data: prepared, error: prepareError } = await supabase.functions.invoke("afucloud-upload", { body: { action: "prepare", ...metadata } });
    if (prepareError || prepared?.error) {
      const details = await prepareError?.context?.json?.().catch(() => null);
      throw new Error(prepared?.error || details?.error || prepareError?.message || "Unable to prepare Afucloud upload");
    }
    if (!prepared?.uploadUrl || !prepared?.key) throw new Error("Invalid Afucloud upload response");
    const response = await fetch(prepared.uploadUrl, { method: "PUT", headers: { "Content-Type": contentType }, body: file });
    if (!response.ok) throw new Error("Afucloud could not receive this file. Please try again.");
    const { data: confirmed, error: confirmError } = await supabase.functions.invoke("afucloud-upload", {
      body: { action: "confirm", ...metadata, key: prepared.key, imageId: prepared.imageId, etag: response.headers.get("etag") },
    });
    if (confirmError || confirmed?.error) throw new Error(confirmed?.error || confirmError?.message || "Unable to confirm Afucloud upload");
    if (typeof confirmed?.url !== "string" || !confirmed.url.startsWith("https://")) throw new Error("Afucloud did not return a file URL");
    return { publicUrl: confirmed.url, error: null };
  } catch (error) {
    return { publicUrl: null, error: error instanceof Error ? error : new Error("File upload failed") };
  }
}

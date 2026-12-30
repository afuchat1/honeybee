export const AFUCLOUD_API = "https://api.afuchat.com/afucloud/v1";
const CONTAINER_ID = "cbf4e7e4-d8f0-4392-93fd-af4e7c876f0f";
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif", "image/svg+xml", "image/heic"]);
export function usesImageApi(contentType: string): boolean {
  return IMAGE_TYPES.has(contentType.toLowerCase());
}
export function safePath(path: string): boolean {
  return path.length > 0 && path.length <= 1024 && !path.startsWith("/") && !path.split("/").some((part) => part === ".." || part === "." || !part) && !/[\x00-\x1f\\]/.test(path);
}
export class AfucloudUploadLimitError extends Error {}
async function api(path: string, token: string, body: unknown): Promise<Record<string, any>> {
  const response = await fetch(`${AFUCLOUD_API}${path}`, {
    method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 413 && typeof data.limitBytes === "number") {
      throw new AfucloudUploadLimitError(`Your Afucloud plan allows files up to ${Math.round(data.limitBytes / 1024 ** 2)} MB. Choose a smaller file or upgrade your Afucloud plan.`);
    }
    throw new Error(`Afucloud request failed (${response.status})`);
  }
  return data;
}
function config(contentType: string) {
  const image = usesImageApi(contentType);
  const token = Deno.env.get(image ? "AFUCLOUD_API_KEY" : "AFUCLOUD_ACCESS_TOKEN");
  const projectId = Deno.env.get("AFUCLOUD_PROJECT_ID");
  if (!token || !projectId) throw new Error("Afucloud is not configured");
  const prefix = image ? `/projects/${encodeURIComponent(projectId)}/images` : `/storage-containers/${CONTAINER_ID}`;
  return { image, token, prefix };
}
export async function prepareUpload(path: string, contentType: string, size: number) {
  if (!safePath(path)) throw new Error("Invalid file path");
  const { image, token, prefix } = config(contentType);
  const data = await api(`${prefix}/upload-url`, token, image
    ? { filename: path.split("/").pop(), contentType, name: path }
    : { name: path, contentType, size });
  if (typeof data.uploadUrl !== "string" || typeof data.key !== "string" || (image && typeof data.imageId !== "string")) throw new Error("Invalid Afucloud upload response");
  const host = new URL(data.uploadUrl);
  if (host.protocol !== "https:") throw new Error("Afucloud returned an insecure upload URL");
  return { uploadUrl: data.uploadUrl as string, key: data.key as string, imageId: image ? data.imageId as string : undefined };
}
export async function confirmUpload(path: string, contentType: string, size: number, key: string, imageId?: string, etag?: string | null) {
  const { image, token, prefix } = config(contentType);
  const data = await api(`${prefix}/${image ? "confirm-upload" : "objects/confirm"}`, token,
    image ? { imageId, key, size } : { name: path, key, contentType, size, etag });
  const url = data.url || data.publicUrl;
  if (typeof url !== "string" || !url.startsWith("https://")) throw new Error("Afucloud did not return a secure file URL");
  return { url, id: String(data.id || imageId || key) };
}
export async function uploadFile(path: string, file: Blob, contentType: string) {
  const prepared = await prepareUpload(path, contentType, file.size);
  const response = await fetch(prepared.uploadUrl, { method: "PUT", headers: { "Content-Type": contentType }, body: file });
  if (!response.ok) throw new Error(`Afucloud file transfer failed (${response.status})`);
  return await confirmUpload(path, contentType, file.size, prepared.key, prepared.imageId, response.headers.get("etag"));
}

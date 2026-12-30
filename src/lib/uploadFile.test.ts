import { beforeEach, describe, expect, it, vi } from "vitest";
const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
import { uploadWebsiteFile } from "./uploadFile";

describe("Afucloud website uploads", () => {
  beforeEach(() => { vi.clearAllMocks(); vi.unstubAllGlobals(); });
  it("uploads to Afucloud and saves only its confirmed URL", async () => {
    invoke.mockResolvedValueOnce({ data: { uploadUrl: "https://upload.afuchat.com/signed", key: "file-key", imageId: "image-id" }, error: null });
    invoke.mockResolvedValueOnce({ data: { url: "https://cdn.afuchat.com/cloud/images/image-id" }, error: null });
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200, headers: { etag: "test-etag" } }));
    vi.stubGlobal("fetch", fetchMock);
    const file = new File(["image data"], "test.png", { type: "image/png" });
    const result = await uploadWebsiteFile("gallery/test.png", file);
    expect(result).toEqual({ publicUrl: "https://cdn.afuchat.com/cloud/images/image-id", error: null });
    expect(fetchMock).toHaveBeenCalledWith("https://upload.afuchat.com/signed", { method: "PUT", headers: { "Content-Type": "image/png" }, body: file });
    expect(invoke).toHaveBeenNthCalledWith(2, "afucloud-upload", { body: { action: "confirm", path: "gallery/test.png", contentType: "image/png", size: file.size, key: "file-key", imageId: "image-id", etag: "test-etag" } });
  });
  it("does not fall back to the previous storage when Afucloud fails", async () => {
    invoke.mockResolvedValueOnce({ data: null, error: new Error("Afucloud unavailable") });
    const fetchMock = vi.fn(); vi.stubGlobal("fetch", fetchMock);
    const result = await uploadWebsiteFile("vision-docs/file.pdf", new File(["pdf"], "file.pdf", { type: "application/pdf" }));
    expect(result.publicUrl).toBeNull();
    expect(result.error?.message).toBe("Afucloud unavailable");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(invoke).toHaveBeenCalledTimes(1);
  });
  it("does not confirm or save a failed file transfer", async () => {
    invoke.mockResolvedValueOnce({ data: { uploadUrl: "https://upload.afuchat.com/signed", key: "file-key" }, error: null });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 500 })));
    const result = await uploadWebsiteFile("governance/file.docx", new File(["doc"], "file.docx"));
    expect(result.publicUrl).toBeNull();
    expect(result.error).toBeInstanceOf(Error);
    expect(invoke).toHaveBeenCalledTimes(1);
  });
});

import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { safePath, usesImageApi } from "../_shared/afucloud.ts";
Deno.test("Documents and raw photos use Afucloud object storage without conversion", () => {
  assertEquals(usesImageApi("application/pdf"), false);
  assertEquals(usesImageApi("application/vnd.openxmlformats-officedocument.wordprocessingml.document"), false);
  assertEquals(usesImageApi("image/x-adobe-dng"), false);
  assertEquals(usesImageApi("image/jpeg"), true);
});
Deno.test("Upload paths reject traversal and absolute paths", () => {
  assertEquals(safePath("gallery/test.jpg"), true);
  assertEquals(safePath("../file.jpg"), false);
  assertEquals(safePath("/file.jpg"), false);
  assertEquals(safePath("gallery/../../file.jpg"), false);
});

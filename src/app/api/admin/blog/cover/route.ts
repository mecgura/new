import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { ApiError, handle, ok } from "@/lib/api";
import { requireSuperAdmin } from "@/lib/session";
import { IMAGE_TYPES, MAX_BLOB_IMAGE_BYTES, requireBlob } from "@/services/onepost/storage";

/**
 * Gives the Super Admin's browser a short-lived token to upload ONE blog cover photo straight to Blob.
 * Only the blog/ folder, JPG/PNG/WebP and 8 MB are allowed. The link is then pasted into the post's cover field.
 */
export const POST = handle(async (req) => {
  await requireSuperAdmin(req);
  const body = (await req.json().catch(() => null)) as HandleUploadBody | null;
  if (!body || typeof body !== "object" || typeof (body as { type?: unknown }).type !== "string") throw new ApiError("VALIDATION_ERROR", "Request body must be a Blob upload request.");
  requireBlob();
  const json = await handleUpload({
    body,
    request: req,
    onBeforeGenerateToken: async (pathname) => {
      if (!pathname.startsWith("blog/") || pathname.includes("..")) throw new ApiError("FORBIDDEN", "That upload location isn't allowed.");
      return { allowedContentTypes: IMAGE_TYPES, maximumSizeInBytes: MAX_BLOB_IMAGE_BYTES, addRandomSuffix: true };
    },
  });
  return ok(json);
});

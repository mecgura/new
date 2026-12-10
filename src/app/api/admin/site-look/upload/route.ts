import { handleUpload, type HandleUploadBody } from "@vercel/blob/client";
import { ApiError, handle, ok } from "@/lib/api";
import { requireSuperAdmin } from "@/lib/session";
import { IMAGE_TYPES, requireBlob } from "@/services/onepost/storage";

const MAX_BG_BYTES = 40 * 1024 * 1024;

/**
 * Short-lived token so the Super Admin's browser can upload ONE background photo or video straight to Blob.
 * Only the site/ folder, JPG/PNG/WebP/MP4/WebM and 40 MB are allowed.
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
      if (!pathname.startsWith("site/") || pathname.includes("..")) throw new ApiError("FORBIDDEN", "That upload location isn't allowed.");
      return { allowedContentTypes: [...IMAGE_TYPES, "video/mp4", "video/webm"], maximumSizeInBytes: MAX_BG_BYTES, addRandomSuffix: true };
    },
  });
  return ok(json);
});

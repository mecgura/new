import { handle, ok, readJson } from "@/lib/api";
import { audit } from "@/lib/audit";
import { requireSuperAdmin } from "@/lib/session";
import { getSiteLook, saveSiteLook, siteLookSchema } from "@/services/site/look";

/** The public site's look: background photo/video, colour shift, mouse glow, scroll bar. */
export const GET = handle(async (req) => {
  await requireSuperAdmin(req);
  return ok({ look: await getSiteLook() });
});

export const PUT = handle(async (req) => {
  const admin = await requireSuperAdmin(req);
  const look = await saveSiteLook(await readJson(req, siteLookSchema));
  await audit({ action: "site.content_updated", actorUserId: admin.id, targetType: "site_look", req });
  return ok({ look });
});

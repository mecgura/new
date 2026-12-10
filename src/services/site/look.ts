import { z } from "zod";
import { getSetting, setSetting } from "@/lib/settings";

/**
 * How the public site feels: an optional background photo or video, a colour-shifting accent, a soft mouse glow and a
 * scroll bar. Edited by the Super Admin in Admin → Website. Stored as one JSON setting, so no database change.
 */
const KEY = "site_look";

const link = z
  .string()
  .trim()
  .max(500)
  .refine((v) => !v || /^https:\/\/\S+$/.test(v) || /^\/[^\s/]\S*$/.test(v), "Use an https:// or /path link");

export const siteLookSchema = z
  .strictObject({
    bgType: z.enum(["none", "image", "video"]),
    bgUrl: link,
    /** How much of the page colour covers the background, 0 to 90 per cent, so text stays readable. */
    veil: z.number().int().min(0).max(90),
    mouseEffect: z.boolean(),
    colorShift: z.boolean(),
    progressBar: z.boolean(),
  })
  .superRefine((v, ctx) => {
    if (v.bgType !== "none" && !v.bgUrl) ctx.addIssue({ code: "custom", path: ["bgUrl"], message: "Upload a file or paste a link for the background." });
  });
export type SiteLook = z.infer<typeof siteLookSchema>;

export const DEFAULT_LOOK: SiteLook = { bgType: "none", bgUrl: "", veil: 55, mouseEffect: true, colorShift: true, progressBar: true };

export async function getSiteLook(): Promise<SiteLook> {
  const raw = await getSetting(KEY, "");
  if (!raw) return DEFAULT_LOOK;
  try {
    const parsed = siteLookSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : DEFAULT_LOOK;
  } catch {
    return DEFAULT_LOOK;
  }
}

export async function saveSiteLook(input: SiteLook): Promise<SiteLook> {
  await setSetting(KEY, JSON.stringify(input));
  return input;
}

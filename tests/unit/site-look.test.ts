import { describe, expect, it } from "vitest";
import { DEFAULT_LOOK, siteLookSchema } from "@/services/site/look";

describe("site look settings", () => {
  it("accepts the defaults, and refuses anything incomplete or with extra fields", () => {
    expect(siteLookSchema.parse(DEFAULT_LOOK)).toEqual(DEFAULT_LOOK);
    expect(siteLookSchema.safeParse({}).success).toBe(false);
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, extra: 1 }).success).toBe(false);
  });
  it("needs a link when a photo or video background is chosen", () => {
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, bgType: "video", bgUrl: "" }).success).toBe(false);
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, bgType: "image", bgUrl: "https://x.public.blob.vercel-storage.com/site/a.jpg" }).success).toBe(true);
  });
  it("only accepts https or site-path links and a cover strength of 0 to 90", () => {
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, bgType: "image", bgUrl: "javascript:alert(1)" }).success).toBe(false);
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, bgType: "image", bgUrl: "http://example.com/a.jpg" }).success).toBe(false);
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, bgType: "image", bgUrl: "/images/a.jpg", veil: 95 }).success).toBe(false);
    expect(siteLookSchema.safeParse({ ...DEFAULT_LOOK, bgType: "image", bgUrl: "/images/a.jpg", veil: 90 }).success).toBe(true);
  });
});

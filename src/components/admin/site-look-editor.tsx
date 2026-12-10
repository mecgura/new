"use client";

import * as React from "react";
import { ImagePlus } from "lucide-react";
import { upload } from "@vercel/blob/client";
import { Button, Card, CardBody, CardHeader, Field, Input, LoadingState, Select, Switch, useToast } from "@/components/ds";
import { apiFetch } from "@/lib/client-api";
import type { SiteLook } from "@/services/site/look";

const MB = 1024 * 1024;
const TYPES = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm"];

/** Admin → Website: background photo or video, colour shift, mouse glow and scroll bar for the public site. */
export function SiteLookEditor() {
  const toast = useToast();
  const [look, setLook] = React.useState<SiteLook | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [pct, setPct] = React.useState(0);
  const [err, setErr] = React.useState("");
  const fileRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    void apiFetch<{ look: SiteLook }>("/api/admin/site-look").then((r) => (r.ok ? setLook(r.data.look) : toast(r.error, "error")));
  }, [toast]);

  if (!look) return <LoadingState />;
  const set = (p: Partial<SiteLook>) => setLook({ ...look, ...p });

  async function pick(file: File) {
    if (!TYPES.includes(file.type)) return toast("Choose a JPG, PNG or WebP photo, or an MP4 or WebM video.", "error");
    if (file.size > 40 * MB) return toast("That file is over 40 MB. Use a shorter or smaller one.", "error");
    setUploading(true);
    setPct(0);
    try {
      const b = await upload(`site/${file.name.replace(/[^\w.-]+/g, "_").slice(-60)}`, file, { access: "public", handleUploadUrl: "/api/admin/site-look/upload", contentType: file.type, multipart: file.size > 20 * MB, onUploadProgress: (e) => setPct(Math.round(e.percentage)) });
      setLook((cur) => (cur ? { ...cur, bgType: file.type.startsWith("video/") ? "video" : "image", bgUrl: b.url } : cur));
      toast("Uploaded. Press Save to show it on the site.");
    } catch (e) {
      toast(e instanceof Error ? e.message.slice(0, 160) : "Upload failed.", "error");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function save() {
    if (!look) return;
    setBusy(true);
    setErr("");
    const r = await apiFetch<{ look: SiteLook }>("/api/admin/site-look", { method: "PUT", body: look });
    setBusy(false);
    if (!r.ok) {
      setErr(Object.values(r.details ?? {})[0]?.[0] ?? r.error);
      return toast(r.error, "error");
    }
    setLook(r.data.look);
    toast("Saved. Refresh the website to see it.");
  }

  return (
    <Card>
      <CardHeader title="Look and feel" description="Background photo or video, colour-changing accents and a soft mouse glow on the public website." />
      <CardBody className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <Field id="lk-type" label="Background">
            <Select id="lk-type" value={look.bgType} onChange={(e) => set({ bgType: e.target.value as SiteLook["bgType"] })}>
              <option value="none">None (plain paper colour)</option>
              <option value="image">Photo</option>
              <option value="video">Video (plays silently on a loop)</option>
            </Select>
          </Field>
          <Field id="lk-veil" label={`Cover over the background: ${look.veil}%`} hint="Higher keeps text easier to read. Lower shows more of your photo or video.">
            <input id="lk-veil" type="range" min={0} max={90} step={5} value={look.veil} onChange={(e) => set({ veil: Number(e.target.value) })} className="w-full" />
          </Field>
        </div>

        {look.bgType !== "none" ? (
          <div className="space-y-3">
            <input ref={fileRef} type="file" accept={TYPES.join(",")} className="sr-only" aria-label="Choose background file" onChange={(e) => { const f = e.target.files?.[0]; if (f) void pick(f); }} />
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" variant="secondary" loading={uploading} onClick={() => fileRef.current?.click()}><ImagePlus aria-hidden="true" /> Upload photo or video</Button>
              {uploading ? <span className="text-caption text-app-muted">{pct}%</span> : <span className="text-caption text-app-subtle">Photo: JPG, PNG, WebP. Video: MP4 or WebM, up to 40 MB (10 to 20 seconds, 720p works best).</span>}
            </div>
            <Field id="lk-url" label="Or paste a direct link" hint="A link ending in .jpg, .png, .webp, .mp4 or .webm. Drive, YouTube and Instagram links don't work." error={err}>
              <Input id="lk-url" value={look.bgUrl} maxLength={500} onChange={(e) => set({ bgUrl: e.target.value })} />
            </Field>
            {look.bgUrl ? (
              <div className="relative aspect-[16/7] overflow-hidden rounded-lg border border-app-border bg-black">
                {look.bgType === "video" ? (
                  <video src={look.bgUrl} muted loop autoPlay playsInline className="size-full object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={look.bgUrl} alt="Background preview" className="size-full object-cover" />
                )}
                <div className="absolute inset-0" style={{ background: `rgba(246, 243, 236, ${look.veil / 100})` }} />
                <p className="absolute bottom-2 left-3 rounded bg-white/90 px-2 py-0.5 text-caption text-black">Preview with the cover on</p>
              </div>
            ) : null}
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-3">
          {([
            ["mouseEffect", "Mouse glow", "A soft colour glow follows the cursor and lights up cards (computers only)."],
            ["colorShift", "Colour-changing accents", "Accent colours slowly shift across the spectrum."],
            ["progressBar", "Scroll bar on top", "A thin colour line shows how far down the page you are."],
          ] as const).map(([k, label, hint]) => (
            <div key={k} className="flex items-start gap-3 rounded-lg border border-app-border p-3">
              <Switch checked={look[k]} onCheckedChange={(v) => set({ [k]: v })} label={label} />
              <div>
                <p className="text-small font-medium text-app-text">{label}</p>
                <p className="text-caption text-app-muted">{hint}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end">
          <Button loading={busy} onClick={() => void save()}>Save</Button>
        </div>
      </CardBody>
    </Card>
  );
}

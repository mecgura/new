"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { apiFetch } from "@/lib/client-api";
import { getAttribution } from "@/components/marketing/site-tracker";
import { trackLead } from "@/lib/site-events";
import { WHEEL_PRIZES } from "@/lib/games";

const field = "mt-1.5 w-full rounded-lg border border-[var(--wa-line)] bg-white px-3 py-2.5 text-[16px] outline-none focus:border-[#173a2d] focus:ring-2 focus:ring-[#173a2d]/20";
const COLORS = ["#173a2d", "#f6f3ec", "#b4440f", "#f6f3ec", "#2f8f5b", "#f6f3ec"];
const N = WHEEL_PRIZES.length;
const SLICE = 360 / N;

type Spin = { ok: true; already: boolean; index: number; prize: { id: string; label: string; detail: string } };

/** Short labels so they fit inside a slice. */
const SHORT = ["WhatsApp check", "Google profile check", "Festival post", "Website + SEO check", "WhatsApp link + QR", "30-min strategy call"];

function polar(r: number, deg: number) {
  const a = ((deg - 90) * Math.PI) / 180;
  // Rounded: raw floats differ in the last digit between server and browser and cause a hydration warning.
  return [Math.round((100 + r * Math.cos(a)) * 100) / 100, Math.round((100 + r * Math.sin(a)) * 100) / 100] as const;
}

export function SpinWheel({ whatsapp }: { whatsapp: string }) {
  const [f, setF] = React.useState({ name: "", phone: "", business: "", city: "", consent: false, company: "" });
  const [busy, setBusy] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [angle, setAngle] = React.useState(0);
  const [result, setResult] = React.useState<Spin | null>(null);
  const [shown, setShown] = React.useState(false);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy || result) return;
    setBusy(true);
    setErrors({});
    const a = getAttribution();
    const r = await apiFetch<Spin>("/api/site-game/spin", { method: "POST", body: { ...f, medium: a?.medium ?? "", campaign: a?.campaign ?? "", ref: a?.ref ?? "" } });
    if (!r.ok) {
      setBusy(false);
      return setErrors({ ...Object.fromEntries(Object.entries(r.details ?? {}).map(([k, v]) => [k, v[0]])), form: r.error });
    }
    trackLead("spin_wheel");
    // Land the middle of the winning slice under the pointer (at the top), after 5 full turns.
    const target = 360 * 5 + (360 - (r.data.index * SLICE + SLICE / 2));
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setResult(r.data);
    if (reduce) {
      setAngle(target);
      setShown(true);
      return;
    }
    setAngle(target);
    window.setTimeout(() => setShown(true), 4300);
  }

  const err = (k: string) => (errors[k] ? <p role="alert" className="mt-1 text-caption text-red-700">{errors[k]}</p> : null);
  const msg = result ? `Hi MECGURA, I'm ${f.name}${f.business ? ` from ${f.business}` : ""}. I won "${result.prize.label}" on the spin wheel on your website. Please tell me how to claim it.` : "";

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_420px]">
      <div className="mx-auto w-full max-w-[420px]">
        <div className="relative">
          {/* Pointer */}
          <div aria-hidden="true" className="absolute left-1/2 top-[-6px] z-10 -translate-x-1/2 text-[#b4440f]">
            <svg width="30" height="34" viewBox="0 0 30 34"><path d="M15 34 2 6a14 14 0 0 1 26 0z" fill="currentColor" stroke="#fffdf8" strokeWidth="2" /></svg>
          </div>
          <svg viewBox="0 0 200 200" role="img" aria-label={`Prize wheel with ${N} prizes`} className="w-full drop-shadow-sm" style={{ transform: `rotate(${angle}deg)`, transition: result ? "transform 4.2s cubic-bezier(0.12, 0.7, 0.1, 1)" : "none" }}>
            <circle cx="100" cy="100" r="98" fill="#173a2d" />
            {WHEEL_PRIZES.map((p, i) => {
              const a0 = i * SLICE;
              const a1 = (i + 1) * SLICE;
              const [x0, y0] = polar(92, a0);
              const [x1, y1] = polar(92, a1);
              const mid = a0 + SLICE / 2;
              const [tx, ty] = polar(60, mid);
              const dark = COLORS[i] === "#173a2d" || COLORS[i] === "#b4440f" || COLORS[i] === "#2f8f5b";
              return (
                <g key={p.id}>
                  <path d={`M100 100 L${x0} ${y0} A92 92 0 0 1 ${x1} ${y1} Z`} fill={COLORS[i]} stroke="#fffdf8" strokeWidth="1.5" />
                  <text x={tx} y={ty} fontSize="7.6" fontWeight="700" textAnchor="middle" fill={dark ? "#fffdf8" : "#173a2d"} transform={`rotate(${mid} ${tx} ${ty})`}>
                    {SHORT[i].split(" ").length > 2 ? (
                      <>
                        <tspan x={tx} dy="-4">{SHORT[i].split(" ").slice(0, 2).join(" ")}</tspan>
                        <tspan x={tx} dy="10">{SHORT[i].split(" ").slice(2).join(" ")}</tspan>
                      </>
                    ) : SHORT[i]}
                  </text>
                </g>
              );
            })}
            <circle cx="100" cy="100" r="11" fill="#fffdf8" stroke="#173a2d" strokeWidth="3" />
          </svg>
        </div>
        <p className="wa-muted mt-4 text-center text-small">Every prize has the same chance. One spin per mobile number.</p>
      </div>

      {shown && result ? (
        <div className="wa-card p-6 sm:p-8" role="status">
          <p className="text-small font-semibold text-[#b4440f]">{result.already ? "You already played with this number" : "You won!"}</p>
          <h2 className="mt-1 text-2xl font-bold">{result.prize.label}</h2>
          <p className="wa-muted mt-2">{result.prize.detail}</p>
          <p className="mt-4 text-small">To claim it, send us a message on WhatsApp. We will reply on working days, usually within a day.</p>
          <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`} data-track="spin_whatsapp" className="wa-btn !min-h-12 mt-5 w-full"><MessageCircle className="size-5" aria-hidden="true" /> Claim on WhatsApp</a>
        </div>
      ) : result ? (
        <div className="wa-card p-8 text-center" role="status"><p className="font-semibold">Spinning…</p><p className="wa-muted mt-1 text-small">Your prize will show in a moment.</p></div>
      ) : (
        <form onSubmit={submit} className="wa-card space-y-4 p-6 sm:p-8" noValidate>
          <h2 className="text-xl font-bold">Enter your details and spin</h2>
          <div><label htmlFor="sw-name" className="text-small font-semibold">Your name</label><input id="sw-name" autoComplete="name" value={f.name} onChange={set("name")} className={field} required />{err("name")}</div>
          <div><label htmlFor="sw-phone" className="text-small font-semibold">Your mobile number</label><input id="sw-phone" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} placeholder="98765 43210" className={field} required />{err("phone")}</div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="sw-biz" className="text-small font-semibold">Business <span className="wa-muted font-normal">(optional)</span></label><input id="sw-biz" autoComplete="organization" value={f.business} onChange={set("business")} className={field} /></div>
            <div><label htmlFor="sw-city" className="text-small font-semibold">City <span className="wa-muted font-normal">(optional)</span></label><input id="sw-city" value={f.city} onChange={set("city")} className={field} /></div>
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Company<input tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} /></label></div>
          <label className="flex items-start gap-2.5 text-small">
            <input type="checkbox" checked={f.consent} onChange={set("consent")} className="mt-1 size-4 accent-[#173a2d]" />
            <span>I agree that MECGURA may contact me on WhatsApp, call or email about my prize and our services. <a href="/privacy" className="underline">Privacy policy</a></span>
          </label>
          {err("consent")}
          {errors.form && !Object.keys(errors).some((k) => k !== "form") ? <p role="alert" className="text-small text-red-700">{errors.form}</p> : null}
          <button type="submit" disabled={busy} data-track="spin_submit" className="wa-btn hero-cta !min-h-12 w-full disabled:opacity-60">{busy ? "Spinning…" : "Spin the wheel"}</button>
        </form>
      )}
    </div>
  );
}

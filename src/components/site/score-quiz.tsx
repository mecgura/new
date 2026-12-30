"use client";

import * as React from "react";
import { Check, MessageCircle } from "lucide-react";
import { apiFetch } from "@/lib/client-api";
import { getAttribution } from "@/components/marketing/site-tracker";
import { trackLead } from "@/lib/site-events";
import { QUIZ, scoreQuiz } from "@/lib/games";

const field = "mt-1.5 w-full rounded-lg border border-[var(--wa-line)] bg-white px-3 py-2.5 text-[16px] outline-none focus:border-[#173a2d] focus:ring-2 focus:ring-[#173a2d]/20";

/** The whole result is shown right away. Leaving a number is optional: it only asks MECGURA to help fix the gaps. */
export function ScoreQuiz({ whatsapp }: { whatsapp: string }) {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState<number[]>([]);
  const finished = step >= QUIZ.length;
  const result = React.useMemo(() => (finished ? scoreQuiz(answers) : null), [finished, answers]);

  function pick(i: number) {
    setAnswers((a) => [...a.slice(0, step), i]);
    setStep((s) => s + 1);
  }

  if (!result) {
    const q = QUIZ[step];
    return (
      <div className="wa-card p-6 sm:p-8">
        <div className="flex items-center justify-between text-small"><span className="wa-muted">Question {step + 1} of {QUIZ.length}</span><span className="font-semibold">{q.area}</span></div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--wa-line)]" role="progressbar" aria-valuemin={0} aria-valuemax={QUIZ.length} aria-valuenow={step}><div className="h-full rounded-full bg-[#173a2d] transition-all" style={{ width: `${(step / QUIZ.length) * 100}%` }} /></div>
        <h2 className="mt-6 text-xl font-bold leading-snug">{q.q}</h2>
        <div className="mt-5 grid gap-3">
          {q.answers.map((a, i) => (
            <button key={a} type="button" onClick={() => pick(i)} data-track="quiz_answer" className="rounded-lg border border-[var(--wa-line)] bg-white px-4 py-3 text-left font-medium transition hover:border-[#173a2d] hover:bg-[#f6f3ec]">{a}</button>
          ))}
        </div>
        {step > 0 ? <button type="button" onClick={() => setStep((s) => s - 1)} className="wa-muted mt-5 text-small underline">← Previous question</button> : null}
      </div>
    );
  }

  const tone = result.band === "strong" ? "#2f8f5b" : result.band === "growing" ? "#b4440f" : "#9a2d1f";
  return (
    <div className="space-y-6">
      <div className="wa-card p-6 text-center sm:p-8" role="status">
        <p className="wa-muted text-small">Your business score</p>
        <p className="font-display text-6xl font-bold" style={{ color: tone }}>{result.score}<span className="wa-muted text-2xl font-semibold">/100</span></p>
        <h2 className="mt-1 text-xl font-bold">{result.title}</h2>
        <p className="wa-muted mx-auto mt-2 max-w-xl">{result.summary}</p>
      </div>
      {result.weakest.length ? (
        <div className="wa-card p-6 sm:p-8">
          <h3 className="text-lg font-bold">Fix these first</h3>
          <ol className="mt-4 space-y-4">
            {result.weakest.map((w, i) => (
              <li key={w.id} className="flex gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#173a2d] text-small font-bold text-white">{i + 1}</span><div><p className="font-semibold">{w.area}</p><p className="wa-muted text-small">{w.fix}</p></div></li>
            ))}
          </ol>
        </div>
      ) : null}
      <HelpForm score={result.score} weak={result.weakest.map((w) => w.area)} whatsapp={whatsapp} onRestart={() => { setStep(0); setAnswers([]); }} />
    </div>
  );
}

function HelpForm({ score, weak, whatsapp, onRestart }: { score: number; weak: string[]; whatsapp: string; onRestart: () => void }) {
  const [f, setF] = React.useState({ name: "", phone: "", business: "", consent: false, company: "" });
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const summary = `Score ${score}/100.${weak.length ? ` Weak: ${weak.join(", ")}.` : ""}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    const a = getAttribution();
    const r = await apiFetch("/api/site-lead", { method: "POST", body: { kind: "score_quiz", name: f.name, phone: f.phone, business: f.business, consent: f.consent, company: f.company, result: summary, page: "/play/business-score", medium: a?.medium ?? "", campaign: a?.campaign ?? "", ref: a?.ref ?? "" } });
    setBusy(false);
    if (!r.ok) return setErrors({ ...Object.fromEntries(Object.entries(r.details ?? {}).map(([k, v]) => [k, v[0]])), form: r.error });
    trackLead("score_quiz");
    setDone(true);
  }

  const err = (k: string) => (errors[k] ? <p role="alert" className="mt-1 text-caption text-red-700">{errors[k]}</p> : null);
  if (done)
    return (
      <div className="wa-card p-8 text-center" role="status">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#e7f5ef] text-[#173a2d]"><Check className="size-6" aria-hidden="true" /></span>
        <h3 className="mt-4 text-xl font-bold">Thank you! We will contact you.</h3>
        <p className="wa-muted mt-2">Want a faster answer? Message us on WhatsApp now.</p>
        <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi MECGURA, I'm ${f.name}${f.business ? ` from ${f.business}` : ""}. My business score was ${score}/100. Can you help me fix the gaps?`)}`} data-track="quiz_whatsapp" className="wa-btn mt-5"><MessageCircle className="size-5" aria-hidden="true" /> Chat on WhatsApp</a>
      </div>
    );
  return (
    <form onSubmit={submit} className="wa-card space-y-4 p-6 sm:p-8" noValidate>
      <h3 className="text-lg font-bold">Want help fixing these? Get a free 15-minute plan</h3>
      <p className="wa-muted text-small">Optional. Leave your number and we will call you with a short plan for your business. Your score stays on this page either way.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="qz-name" className="text-small font-semibold">Your name</label><input id="qz-name" autoComplete="name" value={f.name} onChange={set("name")} className={field} />{err("name")}</div>
        <div><label htmlFor="qz-phone" className="text-small font-semibold">Your mobile number</label><input id="qz-phone" inputMode="tel" autoComplete="tel" value={f.phone} onChange={set("phone")} placeholder="98765 43210" className={field} />{err("phone")}</div>
      </div>
      <div><label htmlFor="qz-biz" className="text-small font-semibold">Business <span className="wa-muted font-normal">(optional)</span></label><input id="qz-biz" autoComplete="organization" value={f.business} onChange={set("business")} className={field} /></div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Company<input tabIndex={-1} autoComplete="off" value={f.company} onChange={set("company")} /></label></div>
      <label className="flex items-start gap-2.5 text-small">
        <input type="checkbox" checked={f.consent} onChange={set("consent")} className="mt-1 size-4 accent-[#173a2d]" />
        <span>I agree that MECGURA may contact me on WhatsApp, call or email about this. <a href="/privacy" className="underline">Privacy policy</a></span>
      </label>
      {err("consent")}
      {errors.form && !Object.keys(errors).some((k) => k !== "form") ? <p role="alert" className="text-small text-red-700">{errors.form}</p> : null}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={busy} data-track="quiz_submit" className="wa-btn hero-cta !min-h-12 disabled:opacity-60">{busy ? "Sending…" : "Get my free plan"}</button>
        <button type="button" onClick={onRestart} className="wa-muted text-small underline">Take the quiz again</button>
      </div>
    </form>
  );
}

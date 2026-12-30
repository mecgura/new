import { LeadForm } from "@/components/site/lead-form";
import { SiteAnalytics } from "@/components/site/analytics";
import { DemoQr } from "@/components/home/demo-qr";
import type { Metadata } from "next";
import type * as React from "react";
import Link from "next/link";
import { SiteTracker } from "@/components/marketing/site-tracker";
import { IndustryHero } from "@/components/home/industry-hero";
import { getHero } from "@/services/site/hero";
import { BadgeCheck, Bot, Camera, Check, CheckCheck, Globe, Mail, Megaphone, MessageCircle, MessagesSquare, Phone, Plug, Smartphone, Sparkles, Workflow } from "lucide-react";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { siteConfig } from "@/config/site";
import { formatINR, formatNumber } from "@/lib/catalog";
import { FEATURES, isUnlimited, parseFeatures } from "@/lib/plans";
import { Logo } from "@/components/layout/logo";
import { getHomeContent } from "@/services/site/home-content";
import { festivalPromo, festivePrice, getFestivals, istToday, previewPromo } from "@/services/site/festivals";
import { getSessionUser } from "@/lib/session";
import { FestivalSiteBanner } from "@/components/festival/festival-banner";
import { FestivalPromoBar, FestivalPromoPopup, FestivePriceTag, type PublicPromo } from "@/components/festival/festival-promo";
import { FestivalCalendar } from "@/components/festival/festival-calendar";
import { FloatingChat } from "@/components/home/floating-chat";
import { ScrollReveal } from "@/components/home/scroll-reveal";
import { SiteLook } from "@/components/site/site-look";
import { HeaderMenu } from "@/components/site/header-menu";
import { getBillingSettings } from "@/services/billing/settings";
import { listPublished } from "@/services/site/blog";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: "MECGURA: WhatsApp inbox, campaigns and AI for your business" },
  description: siteConfig.description,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: siteConfig.url, siteName: "MECGURA", title: "MECGURA: WhatsApp inbox, campaigns and AI for your business", description: siteConfig.description },
};

const SERVICE_ICONS = [MessageCircle, Megaphone, Workflow, Bot, Sparkles, Smartphone, Mail, Globe];

const CHANNELS = [
  { icon: MessageCircle, name: "WhatsApp", soon: false },
  { icon: Mail, name: "Email", soon: false },
  { icon: Globe, name: "Website chat", soon: false },
  { icon: MessagesSquare, name: "Messenger", soon: false },
  { icon: Camera, name: "Instagram", soon: false },
  { icon: Smartphone, name: "SMS", soon: true },
  { icon: Smartphone, name: "RCS", soon: true },
  { icon: Phone, name: "AI calling", soon: true },
];

const STEPS = [
  { n: "1", title: "We set you up", text: "MECGURA creates your workspace, connects your WhatsApp number and gets templates approved." },
  { n: "2", title: "Bring your contacts", text: "Import your list with consent. Opt-outs are respected automatically." },
  { n: "3", title: "Chat and campaign", text: "Your team replies from one inbox while campaigns and automations run in the background." },
];

const WHY = [
  { icon: BadgeCheck, title: "We do the setup", text: "Connecting your number, templates and automation: our team handles all of it. You focus on your business." },
  { icon: Check, title: "Clear pricing", text: "Our plan fee is quoted upfront in rupees. Meta's WhatsApp charges follow Meta's rate card and are billed separately." },
  { icon: Phone, title: "Support in Punjabi, Hindi and English", text: "Talk to us in your own language, on WhatsApp, a call or a message." },
  { icon: Megaphone, title: "Ads and WhatsApp in one place", text: "Run Click-to-WhatsApp ads and every lead gets an instant reply from automation." },
];

const FAQ = [
  { q: "Who does the setup? I don't know the technical side.", a: "We do. Your workspace, WhatsApp number, templates and consent process are all handled by the MECGURA team. You only share your business details." },
  { q: "How long does setup take?", a: "Connecting the number and getting templates approved depends on Meta. It usually takes a few hours to a few days, and we keep you updated at every step." },
  { q: "Who pays Meta's WhatsApp charges, and how much are they?", a: "Meta bills its message charges at its own rate card (depending on message category and country). MECGURA's plan covers the platform and our service separately. Plan and charges are explained upfront, with no hidden fees." },
  { q: "Do you run ads too?", a: "Yes. We create and run Click-to-WhatsApp ads, and the leads land straight in WhatsApp where automation replies to them. The ad spend is paid from your own Meta ad account." },
  { q: "Will my customers get spam?", a: "No. Messages only go to customers who have given permission, and anyone who replies STOP is opted out automatically." },
  { q: "Do I need a new phone number?", a: "Usually you need a number that isn't running on the regular WhatsApp app. If you already use the WhatsApp Business app, we check what Meta allows for your number." },
  { q: "Can I sign up myself?", a: "MECGURA creates accounts so your number, templates and consent are set up correctly. Message us on WhatsApp and we'll set you up." },
  { q: "Is the demo free?", a: "Yes. Tap Book a free demo above and fill the form, or message us on WhatsApp." },
  { q: "Where is my data stored?", a: "In your private workspace. What is stored and how to delete it is explained in our Privacy Policy." },
];

async function loadTaxPercent() {
  try {
    return (await getBillingSettings()).taxPercent;
  } catch {
    return 0;
  }
}

async function loadPlans() {
  try {
    return await db.plan.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });
  } catch {
    return [];
  }
}

const whatsappDigits = siteConfig.contact.whatsapp;
const endsFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
/** 917837722567 → +91 78377 22567 (Indian mobile grouping; other lengths are shown as typed). */
const phoneLabel = /^91\d{10}$/.test(whatsappDigits) ? `+91 ${whatsappDigits.slice(2, 7)} ${whatsappDigits.slice(7)}` : `+${whatsappDigits}`;
const wa = (text: string) => `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(text)}`;

export default async function Landing({ searchParams }: { searchParams: Promise<{ festivalPreview?: string; phase?: string }> }) {
  const [plans, session, content, festivals, sp, hero, taxPercent] = await Promise.all([loadPlans(), auth().catch(() => null), getHomeContent(), getFestivals(), searchParams, getHero().catch(() => null), loadTaxPercent()]);
  const latestPosts = (await listPublished(3)).map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt }));
  const heroSlides = (hero ?? []).filter((x) => x.enabled).map(({ id, category, business, headline, description, photoUrl, outcome, chat }) => ({ id, category, business, headline, description, photoUrl, outcome, chat }));
  const today = istToday();
  // ?festivalPreview=<id>&phase=pre|live lets the Super Admin see any festival's offer early; everyone else gets today's.
  const wantsPreview = typeof sp.festivalPreview === "string" && /^[a-z0-9-]{1,40}$/.test(sp.festivalPreview);
  const viewer = wantsPreview ? await getSessionUser().catch(() => null) : null;
  const previewing = Boolean(wantsPreview && viewer?.platformRole === "SUPER_ADMIN");
  const promo = previewing ? previewPromo(festivals, sp.festivalPreview!, sp.phase === "live" ? "live" : "pre", today) : festivalPromo(festivals, today);
  const festival = promo?.festival ?? null;
  const dateLabel = (iso: string) => endsFmt.format(new Date(`${iso}T00:00:00Z`));
  const publicPromo: PublicPromo | null = promo
    ? { id: promo.festival.id, name: promo.festival.name, emoji: promo.festival.emoji, phase: promo.phase, offer: promo.offer, offerCode: promo.festival.offerCode, discountPercent: promo.festival.discountPercent, startsOn: promo.startsOn, endsOn: promo.endsOn, startLabel: dateLabel(promo.startsOn), endLabel: dateLabel(promo.endsOn) }
    : null;
  const planDiscount = promo && promo.festival.applyToPlans && promo.festival.discountPercent > 0 ? promo.festival.discountPercent : 0;
  const calendar = festivals.enabled ? festivals.festivals.filter((x) => x.showOnSite).map((x) => ({ id: x.id, name: x.name, emoji: x.emoji, start: x.start, days: x.days })) : [];
  const signedIn = Boolean(session?.user);
  const appHref = signedIn ? "/dashboard" : "/login";
  return (
    <div className="wa-root min-h-dvh overflow-x-clip" data-festival-theme={promo && promo.theme !== "none" ? promo.theme : undefined}>
      <script
        type="application/ld+json"
        // Built from our own config; "<" escaped so nothing can close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            { "@context": "https://schema.org", "@type": "Organization", name: "MECGURA", url: siteConfig.url, email: siteConfig.contact.email, telephone: `+${whatsappDigits}`, logo: `${siteConfig.url}/icon.png` },
            { "@context": "https://schema.org", "@type": "WebSite", name: "MECGURA", url: siteConfig.url },
          ]).replace(/</g, "\\u003c"),
        }}
      />
      <SiteLook />
      <ScrollReveal />
      <SiteTracker />
      <SiteAnalytics />
      {previewing ? (
        <div className="fixed bottom-4 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-black/85 px-4 py-2 text-center text-xs font-semibold text-white shadow-lg">
          {promo ? `Preview: ${promo.festival.name} (${promo.phase === "pre" ? "days before" : "festival day"}). Only you can see this.` : "Preview: festival not found. Save it first."}{" "}
          <Link href="/admin/festivals" className="underline">Back to Festivals</Link>
        </div>
      ) : null}
      <header className="wa-topbar sticky top-0 z-30">
        {publicPromo ? <FestivalPromoBar promo={publicPromo} whatsapp={whatsappDigits} /> : null}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Logo tone="light" />
          <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
            <a href="#services" className="wa-muted hidden px-3 py-2 text-small font-semibold hover:text-[var(--wa-ink)] md:inline">Services</a>
            <a href="#channels" className="wa-muted hidden px-3 py-2 text-small font-semibold hover:text-[var(--wa-ink)] md:inline">Channels</a>
            {plans.length ? <a href="#pricing" className="wa-muted hidden px-3 py-2 text-small font-semibold hover:text-[var(--wa-ink)] md:inline">Pricing</a> : null}
            <Link href="/blog" className="wa-muted hidden px-3 py-2 text-small font-semibold hover:text-[var(--wa-ink)] md:inline">Blog</Link>
            <Link href="/tools" className="wa-muted hidden px-3 py-2 text-small font-semibold hover:text-[var(--wa-ink)] md:inline">Free tools</Link>
            <a href="#contact" className="wa-muted hidden px-3 py-2 text-small font-semibold hover:text-[var(--wa-ink)] md:inline">Contact</a>
            <Link href={appHref} className="wa-btn !min-h-10 !px-5 text-small">{signedIn ? "Open workspace" : "Sign in"}</Link>
            <HeaderMenu
              links={[{ href: "#services", label: "Services" }, { href: "#channels", label: "Channels" }, ...(plans.length ? [{ href: "#pricing", label: "Pricing" }] : []), { href: "/blog", label: "Blog" }, { href: "/tools", label: "Free tools" }, { href: "#contact", label: "Contact" }]}
              cta={{ href: "/demo", label: "Book a free demo" }}
            />
          </nav>
        </div>
      </header>

      <main id="main-content">
        {festival ? (
          <FestivalSiteBanner
            preview={previewing}
            whatsapp={whatsappDigits}
            festival={{ ...festival, offer: promo?.offer ?? festival.offer, phase: promo?.phase, startLabel: publicPromo?.startLabel, photoUrl: festival.hasPhoto ? `/api/festival-photo/${festival.id}` : null, endsLabel: publicPromo?.endLabel ?? "" }}
          />
        ) : null}
        <IndustryHero slides={heroSlides} whatsapp={whatsappDigits} signedIn={signedIn} appHref={appHref} />

        <DemoQr whatsapp={whatsappDigits} />

        <section aria-labelledby="why-title" className="mx-auto max-w-6xl px-4 pt-12">
          <h2 id="why-title" data-reveal className="text-center font-display text-2xl font-bold sm:text-3xl">Why choose MECGURA?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => (
              <div key={w.title} data-reveal style={{ "--d": `${i * 0.06}s` } as React.CSSProperties} className="wa-card p-5">
                <span className="wa-icon"><w.icon className="size-5" aria-hidden="true" /></span>
                <h3 className="mt-3 font-bold">{w.title}</h3>
                <p className="wa-muted mt-1 text-small">{w.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="play-title" className="mx-auto max-w-6xl px-4 pt-12">
          <div data-reveal className="wa-card grid gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 id="play-title" className="font-display text-2xl font-bold">Try it: two minutes, free</h2>
              <p className="wa-muted mt-2 max-w-2xl">Find out how strong your business is online, or spin the wheel and win a free service from our team.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/play/business-score" className="wa-btn hero-cta">Take the business score quiz</Link>
              <Link href="/play/spin-the-wheel" className="wa-btn wa-btn-ghost">Spin the wheel</Link>
            </div>
          </div>
        </section>

        {content.services.length ? (
          <section id="services" aria-labelledby="services-title" className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="services-title" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">What we do for you</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {content.services.map((sv, i) => {
                const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
                return (
                  <div key={sv.id} data-reveal style={{ "--d": `${(i % 3) * 0.08}s` } as React.CSSProperties} className="wa-card p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="wa-icon"><Icon className="size-5" aria-hidden="true" /></span>
                      {sv.state === "soon" ? <span className="wa-pill wa-pill-soon">Coming soon</span> : null}
                    </div>
                    <h3 className="mt-4 text-lg font-bold">{sv.title}</h3>
                    <p className="wa-muted mt-1.5">{sv.text}</p>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        <section id="channels" aria-labelledby="channels-title" className="wa-band">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="channels-title" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">One inbox, every channel</h2>
            <p data-reveal className="mx-auto mt-3 max-w-xl text-center text-white/80">Customers write where they like. Your team answers from the same screen.</p>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {CHANNELS.map((c, i) => (
                <li key={c.name} data-reveal style={{ "--d": `${(i % 4) * 0.07}s` } as React.CSSProperties} className="rounded-2xl bg-white/10 p-5 text-center ring-1 ring-white/15">
                  <c.icon className="mx-auto size-7" aria-hidden="true" />
                  <p className="mt-3 font-bold">{c.name}</p>
                  <span className={`mt-2 inline-block rounded-full px-3 py-0.5 text-caption font-semibold ${c.soon ? "bg-[#fff4d6] text-[#7a5a00]" : "bg-[#25d366] text-[#06281a]"}`}>{c.soon ? "Coming soon" : "Live"}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {content.integrations.length ? (
          <section aria-labelledby="integrations-title" className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="integrations-title" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">Works with the tools you use</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.integrations.map((it, i) => (
                <li key={it.id} data-reveal style={{ "--d": `${(i % 3) * 0.07}s` } as React.CSSProperties} className="wa-card flex items-center gap-4 p-4">
                  <span className="wa-icon shrink-0"><Plug className="size-5" aria-hidden="true" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{it.name}</p>
                    {it.note ? <p className="wa-muted truncate text-small">{it.note}</p> : null}
                  </div>
                  <span className={`wa-pill shrink-0 ${it.state === "soon" ? "wa-pill-soon" : ""}`}>{it.state === "soon" ? "Soon" : "Live"}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="how" className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="how" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">How it works</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map((st, i) => (
              <li key={st.n} data-reveal style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="wa-card p-6">
                <span className="grid size-10 place-items-center rounded-full bg-[#128c7e] text-lg font-bold text-white">{st.n}</span>
                <h3 className="mt-4 text-lg font-bold">{st.title}</h3>
                <p className="wa-muted mt-1.5">{st.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {calendar.length ? (
          <section id="festivals" aria-labelledby="festivals-title" className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="festivals-title" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">Festival calendar</h2>
            <p data-reveal className="wa-muted mx-auto mt-3 max-w-xl text-center">Plan your festival campaigns early. We help you send greetings and offers to your customers on WhatsApp.</p>
            <div data-reveal className="mt-10">
              <FestivalCalendar festivals={calendar} today={today} />
            </div>
          </section>
        ) : null}

        {content.team.length ? (
          <section aria-labelledby="team-title" className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="team-title" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">Our team</h2>
            <ul className="mt-10 flex flex-wrap justify-center gap-5">
              {content.team.map((m, i) => (
                <li key={m.id} data-reveal style={{ "--d": `${(i % 4) * 0.07}s` } as React.CSSProperties} className="wa-card w-[calc(50%-0.625rem)] p-5 text-center sm:w-52">
                  {m.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.photo} alt={m.name} width={96} height={96} loading="lazy" className="mx-auto size-24 rounded-full object-cover" />
                  ) : (
                    <span className="mx-auto grid size-24 place-items-center rounded-full bg-[#e7f7ee] text-2xl font-bold text-[#075e54]" aria-hidden="true">
                      {m.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                    </span>
                  )}
                  <p className="mt-3 font-bold">{m.name}</p>
                  {m.role ? <p className="text-small font-semibold text-[#128c7e]">{m.role}</p> : null}
                  {m.bio ? <p className="wa-muted mt-1 text-small">{m.bio}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {plans.length ? (
          <section id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-6xl px-4 py-14">
            <h2 id="pricing-title" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">Saaf plans, koi chhupi fees nahi</h2>
            <p data-reveal className="wa-muted mx-auto mt-3 max-w-xl text-center">Platform plans in rupees{taxPercent ? `, + ${taxPercent}% GST` : ""}. Meta&apos;s WhatsApp charges are billed by Meta separately.{plans.some((p) => p.priceYearly > 0) ? " Pay yearly and get 2 months free." : ""}</p>
            <p data-reveal className="wa-muted mx-auto mt-2 max-w-xl text-center text-small">Rupaye ch saaf fees, mahine da plan. Meta di WhatsApp charges Meta de rate naal alag aundiyan ne. Samajh na aave tan WhatsApp te puchho, asi dasde ha.</p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {plans.map((p, i) => (
                <div key={p.id} data-reveal style={{ "--d": `${i * 0.07}s` } as React.CSSProperties} className={`wa-card flex flex-col p-6 ${plans.length >= 3 && i === 1 ? "!border-[#128c7e] ring-2 ring-[#128c7e]/30" : ""}`}>
                  {plans.length >= 3 && i === 1 ? <span className="wa-pill mb-3 self-start">Recommended</span> : null}
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  {p.selfServe && planDiscount && p.priceMonthly > 0 && festival ? (
                    <div className="mt-2">
                      <FestivePriceTag percent={planDiscount} name={festival.name} />
                      <p className="mt-2 font-display text-4xl font-bold">
                        {formatINR(festivePrice(p.priceMonthly, planDiscount))}
                        <span className="wa-muted text-small font-medium"> / month</span>
                      </p>
                      <p className="wa-muted text-small"><s>{formatINR(p.priceMonthly)}</s> · festive price till {publicPromo?.endLabel}</p>
                    </div>
                  ) : (
                    <p className="mt-2 font-display text-4xl font-bold">
                      {p.selfServe ? formatINR(p.priceMonthly) : "Custom"}
                      {p.selfServe ? <span className="wa-muted text-small font-medium"> / month</span> : null}
                    </p>
                  )}
                  {p.selfServe && p.priceYearly > 0 ? <p className="mt-1 text-small font-semibold text-[#128c7e]">or {formatINR(p.priceYearly)} / year{p.priceMonthly > 0 && p.priceYearly < p.priceMonthly * 12 ? ` (save ${formatINR(p.priceMonthly * 12 - p.priceYearly)})` : ""}</p> : null}
                  {p.selfServe && p.trialDays > 0 ? <p className="mt-1 text-small font-semibold">{p.trialDays}-day free trial</p> : null}
                  {!p.selfServe && p.priceMonthly > 0 ? <p className="wa-muted mt-1 text-small">From {formatINR(p.priceMonthly)} / month</p> : null}
                  <p className="wa-muted mt-1 text-small">{p.description}</p>
                  <a href={wa(`Hi MECGURA, I am interested in the ${p.name} plan${planDiscount && festival ? ` with the ${festival.name} offer${festival.offerCode ? ` (${festival.offerCode})` : ""}` : ""}.`)} data-track="plan_whatsapp" className="wa-btn wa-btn-ghost mt-5 !min-h-11 w-full text-small">
                    {p.selfServe ? "Get started" : "Talk to us"}
                  </a>
                  <ul className="mt-5 space-y-2 text-small">
                    {[
                      `${isUnlimited(p.maxUsers) ? "Unlimited" : p.maxUsers} team members`,
                      `${isUnlimited(p.maxWhatsAppNumbers) ? "Unlimited" : p.maxWhatsAppNumbers} WhatsApp number${p.maxWhatsAppNumbers === 1 ? "" : "s"}`,
                      `${isUnlimited(p.maxMonthlyMessages) ? "Unlimited" : formatNumber(p.maxMonthlyMessages)} messages / month`,
                      ...parseFeatures(p.features).map((k) => FEATURES[k]),
                    ].map((line) => (
                      <li key={line} className="flex gap-2">
                        <Check className="mt-0.5 size-4 shrink-0 text-[#128c7e]" aria-hidden="true" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-4xl px-4 py-14">
          <div data-reveal className="wa-card p-8 text-center sm:p-12">
            <h2 id="contact-title" className="font-display text-3xl font-bold sm:text-4xl">Let&apos;s talk</h2>
            <p className="wa-muted mx-auto mt-3 max-w-lg">Questions, a demo or setup help. We reply on WhatsApp and email.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a href={wa("Hi MECGURA, I would like to know more about the platform.")} data-track="contact_whatsapp" className="wa-btn w-full"><MessageCircle className="size-5" aria-hidden="true" /> WhatsApp</a>
              <a href={`tel:+${whatsappDigits}`} data-track="contact_call" className="wa-btn wa-btn-ghost w-full"><Phone className="size-5" aria-hidden="true" /> {phoneLabel}</a>
              <a href={`mailto:${siteConfig.contact.email}`} className="wa-btn wa-btn-ghost w-full !px-3 text-small"><Mail className="size-5 shrink-0" aria-hidden="true" /> {siteConfig.contact.email}</a>
            </div>
          </div>
        </section>

        <section aria-labelledby="demo-form-title" className="mx-auto max-w-5xl px-4 pb-6">
          <div className="grid items-start gap-8 md:grid-cols-2">
            <div data-reveal>
              <h2 id="demo-form-title" className="font-display text-3xl font-bold sm:text-4xl">Book a free demo</h2>
              <p className="wa-muted mt-3">Tell us a little about your business. We&apos;ll show you how WhatsApp automation would work for you in about 15 minutes.</p>
              <p className="wa-muted mt-4 text-small">Made for <Link href="/whatsapp-automation/salon" className="underline">salons</Link>, <Link href="/whatsapp-automation/restaurant" className="underline">restaurants</Link>, <Link href="/whatsapp-automation/resort" className="underline">hotels</Link>, <Link href="/whatsapp-automation/coaching" className="underline">coaching</Link>, <Link href="/whatsapp-automation/clinic" className="underline">clinics</Link>, <Link href="/whatsapp-automation/real-estate" className="underline">real estate</Link>, <Link href="/whatsapp-automation/retail" className="underline">shops</Link> and <Link href="/whatsapp-automation/gym" className="underline">gyms</Link>. <Link href="/hi" className="underline">Hinglish mein dekhein</Link>.</p>
            </div>
            <LeadForm page="/" whatsapp={whatsappDigits} />
          </div>
        </section>

        {latestPosts.length ? (
          <section aria-labelledby="blog-title" className="mx-auto max-w-6xl px-4 py-14">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="blog-title" data-reveal className="font-display text-3xl font-bold sm:text-4xl">From the blog</h2>
              <Link href="/blog" className="text-small font-semibold text-[#128c7e] hover:underline">All articles →</Link>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {latestPosts.map((p) => (
                <li key={p.slug} data-reveal className="wa-card flex flex-col p-6">
                  <h3 className="text-lg font-bold leading-snug"><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></h3>
                  <p className="wa-muted mt-2 flex-1 text-small">{p.excerpt}</p>
                  <Link href={`/blog/${p.slug}`} className="mt-4 text-small font-semibold text-[#128c7e] hover:underline">Read →</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section aria-labelledby="faq" className="mx-auto max-w-3xl px-4 py-14">
          <h2 id="faq" data-reveal className="text-center font-display text-3xl font-bold sm:text-4xl">Aam sawal</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} data-reveal className="wa-card px-6 py-4">
                <summary className="cursor-pointer list-none font-bold marker:hidden">{f.q}</summary>
                <p className="wa-muted mt-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--wa-line)] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-small">
          <p className="wa-muted">
            © {new Date().getFullYear()} MECGURA · <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">{siteConfig.contact.email}</a> · <a href={`tel:+${whatsappDigits}`} className="hover:underline">{phoneLabel}</a>
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-5 font-semibold">
            <Link href="/blog" className="hover:underline">Blog</Link>
            <Link href="/privacy" className="hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:underline">Terms</Link>
            <Link href="/data-deletion" className="hover:underline">Data deletion</Link>
            <Link href="/login" className="hover:underline">Sign in</Link>
          </nav>
        </div>
      </footer>
      {publicPromo ? <FestivalPromoPopup promo={publicPromo} whatsapp={whatsappDigits} preview={previewing} /> : null}
      <FloatingChat digits={whatsappDigits} />
    </div>
  );
}

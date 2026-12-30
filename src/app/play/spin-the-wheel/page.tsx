import type { Metadata } from "next";
import { Crumbs, JsonLd, SeoFrame } from "@/components/site/seo-blocks";
import { SpinWheel } from "@/components/site/spin-wheel";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Spin the wheel: win a free marketing service | MECGURA",
  description: "Spin the wheel and win a free WhatsApp setup check, Google profile check, festival post design or marketing call from MECGURA. One spin per mobile number.",
  alternates: { canonical: "/play/spin-the-wheel" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: `${siteConfig.url}/play/spin-the-wheel`, title: "Spin the wheel and win a free marketing service | MECGURA", siteName: "MECGURA" },
};

export default function Page() {
  return (
    <SeoFrame crumbs={[{ name: "Free tools", path: "/tools" }, { name: "Spin the wheel", path: "/play/spin-the-wheel" }]}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Spin the wheel", url: `${siteConfig.url}/play/spin-the-wheel` }} />
      <Crumbs items={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Spin the wheel" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">Spin the wheel, win a free service</h1>
      <p className="wa-muted mt-3 mb-8 max-w-2xl">Enter your name and mobile number, spin, and win one free piece of work from the MECGURA team. There is nothing to pay. You claim it by messaging us on WhatsApp.</p>
      <SpinWheel whatsapp={siteConfig.contact.whatsapp} />
      <section className="mt-12 max-w-2xl" aria-labelledby="sw-rules">
        <h2 id="sw-rules" className="text-lg font-bold">Rules</h2>
        <ul className="wa-muted mt-3 list-disc space-y-1.5 pl-5 text-small">
          <li>One spin for each mobile number. If you play again with the same number, you see the same prize.</li>
          <li>All prizes are free services from MECGURA. There is no cash value and nothing to buy.</li>
          <li>The prize is picked by our server. Every slice has the same chance.</li>
          <li>We contact you only about your prize and our services, and you can ask us to stop at any time.</li>
        </ul>
      </section>
    </SeoFrame>
  );
}

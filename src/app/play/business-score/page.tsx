import type { Metadata } from "next";
import { Crumbs, JsonLd, SeoFrame } from "@/components/site/seo-blocks";
import { ScoreQuiz } from "@/components/site/score-quiz";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Free business score quiz: how strong is your digital presence? | MECGURA",
  description: "Answer 8 quick questions about WhatsApp, Google, your website, ads and follow-ups. Get your business score out of 100 and the three things to fix first. Free.",
  alternates: { canonical: "/play/business-score" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: `${siteConfig.url}/play/business-score`, title: "How strong is your business online? Free score quiz | MECGURA", siteName: "MECGURA" },
};

export default function Page() {
  return (
    <SeoFrame crumbs={[{ name: "Free tools", path: "/tools" }, { name: "Business score quiz", path: "/play/business-score" }]} narrow>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", name: "Business score quiz", url: `${siteConfig.url}/play/business-score` }} />
      <Crumbs items={[{ name: "Home", href: "/" }, { name: "Free tools", href: "/tools" }, { name: "Business score quiz" }]} />
      <h1 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">How strong is your business online?</h1>
      <p className="wa-muted mt-3 mb-8">8 quick questions, about 2 minutes. You get a score out of 100 and the three things to fix first. No sign-up. You see your result straight away.</p>
      <ScoreQuiz whatsapp={siteConfig.contact.whatsapp} />
    </SeoFrame>
  );
}

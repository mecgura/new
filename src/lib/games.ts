// Pure data for the two website games (spin the wheel, business score quiz). No database here, so the browser and
// the server can both import it.

/**
 * Wheel prizes. Every one is a small piece of work MECGURA does for free and then follows up on WhatsApp, so the
 * winner always gets something real. Each slice has the same chance. Change the wording here to change the wheel.
 */
export const WHEEL_PRIZES = [
  { id: "wa-check", label: "Free WhatsApp setup check", detail: "A 15-minute call: we look at how your customers reach you today and tell you what to automate first." },
  { id: "gbp-check", label: "Free Google profile check", detail: "We review your Google Business Profile and send you a short list of fixes that bring more calls." },
  { id: "festival-post", label: "Free festival post design", detail: "One ready-to-post creative for the next festival, with your logo and offer." },
  { id: "seo-audit", label: "Free website speed and SEO check", detail: "A short report on what is slowing your site down and what to fix first for Google." },
  { id: "wa-link-qr", label: "Free WhatsApp link and QR set-up", detail: "We make your click-to-chat link and a print-ready QR code, with a first message that gets replies." },
  { id: "strategy-call", label: "Free 30-minute marketing call", detail: "One-to-one call to plan your next 30 days of leads: ads, WhatsApp and social." },
] as const;
export type WheelPrize = (typeof WHEEL_PRIZES)[number];

/** Business score quiz: 8 questions, 3 answers each worth 0, 1 or 2 points. Score = points out of 16, shown out of 100. */
export type QuizQuestion = { id: string; q: string; area: string; answers: [string, string, string]; fix: string };
export const QUIZ: QuizQuestion[] = [
  { id: "reply", area: "Replies", q: "When a customer messages you, how fast do they get a reply?", answers: ["Hours later, or next day", "Within an hour, when I'm free", "Within a minute, even at night"], fix: "Slow replies lose customers. An automatic first reply on WhatsApp answers in seconds, 24 hours a day." },
  { id: "whatsapp", area: "WhatsApp", q: "How do you use WhatsApp for your business?", answers: ["My personal number", "WhatsApp Business app", "Business API with automation"], fix: "Move to a business number with automatic replies, a catalogue and broadcast lists, so enquiries stop getting lost." },
  { id: "google", area: "Google profile", q: "Is your business on Google Maps, with photos and reviews?", answers: ["Not listed", "Listed, but few photos or reviews", "Complete, with regular reviews"], fix: "Complete your Google Business Profile and ask every happy customer for a review. It is the cheapest source of local calls." },
  { id: "website", area: "Website", q: "Do you have a website that loads fast on a phone?", answers: ["No website", "Yes, but slow or old", "Yes, fast and easy to use"], fix: "A simple, fast website with a WhatsApp button turns visitors into enquiries. Most of your customers search on their phone." },
  { id: "leads", area: "Lead follow-up", q: "What happens to a lead who does not buy the first time?", answers: ["Nothing, I forget", "I follow up by hand sometimes", "They get automatic follow-ups"], fix: "Most sales happen after the 2nd to 5th contact. Automatic follow-ups on WhatsApp bring back people who went quiet." },
  { id: "social", area: "Social media", q: "How often do you post on Instagram or Facebook?", answers: ["Rarely", "A few times a month", "Every week, with a plan"], fix: "A weekly plan with festival posts and offers keeps you in front of customers. Consistency matters more than perfect design." },
  { id: "ads", area: "Ads", q: "Do you run paid ads, and do you know what each lead costs?", answers: ["No ads", "Ads, but I don't track the cost", "Ads, and I track cost per lead"], fix: "Click-to-WhatsApp ads send people straight into a chat. Track the cost per lead so you only spend on what works." },
  { id: "repeat", area: "Repeat customers", q: "Do you keep your customers' numbers and message them again?", answers: ["No", "Sometimes, by hand", "Yes, with offers and reminders"], fix: "Repeat customers cost almost nothing to win. Save numbers (with permission) and send reminders and offers on festivals." },
];
export const QUIZ_MAX = QUIZ.length * 2;

export type QuizResult = { score: number; band: "starting" | "growing" | "strong"; title: string; summary: string; weakest: QuizQuestion[] };

/** answers[i] is 0, 1 or 2 for question i. Anything else counts as 0. */
export function scoreQuiz(answers: number[]): QuizResult {
  const pts: number[] = QUIZ.map((_, i) => (answers[i] === 1 || answers[i] === 2 ? answers[i] : 0));
  const score = Math.round((pts.reduce((a, b) => a + b, 0) / QUIZ_MAX) * 100);
  const band = score >= 70 ? "strong" : score >= 40 ? "growing" : "starting";
  const weakest = QUIZ.map((q, i) => ({ q, p: pts[i] })).filter((x) => x.p < 2).sort((a, b) => a.p - b.p).slice(0, 3).map((x) => x.q);
  const copy = {
    starting: { title: "Just getting started", summary: "You are losing enquiries that you could win back with a few simple fixes. The good news: the first steps are quick and cheap." },
    growing: { title: "Growing, with gaps", summary: "You have the basics. A few gaps are costing you customers every week, and fixing them gives the quickest return." },
    strong: { title: "Strong, ready to scale", summary: "Your basics are solid. Automation and better tracking can now help you grow without more work from you." },
  }[band];
  return { score, band, ...copy, weakest };
}

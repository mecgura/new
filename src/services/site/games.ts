import { randomInt } from "node:crypto";
import { z } from "zod";
import { db } from "@/lib/db";
import { ApiError } from "@/lib/api";
import { cleanPersonName } from "@/lib/names";
import { enforceRateLimit } from "@/lib/rate-limit";
import { normalizePhone } from "@/services/inbox/contacts";
import { recordLead } from "@/services/marketing/leads";
import { WHEEL_PRIZES } from "@/lib/games";

/**
 * The "spin the wheel" game. The visitor leaves a name and mobile number first, and the SERVER picks the prize (so
 * nobody can edit the page to win a different one). One spin per mobile number: coming back shows the same prize.
 * Nothing is sent automatically; the prize is claimed by a WhatsApp chat with MECGURA, and the lead lands in the
 * normal pipeline with the prize in its note.
 */
const t = (max: number) => z.string().trim().max(max).default("");
export const spinSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name").max(80),
    phone: z.string().trim().min(8, "Enter your mobile number").max(20),
    business: t(120),
    city: t(60),
    consent: z.literal(true, { error: "Please tick the box so we can contact you" }),
    /** honeypot: real visitors never see or fill it */
    company: t(200),
    medium: t(60),
    campaign: t(80),
    ref: z.string().trim().max(60).regex(/^[a-z0-9-]*$/i).default(""),
  })
  .strict();
export type SpinInput = z.infer<typeof spinSchema>;

const MARK = "Spin the wheel: won ";

export async function spinWheel(input: SpinInput, ip: string, req?: Request) {
  // A bot that fills the hidden field gets a normal-looking answer and nothing is saved.
  if (input.company) return { ok: true as const, already: false, index: 0, prize: WHEEL_PRIZES[0] };
  enforceRateLimit(`site-game:${ip}`, 6, 10 * 60_000);
  const phone = normalizePhone(input.phone);
  if (!phone) throw new ApiError("VALIDATION_ERROR", "Enter a valid mobile number.", { details: { phone: ["Enter a valid mobile number"] } });

  // Already spun with this number: show the same prize again, never a second one.
  const earlier = await db.marketingLeadActivity.findFirst({ where: { kind: "game_spin", lead: { phone } }, orderBy: { createdAt: "desc" } });
  if (earlier) {
    const index = WHEEL_PRIZES.findIndex((p) => earlier.text === `${MARK}${p.label}`);
    if (index >= 0) return { ok: true as const, already: true, index, prize: WHEEL_PRIZES[index] };
  }

  const index = randomInt(WHEEL_PRIZES.length);
  const prize = WHEEL_PRIZES[index];
  const { lead } = await recordLead(
    {
      name: cleanPersonName(input.name),
      phone: input.phone,
      business: input.business,
      city: input.city,
      source: "website_game",
      note: `Played the spin wheel and won "${prize.label}". (Agreed to be contacted.)`,
      medium: input.medium,
      campaign: input.campaign,
      ref: input.ref,
    },
    null,
    req
  );
  await db.marketingLeadActivity.create({ data: { leadId: lead.id, kind: "game_spin", text: `${MARK}${prize.label}` } });
  return { ok: true as const, already: false, index, prize };
}

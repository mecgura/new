import { handle, ok, readJson, clientIp } from "@/lib/api";
import { spinSchema, spinWheel } from "@/services/site/games";

/** Public: the "spin the wheel" game on mecgura.tech. Rate limited, honeypotted, consent required, one spin per number. */
export const POST = handle(async (req) => {
  const input = await readJson(req, spinSchema);
  return ok(await spinWheel(input, clientIp(req), req));
});

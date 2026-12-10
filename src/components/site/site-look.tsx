import { SiteFx } from "@/components/site/site-fx";
import { DEFAULT_LOOK, getSiteLook } from "@/services/site/look";

/** Reads the saved look and renders the effects layer. Falls back to the defaults if the database can't be read. */
export async function SiteLook() {
  const look = await getSiteLook().catch(() => DEFAULT_LOOK);
  return <SiteFx look={look} />;
}

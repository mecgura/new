"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export type MenuLink = { href: string; label: string };

/** The phone menu in the site header: a button that opens a panel with every link, closing on tap, Escape or scroll-away. */
export function HeaderMenu({ links, cta }: { links: MenuLink[]; cta: MenuLink }) {
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <div className="md:hidden">
      <button type="button" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)} className="grid size-10 place-items-center rounded-lg border border-[color:var(--wa-line)] text-[color:var(--wa-ink)]">
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>
      {open ? (
        <div id="site-menu" className="absolute inset-x-0 top-full border-b border-[color:var(--wa-line)] bg-[color:var(--wa-bg)] px-4 pb-4 pt-2 shadow-lg">
          <ul className="grid gap-1">
            {links.map((l) => (
              <li key={l.href + l.label}>
                <Link href={l.href} onClick={() => setOpen(false)} className="site-menu-link block rounded-lg px-3 py-3 text-base font-semibold hover:bg-black/5">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Link href={cta.href} onClick={() => setOpen(false)} className="wa-btn mt-3 w-full">{cta.label}</Link>
        </div>
      ) : null}
    </div>
  );
}

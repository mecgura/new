"use client";

import * as React from "react";
import type { SiteLook } from "@/services/site/look";

/**
 * The public site's look layer (see Admin → Website → Look and feel): optional background photo or video, a colour-shifting
 * accent, a soft mouse glow that also lights up cards, and a scroll bar. Everything switches off for people who ask their
 * device for reduced motion, the glow only runs with a mouse, and the video never plays without sound being muted.
 */
export function SiteFx({ look }: { look: SiteLook }) {
  const glowRef = React.useRef<HTMLDivElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const root = document.querySelector<HTMLElement>(".wa-root");
    if (!root) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(pointer: fine)").matches;
    if (look.colorShift && !calm) root.classList.add("fx-shift");
    if (calm) videoRef.current?.pause();

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    let tx = x;
    let ty = y;
    const glow = glowRef.current;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".wa-card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (glow) glow.style.opacity = "1";
    };
    const loop = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      if (glow) glow.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onLeave = () => {
      if (glow) glow.style.opacity = "0";
    };
    if (look.mouseEffect && mouse && !calm) {
      root.classList.add("fx-mouse");
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(loop);
    }

    const bar = barRef.current;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
        ticking = false;
      });
    };
    if (look.progressBar) {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      root.classList.remove("fx-shift", "fx-mouse");
    };
  }, [look.colorShift, look.mouseEffect, look.progressBar]);

  return (
    <>
      {look.bgType !== "none" && look.bgUrl ? (
        <div className="fx-bg" aria-hidden="true">
          {look.bgType === "video" ? (
            <video ref={videoRef} src={look.bgUrl} autoPlay muted loop playsInline preload="metadata" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={look.bgUrl} alt="" decoding="async" />
          )}
          <div className="fx-veil" style={{ opacity: look.veil / 100 }} />
        </div>
      ) : null}
      {look.mouseEffect ? <div ref={glowRef} className="fx-glow" aria-hidden="true" /> : null}
      {look.progressBar ? <div ref={barRef} className="fx-progress" aria-hidden="true" /> : null}
    </>
  );
}

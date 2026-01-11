"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export function AnimatedBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) return;

    // Disable “mouse glow” on coarse pointers (touch) to avoid weird behavior.
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: coarse)").matches;
    if (coarse) {
      el.style.setProperty("--cursorOpacity", "0");
      return;
    }

    let raf = 0;
    let tx = window.innerWidth * 0.5;
    let ty = window.innerHeight * 0.22;
    let cx = tx;
    let cy = ty;
    let active = false;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      cx = lerp(cx, tx, 0.14);
      cy = lerp(cy, ty, 0.14);
      el.style.setProperty("--mx", `${cx.toFixed(2)}px`);
      el.style.setProperty("--my", `${cy.toFixed(2)}px`);
      raf = window.requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      active = true;
      tx = e.clientX;
      ty = e.clientY;
      el.style.setProperty("--cursorOpacity", "0.8");
      if (!raf) raf = window.requestAnimationFrame(tick);
    };

    const onLeave = () => {
      active = false;
      el.style.setProperty("--cursorOpacity", "0");
      // Keep the loop; it will settle quickly. (Stopping/starting can feel stuttery.)
    };

    const onResize = () => {
      if (!active) {
        tx = window.innerWidth * 0.5;
        ty = window.innerHeight * 0.22;
      }
    };

    // Default position (center-ish) so it looks good even before first move
    el.style.setProperty("--mx", `${tx}px`);
    el.style.setProperty("--my", `${ty}px`);
    el.style.setProperty("--cursorOpacity", "0");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true } as any);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave as any);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", onResize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {/* Deep base */}
      <div className="absolute inset-0 bg-[#07060D]" />

      {/* Core gradient atmosphere (slow, synced to logo) */}
      <div className="absolute inset-0 future-mesh" />

      {/* Engineering blueprint layer (live building + drafting lines) */}
      <div className="absolute inset-0 future-blueprint">
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bpG" x1="80" y1="70" x2="1120" y2="740" gradientUnits="userSpaceOnUse">
              <stop stopColor="#5B2EFF" stopOpacity="0.85" />
              <stop offset="0.55" stopColor="#7B4EFF" stopOpacity="0.55" />
              <stop offset="1" stopColor="#3A1BB5" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="bpSoft" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" stopOpacity="0.00" />
              <stop offset="0.25" stopColor="#FFFFFF" stopOpacity="0.08" />
              <stop offset="0.75" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.00" />
            </linearGradient>
          </defs>

          {/* Large drafting frame */}
          <rect x="90" y="90" width="1020" height="620" rx="24" fill="none" stroke="url(#bpSoft)" strokeWidth="2" />
          <rect x="120" y="120" width="960" height="560" rx="20" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />

          {/* Building / engineering line-art */}
          <path
            className="bp-dash bp-strong"
            d="M340 520 L600 330 L860 520"
            fill="none"
            stroke="url(#bpG)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="bp-dash bp-strong"
            d="M410 490 V650 H790 V490"
            fill="none"
            stroke="url(#bpG)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="bp-dash"
            d="M520 650 V570 C520 548 538 530 560 530 H640 C662 530 680 548 680 570 V650"
            fill="none"
            stroke="url(#bpG)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Structural grid columns (engineering feel) */}
          <path className="bp-dash bp-thin" d="M455 650 V465" fill="none" stroke="rgba(123,78,255,0.22)" strokeWidth="2" />
          <path className="bp-dash bp-thin" d="M520 650 V410" fill="none" stroke="rgba(91,46,255,0.18)" strokeWidth="2" />
          <path className="bp-dash bp-thin" d="M600 650 V380" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
          <path className="bp-dash bp-thin" d="M680 650 V410" fill="none" stroke="rgba(91,46,255,0.18)" strokeWidth="2" />
          <path className="bp-dash bp-thin" d="M745 650 V465" fill="none" stroke="rgba(123,78,255,0.22)" strokeWidth="2" />

          {/* Dimension lines / technical annotations */}
          <path className="bp-dash bp-dim" d="M320 520 H280" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          <path className="bp-dash bp-dim" d="M920 520 H960" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          <path className="bp-dash bp-dim" d="M280 520 V650" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <path className="bp-dash bp-dim" d="M960 520 V650" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
          <path className="bp-dash bp-dim" d="M280 650 H960" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />

          {/* “Laser” sweep line (subtle) */}
          <path
            className="bp-sweep"
            d="M130 250 H1070"
            fill="none"
            stroke="rgba(123,78,255,0.14)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Cursor-reactive glow (live) */}
      <div className="absolute inset-0 future-cursor" />

      {/* Controlled neon rim (very subtle) */}
      <div className="absolute inset-0 future-rim" />

      {/* Fine grid */}
      <div className="absolute inset-0 future-grid" />

      {/* Scanline shimmer (subtle) */}
      <div className="absolute inset-0 future-scanline" />

      {/* Noise */}
      <div className="noise-overlay" />
    </div>
  );
}


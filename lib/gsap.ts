"use client";

import { useEffect, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Mobile URL-bar show/hide resizes the viewport; don't recalc pins for that.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * Layout effect on the client (so GSAP sets initial states before paint),
 * plain effect on the server (avoids the SSR warning). Every component wraps
 * its tweens in gsap.context()/gsap.matchMedia() and reverts it in the cleanup,
 * which kills its ScrollTriggers and removes pin-spacers.
 */
export const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * How far (in % of its own box) a line travels to hide inside a .line-mask.
 * Display type is set tighter than its glyphs (line-height 0.92), so ascenders
 * and descenders overhang the box: 110% would leave them peeking at the edge.
 */
export const MASK_OFFSET = 130;

export { gsap, ScrollTrigger };

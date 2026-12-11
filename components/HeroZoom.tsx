"use client";

import { useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { HERO_FRAMES, HERO_ZOOM_ORIGIN } from "@/lib/media";
import { gsap, MASK_OFFSET, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const YEAR = new Date().getFullYear();

/**
 * Pinned hero. Load: frames wipe up, the plate settles, title lines rise out of
 * their masks. Scroll: the plate scales 1 → 2.8 into the Corona stage, as if
 * walking into the render, while the copy dissolves and a carbon veil hands
 * over to the next section.
 */
export default function HeroZoom() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const zoomRef = useRef<HTMLDivElement>(null);
  const settleRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  const centre = Math.floor(HERO_FRAMES.length / 2);
  const isTriptych = HERO_FRAMES.length > 1;

  useIsomorphicLayoutEffect(() => {
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .fromTo(
          ".hero-frame",
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.7,
            ease: "expo.inOut",
            stagger: { each: 0.14, from: "center" },
          },
          0,
        )
        .fromTo(settleRef.current, { scale: reduce ? 1 : 1.22 }, { scale: 1, duration: 2.8 }, 0.15)
        .fromTo(".hero-line", { yPercent: MASK_OFFSET }, { yPercent: 0, duration: 1.6, stagger: 0.12 }, 0.85)
        .fromTo(
          ".hero-meta",
          { autoAlpha: 0, y: 16 },
          { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08 },
          1.25,
        );

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "+=170%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
        .to(zoomRef.current, { scale: reduce ? 1.06 : 2.8, ease: "power1.in", duration: 1 }, 0)
        .to(".hero-side", { opacity: 0.25, duration: 0.6 }, 0)
        .to(copyRef.current, { autoAlpha: 0, yPercent: -22, duration: 0.32 }, 0)
        .to(".hero-meta-row", { autoAlpha: 0, duration: 0.18 }, 0)
        .to(veilRef.current, { opacity: 1, duration: 0.3 }, 0.7);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={rootRef} aria-label="Inicio" className="relative bg-carbon">
      <div ref={pinRef} className="relative h-svh w-full overflow-hidden">
        <div
          ref={zoomRef}
          className="absolute inset-0 will-change-transform"
          style={{ transformOrigin: HERO_ZOOM_ORIGIN }}
        >
          <div ref={settleRef} className="absolute inset-0 flex gap-[3px] md:gap-1">
            {HERO_FRAMES.map((frame, index) => {
              const isCentre = index === centre;
              return (
                <div
                  key={frame.src}
                  className={clsx(
                    "hero-frame relative h-full overflow-hidden",
                    !isTriptych && "flex-1",
                    isTriptych && (isCentre ? "flex-[4]" : "hero-side flex-[0.8] md:flex-[3]"),
                  )}
                >
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    preload={isCentre}
                    sizes={isCentre ? "100vw" : "35vw"}
                    quality={isCentre ? 85 : 75}
                    style={{ objectPosition: frame.focus }}
                    className={clsx(
                      "object-cover",
                      isCentre || !isTriptych
                        ? "[filter:saturate(1.08)_contrast(1.08)_brightness(0.82)]"
                        : "[filter:grayscale(1)_contrast(1.2)_brightness(0.5)]",
                    )}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,transparent_35%,rgba(10,10,10,0.65)_100%)]"
                  />
                </div>
              );
            })}
          </div>
          {/* Sky falls to shadow, asphalt falls to carbon. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-carbon/85 via-carbon/15 via-55% to-carbon"
          />
        </div>

        <div
          ref={veilRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 bg-carbon opacity-0"
        />

        <div ref={copyRef} className="absolute inset-x-0 top-[18svh] z-10 px-5 text-center md:top-[13svh]">
          <p className="hero-meta mb-6 text-bone/70 caps md:mb-8">Victor Rumbo — Artista 2D y 3D</p>
          <h1 className="text-[clamp(3.3rem,10.4vw,11.5rem)] text-bone display [text-shadow:0_2px_40px_rgba(10,10,10,0.55)]">
            <span className="line-mask">
              <span className="hero-line block">Del plano</span>
            </span>
            <span className="line-mask">
              <span className="hero-line block">
                al <em className="font-light italic">recorrido.</em>
              </span>
            </span>
          </h1>
        </div>

        <div className="hero-meta-row absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 items-end px-5 pb-6 caps md:px-12 md:pb-10">
          <p className="hero-meta hidden text-smoke md:block">
            Activaciones de marca — Espacios 3D
            <br />
            Recorridos virtuales — Diseño 2D
          </p>
          <div className="hero-meta col-start-2 flex flex-col items-center gap-4 justify-self-center text-bone/80">
            <span>Desliza</span>
            <span aria-hidden className="scroll-cue relative block h-12 w-px overflow-hidden bg-bone/15" />
          </div>
          <p className="hero-meta hidden text-right text-smoke md:block">
            <span className="text-bone">Portafolio</span> / {YEAR}
          </p>
        </div>
      </div>
    </section>
  );
}

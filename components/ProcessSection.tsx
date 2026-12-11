"use client";

import { useRef } from "react";
import Image from "next/image";
import CtaButton from "@/components/ui/CtaButton";
import { PROCESS_STEPS, pad } from "@/lib/content";
import { gsap, MASK_OFFSET, useIsomorphicLayoutEffect } from "@/lib/gsap";

/** Timeline units per step; each hand-off lasts TRANSITION units around the boundary. */
const TRANSITION = 0.5;

/**
 * Pinned three-step process. One scrubbed timeline drives everything: the
 * blurred macro backdrop crossfades and drifts, the next card is dealt onto the
 * stack (clip-path wipe), the counter rolls, title lines swap through masks.
 */
export default function ProcessSection() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const total = PROCESS_STEPS.length;

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.toArray<HTMLElement>;
      const backdrops = q(".process-bg");
      const backdropImgs = q(".process-bg-img");
      const cards = q(".process-card");
      const cardImgs = q(".process-card-img");
      const titles = q(".process-title");
      const bodies = q(".process-body");
      const captions = q(".process-caption");
      const ghosts = q(".process-ghost");

      gsap.set(backdrops.slice(1), { autoAlpha: 0 });
      gsap.set(cards.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(cardImgs.slice(1), { scale: 1.35, yPercent: 10 });
      gsap.set(titles.slice(1), { y: 0, yPercent: MASK_OFFSET });
      gsap.set([...bodies.slice(1), ...captions.slice(1)], { autoAlpha: 0, y: 20 });

      // Entrance before the pin engages (wrappers only; inner layers belong to the scrub).
      gsap.from(".process-enter", {
        y: 70,
        autoAlpha: 0,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * total}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Continuous layers: backdrop drift (blur parallax) and the progress rule.
      tl.fromTo(".process-bg-drift", { yPercent: -5 }, { yPercent: 5, duration: total }, 0);
      tl.fromTo(".process-progress", { scaleX: 1 / total }, { scaleX: 1, duration: total - 1 }, 0.5);

      for (let i = 0; i < total - 1; i++) {
        const at = i + 1 - TRANSITION / 2;
        const D = TRANSITION;
        const next = i + 1;

        tl.to(backdrops[next], { autoAlpha: 1, duration: D }, at)
          .fromTo(backdropImgs[next], { scale: 1.2 }, { scale: 1.06, duration: D * 2 }, at)
          .to(cards[next], { clipPath: "inset(0% 0% 0% 0%)", duration: D, ease: "power3.inOut" }, at)
          .to(cardImgs[next], { scale: 1, yPercent: 0, duration: D, ease: "power2.out" }, at)
          .to(cardImgs[i], { yPercent: -12, scale: 1.08, duration: D, ease: "power2.in" }, at)
          .to(ghosts[ghosts.length - 1 - i], { autoAlpha: 0, x: 0, y: 0, duration: D * 0.8 }, at)
          .to(titles[i], { yPercent: -MASK_OFFSET, duration: D * 0.55, ease: "power2.in" }, at)
          .to(titles[next], { yPercent: 0, duration: D * 0.6, ease: "power3.out" }, at + D * 0.4)
          .to([bodies[i], captions[i]], { autoAlpha: 0, y: -16, duration: D * 0.45 }, at)
          .to([bodies[next], captions[next]], { autoAlpha: 1, y: 0, duration: D * 0.5 }, at + D * 0.5)
          .to(".process-counter", { yPercent: (-100 / total) * next, duration: D, ease: "power3.inOut" }, at);
      }
    }, rootRef);

    return () => ctx.revert();
  }, [total]);

  return (
    <section id="proceso" ref={rootRef} aria-label="Proceso" className="relative bg-carbon">
      <div ref={pinRef} className="relative h-svh w-full overflow-hidden">
        {/* Blurred macro backdrop */}
        <div aria-hidden className="process-bg-drift absolute inset-0">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.title}
              className="process-bg absolute inset-0"
              style={index > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
            >
              <div className="process-bg-img absolute -inset-[12%]">
                <Image
                  src={step.media.src}
                  alt=""
                  fill
                  sizes="60vw"
                  quality={70}
                  style={{ objectPosition: step.media.focus }}
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-carbon/55 backdrop-blur-md" />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(10,10,10,0.85)_100%)]"
        />

        {/* Section header */}
        <div className="absolute inset-x-0 top-20 z-10 flex justify-between px-5 caps md:top-28 md:px-12">
          <p className="process-enter text-bone/70">(01) — El proceso</p>
          <p className="process-enter hidden text-smoke md:block">Del plano al recorrido</p>
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center gap-14 px-5 pt-16 md:grid md:grid-cols-12 md:items-center md:gap-x-8 md:px-12 md:pt-0">
          {/* Stacked cards */}
          <div className="process-enter md:col-span-5 md:col-start-1 lg:col-start-2 lg:col-span-4">
            <div className="relative aspect-square w-[min(64vw,38svh)] md:w-full md:max-w-[34rem]">
              {PROCESS_STEPS.slice(1).map((step, index) => (
                <div
                  key={step.title}
                  aria-hidden
                  className="process-ghost absolute inset-0 border border-bone/15"
                  style={{ transform: `translate(${(index + 1) * 14}px, ${-(index + 1) * 14}px)` }}
                />
              ))}
              {PROCESS_STEPS.map((step, index) => (
                <div
                  key={step.title}
                  className="process-card absolute inset-0 overflow-hidden bg-asphalt"
                  style={index > 0 ? { clipPath: "inset(100% 0% 0% 0%)" } : undefined}
                >
                  <div className="process-card-img absolute inset-0">
                    <Image
                      src={step.media.src}
                      alt={step.media.alt}
                      fill
                      sizes="(min-width: 768px) 34rem, 64vw"
                      quality={85}
                      style={{ objectPosition: step.media.focus }}
                      className="object-cover [filter:contrast(1.05)_brightness(0.92)]"
                    />
                  </div>
                </div>
              ))}
              <div className="absolute inset-x-0 -bottom-8 grid h-5 caps">
                {PROCESS_STEPS.map((step, index) => (
                  <p
                    key={step.title}
                    className="process-caption col-start-1 row-start-1 whitespace-nowrap text-smoke"
                    style={index > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
                  >
                    Fig. {pad(index + 1)} — {step.caption}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Editorial copy */}
          <div className="md:col-span-6 md:col-start-7 lg:col-span-5 lg:col-start-7">
            <div className="process-enter mb-5 flex items-center gap-3 caps md:mb-8">
              <span className="relative block h-[1.4em] overflow-hidden text-accent">
                <span className="process-counter block">
                  {PROCESS_STEPS.map((step, index) => (
                    <span key={step.title} className="block h-[1.4em]">
                      {pad(index + 1)}
                    </span>
                  ))}
                </span>
              </span>
              <span className="text-smoke">/ {pad(total)}</span>
              <span aria-hidden className="relative ml-3 block h-px w-24 overflow-hidden bg-bone/15 md:w-40">
                <span
                  className="process-progress absolute inset-0 origin-left bg-bone"
                  style={{ transform: `scaleX(${1 / total})` }}
                />
              </span>
            </div>

            <div className="process-enter grid">
              {PROCESS_STEPS.map((step, index) => (
                <h2 key={step.title} className="line-mask col-start-1 row-start-1">
                  <span
                    className="process-title block text-[clamp(3rem,7vw,7.5rem)] text-bone display"
                    style={index > 0 ? { transform: `translateY(${MASK_OFFSET}%)` } : undefined}
                  >
                    {step.title}
                  </span>
                </h2>
              ))}
            </div>

            <div className="process-enter mt-5 grid max-w-md md:mt-8">
              {PROCESS_STEPS.map((step, index) => (
                <p
                  key={step.title}
                  className="process-body col-start-1 row-start-1 text-[0.95rem] leading-relaxed text-bone/75 md:text-base"
                  style={index > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
                >
                  {step.body}
                </p>
              ))}
            </div>

            <div className="process-enter mt-8 md:mt-12">
              <CtaButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

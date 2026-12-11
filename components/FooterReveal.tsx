"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import CtaButton from "@/components/ui/CtaButton";
import Logo from "@/components/ui/Logo";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { CLOSING_FRAMES, WALKTHROUGH_MEDIA } from "@/lib/media";
import { CONTACT, whatsapp } from "@/lib/content";
import { gsap, MASK_OFFSET, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

const YEAR = new Date().getFullYear();
const WALKTHROUGH_TEXT = "Hola Victor, me gustaría ver tus recorridos virtuales.";

const chars = (word: string, className: string) =>
  word.split("").map((char, index) => (
    <span key={index} className={clsx(className, "inline-block")}>
      {char}
    </span>
  ));

/**
 * Closing sequence.
 * 1. Walkthrough: the camera dollies down the Smirnoff corridor; "Camínalo antes" rises letter by letter.
 * 2. Night triptych opens from a letterbox, the lights come on, "Hablemos de tu proyecto" + WhatsApp.
 * 3. Contact footer with copy buttons.
 */
export default function FooterReveal() {
  const rootRef = useRef<HTMLDivElement>(null);
  const walkPinRef = useRef<HTMLDivElement>(null);
  const closePinRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);
  const { scrollTo } = useSmoothScroll();
  const centre = Math.floor(CLOSING_FRAMES.length / 2);

  const flash = (message: string) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const copy = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text);
      flash(message);
    } catch {
      flash(`Cópialo a mano: ${text}`);
    }
  };

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useIsomorphicLayoutEffect(() => {
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      // 1 — Walkthrough
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: walkPinRef.current,
            start: "top top",
            end: "+=220%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
        .fromTo(
          ".walk-plate",
          { scale: reduce ? 1 : 1.06, yPercent: 0 },
          { scale: reduce ? 1.04 : 1.75, yPercent: reduce ? 0 : -3, duration: 1, ease: "power1.in" },
          0,
        )
        .fromTo(".walk-kicker", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.06)
        .fromTo(
          ".walk-char",
          { yPercent: 130, rotate: 6 },
          { yPercent: 0, rotate: 0, duration: 0.2, stagger: 0.03, ease: "power3.out" },
          0.1,
        )
        .fromTo(".walk-rule", { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: "power2.inOut" }, 0.38)
        .fromTo(
          ".walk-cta",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.12, stagger: 0.04 },
          0.46,
        )
        .to(".walk-veil", { opacity: 1, duration: 0.14 }, 0.86)
        .to(".walk-copy", { autoAlpha: 0, scale: 0.96, duration: 0.12 }, 0.88);

      // 2 — Lights on
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: closePinRef.current,
            start: "top top",
            end: "+=180%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
        .fromTo(
          ".close-frame",
          { clipPath: "inset(30% 34% 30% 34%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power2.inOut" },
          0,
        )
        .fromTo(
          ".close-plate",
          { scale: reduce ? 1 : 1.35 },
          { scale: 1, duration: 0.7, ease: "power2.out" },
          0,
        )
        // The render's lights: a stutter, then on.
        .to(".close-dim", { opacity: 0.5, duration: 0.025 }, 0.4)
        .to(".close-dim", { opacity: 0.8, duration: 0.025 }, 0.425)
        .to(".close-dim", { opacity: 0.42, duration: 0.025 }, 0.45)
        .to(".close-dim", { opacity: 0.66, duration: 0.02 }, 0.475)
        .to(".close-dim", { opacity: 0.22, duration: 0.08 }, 0.5)
        .fromTo(".close-glow", { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.5)
        .fromTo(
          ".close-line",
          { yPercent: MASK_OFFSET },
          { yPercent: 0, duration: 0.22, stagger: 0.07, ease: "power3.out" },
          0.58,
        )
        .fromTo(".close-cta", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.14 }, 0.78)
        .to({}, { duration: 0.08 });

      // 3 — Footer columns
      gsap.from(".footer-reveal", {
        y: 40,
        autoAlpha: 0,
        duration: 1.3,
        ease: "expo.out",
        stagger: 0.06,
        scrollTrigger: { trigger: "#contacto", start: "top 80%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative bg-carbon">
      {/* 1 — Camínalo antes */}
      <section id="recorridos" aria-label="Recorridos virtuales" className="relative">
        <div ref={walkPinRef} className="relative h-svh overflow-hidden">
          <div
            className="walk-plate absolute inset-0 will-change-transform"
            style={{ transformOrigin: WALKTHROUGH_MEDIA.focus }}
          >
            <Image
              src={WALKTHROUGH_MEDIA.src}
              alt={WALKTHROUGH_MEDIA.alt}
              fill
              sizes="100vw"
              quality={80}
              style={{ objectPosition: WALKTHROUGH_MEDIA.focus }}
              className="object-cover [filter:saturate(0.85)_contrast(1.1)_brightness(0.42)]"
            />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-carbon/90 via-carbon/10 to-carbon/90"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,10,0.8)_100%)]"
          />

          <div className="walk-copy absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <p className="walk-kicker mb-6 text-bone/70 caps md:mb-10">(05) — Recorridos virtuales</p>
            <h2 className="text-[clamp(4.5rem,18vw,20rem)] leading-[0.8] text-bone display">
              <span className="line-mask">{chars("Camínalo", "walk-char")}</span>
              <span className="line-mask pl-[0.55em] italic">{chars("antes", "walk-char")}</span>
            </h2>
            <span
              aria-hidden
              className="walk-rule mt-8 block h-px w-40 origin-left bg-accent md:mt-12"
              style={{ transform: "scaleX(0)" }}
            />
            <p className="walk-cta mt-8 max-w-sm text-[0.95rem] leading-relaxed text-bone/75 md:mt-10">
              Recorridos virtuales y video renders de cada espacio, para revisarlo antes de construirlo.
            </p>
            <div className="walk-cta mt-8">
              <CtaButton href={whatsapp(WALKTHROUGH_TEXT)} label="Pide un recorrido" external />
            </div>
          </div>

          <div aria-hidden className="walk-veil pointer-events-none absolute inset-0 bg-carbon opacity-0" />
        </div>
      </section>

      {/* 2 — Hablemos de tu proyecto */}
      <section aria-label="Hablemos de tu proyecto" className="relative">
        <div ref={closePinRef} className="relative h-svh overflow-hidden">
          <div className="close-frame absolute inset-0" style={{ clipPath: "inset(30% 34% 30% 34%)" }}>
            <div className="close-plate absolute inset-0 flex gap-[3px] md:gap-1">
              {CLOSING_FRAMES.map((frame, index) => (
                <div
                  key={frame.src}
                  className={clsx(
                    "relative h-full overflow-hidden",
                    index === centre ? "flex-[4]" : "flex-[0.8] md:flex-[3]",
                  )}
                >
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    sizes={index === centre ? "60vw" : "35vw"}
                    quality={80}
                    style={{ objectPosition: frame.focus }}
                    className="object-cover [filter:contrast(1.1)_brightness(0.8)]"
                  />
                </div>
              ))}
            </div>
            <div aria-hidden className="close-dim absolute inset-0 bg-carbon" style={{ opacity: 0.85 }} />
            <div
              aria-hidden
              className="close-glow absolute inset-0 opacity-0 mix-blend-screen bg-[radial-gradient(ellipse_70%_30%_at_50%_72%,rgba(100,116,255,0.35),transparent_70%)]"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-carbon/85 via-carbon/20 via-50% to-carbon/90"
            />
          </div>

          <div className="relative z-10 flex h-full flex-col items-center justify-start px-5 pt-[20svh] text-center md:pt-[16svh]">
            <h2 className="text-[clamp(3.4rem,11vw,12rem)] text-bone display">
              <span className="line-mask">
                <span className="close-line block">Hablemos de</span>
              </span>
              <span className="line-mask">
                <span className="close-line block italic">tu proyecto.</span>
              </span>
            </h2>
            <div className="close-cta mt-10 md:mt-12">
              <CtaButton href={whatsapp()} label="Escribir por WhatsApp" external />
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Contacto */}
      <footer
        id="contacto"
        className="relative border-t border-bone/10 bg-carbon px-5 pb-8 pt-20 md:px-12 md:pt-28"
      >
        <div className="mx-auto grid max-w-[1600px] gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="footer-reveal text-smoke caps">(06) — Contacto</p>
            <a
              href={whatsapp()}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-reveal group mt-6 inline-flex items-start gap-4 text-[clamp(2.6rem,5vw,5.25rem)] text-bone display"
            >
              <span>
                Escríbeme por <em className="italic">WhatsApp</em>
              </span>
              <ArrowUpRight
                strokeWidth={0.75}
                className="mt-[0.1em] size-[0.7em] shrink-0 text-accent transition-transform duration-500 ease-expo group-hover:-translate-y-2 group-hover:translate-x-2"
              />
            </a>
            <p className="footer-reveal mt-6 max-w-sm text-[0.95rem] leading-relaxed text-bone/60">
              Para cotizar una activación, un recorrido virtual o una pieza gráfica, o para colaborar.
            </p>
          </div>

          <div className="grid gap-12 sm:grid-cols-3 sm:gap-8 md:col-span-6 md:col-start-7">
            <div className="footer-reveal">
              <p className="mb-5 text-smoke caps">WhatsApp</p>
              <a
                href={whatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm leading-7 text-bone/80 transition-colors hover:text-bone"
              >
                {CONTACT.phone}
              </a>
              <button
                type="button"
                onClick={() => copy(CONTACT.phone, "Número copiado")}
                className="mt-2 text-smoke underline decoration-bone/20 underline-offset-4 transition-colors hover:text-bone caps"
              >
                Copiar
              </button>
            </div>

            <div className="footer-reveal">
              <p className="mb-5 text-smoke caps">Correo</p>
              <a
                href={`mailto:${CONTACT.email}`}
                className="block text-sm leading-7 text-bone/80 transition-colors [overflow-wrap:anywhere] hover:text-bone"
              >
                {CONTACT.email}
              </a>
              <button
                type="button"
                onClick={() => copy(CONTACT.email, "Correo copiado")}
                className="mt-2 text-smoke underline decoration-bone/20 underline-offset-4 transition-colors hover:text-bone caps"
              >
                Copiar
              </button>
            </div>

            <div className="footer-reveal">
              <p className="mb-5 text-smoke caps">Perfil</p>
              <ul className="text-sm leading-7">
                <li>
                  <a
                    href={CONTACT.behance}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-bone/80 transition-colors hover:text-bone"
                  >
                    Behance
                    <ArrowUpRight
                      strokeWidth={1.25}
                      className="size-3.5 opacity-50 transition duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                    />
                  </a>
                </li>
                {CONTACT.cv && (
                  <li>
                    <a
                      href={CONTACT.cv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-bone/80 transition-colors hover:text-bone"
                    >
                      Currículum (PDF)
                      <ArrowUpRight
                        strokeWidth={1.25}
                        className="size-3.5 opacity-50 transition duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent group-hover:opacity-100"
                      />
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-24 flex max-w-[1600px] flex-col gap-8 border-t border-bone/10 pt-6 text-smoke caps md:mt-32 md:flex-row md:items-center md:justify-between">
          <Logo className="text-bone" />
          <p>
            © {YEAR} {CONTACT.legalName}
          </p>
          <p className="hidden lg:block">Del plano al recorrido</p>
          <button
            type="button"
            onClick={() => scrollTo(0, { duration: 2.4 })}
            className="group inline-flex items-center gap-3 self-start text-bone/80 transition-colors hover:text-bone md:self-auto"
          >
            Volver arriba
            <span className="flex size-8 items-center justify-center border border-bone/25 transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
              <ArrowUp strokeWidth={1.25} className="size-3.5" />
            </span>
          </button>
        </div>
      </footer>

      <p
        role="status"
        aria-live="polite"
        data-on={toast ? "" : undefined}
        className="toast pointer-events-none fixed bottom-6 left-1/2 z-[65] max-w-[calc(100vw-2.5rem)] bg-bone px-5 py-3 text-carbon caps"
      >
        {toast}
      </p>
    </div>
  );
}

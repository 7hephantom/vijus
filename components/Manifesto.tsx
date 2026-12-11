"use client";

import { useRef } from "react";
import Image from "next/image";
import clsx from "clsx";
import { MANIFESTO_MEDIA } from "@/lib/media";
import { gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";

const SENTENCES = [
  [
    { text: "Un espacio de marca debe hablar", className: "" },
    { text: "antes de que entres.", className: "italic" },
  ],
  [{ text: "Cada muro, luz y textura tiene una razón.", className: "text-smoke" }],
];

/** Editorial statement: words light up as you read, the narrow plate opens and drifts. */
export default function Manifesto() {
  const rootRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto-word",
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".manifesto-text",
            start: "top 78%",
            end: "bottom 50%",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".manifesto-frame",
        { clipPath: "inset(22% 0% 22% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: ".manifesto-frame", start: "top 95%", end: "top 35%", scrub: true },
        },
      );

      gsap.fromTo(
        ".manifesto-img",
        { yPercent: -10, scale: 1.18 },
        {
          yPercent: 10,
          scale: 1.06,
          ease: "none",
          scrollTrigger: { trigger: ".manifesto-frame", start: "top bottom", end: "bottom top", scrub: true },
        },
      );

      gsap.from(".manifesto-meta", {
        autoAlpha: 0,
        y: 24,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="enfoque"
      ref={rootRef}
      aria-label="Enfoque"
      className="relative bg-carbon px-5 py-[16svh] md:px-12 md:py-[24svh]"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-x-6 gap-y-16">
        <div className="col-span-12 md:col-span-8">
          <p className="manifesto-meta mb-10 text-bone/70 caps md:mb-14">(02) — Enfoque</p>

          <h2 className="manifesto-text text-[clamp(2.4rem,5.5vw,6.4rem)] leading-[1.02] text-bone display">
            {SENTENCES.map((sentence, sentenceIndex) => (
              <span key={sentenceIndex} className={clsx("block", sentenceIndex > 0 && "mt-[0.35em]")}>
                {sentence.map((fragment) =>
                  fragment.text.split(" ").map((word, wordIndex) => (
                    <span key={`${fragment.text}-${wordIndex}`}>
                      <span className={clsx("manifesto-word inline-block", fragment.className)}>
                        {word}
                      </span>{" "}
                    </span>
                  )),
                )}
              </span>
            ))}
          </h2>

          <div className="manifesto-meta mt-14 grid max-w-2xl gap-8 sm:grid-cols-[1fr_auto] md:mt-20">
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-bone/65">
              Soy Víctor, artista 2D y 3D. Diseño piezas para medios digitales e impresos, y modelo espacios,
              recorridos virtuales y video renders. Empecé en el plano y hoy trabajo en volumen, buscando un
              mejor resultado en cada proyecto.
            </p>
            <p className="text-smoke caps">
              — Victor Rumbo
              <br />
              Blender · Unreal Engine
              <br />
              Illustrator · Photoshop
            </p>
          </div>
        </div>

        <figure className="col-span-8 col-start-5 md:col-span-3 md:col-start-10 md:mt-40">
          <div className="manifesto-frame relative aspect-[9/16] overflow-hidden bg-asphalt">
            <div className="manifesto-img absolute inset-0">
              <Image
                src={MANIFESTO_MEDIA.src}
                alt={MANIFESTO_MEDIA.alt}
                fill
                sizes="(min-width: 768px) 25vw, 66vw"
                quality={85}
                style={{ objectPosition: MANIFESTO_MEDIA.focus }}
                className="object-cover [filter:contrast(1.1)]"
              />
            </div>
          </div>
          <figcaption className="mt-4 flex justify-between text-smoke caps">
            <span>Fig. 04</span>
            <span>Michelob Ultra</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

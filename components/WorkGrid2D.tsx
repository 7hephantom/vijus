"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGallery } from "@/components/Gallery";
import { PROJECTS_2D, pad } from "@/lib/content";
import { gsap, MASK_OFFSET, prefersReducedMotion, useIsomorphicLayoutEffect } from "@/lib/gsap";

/** 2D work: three pieces that open into the same gallery as the 3D projects. */
export default function WorkGrid2D() {
  const rootRef = useRef<HTMLElement>(null);
  const openGallery = useGallery();

  useIsomorphicLayoutEffect(() => {
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: ".twod-head", start: "top 80%" },
        })
        .fromTo(
          ".twod-line",
          { y: 0, yPercent: MASK_OFFSET },
          { yPercent: 0, duration: 1.5, stagger: 0.1 },
          0,
        )
        .fromTo(
          ".twod-meta",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.08 },
          0.2,
        );

      gsap
        .timeline({
          defaults: { ease: "expo.inOut" },
          scrollTrigger: { trigger: ".twod-list", start: "top 85%" },
        })
        .fromTo(
          ".twod-frame",
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, stagger: 0.12 },
          0,
        )
        .fromTo(
          ".twod-img",
          { scale: reduce ? 1 : 1.25 },
          { scale: 1, duration: 1.8, ease: "expo.out", stagger: 0.12 },
          0.1,
        )
        .fromTo(
          ".twod-text",
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.12 },
          0.5,
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="diseno-2d"
      ref={rootRef}
      aria-label="Diseño 2D"
      className="relative bg-carbon px-5 py-[16svh] md:px-12 md:py-[22svh]"
    >
      <div className="mx-auto max-w-[1600px]">
        <div className="twod-head grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="twod-meta mb-8 text-bone/70 caps md:mb-12">(04) — Diseño 2D</p>
            <h2 className="text-[clamp(2.75rem,6vw,6.5rem)] text-bone display">
              <span className="line-mask">
                <span className="twod-line block">Antes del volumen,</span>
              </span>
              <span className="line-mask">
                <span className="twod-line block">
                  el <em className="italic">plano.</em>
                </span>
              </span>
            </h2>
          </div>
          <p className="twod-meta max-w-sm text-[0.95rem] leading-relaxed text-bone/65 md:col-span-4 md:col-start-9">
            Piezas gráficas para medios digitales e impresos: mockups, banners, iconografía y redes sociales.
          </p>
        </div>

        <ul className="twod-list mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
          {PROJECTS_2D.map((project, index) => {
            const cover = project.images[project.cover];
            return (
              <li key={project.id}>
                <button
                  type="button"
                  onClick={() =>
                    openGallery({ title: project.title, sub: project.sub, images: project.images })
                  }
                  aria-label={`Ver las ${project.images.length} imágenes de ${project.title}`}
                  className="group block w-full cursor-zoom-in text-left"
                >
                  <span className="twod-frame relative block aspect-[16/10] overflow-hidden bg-asphalt">
                    <span className="twod-img absolute inset-0 block">
                      <span className="absolute inset-0 block transition-transform duration-1000 ease-expo group-hover:scale-[1.04]">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          sizes="(min-width: 768px) 33vw, 100vw"
                          quality={85}
                          style={{ objectPosition: cover.focus }}
                          className="object-cover"
                        />
                      </span>
                    </span>
                  </span>
                  <span className="twod-text block">
                    <span className="mt-5 flex items-baseline justify-between gap-4 caps">
                      <span className="text-accent">{pad(index + 1)}</span>
                      <span className="text-smoke">{project.tools.join(" · ")}</span>
                    </span>
                    <span className="mt-3 block text-[clamp(2rem,2.8vw,3rem)] text-bone display">
                      {project.title}
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-4 text-smoke caps">
                      <span>{project.sub}</span>
                      <span className="transition-colors duration-500 group-hover:text-bone">
                        Ver {pad(project.images.length)}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

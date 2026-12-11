"use client";

import { useRef } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import Manifesto from "@/components/Manifesto";
import CtaButton from "@/components/ui/CtaButton";
import { useGallery } from "@/components/Gallery";
import { PROJECTS_3D, pad, type Project } from "@/lib/content";
import { gsap, MASK_OFFSET, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";

/**
 * Manifesto, then a 50/50 split of the 3D projects. Desktop: the left column is
 * pinned by ScrollTrigger for the full height of the right column, and each
 * 100vh render on the right switches the active project (direction-aware
 * crossfade). Mobile: no pin; every render carries its own caption.
 * Any render, or "Ver galería", opens the project's full gallery.
 */
export default function SplitShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const openGallery = useGallery();
  const total = PROJECTS_3D.length;

  const showGallery = (project: Project, index = project.cover) =>
    openGallery({ title: project.title, sub: project.sub, images: project.images, index });

  useIsomorphicLayoutEffect(() => {
    const mm = gsap.matchMedia(rootRef);

    mm.add("(min-width: 768px)", () => {
      const q = gsap.utils.toArray<HTMLElement>;
      const titles = q(".split-title");
      const bodies = q(".split-body");
      const metas = q(".split-meta");
      const items = q(".split-index-item");

      gsap.set(titles.slice(1), { y: 0, yPercent: MASK_OFFSET });
      gsap.set([...bodies.slice(1), ...metas.slice(1)], { autoAlpha: 0 });

      const activate = (next: number, direction: number) => {
        const prev = activeRef.current;
        if (next === prev) return;
        const dir = direction < 0 ? -1 : 1;
        activeRef.current = next;

        gsap.to(titles[prev], {
          yPercent: -MASK_OFFSET * dir,
          duration: 0.6,
          ease: "power3.in",
          overwrite: true,
        });
        gsap.fromTo(
          titles[next],
          { yPercent: MASK_OFFSET * dir },
          { yPercent: 0, duration: 1.1, delay: 0.2, ease: "expo.out", overwrite: true },
        );
        gsap.to([bodies[prev], metas[prev]], {
          autoAlpha: 0,
          y: -14 * dir,
          duration: 0.45,
          ease: "power2.in",
          overwrite: true,
        });
        gsap.fromTo(
          [bodies[next], metas[next]],
          { autoAlpha: 0, y: 18 * dir },
          { autoAlpha: 1, y: 0, duration: 1, delay: 0.35, ease: "expo.out", overwrite: true },
        );
        gsap.to(".split-counter", {
          yPercent: (-100 / total) * next,
          duration: 0.9,
          ease: "expo.inOut",
          overwrite: true,
        });
        gsap.to(".split-marker", {
          yPercent: 100 * next,
          duration: 0.9,
          ease: "expo.inOut",
          overwrite: true,
        });
        items.forEach((item, index) => item.toggleAttribute("data-active", index === next));
      };

      // Pin spans the whole split; pin spacing pads the left column to the
      // right column's height, so the panel lands flush at the end.
      ScrollTrigger.create({
        trigger: splitRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: leftRef.current,
        anticipatePin: 1,
      });

      q(".split-panel").forEach((panel, index) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && activate(index, self.direction),
        });
      });

      return () => {
        activeRef.current = 0;
        items.forEach((item, index) => item.toggleAttribute("data-active", index === 0));
      };
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".split-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7, scale: 1.14 },
          {
            yPercent: 7,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, [total]);

  return (
    <>
      <Manifesto />

      <section id="proyectos" ref={rootRef} aria-label="Proyectos 3D" className="relative bg-carbon">
        <div ref={splitRef} className="relative md:grid md:grid-cols-2">
          {/* Left — pinned */}
          <div className="hidden md:block">
            <div
              ref={leftRef}
              className="relative flex h-svh flex-col justify-between overflow-hidden bg-carbon bg-[radial-gradient(ellipse_at_15%_35%,#141414_0%,#0a0a0a_65%)] px-10 pb-10 pt-28 lg:px-14 lg:pb-12"
            >
              <div className="flex items-center justify-between caps">
                <p className="text-bone/70">(03) — Proyectos 3D</p>
                <p className="flex items-center gap-2">
                  <span className="relative block h-[1.4em] overflow-hidden text-accent">
                    <span className="split-counter block">
                      {PROJECTS_3D.map((project, index) => (
                        <span key={project.id} className="block h-[1.4em]">
                          {pad(index + 1)}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="text-smoke">/ {pad(total)}</span>
                </p>
              </div>

              <div>
                <div className="grid">
                  {PROJECTS_3D.map((project, index) => (
                    <h3 key={project.id} className="line-mask col-start-1 row-start-1">
                      <span
                        className="split-title block whitespace-nowrap text-[clamp(3rem,5.6vw,6.5rem)] text-bone display"
                        style={index > 0 ? { transform: `translateY(${MASK_OFFSET}%)` } : undefined}
                      >
                        {project.title}
                      </span>
                    </h3>
                  ))}
                </div>

                <div className="mt-6 grid max-w-md lg:mt-8">
                  {PROJECTS_3D.map((project, index) => (
                    <p
                      key={project.id}
                      className="split-body col-start-1 row-start-1 text-[0.95rem] leading-relaxed text-bone/70"
                      style={index > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
                    >
                      {project.body}
                    </p>
                  ))}
                </div>

                <div className="mt-8 grid max-w-md lg:mt-10">
                  {PROJECTS_3D.map((project, index) => (
                    <dl
                      key={project.id}
                      className="split-meta col-start-1 row-start-1 grid grid-cols-[8.5rem_1fr] gap-y-3 border-t border-bone/10 pt-5 caps"
                      style={index > 0 ? { opacity: 0, visibility: "hidden" } : undefined}
                    >
                      <dt className="text-smoke">Activación</dt>
                      <dd className="text-bone/85">{project.sub}</dd>
                      <dt className="text-smoke">Herramientas</dt>
                      <dd className="text-bone/85">{project.tools.join(" · ")}</dd>
                    </dl>
                  ))}
                </div>
              </div>

              <div className="flex items-end justify-between gap-8">
                <ol className="relative caps">
                  <span
                    aria-hidden
                    className="split-marker absolute left-0 top-0 block w-px bg-accent"
                    style={{ height: `${100 / total}%` }}
                  />
                  {PROJECTS_3D.map((project, index) => (
                    <li
                      key={project.id}
                      data-active={index === 0 ? "" : undefined}
                      className="split-index-item flex h-6 items-center gap-4 pl-4 text-smoke/60 transition-colors duration-500 data-active:text-bone"
                    >
                      <span>{pad(index + 1)}</span>
                      <span>{project.title}</span>
                    </li>
                  ))}
                </ol>
                <CtaButton label="Ver galería" onClick={() => showGallery(PROJECTS_3D[activeRef.current])} />
              </div>
            </div>
          </div>

          {/* Right — one full-height render per project */}
          <div>
            {PROJECTS_3D.map((project, index) => {
              const cover = project.images[project.cover];
              return (
                <figure
                  key={project.id}
                  className="split-panel group relative m-0 h-svh overflow-hidden bg-asphalt"
                >
                  <div className="split-img absolute inset-x-0 -inset-y-[8%]">
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      quality={85}
                      style={{ objectPosition: cover.focus }}
                      className="object-cover [filter:contrast(1.05)_brightness(0.9)]"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-carbon/90 via-carbon/15 to-carbon/40 md:from-carbon/50 md:via-transparent md:to-transparent"
                  />

                  {/* The whole render opens the gallery. */}
                  <button
                    type="button"
                    onClick={() => showGallery(project)}
                    aria-label={`Ver las ${project.images.length} imágenes de ${project.title}`}
                    className="absolute inset-0 z-10 hidden cursor-zoom-in md:block"
                  />
                  <figcaption className="pointer-events-none absolute right-10 bottom-10 z-10 hidden items-center gap-3 text-bone/80 caps md:flex">
                    <Expand
                      strokeWidth={1.25}
                      className="size-3.5 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    Ver galería — {pad(project.images.length)}
                  </figcaption>

                  {/* Mobile caption block */}
                  <div className="absolute inset-x-5 bottom-10 md:hidden">
                    <p className="mb-3 text-accent caps">
                      {pad(index + 1)} <span className="text-smoke">/ {pad(total)}</span>
                    </p>
                    <h3 className="text-[clamp(2.75rem,12.5vw,4.5rem)] text-bone display">{project.title}</h3>
                    <p className="mt-3 text-bone/70 caps">{project.sub}</p>
                    <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-bone/75">
                      {project.body}
                    </p>
                    <div className="mt-7">
                      <CtaButton
                        label={`Ver galería — ${pad(project.images.length)}`}
                        onClick={() => showGallery(project)}
                      />
                    </div>
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { useAmbientSound } from "@/lib/useAmbientSound";
import { CONTACT, NAV_LINKS, pad, whatsapp } from "@/lib/content";
import { gsap, MASK_OFFSET, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const { scrollTo, stop, start } = useSmoothScroll();
  const sound = useAmbientSound();

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Intro, timed to land just after the hero title.
      gsap.from(".nav-item", {
        yPercent: -120,
        autoAlpha: 0,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.08,
        delay: 1.2,
      });

      // Tuck away while reading downwards, return on any upward scroll.
      const hide = gsap.to(headerRef.current, {
        yPercent: -110,
        duration: 0.7,
        ease: "power3.inOut",
        paused: true,
      });
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (self.direction === 1 && self.scroll() > window.innerHeight * 0.6) hide.play();
          else if (self.direction === -1) hide.reverse();
        },
      });

      // Full-screen menu: curtain wipe, then masked lines.
      menuTl.current = gsap
        .timeline({ paused: true })
        .set(menuRef.current, { visibility: "visible" })
        .fromTo(
          menuRef.current,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" },
        )
        // Explicit fromTo: end states never depend on whatever the DOM holds at build time.
        .fromTo(
          ".menu-line",
          { y: 0, yPercent: MASK_OFFSET },
          { yPercent: 0, duration: 1.1, stagger: 0.07, ease: "expo.out" },
          0.45,
        )
        .fromTo(
          ".menu-meta",
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.05, ease: "expo.out" },
          0.6,
        );
    });

    return () => {
      ctx.revert();
      menuTl.current = null;
    };
  }, []);

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (open) {
      stop();
      gsap.to(headerRef.current, { yPercent: 0, duration: 0.4, overwrite: "auto" });
      tl.timeScale(1).play();
    } else {
      start();
      tl.timeScale(1.7).reverse();
    }
  }, [open, start, stop]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = useCallback(
    (target: string | number) => (event: React.MouseEvent) => {
      event.preventDefault();
      start();
      scrollTo(target, { duration: 2 });
      setOpen(false);
    },
    [scrollTo, start],
  );

  return (
    <>
      <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-carbon/70 to-transparent"
        />
        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center px-5 py-5 md:px-12 md:py-8">
          <div className="nav-item">
            <span className="hidden text-bone/60 caps md:inline">Artista 2D · 3D</span>
          </div>

          <a
            href="#top"
            onClick={go(0)}
            aria-label="Victor Rumbo, volver al inicio"
            className="nav-item justify-self-center text-bone"
          >
            <Logo />
          </a>

          <div className="nav-item flex items-center gap-6 justify-self-end md:gap-10">
            <button
              type="button"
              onClick={sound.toggle}
              data-sound={sound.isOn ? "on" : "off"}
              aria-pressed={sound.isOn}
              aria-label={sound.isOn ? "Desactivar sonido ambiental" : "Activar sonido ambiental"}
              className="flex items-center gap-3 text-bone/80 transition-colors hover:text-bone caps"
            >
              <span aria-hidden className="flex h-3 items-end gap-[3px]">
                {[0, 1, 2, 3].map((bar) => (
                  <span key={bar} className="eq-bar block h-full w-px bg-current" />
                ))}
              </span>
              <span className="hidden sm:inline">
                Sonido{" "}
                <span className={clsx("inline-block w-[2.4em]", sound.isOn && "text-accent")}>
                  {sound.isOn ? "On" : "Off"}
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="group relative h-6 w-9"
            >
              <span
                className={clsx(
                  "absolute left-0 right-0 h-px bg-bone transition-all duration-500 ease-expo",
                  open ? "top-1/2 rotate-[22deg]" : "top-[32%]",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 h-px bg-bone transition-all duration-500 ease-expo",
                  open ? "right-0 top-1/2 -rotate-[22deg]" : "right-3 top-[68%] group-hover:right-0",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="site-menu"
        inert={!open}
        className="invisible fixed inset-0 z-40 flex flex-col justify-between bg-asphalt px-5 pb-8 pt-28 md:px-12 md:pb-12 md:pt-36"
      >
        <nav aria-label="Principal">
          <ul className="border-t border-bone/10">
            {NAV_LINKS.map((link, index) => (
              <li key={link.href} className="border-b border-bone/10">
                <a
                  href={link.href}
                  onClick={go(link.href)}
                  className="group flex items-center justify-between gap-6 py-3 md:py-5"
                >
                  <span className="line-mask">
                    {/* GSAP owns .menu-line's transform; the hover shift lives on the inner span
                        so a CSS transition never fights the tween. */}
                    <span className="menu-line block text-[clamp(3rem,8.5vw,8rem)] text-bone display">
                      <span className="block transition-transform duration-700 ease-expo group-hover:translate-x-6 md:group-hover:translate-x-10">
                        {link.label}
                      </span>
                    </span>
                  </span>
                  <span className="menu-meta flex items-center gap-4 text-smoke caps">
                    <ArrowUpRight
                      strokeWidth={1.25}
                      className="size-5 -translate-x-3 text-accent opacity-0 transition duration-500 ease-expo group-hover:translate-x-0 group-hover:opacity-100"
                    />
                    {pad(index + 1)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-6 text-smoke caps sm:grid-cols-3">
          <p className="menu-meta">Blender · Unreal Engine · Illustrator · Photoshop</p>
          <a className="menu-meta transition-colors hover:text-bone" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <a
            className="menu-meta transition-colors hover:text-bone sm:text-right"
            href={whatsapp()}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {CONTACT.phone}
          </a>
        </div>
      </div>
    </>
  );
}

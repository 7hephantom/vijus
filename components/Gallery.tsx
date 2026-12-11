"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { pad } from "@/lib/content";
import type { Media } from "@/lib/media";

type GalleryRequest = { title: string; sub?: string; images: Media[]; index?: number };
type GalleryState = { title: string; sub?: string; images: Media[]; index: number };

const GalleryContext = createContext<(request: GalleryRequest) => void>(() => undefined);

/** Opens the full-screen viewer: `openGallery({ title, sub, images, index })`. */
export const useGallery = () => useContext(GalleryContext);

/**
 * Full-screen image viewer shared by every project on the page. Arrows,
 * keyboard (← → Esc) and swipe step through the renders; the page behind is
 * inert and Lenis is paused while it is open.
 */
export default function GalleryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<GalleryState | null>(null);
  const { stop, start } = useSmoothScroll();
  const openerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const isOpen = state !== null;

  const open = useCallback((request: GalleryRequest) => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setState({ title: request.title, sub: request.sub, images: request.images, index: request.index ?? 0 });
  }, []);

  const close = useCallback(() => setState(null), []);

  const step = useCallback(
    (delta: number) =>
      setState(
        (current) =>
          current && {
            ...current,
            index: (current.index + delta + current.images.length) % current.images.length,
          },
      ),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    stop();
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") step(1);
      else if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      start();
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [isOpen, close, step, start, stop]);

  const image = state?.images[state.index];
  const many = (state?.images.length ?? 0) > 1;

  return (
    <GalleryContext.Provider value={open}>
      <div inert={isOpen}>{children}</div>

      {state && image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${state.title}`}
          className="lb-backdrop fixed inset-0 z-[60] flex flex-col bg-carbon/95 backdrop-blur-sm"
          onTouchStart={(event) => {
            touchX.current = event.touches[0].clientX;
          }}
          onTouchEnd={(event) => {
            if (touchX.current === null) return;
            const dx = event.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (many && Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between gap-6 px-5 py-4 md:px-12 md:py-7">
            <p className="min-w-0 truncate text-bone/85 caps">
              {state.title}
              {state.sub && <span className="hidden text-smoke sm:inline"> — {state.sub}</span>}
            </p>
            <div className="flex shrink-0 items-center gap-5 md:gap-8">
              <p className="caps tabular-nums" aria-live="polite">
                <span className="text-accent">{pad(state.index + 1)}</span>{" "}
                <span className="text-smoke">/ {pad(state.images.length)}</span>
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Cerrar galería"
                className="flex size-11 items-center justify-center border border-bone/25 text-bone transition-colors duration-500 hover:border-bone"
              >
                <X strokeWidth={1.25} className="size-4" />
              </button>
            </div>
          </div>

          <div className="relative mx-3 min-h-0 flex-1 md:mx-24">
            <figure key={`${state.title}-${state.index}`} className="lb-enter absolute inset-0 m-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                quality={85}
                loading="eager"
                className="object-contain"
              />
            </figure>
          </div>

          <div className="flex items-center justify-between gap-6 px-5 py-4 md:px-12 md:py-7">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={!many}
              aria-label="Imagen anterior"
              className="flex h-11 items-center gap-3 text-bone/80 transition-colors hover:text-bone disabled:invisible caps"
            >
              <ArrowLeft strokeWidth={1.25} className="size-4" />
              <span className="hidden sm:inline">Anterior</span>
            </button>

            {many && (
              <div className="hidden gap-2 md:flex" role="group" aria-label="Miniaturas">
                {state.images.map((thumb, index) => (
                  <button
                    key={thumb.src}
                    type="button"
                    onClick={() => setState({ ...state, index })}
                    aria-label={`Ver imagen ${index + 1}`}
                    aria-current={index === state.index ? "true" : undefined}
                    className={clsx(
                      "relative h-10 w-16 overflow-hidden border transition-[opacity,border-color] duration-500",
                      index === state.index
                        ? "border-accent opacity-100"
                        : "border-transparent opacity-45 hover:opacity-80",
                    )}
                  >
                    <Image src={thumb.src} alt="" fill sizes="64px" quality={70} className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => step(1)}
              disabled={!many}
              aria-label="Imagen siguiente"
              className="flex h-11 items-center gap-3 text-bone/80 transition-colors hover:text-bone disabled:invisible caps"
            >
              <span className="hidden sm:inline">Siguiente</span>
              <ArrowRight strokeWidth={1.25} className="size-4" />
            </button>
          </div>
        </div>
      )}
    </GalleryContext.Provider>
  );
}

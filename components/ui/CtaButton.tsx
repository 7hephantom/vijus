"use client";

import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScroll";

type CtaButtonProps = {
  /** Link target. Leave out and pass onClick to render a button instead. */
  href?: string;
  label?: string;
  className?: string;
  /** Opens the link in a new tab (WhatsApp, Behance…). */
  external?: boolean;
  onClick?: () => void;
};

const SHELL =
  "group relative inline-flex items-center gap-4 overflow-hidden rounded-none border border-bone/30 px-7 py-[1.05rem] text-bone caps transition-[color,border-color] duration-500 ease-expo hover:border-bone hover:text-carbon";

function Inner({ label }: { label: string }) {
  return (
    <>
      <span
        aria-hidden
        className="absolute inset-0 origin-bottom scale-y-0 bg-bone transition-transform duration-700 ease-expo group-hover:scale-y-100"
      />
      <span aria-hidden className="relative size-[5px] bg-accent" />
      <span className="relative">{label}</span>
      <span aria-hidden className="relative block size-3.5 overflow-hidden">
        <ArrowUpRight
          strokeWidth={1.25}
          className="absolute inset-0 size-3.5 transition-transform duration-500 ease-expo group-hover:translate-x-full group-hover:-translate-y-full"
        />
        <ArrowUpRight
          strokeWidth={1.25}
          className="absolute inset-0 size-3.5 -translate-x-full translate-y-full transition-transform duration-500 ease-expo group-hover:translate-x-0 group-hover:translate-y-0"
        />
      </span>
    </>
  );
}

/** Thin-bordered editorial CTA. Fill wipes up on hover; in-page anchors scroll through Lenis. */
export default function CtaButton({
  href,
  label = "Cotiza tu proyecto",
  className,
  external,
  onClick,
}: CtaButtonProps) {
  const { scrollTo } = useSmoothScroll();

  if (!href && onClick) {
    return (
      <button type="button" onClick={onClick} className={clsx(SHELL, className)}>
        <Inner label={label} />
      </button>
    );
  }

  const target = href ?? "#contacto";
  const onAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!target.startsWith("#")) return;
    event.preventDefault();
    scrollTo(target);
  };

  return (
    <a
      href={target}
      onClick={onAnchorClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={clsx(SHELL, className)}
    >
      <Inner label={label} />
    </a>
  );
}

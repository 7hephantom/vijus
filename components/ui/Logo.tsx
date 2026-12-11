import clsx from "clsx";

/** Wireframe cube with its top face filled: the plan the volume grows from. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden className={clsx("size-7", className)}>
      <path d="M16 2.5 28 9.25 16 16 4 9.25Z" fill="#6474FF" />
      <path
        d="M16 2.5 28 9.25v13.5L16 29.5 4 22.75V9.25ZM4 9.25 16 16l12-6.75M16 16v13.5"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-3.5", className)}>
      <LogoMark />
      <span className="font-sans text-[0.8125rem] font-medium uppercase tracking-[0.45em] [margin-right:-0.45em]">
        <span className="hidden sm:inline">Victor Rumbo</span>
        <span className="sm:hidden">VR</span>
      </span>
    </span>
  );
}

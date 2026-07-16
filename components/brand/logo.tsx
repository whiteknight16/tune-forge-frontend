import { cn } from "@/lib/utils";

/**
 * TuneForge mark: a tuning fork (tune) struck with a spark (forge).
 * Strokes use currentColor so the mark inherits its context; only the spark
 * carries brand color, which keeps it legible at favicon sizes.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      <path
        d="M6.5 3.5v6a4.5 4.5 0 0 0 9 0v-6"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M11 14v7"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M19 2.6l.78 1.62L21.4 5l-1.62.78L19 7.4l-.78-1.62L16.6 5l1.62-.78z"
        className="fill-brand-to"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark className="size-6 text-primary" />
      <span className="font-display text-lg font-bold tracking-tight">
        TuneForge
      </span>
    </span>
  );
}

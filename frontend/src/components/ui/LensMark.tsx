import { cn } from "@/lib/utils";

interface LensMarkProps {
  className?: string;
}

/**
 * The brand signature: a hairline outline of a lens pair and bridge,
 * drawn as a single continuous stroke. Used in the header logo mark,
 * category icons, and as a quiet background motif. Keep usage to one
 * accent colour and let whitespace do the rest.
 */
export function LensMark({ className }: LensMarkProps) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      className={cn("h-6 w-auto", className)}
      aria-hidden="true"
    >
      <circle cx="16" cy="14" r="12.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="48" cy="14" r="12.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M28.5 11.5C30.5 9 33.5 9 35.5 11.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3.5 12C2 12 1 13 1 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M60.5 12C62 12 63 13 63 14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

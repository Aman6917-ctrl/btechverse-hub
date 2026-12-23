import { cn } from "@/lib/utils";

/** Btechverse mark: a solid geometric lowercase "b". */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0.1 3 28.8 28.8" aria-hidden className={cn("h-8 w-8 shrink-0 fill-primary", className)}>
      <path fillRule="evenodd" d="M5 3h7v10.1A9.5 9.5 0 1 1 5 22.3zM16 18.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
    </svg>
  );
}

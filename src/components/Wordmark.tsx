import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

export function Wordmark({
  tone = "navy",
  className,
}: {
  tone?: "navy" | "light";
  className?: string;
}) {
  return (
    <Link
      to="/"
      aria-label="Masterminds Africa home"
      className={cn("group inline-flex flex-col leading-none", className)}
    >
      <span
        className={cn(
          "text-[0.95rem] font-extrabold tracking-[0.18em] sm:text-base",
          tone === "navy" ? "text-navy" : "text-white",
        )}
      >
        MASTERMINDS
      </span>
      <span className="mt-1 flex items-center gap-2">
        <span className="h-[2px] w-8 bg-brand-red transition-all duration-300 group-hover:w-12" />
        <span
          className={cn(
            "text-[0.6rem] font-bold tracking-[0.4em]",
            tone === "navy" ? "text-muted-foreground" : "text-white/70",
          )}
        >
          AFRICA
        </span>
      </span>
    </Link>
  );
}

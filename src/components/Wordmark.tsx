import { Link } from "@tanstack/react-router";
import { Brandmark } from "@/components/Brandmark";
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
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <Brandmark
        invert={tone === "light"}
        className="size-9 shrink-0 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]"
      />
      <span className="inline-flex flex-col leading-none">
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
      </span>
    </Link>
  );
}

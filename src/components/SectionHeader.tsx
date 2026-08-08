import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p
        className={cn(
          "eyebrow",
          align === "center" && "justify-center",
          tone === "dark" && "text-brand-red",
        )}
      >
        {index ? <span className={tone === "dark" ? "text-white/40" : "text-muted-foreground"}>{index} /</span> : null}
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-[2.15rem] font-extrabold sm:text-5xl lg:text-[3.5rem]",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg",
            tone === "dark" ? "text-white/70" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

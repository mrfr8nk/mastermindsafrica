import emblem from "@/assets/mm-emblem.png.asset.json";
import { cn } from "@/lib/utils";

/** The Masterminds cap-and-books emblem, as used on official flyers. */
export function Brandmark({
  className,
  invert = false,
}: {
  className?: string;
  invert?: boolean;
}) {
  return (
    <img
      src={emblem.url}
      alt=""
      aria-hidden="true"
      loading="lazy"
      width={816}
      height={816}
      className={cn(
        "size-10 object-contain transition-transform duration-500",
        invert && "brightness-0 invert",
        className,
      )}
    />
  );
}

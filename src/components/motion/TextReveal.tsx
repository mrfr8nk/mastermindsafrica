import { useEffect, useRef, useState, type ElementType } from "react";
import { cn } from "@/lib/utils";

/** Reveals a headline word by word as it enters the viewport. */
export function TextReveal({
  text,
  as: Tag = "h2",
  className,
  step = 55,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  step?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <Tag ref={ref} className={cn("word-reveal", className)} data-shown={shown ? "true" : "false"}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="word-reveal-word">
          <span style={{ transitionDelay: `${i * step}ms` }}>{word}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}

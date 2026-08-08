import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Anim = "up" | "down" | "left" | "right" | "zoom" | "fade" | "clip";

export function Reveal({
  children,
  as: Tag = "div",
  anim = "up",
  delay = 0,
  className,
  once = true,
}: {
  children: ReactNode;
  as?: ElementType;
  anim?: Anim;
  delay?: number;
  className?: string;
  once?: boolean;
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
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            if (once) io.unobserve(e.target);
          } else if (!once) {
            setShown(false);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      data-anim={anim}
      data-shown={shown ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}

/** Wraps a list so children stagger in one after another. */
export function RevealGroup({
  children,
  className,
  step = 90,
  anim = "up",
}: {
  children: ReactNode[];
  className?: string;
  step?: number;
  anim?: Anim;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} anim={anim} delay={i * step}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}

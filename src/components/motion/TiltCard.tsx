import { useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Card that tilts subtly toward the pointer. */
export function TiltCard({
  children,
  className,
  max = 6,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<string>("");

  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        setStyle(`perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateY(-4px)`);
      }}
      onMouseLeave={() => setStyle("")}
      style={{ transform: style || undefined }}
      className={cn("transition-transform duration-300 ease-out will-change-transform", className)}
    >
      {children}
    </div>
  );
}

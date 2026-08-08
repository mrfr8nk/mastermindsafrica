import type { ComponentProps, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full text-sm font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-red disabled:opacity-60";

const sizes = {
  md: "h-11 px-6",
  lg: "h-13 px-7 text-[0.95rem]",
};

const variants = {
  red: "bg-brand-red text-white hover:bg-brand-red/90 hover:shadow-lift",
  navy: "bg-navy text-white hover:bg-navy-soft hover:shadow-lift",
  outline: "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-navy hover:text-white",
  ghostLight: "border border-white/25 text-white hover:border-white hover:bg-white hover:text-navy",
};

interface CommonProps {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
}

function Inner({ children, withArrow }: { children: ReactNode; withArrow?: boolean | undefined }) {
  return (
    <>
      {children}
      {withArrow ? (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
      ) : null}
    </>
  );
}

export function ActionButton({
  variant = "red",
  size = "md",
  withArrow,
  className,
  children,
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button className={cn(base, sizes[size], variants[variant], className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </button>
  );
}

export function ActionLink({
  variant = "red",
  size = "md",
  withArrow,
  className,
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={cn(base, sizes[size], variants[variant], className)} {...props}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </Link>
  );
}

export function TextArrowLink({
  className,
  children,
  ...props
}: { children: ReactNode; className?: string } & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-brand-red",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

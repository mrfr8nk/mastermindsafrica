import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { ActionLink } from "@/components/Action";
import { RegisterDialog } from "@/components/RegisterDialog";
import { ScrollProgress } from "@/components/ScrollProgress";
import { cn } from "@/lib/utils";

const links = [
  { to: "/about", label: "About" },
  { to: "/competitions", label: "Competitions" },
  { to: "/events", label: "Events" },
  { to: "/results", label: "Results" },
  { to: "/news", label: "News" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border bg-white/85 backdrop-blur-xl"
          : "border-transparent bg-white",
      )}
    >
      <div className="container-wide flex h-18 items-center justify-between gap-4 py-3">
        <Wordmark />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ "data-active": "true" }}
              className="group relative rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-navy data-[active=true]:text-navy"
            >
              {l.label}
              <span className="absolute inset-x-4 -bottom-0.5 h-[2px] scale-x-0 bg-brand-red transition-transform duration-200 group-hover:scale-x-100 group-data-[active=true]:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <RegisterDialog>
            <button className="group inline-flex h-11 items-center gap-2 rounded-full bg-brand-red px-6 text-sm font-bold text-white transition-all duration-200 hover:bg-brand-red/90 hover:shadow-lift">
              Register
            </button>
          </RegisterDialog>
          <ActionLink to="/contact" variant="outline">
            Get Involved
          </ActionLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-11 items-center justify-center rounded-full border border-border text-navy transition-colors hover:bg-secondary lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <ScrollProgress />


      {open ? (
        <div className="border-t border-border bg-white lg:hidden">
          <nav aria-label="Mobile" className="container-wide flex flex-col py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                activeProps={{ "data-active": "true" }}
                className="border-b border-border/70 py-4 text-lg font-bold text-navy data-[active=true]:text-brand-red"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-5 flex flex-col gap-3 pb-4">
              <RegisterDialog>
                <button className="inline-flex h-12 w-full items-center justify-center rounded-full bg-brand-red text-sm font-bold text-white">
                  Register
                </button>
              </RegisterDialog>
              <ActionLink
                to="/contact"
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Get Involved
              </ActionLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

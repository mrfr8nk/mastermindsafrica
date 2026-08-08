import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/Wordmark";
import { Brandmark } from "@/components/Brandmark";
import { BRAND } from "@/data/site";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "About", to: "/about" },
      { label: "Competitions", to: "/competitions" },
      { label: "Events", to: "/events" },
      { label: "Results", to: "/results" },
      { label: "News", to: "/news" },
    ],
  },
  {
    title: "Participate",
    links: [
      { label: "Students", to: "/competitions" },
      { label: "Schools", to: "/register" },
      { label: "Teachers", to: "/register" },
      { label: "Partners", to: "/contact" },
    ],
  },
  {
    title: "Organisation",
    links: [
      { label: "Our Story", to: "/about" },
      { label: "Mission", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "FAQs", to: "/faq" },
    ],
  },
] as const;

const social = ["Instagram", "Facebook", "X", "LinkedIn", "YouTube"];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 grid-bg-dark opacity-40" aria-hidden="true" />
      <Brandmark
        invert
        className="pointer-events-none absolute -right-10 -bottom-10 size-64 opacity-[0.06]"
      />
      <div className="container-wide relative py-16 lg:py-20">

        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Wordmark tone="light" />
            <p className="mt-6 max-w-xs text-lg font-bold text-white">{BRAND.statement}</p>
            <p className="mt-2 text-sm text-white/60">
              Established {BRAND.founded}. Built for the future.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[0.65rem] font-extrabold tracking-[0.22em] text-brand-red uppercase">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        to={l.to}
                        className="text-sm text-white/70 transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h3 className="text-[0.65rem] font-extrabold tracking-[0.22em] text-brand-red uppercase">
                Follow
              </h3>
              <ul className="mt-5 space-y-3">
                {social.map((s) => (
                  <li key={s}>
                    <span className="text-sm text-white/70">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Masterminds Africa · Established 2024</p>
          <p className="flex gap-6">
            <span>Privacy Policy</span>
            <span>Terms &amp; Conditions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

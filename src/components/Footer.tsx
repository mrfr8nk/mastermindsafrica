import { Link } from "@tanstack/react-router";
import { Wordmark } from "@/components/Wordmark";
import { Brandmark } from "@/components/Brandmark";
import { useSiteSettings } from "@/hooks/useContent";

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

const socialKeys = [
  { key: "instagram", label: "Instagram" },
  { key: "facebook", label: "Facebook" },
  { key: "twitter", label: "X" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "youtube", label: "YouTube" },
] as const;

export function Footer() {
  const settings = useSiteSettings();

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
            <p className="mt-6 max-w-xs text-lg font-bold text-white">{settings.statement}</p>
            <p className="mt-2 text-sm text-white/60">
              Established {settings.founded}. Built for the future.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-white/70">
              <li>
                <a href={`mailto:${settings.email}`} className="transition-colors hover:text-white">
                  {settings.email}
                </a>
              </li>
              {settings.phone ? (
                <li>
                  <a href={`tel:${settings.phone}`} className="transition-colors hover:text-white">
                    {settings.phone}
                  </a>
                </li>
              ) : null}
              {settings.address || settings.city ? (
                <li>{[settings.address, settings.city, settings.country].filter(Boolean).join(", ")}</li>
              ) : null}
            </ul>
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
                {socialKeys.map((s) => {
                  const href = settings[s.key];
                  return (
                    <li key={s.key}>
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-white/70 transition-colors hover:text-white"
                        >
                          {s.label}
                        </a>
                      ) : (
                        <span className="text-sm text-white/40">{s.label}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{`© 2026 ${settings.brand_name} · Established ${settings.founded}`}</p>
          <p className="flex gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/auth" className="transition-colors hover:text-white">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

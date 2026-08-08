import { countries } from "@/data/site";
import { AFRICA_VIEWBOX, africaPaths, africaPoints } from "@/data/africa-geo";
import { Reveal } from "@/components/Reveal";

export function AfricaMap() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <Reveal anim="zoom">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-4 sm:p-8">
          <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
          <svg
            viewBox={AFRICA_VIEWBOX}
            className="relative mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label="Map of Africa with example participating countries marked"
          >
            <g>
              {africaPaths.map((c, i) => (
                <path
                  key={c.name}
                  d={c.d}
                  fill="var(--surface)"
                  stroke="var(--navy)"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  className="[transition:fill_.35s_ease] hover:fill-[var(--brand-red-soft)]"
                  style={{
                    animation: `rise-in .6s cubic-bezier(.22,1,.36,1) both`,
                    animationDelay: `${(i % 12) * 45}ms`,
                  }}
                >
                  <title>{c.name}</title>
                </path>
              ))}
            </g>

            <g
              stroke="var(--brand-red)"
              strokeOpacity="0.5"
              strokeWidth="1.6"
              fill="none"
              strokeDasharray="6 8"
            >
              {countries.slice(0, 7).map((c, i) => {
                const a = africaPoints[c.name];
                const b = africaPoints[countries[(i + 1) % 7]!.name];
                if (!a || !b) return null;
                return (
                  <line
                    key={c.code}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    style={{
                      strokeDashoffset: 400,
                      strokeDasharray: 400,
                      animation: `draw-line 1.6s ease-out ${i * 180 + 400}ms forwards`,
                    }}
                  />
                );
              })}
            </g>

            {countries.map((c, i) => {
              const p = africaPoints[c.name];
              if (!p) return null;
              return (
                <g key={c.code}>
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="6"
                    fill="var(--brand-red)"
                    style={{
                      transformOrigin: `${p.x}px ${p.y}px`,
                      animation: `dot-ping 3s ease-out ${i * 220}ms infinite`,
                    }}
                  />
                  <circle cx={p.x} cy={p.y} r="5.5" fill="var(--brand-red)" />
                  <circle cx={p.x} cy={p.y} r="2" fill="#fff" />
                  <title>{c.name}</title>
                </g>
              );
            })}
          </svg>
        </div>
      </Reveal>

      <div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {countries.map((c, i) => (
            <Reveal key={c.code} as="li" anim="right" delay={i * 55}>
              <span className="flex items-center gap-2.5 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-soft">
                <span className="size-2 shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
                <span className="truncate">{c.name}</span>
              </span>
            </Reveal>
          ))}
        </ul>
        <p className="mt-5 text-xs text-muted-foreground">
          Countries listed are examples of our intended footprint. Locations are marked as active
          only once participation is confirmed.
        </p>
      </div>
    </div>
  );
}

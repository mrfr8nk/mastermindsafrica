import { countries } from "@/data/site";

export function AfricaMap() {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-6">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
        <div className="relative aspect-[4/5] w-full">
          <svg
            viewBox="0 0 100 125"
            className="size-full"
            role="img"
            aria-label="Outline map of Africa with example participating locations marked"
          >
            <path
              d="M44 5c8 0 14 3 20 7 6 4 11 5 15 10 4 6 1 12-2 17-3 5-3 9-2 14 1 6 4 10 3 16-1 7-6 10-9 16-3 6-3 12-6 18-3 6-10 10-16 9-7-1-10-9-13-15-3-7-8-12-13-17-5-6-11-12-14-19-3-7-2-15-1-23 1-9 2-18 7-25 6-8 15-8 31-8z"
              fill="var(--surface)"
              stroke="var(--navy)"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
            <g stroke="var(--brand-red)" strokeOpacity="0.45" strokeWidth="0.35" fill="none">
              {countries.slice(0, 8).map((c, i) => {
                const next = countries[(i + 1) % 8]!;
                return (
                  <line
                    key={c.code}
                    x1={c.x}
                    y1={c.y}
                    x2={next.x}
                    y2={next.y}
                    strokeDasharray="1.5 2"
                  />
                );
              })}
            </g>
            {countries.map((c, i) => (
              <g key={c.code}>
                <circle cx={c.x} cy={c.y} r="1.1" fill="var(--brand-red)" />
                <circle cx={c.x} cy={c.y} r="1.1" fill="var(--brand-red)" opacity="0.4">
                  <animate
                    attributeName="r"
                    values="1.1;4"
                    dur="3s"
                    begin={`${i * 0.25}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.4;0"
                    dur="3s"
                    begin={`${i * 0.25}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {countries.map((c) => (
            <li
              key={c.code}
              className="flex items-center gap-2.5 rounded-2xl border border-border bg-white px-4 py-3 text-sm font-bold text-navy transition-colors hover:border-navy/25"
            >
              <span className="size-2 shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
              <span className="truncate">{c.name}</span>
            </li>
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

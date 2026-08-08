import { ArrowRight, Brain, Sparkles, Trophy } from "lucide-react";
import { ActionLink } from "@/components/Action";
import { RegisterDialog } from "@/components/RegisterDialog";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div className="absolute inset-0 grid-bg opacity-80" aria-hidden="true" />
      <div
        className="absolute top-24 -left-24 size-72 rounded-full bg-brand-red/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-wide relative grid items-center gap-16 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <div className="rise-in">
          <p className="eyebrow">
            <span className="size-1.5 rounded-full bg-brand-red" /> Established 2024
          </p>
          <h1 className="mt-6 text-[2.6rem] leading-[0.98] font-extrabold text-navy sm:text-6xl lg:text-[5.4rem]">
            WHERE GREAT
            <br />
            MINDS MEET.
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-extrabold tracking-tight text-brand-red sm:text-xl">
            <span>Think.</span>
            <span className="h-4 w-px bg-border" aria-hidden="true" />
            <span>Compete.</span>
            <span className="h-4 w-px bg-border" aria-hidden="true" />
            <span>Lead.</span>
          </p>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            Masterminds Africa creates platforms where young people challenge ideas, showcase
            knowledge, build confidence and discover their potential.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ActionLink to="/competitions" variant="red" size="lg" withArrow className="w-full sm:w-auto">
              Explore Competitions
            </ActionLink>
            <RegisterDialog>
              <button className="inline-flex h-13 w-full items-center justify-center rounded-full border border-navy/20 bg-white px-7 text-[0.95rem] font-bold text-navy transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white sm:w-auto">
                Register Your School
              </button>
            </RegisterDialog>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Building Africa&apos;s next generation of thinkers and leaders.
          </p>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-border bg-surface">
        <div className="absolute inset-0 grid-bg opacity-70" aria-hidden="true" />
        <svg
          viewBox="0 0 400 400"
          className="absolute inset-0 size-full"
          role="img"
          aria-label="Abstract map of Africa with connected competition nodes"
        >
          <path
            d="M180 22c30 0 52 10 74 22 20 11 38 16 48 32 9 15 2 33-6 47-8 13-9 24-6 38 4 16 12 27 8 44-4 18-19 27-27 43-8 15-8 33-16 48-9 16-27 27-45 24-19-4-28-24-36-41-9-18-22-31-35-46-14-17-30-32-38-52-8-19-6-41-4-62 3-24 5-49 20-68 17-21 41-29 63-29z"
            fill="none"
            stroke="var(--navy)"
            strokeOpacity="0.28"
            strokeWidth="1.5"
          />
          <path
            d="M180 22c30 0 52 10 74 22 20 11 38 16 48 32 9 15 2 33-6 47-8 13-9 24-6 38 4 16 12 27 8 44-4 18-19 27-27 43-8 15-8 33-16 48-9 16-27 27-45 24-19-4-28-24-36-41-9-18-22-31-35-46-14-17-30-32-38-52-8-19-6-41-4-62 3-24 5-49 20-68 17-21 41-29 63-29z"
            fill="var(--navy)"
            fillOpacity="0.03"
          />
          <g stroke="var(--brand-red)" strokeOpacity="0.5" strokeWidth="1" fill="none">
            <path d="M150 120 L230 170" strokeDasharray="4 6" />
            <path d="M230 170 L185 260" strokeDasharray="4 6" />
            <path d="M150 120 L185 260" strokeDasharray="4 6" />
            <path d="M230 170 L265 110" strokeDasharray="4 6" />
          </g>
          {[
            [150, 120],
            [230, 170],
            [185, 260],
            [265, 110],
            [140, 205],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="4" fill="var(--brand-red)" />
              <circle cx={cx} cy={cy} r="4" fill="var(--brand-red)" opacity="0.35">
                <animate attributeName="r" values="4;14" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.35;0" dur="3s" repeatCount="indefinite" />
              </circle>
            </g>
          ))}
        </svg>
      </div>

      <div className="float-soft absolute -top-6 -left-2 w-52 rounded-2xl border border-border bg-white p-4 shadow-soft sm:-left-8">
        <div className="flex items-center justify-between">
          <p className="text-[0.58rem] font-extrabold tracking-[0.18em] text-navy uppercase">
            Masterminds Africa
          </p>
          <span className="text-[0.58rem] font-extrabold text-brand-red">2024 →</span>
        </div>
        <div className="mt-3 space-y-1.5">
          {["Ideas", "Knowledge", "Leadership"].map((t) => (
            <p key={t} className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Sparkles className="size-3 text-brand-red" aria-hidden="true" />
              {t}
            </p>
          ))}
        </div>
      </div>

      <div
        className="float-soft absolute -right-2 bottom-16 w-56 rounded-2xl border border-border bg-white p-4 shadow-soft sm:-right-6"
        style={{ animationDelay: "1.2s" }}
      >
        <p className="text-[0.58rem] font-extrabold tracking-[0.18em] text-muted-foreground uppercase">
          Next Event
        </p>
        <p className="mt-1 flex items-center gap-2 text-base font-extrabold text-navy">
          <Trophy className="size-4 text-brand-red" aria-hidden="true" />
          Quiz Championship
        </p>
        <p className="mt-3 flex items-center gap-1.5 text-xs font-extrabold text-brand-red">
          REGISTER <ArrowRight className="size-3" aria-hidden="true" />
        </p>
      </div>

      <div
        className="float-soft absolute -bottom-6 left-6 rounded-2xl bg-navy px-5 py-4 text-white shadow-lift"
        style={{ animationDelay: "0.6s" }}
      >
        <Brain className="size-4 text-brand-red" aria-hidden="true" />
        <p className="mt-2 text-[0.6rem] leading-relaxed font-extrabold tracking-[0.22em]">
          THINK
          <br />
          COMPETE
          <br />
          LEAD
        </p>
      </div>
    </div>
  );
}

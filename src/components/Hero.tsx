import { ArrowRight, Sparkles, Trophy } from "lucide-react";
import { ActionLink } from "@/components/Action";
import { RegisterDialog } from "@/components/RegisterDialog";
import { Brandmark } from "@/components/Brandmark";
import quiz from "@/assets/learners-quiz.jpg.asset.json";
import quiz from "@/assets/learners-quiz.jpg.asset.json";
import debate from "@/assets/learners-debate.jpg.asset.json";
import celebrate from "@/assets/learners-celebrate.jpg.asset.json";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-white">
      <div className="absolute inset-0 grid-bg opacity-80" aria-hidden="true" />
      <div
        className="absolute top-24 -left-24 size-72 rounded-full bg-brand-red/5 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-wide relative grid items-center gap-16 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <div>
          <p className="eyebrow rise-in" style={{ animationDelay: "0.05s" }}>
            <span className="size-1.5 rounded-full bg-brand-red" /> Established 2025
          </p>
          <h1 className="mt-6 text-[2.6rem] leading-[0.98] font-extrabold text-navy sm:text-6xl lg:text-[5.4rem]">
            <span className="hero-line" style={{ animationDelay: "0.15s" }}>
              WHERE GREAT
            </span>
            <span className="hero-line" style={{ animationDelay: "0.3s" }}>
              MINDS MEET.
            </span>
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-extrabold tracking-tight text-brand-red sm:text-xl">
            {["Think.", "Compete.", "Lead."].map((word, i) => (
              <span key={word} className="flex items-center gap-x-3">
                {i > 0 && (
                  <span
                    className="rise-in h-4 w-px bg-border"
                    style={{ animationDelay: `${0.45 + i * 0.12}s` }}
                    aria-hidden="true"
                  />
                )}
                <span className="rise-in" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
                  {word}
                </span>
              </span>
            ))}
          </p>
          <p
            className="rise-in mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
            style={{ animationDelay: "0.85s" }}
          >
            Masterminds Africa creates platforms where young people challenge ideas, showcase
            knowledge, build confidence and discover their potential.
          </p>

          <div
            className="rise-in mt-10 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "1s" }}
          >
            <ActionLink to="/competitions" variant="red" size="lg" withArrow className="w-full sm:w-auto">
              Explore Competitions
            </ActionLink>
            <RegisterDialog>
              <button className="inline-flex h-13 w-full items-center justify-center rounded-full border border-navy/20 bg-white px-7 text-[0.95rem] font-bold text-navy transition-all duration-200 hover:border-navy hover:bg-navy hover:text-white sm:w-auto">
                Register Your School
              </button>
            </RegisterDialog>
          </div>

          <p
            className="rise-in mt-8 text-sm text-muted-foreground"
            style={{ animationDelay: "1.15s" }}
          >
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
      <div className="grid grid-cols-5 grid-rows-5 gap-3 sm:gap-4">
        <figure
          className="photo-frame hero-tile col-span-3 row-span-3 overflow-hidden rounded-[1.75rem] border border-border shadow-soft"
          style={{ animationDelay: "0.2s" }}
        >
          <img
            src={quiz.url}
            alt="Students answering questions on a quiz competition stage"
            width={1280}
            height={960}
            className="ken-burns size-full object-cover"
          />
        </figure>
        <figure
          className="photo-frame hero-tile col-span-2 row-span-2 overflow-hidden rounded-[1.5rem] border border-border shadow-soft"
          style={{ animationDelay: "0.38s" }}
        >
          <img
            src={debate.url}
            alt="A student speaking at a podium during a debate round"
            width={1280}
            height={960}
            loading="lazy"
            className="ken-burns size-full object-cover"
          />
        </figure>
        <figure
          className="photo-frame hero-tile col-span-2 col-start-4 row-span-3 row-start-3 overflow-hidden rounded-[1.5rem] border border-border shadow-soft"
          style={{ animationDelay: "0.56s" }}
        >
          <img
            src={celebrate.url}
            alt="Students celebrating with a trophy after a competition"
            width={1280}
            height={960}
            loading="lazy"
            className="ken-burns size-full object-cover"
          />
        </figure>
        <div
          className="hero-tile col-span-3 row-start-4 row-span-2 flex flex-col justify-center rounded-[1.5rem] bg-navy px-6 py-5 text-white shadow-lift"
          style={{ animationDelay: "0.74s" }}
        >
          <Brandmark invert className="size-9" />
          <p className="mt-3 text-[0.62rem] leading-relaxed font-extrabold tracking-[0.26em]">
            THINK · COMPETE · LEAD
          </p>
        </div>

      </div>

      <div className="hero-pop absolute -top-6 -left-3 hidden sm:block" style={{ animationDelay: "0.95s" }}>
        <div className="float-soft w-52 rounded-2xl border border-border bg-white p-4 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="text-[0.58rem] font-extrabold tracking-[0.18em] text-navy uppercase">
              Masterminds Africa
            </p>
            <span className="text-[0.58rem] font-extrabold text-brand-red">2026 →</span>
          </div>
          <div className="mt-3 space-y-1.5">
            {["Ideas", "Knowledge", "Leadership"].map((t, i) => (
              <p
                key={t}
                className="rise-in flex items-center gap-2 text-xs font-semibold text-muted-foreground"
                style={{ animationDelay: `${1.1 + i * 0.1}s` }}
              >
                <Sparkles className="size-3 text-brand-red" aria-hidden="true" />
                {t}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div
        className="hero-pop absolute -right-3 -bottom-8 hidden sm:block"
        style={{ animationDelay: "1.15s" }}
      >
        <div
          className="float-soft w-56 rounded-2xl border border-border bg-white p-4 shadow-lift"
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
      </div>

    </div>
  );
}

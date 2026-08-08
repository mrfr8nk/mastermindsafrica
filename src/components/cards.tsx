import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Quote } from "lucide-react";
import { DynamicIcon } from "@/components/DynamicIcon";
import type { Competition, ImpactStat, MMEvent, NewsArticle, Testimonial } from "@/types";
import { cn } from "@/lib/utils";

export function CompetitionCard({ competition }: { competition: Competition }) {
  return (
    <Link
      to="/competitions/$slug"
      params={{ slug: competition.slug }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:shadow-lift"
    >
      <span className="absolute inset-x-0 top-0 h-[3px] scale-x-0 bg-brand-red transition-transform duration-300 group-hover:scale-x-100" />
      <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-navy transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand-red-soft group-hover:text-brand-red">
        <DynamicIcon name={competition.icon} className="size-6" />
      </span>
      <h3 className="mt-6 text-2xl font-extrabold text-navy">{competition.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {competition.description}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors group-hover:text-brand-red">
        Explore {competition.name}
        <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

export function EventCard({ event }: { event: MMEvent }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-navy/25 hover:shadow-lift">
      <div className="flex items-start gap-5 border-b border-border p-6">
        <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-navy text-white">
          <span className="text-[0.6rem] font-extrabold tracking-[0.18em] text-white/60">
            {event.month}
          </span>
          <span className="text-xl leading-none font-extrabold">{event.day}</span>
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-xl font-extrabold text-navy">{event.title}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {event.city}, {event.country}
            </span>
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-muted-foreground">{event.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.14em] text-navy uppercase">
            {event.competitionLabel}
          </span>
          <span
            className={cn(
              "rounded-full px-3 py-1 text-[0.65rem] font-extrabold tracking-[0.14em] uppercase",
              event.status === "Registration Open"
                ? "bg-brand-red-soft text-brand-red"
                : "bg-secondary text-muted-foreground",
            )}
          >
            {event.status}
          </span>
        </div>
        <Link
          to="/events/$slug"
          params={{ slug: event.slug }}
          className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-brand-red"
        >
          View Event
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Link
      to="/news/$slug"
      params={{ slug: article.slug }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-navy">
        <div className="absolute inset-0 grid-bg-dark opacity-60" aria-hidden="true" />
        <div
          className="absolute -right-10 -bottom-12 size-44 rounded-full bg-brand-red/25 blur-2xl"
          aria-hidden="true"
        />
        <span className="absolute top-5 left-5 rounded-full bg-white/10 px-3 py-1 text-[0.6rem] font-extrabold tracking-[0.18em] text-white uppercase backdrop-blur">
          {article.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {article.date} · {article.readingTime}
        </p>
        <h3 className="mt-3 text-xl font-extrabold text-navy">{article.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">{article.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors group-hover:text-brand-red">
          Read story
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-border bg-white p-8">
      <Quote className="size-7 text-brand-red" aria-hidden="true" />
      <blockquote className="mt-5 flex-1 text-lg leading-relaxed font-semibold text-navy">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-7 border-t border-border pt-5">
        <p className="text-sm font-extrabold text-navy">{testimonial.name}</p>
        <p className="text-xs text-muted-foreground">
          {testimonial.role} · {testimonial.organisation}
        </p>
        <p className="mt-2 text-[0.6rem] font-extrabold tracking-[0.18em] text-muted-foreground/70 uppercase">
          Placeholder — to be replaced
        </p>
      </figcaption>
    </figure>
  );
}

export function StatCard({ stat }: { stat: ImpactStat }) {
  return (
    <div className="rounded-3xl border border-border bg-white p-6">
      <p className="text-3xl font-extrabold text-navy sm:text-4xl">{stat.value}</p>
      <p className="mt-2 text-xs font-extrabold tracking-[0.16em] text-brand-red uppercase">
        {stat.label}
      </p>
      {stat.note ? <p className="mt-2 text-xs text-muted-foreground">{stat.note}</p> : null}
    </div>
  );
}

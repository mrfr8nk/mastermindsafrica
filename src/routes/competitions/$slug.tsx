import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { ActionLink } from "@/components/Action";
import { DynamicIcon } from "@/components/DynamicIcon";
import { EventCard } from "@/components/cards";
import { competitions } from "@/data/site";
import { useCompetitions, useEvents } from "@/hooks/useContent";

import type { Competition } from "@/types";

export const Route = createFileRoute("/competitions/$slug")({
  loader: ({ params }): { competition: Competition } => {
    const competition = competitions.find((c) => c.slug === params.slug);
    if (!competition) throw notFound();
    return { competition };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Competition unavailable — Masterminds Africa" }, { name: "robots", content: "noindex" }],
      };
    }
    const { competition } = loaderData;
    const title = `${competition.name} — Masterminds Africa`;
    return {
      meta: [
        { title },
        { name: "description", content: competition.description },
        { property: "og:title", content: title },
        { property: "og:description", content: competition.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/competitions/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/competitions/${params.slug}` }],
    };
  },
  component: CompetitionDetail,
});

function CompetitionDetail() {
  const { competition: fallback } = Route.useLoaderData();
  const params = Route.useParams();
  const liveCompetitions = useCompetitions();
  const liveEvents = useEvents();
  const competition = liveCompetitions.find((c) => c.slug === params.slug) ?? fallback;
  const related = liveEvents.filter((e) => e.competition === competition.slug);


  return (
    <>
      <PageHeader
        eyebrow="Competition"
        title={competition.name.toUpperCase()}
        description={competition.description}
      />

      <section className="border-b border-border py-16 lg:py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl border border-border bg-surface p-8">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-white">
              <DynamicIcon name={competition.icon} className="size-7" />
            </span>
            <p className="mt-6 text-2xl leading-snug font-extrabold text-navy">
              {competition.tagline}
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h2 className="text-[0.65rem] font-extrabold tracking-[0.22em] text-brand-red uppercase">
                Format
              </h2>
              <ul className="mt-5 space-y-3">
                {competition.format.map((f: string) => (
                  <li key={f} className="border-b border-border pb-3 text-sm font-semibold text-navy">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[0.65rem] font-extrabold tracking-[0.22em] text-brand-red uppercase">
                Skills developed
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {competition.skills.map((s: string) => (
                  <li
                    key={s}
                    className="rounded-full border border-border bg-white px-4 py-2 text-xs font-bold text-navy"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-wide">
          <h2 className="text-3xl font-extrabold text-navy">Upcoming {competition.name} events</h2>
          {related.length ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((e) => (
                <EventCard key={e.slug} event={e} />
              ))}
            </div>
          ) : (
            <p className="mt-4 text-muted-foreground">
              Dates for this competition will be published once confirmed.
            </p>
          )}
          <ActionLink to="/register" variant="red" size="lg" withArrow className="mt-10">
            Register Your School
          </ActionLink>
        </div>
      </section>
    </>
  );
}

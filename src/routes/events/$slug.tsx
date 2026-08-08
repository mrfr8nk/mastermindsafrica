import { createFileRoute, notFound } from "@tanstack/react-router";
import { CalendarDays, MapPin, Tag } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { RegisterDialog } from "@/components/RegisterDialog";
import { events } from "@/data/site";
import { useEvents } from "@/hooks/useContent";

import type { MMEvent } from "@/types";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }): { event: MMEvent } => {
    const event = events.find((e) => e.slug === params.slug);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Event unavailable — Masterminds Africa" }, { name: "robots", content: "noindex" }],
      };
    }
    const { event } = loaderData;
    const title = `${event.title} — Masterminds Africa`;
    return {
      meta: [
        { title },
        { name: "description", content: event.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: event.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/events/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/events/${params.slug}` }],
    };
  },
  component: EventDetail,
});

function EventDetail() {
  const { event: fallback } = Route.useLoaderData();
  const params = Route.useParams();
  const live = useEvents();
  const event = live.find((e) => e.slug === params.slug) ?? fallback;


  return (
    <>
      <PageHeader eyebrow={event.competitionLabel} title={event.title.toUpperCase()} description={event.summary} />
      <section className="py-16 lg:py-24">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <dl className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
            {[
              { icon: CalendarDays, k: "Date", v: `${event.day} ${event.month} ${event.year}` },
              { icon: MapPin, k: "Location", v: `${event.city}, ${event.country}` },
              { icon: Tag, k: "Status", v: event.status },
            ].map((row) => (
              <div key={row.k} className="bg-white p-7">
                <row.icon className="size-5 text-brand-red" aria-hidden="true" />
                <dt className="mt-4 text-[0.6rem] font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
                  {row.k}
                </dt>
                <dd className="mt-1 text-lg font-extrabold text-navy">{row.v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-3xl border border-border bg-navy p-8 text-white">
            <p className="text-[0.6rem] font-extrabold tracking-[0.24em] text-white/50 uppercase">
              Take part
            </p>
            <p className="mt-4 text-2xl font-extrabold">Bring your students to the stage.</p>
            <p className="mt-3 text-sm text-white/65">
              Full venue details and schedules are shared with registered schools.
            </p>
            <RegisterDialog>
              <button className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-brand-red px-7 text-sm font-bold text-white transition-colors hover:bg-brand-red/90">
                Register Your School
              </button>
            </RegisterDialog>
          </div>
        </div>
      </section>
    </>
  );
}

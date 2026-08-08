import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { EventCard } from "@/components/cards";
import { useCompetitions, useEvents } from "@/hooks/useContent";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events/")({
  head: () => ({
    meta: [
      { title: "Events & Calendar — Masterminds Africa" },
      {
        name: "description",
        content:
          "Upcoming Masterminds Africa competition dates, locations and registration status across debate, quiz, speaking, spelling, poetry and moot court.",
      },
      { property: "og:title", content: "Events & Calendar — Masterminds Africa" },
      { property: "og:description", content: "What's next on the Masterminds Africa calendar." },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: EventsPage,
});

function EventsPage() {
  const [filter, setFilter] = useState<string>("all");
  const competitions = useCompetitions();
  const events = useEvents();
  const filtered = filter === "all" ? events : events.filter((e) => e.competition === filter);

  return (
    <>
      <PageHeader
        eyebrow="Calendar"
        title="WHAT'S NEXT?"
        description="Dates, cities and registration status. Entries are confirmed by the Masterminds Africa team."
      />
      <section className="py-16 lg:py-24">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events">
            {[{ slug: "all", name: "All" }, ...competitions].map((c) => (
              <button
                key={c.slug}
                onClick={() => setFilter(c.slug)}
                aria-pressed={filter === c.slug}
                className={cn(
                  "h-10 rounded-full px-5 text-sm font-bold transition-colors",
                  filter === c.slug
                    ? "bg-navy text-white"
                    : "border border-border bg-white text-muted-foreground hover:text-navy",
                )}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((e) => (
              <EventCard key={e.slug} event={e} />
            ))}
          </div>
          {filtered.length === 0 ? (
            <p className="mt-10 text-muted-foreground">No events published for this competition yet.</p>
          ) : null}
        </div>
      </section>
    </>
  );
}

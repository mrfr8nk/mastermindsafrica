import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { CompetitionCard } from "@/components/cards";
import { useCompetitions } from "@/hooks/useContent";

export const Route = createFileRoute("/competitions/")({
  head: () => ({
    meta: [
      { title: "Competitions — Masterminds Africa" },
      {
        name: "description",
        content:
          "Debate, public speaking, quiz, spelling bee, poetry and moot court competitions for young Africans.",
      },
      { property: "og:title", content: "Competitions — Masterminds Africa" },
      {
        property: "og:description",
        content: "Six competition pathways designed to challenge knowledge, creativity and voice.",
      },
      { property: "og:url", content: "/competitions" },
    ],
    links: [{ rel: "canonical", href: "/competitions" }],
  }),
  component: CompetitionsPage,
});

function CompetitionsPage() {
  const competitions = useCompetitions();
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="The Arena"
        title="TEST YOUR MIND. FIND YOUR VOICE."
        description="Explore competitions designed to challenge knowledge, creativity, communication and strategic thinking."
      />
      <section className="py-16 lg:py-24">
        <div className="container-wide grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {competitions.map((c) => (
            <CompetitionCard key={c.slug} competition={c} />
          ))}
        </div>
      </section>
    </>
  );
}

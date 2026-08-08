import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { LeaderboardTable } from "@/components/LeaderboardTable";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Rankings & Results — Masterminds Africa" },
      {
        name: "description",
        content:
          "School, team and participant rankings from Masterminds Africa competitions. Verified results are published after each competition concludes.",
      },
      { property: "og:title", content: "Rankings & Results — Masterminds Africa" },
      { property: "og:description", content: "The Masterminds Africa rankings board." },
      { property: "og:url", content: "/results" },
    ],
    links: [{ rel: "canonical", href: "/results" }],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Results"
        title="THE RANKINGS."
        description="Schools, teams and participants ranked by points earned across competition stages."
      />
      <section className="py-16 lg:py-24">
        <div className="container-wide">
          <LeaderboardTable />
        </div>
      </section>
    </>
  );
}

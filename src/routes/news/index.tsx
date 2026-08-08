import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { NewsCard } from "@/components/cards";
import { useNews } from "@/hooks/useContent";

export const Route = createFileRoute("/news/")({
  head: () => ({
    meta: [
      { title: "News & Stories — Masterminds Africa" },
      {
        name: "description",
        content:
          "Stories from the Masterminds Africa community: preparation, performance and the students building the movement.",
      },
      { property: "og:title", content: "News & Stories — Masterminds Africa" },
      { property: "og:description", content: "From the Masterminds community." },
      { property: "og:url", content: "/news" },
    ],
    links: [{ rel: "canonical", href: "/news" }],
  }),
  component: NewsPage,
});

function NewsPage() {
  const news = useNews();
  return (
    <>
      <PageHeader
        eyebrow="News & Stories"
        title="FROM THE MASTERMINDS COMMUNITY."
        description="Features, community updates and behind-the-scenes reporting."
      />
      <section className="py-16 lg:py-24">
        <div className="container-wide grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((a) => (
            <NewsCard key={a.slug} article={a} />
          ))}
        </div>
      </section>
    </>
  );
}

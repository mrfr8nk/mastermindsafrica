import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { TextArrowLink } from "@/components/Action";
import { news } from "@/data/site";
import { useNews } from "@/hooks/useContent";

import type { NewsArticle } from "@/types";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ params }): { article: NewsArticle } => {
    const article = news.find((n) => n.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Story unavailable — Masterminds Africa" }, { name: "robots", content: "noindex" }],
      };
    }
    const { article } = loaderData;
    const title = `${article.title} — Masterminds Africa`;
    return {
      meta: [
        { title },
        { name: "description", content: article.excerpt },
        { property: "og:title", content: title },
        { property: "og:description", content: article.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/news/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/news/${params.slug}` }],
    };
  },
  component: NewsDetail,
});

function NewsDetail() {
  const { article: fallback } = Route.useLoaderData();
  const params = Route.useParams();
  const live = useNews();
  const article = live.find((n) => n.slug === params.slug) ?? fallback;


  return (
    <>
      <PageHeader eyebrow={article.category} title={article.title.toUpperCase()} description={article.excerpt} />
      <section className="py-16 lg:py-24">
        <div className="container-wide max-w-3xl">
          <p className="text-sm font-semibold text-muted-foreground">
            {article.date} · {article.readingTime}
          </p>
          <p className="mt-8 text-lg text-muted-foreground">
            This story is being written. Full coverage will be published here as competitions run
            and our community grows.
          </p>
          <TextArrowLink to="/news" className="mt-10">
            Back to all stories
          </TextArrowLink>
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Globe2, Target } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { ActionLink } from "@/components/Action";
import { PageHeader } from "@/components/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Masterminds Africa" },
      {
        name: "description",
        content:
          "Established in 2025, Masterminds Africa builds intellectual competition platforms for young Africans across debate, speaking, quiz, spelling, poetry and moot court.",
      },
      { property: "og:title", content: "Our Story — Masterminds Africa" },
      {
        property: "og:description",
        content: "A young organisation with a continental ambition. Established 2025.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader
        index="01"
        eyebrow="Our Story"
        title="A NEW GENERATION OF AFRICAN THINKERS."
        description="Established in 2025, built for the future."
      />

      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-6xl font-extrabold text-navy sm:text-7xl">2025</p>
            <p className="mt-3 text-sm font-extrabold tracking-[0.24em] text-muted-foreground uppercase">
              The Beginning
            </p>
          </div>
          <div className="space-y-5 border-l-2 border-brand-red pl-7 text-base text-muted-foreground sm:text-lg lg:pl-10">
            <p>
              In 2025, an idea began: create spaces where young people could challenge themselves,
              discover their voices and meet others who shared their ambition. That idea became
              Masterminds Africa.
            </p>
            <p>
              Young people deserve spaces where their knowledge, ideas, creativity and voices can be
              challenged and celebrated. Through competitions and intellectual experiences, we help
              participants develop confidence, critical thinking, communication skills and the
              courage to lead.
            </p>
            <p>
              Today the vision is bigger — a connected community of young African thinkers,
              communicators and future leaders.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface py-20 lg:py-24">
        <div className="container-wide grid gap-6 lg:grid-cols-2">
          {[
            {
              icon: Target,
              label: "Our Mission",
              body: "To create meaningful platforms that challenge, inspire and develop young minds.",
            },
            {
              icon: Globe2,
              label: "Our Vision",
              body: "To build a connected Africa where young people are confident to think boldly, compete fairly and lead purposefully.",
            },
          ].map((c) => (
            <div key={c.label} className="rounded-3xl border border-border bg-white p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-navy">
                <c.icon className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-6 text-[0.65rem] font-extrabold tracking-[0.22em] text-brand-red uppercase">
                {c.label}
              </p>
              <p className="mt-3 text-xl leading-snug font-extrabold text-navy sm:text-2xl">
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            eyebrow="What we believe"
            title="COMPETITION IS A CLASSROOM."
            description="Every round, motion, question and performance is an opportunity to learn something durable."
          />
          <ActionLink to="/competitions" variant="navy" size="lg" withArrow className="mt-10">
            Explore Competitions
          </ActionLink>
        </div>
      </section>
    </>
  );
}

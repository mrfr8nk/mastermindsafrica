import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQs — Masterminds Africa" },
      {
        name: "description",
        content:
          "Answers to common questions about Masterminds Africa competitions, school registration, eligibility and results.",
      },
      { property: "og:title", content: "FAQs — Masterminds Africa" },
      { property: "og:description", content: "Common questions about taking part." },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FaqPage,
});

const faqs = [
  {
    q: "What is Masterminds Africa?",
    a: "Masterminds Africa is an African youth intellectual and academic competition organisation established in 2024. We run debate, public speaking, quiz, spelling bee, poetry and moot court competitions.",
  },
  {
    q: "Who can take part?",
    a: "Students competing through their schools, and schools registering teams. Eligibility per competition is confirmed with each event announcement.",
  },
  {
    q: "How does a school register?",
    a: "Use the registration form on any page. Our team reviews each submission and responds with the next steps.",
  },
  {
    q: "Are the rankings on the site real results?",
    a: "No. Current rankings are clearly labelled placeholders. Verified results are published once competitions conclude.",
  },
  {
    q: "Which countries are active?",
    a: "The countries listed on the site are examples of our intended footprint. A location is marked active only once participation is confirmed.",
  },
];

function FaqPage() {
  return (
    <>
      <PageHeader eyebrow="FAQs" title="QUESTIONS, ANSWERED." />
      <section className="py-16 lg:py-24">
        <div className="container-wide max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-lg font-extrabold text-navy">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

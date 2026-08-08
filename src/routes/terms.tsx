import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { useSiteSettings } from "@/hooks/useContent";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Masterminds Africa" },
      {
        name: "description",
        content:
          "The terms that govern use of the Masterminds Africa website, school registrations, competition participation, conduct and results.",
      },
      { property: "og:title", content: "Terms & Conditions — Masterminds Africa" },
      {
        property: "og:description",
        content: "Rules for using this website and taking part in our competitions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  const settings = useSiteSettings();

  const sections: { title: string; body: string[] }[] = [
    {
      title: "1. Acceptance of these terms",
      body: [
        `By using this website or submitting a registration or enquiry, you agree to these terms on behalf of yourself and, where applicable, the school you represent.`,
      ],
    },
    {
      title: "2. About the competitions",
      body: [
        `${settings.brand_name} runs intellectual and academic competitions including debate, quiz, public speaking, spelling bee, poetry and moot court. Dates, venues, formats and eligibility are confirmed in each event announcement.`,
      ],
    },
    {
      title: "3. Registration",
      body: [
        "Registration is a request to take part and is only confirmed once our team responds in writing.",
        "The information you submit must be accurate and complete. We may decline or cancel a registration containing false information.",
        "Schools are responsible for the consent, supervision, travel and welfare of their participants.",
      ],
    },
    {
      title: "4. Fees",
      body: [
        "Where a competition carries a participation fee, the amount, deadline and refund terms are stated in that event's announcement. No payment is ever collected through this website unless we say so explicitly.",
      ],
    },
    {
      title: "5. Conduct",
      body: [
        "Participants, coaches and supporters must behave respectfully towards other competitors, adjudicators, staff and venues.",
        "Cheating, plagiarism, impersonation, abuse or intimidation may lead to disqualification and exclusion from future events.",
      ],
    },
    {
      title: "6. Adjudication and results",
      body: [
        "Adjudicators are appointed by us and their decisions are final unless a formal appeal process is published for that competition.",
        "Rankings shown on this site are marked clearly where they are placeholders. Verified results are published after a competition concludes and may be corrected if an error is found.",
      ],
    },
    {
      title: "7. Changes and cancellation",
      body: [
        "We may reschedule, relocate or cancel an event where circumstances require it, and will notify registered schools as soon as possible.",
      ],
    },
    {
      title: "8. Media and intellectual property",
      body: [
        "The Masterminds Africa name, emblem, wordmark and site content belong to us and may not be reproduced commercially without written permission.",
        "By taking part, schools grant us permission to publish photographs, video and results from the competitions, subject to the exclusions described in our Privacy Policy.",
      ],
    },
    {
      title: "9. Website use",
      body: [
        "You may not attempt to disrupt this website, gain unauthorised access to the administration portal, or submit misleading or abusive content through our forms.",
      ],
    },
    {
      title: "10. Limitation of liability",
      body: [
        "We take reasonable care in running our competitions and this website, but we are not liable for indirect loss, or for loss arising from information supplied by third parties or from a school's own arrangements such as travel and accommodation.",
      ],
    },
    {
      title: "11. Privacy",
      body: [
        "Personal information is handled as described in our Privacy Policy, which forms part of these terms.",
      ],
    },
    {
      title: "12. Contact",
      body: [
        `Questions about these terms can be sent to ${settings.email}${settings.phone ? ` or ${settings.phone}` : ""}.`,
      ],
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="TERMS & CONDITIONS"
        description="The rules for using this website and taking part in our competitions."
      />
      <section className="py-16 lg:py-24">
        <div className="container-wide max-w-3xl">
          <p className="text-sm font-bold tracking-[0.18em] text-muted-foreground uppercase">
            Last updated: August 2026
          </p>
          <div className="mt-10 space-y-10">
            {sections.map((s, i) => (
              <Reveal key={s.title} anim="up" delay={i * 40}>
                <h2 className="text-xl font-extrabold text-navy sm:text-2xl">{s.title}</h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 text-base text-muted-foreground">
                    {p}
                  </p>
                ))}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

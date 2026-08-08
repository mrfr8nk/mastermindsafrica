import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { useSiteSettings } from "@/hooks/useContent";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Masterminds Africa" },
      {
        name: "description",
        content:
          "How Masterminds Africa collects, uses, stores and protects personal information submitted through school registrations and contact forms.",
      },
      { property: "og:title", content: "Privacy Policy — Masterminds Africa" },
      {
        property: "og:description",
        content: "How we handle personal information from registrations and enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const settings = useSiteSettings();

  const sections: { title: string; body: string[] }[] = [
    {
      title: "1. Who we are",
      body: [
        `${settings.brand_name} is an African youth intellectual and academic competition organisation. This policy explains what personal information we collect through this website and how we use it.`,
      ],
    },
    {
      title: "2. Information we collect",
      body: [
        "School registrations: school name, country, city, school type, contact person, email address, phone number, competition interest and the number of students.",
        "Enquiries: your name, email address, subject and message.",
        "Basic technical information such as pages visited, which is used only to keep the site working and improve it.",
      ],
    },
    {
      title: "3. How we use your information",
      body: [
        "To respond to enquiries and process school registrations.",
        "To share competition dates, rules, results and other event information with registered schools.",
        "To publish results and rankings where a school or team has taken part in a competition.",
      ],
    },
    {
      title: "4. Legal basis and consent",
      body: [
        "We process the information you submit on the basis of your request to take part or to be contacted. You may withdraw consent at any time by contacting us.",
      ],
    },
    {
      title: "5. Students and minors",
      body: [
        "Participants are registered through their schools. Schools are responsible for obtaining consent from parents or guardians before submitting details relating to learners under 18.",
        "We do not knowingly collect personal information directly from children through this website.",
      ],
    },
    {
      title: "6. Photography and media",
      body: [
        "Photographs and video may be captured at competitions and used on this website and on our social channels to showcase the events. Schools may ask us in writing to exclude a specific participant from published media.",
      ],
    },
    {
      title: "7. Sharing your information",
      body: [
        "We do not sell personal information. We share it only with our own team, the service providers that host this website and our database, and only where necessary to run a competition or where the law requires it.",
      ],
    },
    {
      title: "8. Storage and security",
      body: [
        "Submissions are stored in a secured, access-controlled database. Only approved administrators can view registrations and messages, and access is protected by individual accounts.",
      ],
    },
    {
      title: "9. Retention",
      body: [
        "We keep registration and enquiry records for as long as needed to run our competitions and maintain historical results, after which they are deleted on request or when no longer needed.",
      ],
    },
    {
      title: "10. Your rights",
      body: [
        "You may request access to, correction of, or deletion of the personal information you submitted, and you may ask us to stop contacting you. Email us and we will respond.",
      ],
    },
    {
      title: "11. Changes to this policy",
      body: [
        "We may update this policy as the organisation grows. The latest version will always appear on this page.",
      ],
    },
    {
      title: "12. Contact us",
      body: [
        `Questions about this policy can be sent to ${settings.email}${settings.phone ? ` or ${settings.phone}` : ""}.`,
      ],
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="PRIVACY POLICY"
        description="How we collect, use and protect the information you share with us."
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

import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  Brain,
  Check,
  Globe2,
  GraduationCap,
  Handshake,
  Lightbulb,
  Mic,
  School,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { ActionLink, TextArrowLink } from "@/components/Action";
import { RegisterDialog } from "@/components/RegisterDialog";
import { AfricaMap } from "@/components/AfricaMap";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { Reveal } from "@/components/Reveal";
import { Brandmark } from "@/components/Brandmark";
import { CompetitionCard, EventCard, NewsCard, StatCard, TestimonialCard } from "@/components/cards";
import { howItWorks, impact, partners, testimonials } from "@/data/site";
import { useCompetitions, useEvents, useGallery, useNews } from "@/hooks/useContent";
import { Parallax } from "@/components/motion/Parallax";
import { TiltCard } from "@/components/motion/TiltCard";
import { TextReveal } from "@/components/motion/TextReveal";
import quizImg from "@/assets/learners-quiz.jpg.asset.json";
import debateImg from "@/assets/learners-debate.jpg.asset.json";
import writeImg from "@/assets/learners-write.jpg.asset.json";
import celebrateImg from "@/assets/learners-celebrate.jpg.asset.json";

const fallbackGallery = [
  { id: "quiz", image_url: quizImg.url, alt_text: "Students competing in a quiz round", caption: "Quiz rounds" },
  { id: "debate", image_url: debateImg.url, alt_text: "A student speaking at a debate podium", caption: "Debate & speaking" },
  { id: "write", image_url: writeImg.url, alt_text: "Students writing an academic olympiad paper", caption: "Written qualifiers" },
  { id: "celebrate", image_url: celebrateImg.url, alt_text: "Students celebrating with a trophy", caption: "Championship day" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Masterminds Africa | Where Great Minds Meet" },
      {
        name: "description",
        content:
          "Masterminds Africa, established in 2025, creates opportunities for young Africans through intellectual competitions, academic challenges, public speaking, debate and leadership.",
      },
      { property: "og:title", content: "Masterminds Africa | Where Great Minds Meet" },
      {
        property: "og:description",
        content:
          "Think. Compete. Lead. Intellectual competitions for young Africans — debate, quiz, public speaking, spelling bee, poetry and moot court.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const pillars = [
  { icon: GraduationCap, label: "Academic Excellence" },
  { icon: Mic, label: "Communication" },
  { icon: Trophy, label: "Competition" },
  { icon: Users, label: "Leadership" },
];

const whyBlocks = [
  { icon: Brain, title: "THINK", body: "Develop critical thinking and problem-solving." },
  { icon: Mic, title: "SPEAK", body: "Build confidence and communication." },
  { icon: Trophy, title: "COMPETE", body: "Challenge yourself against other talented minds." },
  { icon: Users, title: "LEAD", body: "Develop the confidence to influence and inspire." },
];

const schoolBenefits = [
  "Competition opportunities",
  "Student development",
  "School recognition",
  "Networking",
  "Academic enrichment",
];

const involvement = [
  { icon: GraduationCap, title: "Students", body: "Challenge yourself.", cta: "Find a competition", to: "/competitions" },
  { icon: School, title: "Schools", body: "Register your school.", cta: "Start registration", to: "/register" },
  { icon: Handshake, title: "Partners", body: "Support the movement.", cta: "Talk to us", to: "/contact" },
  { icon: Users, title: "Volunteers", body: "Help create opportunities.", cta: "Get involved", to: "/contact" },
] as const;

function Home() {
  const competitions = useCompetitions();
  const events = useEvents();
  const news = useNews();
  const gallery = useGallery(fallbackGallery);

  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section className="border-b border-border bg-surface">
        <div className="container-wide grid gap-10 py-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Established in 2025</p>
            <p className="mt-4 max-w-md text-xl font-extrabold text-navy sm:text-2xl">
              “Created with a vision to give Africa&apos;s young minds a bigger stage.”
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {pillars.map((p) => (
              <li
                key={p.label}
                className="rounded-2xl border border-border bg-white px-4 py-5 text-center"
              >
                <p.icon className="mx-auto size-5 text-brand-red" aria-hidden="true" />
                <span className="mt-3 block text-xs font-extrabold tracking-wide text-navy">
                  {p.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Story */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeader index="01" eyebrow="Our Story" title="2025" />
            <p className="mt-3 text-lg font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
              The Beginning
            </p>
          </div>
          <div className="border-l-2 border-brand-red pl-7 lg:pl-10">
            <TextReveal
              as="h3"
              text="A NEW GENERATION OF AFRICAN THINKERS."
              className="text-3xl font-extrabold text-navy sm:text-4xl"
            />
            <Reveal anim="up" delay={220}>
              <p className="mt-6 text-base text-muted-foreground sm:text-lg">
                Established in 2025, Masterminds Africa was created around a simple idea: young
                people deserve spaces where their knowledge, ideas, creativity and voices can be
                challenged and celebrated.
              </p>
            </Reveal>
            <Reveal anim="up" delay={380}>
              <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                Through competitions and intellectual experiences, we aim to help participants
                develop confidence, critical thinking, communication skills and the courage to lead.
              </p>
            </Reveal>
            <Reveal anim="fade" delay={540}>
              <TextArrowLink to="/about" className="mt-8">
                Read our story
              </TextArrowLink>
            </Reveal>
          </div>
        </div>

        {/* Mission / Vision */}
        <div className="container-wide mt-20 grid gap-6 lg:grid-cols-2">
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
            <div
              key={c.label}
              className="rounded-3xl border border-border bg-white p-8 transition-shadow duration-300 hover:shadow-soft sm:p-10"
            >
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

      {/* Why */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            index="02"
            eyebrow="Why Masterminds"
            title="INTELLECTUAL COMPETITION WITH PURPOSE."
          />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {whyBlocks.map((b, i) => (
              <Reveal key={b.title} anim="up" delay={i * 100} className="group bg-white p-8">
                <span
                  className={
                    i % 2 === 0
                      ? "flex size-11 items-center justify-center rounded-xl bg-navy text-white transition-transform duration-300 group-hover:scale-110"
                      : "flex size-11 items-center justify-center rounded-xl bg-brand-red-soft text-brand-red transition-transform duration-300 group-hover:scale-110"
                  }
                >
                  <b.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-lg font-extrabold tracking-[0.14em] text-navy">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Learners in action */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide">
          <Reveal anim="up">
            <SectionHeader
              eyebrow="In Action"
              title="LEARNERS TAKING THE STAGE."
              description="Real moments from the rounds — thinking hard, speaking up and celebrating together."
            />
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((g, i) => (
              <Reveal key={g.id} anim="zoom" delay={i * 110}>
                <figure className="photo-frame group relative aspect-4/5 overflow-hidden rounded-[1.5rem] border border-border">
                  <img
                    src={g.image_url}
                    alt={g.alt_text}
                    width={1280}
                    height={960}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-1 p-5 text-[0.68rem] font-extrabold tracking-[0.2em] text-white uppercase transition-transform duration-500 group-hover:translate-y-0">
                    {g.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* Competitions */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            index="03"
            eyebrow="The Arena"
            title="TEST YOUR MIND. FIND YOUR VOICE."
            description="Explore competitions designed to challenge knowledge, creativity, communication and strategic thinking."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {competitions.map((c, i) => (
              <Reveal key={c.slug} anim="up" delay={(i % 3) * 110}>
                <CompetitionCard competition={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured championship */}
      <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
        <div className="absolute inset-0 grid-bg-dark opacity-50" aria-hidden="true" />
        <div
          className="absolute -top-24 -right-16 size-96 rounded-full bg-brand-red/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-wide relative grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="The Masterminds Stage"
              title="WHERE PREPARATION MEETS PERFORMANCE."
              description="From the classroom to the competition stage, Masterminds Africa gives young people opportunities to put their abilities to the test."
              tone="dark"
            />
            <ActionLink to="/events" variant="ghostLight" size="lg" withArrow className="mt-10">
              Explore Events
            </ActionLink>
          </div>
          <div className="rounded-[2rem] border border-white/15 bg-white/[0.04] p-8 backdrop-blur sm:p-12">
            <p className="text-[0.6rem] font-extrabold tracking-[0.3em] text-white/50 uppercase">
              Masterminds Africa
            </p>
            <p className="mt-6 text-4xl leading-none font-extrabold text-white sm:text-6xl">
              CHAMPION
              <br />
              SHIP
            </p>
            <p className="mt-6 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-brand-red" aria-hidden="true" />
              <span className="text-2xl font-extrabold text-brand-red">2026</span>
            </p>
            <p className="mt-6 text-sm text-white/60">
              Championship names, venues and dates are published once confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader index="04" eyebrow="The Experience" title="FROM CLASSROOM TO CHAMPIONSHIP." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-5">
            {howItWorks.map((s, i) => (
              <Reveal key={s.step} as="li" anim="left" delay={i * 110} className="group relative bg-white p-7">
                <span className="absolute top-0 left-0 h-[3px] w-full scale-x-0 bg-brand-red transition-transform duration-300 group-hover:scale-x-100" />
                <span className="text-3xl font-extrabold text-brand-red tabular-nums">{s.step}</span>
                <h3 className="mt-5 text-base font-extrabold tracking-[0.14em] text-navy">
                  {s.title.toUpperCase()}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* For schools */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <div className="container-wide grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              eyebrow="For Schools"
              title="PUT YOUR SCHOOL ON THE STAGE."
              description="Give your students opportunities to compete, communicate and grow alongside some of Africa's most ambitious young minds."
            />
            <ul className="mt-8 space-y-3">
              {schoolBenefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm font-semibold text-navy">
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand-red-soft text-brand-red">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <RegisterDialog>
                <button className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand-red px-7 text-[0.95rem] font-bold text-white transition-all hover:bg-brand-red/90 hover:shadow-lift">
                  Register Your School
                </button>
              </RegisterDialog>
              <ActionLink to="/contact" variant="outline" size="lg">
                Talk to Masterminds Africa
              </ActionLink>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-white p-8 sm:p-10">
            <div className="absolute inset-0 grid-bg opacity-70" aria-hidden="true" />
            <div className="relative space-y-4">
              {[
                { icon: School, k: "School", v: "Your name on the board" },
                { icon: Award, k: "Recognition", v: "Rankings and awards" },
                { icon: Lightbulb, k: "Enrichment", v: "Beyond the syllabus" },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-navy text-white">
                    <row.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6rem] font-extrabold tracking-[0.2em] text-brand-red uppercase">
                      {row.k}
                    </p>
                    <p className="truncate font-extrabold text-navy">{row.v}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* For students */}
      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 grid-bg-dark opacity-40" aria-hidden="true" />
        <div className="container-wide relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="For Students"
              title="YOUR KNOWLEDGE DESERVES A STAGE."
              description="You don't have to wait to become a leader. Start by challenging yourself."
              tone="dark"
            />
            <ActionLink to="/competitions" variant="red" size="lg" withArrow className="mt-10">
              Find a Competition
            </ActionLink>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {["Learn", "Compete", "Connect", "Grow", "Lead"].map((w) => (
              <li
                key={w}
                className="rounded-2xl border border-white/15 px-5 py-4 text-sm font-extrabold tracking-[0.16em] text-white uppercase"
              >
                {w}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Africa */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader
            index="05"
            eyebrow="Our Community"
            title="ONE CONTINENT. MANY MINDS."
            description="Connecting young people through ideas, competition and opportunity."
          />
          <div className="mt-14">
            <Parallax speed={0.12}>
              <AfricaMap />
            </Parallax>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="border-b border-border bg-surface py-20 lg:py-24">
        <div className="container-wide">
          <SectionHeader eyebrow="Impact" title="GROWING, HONESTLY." description="We publish numbers only once they are verified." />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-5">
            {impact.map((s, i) => (
              <Reveal key={s.label} anim="up" delay={i * 90}>
                <TiltCard>
                  <StatCard stat={s} />
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rankings */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow="Results" title="THE RANKINGS." />
            <TextArrowLink to="/results">View Full Results</TextArrowLink>
          </div>
          <div className="mt-12">
            <LeaderboardTable />
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <div className="container-wide">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader eyebrow="Calendar" title="WHAT'S NEXT?" />
            <TextArrowLink to="/events">All events</TextArrowLink>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.slice(0, 3).map((e, i) => (
              <Reveal key={e.slug} anim="up" delay={i * 110}>
                <EventCard event={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="border-b border-border py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader eyebrow="News & Stories" title="FROM THE MASTERMINDS COMMUNITY." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((a, i) => (
              <Reveal key={a.slug} anim="up" delay={i * 110}>
                <NewsCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader eyebrow="Student & School Voices" title="THEIR VOICES. THEIR JOURNEYS." />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.quote} anim="up" delay={i * 120}>
                <TestimonialCard testimonial={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-wide">
          <SectionHeader
            eyebrow="Partners"
            title="BUILDING TOGETHER."
            description="Great opportunities are built through collaboration."
          />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <li
                key={p.id}
                className="flex h-24 items-center justify-center rounded-2xl border border-dashed border-border bg-surface text-[0.6rem] font-extrabold tracking-[0.18em] text-muted-foreground uppercase"
              >
                Partner Slot
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Get involved */}
      <section className="border-b border-border bg-surface py-20 lg:py-28">
        <div className="container-wide">
          <SectionHeader index="06" eyebrow="The Future" title="GET INVOLVED." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {involvement.map((c, i) => (
              <Reveal key={c.title} anim="up" delay={i * 100}>
                <Link
                  to={c.to}
                  className="group block h-full rounded-3xl border border-border bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-navy transition-colors group-hover:bg-brand-red-soft group-hover:text-brand-red">
                    <c.icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-lg font-extrabold tracking-[0.1em] text-navy uppercase">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{c.body}</p>
                  <span className="mt-6 block text-sm font-bold text-navy transition-colors group-hover:text-brand-red">
                    {c.cta} →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <Reveal as="section" anim="fade" className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 grid-bg-dark opacity-40" aria-hidden="true" />
        <div
          className="absolute top-1/2 left-1/2 size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red/12 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-wide relative text-center">
          <Reveal anim="fade">
            <p className="eyebrow justify-center">Join Masterminds Africa</p>
          </Reveal>
          <Reveal anim="up" delay={160}>
            <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold text-white sm:text-6xl lg:text-7xl">
              THE NEXT GREAT MIND COULD BE YOU.
            </h2>
          </Reveal>
          <Reveal anim="up" delay={340}>
            <p className="mx-auto mt-6 max-w-2xl text-base text-white/70 sm:text-lg">
              Masterminds Africa is building spaces where young Africans can think boldly, compete
              confidently and lead purposefully.
            </p>
          </Reveal>
          <Reveal anim="zoom" delay={520}>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ActionLink to="/competitions" variant="red" size="lg" withArrow>
                Join Masterminds Africa
              </ActionLink>
              <RegisterDialog>
                <button className="inline-flex h-13 items-center justify-center rounded-full border border-white/25 px-7 text-[0.95rem] font-bold text-white transition-all hover:border-white hover:bg-white hover:text-navy">
                  Register Your School
                </button>
              </RegisterDialog>
            </div>
          </Reveal>

          <Reveal
            anim="fade"
            className="cta-photos mt-14 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            {fallbackGallery.map((g, i) => (
              <div
                key={g.id}
                className="cta-photo"
                style={{ transitionDelay: `${120 + i * 140}ms` }}
              >
                <div
                  className="cta-photo-inner photo-frame size-24 overflow-hidden rounded-2xl border border-white/15 shadow-lift sm:size-32 lg:size-36"
                  style={{ animationDelay: `${i * 0.7}s` }}
                >
                  <img
                    src={g.image_url}
                    alt={g.alt_text}
                    loading="lazy"
                    className="ken-burns size-full object-cover"
                  />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </Reveal>
    </>
  );
}

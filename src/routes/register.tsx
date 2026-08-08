import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { RegisterDialog } from "@/components/RegisterDialog";
import { howItWorks } from "@/data/site";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register Your School — Masterminds Africa" },
      {
        name: "description",
        content:
          "Register your school for Masterminds Africa competitions in debate, quiz, public speaking, spelling bee, poetry and moot court.",
      },
      { property: "og:title", content: "Register Your School — Masterminds Africa" },
      { property: "og:description", content: "Put your school on the stage." },
      { property: "og:url", content: "/register" },
    ],
    links: [{ rel: "canonical", href: "/register" }],
  }),
  component: RegisterPage,
});

const benefits = [
  "Competition opportunities",
  "Student development",
  "School recognition",
  "Networking",
  "Academic enrichment",
];

function RegisterPage() {
  return (
    <>
      <PageHeader
        eyebrow="Registration"
        title="PUT YOUR SCHOOL ON THE STAGE."
        description="Give your students opportunities to compete, communicate and grow alongside some of Africa's most ambitious young minds."
      />
      <section className="border-b border-border py-16 lg:py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <ul className="space-y-3">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-sm font-semibold text-navy">
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand-red-soft text-brand-red">
                    <Check className="size-3" aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <RegisterDialog>
              <button className="mt-10 inline-flex h-13 items-center justify-center rounded-full bg-brand-red px-7 text-[0.95rem] font-bold text-white transition-all hover:bg-brand-red/90 hover:shadow-lift">
                Open Registration Form
              </button>
            </RegisterDialog>
            <p className="mt-4 text-xs text-muted-foreground">
              No data is transmitted yet — registrations are recorded once our systems go live.
            </p>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border">
            {howItWorks.map((s) => (
              <li key={s.step} className="flex gap-5 bg-white p-6">
                <span className="text-xl font-extrabold text-brand-red tabular-nums">{s.step}</span>
                <div>
                  <h2 className="text-sm font-extrabold tracking-[0.14em] text-navy uppercase">
                    {s.title}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

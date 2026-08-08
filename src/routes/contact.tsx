import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CheckCircle2, Mail } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/PageHeader";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSettings } from "@/hooks/useContent";


export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Masterminds Africa" },
      {
        name: "description",
        content:
          "Contact Masterminds Africa about school registration, partnerships, competitions, media enquiries or volunteering.",
      },
      { property: "og:title", content: "Contact — Masterminds Africa" },
      { property: "og:description", content: "Let's build the future together." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  organisation: z.string().trim().max(120).optional(),
  subject: z.string().trim().min(1, "Select a subject"),
  message: z.string().trim().min(10, "Tell us a little more").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const subjects = [
  "General Enquiry",
  "School Registration",
  "Partnership",
  "Competition",
  "Media",
  "Other",
];

const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-navy";

function ContactPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const settings = useSiteSettings();


  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as keyof Errors] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setSending(true);
    const v = parsed.data;
    const { error } = await supabase.from("contact_messages").insert({
      name: v.name,
      email: v.email,
      subject: v.organisation ? `${v.subject} — ${v.organisation}` : v.subject,
      message: v.message,
    });
    setSending(false);
    if (error) {
      toast.error("We couldn't send that — please try again.");
      return;
    }
    setSent(true);
  }


  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="LET'S BUILD THE FUTURE TOGETHER."
        description="Schools, partners, teachers, volunteers and media — we would like to hear from you."
      />
      <section className="py-16 lg:py-24">
        <div className="container-wide grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-3xl border border-border bg-surface p-8">
            <Mail className="size-5 text-brand-red" aria-hidden="true" />
            <p className="mt-5 text-[0.6rem] font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
              Email
            </p>
            <a
              href={`mailto:${settings.email}`}
              className="text-lg font-extrabold break-all text-navy underline-offset-4 hover:underline"
            >
              {settings.email}
            </a>
            {settings.phone ? (
              <>
                <p className="mt-6 text-[0.6rem] font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
                  Phone
                </p>
                <a href={`tel:${settings.phone}`} className="text-lg font-extrabold text-navy">
                  {settings.phone}
                </a>
              </>
            ) : null}
            {settings.address || settings.city ? (
              <>
                <p className="mt-6 text-[0.6rem] font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
                  Address
                </p>
                <p className="text-base font-semibold text-navy">
                  {[settings.address, settings.city, settings.country].filter(Boolean).join(", ")}
                </p>
              </>
            ) : null}
            <p className="mt-8 text-sm text-muted-foreground">
              Established {settings.founded}. Enquiries are answered by the Masterminds Africa team.
            </p>
          </div>


          {sent ? (
            <div className="rounded-3xl border border-border bg-white p-10 text-center">
              <CheckCircle2 className="mx-auto size-10 text-brand-red" aria-hidden="true" />
              <h2 className="mt-5 text-3xl font-extrabold text-navy">Message Received</h2>
              <p className="mt-3 text-muted-foreground">
                Thank you for reaching out to Masterminds Africa. Our team will be in touch.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" error={errors.name}>
                <input id="name" name="name" className={fieldClass} placeholder="Full name" />
              </Field>
              <Field label="Email" name="email" error={errors.email}>
                <input id="email" name="email" type="email" className={fieldClass} placeholder="you@email.com" />
              </Field>
              <Field label="Organisation" name="organisation" error={errors.organisation}>
                <input id="organisation" name="organisation" className={fieldClass} placeholder="School or organisation" />
              </Field>
              <Field label="Subject" name="subject" error={errors.subject}>
                <select id="subject" name="subject" defaultValue="" className={fieldClass}>
                  <option value="">Select a subject</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Message" name="message" error={errors.message} className="sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-navy"
                  placeholder="How can we help?"
                />
              </Field>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex h-13 items-center justify-center rounded-full bg-brand-red px-8 text-[0.95rem] font-bold text-white transition-all hover:bg-brand-red/90 hover:shadow-lift disabled:opacity-60"
                >
                  {sending ? "Sending…" : "Send Message"}

                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  error,
  children,
  className,
}: {
  label: string;
  name: string;
  error?: string | undefined;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-xs font-bold tracking-wide text-navy uppercase">
        {label}
      </label>
      {children}
      {error ? (
        <p role="alert" className="mt-2 text-xs font-semibold text-brand-red">
          {error}
        </p>
      ) : null}
    </div>
  );
}

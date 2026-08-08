import { useState, type ReactNode } from "react";
import { z } from "zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { countries } from "@/data/site";
import { useCompetitions } from "@/hooks/useContent";


const schema = z.object({
  schoolName: z.string().trim().min(2, "School name is required").max(120),
  country: z.string().trim().min(1, "Select a country"),
  city: z.string().trim().min(2, "City is required").max(80),
  schoolType: z.string().trim().min(1, "Select a school type"),
  contactPerson: z.string().trim().min(2, "Contact person is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(30),
  competitionInterest: z.string().trim().min(1, "Select a competition"),
  numberOfStudents: z.string().trim().min(1, "Enter a number").max(6),
  message: z.string().trim().max(1000).optional(),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-white px-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-navy";

const schoolTypes = ["Primary", "Secondary / High School", "Combined", "College", "Other"];

export function RegisterDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "submitting" | "done">("idle");
  const competitions = useCompetitions();


  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        next[issue.path[0] as keyof Errors] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setState("submitting");
    const v = parsed.data;
    const { error } = await supabase.from("registrations").insert({
      school_name: v.schoolName,
      country: v.country,
      city: v.city,
      school_type: v.schoolType,
      contact_person: v.contactPerson,
      email: v.email,
      phone: v.phone,
      competition_interest: v.competitionInterest,
      number_of_students: v.numberOfStudents,
      message: v.message ?? "",
    });
    if (error) {
      toast.error("We couldn't send that — please try again.");
      setState("idle");
      return;
    }
    setState("done");
  }


  function onOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      window.setTimeout(() => {
        setState("idle");
        setErrors({});
      }, 200);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90dvh] gap-0 overflow-y-auto rounded-3xl border-border p-0 sm:max-w-2xl">
        {state === "done" ? (
          <div className="px-6 py-16 text-center sm:px-12">
            <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brand-red-soft text-brand-red">
              <CheckCircle2 className="size-7" aria-hidden="true" />
            </span>
            <DialogTitle className="mt-6 text-3xl font-extrabold text-navy">
              Registration Received
            </DialogTitle>
            <DialogDescription className="mx-auto mt-3 max-w-sm text-base text-muted-foreground">
              Thank you for your interest in Masterminds Africa. Our team will be in touch.
            </DialogDescription>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="mt-8 inline-flex h-11 items-center rounded-full bg-navy px-6 text-sm font-bold text-white transition-colors hover:bg-navy-soft"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <DialogHeader className="border-b border-border px-6 py-6 text-left sm:px-8">
              <p className="eyebrow">Registration</p>
              <DialogTitle className="mt-3 text-3xl font-extrabold text-navy">
                Register Your School
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Tell us about your school and the competitions your students want to enter.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-5 px-6 py-6 sm:grid-cols-2 sm:px-8">
              <Field label="School name" name="schoolName" error={errors.schoolName} className="sm:col-span-2">
                <input id="schoolName" name="schoolName" className={fieldClass} placeholder="School name" />
              </Field>

              <Field label="Country" name="country" error={errors.country}>
                <select id="country" name="country" defaultValue="" className={fieldClass}>
                  <option value="">Select a country</option>
                  {countries.map((c) => (
                    <option key={c.code} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </Field>

              <Field label="City" name="city" error={errors.city}>
                <input id="city" name="city" className={fieldClass} placeholder="City" />
              </Field>

              <Field label="School type" name="schoolType" error={errors.schoolType}>
                <select id="schoolType" name="schoolType" defaultValue="" className={fieldClass}>
                  <option value="">Select a type</option>
                  {schoolTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Competition interest" name="competitionInterest" error={errors.competitionInterest}>
                <select
                  id="competitionInterest"
                  name="competitionInterest"
                  defaultValue=""
                  className={fieldClass}
                >
                  <option value="">Select a competition</option>
                  {competitions.map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                  <option value="All competitions">All competitions</option>
                </select>
              </Field>

              <Field label="Contact person" name="contactPerson" error={errors.contactPerson}>
                <input id="contactPerson" name="contactPerson" className={fieldClass} placeholder="Full name" />
              </Field>

              <Field label="Email" name="email" error={errors.email}>
                <input id="email" name="email" type="email" className={fieldClass} placeholder="name@school.org" />
              </Field>

              <Field label="Phone" name="phone" error={errors.phone}>
                <input id="phone" name="phone" type="tel" className={fieldClass} placeholder="+263 ..." />
              </Field>

              <Field label="Number of students" name="numberOfStudents" error={errors.numberOfStudents}>
                <input
                  id="numberOfStudents"
                  name="numberOfStudents"
                  inputMode="numeric"
                  className={fieldClass}
                  placeholder="e.g. 24"
                />
              </Field>

              <Field label="Message" name="message" error={errors.message} className="sm:col-span-2">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-navy"
                  placeholder="Anything we should know?"
                />
              </Field>
            </div>

            <div className="flex flex-col gap-3 border-t border-border px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-xs text-muted-foreground">
                Submissions are reviewed by the Masterminds Africa team.
              </p>
              <button
                type="submit"
                disabled={state === "submitting"}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-red px-7 text-sm font-bold text-white transition-all hover:bg-brand-red/90 disabled:opacity-70"
              >
                {state === "submitting" ? <Loader2 className="size-4 animate-spin" /> : null}
                Submit Registration
              </button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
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
  children: ReactNode;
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

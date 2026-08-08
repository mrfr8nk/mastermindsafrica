import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { fallbackSettings, type SiteSettings } from "@/hooks/useContent";

const fields: { key: keyof SiteSettings; label: string }[] = [
  { key: "brand_name", label: "Brand name" },
  { key: "statement", label: "Brand statement" },
  { key: "positioning", label: "Positioning line" },
  { key: "founded", label: "Founded" },
  { key: "email", label: "Contact email" },
  { key: "phone", label: "Phone" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "address", label: "Address" },
  { key: "city", label: "City" },
  { key: "country", label: "Country" },
  { key: "instagram", label: "Instagram URL" },
  { key: "facebook", label: "Facebook URL" },
  { key: "twitter", label: "X / Twitter URL" },
  { key: "linkedin", label: "LinkedIn URL" },
  { key: "youtube", label: "YouTube URL" },
];

export function SettingsForm() {
  const qc = useQueryClient();
  const [draft, setDraft] = useState<SiteSettings>(fallbackSettings);

  const { data } = useQuery({
    queryKey: ["admin", "site_settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
      if (error) throw error;
      return { ...fallbackSettings, ...(data ?? {}) } as SiteSettings;
    },
  });

  useEffect(() => {
    if (data) setDraft(data);
  }, [data]);

  const save = useMutation({
    mutationFn: async () => {
      const { id: _id, ...rest } = draft;
      const { error } = await supabase.from("site_settings").update(rest).eq("id", 1);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Site details updated");
      void qc.invalidateQueries();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-navy">Site details</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Contact information and social links used across the whole website.
      </p>

      <div className="mt-8 grid gap-5 rounded-3xl border border-border bg-white p-6 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="mb-2 block text-xs font-bold tracking-wide text-navy uppercase">
              {f.label}
            </label>
            <input
              value={String(draft[f.key] ?? "")}
              onChange={(e) => setDraft({ ...draft, [f.key]: e.target.value })}
              className="h-11 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-navy"
            />
          </div>
        ))}
        <div className="sm:col-span-2">
          <button
            disabled={save.isPending}
            onClick={() => save.mutate()}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-red px-7 text-sm font-bold text-white disabled:opacity-60"
          >
            {save.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
            Save changes
          </button>
        </div>
      </div>
    </div>
  );
}

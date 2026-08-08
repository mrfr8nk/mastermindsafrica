import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Row = Record<string, unknown>;

export function Inbox({
  table,
  title,
  description,
  titleKey,
  metaKeys,
}: {
  table: "registrations" | "contact_messages";
  title: string;
  description: string;
  titleKey: string;
  metaKeys: string[];
}) {
  const qc = useQueryClient();

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin", table],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  const update = useMutation({
    mutationFn: async ({ id, handled }: { id: string; handled: boolean }) => {
      const { error } = await supabase.from(table).update({ handled }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["admin", table] }),
    onError: (e: Error) => toast.error(e.message),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Deleted");
      void qc.invalidateQueries({ queryKey: ["admin", table] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-navy">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>

      {isLoading ? (
        <p className="mt-8 text-sm text-muted-foreground">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="mt-8 rounded-3xl border border-border bg-white p-6 text-sm text-muted-foreground">
          Nothing received yet.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {rows.map((r) => (
            <li
              key={String(r["id"])}
              className={cn(
                "rounded-3xl border border-border bg-white p-6",
                r["handled"] ? "opacity-60" : "",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-extrabold text-navy">{String(r[titleKey] ?? "")}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {metaKeys
                      .map((k) => String(r[k] ?? ""))
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      update.mutate({ id: String(r["id"]), handled: !r["handled"] })
                    }
                    className="inline-flex h-9 items-center gap-2 rounded-full border border-border px-4 text-xs font-bold text-navy hover:bg-secondary"
                  >
                    <Check className="size-3.5" />
                    {r["handled"] ? "Reopen" : "Mark handled"}
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm("Delete this entry?")) remove.mutate(String(r["id"]));
                    }}
                    aria-label="Delete"
                    className="rounded-full border border-border p-2 text-brand-red hover:bg-brand-red-soft"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              {r["message"] ? (
                <p className="mt-4 border-l-2 border-brand-red pl-4 text-sm text-muted-foreground">
                  {String(r["message"])}
                </p>
              ) : null}
              <p className="mt-4 text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                {new Date(String(r["created_at"])).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

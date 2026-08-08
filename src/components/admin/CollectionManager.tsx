import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { MediaUpload } from "@/components/admin/MediaUpload";
import { cn } from "@/lib/utils";

export type FieldType = "text" | "textarea" | "number" | "boolean" | "list" | "select" | "image";

export interface FieldDef {
  key: string;
  label: string;
  type?: FieldType;
  options?: string[];
  full?: boolean;
  placeholder?: string;
}

type Row = Record<string, unknown>;

const input =
  "h-11 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none transition-colors focus:border-navy";

export function CollectionManager({
  table,
  title,
  description,
  fields,
  primaryKey = "title",
  secondaryKey,
  orderBy = "sort_order",
  defaults = {},
}: {
  table: string;
  title: string;
  description: string;
  fields: FieldDef[];
  primaryKey?: string;
  secondaryKey?: string;
  orderBy?: string;
  defaults?: Row;
}) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<Row | null>(null);

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin", table],
    queryFn: async () => {
      const { data, error } = await supabase
        .from(table as never)
        .select("*")
        .order(orderBy, { ascending: true });
      if (error) throw error;
      return (data ?? []) as Row[];
    },
  });

  const save = useMutation({
    mutationFn: async (row: Row) => {
      const payload = { ...row };
      const id = payload["id"] as string | undefined;
      delete payload["id"];
      delete payload["created_at"];
      delete payload["updated_at"];
      const query = id
        ? supabase.from(table as never).update(payload as never).eq("id", id)
        : supabase.from(table as never).insert(payload as never);
      const { error } = await query;
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Saved");
      setEditing(null);
      void qc.invalidateQueries({ queryKey: ["admin", table] });
      void qc.invalidateQueries();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from(table as never).delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Deleted");
      void qc.invalidateQueries({ queryKey: ["admin", table] });
      void qc.invalidateQueries();
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-navy">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <button
          onClick={() => setEditing({ ...defaults })}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-red px-5 text-sm font-bold text-white transition-colors hover:bg-brand-red/90"
        >
          <Plus className="size-4" /> New
        </button>
      </div>

      {isLoading ? (
        <p className="mt-8 text-sm text-muted-foreground">Loading…</p>
      ) : (
        <ul className="mt-8 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white">
          {rows.length === 0 ? (
            <li className="p-6 text-sm text-muted-foreground">Nothing here yet.</li>
          ) : null}
          {rows.map((row) => (
            <li key={String(row["id"])} className="flex items-center gap-4 p-5">
              {typeof row["image_url"] === "string" ? (
                <img
                  src={row["image_url"] as string}
                  alt=""
                  className="size-12 shrink-0 rounded-xl object-cover"
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-navy">
                  {String(row[primaryKey] ?? row["name"] ?? "Untitled")}
                </p>
                {secondaryKey ? (
                  <p className="truncate text-xs text-muted-foreground">
                    {String(row[secondaryKey] ?? "")}
                  </p>
                ) : null}
              </div>
              {"published" in row ? (
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-[0.6rem] font-extrabold tracking-widest uppercase",
                    row["published"] ? "bg-brand-red-soft text-brand-red" : "bg-secondary text-muted-foreground",
                  )}
                >
                  {row["published"] ? "Live" : "Draft"}
                </span>
              ) : null}
              <button
                onClick={() => setEditing(row)}
                aria-label="Edit"
                className="rounded-full border border-border p-2 text-navy transition-colors hover:bg-secondary"
              >
                <Pencil className="size-4" />
              </button>
              <button
                onClick={() => {
                  if (window.confirm("Delete this item?")) remove.mutate(String(row["id"]));
                }}
                aria-label="Delete"
                className="rounded-full border border-border p-2 text-brand-red transition-colors hover:bg-brand-red-soft"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {editing ? (
        <RowEditor
          fields={fields}
          row={editing}
          saving={save.isPending}
          onCancel={() => setEditing(null)}
          onSave={(row) => save.mutate(row)}
        />
      ) : null}
    </div>
  );
}

function RowEditor({
  fields,
  row,
  saving,
  onCancel,
  onSave,
}: {
  fields: FieldDef[];
  row: Row;
  saving: boolean;
  onCancel: () => void;
  onSave: (row: Row) => void;
}) {
  const [draft, setDraft] = useState<Row>(row);
  const set = (key: string, value: unknown) => setDraft((d) => ({ ...d, [key]: value }));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-navy/60 p-4 backdrop-blur-sm">
      <div className="my-8 w-full max-w-3xl rounded-3xl border border-border bg-white shadow-lift">
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <h3 className="text-lg font-extrabold text-navy">
            {row["id"] ? "Edit item" : "New item"}
          </h3>
          <button onClick={onCancel} aria-label="Close" className="rounded-full p-2 hover:bg-secondary">
            <X className="size-4" />
          </button>
        </div>

        <div className="grid gap-5 px-6 py-6 sm:grid-cols-2">
          {fields.map((f) => {
            const type = f.type ?? "text";
            const value = draft[f.key];
            return (
              <div key={f.key} className={f.full || type === "textarea" || type === "image" ? "sm:col-span-2" : ""}>
                <label className="mb-2 block text-xs font-bold tracking-wide text-navy uppercase">
                  {f.label}
                </label>
                {type === "textarea" ? (
                  <textarea
                    rows={4}
                    value={String(value ?? "")}
                    onChange={(e) => set(f.key, e.target.value)}
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-navy"
                  />
                ) : type === "boolean" ? (
                  <button
                    type="button"
                    onClick={() => set(f.key, !value)}
                    className={cn(
                      "h-11 rounded-full px-5 text-sm font-bold transition-colors",
                      value ? "bg-navy text-white" : "border border-border text-muted-foreground",
                    )}
                  >
                    {value ? "Published" : "Draft"}
                  </button>
                ) : type === "select" ? (
                  <select
                    value={String(value ?? "")}
                    onChange={(e) => set(f.key, e.target.value)}
                    className={input}
                  >
                    {(f.options ?? []).map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                ) : type === "list" ? (
                  <input
                    value={Array.isArray(value) ? (value as string[]).join(", ") : String(value ?? "")}
                    onChange={(e) =>
                      set(
                        f.key,
                        e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      )
                    }
                    placeholder={f.placeholder ?? "Comma separated"}
                    className={input}
                  />
                ) : type === "image" ? (
                  <MediaUpload value={String(value ?? "")} onChange={(url) => set(f.key, url)} />
                ) : (
                  <input
                    type={type === "number" ? "number" : "text"}
                    value={String(value ?? "")}
                    onChange={(e) => set(f.key, type === "number" ? Number(e.target.value) : e.target.value)}
                    placeholder={f.placeholder ?? ""}
                    className={input}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-3 border-t border-border px-6 py-5">
          <button onClick={onCancel} className="h-11 rounded-full border border-border px-5 text-sm font-bold">
            Cancel
          </button>
          <button
            disabled={saving}
            onClick={() => onSave(draft)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-bold text-white disabled:opacity-60"
          >
            {saving ? <Loader2 className="size-4 animate-spin" /> : null}
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

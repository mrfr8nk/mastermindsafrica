import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ShieldCheck, ShieldOff, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { listPortalUsers, setPortalAdmin } from "@/lib/admins.functions";

export function AdminUsers({ currentEmail }: { currentEmail?: string | undefined }) {
  const qc = useQueryClient();
  const fetchUsers = useServerFn(listPortalUsers);
  const setAdmin = useServerFn(setPortalAdmin);
  const [email, setEmail] = useState("");

  const { data: users = [], isLoading, error } = useQuery({
    queryKey: ["admin", "portal-users"],
    queryFn: () => fetchUsers(),
  });

  const mutate = useMutation({
    mutationFn: (vars: { email: string; makeAdmin: boolean }) => setAdmin({ data: vars }),
    onSuccess: (_r, vars) => {
      toast.success(vars.makeAdmin ? "Admin access granted" : "Admin access removed");
      setEmail("");
      void qc.invalidateQueries({ queryKey: ["admin", "portal-users"] });
    },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-navy">Administrators</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Grant or remove portal access. People must create an account at /auth first.
      </p>

      <form
        className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-white p-5 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!email.trim()) return;
          mutate.mutate({ email: email.trim(), makeAdmin: true });
        }}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="person@school.org"
          className="h-11 flex-1 rounded-full border border-border px-4 text-sm text-navy outline-none focus:border-navy"
        />
        <button
          type="submit"
          disabled={mutate.isPending}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy px-5 text-sm font-bold text-white disabled:opacity-60"
        >
          <UserPlus className="size-4" /> Make admin
        </button>
      </form>

      {error ? (
        <p className="mt-6 text-sm text-brand-red">{(error as Error).message}</p>
      ) : null}

      <div className="mt-6 space-y-3">
        {isLoading ? <p className="text-sm text-muted-foreground">Loading accounts…</p> : null}
        {users.map((u) => (
          <div
            key={u.userId}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-white p-4"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-navy">
                {u.email}
                {u.email === currentEmail ? (
                  <span className="ml-2 text-xs font-bold text-muted-foreground">(you)</span>
                ) : null}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {u.isAdmin ? "Administrator" : "No portal access"}
                {u.lastSignInAt
                  ? ` · last sign in ${new Date(u.lastSignInAt).toLocaleDateString()}`
                  : ""}
              </p>
            </div>
            <button
              disabled={mutate.isPending || u.email === currentEmail}
              onClick={() => mutate.mutate({ email: u.email, makeAdmin: !u.isAdmin })}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-bold text-navy hover:bg-secondary disabled:opacity-40"
            >
              {u.isAdmin ? (
                <>
                  <ShieldOff className="size-4" /> Remove admin
                </>
              ) : (
                <>
                  <ShieldCheck className="size-4" /> Make admin
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

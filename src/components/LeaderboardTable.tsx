import { useState } from "react";
import { Medal, Trophy } from "lucide-react";
import { useLeaderboard } from "@/hooks/useContent";
import type { ResultRow } from "@/types";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "schools", label: "Schools" },
  { key: "teams", label: "Teams" },
  { key: "participants", label: "Participants" },
] as const;

export function LeaderboardTable() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("schools");
  const leaderboard = useLeaderboard();
  const rows: ResultRow[] = leaderboard[tab];

  return (
    <div>
      <div role="tablist" aria-label="Ranking category" className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "h-10 rounded-full px-5 text-sm font-bold transition-colors",
              tab === t.key
                ? "bg-navy text-white"
                : "border border-border bg-white text-muted-foreground hover:text-navy",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-white">
        <div className="hidden grid-cols-[70px_1fr_140px_100px] gap-4 border-b border-border bg-surface px-6 py-4 text-[0.62rem] font-extrabold tracking-[0.18em] text-muted-foreground uppercase md:grid">
          <span>Rank</span>
          <span>Name</span>
          <span>Competition</span>
          <span className="text-right">Points</span>
        </div>
        <ul>
          {rows.map((row) => (
            <li
              key={`${tab}-${row.rank}`}
              className="grid grid-cols-[52px_1fr_auto] items-center gap-4 border-b border-border px-5 py-5 transition-colors last:border-0 hover:bg-surface md:grid-cols-[70px_1fr_140px_100px] md:px-6"
            >
              <span className="flex items-center gap-2">
                {row.rank === 1 ? (
                  <Trophy className="size-5 text-brand-red" aria-hidden="true" />
                ) : row.rank <= 3 ? (
                  <Medal className="size-5 text-navy/60" aria-hidden="true" />
                ) : null}
                <span
                  className={cn(
                    "text-lg font-extrabold tabular-nums",
                    row.rank <= 3 ? "text-navy" : "text-muted-foreground",
                  )}
                >
                  {String(row.rank).padStart(2, "0")}
                </span>
              </span>
              <span className="min-w-0">
                <span className="block truncate font-extrabold text-navy">{row.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{row.detail}</span>
                <span className="mt-1 block text-[0.62rem] font-extrabold tracking-[0.16em] text-muted-foreground uppercase md:hidden">
                  {row.competition}
                </span>
              </span>
              <span className="hidden text-xs font-extrabold tracking-[0.14em] text-muted-foreground uppercase md:block">
                {row.competition}
              </span>
              <span className="text-right text-lg font-extrabold tabular-nums text-navy md:text-xl">
                {row.points}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Placeholder rankings. Verified results will be published once competitions conclude.
      </p>
    </div>
  );
}

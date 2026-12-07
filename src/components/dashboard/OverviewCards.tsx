"use client";

/**
 * Dashboard overview cards and category progress bars.
 */

import { useProgressPolling } from "@/lib/hooks/useProgressPolling";

export function OverviewCards() {
  const { data } = useProgressPolling();
  const stats = data?.stats;
  if (!stats) return null;

  return (
    <section className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card title="Completed" value={stats.resolved} subtitle={`of ${stats.total} challenges`} />
        <Card title="Remaining" value={stats.remaining} subtitle="Not yet resolved" />
        <Card title="Attempted" value={stats.attempted} subtitle="Tests run, not passing yet" />
        <Card title="Not started" value={stats.notStarted} subtitle="No test runs recorded" />
      </div>

      <div className="rounded-xl border border-lab-border bg-lab-surface p-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-white">Overall completion</span>
          <span className="text-lab-muted">{stats.completionPercent}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-lab-panel">
          <div
            className="h-full rounded-full bg-lab-accent transition-all"
            style={{ width: `${stats.completionPercent}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl border border-lab-border bg-lab-surface p-5">
        <h2 className="mb-4 text-lg font-semibold text-white">Category progress</h2>
        <ul className="space-y-3">
          {stats.byCategory.map((cat) => {
            const pct = cat.total === 0 ? 0 : Math.round((cat.resolved / cat.total) * 100);
            return (
              <li key={cat.id}>
                <div className="mb-1 flex justify-between text-sm">
                  <span>{cat.label}</span>
                  <span className="text-lab-muted">
                    {cat.resolved}/{cat.total}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-lab-panel">
                  <div className="h-full rounded-full bg-emerald-500/80" style={{ width: `${pct}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Card({
  title,
  value,
  subtitle,
}: {
  title: string;
  value: number;
  subtitle: string;
}) {
  return (
    <div className="rounded-xl border border-lab-border bg-lab-surface p-4">
      <p className="text-sm text-lab-muted">{title}</p>
      <p className="mt-1 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs text-lab-muted">{subtitle}</p>
    </div>
  );
}
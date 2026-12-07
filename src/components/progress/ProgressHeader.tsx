"use client";

/**
 * Live header stats — totals derived from `/api/progress`, not hardcoded.
 */

import { useProgressPolling } from "@/lib/hooks/useProgressPolling";

export function ProgressHeader() {
  const { data, loading, refresh, error } = useProgressPolling();

  const stats = data?.stats;

  return (
    <header className="border-b border-lab-border bg-lab-surface px-6 py-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-white">JS Logic Lab</h1>
          <p className="text-sm text-lab-muted">
            Practice production-grade JavaScript & TypeScript logic in VS Code
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-200">
          {loading && !stats ? (
            <span className="text-lab-muted">Loading progress…</span>
          ) : stats ? (
            <>
              <Stat label="Total" value={stats.total} />
              <Stat label="Resolved" value={stats.resolved} />
              <Stat label="Remaining" value={stats.remaining} />
              <Stat label="Attempted" value={stats.attempted} />
              <span className="rounded-md bg-lab-panel px-3 py-1 font-medium text-lab-accent">
                {stats.completionPercent}% complete
              </span>
            </>
          ) : (
            <span className="text-red-300">{error ?? "Progress unavailable"}</span>
          )}
          <button
            type="button"
            onClick={() => void refresh()}
            className="rounded-md border border-lab-border bg-lab-panel px-3 py-1 text-xs hover:border-lab-accent"
          >
            Refresh
          </button>
        </div>
      </div>
    </header>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <span className="rounded-md border border-lab-border bg-lab-panel px-2 py-1">
      <span className="text-lab-muted">{label}:</span> {value}
    </span>
  );
}
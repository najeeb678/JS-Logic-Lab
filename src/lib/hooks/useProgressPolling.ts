"use client";

/**
 * Poll `/api/progress` so the dashboard reflects VS Code test runs.
 */

import { useCallback, useEffect, useState } from "react";
import type { DashboardStats } from "@/lib/progress/stats";
import type { PracticeProgressFile } from "@/types/challenge";

interface ProgressApiResponse {
  progress: PracticeProgressFile;
  stats: DashboardStats;
}

const POLL_MS = 3000;

export function useProgressPolling(enabled = true) {
  const [data, setData] = useState<ProgressApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/progress", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json()) as ProgressApiResponse;
      setData(json);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load progress");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    void refresh();
    const timer = setInterval(() => void refresh(), POLL_MS);
    return () => clearInterval(timer);
  }, [enabled, refresh]);

  return { data, loading, error, refresh };
}
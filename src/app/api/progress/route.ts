/**
 * API route: returns latest `.practice/progress.json` for the dashboard.
 */

import { NextResponse } from "next/server";
import { loadProgress } from "@/lib/progress/store";
import { computeDashboardStats } from "@/lib/progress/stats";

export const dynamic = "force-dynamic";

export async function GET(): Promise<NextResponse> {
  const progress = await loadProgress();
  const stats = computeDashboardStats(progress);
  return NextResponse.json({ progress, stats });
}
/**
 * Derive dashboard statistics from the challenge registry and progress file.
 */

import { challenges, totalChallenges } from "@/lib/challenges/registry";
import { getCategoryLabel } from "@/lib/challenges/categories";
import type {
  ChallengeCategoryId,
  ChallengeProgressRecord,
  ChallengeStatus,
  PracticeProgressFile,
} from "@/types/challenge";

export interface DashboardStats {
  total: number;
  resolved: number;
  remaining: number;
  attempted: number;
  notStarted: number;
  completionPercent: number;
  byCategory: Array<{
    id: ChallengeCategoryId;
    label: string;
    total: number;
    resolved: number;
  }>;
}

function getStatus(
  challengeId: string,
  progress: PracticeProgressFile
): ChallengeStatus {
  return progress.challenges[challengeId]?.status ?? "not_started";
}

/**
 * Compute aggregate counts for the header and overview cards.
 */
export function computeDashboardStats(
  progress: PracticeProgressFile
): DashboardStats {
  let resolved = 0;
  let attempted = 0;
  let notStarted = 0;

  for (const ch of challenges) {
    const status = getStatus(ch.id, progress);
    if (status === "resolved") resolved += 1;
    else if (status === "attempted") attempted += 1;
    else notStarted += 1;
  }

  const total = totalChallenges;
  const remaining = total - resolved;
  const completionPercent = total === 0 ? 0 : Math.round((resolved / total) * 100);

  const categoryMap = new Map<
    ChallengeCategoryId,
    { total: number; resolved: number }
  >();

  for (const ch of challenges) {
    const bucket = categoryMap.get(ch.category) ?? { total: 0, resolved: 0 };
    bucket.total += 1;
    if (getStatus(ch.id, progress) === "resolved") bucket.resolved += 1;
    categoryMap.set(ch.category, bucket);
  }

  const byCategory = Array.from(categoryMap.entries()).map(([id, value]) => ({
    id,
    label: getCategoryLabel(id),
    total: value.total,
    resolved: value.resolved,
  }));

  return {
    total,
    resolved,
    remaining,
    attempted,
    notStarted,
    completionPercent,
    byCategory,
  };
}

export function getChallengeProgress(
  challengeId: string,
  progress: PracticeProgressFile
): ChallengeProgressRecord | null {
  return progress.challenges[challengeId] ?? null;
}
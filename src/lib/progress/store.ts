/**
 * Read/write practice progress to `.practice/progress.json`.
 */

import { promises as fs } from "fs";
import path from "path";
import type {
  ChallengeProgressRecord,
  ChallengeStatus,
  PracticeProgressFile,
} from "@/types/challenge";
import { getProgressFilePath } from "./constants";

const EMPTY: PracticeProgressFile = {
  version: 1,
  updatedAt: null,
  challenges: {},
};

/**
 * Load progress from disk, creating an empty file if missing.
 */
export async function loadProgress(): Promise<PracticeProgressFile> {
  const filePath = getProgressFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw) as PracticeProgressFile;
    return {
      version: parsed.version ?? 1,
      updatedAt: parsed.updatedAt ?? null,
      challenges: parsed.challenges ?? {},
    };
  } catch {
    await saveProgress(EMPTY);
    return { ...EMPTY };
  }
}

export async function saveProgress(data: PracticeProgressFile): Promise<void> {
  const filePath = getProgressFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  const payload: PracticeProgressFile = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(filePath, JSON.stringify(payload, null, 2), "utf-8");
}

/**
 * Merge a single challenge result into the progress file.
 */
export async function updateChallengeProgress(
  challengeId: string,
  record: Omit<ChallengeProgressRecord, "status"> & { status?: ChallengeStatus }
): Promise<PracticeProgressFile> {
  const current = await loadProgress();
  const status: ChallengeStatus =
    record.status ??
    (record.failed === 0 && record.total > 0 && record.passed === record.total
      ? "resolved"
      : record.passed > 0 || record.failed > 0
        ? "attempted"
        : "not_started");

  current.challenges[challengeId] = {
    status,
    lastRunAt: record.lastRunAt,
    passed: record.passed,
    failed: record.failed,
    total: record.total,
    failures: record.failures,
  };

  await saveProgress(current);
  return current;
}

export function resolveStatusFromCounts(
  passed: number,
  failed: number,
  total: number
): ChallengeStatus {
  if (total === 0) return "not_started";
  if (failed === 0 && passed === total) return "resolved";
  if (passed > 0 || failed > 0) return "attempted";
  return "not_started";
}
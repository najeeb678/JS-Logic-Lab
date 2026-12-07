/**
 * CLI entry: run Vitest for one challenge, persist results to `.practice/progress.json`.
 *
 * Usage: npm run check -- 001
 */

import { spawnSync } from "child_process";
import { existsSync, readFileSync, readdirSync } from "fs";
import path from "path";
import {
  resolveStatusFromCounts,
  updateChallengeProgress,
} from "../src/lib/progress/store";
import type { ChallengeTestFailure } from "../src/types/challenge";

interface VitestJsonReport {
  testResults?: Array<{
    name: string;
    assertionResults?: Array<{
      fullName: string;
      status: string;
      failureMessages?: string[];
    }>;
  }>;
  numPassedTests?: number;
  numFailedTests?: number;
  numTotalTests?: number;
}

function normalizeId(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) {
    throw new Error(`Invalid challenge id: "${raw}". Use e.g. 001 or 1.`);
  }
  return digits.padStart(3, "0");
}

function findExerciseDir(root: string, id: string): string {
  const exercisesRoot = path.join(root, "src", "exercises");
  const match = readdirSync(exercisesRoot).find((name) => name.startsWith(`${id}-`));
  if (!match) {
    throw new Error(`No exercise folder found for id ${id} in ${exercisesRoot}`);
  }
  return path.join(exercisesRoot, match);
}

function parseVitestJson(reportPath: string): {
  passed: number;
  failed: number;
  total: number;
  failures: ChallengeTestFailure[];
} {
  if (!existsSync(reportPath)) {
    return { passed: 0, failed: 0, total: 0, failures: [] };
  }
  const raw = readFileSync(reportPath, "utf-8");
  const data = JSON.parse(raw) as VitestJsonReport;
  const failures: ChallengeTestFailure[] = [];

  for (const file of data.testResults ?? []) {
    for (const assertion of file.assertionResults ?? []) {
      if (assertion.status === "failed") {
        failures.push({
          name: assertion.fullName,
          message: (assertion.failureMessages ?? []).join("\n").slice(0, 500),
        });
      }
    }
  }

  return {
    passed: data.numPassedTests ?? 0,
    failed: data.numFailedTests ?? 0,
    total: data.numTotalTests ?? 0,
    failures,
  };
}

async function main(): Promise<void> {
  const root = process.cwd();
  const rawArg = process.argv[2];
  if (!rawArg) {
    console.error("Usage: npm run check -- <challenge-id>");
    process.exit(1);
  }

  const id = normalizeId(rawArg);
  const exerciseDir = findExerciseDir(root, id);
  const testFile = path.join(exerciseDir, "solution.test.ts");
  if (!existsSync(testFile)) {
    throw new Error(`Missing test file: ${testFile}`);
  }

  const reportPath = path.join(root, ".practice", `vitest-${id}.json`);
  const relTest = path.relative(root, testFile);

  console.log(`\nJS Logic Lab — Challenge ${id}`);
  console.log(`Running: vitest run ${relTest}\n`);

  const result = spawnSync(
    "npx",
    [
      "vitest",
      "run",
      relTest,
      "--reporter=verbose",
      "--reporter=json",
      `--outputFile=${reportPath}`,
    ],
    {
      cwd: root,
      stdio: "inherit",
      env: { ...process.env },
    }
  );

  const summary = parseVitestJson(reportPath);
  const status = resolveStatusFromCounts(
    summary.passed,
    summary.failed,
    summary.total
  );

  await updateChallengeProgress(id, {
    status,
    lastRunAt: new Date().toISOString(),
    passed: summary.passed,
    failed: summary.failed,
    total: summary.total,
    failures: summary.failures,
  });

  console.log("\n--- Summary ---");
  console.log(`Challenge: ${id}`);
  console.log(`Tests: ${summary.passed}/${summary.total} passed`);
  console.log(`Status: ${status}`);
  console.log(`Progress saved to .practice/progress.json\n`);

  if (summary.failures.length > 0) {
    console.log("Failures:");
    for (const f of summary.failures.slice(0, 5)) {
      console.log(`  • ${f.name}`);
    }
    if (summary.failures.length > 5) {
      console.log(`  … and ${summary.failures.length - 5} more`);
    }
    console.log("");
  }

  process.exit(result.status === 0 ? 0 : 1);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
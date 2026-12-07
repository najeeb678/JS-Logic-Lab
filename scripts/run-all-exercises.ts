/**
 * Run Vitest for all exercise tests and update progress per challenge.
 */

import { spawnSync } from "child_process";
import { existsSync, readFileSync, readdirSync } from "fs";
import path from "path";
import {
  resolveStatusFromCounts,
  updateChallengeProgress,
} from "../src/lib/progress/store";

const root = process.cwd();

function exerciseIds(): string[] {
  const dir = path.join(root, "src", "exercises");
  return readdirSync(dir)
    .map((name) => name.slice(0, 3))
    .filter((id) => /^\d{3}$/.test(id))
    .sort();
}

async function main(): Promise<void> {
  const reportPath = path.join(root, ".practice", "vitest-all.json");
  const result = spawnSync(
    "npx",
    ["vitest", "run", "--reporter=verbose", "--reporter=json", `--outputFile=${reportPath}`],
    { cwd: root, stdio: "inherit" }
  );

  if (!existsSync(reportPath)) {
    process.exit(result.status ?? 1);
  }

  const report = JSON.parse(readFileSync(reportPath, "utf-8")) as {
    testResults?: Array<{
      name: string;
      assertionResults?: Array<{
        fullName: string;
        status: string;
        failureMessages?: string[];
      }>;
    }>;
  };

  const byChallenge = new Map<
    string,
    { passed: number; failed: number; total: number; failures: { name: string; message: string }[] }
  >();

  for (const id of exerciseIds()) {
    byChallenge.set(id, { passed: 0, failed: 0, total: 0, failures: [] });
  }

  for (const file of report.testResults ?? []) {
    const match = file.name.match(/exercises\/(\d{3})-/);
    if (!match) continue;
    const id = match[1];
    const bucket = byChallenge.get(id);
    if (!bucket) continue;
    for (const assertion of file.assertionResults ?? []) {
      bucket.total += 1;
      if (assertion.status === "failed") {
        bucket.failed += 1;
        bucket.failures.push({
          name: assertion.fullName,
          message: (assertion.failureMessages ?? []).join("\n").slice(0, 300),
        });
      } else {
        bucket.passed += 1;
      }
    }
  }

  for (const [id, summary] of byChallenge.entries()) {
    const status = resolveStatusFromCounts(
      summary.passed,
      summary.failed,
      summary.total
    );
    await updateChallengeProgress(id, {
      status,
      lastRunAt: new Date().toISOString(),
      ...summary,
    });
  }

  process.exit(result.status === 0 ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
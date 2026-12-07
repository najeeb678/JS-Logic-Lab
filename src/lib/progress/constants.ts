/**
 * Filesystem paths used by the test runner and Next.js progress API.
 */

import path from "path";

/** Project root (parent of `src` when running from Next.js or scripts). */
export function getProjectRoot(): string {
  return path.resolve(process.cwd());
}

export function getProgressFilePath(): string {
  return path.join(getProjectRoot(), ".practice", "progress.json");
}
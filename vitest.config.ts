/**
 * Vitest configuration for exercise solution tests under `src/exercises`.
 */

import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["src/exercises/**/solution.test.ts"],
    globals: false,
    reporters: process.env.VITEST_JSON_REPORT ? ["json"] : ["verbose"],
    outputFile: process.env.VITEST_JSON_OUTPUT,
    testTimeout: 15_000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
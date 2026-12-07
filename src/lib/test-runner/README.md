# Test runner

Challenge tests are executed by **Vitest** from the repository root.

- `npm run check -- <id>` → `scripts/run-exercise.ts` runs one `solution.test.ts`, writes `.practice/vitest-<id>.json`, then merges results into `.practice/progress.json`.
- `npm run check:all` → `scripts/run-all-exercises.ts` runs the full Vitest suite and updates every challenge entry.

The Next.js app never runs your solution code—only the CLI in your VS Code terminal does.
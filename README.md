# JS Logic Lab

JS Logic Lab is a **production-style JavaScript and TypeScript practice platform** built with Next.js. It contains **100 advanced challenges** focused on the kind of utility logic you write in mature frontend codebases: nested API normalization, validation rules, async caching, URL helpers, TypeScript narrowing, and multi-step pipelines.

**You write all challenge code in VS Code.** The browser dashboard is for reading instructions, tracking progress, and viewing Vitest results after you run tests locally.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the dashboard.

## Workflow

1. Browse challenges on the dashboard (**Challenges** in the sidebar).
2. Open a challenge and read the requirements.
3. In VS Code, edit the starter file under `src/exercises/<id>-<slug>/solution.ts`.
4. Run tests for that challenge:

```bash
npm run check -- 001
```

5. If tests fail, keep iterating in VS Code.
6. When **all** tests pass, the dashboard marks the challenge **Resolved** (auto-refresh every 3s, or click **Refresh**).

### Other commands

| Command | Purpose |
|--------|---------|
| `npm run check -- 047` | Run one challenge by id |
| `npm run check:all` | Run every challenge test and update progress |
| `npm run test:watch` | Vitest watch mode for all exercises |
| `npm run generate:challenges` | Regenerate exercise folders from `scripts/generate-challenges.py` |

## Progress and test communication

```
VS Code terminal                Filesystem                 Next.js dashboard
─────────────────              ─────────────              ─────────────────
npm run check -- 001  →  Vitest runs solution.test.ts
                    →  scripts/run-exercise.ts parses JSON report
                    →  writes .practice/progress.json
                                            →  GET /api/progress
                                            →  UI polls every 3s + manual Refresh
```

- Progress is stored in **`.practice/progress.json`** (not `localStorage`).
- A challenge is **Resolved** only when the latest run has **0 failures** and `passed === total`.
- If you break a previously passing solution, the next run sets status back to **Attempted**.
- Opening a challenge or editing a file does **not** change status.

## Project structure

```text
js-logic-lab/
├── .practice/progress.json       # Persistent challenge results
├── scripts/
│   ├── run-exercise.ts           # npm run check
│   ├── run-all-exercises.ts      # npm run check:all
│   └── generate-challenges.py    # Scaffolds 100 exercise folders
├── src/
│   ├── app/                      # Next.js App Router (dashboard)
│   ├── components/               # UI
│   ├── exercises/                # 100 challenges (solution.ts + tests)
│   └── lib/                      # Registry, progress helpers
└── vitest.config.ts
```

Each challenge folder contains:

| File | Role |
|------|------|
| `problem.ts` | Metadata for the dashboard |
| `data.ts` | Realistic mock inputs |
| `solution.ts` | **Your implementation** (starter stubs with TODOs) |
| `solution.test.ts` | Vitest specs (do not edit unless extending practice) |

## Adding a new challenge later

1. Add a definition in `scripts/generate-challenges.py` (or create a folder manually following the same layout).
2. Regenerate or copy an existing exercise folder pattern.
3. Export metadata from `problem.ts` and add an import to `src/lib/challenges/registry.ts` (or rerun the generator, which rebuilds the registry).
4. Run `npm run check -- <id>` once to verify the runner updates progress.

## Tech stack

- Next.js App Router, React, TypeScript (strict)
- Tailwind CSS
- Vitest (+ jsdom for React hook challenges)
- Zod (available for your solutions)
- Local JSON persistence for progress

## Tips

- Start with categories that match your weak spots; difficulties ramp from intermediate → expert across the catalog.
- Read `data.ts` and `solution.test.ts` to understand edge cases—tests encode the contract.
- Hook challenges (`089`–`094`) use `// @vitest-environment jsdom` in their test files.

Happy building — the goal is to **solve the logic yourself**, not to memorize answers.
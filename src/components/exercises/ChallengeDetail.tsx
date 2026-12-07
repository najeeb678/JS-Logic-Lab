"use client";

/**
 * Challenge detail view with instructions and latest Vitest results.
 */

import { useProgressPolling } from "@/lib/hooks/useProgressPolling";
import { getCategoryLabel } from "@/lib/challenges/categories";
import type {
  ChallengeProblem,
  ChallengeProgressRecord,
  ChallengeStatus,
} from "@/types/challenge";
import { Badge } from "@/components/ui/Badge";

export function ChallengeDetail({ challenge }: { challenge: ChallengeProblem }) {
  const { data, refresh } = useProgressPolling();
  const record = data?.progress.challenges[challenge.id];
  const status: ChallengeStatus = record?.status ?? "not_started";

  const resolved = status === "resolved";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <DetailHeader challenge={challenge} status={status} onRefresh={() => void refresh()} />

      <section className="rounded-xl border border-lab-border bg-lab-surface p-5">
        <h2 className="text-lg font-semibold text-white">Test results</h2>
        {!record ? (
          <p className="mt-2 text-sm text-lab-muted">
            No test run yet. Implement the solution in VS Code and run{" "}
            <code className="text-lab-accent">{challenge.testCommand}</code>
          </p>
        ) : (
          <TestResultsPanel resolved={resolved} record={record} />
        )}
      </section>

      <DocSection title="Problem description" body={challenge.description} />
      <DocSection title="Real-world context" body={challenge.realWorldContext} />
      <DocSection title="What you need to implement" body={challenge.implementSummary} />

      <section className="rounded-xl border border-lab-border bg-lab-surface p-5">
        <h2 className="text-lg font-semibold text-white">Function signatures</h2>
        <ul className="mt-3 space-y-2 font-mono text-sm text-emerald-200">
          {challenge.signatures.map((sig) => (
            <li key={sig} className="rounded-md bg-lab-panel px-3 py-2">
              {sig}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-lab-border bg-lab-surface p-5">
        <h2 className="text-lg font-semibold text-white">Examples</h2>
        <div className="mt-3 space-y-4">
          {challenge.examples.map((ex) => (
            <div key={ex.label} className="rounded-md border border-lab-border bg-lab-panel p-3 text-sm">
              <p className="font-medium text-white">{ex.label}</p>
              <p className="mt-2 text-lab-muted">
                <span className="text-gray-300">Input:</span> {ex.input}
              </p>
              <p className="mt-1 text-lab-muted">
                <span className="text-gray-300">Output:</span> {ex.output}
              </p>
            </div>
          ))}
        </div>
      </section>

      <BulletSection title="Requirements" items={challenge.requirements} />
      <BulletSection title="Edge cases" items={challenge.edgeCases} />
      <BulletSection title="Acceptance criteria" items={challenge.acceptanceCriteria} />

      <section className="rounded-xl border border-lab-border bg-lab-surface p-5">
        <h2 className="text-lg font-semibold text-white">Files to edit</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-300">
          {challenge.editFiles.map((f) => (
            <li key={f}>
              <code>{f}</code>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-lab-muted">
          Test command: <code className="text-lab-accent">{challenge.testCommand}</code>
        </p>
      </section>
    </div>
  );
}

function DetailHeader({
  challenge,
  status,
  onRefresh,
}: {
  challenge: ChallengeProblem;
  status: ChallengeStatus;
  onRefresh: () => void;
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <p className="font-mono text-sm text-lab-muted">Challenge {challenge.id}</p>
        <h1 className="mt-1 text-2xl font-semibold text-white">{challenge.title}</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge tone="info">{getCategoryLabel(challenge.category)}</Badge>
          <Badge tone="info">{challenge.difficulty}</Badge>
          <StatusBadge status={status} />
        </div>
      </div>
      <button
        type="button"
        onClick={onRefresh}
        className="rounded-md border border-lab-border bg-lab-panel px-3 py-2 text-xs hover:border-lab-accent"
      >
        Refresh results
      </button>
    </div>
  );
}

function TestResultsPanel({
  resolved,
  record,
}: {
  resolved: boolean;
  record: ChallengeProgressRecord;
}) {
  return (
    <div className="mt-3 rounded-md border border-lab-border bg-lab-panel p-4">
      <p className={`text-base font-semibold ${resolved ? "text-green-400" : "text-amber-300"}`}>
        {resolved ? "Challenge Resolved" : "Challenge Not Resolved"}
      </p>
      <p className="mt-2 text-sm text-gray-300">
        {record.passed}/{record.total} tests passed
        {record.failed > 0 ? ` · ${record.failed} failed` : ""}
      </p>
      <p className="mt-1 text-xs text-lab-muted">
        Last run: {record.lastRunAt ? new Date(record.lastRunAt).toLocaleString() : "—"}
      </p>
      {record.failures.length > 0 && (
        <ul className="mt-4 space-y-2 text-xs text-red-200">
          {record.failures.slice(0, 8).map((f) => (
            <li key={f.name} className="rounded border border-red-900/50 bg-red-950/30 p-2">
              <p className="font-medium">{f.name}</p>
              <pre className="mt-1 whitespace-pre-wrap text-red-300/90">{f.message}</pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DocSection({ title, body }: { title: string; body: string }) {
  return (
    <section className="rounded-xl border border-lab-border bg-lab-surface p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-300">{body}</p>
    </section>
  );
}

function BulletSection({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-xl border border-lab-border bg-lab-surface p-5">
      <h2 className="text-lg font-semibold text-white">{title}</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-gray-300">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function StatusBadge({ status }: { status: ChallengeStatus }) {
  if (status === "resolved") return <Badge tone="success">Resolved</Badge>;
  if (status === "attempted") return <Badge tone="warning">Attempted</Badge>;
  return <Badge>Not Started</Badge>;
}
"use client";

/**
 * Searchable, filterable challenge listing with live status from progress API.
 */

import Link from "next/link";
import { useMemo, useState } from "react";
import { CHALLENGE_CATEGORIES, getCategoryLabel } from "@/lib/challenges/categories";
import { challenges } from "@/lib/challenges/registry";
import { useProgressPolling } from "@/lib/hooks/useProgressPolling";
import type {
  ChallengeCategoryId,
  ChallengeDifficulty,
  ChallengeStatus,
} from "@/types/challenge";
import { Badge } from "@/components/ui/Badge";

export function ChallengeList() {
  const { data } = useProgressPolling();
  const progress = data?.progress;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ChallengeCategoryId | "all">("all");
  const [difficulty, setDifficulty] = useState<ChallengeDifficulty | "all">("all");
  const [status, setStatus] = useState<ChallengeStatus | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return challenges.filter((ch) => {
      if (category !== "all" && ch.category !== category) return false;
      if (difficulty !== "all" && ch.difficulty !== difficulty) return false;
      const st = progress?.challenges[ch.id]?.status ?? "not_started";
      if (status !== "all" && st !== status) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.shortDescription.toLowerCase().includes(q) ||
        ch.id.includes(q)
      );
    });
  }, [category, difficulty, progress, query, status]);

  return (
    <div className="space-y-4">
      <ListFilters
        query={query}
        setQuery={setQuery}
        category={category}
        setCategory={setCategory}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
        status={status}
        setStatus={setStatus}
      />

      <p className="text-sm text-lab-muted">
        Showing {filtered.length} of {challenges.length} challenges
      </p>

      <ViewTable
        items={filtered}
        getStatus={(id) => progress?.challenges[id]?.status ?? "not_started"}
      />
    </div>
  );
}

function ListFilters(props: {
  query: string;
  setQuery: (v: string) => void;
  category: ChallengeCategoryId | "all";
  setCategory: (v: ChallengeCategoryId | "all") => void;
  difficulty: ChallengeDifficulty | "all";
  setDifficulty: (v: ChallengeDifficulty | "all") => void;
  status: ChallengeStatus | "all";
  setStatus: (v: ChallengeStatus | "all") => void;
}) {
  return (
    <div className="grid gap-3 rounded-xl border border-lab-border bg-lab-surface p-4 md:grid-cols-4">
      <input
        value={props.query}
        onChange={(e) => props.setQuery(e.target.value)}
        placeholder="Search title, description, id…"
        className="rounded-md border border-lab-border bg-lab-panel px-3 py-2 text-sm md:col-span-2"
      />
      <select
        value={props.category}
        onChange={(e) => props.setCategory(e.target.value as ChallengeCategoryId | "all")}
        className="rounded-md border border-lab-border bg-lab-panel px-3 py-2 text-sm"
      >
        <option value="all">All categories</option>
        {CHALLENGE_CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>
      <select
        value={props.difficulty}
        onChange={(e) => props.setDifficulty(e.target.value as ChallengeDifficulty | "all")}
        className="rounded-md border border-lab-border bg-lab-panel px-3 py-2 text-sm"
      >
        <option value="all">All difficulties</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
        <option value="expert">Expert</option>
      </select>
      <select
        value={props.status}
        onChange={(e) => props.setStatus(e.target.value as ChallengeStatus | "all")}
        className="rounded-md border border-lab-border bg-lab-panel px-3 py-2 text-sm md:col-span-2"
      >
        <option value="all">All statuses</option>
        <option value="not_started">Not Started</option>
        <option value="attempted">Attempted</option>
        <option value="resolved">Resolved</option>
      </select>
    </div>
  );
}

function ViewTable({
  items,
  getStatus,
}: {
  items: typeof challenges;
  getStatus: (id: string) => ChallengeStatus;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-lab-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-lab-surface text-lab-muted">
          <tr>
            <th className="px-4 py-3 font-medium">#</th>
            <th className="px-4 py-3 font-medium">Challenge</th>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Difficulty</th>
            <th className="px-4 py-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-lab-border bg-lab-panel/40">
          {items.map((ch) => {
            const st = getStatus(ch.id);
            return (
              <tr key={ch.id} className="hover:bg-lab-panel/80">
                <td className="px-4 py-3 font-mono text-lab-muted">{ch.id}</td>
                <td className="px-4 py-3">
                  <Link href={`/exercises/${ch.id}`} className="font-medium text-white hover:text-lab-accent">
                    {ch.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-lab-muted">{ch.shortDescription}</p>
                </td>
                <td className="px-4 py-3 text-xs text-gray-300">{getCategoryLabel(ch.category)}</td>
                <td className="px-4 py-3">
                  <Badge tone="info">{ch.difficulty}</Badge>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={st} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ status }: { status: ChallengeStatus }) {
  if (status === "resolved") return <Badge tone="success">Resolved</Badge>;
  if (status === "attempted") return <Badge tone="warning">Attempted</Badge>;
  return <Badge>Not Started</Badge>;
}
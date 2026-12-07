/**
 * Shared challenge metadata types for the dashboard and exercise modules.
 */

export type ChallengeDifficulty = "intermediate" | "advanced" | "expert";

export type ChallengeCategoryId =
  | "array-object"
  | "nested-extraction"
  | "normalization"
  | "hierarchy-recursion"
  | "business-validation"
  | "typescript-utilities"
  | "async-caching"
  | "url-regex-string"
  | "react-hooks"
  | "integrated";

export type ChallengeStatus = "not_started" | "attempted" | "resolved";

export interface ChallengeExample {
  label: string;
  input: string;
  output: string;
}

export interface ChallengeProblem {
  id: string;
  slug: string;
  number: number;
  title: string;
  category: ChallengeCategoryId;
  difficulty: ChallengeDifficulty;
  shortDescription: string;
  description: string;
  realWorldContext: string;
  implementSummary: string;
  signatures: string[];
  examples: ChallengeExample[];
  requirements: string[];
  edgeCases: string[];
  acceptanceCriteria: string[];
  editFiles: string[];
  testCommand: string;
}

export interface ChallengeTestFailure {
  name: string;
  message: string;
}

export interface ChallengeProgressRecord {
  status: ChallengeStatus;
  lastRunAt: string | null;
  passed: number;
  failed: number;
  total: number;
  failures: ChallengeTestFailure[];
}

export interface PracticeProgressFile {
  version: number;
  updatedAt: string | null;
  challenges: Record<string, ChallengeProgressRecord>;
}
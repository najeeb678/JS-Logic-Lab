/**
 * Human-readable labels and ordering for challenge categories.
 */

import type { ChallengeCategoryId } from "@/types/challenge";

export interface CategoryMeta {
  id: ChallengeCategoryId;
  label: string;
  order: number;
}

export const CHALLENGE_CATEGORIES: CategoryMeta[] = [
  { id: "array-object", label: "Advanced Array and Object Manipulation", order: 1 },
  { id: "nested-extraction", label: "Complex Nested Data Extraction", order: 2 },
  { id: "normalization", label: "Data Normalization and Transformation", order: 3 },
  { id: "hierarchy-recursion", label: "Hierarchical Structures and Recursion", order: 4 },
  { id: "business-validation", label: "Business Logic and Validation", order: 5 },
  { id: "typescript-utilities", label: "Advanced TypeScript Utilities", order: 6 },
  { id: "async-caching", label: "Async Operations, Caching and Concurrency", order: 7 },
  { id: "url-regex-string", label: "URL, Regex and String Utilities", order: 8 },
  { id: "react-hooks", label: "React Hooks and Reusable Frontend Utilities", order: 9 },
  { id: "integrated", label: "Real-world Integrated Challenges", order: 10 },
];

export function getCategoryLabel(id: ChallengeCategoryId): string {
  return CHALLENGE_CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
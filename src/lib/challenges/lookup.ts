/**
 * Lookup helpers for challenge detail routes.
 */

import { challenges } from "./registry";
import type { ChallengeProblem } from "@/types/challenge";

export function getChallengeByRouteId(routeId: string): ChallengeProblem | undefined {
  const normalized = routeId.padStart(3, "0");
  return challenges.find((c) => c.id === normalized || c.slug === routeId);
}
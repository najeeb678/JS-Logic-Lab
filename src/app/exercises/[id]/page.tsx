/**
 * Challenge detail page — instructions and latest test results.
 */

import { notFound } from "next/navigation";
import { ChallengeDetail } from "@/components/exercises/ChallengeDetail";
import { getChallengeByRouteId } from "@/lib/challenges/lookup";

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const challenge = getChallengeByRouteId(id);
  if (!challenge) notFound();
  return <ChallengeDetail challenge={challenge} />;
}
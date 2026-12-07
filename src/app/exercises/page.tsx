/**
 * Challenge catalog with filters and search.
 */

import { ChallengeList } from "@/components/exercises/ChallengeList";

export default function ExercisesPage() {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold text-white">Challenges</h2>
      <ChallengeList />
    </div>
  );
}
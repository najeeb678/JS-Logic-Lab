/**
 * Dashboard home — progress overview and category breakdown.
 */

import { OverviewCards } from "@/components/dashboard/OverviewCards";

export default function HomePage() {
  return (
    <div>
      <h2 className="mb-6 text-2xl font-semibold text-white">Progress overview</h2>
      <OverviewCards />
    </div>
  );
}
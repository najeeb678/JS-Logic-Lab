/**
 * Application chrome: sidebar navigation + main content area.
 */

import Link from "next/link";
import { ProgressHeader } from "@/components/progress/ProgressHeader";

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/exercises", label: "Challenges" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-100">
      <ProgressHeader />
      <div className="flex">
        <aside className="hidden w-56 shrink-0 border-r border-lab-border bg-lab-surface p-4 md:block">
          <nav className="space-y-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-3 py-2 text-sm text-gray-300 hover:bg-lab-panel hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 rounded-md border border-lab-border bg-lab-panel p-3 text-xs text-lab-muted">
            <p className="font-medium text-gray-200">Workflow</p>
            <p className="mt-2">
              Edit solutions in VS Code, then run{" "}
              <code className="text-lab-accent">npm run check -- 001</code>
            </p>
          </div>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
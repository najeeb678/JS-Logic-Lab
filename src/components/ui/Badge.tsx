/**
 * Small status/difficulty badge for challenge lists.
 */

import { cn } from "@/lib/utils/cn";

interface BadgeProps {
  children: React.ReactNode;
  tone?: "default" | "success" | "warning" | "danger" | "info";
}

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  default: "bg-lab-panel text-gray-200 border-lab-border",
  success: "bg-green-950/50 text-green-300 border-green-800",
  warning: "bg-amber-950/50 text-amber-300 border-amber-800",
  danger: "bg-red-950/50 text-red-300 border-red-800",
  info: "bg-blue-950/50 text-blue-300 border-blue-800",
};

export function Badge({ children, tone = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}
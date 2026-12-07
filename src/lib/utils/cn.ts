/**
 * Minimal className join helper for Tailwind composition.
 */

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
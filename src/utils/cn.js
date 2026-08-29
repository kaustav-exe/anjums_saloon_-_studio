/**
 * Lightweight class name utility — merges strings, filters falsy values.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

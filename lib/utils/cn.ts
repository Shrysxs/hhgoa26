/**
 * className merging utility.
 * Combines clsx (conditional class logic) with tailwind-merge
 * (resolves Tailwind class conflicts).
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge class names, resolving Tailwind conflicts.
 * Usage: cn("px-4 py-2", isActive && "bg-green-700", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

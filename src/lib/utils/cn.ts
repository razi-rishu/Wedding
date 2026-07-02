import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Compose conditional class names with `clsx`, then resolve conflicting Tailwind
 * utilities so the last one wins (`tailwind-merge`). Use wherever a component
 * accepts a `className` override.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

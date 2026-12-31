import { clsx, type ClassValue } from "clsx"

/** Joins class names. Conflicting Tailwind utilities are not merged: name each property once. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

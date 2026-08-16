import { clsx, type ClassValue } from 'clsx';

/** Combines class names — replaces tailwind-merge now that Tailwind is removed. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

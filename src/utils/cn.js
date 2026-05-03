import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Merge Tailwind class names safely (handles conflicts).
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

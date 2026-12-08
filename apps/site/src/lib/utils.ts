import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Custom properties for a `style` prop. */
export type CSSVariables = Record<`--${string}`, string>;

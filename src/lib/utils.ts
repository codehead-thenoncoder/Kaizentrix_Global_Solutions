/**
 * @file Tailwind Class Merge Utility
 * @module src/lib/utils
 * @description Shared cn(...) helper combining clsx and tailwind-merge.
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

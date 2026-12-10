// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Maps bright brand accents (#59B0A0, #52B1E0) to darkened shades (#246B5E, #1B658A)
 * that achieve > 4.5:1 WCAG AA contrast ratio when used as text on white/light backgrounds.
 */
export function getAccessibleTextColor(hex: string): string {
  const upper = hex?.trim().toUpperCase();
  if (upper === "#59B0A0") return "#246B5E";
  if (upper === "#52B1E0") return "#1B658A";
  return hex || "#4E427F";
}

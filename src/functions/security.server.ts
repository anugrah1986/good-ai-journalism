// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import { createHash } from "node:crypto";
import { getRequestIP } from "@tanstack/react-start/server";

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitBucket>();

/**
 * Simple in-memory sliding window rate limiter by action + IP/identifier.
 */
export function checkRateLimit(
  bucketKey: string,
  maxAttempts: number,
  windowMs: number,
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(bucketKey);

  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(bucketKey, {
      count: 1,
      resetAt: now + windowMs,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= maxAttempts) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export function resetRateLimit(bucketKey: string): void {
  rateLimitStore.delete(bucketKey);
}

export function getClientIp(): string {
  try {
    return getRequestIP({ xForwardedFor: true }) || "unknown";
  } catch {
    return "unknown";
  }
}

/**
 * Hashes a session token with SHA-256 before storing or querying in MySQL
 * (OWASP A02: prevents session hijacking if database is compromised).
 */
export function hashSessionToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

/**
 * Sanitizes rich HTML content to prevent Stored XSS (OWASP A03).
 * Strips dangerous tags (<script>, <iframe>, <object>, <embed>, <form>, <style>, <svg>, <math>)
 * and removes all inline event handlers (on*) and javascript:/data:/vbscript: URIs.
 */
export function sanitizeHtml(dirty: string): string {
  if (!dirty) return "";
  return dirty
    .replace(
      /<\s*(script|iframe|object|embed|form|style|svg|math|link|meta|base)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
      "",
    )
    .replace(
      /<\s*\/?\s*(script|iframe|object|embed|form|style|svg|math|link|meta|base)[^>]*>/gi,
      "",
    )
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /(href|src|xlink:href|action|formaction)\s*=\s*(?:"\s*(?:javascript|vbscript|data):[^"]*"|'\s*(?:javascript|vbscript|data):[^']*'|(?:\s*(?:javascript|vbscript|data):[^\s>]+))/gi,
      '$1="#"',
    );
}

/**
 * Ensures URLs only use safe protocols (http://, https://, or relative /)
 * to prevent javascript: URI XSS (OWASP A03).
 */
export function sanitizeUrl(url: string | null | undefined, fallback = ""): string {
  if (!url) return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (trimmed === "#") return "#";
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch {
    // Invalid URL falls back
  }
  return fallback;
}

const ALLOWED_UPLOAD_EXTENSIONS = new Set([
  ".pdf",
  ".zip",
  ".md",
  ".txt",
  ".csv",
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
]);

export function validateUploadFile(
  ext: string,
  byteLength: number,
  isImage: boolean,
): { valid: true } | { valid: false; error: string } {
  if (!ALLOWED_UPLOAD_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      error: `Tipe file "${ext}" tidak diizinkan demi keamanan. Gunakan PDF, ZIP, MD, CSV, atau gambar (JPG/PNG/WebP/AVIF).`,
    };
  }

  const maxBytes = isImage ? 5 * 1024 * 1024 : 15 * 1024 * 1024;
  if (byteLength > maxBytes) {
    return {
      valid: false,
      error: `Ukuran file terlalu besar (maksimal ${isImage ? "5 MB untuk gambar" : "15 MB untuk dokumen"}).`,
    };
  }

  return { valid: true };
}

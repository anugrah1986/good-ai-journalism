// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import fs from "node:fs";
import path from "node:path";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

function resolveDatabaseUrl(): string {
  // 1. Always load .env from disk to catch updates
  const candidates = [
    path.resolve(process.cwd(), ".env"),
    path.resolve(process.cwd(), "..", ".env"),
    "/var/www/good-ai-journalism/.env",
  ];

  for (const envPath of candidates) {
    if (fs.existsSync(envPath)) {
      try {
        const content = fs.readFileSync(envPath, "utf8");
        for (const line of content.split(/\r?\n/)) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith("#")) continue;
          const eqIdx = trimmed.indexOf("=");
          if (eqIdx === -1) continue;
          const key = trimmed.slice(0, eqIdx).trim();
          let val = trimmed.slice(eqIdx + 1).trim();
          if (
            (val.startsWith('"') && val.endsWith('"')) ||
            (val.startsWith("'") && val.endsWith("'"))
          ) {
            val = val.slice(1, -1);
          }
          if (val) {
            process.env[key] = val;
          }
        }
      } catch {
        // ignore read error
      }
      break;
    }
  }

  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  // 2. Support standard DB_USER / DB_PASSWORD / DB_HOST / DB_NAME env vars
  const dbUser = process.env.DB_USER || process.env.DB_USERNAME;
  const dbPass = process.env.DB_PASSWORD ?? process.env.DB_PASS ?? "";
  const dbHost = process.env.DB_HOST || "127.0.0.1";
  const dbPort = process.env.DB_PORT || "3306";
  const dbName = process.env.DB_NAME || process.env.DB_DATABASE || "good_ai_journalism";

  if (dbUser) {
    const auth = dbPass
      ? `${encodeURIComponent(dbUser)}:${encodeURIComponent(dbPass)}`
      : encodeURIComponent(dbUser);
    return `mysql://${auth}@${dbHost}:${dbPort}/${dbName}`;
  }

  return "mysql://root@127.0.0.1:3306/good_ai_journalism";
}

const connectionUrl = resolveDatabaseUrl();

declare global {
  var __mysqlPool: mysql.Pool | undefined;
  var __mysqlPoolUri: string | undefined;
}

if (globalThis.__mysqlPool && globalThis.__mysqlPoolUri !== connectionUrl) {
  try {
    globalThis.__mysqlPool.end().catch(() => {});
  } catch {
    // ignore pool close error
  }
  globalThis.__mysqlPool = undefined;
}

const pool =
  globalThis.__mysqlPool ??
  mysql.createPool({
    uri: connectionUrl,
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 10,
    idleTimeout: 60000,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
  });

globalThis.__mysqlPool = pool;
globalThis.__mysqlPoolUri = connectionUrl;

export const db = drizzle(pool);
export { pool };

import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

const connectionUrl = process.env.DATABASE_URL || "mysql://root@127.0.0.1:3306/good_ai_journalism";

declare global {
  var __mysqlPool: mysql.Pool | undefined;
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

if (process.env.NODE_ENV !== "production") {
  globalThis.__mysqlPool = pool;
}

export const db = drizzle(pool);
export { pool };

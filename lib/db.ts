import mysql, { type Pool } from "mysql2/promise";

declare global {
  // Reuse one pool during Next.js development hot reloads.
  // eslint-disable-next-line no-var
  var mysqlPool: Pool | undefined;
}

function createPool(): Pool {
  const required = ["DB_HOST", "DB_USER", "DB_NAME"] as const;
  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  return mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: "utf8mb4",
    timezone: "Z",
  });
}

export const db = global.mysqlPool ?? createPool();

if (process.env.NODE_ENV !== "production") {
  global.mysqlPool = db;
}

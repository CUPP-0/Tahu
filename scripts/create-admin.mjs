import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { scryptSync, randomBytes } from "node:crypto";
import mysql from "mysql2/promise";

const rl = createInterface({ input: stdin, output: stdout });
const ask = (label) => rl.question(label);
let connection;
try {
  const name = (await ask("Nama admin: ")).trim();
  const email = (await ask("Email admin: ")).trim().toLowerCase();
  const password = await ask("Password admin (min. 12 karakter): ");
  if (name.length < 2 || !email.includes("@") || password.length < 12) {
    throw new Error("Input tidak valid. Password admin minimal 12 karakter.");
  }
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  const passwordHash = `scrypt:${salt}:${hash}`;
  connection = await mysql.createConnection({
    host: process.env.DB_HOST, port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER, password: process.env.DB_PASSWORD ?? "",
    database: process.env.DB_NAME,
  });
  await connection.execute(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')",
    [name, email, passwordHash],
  );
  console.log("Admin berhasil dibuat:", email);
} catch (error) {
  console.error("Gagal membuat admin:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  if (connection) await connection.end();
  rl.close();
}

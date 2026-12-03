import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSession, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

const schema = z.object({
  email: z.string().trim().email().max(190),
  password: z.string().min(1).max(72),
});

export async function POST(request: NextRequest) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ message: "Email atau password tidak valid." }, { status: 400 });
    }

    const [rows] = await db.execute(
      "SELECT id, name, email, password_hash, role FROM users WHERE email = ? LIMIT 1",
      [parsed.data.email.toLowerCase()],
    );
    const users = rows as Array<{ id: number; name: string; email: string; password_hash: string; role: "user" | "admin" }>;
    const user = users[0];

    if (!user || !(await verifyPassword(parsed.data.password, user.password_hash))) {
      return NextResponse.json({ message: "Email atau password salah." }, { status: 401 });
    }

    await createSession(user.id);
    return NextResponse.json({ message: "Login berhasil.", user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ message: "Terjadi kesalahan pada server." }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createSession, hashPassword } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(190),
  password: z.string().min(8).max(72),
});

export async function POST(request: NextRequest) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ message: "Periksa kembali nama, email, dan password (minimal 8 karakter)." }, { status: 400 });
    }

    const { name, email, password } = parsed.data;
    const passwordHash = await hashPassword(password);
    const [result] = await db.execute(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email.toLowerCase(), passwordHash],
    );
    const userId = Number((result as { insertId: number }).insertId);
    await createSession(userId);

    return NextResponse.json({ message: "Pendaftaran berhasil.", user: { id: userId, name, email: email.toLowerCase(), role: "user" } }, { status: 201 });
  } catch (error) {
    if ((error as { code?: string }).code === "ER_DUP_ENTRY") {
      return NextResponse.json({ message: "Email sudah terdaftar." }, { status: 409 });
    }
    console.error("Register error:", error);
    return NextResponse.json({ message: "Terjadi kesalahan pada server." }, { status: 500 });
  }
}

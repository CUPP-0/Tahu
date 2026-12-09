import { randomInt, createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "admin") return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  const body = await request.json() as { claim_id?: number };
  if (typeof body.claim_id !== "number" || !Number.isInteger(body.claim_id)) return NextResponse.json({ message: "ID klaim tidak valid." }, { status: 400 });
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const hash = createHash("sha256").update(code).digest("hex");
  try {
    const [result] = await db.execute(
      `UPDATE handovers h JOIN claims c ON c.id=h.claim_id
       SET h.verification_code_hash=?, h.status='scheduled', h.scheduled_at=UTC_TIMESTAMP()
       WHERE h.claim_id=? AND c.status='approved' AND h.status IN ('pending','scheduled')`,
      [hash, body.claim_id],
    );
    if ((result as { affectedRows: number }).affectedRows === 0) return NextResponse.json({ message: "Serah terima tidak ditemukan atau klaim belum disetujui." }, { status: 404 });
    return NextResponse.json({ message: "Kode serah terima dibuat. Bagikan kode ini secara langsung kepada pemilik dan penemu.", verification_code: code });
  } catch (error) {
    console.error("Generate handover code error:", error);
    return NextResponse.json({ message: "Gagal membuat kode serah terima." }, { status: 500 });
  }
}

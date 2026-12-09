import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Login diperlukan." }, { status: 401 });
  const body = await request.json() as { claim_id?: number; verification_code?: string };
  if (typeof body.claim_id !== "number" || !Number.isInteger(body.claim_id) || !/^\d{6}$/.test(body.verification_code ?? "")) {
    return NextResponse.json({ message: "ID klaim atau kode verifikasi tidak valid." }, { status: 400 });
  }
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute(
      `SELECT h.id, h.verification_code_hash, h.status, c.report_id, c.claimant_id, r.user_id AS finder_id
       FROM handovers h JOIN claims c ON c.id=h.claim_id JOIN reports r ON r.id=c.report_id
       WHERE h.claim_id=? FOR UPDATE`,
      [body.claim_id],
    );
    const handover = (rows as Array<{id:number;verification_code_hash:string|null;status:string;report_id:number;claimant_id:number;finder_id:number}>)[0];
    if (!handover || handover.status !== "scheduled" || !handover.verification_code_hash ||
      (handover.claimant_id !== user.id && handover.finder_id !== user.id)) {
      await connection.rollback();
      return NextResponse.json({ message: "Serah terima tidak tersedia untuk akun ini." }, { status: 404 });
    }
    const submitted = createHash("sha256").update(body.verification_code!).digest();
    const expected = Buffer.from(handover.verification_code_hash, "hex");
    if (submitted.length !== expected.length || !timingSafeEqual(submitted, expected)) {
      await connection.rollback();
      return NextResponse.json({ message: "Kode verifikasi salah." }, { status: 400 });
    }
    await connection.execute("UPDATE handovers SET status='completed', completed_at=UTC_TIMESTAMP() WHERE id=?", [handover.id]);
    await connection.execute("UPDATE reports SET status='resolved' WHERE id=?", [handover.report_id]);
    await connection.commit();
    return NextResponse.json({ message: "Serah terima berhasil dikonfirmasi." });
  } catch (error) {
    await connection.rollback();
    console.error("Confirm handover error:", error);
    return NextResponse.json({ message: "Gagal mengonfirmasi serah terima." }, { status: 500 });
  } finally {
    connection.release();
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  try {
    const [rows] = await db.execute(
      `SELECT cl.id, cl.ownership_answer, cl.status, cl.created_at, r.title AS report_title,
       u.name AS claimant_name, u.email AS claimant_email, r.secret_details
       FROM claims cl JOIN reports r ON r.id = cl.report_id
       JOIN users u ON u.id = cl.claimant_id
       WHERE cl.status IN ('submitted', 'under_review') ORDER BY cl.created_at ASC`,
    );
    return NextResponse.json({ claims: rows });
  } catch (error) {
    console.error("Admin claims error:", error);
    return NextResponse.json({ message: "Gagal mengambil klaim." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const admin = await getCurrentUser();
  if (!admin || admin.role !== "admin") return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  const body = await request.json() as { claim_id?: number; action?: string; note?: string };
  if (!Number.isInteger(body.claim_id) || !["approve", "reject"].includes(body.action ?? "")) {
    return NextResponse.json({ message: "Aksi klaim tidak valid." }, { status: 400 });
  }
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.execute("SELECT id, report_id, status FROM claims WHERE id = ? FOR UPDATE", [body.claim_id]);
    const claim = (rows as Array<{ id: number; report_id: number; status: string }>)[0];
    if (!claim || !["submitted", "under_review"].includes(claim.status)) {
      await connection.rollback();
      return NextResponse.json({ message: "Klaim tidak ditemukan atau sudah diproses." }, { status: 404 });
    }
    const status = body.action === "approve" ? "approved" : "rejected";
    await connection.execute(
      "UPDATE claims SET status = ?, reviewed_by = ?, reviewed_at = UTC_TIMESTAMP(), review_note = ? WHERE id = ?",
      [status, admin.id, (body.note ?? "").slice(0, 1000), claim.id],
    );
    if (status === "approved") {
      await connection.execute("UPDATE reports SET status = 'matched' WHERE id = ?", [claim.report_id]);
      await connection.execute("INSERT INTO handovers (claim_id) VALUES (?)", [claim.id]);
    }
    await connection.commit();
    return NextResponse.json({ message: status === "approved" ? "Klaim disetujui. Atur proses serah terima." : "Klaim ditolak." });
  } catch (error) {
    await connection.rollback();
    console.error("Moderate claim error:", error);
    return NextResponse.json({ message: "Gagal memproses klaim." }, { status: 500 });
  } finally {
    connection.release();
  }
}

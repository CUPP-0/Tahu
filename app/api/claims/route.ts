import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";
const schema = z.object({
  report_id: z.coerce.number().int().positive(),
  ownership_answer: z.string().trim().min(20).max(3000),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  try {
    const [rows] = await db.execute(
      `SELECT cl.id, cl.status, cl.ownership_answer, cl.created_at, r.id AS report_id,
       r.title, r.type, cl.review_note
       FROM claims cl JOIN reports r ON r.id = cl.report_id
       WHERE cl.claimant_id = ? ORDER BY cl.created_at DESC`,
      [user.id],
    );
    return NextResponse.json({ claims: rows });
  } catch (error) {
    console.error("Claims list error:", error);
    return NextResponse.json({ message: "Gagal mengambil klaim." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Login diperlukan." }, { status: 401 });
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ message: "Jawaban kepemilikan minimal 20 karakter." }, { status: 400 });

  try {
    const [reports] = await db.execute("SELECT id, user_id, type, status FROM reports WHERE id = ? LIMIT 1", [parsed.data.report_id]);
    const report = (reports as Array<{ id: number; user_id: number; type: string; status: string }>)[0];
    if (!report || report.status !== "published" || report.type !== "found") {
      return NextResponse.json({ message: "Laporan temuan tidak tersedia untuk diklaim." }, { status: 404 });
    }
    if (report.user_id === user.id) return NextResponse.json({ message: "Kamu tidak dapat mengklaim laporan sendiri." }, { status: 400 });
    const [existing] = await db.execute(
      "SELECT id FROM claims WHERE report_id = ? AND claimant_id = ? AND status IN ('submitted', 'under_review', 'approved') LIMIT 1",
      [report.id, user.id],
    );
    if ((existing as unknown[]).length) return NextResponse.json({ message: "Kamu sudah memiliki klaim aktif untuk laporan ini." }, { status: 409 });

    const [result] = await db.execute(
      "INSERT INTO claims (report_id, claimant_id, ownership_answer) VALUES (?, ?, ?)",
      [report.id, user.id, parsed.data.ownership_answer],
    );
    return NextResponse.json({ message: "Klaim dikirim untuk diverifikasi admin.", claim_id: Number((result as { insertId: number }).insertId) }, { status: 201 });
  } catch (error) {
    console.error("Create claim error:", error);
    return NextResponse.json({ message: "Gagal mengirim klaim." }, { status: 500 });
  }
}

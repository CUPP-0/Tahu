import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  try {
    const [rows] = await db.execute(
      `SELECT r.id, r.type, r.title, r.description, r.brand, r.color, r.location_label,
       r.occurred_at, r.status, r.secret_details, r.created_at, u.name AS reporter_name,
       c.name AS category_name
       FROM reports r JOIN users u ON u.id = r.user_id
       JOIN categories c ON c.id = r.category_id
       WHERE r.status = 'pending' ORDER BY r.created_at ASC`,
    );
    return NextResponse.json({ reports: rows });
  } catch (error) {
    console.error("Admin reports error:", error);
    return NextResponse.json({ message: "Gagal mengambil laporan pending." }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  const body = await request.json() as { report_id?: number; action?: string };
  if (typeof body.report_id !== "number" || !Number.isInteger(body.report_id) || !["publish", "reject"].includes(body.action ?? "")) {
    return NextResponse.json({ message: "Aksi moderasi tidak valid." }, { status: 400 });
  }
  try {
    const status = body.action === "publish" ? "published" : "rejected";
    const [result] = await db.execute("UPDATE reports SET status = ? WHERE id = ? AND status = 'pending'", [status, body.report_id]);
    if ((result as { affectedRows: number }).affectedRows === 0) return NextResponse.json({ message: "Laporan tidak ditemukan atau sudah dimoderasi." }, { status: 404 });
    return NextResponse.json({ message: status === "published" ? "Laporan diterbitkan." : "Laporan ditolak." });
  } catch (error) {
    console.error("Moderate report error:", error);
    return NextResponse.json({ message: "Gagal memoderasi laporan." }, { status: 500 });
  }
}

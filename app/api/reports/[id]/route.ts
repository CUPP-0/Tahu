import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export const runtime = "nodejs";

type Context = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Context) {
  const { id } = await params;
  try {
    const [rows] = await db.execute(
      `SELECT r.id, r.type, r.title, r.description, r.brand, r.color, r.location_label,
       r.occurred_at, r.created_at, c.name AS category_name,
       (SELECT ri.image_url FROM report_images ri WHERE ri.report_id = r.id ORDER BY ri.id LIMIT 1) AS image_url
       FROM reports r JOIN categories c ON c.id = r.category_id
       WHERE r.id = ? AND r.status = 'published' LIMIT 1`,
      [id],
    );
    const report = (rows as Record<string, unknown>[])[0];
    if (!report) return NextResponse.json({ message: "Laporan tidak ditemukan." }, { status: 404 });
    return NextResponse.json({ report });
  } catch (error) {
    console.error("Report detail error:", error);
    return NextResponse.json({ message: "Gagal mengambil detail laporan." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  const { id } = await params;
  try {
    const [result] = await db.execute(
      "UPDATE reports SET status = 'rejected' WHERE id = ? AND user_id = ? AND status IN ('pending', 'published')",
      [id, user.id],
    );
    if ((result as { affectedRows: number }).affectedRows === 0) {
      return NextResponse.json({ message: "Laporan tidak ditemukan atau tidak dapat ditarik." }, { status: 404 });
    }
    return NextResponse.json({ message: "Laporan berhasil ditarik." });
  } catch (error) {
    console.error("Withdraw report error:", error);
    return NextResponse.json({ message: "Gagal menarik laporan." }, { status: 500 });
  }
}

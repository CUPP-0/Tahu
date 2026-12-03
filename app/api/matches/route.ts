import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Login diperlukan." }, { status: 401 });
  try {
    const [rows] = await db.execute(
      `SELECT m.id, m.score, m.status, lost.id AS lost_report_id, lost.title AS lost_title,
       found.id AS found_report_id, found.title AS found_title
       FROM matches m
       JOIN reports lost ON lost.id = m.lost_report_id
       JOIN reports found ON found.id = m.found_report_id
       WHERE (lost.user_id = ? OR found.user_id = ?)
       ORDER BY m.score DESC, m.created_at DESC LIMIT 100`,
      [user.id, user.id],
    );
    return NextResponse.json({ matches: rows });
  } catch (error) {
    console.error("Matches error:", error);
    return NextResponse.json({ message: "Gagal mengambil hasil pencocokan." }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  try {
    const [reports] = await db.execute("SELECT COUNT(*) AS total, SUM(status='pending') AS pending, SUM(status='published') AS published FROM reports");
    const [claims] = await db.execute("SELECT COUNT(*) AS total, SUM(status IN ('submitted','under_review')) AS pending FROM claims");
    const [users] = await db.execute("SELECT COUNT(*) AS total FROM users");
    return NextResponse.json({ reports: (reports as unknown[])[0], claims: (claims as unknown[])[0], users: (users as unknown[])[0] });
  } catch (error) {
    console.error("Admin dashboard stats error:", error);
    return NextResponse.json({ message: "Gagal mengambil statistik." }, { status: 500 });
  }
}

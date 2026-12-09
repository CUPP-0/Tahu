import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { calculateMatchScore } from "@/lib/matching";

export const runtime = "nodejs";

const schema = z.object({
  type: z.enum(["lost", "found"]),
  category_id: z.coerce.number().int().positive(),
  title: z.string().trim().min(4).max(160),
  description: z.string().trim().min(10).max(5000),
  brand: z.string().trim().max(100).optional().nullable(),
  color: z.string().trim().max(60).optional().nullable(),
  location_label: z.string().trim().min(3).max(180),
  occurred_at: z.string().datetime(),
  secret_details: z.string().trim().min(3).max(2000),
  image_url: z.union([
    z.string().url().max(500),
    z.string().regex(/^\/uploads\/reports\/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(?:jpg|png|webp)$/i),
  ]).optional().nullable(),
});

export async function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get("type");
  const search = request.nextUrl.searchParams.get("q") ?? "";
  if (type && !["lost", "found"].includes(type)) {
    return NextResponse.json({ message: "Tipe laporan tidak valid." }, { status: 400 });
  }
  try {
    const params: unknown[] = [];
    let sql = `SELECT r.id, r.type, r.title, r.description, r.brand, r.color,
      r.location_label, r.occurred_at, r.created_at, c.name AS category_name,
      (SELECT ri.image_url FROM report_images ri WHERE ri.report_id = r.id ORDER BY ri.id LIMIT 1) AS image_url
      FROM reports r INNER JOIN categories c ON c.id = r.category_id
      WHERE r.status = 'published'`;
    if (type) { sql += " AND r.type = ?"; params.push(type); }
    if (search.trim()) {
      sql += " AND (r.title LIKE ? OR r.description LIKE ? OR r.location_label LIKE ?)";
      const term = `%${search.trim()}%`;
      params.push(term, term, term);
    }
    sql += " ORDER BY r.created_at DESC LIMIT 100";
    const [rows] = await db.execute(sql, params);
    return NextResponse.json({ reports: rows });
  } catch (error) {
    console.error("List reports error:", error);
    return NextResponse.json({ message: "Gagal mengambil laporan." }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Silakan login terlebih dahulu." }, { status: 401 });

  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ message: "Data laporan belum valid.", errors: parsed.error.flatten() }, { status: 400 });
  const data = parsed.data;

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const [insert] = await connection.execute(
      `INSERT INTO reports
       (user_id, category_id, type, title, description, brand, color, location_label, occurred_at, secret_details, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')`,
      [user.id, data.category_id, data.type, data.title, data.description, data.brand ?? null, data.color ?? null, data.location_label, new Date(data.occurred_at), data.secret_details],
    );
    const reportId = Number((insert as { insertId: number }).insertId);
    if (data.image_url) {
      await connection.execute("INSERT INTO report_images (report_id, image_url) VALUES (?, ?)", [reportId, data.image_url]);
    }

    const opposite = data.type === "lost" ? "found" : "lost";
    const [candidates] = await connection.execute(
      `SELECT id, category_id, color, brand, location_label, occurred_at, description
       FROM reports WHERE type = ? AND status = 'published' AND category_id = ?
       ORDER BY created_at DESC LIMIT 100`,
      [opposite, data.category_id],
    );
    for (const candidate of candidates as Array<{ id: number; category_id: number; color: string | null; brand: string | null; location_label: string; occurred_at: Date; description: string }>) {
      const candidateInput = { ...candidate };
      const score = calculateMatchScore(data, candidateInput);
      if (score >= 25) {
        const lostId = data.type === "lost" ? reportId : candidate.id;
        const foundId = data.type === "found" ? reportId : candidate.id;
        await connection.execute(
          "INSERT IGNORE INTO matches (lost_report_id, found_report_id, score) VALUES (?, ?, ?)",
          [lostId, foundId, score],
        );
      }
    }
    await connection.commit();
    return NextResponse.json({ message: "Laporan berhasil dikirim dan langsung ditampilkan.", report_id: reportId, status: "published" }, { status: 201 });
  } catch (error) {
    await connection.rollback();
    console.error("Create report error:", error);
    return NextResponse.json({ message: "Gagal menyimpan laporan." }, { status: 500 });
  } finally {
    connection.release();
  }
}

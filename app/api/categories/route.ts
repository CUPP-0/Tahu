import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await db.execute("SELECT id, name, slug FROM categories ORDER BY name");
    return NextResponse.json({ categories: rows });
  } catch (error) {
    console.error("Categories error:", error);
    return NextResponse.json({ message: "Gagal mengambil kategori." }, { status: 500 });
  }
}

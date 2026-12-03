import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_SIZE = 5 * 1024 * 1024;
const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ message: "Login diperlukan." }, { status: 401 });
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return NextResponse.json({ message: "File tidak ditemukan." }, { status: 400 });
    const extension = MIME_EXT[file.type];
    if (!extension) return NextResponse.json({ message: "Format harus JPG, PNG, atau WebP." }, { status: 400 });
    if (file.size < 1 || file.size > MAX_SIZE) return NextResponse.json({ message: "Ukuran gambar maksimal 5 MB." }, { status: 400 });

    const directory = path.join(process.cwd(), "public", "uploads", "reports");
    await mkdir(directory, { recursive: true });
    const filename = `${randomUUID()}.${extension}`;
    const bytes = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(directory, filename), bytes, { flag: "wx" });
    return NextResponse.json({ image_url: `/uploads/reports/${filename}` }, { status: 201 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ message: "Gagal mengunggah gambar." }, { status: 500 });
  }
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { ClaimForm } from "@/components/claim-form";

type Context = { params: Promise<{ id: string }> };
type ReportDetail = {
  id: number;
  type: "lost" | "found";
  title: string;
  description: string;
  brand: string | null;
  color: string | null;
  location_label: string;
  occurred_at: string | Date;
  category_name: string;
  image_url: string | null;
};

export default async function ReportDetailPage({ params }: Context) {
  const { id } = await params;
  const [rows] = await db.execute(
    `SELECT r.id, r.type, r.title, r.description, r.brand, r.color, r.location_label, r.occurred_at,
     c.name AS category_name, (SELECT ri.image_url FROM report_images ri WHERE ri.report_id=r.id ORDER BY ri.id LIMIT 1) AS image_url
     FROM reports r JOIN categories c ON c.id=r.category_id WHERE r.id=? AND r.status='published' LIMIT 1`,
    [id],
  );
  const report = (rows as ReportDetail[])[0];
  if (!report) notFound();
  const user = await getCurrentUser();

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/laporan" className="text-sm font-bold text-forest">← Semua laporan</Link>
      <article className="mt-8 overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-soft">
        {report.image_url && (
          <Image src={report.image_url} alt={report.title} width={1200} height={800} unoptimized className="max-h-96 w-full object-cover" />
        )}
        <div className="p-8">
          <p className="text-xs font-black uppercase tracking-wider text-forest">{report.type === "lost" ? "Barang hilang" : "Barang ditemukan"} · {report.category_name}</p>
          <h1 className="mt-3 text-3xl font-black">{report.title}</h1>
          <p className="mt-5 whitespace-pre-wrap leading-7 text-ink/65">{report.description}</p>
          <div className="mt-7 grid gap-3 rounded-2xl bg-paper p-5 text-sm">
            <p><b>Lokasi:</b> {report.location_label}</p>
            <p><b>Tanggal:</b> {new Date(report.occurred_at).toLocaleString("id-ID")}</p>
            {report.brand && <p><b>Merek:</b> {report.brand}</p>}
            {report.color && <p><b>Warna:</b> {report.color}</p>}
          </div>
          {report.type === "found" && user && <ClaimForm reportId={report.id} />}
          {report.type === "found" && !user && <p className="mt-8 text-sm">Login untuk mengajukan klaim. <Link href="/login" className="font-bold text-forest">Masuk</Link></p>}
        </div>
      </article>
    </main>
  );
}

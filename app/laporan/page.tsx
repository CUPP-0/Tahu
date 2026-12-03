import Image from "next/image";
import Link from "next/link";

type Report = { id: number; type: "lost" | "found"; title: string; description: string; location_label: string; occurred_at: string; category_name: string; image_url: string | null };

async function getReports(): Promise<Report[]> {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
    const response = await fetch(`${base}/api/reports`, { cache: "no-store" });
    if (!response.ok) return [];
    return (await response.json()).reports ?? [];
  } catch { return []; }
}

export default async function ReportsPage() {
  const reports = await getReports();
  return <main className="mx-auto max-w-6xl px-6 py-12"><Link href="/" className="text-sm font-bold text-forest">← Beranda</Link><h1 className="mt-8 text-4xl font-black">Jelajahi laporan</h1><p className="mt-2 text-ink/55">Daftar barang hilang dan ditemukan yang sudah dimoderasi.</p><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{reports.map((r) => <article key={r.id} className="overflow-hidden rounded-3xl border border-ink/5 bg-white shadow-soft">{r.image_url ? <Image src={r.image_url} alt={r.title} width={800} height={500} unoptimized className="h-48 w-full object-cover" /> : <div className="grid h-48 place-items-center bg-mint text-5xl">⌕</div>}<div className="p-6"><span className="text-xs font-black uppercase tracking-wider text-forest">{r.type === "lost" ? "Hilang" : "Ditemukan"} · {r.category_name}</span><h2 className="mt-2 text-xl font-black">{r.title}</h2><p className="mt-2 line-clamp-3 text-sm text-ink/55">{r.description}</p><p className="mt-4 text-xs text-ink/45">{r.location_label}</p><Link href={`/laporan/${r.id}`} className="mt-5 inline-flex text-sm font-black text-forest">Lihat detail →</Link></div></article>)}</div>{reports.length === 0 && <p className="mt-10 rounded-2xl bg-white p-8 text-center text-sm text-ink/50">Belum ada laporan yang dipublikasikan.</p>}</main>;
}

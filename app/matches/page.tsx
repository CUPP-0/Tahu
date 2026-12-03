import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function MatchesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const [rows] = await db.execute(
    `SELECT m.id, m.score, m.status, lost.id AS lost_id, lost.title AS lost_title,
     found.id AS found_id, found.title AS found_title
     FROM matches m JOIN reports lost ON lost.id=m.lost_report_id
     JOIN reports found ON found.id=m.found_report_id
     WHERE lost.user_id=? OR found.user_id=?
     ORDER BY m.score DESC, m.created_at DESC LIMIT 100`,
    [user.id, user.id],
  );
  return <main className="mx-auto max-w-5xl px-6 py-12"><Link href="/dashboard" className="text-sm font-bold text-forest">← Dashboard</Link><h1 className="mt-8 text-4xl font-black">Smart Matching</h1><p className="mt-2 text-sm text-ink/55">Kandidat kecocokan berdasarkan atribut laporan. Hasil ini adalah rekomendasi, bukan bukti kepemilikan.</p><div className="mt-8 space-y-4">{(rows as Array<{id:number;score:number;status:string;lost_id:number;lost_title:string;found_id:number;found_title:string}>).map((m)=><article key={m.id} className="rounded-2xl border border-ink/10 bg-white p-6"><div className="flex items-center justify-between"><span className="text-xs font-black uppercase text-forest">Match #{m.id}</span><span className="rounded-full bg-mint px-3 py-1 text-xs font-black">{Number(m.score).toFixed(0)}% cocok</span></div><div className="mt-5 grid gap-3 sm:grid-cols-2"><Link href={`/laporan/${m.lost_id}`} className="rounded-xl bg-paper p-4"><p className="text-xs text-ink/45">Laporan hilang</p><p className="mt-1 font-bold">{m.lost_title}</p></Link><Link href={`/laporan/${m.found_id}`} className="rounded-xl bg-paper p-4"><p className="text-xs text-ink/45">Laporan ditemukan</p><p className="mt-1 font-bold">{m.found_title}</p></Link></div><p className="mt-4 text-xs text-ink/45">Status pencocokan: {m.status}</p></article>)}</div>{(rows as unknown[]).length===0 && <p className="mt-8 rounded-2xl bg-white p-8 text-sm text-ink/50">Belum ada kecocokan. Laporan yang baru dikirim akan dicocokkan setelah diterbitkan admin.</p>}</main>;
}

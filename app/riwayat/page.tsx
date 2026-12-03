import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { HandoverConfirm } from "@/components/handover-confirm";

export default async function HistoryPage() {
 const user=await getCurrentUser();if(!user)redirect("/login");
 const [reports]=await db.execute("SELECT id,type,title,status,created_at FROM reports WHERE user_id=? ORDER BY created_at DESC LIMIT 100",[user.id]);
 const [claims]=await db.execute(`SELECT cl.id,cl.status,cl.created_at,r.title,h.status AS handover_status FROM claims cl JOIN reports r ON r.id=cl.report_id LEFT JOIN handovers h ON h.claim_id=cl.id WHERE cl.claimant_id=? ORDER BY cl.created_at DESC LIMIT 100`,[user.id]);
 return <main className="mx-auto max-w-5xl px-6 py-12"><Link href="/dashboard" className="text-sm font-bold text-forest">← Dashboard</Link><h1 className="mt-8 text-4xl font-black">Riwayat aktivitas</h1><section className="mt-10"><h2 className="text-2xl font-black">Laporan saya</h2><div className="mt-4 space-y-3">{(reports as Array<{id:number;type:string;title:string;status:string;created_at:Date}>).map(r=><article key={r.id} className="flex items-center justify-between rounded-2xl bg-white p-5"><div><p className="font-bold">{r.title}</p><p className="mt-1 text-xs text-ink/50">{r.type} · {new Date(r.created_at).toLocaleDateString("id-ID")}</p></div><span className="rounded-full bg-mint px-3 py-1 text-xs font-bold">{r.status}</span></article>)}</div></section><section className="mt-10"><h2 className="text-2xl font-black">Klaim saya</h2><div className="mt-4 space-y-3">{(claims as Array<{id:number;status:string;created_at:Date;title:string;handover_status:string|null}>).map(c=><article key={c.id} className="rounded-2xl bg-white p-5"><div className="flex items-center justify-between"><div><p className="font-bold">{c.title}</p><p className="mt-1 text-xs text-ink/50">{new Date(c.created_at).toLocaleDateString("id-ID")}</p></div><span className="rounded-full bg-mint px-3 py-1 text-xs font-bold">{c.status}</span></div>{c.status==="approved"&&c.handover_status==="scheduled"&&<HandoverConfirm claimId={c.id}/ >}{c.handover_status==="completed"&&<p className="mt-3 text-sm font-bold text-forest">Serah terima telah dikonfirmasi.</p>}</article>)}</div></section></main>;
}

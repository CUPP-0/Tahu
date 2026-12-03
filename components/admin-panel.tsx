"use client";
import { useEffect, useState } from "react";

type Report = { id: number; title: string; type: string; description: string; location_label: string; secret_details: string; reporter_name: string; category_name: string };
type Claim = { id: number; report_title: string; claimant_name: string; claimant_email: string; ownership_answer: string; secret_details: string };

export function AdminPanel() {
  const [reports, setReports] = useState<Report[]>([]);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<number | null>(null);
  const [handoverCode, setHandoverCode] = useState("");

  async function load() {
    const [r, c] = await Promise.all([fetch("/api/admin/reports"), fetch("/api/admin/claims")]);
    if (!r.ok || !c.ok) { setError("Gagal memuat data admin."); return; }
    const rd = await r.json(); const cd = await c.json();
    setReports(rd.reports ?? []); setClaims(cd.claims ?? []);
  }
  useEffect(() => { load().catch(() => setError("Gagal memuat data.")); }, []);

  async function moderateReport(id: number, action: "publish" | "reject") {
    setBusy(id); setError("");
    try {
      const r = await fetch("/api/admin/reports", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ report_id: id, action }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.message);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Gagal."); }
    finally { setBusy(null); }
  }
  async function moderateClaim(id: number, action: "approve" | "reject") {
    setBusy(id); setError("");
    try {
      const r = await fetch("/api/admin/claims", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ claim_id: id, action }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.message);
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Gagal."); }
    finally { setBusy(null); }
  }
  async function generateCode(id: number) {
    setBusy(id); setError(""); setHandoverCode("");
    try {
      const r = await fetch("/api/admin/handovers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ claim_id: id }) });
      const d = await r.json(); if (!r.ok) throw new Error(d.message);
      setHandoverCode(`Klaim #${id} · Kode serah terima: ${d.verification_code}`);
    } catch (e) { setError(e instanceof Error ? e.message : "Gagal membuat kode."); }
    finally { setBusy(null); }
  }

  return <div className="mt-10 space-y-10">
    {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
    {handoverCode && <p role="status" className="rounded-xl bg-mint p-4 text-sm font-bold text-forest">{handoverCode}. Kode hanya ditampilkan sekali, catat dan bagikan secara aman.</p>}
    <section><div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-black">Laporan menunggu moderasi</h2><span className="rounded-full bg-mint px-3 py-1 text-xs font-bold">{reports.length}</span></div>
      <div className="space-y-4">{reports.map((r) => <article key={r.id} className="rounded-2xl border border-ink/10 bg-white p-6"><p className="text-xs font-bold uppercase text-forest">{r.type} · {r.category_name}</p><h3 className="mt-2 text-xl font-black">{r.title}</h3><p className="mt-2 text-sm text-ink/60">{r.description}</p><p className="mt-3 text-xs text-ink/50">Pelapor: {r.reporter_name} · {r.location_label}</p><div className="mt-4 rounded-xl bg-paper p-4 text-sm"><b>Detail rahasia:</b><p className="mt-1">{r.secret_details}</p></div><div className="mt-4 flex gap-2"><button disabled={busy === r.id} onClick={() => moderateReport(r.id, "publish")} className="rounded-full bg-forest px-5 py-2 text-sm font-bold text-white">Terbitkan</button><button disabled={busy === r.id} onClick={() => moderateReport(r.id, "reject")} className="rounded-full border border-red-200 px-5 py-2 text-sm font-bold text-red-700">Tolak</button></div></article>)}{reports.length === 0 && <p className="rounded-2xl bg-white p-6 text-sm text-ink/50">Tidak ada laporan pending.</p>}</div>
    </section>
    <section><div className="mb-4 flex items-center justify-between"><h2 className="text-2xl font-black">Klaim menunggu verifikasi</h2><span className="rounded-full bg-mint px-3 py-1 text-xs font-bold">{claims.length}</span></div>
      <div className="space-y-4">{claims.map((c) => <article key={c.id} className="rounded-2xl border border-ink/10 bg-white p-6"><p className="text-xs font-bold text-forest">{c.claimant_name} · {c.claimant_email}</p><h3 className="mt-2 text-xl font-black">{c.report_title}</h3><div className="mt-4 rounded-xl bg-paper p-4 text-sm"><b>Jawaban klaim:</b><p className="mt-1 whitespace-pre-wrap">{c.ownership_answer}</p><b className="mt-3 block">Detail rahasia dari laporan:</b><p className="mt-1 whitespace-pre-wrap">{c.secret_details}</p></div><div className="mt-4 flex flex-wrap gap-2"><button disabled={busy === c.id} onClick={() => moderateClaim(c.id, "approve")} className="rounded-full bg-forest px-5 py-2 text-sm font-bold text-white">Setujui klaim</button><button disabled={busy === c.id} onClick={() => moderateClaim(c.id, "reject")} className="rounded-full border border-red-200 px-5 py-2 text-sm font-bold text-red-700">Tolak klaim</button><button disabled={busy === c.id} onClick={() => generateCode(c.id)} className="rounded-full border border-ink/20 px-5 py-2 text-sm font-bold">Buat kode serah terima</button></div></article>)}{claims.length === 0 && <p className="rounded-2xl bg-white p-6 text-sm text-ink/50">Tidak ada klaim pending.</p>}</div>
    </section>
  </div>;
}

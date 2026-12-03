"use client";
import { FormEvent, useState } from "react";

export function ClaimForm({ reportId }: { reportId: number }) {
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/claims", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ report_id: reportId, ownership_answer: answer }) });
      const data = await response.json(); setMessage(data.message ?? "Selesai.");
      if (response.ok) setAnswer("");
    } catch { setMessage("Tidak dapat terhubung ke server."); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="mt-8 border-t border-ink/10 pt-7"><h2 className="text-xl font-black">Ajukan klaim kepemilikan</h2><p className="mt-2 text-sm text-ink/55">Jelaskan ciri khusus barang yang tidak tercantum di halaman publik. Admin akan memverifikasi jawabanmu.</p><textarea required minLength={20} maxLength={3000} rows={4} value={answer} onChange={(e) => setAnswer(e.target.value)} className="mt-4 w-full rounded-xl border border-ink/15 p-4 outline-none focus:border-forest" placeholder="Jelaskan ciri khusus yang hanya pemilik ketahui..." /><button disabled={busy} className="mt-4 rounded-full bg-forest px-6 py-3 text-sm font-bold text-white disabled:opacity-50">{busy ? "Mengirim..." : "Kirim klaim"}</button>{message && <p role="status" className="mt-3 text-sm text-forest">{message}</p>}</form>;
}

"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Category = { id: number; name: string };

export function ReportForm({ type }: { type: "lost" | "found" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [color, setColor] = useState("");
  const [location, setLocation] = useState("");
  const [occurredAt, setOccurredAt] = useState("");
  const [secret, setSecret] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/categories").then((r) => r.json()).then((d) => setCategories(d.categories ?? [])).catch(() => setError("Gagal memuat kategori."));
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      let image_url: string | undefined;
      if (file) {
        const body = new FormData();
        body.append("file", file);
        const uploaded = await fetch("/api/uploads", { method: "POST", body });
        const uploadData = await uploaded.json();
        if (!uploaded.ok) throw new Error(uploadData.message);
        image_url = uploadData.image_url;
      }
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type, category_id: categoryId, title, description,
          brand: brand || null, color: color || null, location_label: location,
          occurred_at: new Date(occurredAt).toISOString(), secret_details: secret, image_url,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Gagal mengirim laporan.");
      router.push("/dashboard?submitted=1");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none focus:border-forest focus:ring-2 focus:ring-forest/10";
  return (
    <form onSubmit={submit} className="space-y-5 rounded-3xl border border-ink/5 bg-white p-7 shadow-soft">
      <label className="block text-sm font-bold">Kategori
        <select required value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={inputClass}>
          <option value="">Pilih kategori</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="block text-sm font-bold">Nama barang
        <input required minLength={4} maxLength={160} value={title} onChange={(e) => setTitle(e.target.value)} className={inputClass} placeholder="Contoh: Dompet kulit warna hitam" />
      </label>
      <label className="block text-sm font-bold">Deskripsi publik
        <textarea required minLength={10} maxLength={5000} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className={inputClass} placeholder="Jelaskan ciri umum barang. Jangan tulis semua ciri rahasia." />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-bold">Merek (opsional)<input value={brand} onChange={(e) => setBrand(e.target.value)} className={inputClass} /></label>
        <label className="block text-sm font-bold">Warna<input value={color} onChange={(e) => setColor(e.target.value)} className={inputClass} /></label>
      </div>
      <label className="block text-sm font-bold">Lokasi kejadian
        <input required minLength={3} maxLength={180} value={location} onChange={(e) => setLocation(e.target.value)} className={inputClass} placeholder="Contoh: Perpustakaan lantai 2" />
      </label>
      <label className="block text-sm font-bold">Tanggal dan waktu
        <input required type="datetime-local" value={occurredAt} onChange={(e) => setOccurredAt(e.target.value)} className={inputClass} />
      </label>
      <label className="block text-sm font-bold">Foto barang (JPG/PNG/WebP, maks. 5 MB)
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={inputClass} />
      </label>
      <label className="block text-sm font-bold">Detail rahasia untuk verifikasi
        <textarea required minLength={3} maxLength={2000} rows={3} value={secret} onChange={(e) => setSecret(e.target.value)} className={inputClass} placeholder="Ciri khusus yang tidak ditampilkan ke publik. Untuk barang hilang: detail yang hanya pemilik tahu. Untuk temuan: detail yang hanya penemu tahu." />
        <span className="mt-2 block text-xs font-normal text-ink/45">Jangan masukkan data sensitif seperti PIN, password, atau nomor identitas lengkap.</span>
      </label>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={loading || categories.length === 0} className="w-full rounded-full bg-forest px-6 py-4 text-sm font-bold text-white disabled:opacity-50">{loading ? "Mengirim..." : "Kirim laporan untuk moderasi"}</button>
    </form>
  );
}

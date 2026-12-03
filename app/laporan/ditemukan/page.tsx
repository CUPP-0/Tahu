import Link from "next/link";
import { ReportForm } from "@/components/report-form";

export default function FoundReportPage() {
  return <main className="mx-auto max-w-3xl px-6 py-12"><Link href="/" className="text-sm font-bold text-forest">← Kembali</Link><p className="mt-10 text-xs font-black uppercase tracking-[.2em] text-forest">Laporan barang ditemukan</p><h1 className="mt-3 text-4xl font-black">Bantu kembalikan ke pemiliknya.</h1><p className="mb-8 mt-3 text-sm leading-6 text-ink/55">Jangan tampilkan seluruh ciri barang di deskripsi publik. Detail rahasia akan digunakan admin saat verifikasi klaim.</p><ReportForm type="found" /></main>;
}

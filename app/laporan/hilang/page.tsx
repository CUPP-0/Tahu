import Link from "next/link";
import { ReportForm } from "@/components/report-form";

export default function LostReportPage() {
  return <main className="mx-auto max-w-3xl px-6 py-12"><Link href="/" className="text-sm font-bold text-forest">← Kembali</Link><p className="mt-10 text-xs font-black uppercase tracking-[.2em] text-forest">Laporan barang hilang</p><h1 className="mt-3 text-4xl font-black">Bantu temukan barangmu.</h1><p className="mb-8 mt-3 text-sm leading-6 text-ink/55">Laporan akan diperiksa admin sebelum ditampilkan. Simpan detail rahasia untuk membantu verifikasi kepemilikan.</p><ReportForm type="lost" /></main>;
}

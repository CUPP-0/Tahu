import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

const steps = [
  { number: "01", title: "Laporkan barang", description: "Ceritakan barang yang hilang atau temuanmu. Tambahkan foto dan detail yang relevan." },
  { number: "02", title: "Temukan kecocokan", description: "Smart Matching membantu mempertemukan laporan berdasarkan kategori, warna, lokasi, dan waktu." },
  { number: "03", title: "Verifikasi dengan aman", description: "SecureClaim memastikan kepemilikan diverifikasi sebelum barang diserahkan." },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-mint blur-3xl" />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-[1.05fr_.95fr] md:py-28">
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-forest">
                <span className="h-2 w-2 rounded-full bg-lime-500" /> Lost & Found, made thoughtful
              </span>
              <h1 className="mt-7 max-w-2xl text-5xl font-black leading-[1.06] tracking-tight md:text-7xl">
                Yang hilang, semoga <span className="text-forest">ketemu.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-ink/60">
                Satu tempat untuk melaporkan barang hilang, membagikan barang temuan, dan mengembalikannya kepada pemilik yang tepat.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/laporan/hilang" className="rounded-full bg-forest px-7 py-4 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5">Saya kehilangan barang</Link>
                <Link href="/laporan/ditemukan" className="rounded-full border border-ink/15 bg-white px-7 py-4 text-sm font-bold transition hover:-translate-y-0.5">Saya menemukan barang</Link>
              </div>
              <p className="mt-6 text-xs text-ink/40">Dibangun dengan kepedulian. Dipertemukan dengan teknologi.</p>
            </div>
            <div className="relative">
              <div className="rounded-[2rem] bg-forest p-6 text-white shadow-soft md:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white/70">TitipTahu • Safe return</span>
                  <span className="rounded-full bg-lime px-3 py-1 text-xs font-black text-forest">SECURECLAIM</span>
                </div>
                <div className="my-12 rounded-3xl bg-white/10 p-7">
                  <div className="mx-auto grid h-24 w-24 place-items-center rounded-[2rem] bg-lime text-5xl">⌕</div>
                  <p className="mt-6 text-center text-2xl font-black">Bukan sekadar cocok.</p>
                  <p className="mt-2 text-center text-sm leading-6 text-white/65">Pastikan barang kembali ke orang yang benar.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 p-4"><p className="text-xs text-white/60">Smart Matching</p><p className="mt-1 font-bold">Cari kecocokan</p></div>
                  <div className="rounded-2xl bg-white/10 p-4"><p className="text-xs text-white/60">SecureClaim</p><p className="mt-1 font-bold">Verifikasi klaim</p></div>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 -z-10 h-28 w-28 rounded-full bg-lime/70 blur-2xl" />
            </div>
          </div>
        </section>

        <section className="border-y border-ink/5 bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 sm:grid-cols-3">
            <div><p className="font-black text-forest">01 / Terbuka</p><p className="mt-1 text-sm text-ink/55">Laporan hilang dan ditemukan dalam satu ruang.</p></div>
            <div><p className="font-black text-forest">02 / Cerdas</p><p className="mt-1 text-sm text-ink/55">Pencocokan laporan membantu pencarian.</p></div>
            <div><p className="font-black text-forest">03 / Terjaga</p><p className="mt-1 text-sm text-ink/55">Detail rahasia dijaga selama proses klaim.</p></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="max-w-xl">
            <p className="text-xs font-black uppercase tracking-[.2em] text-forest">Cara kerja</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight">Dari laporan sampai kembali.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="rounded-3xl border border-ink/5 bg-white p-7 shadow-soft">
                <p className="text-sm font-black text-forest">{step.number}</p>
                <h3 className="mt-8 text-xl font-black">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/55">{step.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-ink/5 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-sm text-ink/45 md:flex-row">
          <p className="font-black text-ink">TitipTahu.</p>
          <p>TRASCOM 2027 · Mengembalikan barang, menjaga kepercayaan.</p>
        </div>
      </footer>
    </>
  );
}

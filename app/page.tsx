"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { Search, Menu, ChevronDown, MapPin, ArrowRight, Clock, TrendingUp } from "lucide-react";

const steps = [
  { number: "01", title: "Laporkan barang", description: "Ceritakan barang yang hilang atau temuanmu. Tambahkan foto dan detail yang relevan.", icon: "📝" },
  { number: "02", title: "Temukan kecocokan", description: "Smart Matching membantu mempertemukan laporan berdasarkan kategori, warna, lokasi, dan waktu.", icon: "🔎" },
  { number: "03", title: "Verifikasi dengan aman", description: "SecureClaim memastikan kepemilikan diverifikasi sebelum barang diserahkan.", icon: "🛡️" },
];

const marqueeItems = [
  "TitipTahu",
  "Lost & Found",
  "Kembalikan Barangmu",
  "Smart Matching",
  "SecureClaim",
  "Platform Terpercaya",
];

// ===== DUMMY DATA: RECENT LISTINGS =====
const recentListings = [
  {
    id: 1,
    type: "temuan",
    category: "Elektronik",
    title: "AirPods Pro Putih",
    location: "Stadion Madya GBK",
    time: "2 jam lalu",
    image: "/preview/airpods.webp",
    badge: "BARU",
  },
  {
    id: 2,
    type: "hilang",
    category: "Dompet",
    title: "Dompet Kulit Cokelat",
    location: "MRT Blok M",
    time: "5 jam lalu",
    image: "/preview/dompet.jpg",
    badge: "URGENT",
  },
  {
    id: 3,
    type: "temuan",
    category: "Kunci",
    title: "Kunci Motor Honda",
    location: "Kantin Kampus UI",
    time: "1 hari lalu",
    image: "/preview/key.jpg",
    badge: null,
  },
  {
    id: 4,
    type: "temuan",
    category: "Tas",
    title: "Tas Ransel Hitam",
    location: "Halte TransJakarta Bundaran HI",
    time: "1 hari lalu",
    image: "/preview/tas.jpg",
    badge: null,
  },
];

export default function HomePage() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [rawIndex, setRawIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.min(Math.max(scrolled / total, 0), 1);
      setRawIndex(p * (steps.length - 1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIndex = Math.min(Math.max(Math.round(rawIndex), 0), steps.length - 1);

  const goToSlide = (i: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const total = el.offsetHeight - window.innerHeight;
    const target = window.scrollY + rect.top + (i / (steps.length - 1)) * total;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <>
      <main className="bg-[#F8F4EC]">
        {/* ==================== HERO SECTION ==================== */}
        <section className="relative flex h-screen w-full flex-col overflow-hidden bg-[#F8F4EC]">
          <nav className="relative z-30 flex w-full shrink-0 items-center justify-between px-6 py-5 md:px-10">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-slate-900 text-white">
                <MapPin size={18} />
              </div>
              <span className="text-xl font-black uppercase tracking-wide text-slate-900">travello</span>
            </div>
            <div className="hidden lg:flex items-center rounded-full bg-white px-2 py-2 shadow-lg shadow-slate-900/5">
              <div className="flex items-center gap-3 border-r border-slate-200 px-5 py-2">
                <p className="text-xs font-black uppercase tracking-wide text-slate-900">Kategori</p>
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">Hilang / Temuan</p>
              </div>
              <div className="flex items-center gap-3 border-r border-slate-200 px-5 py-2">
                <p className="text-xs font-black uppercase tracking-wide text-slate-900">Lokasi</p>
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">Pilih kota</p>
              </div>
              <div className="flex items-center gap-3 px-5 py-2">
                <p className="text-xs font-black uppercase tracking-wide text-slate-900">Waktu</p>
                <p className="text-xs font-black uppercase tracking-wide text-slate-400">Kapan hilang</p>
              </div>
              <button className="grid h-11 w-11 place-items-center rounded-full bg-[#F26B4A] text-white transition hover:bg-[#e55a3a]">
                <Search size={18} />
              </button>
            </div>
            <div className="flex items-center gap-3">
              <button className="hidden h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm transition hover:bg-[#FFD97D] md:flex">
                <MapPin size={18} />
              </button>
              <button className="grid h-10 w-10 place-items-center text-slate-800 transition hover:text-[#F26B4A]">
                <Menu size={22} />
              </button>
            </div>
          </nav>

          <svg className="pointer-events-none absolute inset-0 z-0 h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M 80 200 Q 150 140, 200 200 T 320 200 T 440 280 T 560 340" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.4" />
            <path d="M 900 300 Q 1000 260, 1100 300 T 1300 260" fill="none" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.4" />
            <circle cx="200" cy="200" r="6" fill="#1e293b" />
            <circle cx="440" cy="280" r="6" fill="#1e293b" />
            <circle cx="1100" cy="300" r="6" fill="#1e293b" />
            <circle cx="200" cy="200" r="3" fill="#F8F4EC" />
            <circle cx="440" cy="280" r="3" fill="#F8F4EC" />
            <circle cx="1100" cy="300" r="3" fill="#F8F4EC" />
          </svg>

          <div className="relative z-10 mx-auto grid w-full max-w-[1400px] flex-1 items-stretch gap-10 px-6 md:grid-cols-2 md:px-10">
            <div className="flex flex-col justify-center">
              <p className="text-[11px] font-black uppercase tracking-[0.25em] text-slate-700">Let&apos;s find your lost items</p>
              <h1 className="mt-4 text-[3.5rem] font-black uppercase leading-[0.95] tracking-wide text-slate-900 md:text-[5.5rem]">
                A new<br />
                <span className="relative inline-block">
                  <span className="absolute inset-x-0 bottom-2 -z-10 h-6 bg-yellow-300/80" />
                  pulse
                </span>{" "}
                of<br />
                hope.
              </h1>
              <p className="mt-8 max-w-md text-sm font-black uppercase tracking-wide text-slate-700">
                Explore beautiful places — and never lose what matters most again.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link href="/laporan/hilang" className="inline-flex items-center gap-2 rounded-full bg-[#F26B4A] px-7 py-4 text-sm font-black uppercase tracking-wide text-white shadow-lg shadow-orange-400/30 transition hover:-translate-y-0.5 hover:bg-[#e55a3a]">
                  Laporkan hilang <ArrowRight size={16} />
                </Link>
                <Link href="/laporan/temuan" className="inline-flex items-center gap-2 rounded-full border-2 border-slate-300 bg-white px-7 py-4 text-sm font-black uppercase tracking-wide text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-900">
                  Jelajahi temuan
                </Link>
              </div>
              <div className="mt-16 flex items-start gap-4">
                <button className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-sm transition hover:border-slate-900">
                  <ChevronDown size={18} />
                </button>
                <div>
                  <p className="text-sm font-black uppercase tracking-wide text-slate-900">Popular Categories</p>
                  <div className="mt-2 h-0.5 w-8 bg-slate-900" />
                  <p className="mt-3 max-w-xs text-xs font-black uppercase tracking-wide leading-5 text-slate-500">
                    Browse 5,000+ laporan aktif dan temukan barangmu hari ini.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex items-end justify-center">
              <div className="absolute bottom-0 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#FFD97D] md:h-[640px] md:w-[640px]" />
              <div className="animate-float relative z-10 h-full w-full">
                <Image src="/hero-mascot.png" alt="TitipTahu 3D Mascot" fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-contain object-bottom" />
              </div>
              <div className="absolute right-[18%] top-[20%] z-20 grid h-8 w-8 place-items-center rounded-full bg-slate-900 text-white shadow-lg">
                <MapPin size={14} />
              </div>
              <div className="absolute left-[12%] top-[42%] z-20 grid h-8 w-8 place-items-center rounded-full bg-slate-900 text-white shadow-lg">
                <MapPin size={14} />
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-[68px] z-30 flex items-center justify-between px-6 md:px-10">
            <p className="text-xs font-black uppercase tracking-wider text-slate-400">TITIPTAHU · LOST & FOUND PLATFORM</p>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e293b" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
            </svg>
          </div>

          <div id="features" className="relative z-40 w-full shrink-0 border-y-2 border-slate-900 bg-[#FFD97D] py-4">
            <div className="marquee-track flex w-max items-center gap-8">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <div key={i} className="flex shrink-0 items-center gap-8">
                  <span className="text-base font-black uppercase tracking-wide text-slate-900 md:text-lg">{item}</span>
                  <span className="text-xl text-blue-700 md:text-2xl">✦</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== HOW IT WORKS ==================== */}
        <section className="relative bg-[#F8F4EC]">
          <div className="mx-auto max-w-[1400px] px-6 pb-10 pt-16 md:px-10 md:pt-24">
            <p className="text-xs font-black uppercase tracking-[.2em] text-[#F26B4A]">Cara kerja</p>
            <h2 className="mt-4 text-4xl font-black uppercase tracking-wide text-slate-900 md:text-5xl">Dari laporan sampai kembali.</h2>
            <p className="mt-3 text-xs font-black uppercase tracking-wide text-slate-400">Scroll untuk berpindah slide ↓</p>
          </div>

          <div ref={wrapperRef} className="relative" style={{ height: `${steps.length * 100}vh` }}>
            <div className="sticky top-0 h-screen overflow-hidden">
              <div className="absolute inset-0 will-change-transform" style={{ transform: `translateY(-${rawIndex * 100}%)` }}>
                {steps.map((step, i) => {
                  const t = rawIndex - i;
                  const absT = Math.abs(t);
                  const fade = Math.max(0, 1 - absT * 0.6);
                  return (
                    <div key={step.number} className="relative flex h-screen items-center justify-center overflow-hidden px-6 md:px-10">
                      <span className="pointer-events-none absolute select-none text-[14rem] font-black leading-none text-slate-900/[0.04] md:text-[22rem]" style={{ transform: `translateY(${t * 60}px)` }}>
                        {step.number}
                      </span>
                      <div className="relative z-10 grid max-w-4xl items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12" style={{ transform: `translateY(${t * 24}px)`, opacity: fade }}>
                        <div className="mx-auto grid h-28 w-28 place-items-center rounded-[2rem] bg-[#FFD97D] text-6xl shadow-lg md:h-36 md:w-36 md:text-7xl" style={{ transform: `translateY(${t * 40}px) rotate(${t * -6}deg)` }}>
                          {step.icon}
                        </div>
                        <div className="text-center md:text-left">
                          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#F26B4A]">Langkah {step.number}</p>
                          <h3 className="mt-3 text-3xl font-black uppercase leading-[1.05] tracking-wide text-slate-900 md:text-5xl">{step.title}</h3>
                          <p className="mx-auto mt-5 max-w-md text-sm font-black uppercase tracking-wide leading-6 text-slate-500 md:mx-0">{step.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="absolute right-4 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-3 md:right-6">
                {steps.map((_, i) => (
                  <button key={i} onClick={() => goToSlide(i)} aria-label={`Ke slide ${i + 1}`} className={`h-3 w-3 rounded-full border-2 border-slate-900 transition-all duration-300 ${activeIndex === i ? "scale-125 bg-[#F26B4A]" : "bg-white hover:bg-[#FFD97D]"}`} />
                ))}
              </div>

              <div className="absolute bottom-8 left-1/2 z-20 flex h-1.5 w-full max-w-md -translate-x-1/2 overflow-hidden rounded-full bg-slate-300/60">
                <div className="h-full rounded-full bg-[#F26B4A]" style={{ width: `${(rawIndex / (steps.length - 1)) * 100}%` }} />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== RECENT LISTINGS (BARU!) ==================== */}
        {/* ==================== RECENT LISTINGS ==================== */}
<section className="relative bg-[#F8F4EC] py-16 md:py-24">
  {/* Header */}
  <div className="mx-auto mb-12 max-w-[1400px] px-6 md:px-10">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-black uppercase tracking-[.2em] text-[#F26B4A]">Live Feed</p>
        <h2 className="mt-4 text-4xl font-black uppercase tracking-wide text-slate-900 md:text-5xl">
          Barang yang baru saja
          <br />
          <span className="relative inline-block">
            <span className="absolute inset-x-0 bottom-2 -z-10 h-6 bg-[#FFD97D]" />
            ditemukan.
          </span>
        </h2>
      </div>
      <Link
        href="/laporan"
        className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-black uppercase tracking-wide text-slate-900 transition hover:border-slate-900 hover:bg-slate-900 hover:text-white"
      >
        Lihat semua <ArrowRight size={16} />
      </Link>
    </div>

    {/* Stats mini — garis tipis, bukan border tebal */}
    <div className="mt-8 flex flex-wrap items-center gap-6 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm md:px-6">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-[#FFD97D]/60">
          <TrendingUp size={18} className="text-slate-900" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">Total hari ini</p>
          <p className="text-base font-black uppercase tracking-wide text-slate-900">128 laporan</p>
        </div>
      </div>
      <div className="h-8 w-px bg-slate-200" />
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-[#F26B4A]/10">
          <Clock size={18} className="text-[#F26B4A]" />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">Rata-rata kembali</p>
          <p className="text-base font-black uppercase tracking-wide text-slate-900">&lt; 24 jam</p>
        </div>
      </div>
    </div>
  </div>

  {/* Grid Cards — foto asli, border tipis, shadow lembut */}
  <div className="mx-auto grid max-w-[1400px] gap-6 px-6 md:grid-cols-2 lg:grid-cols-4 md:px-10">
    {recentListings.map((item) => (
      <Link
        key={item.id}
        href={`/laporan/${item.id}`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_18px_40px_-16px_rgba(15,23,42,0.18)]"
      >
        {/* Area foto */}
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Overlay gradient tipis biar badge kebaca */}
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/25 to-transparent" />

          {/* Badge tipe laporan */}
          <span
            className={`absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider backdrop-blur-sm ${
              item.type === "temuan" ? "text-emerald-700" : "text-[#F26B4A]"
            }`}
          >
            {item.type === "temuan" ? "✓ Ditemukan" : "✗ Hilang"}
          </span>

          {/* Badge status */}
          {item.badge && (
            <span
              className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white ${
                item.badge === "BARU" ? "bg-[#F26B4A]" : "bg-slate-900"
              }`}
            >
              {item.badge}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-1 flex-col p-5">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{item.category}</p>
          <h3 className="mt-1 text-base font-black leading-snug tracking-tight text-slate-900">
            {item.title}
          </h3>

          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500">
            <MapPin size={12} className="shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>

          <div className="mt-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-400">
            <Clock size={12} className="shrink-0" />
            <span>{item.time}</span>
          </div>

          <div className="mt-auto border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wide text-[#F26B4A] transition-all group-hover:gap-2">
              Lihat detail <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </Link>
    ))}
  </div>

  {/* CTA bawah */}
  <div className="mx-auto mt-12 flex max-w-[1400px] justify-center px-6 md:px-10">
    <Link
      href="/laporan"
      className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-[#F26B4A]"
    >
      Jelajahi semua laporan <ArrowRight size={16} />
    </Link>
  </div>
</section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="border-t-2 border-slate-900 bg-[#F8F4EC]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row">
          <p className="font-black uppercase tracking-wide text-slate-900">TitipTahu.</p>
          <p className="font-black uppercase tracking-wide">TRASCOM 2027 · Mengembalikan barang, menjaga kepercayaan.</p>
        </div>
      </footer>
    </>
  );
}
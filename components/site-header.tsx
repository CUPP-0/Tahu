import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/5 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-lime">T</span>
          TitipTahu<span className="text-forest">.</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-ink/65 md:flex">
          <Link href="/laporan">Jelajahi laporan</Link>
          <Link href="/laporan/hilang">Barang hilang</Link>
          <Link href="/laporan/ditemukan">Barang ditemukan</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden rounded-full px-4 py-2 text-sm font-bold md:inline-flex">Masuk</Link>
          <Link href="/register" className="rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:bg-ink">Daftar</Link>
        </div>
      </div>
    </header>
  );
}

import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";

const actions = [
  { href: "/laporan/hilang", title: "Laporkan barang hilang", description: "Buat laporan untuk barang yang sedang kamu cari." },
  { href: "/laporan/ditemukan", title: "Laporkan barang ditemukan", description: "Bantu pemilik menemukan barang yang kamu temukan." },
  { href: "/laporan", title: "Jelajahi laporan", description: "Lihat barang hilang dan temuan yang sudah dipublikasikan." },
  { href: "/riwayat", title: "Riwayat aktivitas", description: "Pantau status laporan dan klaim yang kamu ajukan." },
  { href: "/matches", title: "Smart Matching", description: "Lihat laporan yang berpotensi saling cocok." },
];

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between"><Link href="/" className="text-xl font-black">TitipTahu<span className="text-forest">.</span></Link><LogoutButton /></div>
        <section className="mt-12 rounded-[2rem] bg-forest p-9 text-white sm:p-12">
          <p className="text-sm font-bold text-lime">DASHBOARD</p><h1 className="mt-4 text-4xl font-black">Halo, {user.name}!</h1>
          <p className="mt-3 text-white/65">Temukan barang yang hilang atau bantu mengembalikan barang kepada pemiliknya.</p>
          <div className="mt-7 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">Role: {user.role}</div>
        </section>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {actions.map((item) => <Link key={item.href} href={item.href} className="rounded-2xl border border-ink/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-soft"><h2 className="font-black">{item.title} ↗</h2><p className="mt-2 text-sm text-ink/55">{item.description}</p></Link>)}
          {user.role === "admin" && <Link href="/admin" className="rounded-2xl border border-forest/20 bg-mint p-6"><h2 className="font-black text-forest">Admin panel ↗</h2><p className="mt-2 text-sm text-ink/55">Moderasi laporan dan verifikasi klaim pengguna.</p></Link>}
        </div>
        <p className="mt-8 text-sm text-ink/45">Masuk sebagai {user.email}</p>
      </div>
    </main>
  );
}

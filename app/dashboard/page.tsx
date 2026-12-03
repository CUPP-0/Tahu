import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-black">TitipTahu<span className="text-forest">.</span></Link>
          <LogoutButton />
        </div>
        <section className="mt-16 rounded-[2rem] bg-forest p-9 text-white sm:p-12">
          <p className="text-sm font-bold text-lime">DASHBOARD</p>
          <h1 className="mt-4 text-4xl font-black">Halo, {user.name}!</h1>
          <p className="mt-3 text-white/65">Kamu berhasil masuk ke TitipTahu.</p>
          <div className="mt-8 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm">Role: {user.role}</div>
        </section>
        <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-6">
          <h2 className="font-black">Akun kamu aktif</h2>
          <p className="mt-2 text-sm text-ink/55">{user.email}</p>
          <p className="mt-4 text-sm text-ink/55">Tahap berikutnya: fitur laporan barang hilang dan ditemukan.</p>
        </div>
      </div>
    </main>
  );
}

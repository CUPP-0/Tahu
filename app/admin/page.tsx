import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LogoutButton } from "@/components/logout-button";
import { AdminPanel } from "@/components/admin-panel";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (user.role !== "admin") redirect("/dashboard");
  return <main className="mx-auto max-w-6xl px-6 py-12"><div className="flex items-center justify-between"><Link href="/" className="text-xl font-black">TitipTahu<span className="text-forest">.</span></Link><LogoutButton /></div><p className="mt-12 text-xs font-black uppercase tracking-[.2em] text-forest">Admin control</p><h1 className="mt-3 text-4xl font-black">Moderasi & verifikasi</h1><p className="mt-2 text-sm text-ink/55">Periksa laporan dan klaim sebelum barang dinyatakan selesai.</p><AdminPanel /></main>;
}

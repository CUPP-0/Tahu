"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Props = { mode: "login" | "register" };

export function AuthForm({ mode }: Props) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isRegister ? { name, email, password } : { email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message ?? "Permintaan gagal.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Tidak dapat terhubung ke server. Coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-ink/5 bg-white p-8 shadow-soft sm:p-10">
      <Link href="/" className="text-sm font-black text-forest">← TitipTahu</Link>
      <p className="mt-8 text-xs font-black uppercase tracking-[.2em] text-forest">{isRegister ? "Buat akun" : "Selamat datang kembali"}</p>
      <h1 className="mt-3 text-3xl font-black tracking-tight">{isRegister ? "Mulai gunakan TitipTahu." : "Masuk ke akunmu."}</h1>
      <p className="mt-3 text-sm leading-6 text-ink/55">{isRegister ? "Buat akun untuk melaporkan dan mengklaim barang." : "Lanjutkan proses menemukan atau mengembalikan barang."}</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {isRegister && (
          <label className="block text-sm font-bold">Nama lengkap
            <input required minLength={2} maxLength={120} value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10" placeholder="Nama kamu" />
          </label>
        )}
        <label className="block text-sm font-bold">Email
          <input required type="email" maxLength={190} value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10" placeholder="nama@email.com" />
        </label>
        <label className="block text-sm font-bold">Password
          <input required type="password" minLength={isRegister ? 8 : 1} maxLength={72} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-ink/15 px-4 py-3 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10" placeholder={isRegister ? "Minimal 8 karakter" : "Masukkan password"} />
        </label>
        {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="w-full rounded-full bg-forest px-6 py-3.5 text-sm font-bold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Memproses..." : isRegister ? "Buat akun" : "Masuk"}
        </button>
      </form>
      <p className="mt-7 text-center text-sm text-ink/55">
        {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
        <Link className="font-black text-forest hover:underline" href={isRegister ? "/login" : "/register"}>{isRegister ? "Masuk" : "Daftar sekarang"}</Link>
      </p>
    </div>
  );
}

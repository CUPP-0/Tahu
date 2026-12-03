"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return <button onClick={logout} disabled={loading} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-bold disabled:opacity-50">{loading ? "Keluar..." : "Keluar"}</button>;
}

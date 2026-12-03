# TitipTahu

Platform Lost & Found dengan **Smart Matching** dan **SecureClaim**, dikembangkan untuk TRASCOM 2027.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- MySQL / MariaDB melalui mysql2
- phpMyAdmin sebagai antarmuka administrasi database

## Setup lokal
1. Gunakan Node.js 20.6+.
2. Buat database dan tabel melalui phpMyAdmin dengan mengimpor `database/schema.sql`.
3. Salin `.env.example` menjadi `.env.local`, lalu isi koneksi MySQL.
4. Install dependency: `npm install`.
5. Jalankan migration: `database/migrations/001_create_sessions.sql` lalu `database/migrations/002_add_session_and_moderation.sql`.
6. Buat admin pertama dengan `npm run create-admin`.
7. Jalankan aplikasi: `npm run dev`.
8. Buka `http://localhost:3000`; cek DB di `/api/health`.

## Environment
`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`.
Opsional: `NEXT_PUBLIC_APP_URL` untuk URL absolut pada server-side fetch halaman daftar laporan.

## Akun admin pertama
Jangan membuat admin dengan membuka endpoint publik. Jalankan script CLI:
```bash
npm run create-admin
```
Script meminta nama, email, dan password dari terminal serta menyimpan hash scrypt. Jangan commit file `.env.local`.

## Fitur yang tersedia
- Register, login, logout, pemeriksaan sesi dan dashboard terproteksi.
- Session acak disimpan sebagai hash di MySQL dan dikirim sebagai cookie HttpOnly.
- Laporan barang hilang/ditemukan dengan upload JPG/PNG/WebP maksimal 5 MB.
- Moderasi laporan oleh admin sebelum tampil di publik.
- Smart Matching berbasis kategori, warna, lokasi, waktu, merek, dan kemiripan kata deskripsi.
- SecureClaim: jawaban kepemilikan bersifat privat, klaim menunggu keputusan admin, bukan first-come-first-served.
- Riwayat laporan dan klaim pengguna.

## Catatan keamanan & deployment
- Jangan menampilkan `secret_details` melalui API publik.
- Pastikan direktori `public/uploads` writable oleh proses Node.
- Penyimpanan upload lokal cocok untuk demo/self-host single instance; gunakan object storage untuk deployment multi-instance.
- Gunakan HTTPS di production, user database dengan hak minimum, backup berkala, rate limiting, dan proteksi CSRF tambahan sebelum layanan dibuka ke publik.
- Role admin hanya dapat diberikan melalui akses database/skrip CLI tepercaya.
- Bersihkan session kedaluwarsa berkala: `DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP();`.

## Keterbatasan yang perlu diuji sebelum submission
Build, uji integrasi MySQL, pengujian upload, uji alur klaim, dan pengujian beban harus dilakukan pada environment deployment. Skor Smart Matching saat ini adalah heuristik awal dan perlu dikalibrasi memakai dataset uji.

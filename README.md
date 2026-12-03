# TitipTahu

Platform Lost & Found dengan **Smart Matching** dan **SecureClaim**, dikembangkan untuk TRASCOM 2027.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- MySQL / MariaDB melalui mysql2
- phpMyAdmin sebagai antarmuka administrasi database

## Setup lokal
1. Gunakan Node.js 20.6+ dan MySQL/MariaDB.
2. Buat database dan tabel melalui phpMyAdmin dengan mengimpor `database/schema.sql`.
3. Salin `.env.example` menjadi `.env.local`, lalu isi koneksi MySQL.
4. Jalankan migration `database/migrations/001_create_sessions.sql` (aman dijalankan ulang) dan `database/migrations/002_add_session_and_moderation.sql`.
5. Install dependency: `npm install`.
6. Buat admin pertama dengan `npm run create-admin`.
7. Jalankan aplikasi: `npm run dev`.
8. Buka `http://localhost:3000`; cek koneksi DB di `/api/health`.

## Environment
Isi `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` di `.env.local`.
Opsional: `NEXT_PUBLIC_APP_URL` untuk URL absolut saat render halaman daftar laporan di server.

## Buat admin pertama
Jangan membuat admin lewat endpoint publik. Jalankan script CLI:
```bash
npm run create-admin
```
Script meminta nama, email, dan password minimal 12 karakter dari terminal serta menyimpan hash scrypt. Jangan commit file `.env.local`.

## Fitur
- Register, login, logout, pemeriksaan sesi dan dashboard terproteksi.
- Session acak disimpan sebagai hash di MySQL dan dikirim sebagai cookie HttpOnly.
- Laporan barang hilang/ditemukan dengan upload JPG/PNG/WebP maksimal 5 MB.
- Moderasi laporan oleh admin sebelum tampil di publik.
- Smart Matching berdasarkan kategori, warna, lokasi, waktu, merek, dan kemiripan kata deskripsi.
- SecureClaim: jawaban kepemilikan bersifat privat, klaim menunggu keputusan admin, bukan first-come-first-served.
- Kode enam digit untuk konfirmasi serah terima; hash kode disimpan di database.
- Riwayat laporan dan klaim pengguna.

## Alur penggunaan
1. Pengguna mendaftar dan login.
2. Pengguna membuat laporan hilang atau ditemukan. Laporan berstatus pending.
3. Admin meninjau detail laporan dan menerbitkan/menolak.
4. Sistem menghitung kandidat match saat laporan baru dibuat terhadap laporan published yang berlawanan jenis.
5. Pemilik mengajukan klaim pada laporan temuan dengan menjawab detail kepemilikan.
6. Admin memeriksa jawaban klaim terhadap detail rahasia penemu. Jika sesuai, admin menyetujui klaim.
7. Admin membuat kode serah terima dan membagikannya langsung kepada pihak terkait.
8. Pemilik yang login memasukkan kode pada halaman Riwayat untuk mengonfirmasi. Kode diverifikasi dan status laporan menjadi resolved.

## Keamanan & deployment
- Jangan menampilkan `secret_details` melalui API publik.
- Pastikan direktori `public/uploads` writable oleh proses Node.
- Penyimpanan upload lokal cocok untuk demo/self-host single instance; gunakan object storage untuk deployment multi-instance.
- Gunakan HTTPS di production, user database dengan hak minimum, backup berkala, rate limiting, dan proteksi CSRF tambahan sebelum layanan dibuka ke publik.
- Role admin hanya dapat diberikan melalui akses database/script CLI tepercaya.
- Bersihkan session kedaluwarsa secara berkala: `DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP();`.

## Pengujian sebelum submission
Guidebook menilai logika kode, UI, keamanan session, kemudahan instalasi, kreativitas, performa, pengetahuan dasar kode, penggunaan database, dan kerapian kode. Karena itu, sebelum submission lakukan:
- `npm run lint` dan `npm run build`.
- Uji register, login, logout, cookie, dan akses halaman tanpa sesi.
- Uji upload format yang diizinkan dan file terlalu besar.
- Uji moderasi laporan dan pembatasan role admin.
- Uji kandidat matching dengan beberapa data uji.
- Uji klaim ditolak/disetujui dan kode serah terima benar/salah.
- Uji query serta backup/restore MySQL.
- Siapkan dataset demo dan video presentasi.

## Batasan MVP saat ini
- Smart Matching adalah heuristik awal, bukan machine learning; bobot perlu dikalibrasi dengan data uji.
- Upload lokal memerlukan satu instance atau shared storage.
- Rate limiting, verifikasi email, reset password, notifikasi otomatis, dan proteksi CSRF tambahan belum diimplementasikan.
- Belum ada bukti build/integration test berhasil pada environment deployment. Jalankan pengujian di atas sebelum menyatakan sistem siap produksi.

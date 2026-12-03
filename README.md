# TitipTahu

Platform Lost & Found dengan **Smart Matching** dan **SecureClaim**, dikembangkan untuk TRASCOM 2027.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS
- MySQL / MariaDB melalui `mysql2`
- phpMyAdmin untuk administrasi database (bukan database engine)

## Persiapan lokal

1. Install Node.js 20+ dan MySQL/MariaDB.
2. Buat file environment lokal:

   ```bash
   cp .env.example .env.local
   ```

3. Sesuaikan kredensial MySQL pada `.env.local`.
4. Jalankan `database/schema.sql` melalui phpMyAdmin atau MySQL CLI.
5. Install dependency dan jalankan aplikasi:

   ```bash
   npm install
   npm run dev
   ```

6. Buka http://localhost:3000. Tes koneksi database di http://localhost:3000/api/health.

## Keamanan awal

- Jangan commit `.env.local` atau kredensial database.
- Endpoint publik nantinya hanya boleh menampilkan informasi laporan yang aman.
- `reports.secret_details` adalah detail rahasia untuk proses SecureClaim dan tidak boleh ditampilkan pada halaman publik.
- Klaim tidak otomatis disetujui berdasarkan urutan masuk; perlu proses verifikasi.

## Status

Fondasi project, landing page, koneksi database, endpoint health check, dan skema database awal sudah disiapkan. Autentikasi, CRUD laporan, Smart Matching, SecureClaim, dan dashboard admin merupakan tahap implementasi berikutnya.

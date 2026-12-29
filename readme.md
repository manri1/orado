# ORADO 2026 LMS

Aplikasi pembelajaran dan kalkulator skor aturan permainan **ORADO 2026** (Law of Domino 101), terpisah secara modular tanpa mengubah fungsionalitas aslinya.

## Struktur File
- `index.html` — Antarmuka utama LMS & sertifikat.
- `config/config.js` — Konfigurasi storage key, kebijakan mode, aset, dan skema SQL.
- `src/style.css` — Gaya visual, tata letak responsif, dan mode cetak sertifikat.
- `src/app.js` — Logika modul VisualDeck, kalkulator Double/Single & Beradu, kuis, sertifikat, dan export JSON.
- `sql/schema.sql` — Skema tabel dasar untuk Supabase/PostgreSQL.
- `assets/logo-orado.png` — Logo resmi ORADO.
- `assets/ttd-ketua.png` — Tanda tangan Ketua pada sertifikat.

## Cara Menjalankan
Jalankan melalui local server (agar `localStorage` dan path aset berjalan normal):
```bash
npx serve .
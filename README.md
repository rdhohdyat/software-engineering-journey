# Belajar Software Engineering · 30 Hari

Satu folder untuk satu pelajaran. Kamu boleh mulai dari topik mana saja. Setiap folder punya contoh, soal, dan cara mengecek hasil sendiri.

**Mulai di sini** · [Hari 01 — Scope dan closure](hari-01-javascript/README.md) · [Buka roadmap interaktif](DevTrail.html) · [Panduan AI](AGENTS.md)

## Cara memakai folder

1. Ekstrak seluruh ZIP. Buka `belajar-30-hari` lewat **File → Open Folder** di VS Code.
2. Buka `DevTrail.html` di browser untuk memilih hari. Kamu juga bisa memilih materi langsung dari tabel di bawah.
3. Buka `README.md` pada hari yang dipilih. Prediksi keluaran `contoh.*`, kerjakan `latihan.*`, uji, lalu tulis hasilmu di `catatan.md`.
4. Untuk sesi berikutnya, buka folder hari lain. Tidak perlu menyalin kode dari hari sebelumnya.

Contoh pertama menggunakan Node.js 24. Di terminal dari folder utama, jalankan perintah berikut satu per satu.

```sh
cd hari-01-javascript
node contoh.mjs
```

Lengkapi `latihan.mjs`, simpan, lalu jalankan `node cek.mjs` dari folder hari yang sama. Jika belum berhasil, baca ekspektasi pada baris tes pertama yang gagal. Untuk menyimpan riwayat belajar, kamu bisa memakai satu repositori Git pribadi untuk seluruh folder ini.

## Peralatan dan progres

- **Tes lokal** tersedia pada 17 hari. Gunakan [Node.js 24](https://nodejs.org/docs/latest-v24.x/api/typescript.html) untuk `.mjs` dan `.mts`. Contoh dan tes Node memakai modul bawaan. Tidak ada instalasi paket npm. Tes hari ke-20 sudah lulus sebelum refactoring. Kode awal lainnya memang perlu dilengkapi.
- **Cek manual** memakai skenario dan hasil yang diharapkan di README. SQL bisa dicoba di PostgreSQL. JSX, Prisma, dan YAML disediakan sebagai cuplikan untuk dibaca dan diedit.
- **Hari 21** kamu menulis tes sendiri. **Hari 22** kamu mengamati server lokal kecil. **Hari 30** kamu mengerjakan soal dari awal dan mengevaluasi pemahaman.
- **Progres DevTrail** tersimpan di browser jika diizinkan. Gunakan profil untuk mengekspor cadangan sebelum berpindah lokasi. Catatan di browser dan berkas Markdown terpisah. Bacaan eksternal memerlukan internet.
- **Waktu** 90 menit per hari di roadmap merupakan panduan. Sesi bisa dipecah. Utamakan kemampuan menjelaskan alasan dan menguji jawaban.

## Indeks 30 hari

### 1. JavaScript, TypeScript, dan HTTP

Jelaskan closure dan urutan eksekusi JavaScript. Uji fungsi TypeScript kecil dan telusuri satu respons HTTP.

| Hari | Buka pelajaran | Pemeriksaan |
| --- | --- | --- |
| 01 | [Scope dan closure](hari-01-javascript/README.md) | Tes lokal |
| 02 | [JavaScript asinkron](hari-02-asinkron/README.md) | Tes lokal |
| 03 | [TypeScript dan tipe generik](hari-03-typescript/README.md) | Tes lokal |
| 04 | [Map, Set, dan array](hari-04-struktur-data/README.md) | Tes lokal |
| 05 | [OOP dan SOLID](hari-05-oop-solid/README.md) | Tes lokal |
| 06 | [Node.js dan HTTP](hari-06-node-http/README.md) | Tes lokal |
| 07 | [Pola arsitektur NestJS](hari-07-nestjs/README.md) | Tes lokal |

### 2. Database dan backend

Baca hasil JOIN, rancang relasi, dan jelaskan perbedaan validasi, autentikasi, serta otorisasi.

| Hari | Buka pelajaran | Pemeriksaan |
| --- | --- | --- |
| 08 | [SQL dan PostgreSQL](hari-08-sql/README.md) | Cek manual |
| 09 | [Desain database](hari-09-relasi/README.md) | Cek manual |
| 10 | [Prisma ORM](hari-10-prisma/README.md) | Cek manual |
| 11 | [Autentikasi dan sesi](hari-11-autentikasi/README.md) | Tes lokal |
| 12 | [Otorisasi dan validasi](hari-12-otorisasi/README.md) | Tes lokal |
| 13 | [Transaksi dan indeks](hari-13-transaksi/README.md) | Cek manual |
| 14 | [Kontrak dan error API](hari-14-kontrak-api/README.md) | Cek manual |

### 3. Frontend dan pengujian

Bedakan state lokal dari data server. Tangani respons gagal dan perbaiki kode tanpa merusak perilakunya.

| Hari | Buka pelajaran | Pemeriksaan |
| --- | --- | --- |
| 15 | [React dan rendering](hari-15-react/README.md) | Cek manual |
| 16 | [Routing Next.js](hari-16-nextjs/README.md) | Cek manual |
| 17 | [State dan cache](hari-17-cache/README.md) | Tes lokal |
| 18 | [Form dan validasi](hari-18-form/README.md) | Tes lokal |
| 19 | [Fetch dan error HTTP](hari-19-fetch/README.md) | Tes lokal |
| 20 | [Refactoring](hari-20-refactoring/README.md) | Tes lokal |
| 21 | [Pengujian otomatis](hari-21-testing/README.md) | Tes buatanmu |

### 4. Sistem, AI, dan evaluasi

Jelaskan alur permintaan, port, cache, serta antrean. Periksa saran AI dengan tes lalu kerjakan satu soal mandiri.

| Hari | Buka pelajaran | Pemeriksaan |
| --- | --- | --- |
| 22 | [Terminal dan jaringan](hari-22-jaringan/README.md) | Server lokal |
| 23 | [Docker dan Compose](hari-23-docker/README.md) | Cek manual |
| 24 | [Continuous integration](hari-24-ci/README.md) | Cek manual |
| 25 | [Log dan evaluasi rilis](hari-25-log/README.md) | Cek manual |
| 26 | [System design](hari-26-system-design/README.md) | Cek manual |
| 27 | [Cache dan antrean](hari-27-antrean/README.md) | Tes lokal |
| 28 | [Review kode dengan AI](hari-28-review-ai/README.md) | Tes lokal |
| 29 | [Validasi keluaran AI](hari-29-keluaran-ai/README.md) | Tes lokal |
| 30 | [Evaluasi mandiri](hari-30-evaluasi/README.md) | Tes lokal |

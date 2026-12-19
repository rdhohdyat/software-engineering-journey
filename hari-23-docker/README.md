# Hari 23 · Docker dan Compose

[Hari 22](../hari-22-jaringan/README.md) · [Indeks](../README.md) · [DevTrail](../DevTrail.html#hari-23) · [Hari 24](../hari-24-ci/README.md)

Port di sisi host dapat berbeda dari port dalam container. Di jaringan Compose, layanan lain mengakses nama layanan dan port internal.

## Langkah belajar

1. **Pahami konsep** — Jelaskan konsep ini dengan satu kalimat. Tandai hal yang belum kamu mengerti dan cek referensi bila perlu.
2. **Baca [contoh](contoh.yaml)** — Baca pemetaan port pada contoh. Tentukan port dari sisi host dan port internal. Kamu cukup membaca konfigurasi ini.
3. **Kerjakan [latihan](latihan.yaml)** — Ubah port host menjadi 8088 dan pertahankan port internal 80 serta alamat lokal. Tulis URL dari komputer dan dari layanan lain yang berada di jaringan Compose yang sama.
4. **Periksa hasil** — Host seharusnya memakai http://127.0.0.1:8088 dan layanan lain memakai http://web:80. Jelaskan mengapa kedua alamat berbeda.
5. **Tulis [catatan](catatan.md)** — Apa arti localhost di dalam sebuah container?

## Cara berlatih

Baca cuplikan konfigurasi di editor dan periksa indentasinya. Latihan ini tidak menjalankan layanan atau workflow. Kerjakan jawaban di [latihan.yaml](latihan.yaml).

## Cek pemahaman

<details>
<summary>Buka setelah menjawab pertanyaan langkah 5</summary>

Dalam konfigurasi jaringan standar, alamat itu mengarah ke container tersebut. Layanan lain di jaringan Compose bisa dihubungi melalui nama layanannya.

</details>

## Bahan bacaan

[Docker · Membuat image](https://docs.docker.com/get-started/docker-concepts/building-images/writing-a-dockerfile/) · [Docker · Compose](https://docs.docker.com/compose/gettingstarted/)

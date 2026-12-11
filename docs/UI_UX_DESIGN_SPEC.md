# Rancangan UI/UX & Panduan Prompt untuk AI Model Ringan
## Website Portofolio, CV & Etalase Terpadu (3 Bahasa + SEO)

* **Dokumen Referensi:** `PRD.md` (Versi 2.0) & `PROJECT_BRIEF.md`
* **Gaya Desain:** Minimalis, Bersih, & Profesional
* **Target Output Tahap Ini:** Daftar Halaman, Wireframe Kasar, Panduan Visual (UI), Alur Interaksi (UX), dan Prompt Siap Pakai.

---

## 1. Penentuan Daftar Halaman (Page List)

Berdasarkan ruang lingkup yang telah disepakati di `PRD.md` (website statis tanpa keranjang belanja, tanpa sistem pembayaran internal, dan tanpa halaman login/dashboard admin), struktur halaman dibuat sangat ringkas agar pengunjung tidak tersesat dan mudah diakses di HP maupun laptop:

| No | Nama Halaman | Jalur URL | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| **1** | **Halaman Utama (Beranda Terpadu)** | `/id/` (Default), `/en/`, `/zh/` | Satu halaman utuh (*single-page flow*) yang memuat seluruh informasi secara berurutan: Profil/CV, Etalase Jasa & Portofolio, Katalog Produk, dan Kontak. |
| **2** | **Halaman Pengalih Awal (Root Redirect)** | `/` | Mengarahkan pengunjung otomatis ke bahasa bawaan (`/id/`) dengan tetap menjaga SEO. |
| **3** | **Halaman Error 404 (Not Found)** | `/404` | Halaman sederhana jika pengunjung salah mengetik alamat URL, berisi tombol kembali ke Halaman Utama. |

> **Catatan UX:** Halaman seperti *Keranjang*, *Checkout*, *Login Admin*, dan *Dashboard Admin* **sengaja ditiadakan** karena seluruh interaksi lanjutan dialihkan langsung ke **LinkedIn, WhatsApp, Email, dan Marketplace** milik Anda. Ini memangkas 70% kerumitan navigasi bagi pengunjung.

---

## 2. Informasi yang Tampil pada Setiap Halaman

### A. Halaman Utama (`/id/`, `/en/`, `/zh/`)
Disusun dari atas ke bawah berdasarkan prioritas tujuan pengunjung:

1. **Header (Bilah Navigasi Atas — Menempel/Sticky):**
   * Nama/Logo pemilik di sisi kiri.
   * Menu lompat cepat (*anchor links*): `Profil`, `Jasa & Karya`, `Produk`.
   * Pengalih bahasa di sisi kanan: `ID` | `EN` | `中文` (bahasa yang sedang aktif diberi penanda tebal/garis bawah).
2. **Bagian 1: Profil & CV (Hero Section):**
   * Foto profil profesional (bentuk lingkaran atau kotak sudut membulat).
   * Label status kecil (contoh: *Profil Profesional*).
   * Nama lengkap dan *Headline* 1 kalimat (peran & keahlian utama).
   * Ringkasan singkat 2–3 kalimat.
   * **Tombol Utama (Primary CTA):** *"Lihat Profil di LinkedIn"* (ikon LinkedIn + buka tab baru).
   * **Tombol Sekunder (Secondary CTA):** *"Kirim Email"*.
3. **Bagian 2: Etalase Jasa & Portofolio:**
   * Judul bagian & subjudul penjelas 1 baris.
   * Daftar kartu jasa/karya (2 kolom di laptop, 1 kolom di HP).
   * Isi setiap kartu: Judul jasa/proyek, deskripsi manfaat/hasil (2–3 baris), dan tombol aksi *"Tanya via WhatsApp"* (otomatis mengisi teks pesan pembuka).
4. **Bagian 3: Etalase Katalog Produk:**
   * Judul bagian & subjudul penjelas 1 baris.
   * Daftar kartu produk (2–3 kolom di laptop, 1 kolom di HP).
   * Isi setiap kartu: Foto produk (rasio 4:3 atau 1:1, tajam & ringan), nama produk, deskripsi/varian singkat, serta tombol aksi menuju *"Beli di Toko Online"* dan/atau *"Pesan via WhatsApp"*.
5. **Footer (Bagian Bawah):**
   * Nama pemilik & ringkasan 1 baris.
   * Tautan teks cepat: `LinkedIn`, `WhatsApp`, `Email`, `Toko Online`.
   * Keterangan hak cipta (`© 2026 [Nama Anda]`).

### B. Halaman 404 (`/404`)
* Judul singkat: *"Halaman tidak ditemukan / Page not found"*.
* Satu tombol utama: *"Kembali ke Beranda"*.

---

## 3. Panduan Gaya Visual (UI) & Pengalaman Pengguna (UX)

### Gaya Visual (UI) — Minimalis & Profesional
* **Palet Warna (Sederhana & Kontras Tinggi):**
  * **Latar Utama (*Background*):** Putih bersih (`#FFFFFF`) dan abu-abu sangat muda (`#F8FAFC`) untuk membedakan antar-bagian.
  * **Teks Utama:** Abu-abu gelap arang (`#0F172A`) agar nyaman dibaca lama, dan abu-abu sedang (`#475569`) untuk deskripsi sekunder.
  * **Warna Aksen Utama (Tombol Utama):** Biru gelap profesional (`#1E3A8A`) atau Hitam elegan (`#18181B`).
  * **Warna Aksen WhatsApp (Opsional/Halus):** Hijau emerald (`#059669`) atau tetap konsisten menggunakan gaya tombol garis (*outline*) minimalis agar tampilan tetap mewah.
* **Tipografi (Huruf):**
  * Menggunakan font sans-serif modern yang mendukung huruf Latin dan aksara Mandarin dengan seimbang, seperti **Inter** dipadukan dengan **Noto Sans SC** (untuk karakter Mandarin).
  * Ukuran teks isi minimal `16px` agar mudah dibaca di layar HP tanpa perlu memperbesar layar (*zoom*).
* **Tata Letak & Kartu:**
  * Lebar konten maksimal `1024px` (rata tengah) dengan jarak antar-bagian yang lega (*whitespace* minimal `64px–80px`).
  * Sudut kartu membulat halus (`rounded-xl` / `12px`) dengan garis tepi tipis (`1px solid #E2E8F0`) tanpa bayangan berlebihan.

### Pengalaman Pengguna (UX)
* **Aturan 5 Detik:** Saat halaman terbuka, pengunjung langsung melihat siapa Anda, apa yang Anda tawarkan, dan tombol menuju LinkedIn tanpa harus menggulir layar.
* **Navigasi Satu Klik:** Semua tombol aksi utama (LinkedIn, WhatsApp, Email, Toko Online) langsung membuka aplikasi/tab tujuan tanpa formulir perantara.
* **Ramah Ibu Jari (*Mobile-First*):** Tinggi tombol minimal `44px` dengan jarak antar-tombol yang cukup agar tidak salah pencet saat dibuka melalui ponsel.

---

## 4. Wireframe Kasar (Gambaran Posisi Elemen)

```text
+-------------------------------------------------------------------+
| [Nama Anda]              Profil | Jasa | Produk     [ID|EN|中文]  |
+-------------------------------------------------------------------+
|                                                                   |
|   +-----------+   [Label: Profil Profesional]                     |
|   |   Foto    |   Judul Besar: Nama & Peran Utama Anda            |
|   |  Profil   |   Paragraf ringkas 2-3 kalimat tentang keahlian.  |
|   +-----------+   [ Tombol Utama: LinkedIn ]  [ Kirim Email ]     |
|                                                                   |
+-------------------------------------------------------------------+
|  JASA & PORTOFOLIO                                                |
|  +-----------------------------+ +-----------------------------+  |
|  | Judul Jasa / Proyek 1       | | Judul Jasa / Proyek 2       |  |
|  | Penjelasan singkat manfaat. | | Penjelasan singkat manfaat. |  |
|  | [ Tanya via WhatsApp -> ]   | | [ Tanya via WhatsApp -> ]   |  |
|  +-----------------------------+ +-----------------------------+  |
+-------------------------------------------------------------------+
|  KATALOG PRODUK                                                   |
|  +-----------------------------+ +-----------------------------+  |
|  | [      Foto Produk 1      ] | | [      Foto Produk 2      ] |  |
|  | Nama Produk 1               | | Nama Produk 2               |  |
|  | Deskripsi singkat & varian. | | Deskripsi singkat & varian. |  |
|  | [ Toko Online ] [ WhatsApp] | | [ Toko Online ] [ WhatsApp] |  |
|  +-----------------------------+ +-----------------------------+  |
+-------------------------------------------------------------------+
|  [Nama Anda]   |   LinkedIn • WhatsApp • Email • Toko Online      |
+-------------------------------------------------------------------+
```

---

## 5. Prompt Siap Pakai untuk AI Model Murah / Ringan

Model AI yang ringan atau murah bekerja paling baik jika diberi **instruksi satu file, aturan desain yang eksplisit, batasan yang tegas (apa yang tidak boleh dibuat), dan data contoh yang sudah terstruktur**.

Salin dan tempel *prompt* di bawah ini ke AI coding agent pilihan Anda untuk langsung menghasilkan **prototype tampilan HTML + Tailwind CSS** yang bisa langsung Anda buka dan tinjau di browser:

```text
Bertindaklah sebagai Frontend UI/UX Designer. Buatlah SATU file HTML lengkap bernama `index.html` menggunakan Tailwind CSS via CDN untuk membuat prototype halaman website Portofolio, CV, dan Etalase Jasa & Produk.

ATURAN KETAT (WAJIB DIIKUTI):
1. Hanya buat 1 file `index.html` yang bisa langsung dibuka di browser tanpa server.
2. JANGAN membuat fitur keranjang belanja, checkout, login, atau dashboard admin.
3. Gunakan gaya desain minimalis dan profesional: latar belakang putih (#FFFFFF) dan abu-abu sangat muda (#F8FAFC), teks gelap (#0F172A), garis tepi kartu tipis (#E2E8F0), sudut membulat (rounded-xl), dan jarak antar-bagian yang lega.
4. Gunakan font Google Fonts 'Inter' dan 'Noto Sans SC' agar teks Latin dan Mandarin tampil rapi.
5. Pastikan tampilan responsif (mobile-first) dan tombol mudah diklik di layar HP.

STRUKTUR HALAMAN DARI ATAS KE BAWAH:
1. Sticky Header:
   - Kiri: Nama "[Nama Anda]"
   - Tengah: Link navigasi halus (#profil, #jasa, #produk)
   - Kanan: Tombol pengalih bahasa interaktif menggunakan JavaScript sederhana untuk mengganti teks halaman antara "ID", "EN", dan "中文".
2. Hero Section (#profil):
   - Foto profil placeholder (rasio 1:1, rounded-2xl) di kiri, teks di kanan.
   - Label kecil, Judul utama (Nama & Peran), deskripsi 2-3 kalimat.
   - Tombol utama gelap: "Lihat Profil di LinkedIn" (target="_blank") dan tombol sekunder outline: "Kirim Email".
3. Section Jasa & Portofolio (#jasa):
   - Grid 2 kolom di desktop, 1 kolom di HP.
   - 2 kartu contoh jasa/karya dengan judul, deskripsi singkat, dan tombol "Tanya via WhatsApp" yang membuka link `https://wa.me/6281234567890?text=...` dengan pesan otomatis menyebut nama jasa.
4. Section Katalog Produk (#produk):
   - Grid 2 kolom di desktop, 1 kolom di HP.
   - 2 kartu contoh produk dengan gambar placeholder (rasio 4:3), nama produk, deskripsi singkat, tombol utama "Beli di Toko Online", dan tombol sekunder "Pesan via WhatsApp".
5. Footer:
   - Ringkasan nama, tautan cepat (LinkedIn, WhatsApp, Email, Toko Online), dan hak cipta 2026.

Gunakan teks placeholder yang realistis dan profesional untuk ketiga bahasa (Indonesia, Inggris, Mandarin) di dalam objek JavaScript pada file yang sama sehingga pengalih bahasa ID | EN | 中文 berfungsi saat diklik di browser.
```

---

## 6. Langkah Anda Selanjutnya (Checklist Peninjauan)

1. **Jalankan Prompt:** Salin *prompt* di atas ke AI coding agent untuk mendapatkan file `index.html` sebagai *prototype* awal.
2. **Buka di Browser:** Klik dua kali file `index.html` untuk melihat tampilannya di laptop dan gunakan mode *Inspect -> Mobile View* di browser untuk mengecek tampilan HP.
3. **Evaluasi Sebelum Lanjut ke Astro:** Periksa apakah ukuran huruf, posisi tombol WhatsApp/LinkedIn, dan perpindahan bahasa `ID | EN | 中文` sudah terasa nyaman sebelum kita mengubahnya menjadi proyek Astro lengkap dengan SEO.
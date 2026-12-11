# Project Brief
## Website Portofolio, CV & Etalase Terpadu (3 Bahasa + SEO)

* **Tanggal:** Desember 2026
* **Status:** Siap Persiapan Konten & Pengembangan Awal
* **Dokumen Referensi:** `PRD.md` (Versi 1.2)
* **Bahasa Target:** Bahasa Indonesia (`ID`), Bahasa Inggris (`EN`), dan Bahasa Mandarin (`中文`)

---

## 1. Latar Belakang & Ringkasan Proyek
Pemilik proyek membutuhkan sebuah **website pusat identitas digital (*All-in-One Hub*)** yang ringkas, cepat, dan terpercaya untuk menampilkan tiga aspek utama dalam satu alamat website:
1. **Profil Profesional / CV:** Ringkasan latar belakang dengan akses langsung menuju akun **LinkedIn**.
2. **Etalase Jasa & Portofolio:** Daftar layanan dan rekam jejak karya dengan tombol kontak cepat ke **WhatsApp** dan **Email**.
3. **Etalase Katalog Produk:** Tampilan produk pilihan yang terhubung langsung ke **Toko Online (Marketplace)**, **WhatsApp**, atau **Email**.

Karena konten website bersifat jangka panjang (jarang berubah) dan seluruh komunikasi maupun transaksi lanjutan dialihkan ke kanal eksternal yang sudah ada, website ini dirancang dengan pendekatan **ringan tanpa database**, mendukung **3 bahasa**, serta dilengkapi **optimasi mesin pencari (SEO)** dasar agar mudah ditemukan di Google dan tampil rapi saat tautannya dibagikan.

---

## 2. Tujuan Proyek (Project Goals)
* **Satu Pintu Informasi:** Memudahkan perekrut, calon klien jasa, dan calon pembeli produk memahami seluruh penawaran dalam satu tempat tanpa kebingungan.
* **Jangkauan Lintas Bahasa & Pencarian:** Menjangkau audiens lokal maupun internasional (Indonesia, Inggris, Mandarin) serta meningkatkan visibilitas di mesin pencari melalui struktur SEO yang rapi.
* **Konversi Cepat Tanpa Hambatan:** Memangkas langkah pengunjung—dari melihat informasi langsung menuju interaksi di LinkedIn, WhatsApp, Email, atau Toko Online.
* **Efisiensi Biaya & Perawatan:** Membangun sistem yang aman, super cepat, minim perawatan teknis, dan hampir tanpa biaya operasional bulanan.

---

## 3. Target Audiens
1. **Perekrut & Mitra Profesional:** Mencari ringkasan profil dan tautan langsung ke **LinkedIn**.
2. **Calon Klien Jasa:** Mencari bukti karya/layanan relevan dan tombol cepat ke **WhatsApp** atau **Email**.
3. **Calon Pembeli Produk:** Melihat foto dan spesifikasi ringkas produk, lalu melanjutkan ke **Toko Online** atau **WhatsApp**.

---

## 4. Ruang Lingkup Pekerjaan (Scope)
### Termasuk dalam Pengembangan (In-Scope)
* **Struktur Halaman Terpadu:** Bagian Profil/CV, Etalase Jasa & Portofolio, Etalase Katalog Produk, serta Navigasi & Footer Kontak.
* **Dukungan 3 Bahasa:** Pengalih bahasa (`ID` | `EN` | `中文`) dengan jalur halaman ramah mesin pencari (`/id/`, `/en/`, `/zh/`).
* **Integrasi Tautan Pintar Eksternal:** Tautan ke LinkedIn, pesan pembuka otomatis WhatsApp, Email (`mailto`), dan tautan Toko Online.
* **Optimasi SEO Dasar:** Pengaturan *Meta Title*, *Meta Description*, penanda bahasa (`hreflang`), *sitemap.xml*, *robots.txt*, *alt text* gambar, dan kartu pratinjau tautan (*Open Graph*) untuk WhatsApp/LinkedIn.
* **Desain Responsif:** Tampilan minimalis & profesional yang nyaman diakses melalui ponsel (HP) maupun komputer.

### Di Luar Ruang Lingkup (Out-of-Scope)
* Sistem keranjang belanja (*shopping cart*) dan pembayaran langsung (*payment gateway*) di dalam website.
* Sistem pendaftaran/login pengguna maupun panel admin/CMS kompleks.
* Database dinamis untuk pengelolaan stok harian atau penulisan blog rutin.

---

## 5. Arahan Desain & Konten
* **Gaya Visual:** Minimalis, bersih, dan profesional—mengutamakan keterbacaan teks, hierarki informasi yang jelas, ruang kosong (*whitespace*) yang lega, dan foto produk/profil yang tajam.
* **Tata Letak:** Mengikuti kerangka (*wireframe*) satu alur yang terstruktur: *Header & Pengalih Bahasa $\rightarrow$ Profil/CV (Hero) $\rightarrow$ Jasa & Portofolio $\rightarrow$ Katalog Produk $\rightarrow$ Footer Kontak*.
* **Nada Komunikasi:** Profesional, ringkas, langsung ke inti manfaat, serta konsisten maknanya di ketiga bahasa (Indonesia, Inggris, dan Mandarin).

---

## 6. Rancangan Arsitektur & Teknologi
* **Pendekatan Sistem:** Arsitektur Statis (*Static Site Architecture* / tanpa server backend dan tanpa database) agar waktu muat maksimal, aman dari risiko peretasan database, dan mudah dikelola.
* **Teknologi Utama (Rekomendasi):** **Astro + Tailwind CSS** dengan penyimpanan teks 3 bahasa dalam file terstruktur (JSON/Markdown) dan gambar berformat ringan (**WebP**).
* **Hosting & Keamanan:** **Cloudflare Pages** atau **Vercel** (paket gratis dengan CDN global dan sertifikat SSL/HTTPS otomatis).
* **Estimasi Biaya Operasional:** **Rp0/bulan** untuk hosting, hanya memerlukan biaya perpanjangan nama domain custom sekitar **Rp150.000 – Rp250.000 per tahun**.

---

## 7. Daftar Materi yang Perlu Disiapkan Pemilik (Checklist Pra-Pembuatan)
Sebelum tahap penulisan kode dan perakitan tampilan dimulai, berikut materi yang perlu dilengkapi dari draf placeholder:
- [ ] **Data Profil & CV:** Foto profil profesional, nama lengkap, *headline*, ringkasan profil (ID, EN, 中文), tautan profil **LinkedIn**, nomor **WhatsApp**, dan alamat **Email**.
- [ ] **Daftar Jasa & Portofolio:** Judul jasa/karya, deskripsi singkat (ID, EN, 中文), serta teks pesan pembuka otomatis WhatsApp.
- [ ] **Daftar Katalog Produk:** Foto produk berkualitas baik, nama produk, deskripsi singkat (ID, EN, 中文), dan tautan tujuan (**Toko Online** atau **WhatsApp**).
- [ ] **Materi SEO & Domain:** Kata kunci utama per bahasa (opsional/jika sudah ada), satu gambar banner pratinjau saat link dibagikan (*share image*), serta nama domain yang diinginkan (misal: `namakamu.com`).

---

## 8. Tahapan Pelaksanaan Selanjutnya
1. **Tahap 1 — Pengisian Konten:** Pemilik mengisi placeholder draf teks 3 bahasa dan menyiapkan foto serta tautan eksternal.
2. **Tahap 2 — Pembangunan Website (Coding):** Menyusun kerangka kode Astro + Tailwind CSS, struktur 3 bahasa, dan pengaturan SEO dasar.
3. **Tahap 3 — Pengujian & Peluncuran (Go-Live):** Menguji seluruh tautan (LinkedIn, WhatsApp, Email, Toko Online), tampilan HP/desktop, serta pratinjau SEO sebelum menghubungkan nama domain resmi.
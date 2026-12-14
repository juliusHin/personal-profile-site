# Test Plan (Rencana Pengujian Aplikasi)
## Website Portofolio, CV & Etalase Terpadu (3 Bahasa + Halaman Teknis Venturox)

* **Versi Dokumen:** 1.0
* **Tanggal:** Desember 2026
* **Dokumen Referensi:** `PRD.md` (Versi 2.0), `ARCHITECTURE.md`, `HANDOFF_CONTENT_UPDATE.md`, & `HANDOFF_VENTUROX_PAGE.md`
* **Lingkungan Uji:** Localhost (`npm run dev`), Preview Build (`npm run build && npm run preview`), & Staging URL (Cloudflare Pages / Vercel)

---

## 1. Tujuan Pengujian
Memastikan seluruh halaman website (Beranda 3 Bahasa dan Halaman Katalog Teknis Venturox) berfungsi tanpa error, menampilkan teks dan spesifikasi teknis secara akurat dalam Bahasa Indonesia (`ID`), Inggris (`EN`), dan Mandarin (`中文`), memiliki performa muat cepat di ponsel maupun laptop, serta memenuhi standar dasar SEO sebelum terhubung ke domain utama.

---

## 2. Ruang Lingkup Pengujian (Test Scope)

### Termasuk dalam Pengujian
* Pengalihan rute bahasa (`/`, `/id/`, `/en/`, `/zh/`, serta `/id/venturox/`, `/en/venturox/`, `/zh/venturox/`).
* Kelengkapan dan konsistensi konten profil Julius Tanuwijaya, keahlian, perspektif investasi (+230%), dan katalog produk.
* Keakuratan data tabel spesifikasi teknis **Venturox V18" – V36"** (termasuk koreksi ukuran plat dasar).
* Seluruh tautan pintar eksternal (LinkedIn, Email, WhatsApp dengan pesan otomatis, Toko Online, Instagram).
* Responsivitas tampilan pada layar ponsel (*mobile*), tablet, dan desktop.
* Verifikasi struktur SEO (*Meta Title*, *Meta Description*, tag `hreflang`, `sitemap.xml`, `robots.txt`, dan pratinjau *Open Graph*).

### Di Luar Ruang Lingkup
* Pengujian transaksi pembayaran atau keranjang belanja (tidak ada dalam sistem).
* Pengujian penetrasi database atau beban server backend (arsitektur statis tanpa database).

---

## 3. Skenario Pengujian Fungsional (Test Cases)

### Modul A: Navigasi & Pengalih 3 Bahasa (`ID` | `EN` | `中文`)

| ID Tes | Skenario Pengujian | Langkah Pengujian | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :---: |
| **TC-01** | Pengalihan halaman akar (`/`) | Buka URL utama `http://localhost:4321/` | Otomatis dialihkan ke `/id/` (bahasa bawaan) tanpa layar putih berkedip lama. | [ ] |
| **TC-02** | Pengalih bahasa di Halaman Utama | Di `/id/`, klik tombol `EN`, lalu klik `中文`, lalu kembali ke `ID` | Halaman berpindah ke `/en/`, `/zh/`, dan `/id/`. Seluruh judul, menu, dan isi berubah 100% tanpa teks tertinggal. | [ ] |
| **TC-03** | Pengalih bahasa di Halaman Venturox | Buka `/id/venturox/`, lalu klik tombol `EN` dan `中文` | Halaman berpindah ke `/en/venturox/` dan `/zh/venturox/` (tidak mental kembali ke halaman utama). | [ ] |
| **TC-04** | Navigasi menu atas (*Anchor Links*) | Klik menu `Profil`, `Keahlian`, `Investasi`, dan `Produk` dari beranda maupun dari halaman `/venturox/` | Halaman menggulir halus (*smooth scroll*) ke bagian yang tepat dan judul bagian tidak tertutup bilah navigasi atas (*sticky header*). | [ ] |
| **TC-05** | Halaman Error 404 | Buka URL acak seperti `/id/halaman-tidak-ada` | Muncul halaman 404 yang rapi dengan tombol kembali ke beranda yang berfungsi. | [ ] |

---

### Modul B: Konten Profil, Keahlian & Perspektif Investasi

| ID Tes | Skenario Pengujian | Langkah Pengujian | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :---: |
| **TC-06** | Kelengkapan Hero Profil | Periksa foto profil, nama **Julius Tanuwijaya**, *headline*, dan ringkasan | Foto tampil tajam (rasio 1:1, tidak gepeng), teks terbaca jelas di ketiga bahasa. | [ ] |
| **TC-07** | Tombol LinkedIn & Email | Klik **Lihat Profil Lengkap di LinkedIn** dan **Hubungi via Email** | LinkedIn (`linkedin.com/in/julius-tanuwijaya`) terbuka di tab baru; tombol Email membuka aplikasi email menuju `juliustanuwijaya.indonesian@gmail.com`. | [ ] |
| **TC-08** | Kartu Keahlian & Layanan | Klik tombol WhatsApp pada setiap kartu keahlian (Infrastruktur AI, Otomasi E-Commerce, Web) | Membuka WhatsApp (`6287782238049`) dengan draf pesan otomatis yang sesuai dengan nama layanan dan bahasa yang sedang aktif. | [ ] |
| **TC-09** | Bagian Perspektif Investasi | Periksa narasi dan 3 kotak sorotan pada bagian `#investasi` | Narasi ekonomi makro, IHSG, serta angka pertumbuhan portofolio **+230%+** tampil akurat di `ID`, `EN`, dan `中文`. | [ ] |

---

### Modul C: Katalog Produk & Halaman Teknis Venturox

| ID Tes | Skenario Pengujian | Langkah Pengujian | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- | :---: |
| **TC-10** | Akses dari Beranda ke Halaman Venturox | Pada bagian Produk di beranda, klik **Lihat Spesifikasi & Ukuran** | Masuk ke halaman `/${lang}/venturox/` sesuai bahasa yang sedang dipilih. | [ ] |
| **TC-11** | Verifikasi Koreksi Dimensi Tabel Venturox | Periksa tabel spesifikasi teknis V18" hingga V36" di halaman Venturox | Plat dasar **V18"** tertulis **`100 x 86 cm`** dan **V24"** tertulis **`106 x 86 cm`** (bukan 700/706 cm). Seluruh kapasitas hisap sesuai dokumen. | [ ] |
| **TC-12** | Tampilan Tabel di Layar HP | Buka halaman Venturox pada lebar layar `375px` | Tabel dapat digeser ke samping (*horizontal scroll*) dengan mulus tanpa merusak lebar halaman utama. | [ ] |
| **TC-13** | Tautan WhatsApp & Kontak Venturox | Klik tombol konsultasi WhatsApp, Email, dan Instagram di halaman Venturox | WhatsApp mengarah ke nomor pemilik (`6287782238049`) dengan pesan sesuai bahasa; Instagram (`@samyong.store`) terbuka di tab baru. | [ ] |
| **TC-14** | Blok Panduan Pembeli | Periksa 3 poin panduan pemilihan ukuran turbin dan perkakas di beranda | Ketiga panduan tampil rapi dan mudah dibaca di HP maupun desktop. | [ ] |

---

## 4. Pengujian Non-Fungsional & SEO (Technical QA)

| ID Tes | Aspek Pengujian | Cara Verifikasi | Kriteria Lulus (Pass Criteria) | Status |
| :--- | :--- | :--- | :--- | :---: |
| **NFR-01** | **Build Produksi Tanpa Error** | Jalankan perintah `npm run build` di terminal | Proses *build* selesai 100% tanpa error TypeScript maupun tautan rusak. | [ ] |
| **NFR-02** | **Kecepatan & Lighthouse Score** | Jalankan audit Google Lighthouse di Chrome DevTools (mode Mobile & Desktop) | Skor **Performance ≥ 90**, **Accessibility ≥ 90**, **Best Practices ≥ 95**, dan **SEO ≥ 95**. | [ ] |
| **NFR-03** | **Tag Bahasa SEO (`hreflang`)** | Klik kanan $\rightarrow$ *View Page Source* pada `/id/` dan `/id/venturox/` | Terdapat tag `<link rel="alternate" hreflang="id" ...>`, `en`, `zh`, dan `x-default` dengan URL lengkap yang valid. | [ ] |
| **NFR-04** | **Sitemap & Robots** | Buka URL `/sitemap-index.xml` dan `/robots.txt` | File terbuka dan mencantumkan seluruh rute bahasa (`/id/`, `/en/`, `/zh/`, dan `/venturox/`). | [ ] |
| **NFR-05** | **Pratinjau Link (Open Graph)** | Uji URL staging menggunakan *Open Graph Debugger* atau tempel di chat WhatsApp/LinkedIn | Muncul kartu pratinjau berisi judul halaman, deskripsi singkat, dan gambar sampul (`og-cover.jpg`). | [ ] |
| **NFR-06** | **Tipografi Mandarin (`中文`)** | Periksa keterbacaan karakter Mandarin di Windows, macOS, Android, dan iOS | Seluruh karakter aksara sederhana tampil tajam, sejajar, dan tidak berubah menjadi kotak kosong (*tofu box*). | [ ] |

---

## 5. Kriteria Kelulusan Rilis (Release Sign-Off)

Website dinyatakan **Siap Rilis (Go-Live)** ke domain utama apabila:
1. Seluruh skenario prioritas wajib (**TC-01 hingga TC-14**) berstatus **Lulus (Pass)** tanpa cacat kritis (*Critical/Blocker bug*).
2. Perintah `npm run build` berjalan bersih tanpa peringatan error.
3. Seluruh aset gambar (`.webp` dan `og-cover.jpg`) telah terpasang di folder `public/` dengan ukuran file ringan (< 200 KB per gambar).
4. Tautan tujuan akhir (URL Toko Online spesifik dan nomor WhatsApp aktif) telah dikonfirmasi oleh pemilik proyek.

---

## 6. Catatan Pelaksanaan Uji (15 Desember 2026)

Dicatat oleh AI pelaksana. Kolom *Status* di atas tetap diisi pemilik saat UAT; bagian ini hanya mencatat apa yang sudah punya bukti.

**Sudah diuji otomatis** (Chromium headless lewat Playwright, dan `npm test`):

| Uji | Bukti | Hasil |
| :--- | :--- | :---: |
| TC-03 | klik `EN` di `/id/venturox/` menuju `/en/venturox/` | Lulus |
| TC-04 | menu dari `/en/venturox/` menuju `/en/#investasi`; judul bagian 173px dari atas, tinggi header 69px | Lulus |
| TC-10 | tombol **Lihat Spesifikasi & Ukuran** menuju `/id/venturox/` | Lulus |
| TC-11 | `npm test`: `100 x 86 cm` muncul 2 kali dan `106 x 86 cm` 1 kali di ketiga bahasa; `700`/`706` tidak ada | Lulus |
| TC-12 | lebar 375px: lebar halaman tetap 375px, tabel bergeser di dalam wadahnya, petunjuk geser tampil | Lulus |
| TC-13 | bentuk tautan saja: WhatsApp membuka tab baru dengan pesan sesuai bahasa, Instagram membuka tab baru | Sebagian |
| NFR-01 | `npm run build` dan `npm run check`: 0 error | Lulus |
| NFR-03 | `npm test`: `hreflang` `id`, `en`, `zh`, dan `x-default` lengkap di beranda dan halaman Venturox | Lulus |
| NFR-04 | `npm test`: sitemap memuat 3 rute `/venturox/` | Lulus |

**Belum diuji** (menunggu pemilik atau perangkat lain):

* TC-01, TC-02, TC-05, TC-06, TC-07, TC-08, TC-09, TC-14.
* TC-13 bagian membuka WhatsApp dan Instagram sungguhan di perangkat asli.
* NFR-02 (Lighthouse), NFR-05 (kartu pratinjau tautan), NFR-06 (aksara Mandarin di berbagai perangkat).
* Browser selain Chromium (Safari, Firefox).
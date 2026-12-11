# Product Requirements Document (PRD)
## Website Portofolio, CV & Etalase Terpadu (3 Bahasa + SEO)

* **Versi Dokumen:** 2.0 (Finalisasi Spesifikasi Fitur & Kriteria Keberhasilan)
* **Tanggal:** Desember 2026
* **Status:** Siap Pengembangan (Menunggu Konfirmasi 3 Poin Operasional)
* **Bahasa Konten:** Bahasa Indonesia (`ID`), Bahasa Inggris (`EN`), dan Bahasa Mandarin (`中文`)
* **Gaya Visual:** Minimalis & Profesional
* **Arsitektur Sistem:** Static Site Architecture (Astro + Tailwind CSS, Tanpa Database & Tanpa Backend)

---

## 1. Ringkasan Produk (Product Overview)

Website ini adalah **pusat identitas digital (*All-in-One Hub*)** bergaya minimalis dan profesional yang menggabungkan tiga fungsi utama dalam satu alamat website terpadu:
1. **Profil & CV Digital:** Menampilkan ringkasan latar belakang dan keahlian utama dengan tombol pintas langsung menuju akun **LinkedIn** serta opsi kontak **Email**.
2. **Etalase Jasa & Portofolio:** Menampilkan daftar layanan dan rekam jejak karya dengan tombol konsultasi cepat langsung menuju **WhatsApp** dan **Email**.
3. **Etalase Katalog Produk:** Menampilkan daftar produk pilihan beserta foto dan spesifikasi ringkas yang terhubung langsung ke **Toko Online (Marketplace)** dan/atau **WhatsApp**.

Seluruh konten disajikan dalam **tiga bahasa (Indonesia, Inggris, dan Mandarin)** serta dioptimalkan untuk mesin pencari (**SEO**) agar mudah ditemukan di Google dan menampilkan kartu pratinjau yang rapi saat tautannya dibagikan.

---

## 2. Tujuan Bisnis & Pengguna (Business Objectives)

1. **Menyatukan Identitas & Penawaran:** Memudahkan perekrut, calon klien jasa, dan calon pembeli produk menemukan seluruh informasi penting dalam satu tautan tanpa harus berpindah-pindah platform.
2. **Mempercepat Jalur Konversi Eksternal:** Memangkas hambatan komunikasi dan transaksi dengan mengarahkan pengunjung langsung ke kanal yang sudah aktif digunakan (**LinkedIn, WhatsApp, Email, dan Marketplace**).
3. **Menjangkau Audiens Lintas Bahasa & Pencarian:** Menghilangkan kendala bahasa bagi audiens lokal maupun internasional melalui dukungan tiga bahasa yang terstruktur dan ramah mesin pencari (Google).
4. **Efisiensi Biaya & Perawatan:** Menerapkan arsitektur website statis (tanpa database dan tanpa server backend) karena konten jarang berubah, sehingga website sangat cepat, aman, minim perawatan teknis, dan biaya operasionalnya nyaris nol.

---

## 3. Target Pengguna (User Personas)

| Persona | Profil Pengunjung | Tujuan Utama | Kebutuhan di Website |
| :--- | :--- | :--- | :--- |
| **1. Perekrut & Mitra Profesional** | HRD, *talent sourcer*, atau rekan bisnis lokal maupun internasional. | Menilai latar belakang dan kredibilitas profesional secara cepat. | Ringkasan profil yang jelas dalam bahasa yang dipahami, serta tautan langsung menuju **LinkedIn**. |
| **2. Calon Klien Jasa** | Individu atau perusahaan yang membutuhkan layanan atau keahlian tertentu. | Melihat bukti karya/layanan dan menanyakan penawaran. | Daftar jasa/portofolio ringkas dengan tombol **WhatsApp** (pesan otomatis) atau **Email**. |
| **3. Calon Pembeli Produk** | Konsumen ritel yang tertarik melihat atau membeli produk yang ditampilkan. | Melihat foto dan spesifikasi singkat produk lalu bertransaksi. | Galeri produk bersih dengan tombol langsung ke **Toko Online** atau **WhatsApp**. |
| **4. Pemilik Website** | Pemilik profil/brand yang menginginkan sistem sederhana tanpa kerumitan teknis. | Memiliki etalase digital profesional yang mudah ditemukan di Google dan rapi saat dibagikan. | Struktur konten 3 bahasa yang teratur, pengaturan SEO dasar, dan tautan eksternal yang andal. |

---

## 4. Batasan Ruang Lingkup (Scope & Out-of-Scope)

### Termasuk dalam Pengembangan (In-Scope)
* Tampilan satu halaman (*single-page flow*) yang responsif di ponsel (HP) maupun komputer/laptop.
* Pengalih bahasa (`ID` | `EN` | `中文`) dengan jalur URL unik per bahasa (`/id/`, `/en/`, `/zh/`).
* Bagian **Profil & CV Digital** dengan tautan langsung ke LinkedIn dan Email.
* Bagian **Etalase Jasa & Portofolio** dengan tombol WhatsApp (pesan pembuka otomatis) dan Email.
* Bagian **Etalase Katalog Produk** dengan tombol fleksibel ke Toko Online dan/atau WhatsApp.
* Navigasi cepat di bagian atas (*header*) dan ringkasan tautan kontak di bagian bawah (*footer*).
* Pengaturan **SEO dasar** (*Meta Title*, *Meta Description*, tag `hreflang`, `sitemap.xml`, `robots.txt`, *alt text* gambar, dan kartu pratinjau *Open Graph*).

### Di Luar Ruang Lingkup (Out-of-Scope)
* Sistem keranjang belanja (*shopping cart*) dan gerbang pembayaran (*payment gateway*) di dalam website.
* Fitur pendaftaran, login akun pengunjung, maupun portal anggota.
* Dashboard admin / CMS kompleks atau database dinamis untuk pembaruan stok harian.
* Sistem manajemen artikel blog rutin.

---

## 5. Daftar Fitur (Functional Requirements)

| Kode | Nama Fitur | Prioritas | Spesifikasi Fungsional |
| :--- | :--- | :--- | :--- |
| **F1** | **Pengalih 3 Bahasa (`ID` / `EN` / `中文`)** | Wajib (MVP) | Tombol pemilih bahasa di bagian atas halaman yang mengarahkan pengunjung ke versi bahasa masing-masing (`/id/`, `/en/`, `/zh/`) beserta terjemahan penuh seluruh judul, deskripsi, tombol aksi, teks pesan otomatis WhatsApp, dan metadata SEO. |
| **F2** | **Bagian Profil & CV Digital** | Wajib (MVP) | Menampilkan foto profil profesional, nama lengkap, kalimat perkenalan utama (*headline*), ringkasan latar belakang/keahlian 2–3 kalimat, tombol utama **Lihat Profil di LinkedIn** (tab baru), dan tautan sekunder **Kirim Email**. |
| **F3** | **Etalase Jasa & Portofolio** | Wajib (MVP) | Menampilkan daftar layanan atau studi kasus proyek dalam format kartu minimalis (judul, ringkasan manfaat/hasil) yang dilengkapi tombol **Tanya via WhatsApp** (otomatis mengisi pesan pembuka menyebut nama jasa/proyek) serta opsi kontak **Email**. |
| **F4** | **Etalase Katalog Produk** | Wajib (MVP) | Menampilkan daftar produk dalam tata letak kartu rapi (foto produk terkompresi format WebP, nama produk, deskripsi/varian singkat) dengan tombol aksi fleksibel menuju **Toko Online** dan/atau **Pesan via WhatsApp**. |
| **F5** | **Navigasi Cepat & Footer Kontak** | Wajib (MVP) | Menu navigasi atas (*Profil*, *Jasa & Karya*, *Produk*) untuk melompat mulus (*smooth scroll*) ke bagian terkait di layar HP maupun desktop, serta *footer* berisi ringkasan tautan cepat seluruh kanal kontak (LinkedIn, WhatsApp, Email, Toko Online). |
| **F6** | **SEO & Kartu Pratinjau Tautan** | Wajib (MVP) | Pengaturan *Meta Title* dan *Meta Description* unik per bahasa, penanda `hreflang` agar Google mengenali ketiga versi bahasa tanpa dianggap duplikat, file `sitemap.xml` otomatis, deskripsi gambar (*alt text*), serta kartu pratinjau (*Open Graph*) saat tautan dibagikan di WhatsApp atau LinkedIn. |

---

## 6. Spesifikasi Non-Fungsional & Arsitektur (Non-Functional Requirements)

* **NFR-01 (Estetika Minimalis & Profesional):** Tata letak bersih, tipografi jelas (mendukung karakter Latin dan aksara Mandarin dengan baik), kontras warna nyaman dibaca, serta ruang kosong (*whitespace*) proporsional.
* **NFR-02 (Kecepatan & Performa):** Website dibangun menggunakan **Astro + Tailwind CSS** dalam bentuk halaman statis (*Static Site*) dengan gambar format **WebP** sehingga waktu muat halaman berada di bawah 2 detik pada jaringan seluler.
* **NFR-03 (Keamanan & Keandalan):** Menggunakan sertifikat SSL/HTTPS otomatis dari penyedia *hosting* (Cloudflare Pages / Vercel). Tanpa database dan tanpa formulir login sehingga permukaan risiko peretasan sangat minimal.
* **NFR-04 (Efisiensi Biaya):** Biaya hosting Rp0/bulan (paket gratis CDN global), hanya membutuhkan biaya perpanjangan nama domain tahunan.

---

## 7. Alur Pengguna (User Flow)

### Alur 1: Pemilihan Bahasa oleh Pengunjung
1. Pengunjung membuka alamat utama website melalui browser HP atau laptop.
2. Halaman menampilkan bahasa bawaan (*default*) beserta tombol pilihan **`ID` | `EN` | `中文`** di bilah atas.
3. Jika pengunjung menekan bahasa lain, halaman berpindah ke jalur bahasa tersebut (`/id/`, `/en/`, atau `/zh/`) dengan seluruh teks dan tombol yang telah disesuaikan.

### Alur 2: Perekrut / Mitra Profesional (Jalur Profil & CV)
1. Pengunjung membaca *headline* dan ringkasan keahlian pada bagian atas halaman (**Profil**).
2. Pengunjung menekan tombol utama **"Lihat Profil di LinkedIn"** (atau tautan **"Kirim Email"**).
3. Tab baru terbuka langsung menuju halaman profil LinkedIn Anda (atau membuka aplikasi email dengan subjek terisi otomatis).

### Alur 3: Calon Klien Jasa (Jalur Portofolio & Konsultasi)
1. Pengunjung menggulir halaman atau menekan menu **Jasa & Karya**.
2. Pengunjung membaca rincian layanan atau studi kasus proyek yang relevan.
3. Pengunjung menekan tombol **"Tanya via WhatsApp"** pada kartu jasa yang diminati.
4. Aplikasi WhatsApp terbuka dengan draf pesan pembuka otomatis (contoh: *"Halo, saya tertarik mendiskusikan jasa [Nama Jasa]..."*).

### Alur 4: Calon Pembeli Produk (Jalur Katalog)
1. Pengunjung menggulir halaman atau menekan menu **Produk**.
2. Pengunjung melihat foto produk dan membaca deskripsi singkat atau pilihan variannya.
3. Pengunjung menekan tombol **"Beli di Toko Online"** (diarahkan ke halaman produk di marketplace) atau **"Pesan via WhatsApp"** (diarahkan ke chat WhatsApp dengan nama produk otomatis tercantum).

### Alur 5: Penemuan via Google & Berbagi Tautan (Jalur SEO)
1. Calon pengunjung mencari nama, jasa, atau produk Anda di Google, atau menerima tautan website di WhatsApp/LinkedIn.
2. Google menampilkan judul dan deskripsi sesuai bahasa pencarian, sedangkan WhatsApp/LinkedIn menampilkan kartu pratinjau bergambar.
3. Pengunjung mengeklik tautan dan mendarat langsung pada halaman versi bahasa yang sesuai.

---

## 8. Kriteria Keberhasilan Setiap Fitur (Acceptance Criteria)

* **AC-F1 (Pengalih 3 Bahasa):**
  * Seluruh elemen teks (menu, judul, deskripsi, tombol, hingga teks pesan otomatis WhatsApp) berubah 100% sesuai bahasa yang dipilih tanpa ada teks tertinggal dalam bahasa lain.
  * Setiap bahasa memiliki alamat URL unik yang dapat diakses langsung (`/id/`, `/en/`, `/zh/`).
* **AC-F2 (Profil & CV Digital):**
  * Pengunjung memahami identitas dan fokus utama pemilik website dalam waktu kurang dari 5 detik setelah halaman terbuka.
  * Tombol LinkedIn membuka profil yang benar di tab baru dalam 1 kali klik, dan tautan Email membuka aplikasi kirim pesan tanpa error.
* **AC-F3 (Etalase Jasa & Portofolio):**
  * Setiap kartu jasa menampilkan informasi ringkas yang terbaca rapi di layar HP maupun desktop tanpa teks terpotong.
  * Tombol WhatsApp pada setiap kartu mengirimkan teks pembuka yang spesifik menyebut nama jasa/proyek yang diklik.
* **AC-F4 (Etalase Katalog Produk):**
  * Foto setiap produk tampil tajam, proporsional, dan terbuka cepat di jaringan seluler (waktu muat halaman < 2 detik).
  * Setiap tombol produk mengarah ke tautan marketplace yang aktif atau nomor WhatsApp yang valid dengan format pesan pesanan yang jelas.
* **AC-F5 (Navigasi Cepat & Footer Kontak):**
  * Seluruh menu navigasi di bagian atas dan tautan di bagian bawah berfungsi 100% (bebas *broken link* / error 404) dan mudah ditekan pada layar sentuh ponsel.
* **AC-F6 (SEO & Kartu Pratinjau Tautan):**
  * Halaman lolos pemeriksaan struktur dasar SEO (memiliki *Meta Title* dan *Meta Description* unik per bahasa, penanda `hreflang`, serta file `sitemap.xml`).
  * Saat URL website ditempel di kolom chat WhatsApp atau unggahan LinkedIn, kartu pratinjau (judul, ringkasan, dan gambar sampul) muncul dengan rapi.

---

## 9. Poin Konfirmasi Sebelum Tahap Coding (Open Questions)

1. **Bahasa Bawaan (*Default*):** Bahasa apa yang ditampilkan pertama kali saat pengunjung membuka domain utama (`namakamu.com`)—**Bahasa Indonesia** atau **Bahasa Inggris**? BAHASA INDONESIA default
2. **Konfigurasi Tombol Produk:** Apakah setiap produk selalu memiliki **dua tombol sekaligus** (*Beli di Toko Online* dan *Pesan via WhatsApp*), atau bersifat **fleksibel per produk** (bisa salah satu atau keduanya)? untuk produk langsung tanya di whatsapp saja
3. **Kesiapan Konten Awal:** Apakah pengembangan kode awal dimulai menggunakan **teks contoh (*placeholder*)**, atau langsung menggunakan data asli dari pemilik website? sementara gunakan placeholder dulu. untuk gambar, teks. gunakan dummy data
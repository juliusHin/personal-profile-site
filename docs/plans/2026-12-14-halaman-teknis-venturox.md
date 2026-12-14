# Halaman Teknis Venturox — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Status:** Sudah diterapkan pada 14 Desember 2026 (cabang `feat/halaman-teknis-venturox`), dengan uji hasil build di `scripts/pages.test.mjs` yang dijalankan lewat `npm test`.

**Goal:** Menambahkan halaman teknis Venturox (`/<lang>/venturox/`, 3 bahasa) sesuai `panduan_penambahan_halaman_teknis_venturox.md`, memperbaiki pengalih bahasa agar tetap di halaman yang sama, dan menautkan kartu produk di beranda ke halaman itu (issue #11).

**Architecture:** Tetap situs statis Astro 5 tanpa backend. Data Venturox berada di file terpisah `src/data/venturox.ts` karena volumenya besar dan hanya dipakai satu halaman. `BaseLayout` mendapat dua prop opsional (`pageSlug`, `customSeo`) sehingga kerangka (pengalih bahasa, `hreflang`, SEO) dipakai ulang tanpa kerangka kedua. Warna hanya lewat token tema.

**Tech Stack:** Astro 5, Tailwind CSS 4, TypeScript strict, pengujian bawaan Node.js (`node:assert`) atas hasil build di `dist/`.

**Spec:** `docs/plans/panduan_penambahan_halaman_teknis_venturox.md`, dengan penyesuaian berikut karena kode contoh di panduan ditulis untuk desain lama (terang, warna `slate`):

1. Palet `slate`/`white` diganti token tema (`ink`, `ink-2`, `paper`, `mute`, `neon`, `line`).
2. Alamat situs tetap dibaca dari `Astro.site`; tidak ditulis mati-mati di layout.
3. Kartu produk hanya punya tombol WhatsApp (PRD §9 Q2). Tombol "Lihat Spesifikasi & Ukuran" ditambahkan di atasnya.
4. Kapasitas hisap disimpan sebagai angka; satuan dan format desimal mengikuti bahasa (AC-F1).
5. Teks pesan WhatsApp Venturox dipindah dari halaman ke data (`contactSection.waMessage`).
6. `galleryImages` (3 foto proyek), `throatInch`, dan `material` tidak dibuat karena tidak ditampilkan halaman.
7. Diagram memakai placeholder SVG sampai gambar asli tersedia (PRD §9 Q3).

## Global Constraints

- Tetap statis: tanpa database, backend, keranjang belanja, login.
- Warna komponen hanya lewat token tema. Dilarang warna Tailwind bawaan atau hex langsung.
- JavaScript hanya untuk tema: maksimal 3 skrip `is:inline` (2 di `BaseLayout.astro`, 1 di `404.astro`).
- Rute wajib ada: `/id/venturox/`, `/en/venturox/`, `/zh/venturox/`.
- Plat dasar: V18" `100 x 86 cm`, V24" `106 x 86 cm` (bukan 700/706).
- Tautan eksternal wajib `target="_blank" rel="noopener noreferrer"`.
- Tanpa dependensi baru. Skrip tema di `BaseLayout.astro` tidak disentuh.
- Tombol dan tautan sentuh minimal `min-h-11` dengan `focus-visible:outline-2 focus-visible:outline-neon`.

## Review Focus

1. Di `/en/venturox/` klik `ID` harus menuju `/id/venturox/`, bukan beranda (uji Task 2).
2. `x-default` dari `/zh/venturox/` harus menunjuk `/id/venturox/` (uji Task 2).
3. Pembaca layar di tabel: kepala kolom dan kolom model diberi `scope` (uji Task 2).
4. Di HP 375px tabel 6 kolom bergeser di dalam wadahnya tanpa melebarkan halaman (uji manual Task 4).
5. Mode terang: halaman Venturox tetap terbaca (uji manual Task 4).

---

### Task 1: Menu atas membawa bahasa + anchor

**Files:**
- Create: `scripts/pages.test.mjs`
- Modify: `src/layouts/BaseLayout.astro`, `package.json`

**Interfaces:**
- Produces: tautan logo dan 4 menu di `BaseLayout.astro` berbentuk `/<lang>/#<anchor>` untuk anchor `profil`, `jasa`, `investasi`, `produk`. Di beranda perilakunya tetap gulir mulus tanpa muat ulang.

- [ ] **Step 1: Tulis uji yang gagal** — buat `scripts/pages.test.mjs`:

```js
// Uji hasil build halaman tanpa browser: HTML di dist/ dibaca, lalu isinya dihitung dan dibandingkan.
// Wajib `npm run build` dulu; perintah `npm test` sudah melakukannya.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = (path) => {
  try {
    return readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');
  } catch {
    return assert.fail(`dist/${path} belum ada — jalankan npm run build dulu`);
  }
};
const count = (html, needle) => html.split(needle).length - 1;
const check = (name, fn) => {
  fn();
  console.log(`OK: ${name}`);
};
const title = (html) => html.match(/<title>(.*?)<\/title>/)[1];

// Menu & pengalih bahasa di beranda.
for (const lang of ['id', 'en', 'zh']) {
  const home = page(`${lang}/index.html`);
  check(`menu beranda /${lang}/ membawa bahasa + anchor`, () => {
    for (const anchor of ['profil', 'jasa', 'investasi', 'produk']) {
      assert.ok(home.includes(`href="/${lang}/#${anchor}"`), `href="/${lang}/#${anchor}" hilang`);
    }
    assert.equal(count(home, `href="/${lang}/#profil"`), 2, 'logo + menu Profil');
  });
  check(`pengalih bahasa beranda /${lang}/ tetap ke beranda`, () => {
    for (const l of ['id', 'en', 'zh']) {
      assert.ok(home.includes(`href="/${l}/"`), `tombol ${l}`);
      assert.match(home, new RegExp(`hreflang="${l}" href="[^"]*/${l}/"`));
    }
    assert.match(home, /hreflang="x-default" href="[^"]*\/id\/"/);
  });
}
```

- [ ] **Step 2: Jalankan dan pastikan gagal**

Run: `node scripts/pages.test.mjs`
Expected: gagal di `menu beranda /id/` dengan pesan `href="/id/#profil" hilang` (tautan masih `#profil`).

- [ ] **Step 3: Implementasi** — di `src/layouts/BaseLayout.astro` ganti 5 tautan: `href="#profil"` (logo dan menu), `href="#jasa"`, `href="#investasi"`, `href="#produk"` menjadi `href={`/${lang}/#<anchor>`}`.

- [ ] **Step 4: Pastikan lulus**

Run: `node scripts/pages.test.mjs`
Expected: 6 baris `OK:`.

- [ ] **Step 5: Sambungkan ke `npm test`** — di `package.json` ganti `"test": "node scripts/theme.test.mjs"` menjadi `"test": "node scripts/theme.test.mjs && npm run build && node scripts/pages.test.mjs"`.

Run: `npm test`
Expected: `OK: logika tema terang/gelap lulus ...`, lalu 6 baris `OK:`.

- [ ] **Step 6: Commit**

```bash
git add scripts/pages.test.mjs package.json src/layouts/BaseLayout.astro
git commit -m "fix: menu atas membawa bahasa + anchor agar berfungsi dari halaman produk + uji hasil build"
```

---

### Task 2: Data dan halaman Venturox

**Files:**
- Create: `src/data/venturox.ts`, `src/pages/[lang]/venturox.astro`, `public/venturox/cara-kerja-gudang.svg`
- Modify: `src/layouts/BaseLayout.astro`, `src/data/content.ts`, `scripts/pages.test.mjs`

**Interfaces:**
- Consumes: menu `/<lang>/#<anchor>` dari Task 1.
- Produces (BaseLayout): `pageSlug?: string` dan `customSeo?: { title: string; description: string }`. `customSeo` menimpa judul, deskripsi, `og:title`, `og:description`; `ogImage` tetap dari konten beranda.
- Produces (data): `VENTUROX_CONFIG`, `VENTUROX_SPECS: VenturoxSpec[]`, `VENTUROX_CUSTOMERS: string[]`, `VENTUROX_CONTENT: Record<Lang, VenturoxContent>`.
- Produces (`content.ts`): `waLink(message: string, number = GLOBAL_CONFIG.whatsappNumber): string`.

- [ ] **Step 1: Tulis uji yang gagal** — tambahkan di akhir `scripts/pages.test.mjs`:

```js
// Halaman Venturox: pengalih bahasa, SEO, dan tabel spesifikasi.
for (const lang of ['id', 'en', 'zh']) {
  const venturox = page(`${lang}/venturox/index.html`);
  check(`halaman Venturox /${lang}/venturox/`, () => {
    for (const l of ['id', 'en', 'zh']) {
      assert.ok(venturox.includes(`href="/${l}/venturox/"`), `tombol ${l} harus tetap di halaman Venturox`);
      assert.match(venturox, new RegExp(`hreflang="${l}" href="[^"]*/${l}/venturox/"`));
    }
    assert.match(venturox, /hreflang="x-default" href="[^"]*\/id\/venturox\/"/);
    assert.notEqual(title(venturox), title(page(`${lang}/index.html`)), 'judul harus khusus halaman');
    assert.match(venturox, /<meta name="description" content="[^"]*Venturox/);
    assert.equal(count(venturox, 'scope="col"'), 6, 'kepala kolom tabel');
    assert.equal(count(venturox, 'scope="row"'), 5, 'satu baris per model');
  });
}

check('plat dasar V18"/V24" & kapasitas hisap per bahasa', () => {
  for (const lang of ['id', 'en', 'zh']) {
    const venturox = page(`${lang}/venturox/index.html`);
    assert.equal(count(venturox, '100 x 86 cm'), 2, `${lang}: V18" dan V20"`);
    assert.equal(count(venturox, '106 x 86 cm'), 1, `${lang}: V24"`);
    assert.equal(count(venturox, '700 x 86'), 0, `${lang}: salah ketik PDF`);
    assert.equal(count(venturox, '706 x 86'), 0, `${lang}: salah ketik PDF`);
  }
  assert.ok(page('id/venturox/index.html').includes('42,4 m³/menit'));
  assert.ok(page('id/venturox/index.html').includes('169,56 m³/menit'));
  assert.ok(page('en/venturox/index.html').includes('42.4 m³/min'));
  assert.ok(page('zh/venturox/index.html').includes('42.4 m³/分钟'));
  assert.equal(count(page('en/venturox/index.html'), 'menit'), 0, 'teks Indonesia di halaman EN');
  assert.equal(count(page('zh/venturox/index.html'), 'menit'), 0, 'teks Indonesia di halaman 中文');
});

check('tautan eksternal terbuka di tab baru yang aman', () => {
  for (const path of ['id', 'en', 'zh'].flatMap((l) => [`${l}/index.html`, `${l}/venturox/index.html`])) {
    const external = [...page(path).matchAll(/<a\b[^>]*>/g)].map((m) => m[0]).filter((a) => /href="https?:/.test(a));
    assert.ok(external.length > 0, path);
    for (const a of external) {
      assert.ok(a.includes('target="_blank"') && a.includes('rel="noopener noreferrer"'), `${path}: ${a}`);
    }
  }
});

check('sitemap memuat 3 halaman Venturox', () => {
  assert.equal(count(page('sitemap-0.xml'), '/venturox/'), 3);
});
```

- [ ] **Step 2: Jalankan dan pastikan gagal**

Run: `npm test`
Expected: 6 `OK:` lalu gagal dengan `dist/id/venturox/index.html belum ada`.

- [ ] **Step 3: `BaseLayout.astro`** — tambahkan prop dan turunannya (template lain tidak berubah):

```ts
interface Props {
  lang: Lang;
  pageSlug?: string; // nama sub-halaman tanpa garis miring, mis. 'venturox'; kosong di beranda
  customSeo?: { title: string; description: string };
}

const { lang, pageSlug = '', customSeo } = Astro.props;
const base = CONTENT[lang];
const slug = pageSlug ? `${pageSlug}/` : '';
const t = { ...base, seo: { ...base.seo, ...customSeo } };
const langPath = (l: Lang) => `/${l}/${slug}`;
```

Ganti `href={absUrl('/id/')}` (x-default) menjadi `href={absUrl(langPath('id'))}`.

- [ ] **Step 4: `src/data/venturox.ts`** — salin isi blok kode TypeScript dari panduan (baris 75–470), lalu sesuaikan:

1. `VenturoxSpec`: hapus `throatInch` dan `material`; `suctionCapacity: number` (m³ per menit).
2. `VenturoxContent.specsSection`: tambah `capacityUnit: string`. `VenturoxContent.contactSection`: tambah `waMessage: string`.
3. `VENTUROX_CONFIG`: hapus `galleryImages`; `diagramImage: '/venturox/cara-kerja-gudang.svg'` dengan komentar `shortcut:`.
4. `VENTUROX_SPECS`: hapus baris `throatInch` dan `material`; `suctionCapacity` menjadi `42.4`, `110.6`, `145.6`, `169.56`, `180.2`.
5. `capacityUnit`: `'m³/menit'`, `'m³/min'`, `'m³/分钟'`.
6. `waMessage`: `'Halo tim Venturox, saya ingin berkonsultasi mengenai ukuran dan harga Turbine Ventilator Atap.'`, `'Hi Venturox team, I would like to inquire about Roof Turbine Ventilator sizing and pricing.'`, `'您好 Venturox 团队，我想咨询屋顶涡轮通风器的尺寸选型与报价。'`

- [ ] **Step 5: `content.ts`** — `export const waLink = (message: string, number = GLOBAL_CONFIG.whatsappNumber) =>` (badan fungsi memakai `number`).

- [ ] **Step 6: `src/pages/[lang]/venturox.astro`** — `getStaticPaths` dan `const { lang } = Astro.params as { lang: Lang }` sama seperti `[lang]/index.astro`; `const waUrl = waLink(v.contactSection.waMessage, VENTUROX_CONFIG.whatsappNumber)`; `<BaseLayout lang={lang} pageSlug="venturox" customSeo={v.seo}>`.

Susunan (latar selang-seling seperti beranda, wadah `mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28`, nomor bagian mono teal, judul `text-3xl font-bold tracking-tight text-paper md:text-5xl`):

1. Hero `bg-ink`: tautan kembali ke `/<lang>/#produk`, eyebrow = `badge`, `h1` = `headline`, `subheadline`, `originStory`, CTA WhatsApp (kelas tombol LinkedIn beranda) + CTA `#spesifikasi` (kelas tombol Email beranda), lalu 3 keunggulan (`ul` > `li` kartu `rounded-2xl border border-line bg-ink-2 p-6`, judul `h2`).
2. `02` Cara kerja `bg-ink-2`: `h2`, deskripsi, `figure` > `img` (`width="800" height="600" loading="lazy"`) + `figcaption`.
3. `03` Spesifikasi `bg-ink`, `id="spesifikasi"`: `h2`, subjudul, wadah `overflow-x-auto rounded-2xl border border-line` > `table` dengan 6 `th scope="col"` dan `th scope="row"` untuk model. Sel kapasitas: `{spec.suctionCapacity.toLocaleString(lang)} {v.specsSection.capacityUnit}`. Lalu `componentsNote`.
4. `04` Instalasi `bg-ink-2`: `h2`, subjudul, `ol` > 3 `li` kartu (tag, `h3`, detail).
5. `05` Pelanggan + kontak `bg-ink`: `h2` pelanggan, `ul` chip nama; kartu kontak `rounded-2xl border border-neon/60 bg-ink-2 p-8` dengan `h2`, `dl` (kantor, workshop, Email, Instagram), CTA WhatsApp tombol penuh.

- [ ] **Step 7: Placeholder** — `public/venturox/cara-kerja-gudang.svg` bergaya `public/products/produk-a.svg` (latar `#111214`, teks mono `#2DE1C2`), `viewBox="0 0 800 600"`.

- [ ] **Step 8: Pastikan lulus**

Run: `npm test && npm run check`
Expected: tema lulus, `8 page(s) built`, semua `OK:` (termasuk `sitemap memuat 3 halaman Venturox`), check `0 errors`.

- [ ] **Step 9: Commit**

```bash
git add src public/venturox scripts/pages.test.mjs
git commit -m "feat: halaman teknis Venturox 3 bahasa — spesifikasi V18\"–V36\" dengan koreksi plat dasar"
```

---

### Task 3: Tombol "Lihat Spesifikasi & Ukuran" di kartu produk

**Files:**
- Modify: `src/data/content.ts`, `src/components/PortfolioPage.astro`, `scripts/pages.test.mjs`

**Interfaces:**
- Consumes: rute `/<lang>/venturox/` dari Task 2.
- Produces: `ProductItem.detail?: { url: string; label: string }`. Satu paket supaya TypeScript menolak tautan tanpa label terjemahan.

- [ ] **Step 1: Tulis uji yang gagal** — tambahkan di akhir `scripts/pages.test.mjs`:

```js
check('kartu Turbin Ventilator tertaut ke halaman Venturox', () => {
  for (const lang of ['id', 'en', 'zh']) {
    assert.equal(count(page(`${lang}/index.html`), `href="/${lang}/venturox/"`), 1, lang);
  }
});
```

- [ ] **Step 2: Jalankan dan pastikan gagal**

Run: `npm test`
Expected: semua `OK:` sebelumnya, lalu gagal `kartu Turbin Ventilator tertaut ke halaman Venturox` dengan `0 !== 1`.

- [ ] **Step 3: Implementasi**

`content.ts`: tambah `detail?: { url: string; label: string }` pada `ProductItem` dan isi produk pertama: id `{ url: '/id/venturox/', label: 'Lihat Spesifikasi & Ukuran' }`, en `{ url: '/en/venturox/', label: 'View Specs & Sizes' }`, zh `{ url: '/zh/venturox/', label: '查看技术规格与尺寸' }`.

`PortfolioPage.astro`: tepat sebelum tautan WhatsApp kartu produk, tautan `{item.detail.label}` ke `item.detail.url` (hanya bila `item.detail` ada) dengan kelas `mt-4 inline-flex min-h-11 items-center self-start rounded-xl bg-neon px-5 font-semibold text-ink transition-colors hover:bg-neon-hover focus-visible:outline-2 focus-visible:outline-neon`.

- [ ] **Step 4: Pastikan lulus**

Run: `npm test && npm run check`
Expected: semua `OK:`, `0 errors`.

- [ ] **Step 5: Commit**

```bash
git add src scripts/pages.test.mjs
git commit -m "feat: tombol Lihat Spesifikasi & Ukuran di kartu Turbin Ventilator Atap"
```

---

### Task 4: Verifikasi akhir dan dokumen

**Files:**
- Modify (commit saja): `docs/plans/panduan_penambahan_halaman_teknis_venturox.md`, `docs/plans/rencana_pengujian_kualitas_test_plan.md`, `docs/plans/2026-12-14-halaman-teknis-venturox.md`

- [ ] **Step 1: Semua pemeriksaan otomatis**

Run: `npm run check && npm test`
Expected: `0 errors`, tema lulus, `8 page(s) built`, semua `OK:`.

- [ ] **Step 2: Tidak ada warna hardcode** (hasil harus kosong)

Run: `grep -rnE '\[(#|rgb)|(^|[^-[:alnum:]])(bg|text|border|outline|from|to|ring)-(slate|white|gray|zinc|neutral|black|red|blue|emerald)' src`

- [ ] **Step 3: Uji manual di browser** (`npm run preview`) sesuai `rencana_pengujian_kualitas_test_plan.md`: TC-03, TC-04, TC-10, TC-12, TC-13, NFR-03, NFR-04, plus mode terang/gelap dan HP tanpa gulir ke samping. Catat yang belum diuji.

- [ ] **Step 4: Commit dokumen**

```bash
git add docs/plans
git commit -m "docs: rencana halaman Venturox, panduan teknis & test plan (Closes #11)"
```

## Shortcut Tercatat

* Diagram dan foto produk masih placeholder — ganti dengan gambar asli (WebP) di issue #7, lalu sesuaikan `diagramImage`.
* Deskripsi SEO halaman Venturox versi `id` ±200 karakter; Google memotong sekitar 155–160 karakter. Pemilik boleh meringkas.
* `ARCHITECTURE.md` belum memuat `src/data/venturox.ts`, rute `/venturox/`, dan prop `pageSlug`/`customSeo`.
* `waLink` membuang karakter bukan-angka dari nomor WhatsApp (boleh ditulis `+62 8778 223 8049`). Footer masih memakai `GLOBAL_CONFIG.whatsappNumber` apa adanya, jadi nomor di sana wajib tanpa `+` atau spasi.
* Tautan footer (LinkedIn, WhatsApp, Toko Online) tingginya 24px. Kode lama, tidak disentuh; tombol dan tautan baru memakai 44px.
* Petunjuk geser tabel memakai satu titik henti (768px). Pada lebar sekitar 701–767px tabel sebenarnya sudah muat, tetapi petunjuknya masih tampil.

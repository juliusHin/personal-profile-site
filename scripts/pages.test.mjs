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

check('kartu Turbin Ventilator tertaut ke halaman Venturox', () => {
  for (const lang of ['id', 'en', 'zh']) {
    assert.equal(count(page(`${lang}/index.html`), `href="/${lang}/venturox/"`), 1, lang);
  }
});

check('tautan WhatsApp memakai nomor angka saja (format wa.me)', () => {
  for (const path of ['id', 'en', 'zh'].flatMap((l) => [`${l}/index.html`, `${l}/venturox/index.html`])) {
    const links = page(path).match(/https:\/\/wa\.me\/[^"]*/g) ?? [];
    assert.ok(links.length > 0, path);
    for (const href of links) {
      assert.match(href, /^https:\/\/wa\.me\/\d+(\?|$)/, `${path}: ${href}`);
    }
  }
});

check('tabel spesifikasi bisa dijangkau keyboard & punya petunjuk geser di HP', () => {
  const hints = { id: 'Geser tabel ke samping', en: 'Swipe the table sideways', zh: '左右滑动表格' };
  for (const lang of ['id', 'en', 'zh']) {
    const venturox = page(`${lang}/venturox/index.html`);
    assert.match(venturox, /role="region" aria-label="[^"]*" tabindex="0"/, `${lang}: wadah tabel bisa difokus`);
    assert.ok(venturox.includes(hints[lang]), `${lang}: petunjuk geser tabel`);
  }
});

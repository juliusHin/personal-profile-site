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

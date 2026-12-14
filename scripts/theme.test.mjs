// Uji logika skrip tema (satu-satunya JavaScript di situs) tanpa browser: DOM diganti stub sederhana.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const inlineScripts = (file) =>
  [...readFileSync(new URL(file, import.meta.url), 'utf8').matchAll(/<script is:inline>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1]);

const env = (systemLight, saved, blocked = false) => {
  const store = saved ? { theme: saved } : {};
  const root = { dataset: {} };
  const btn = { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } };
  const ctx = {
    document: { documentElement: root, getElementById: (id) => (id === 'theme-toggle' ? btn : null) },
    localStorage: {
      getItem: () => { if (blocked) throw new Error('blocked'); return store.theme ?? null; },
      setItem: (k, v) => { if (blocked) throw new Error('blocked'); store[k] = v; },
    },
    matchMedia: () => ({ matches: systemLight }),
  };
  return { run: (code) => vm.runInNewContext(code, ctx), root, btn, store };
};

const [init, toggle] = inlineScripts('../src/layouts/BaseLayout.astro');
const [init404] = inlineScripts('../src/pages/404.astro');

assert.equal(init404, init, 'skrip init 404 harus identik dengan BaseLayout');

// Tanpa pilihan tersimpan: ikuti pengaturan perangkat (juga di halaman 404, tanpa tombol).
for (const light of [true, false]) {
  for (const code of [init, init404]) {
    const e = env(light); e.run(code);
    assert.equal(e.root.dataset.theme, light ? 'light' : 'dark');
  }
}
// Pilihan tersimpan menang; nilai asing diabaikan.
for (const [saved, want] of [['dark', 'dark'], ['light', 'light'], ['blue', 'light']]) {
  const e = env(true, saved); e.run(init);
  assert.equal(e.root.dataset.theme, want);
}
// Penyimpanan diblokir (mode privat): tetap ikuti perangkat, tanpa error.
{
  const e = env(true, null, true); e.run(init);
  assert.equal(e.root.dataset.theme, 'light');
}
// Saklar: ganti tema, ingat pilihan, sinkronkan aria-pressed.
{
  const e = env(false); e.run(init); e.run(toggle);
  assert.equal(e.btn.attrs['aria-pressed'], 'true');
  e.btn.onclick();
  assert.deepEqual([e.root.dataset.theme, e.store.theme, e.btn.attrs['aria-pressed']], ['light', 'light', 'false']);
  e.btn.onclick();
  assert.deepEqual([e.root.dataset.theme, e.store.theme, e.btn.attrs['aria-pressed']], ['dark', 'dark', 'true']);
}
// Penyimpanan diblokir: saklar tetap bekerja.
{
  const e = env(false, null, true); e.run(init); e.run(toggle); e.btn.onclick();
  assert.deepEqual([e.root.dataset.theme, e.btn.attrs['aria-pressed']], ['light', 'false']);
}

console.log('OK: logika tema terang/gelap lulus (ikut perangkat, ingat pilihan, saklar, mode privat)');

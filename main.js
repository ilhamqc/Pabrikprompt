import { daftarRute, gambar } from './router.js';
import { renderIsian } from './screens/isian.js';
import { renderHasil } from './screens/hasil.js';
import { renderRiwayat } from './screens/riwayat.js';
import { renderPreset } from './screens/preset.js';

daftarRute({
  '#/': renderIsian,
  '#/hasil': renderHasil,
  '#/riwayat': renderRiwayat,
  '#/preset': renderPreset
});

window.addEventListener('hashchange', gambar);
gambar();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

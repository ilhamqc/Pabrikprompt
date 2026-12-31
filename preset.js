import { CEPAT } from '../data/opsi.js';
import { state, setForm, setHasil } from '../state.js';
import { buatHasil } from '../engine.js';
import { el, esc, header, toast } from '../ui.js';
import { go } from '../router.js';

export function renderPreset() {
  const wrap = el('<div class="page"></div>');
  wrap.appendChild(header({ judul: 'Preset Siap Pakai', back: '#/' }));

  wrap.appendChild(el(
    '<section class="card">' +
      '<h2 class="card-judul">Isi form sekali klik</h2>' +
      '<p class="bantuan">Preset mengisi semua kolom sekaligus. Masih bisa kamu ubah setelahnya.</p>' +
    '</section>'
  ));

  const grid = el('<div class="preset-grid"></div>');
  CEPAT.forEach((p) => {
    const b = el(
      '<button type="button" class="preset-card" data-preset="' + esc(p.id) + '">' +
        '<span class="preset-nama">' + esc(p.label) + '</span>' +
        '<span class="preset-subjek">' + esc(p.subjek) + '</span>' +
        '<span class="preset-rasio">' + esc(p.rasio) + ' - ' + esc(p.level) + '</span>' +
      '</button>'
    );
    grid.appendChild(b);
  });
  wrap.appendChild(grid);

  wrap.appendChild(el(
    '<section class="card">' +
      '<h3 class="sub-judul">Kenapa preset ini?</h3>' +
      '<p class="bantuan">Semua preset fokus produk tanpa orang: kain, jahitan, manekin, dan latar studio. Aman dipakai untuk konten jualan dan tidak menampilkan manusia sama sekali.</p>' +
    '</section>'
  ));

  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]');
    if (!b) return;
    const p = CEPAT.find((x) => x.id === b.dataset.preset);
    if (!p) return;
    setForm({
      subjek: p.subjek, detail: p.detail, aksi: p.aksi, lokasi: p.lokasi,
      cahaya: p.cahaya, gaya: p.gaya, komposisi: p.komposisi, palet: p.palet,
      rasio: p.rasio, level: p.level
    });
    if (p.sudut) setForm({ sudut: p.sudut });
    setHasil(buatHasil(state.form, state.form.model));
    toast('Preset "' + p.label + '" dimuat');
    go('#/hasil');
  });

  return wrap;
}

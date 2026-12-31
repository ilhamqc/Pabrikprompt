import { state, setForm, setHasil, simpanRiwayat } from '../state.js';
import { buatHasil } from '../engine.js';
import { URUTAN_MODEL, MODEL } from '../data/model.js';
import { el, esc, header, toast, salin, unduh } from '../ui.js';
import { ICONS } from '../icons.js';
import { go } from '../router.js';

export function renderHasil() {
  if (!state.hasil) {
    go('#/');
    return null;
  }
  const wrap = el('<div class="page"></div>');
  const model = state.hasil.model;

  wrap.appendChild(header({
    judul: 'Hasil Prompt',
    back: '#/',
    kanan: '<button class="icon-btn" id="keRiwayat" aria-label="Riwayat">' + ICONS.riwayat + '</button>'
  }));

  const chipsModel = el(
    '<div class="model-switch">' +
      URUTAN_MODEL.map((id) =>
        '<button type="button" class="chip-model' + (id === model ? ' pilih' : '') + '" data-model="' + id + '">' +
        esc(MODEL[id].nama) + '</button>'
      ).join('') +
    '</div>'
  );
  wrap.appendChild(chipsModel);

  const u = state.hasil.utama;

  wrap.appendChild(el(
    '<section class="card">' +
      '<div class="card-kepala"><span class="nomor">1</span><h2 class="card-judul">Prompt untuk ' + esc(u.modelNama) + '</h2></div>' +
      '<pre class="prompt-box" id="promptUtama">' + esc(u.prompt) + '</pre>' +
      '<div class="aksi-baris">' +
        '<button class="btn btn-utama btn-kecil" id="salinPrompt">' + ICONS.salin + ' Salin</button>' +
        '<button class="btn btn-hantu btn-kecil" id="salinRingkas">Salin versi ringkas</button>' +
      '</div>' +
      (u.negative
        ? '<h3 class="sub-judul">Negative prompt</h3><pre class="prompt-box kecil" id="promptNegatif">' + esc(u.negative) + '</pre>' +
          '<button class="btn btn-hantu btn-kecil" id="salinNegatif">' + ICONS.salin + ' Salin negative</button>'
        : '<div class="info-box">' + ICONS.info + '<span>Model ini tidak butuh negative prompt. Justru menambahkannya bisa membuat gambar worse.</span></div>') +
      (u.param
        ? '<h3 class="sub-judul">Parameter</h3><pre class="prompt-box kecil">' + esc(u.param) + '</pre>'
        : '') +
      '<div class="info-box">' + ICONS.info + '<span>' + esc(u.catatan) + '</span></div>' +
    '</section>'
  ));

  wrap.appendChild(el(
    '<section class="card">' +
      '<div class="card-kepala"><span class="nomor">2</span><h2 class="card-judul">Arti prompt (Indonesia)</h2></div>' +
      '<ul class="arti-list">' +
        state.hasil.arti.map((a) => '<li><span>' + esc(a.label) + '</span><b>' + esc(a.nilai) + '</b></li>').join('') +
      '</ul>' +
    '</section>'
  ));

  if (state.hasil.variasi.length > 1) {
    wrap.appendChild(el(
      '<section class="card">' +
        '<div class="card-kepala"><span class="nomor">3</span><h2 class="card-judul">' + state.hasil.variasi.length + ' variasi prompt</h2></div>' +
        state.hasil.variasi.map((v, i) =>
          '<details class="variasi"' + (i === 0 ? ' open' : '') + '>' +
            '<summary>' + esc(v.label) + '</summary>' +
            '<pre class="prompt-box kecil">' + esc(v.prompt) + '</pre>' +
            '<button class="btn btn-hantu btn-kecil" data-salin-variasi="' + i + '">' + ICONS.salin + ' Salin</button>' +
          '</details>'
        ).join('') +
      '</section>'
    ));
  }

  wrap.appendChild(el(
    '<section class="card">' +
      '<div class="card-kepala"><span class="nomor">' + (state.hasil.variasi.length > 1 ? 4 : 3) + '</span><h2 class="card-judul">Simpan &amp; ekspor</h2></div>' +
      '<button class="btn btn-utama btn-lebar" id="simpanRiwayat">' + ICONS.bintang + ' Simpan ke riwayat</button>' +
      '<div class="aksi-baris mt">' +
        '<button class="btn btn-hantu btn-kecil" id="eksporTxt">' + ICONS.unduh + ' .txt</button>' +
        '<button class="btn btn-hantu btn-kecil" id="eksporMd">' + ICONS.unduh + ' .md</button>' +
        '<button class="btn btn-hantu btn-kecil" id="eksporJson">' + ICONS.unduh + ' .json</button>' +
      '</div>' +
    '</section>'
  ));

  wrap.appendChild(el(
    '<div class="tautan-baris">' +
      '<button class="link-btn" id="ubah">Ubah ide / pengaturan</button>' +
      '<button class="link-btn" id="baru">Mulai ide baru</button>' +
    '</div>'
  ));

  // ---- interaksi ----
  wrap.querySelectorAll('.chip-model').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.dataset.model;
      setForm({ model: id });
      setHasil(buatHasil(state.form, id));
      go('#/hasil');
    });
  });

  wrap.querySelector('#salinPrompt').addEventListener('click', () => salin(u.prompt));
  wrap.querySelector('#salinRingkas').addEventListener('click', () => salin(u.ringkas));
  const negBtn = wrap.querySelector('#salinNegatif');
  if (negBtn) negBtn.addEventListener('click', () => salin(u.negative));

  wrap.querySelectorAll('[data-salin-variasi]').forEach((b) => {
    b.addEventListener('click', () => salin(state.hasil.variasi[Number(b.dataset.salinVariasi)].prompt));
  });

  wrap.querySelector('#simpanRiwayat').addEventListener('click', () => {
    simpanRiwayat({
      model: u.model,
      modelNama: u.modelNama,
      subjek: state.form.subjek,
      prompt: u.prompt,
      negative: u.negative,
      param: u.param,
      arti: state.hasil.arti,
      form: { ...state.form }
    });
    toast('Tersimpan di riwayat');
  });

  const namaFile = 'prompt-' + (state.form.subjek || 'ideas').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
  wrap.querySelector('#eksporTxt').addEventListener('click', () => {
    unduh(namaFile + '.txt', u.prompt + (u.negative ? '\n\nNEGATIVE:\n' + u.negative : '') + (u.param ? '\n\nPARAMETER:\n' + u.param : ''));
  });
  wrap.querySelector('#eksporMd').addEventListener('click', () => {
    const md = '# Prompt - ' + u.modelNama + '\n\n> ' + state.form.subjek + '\n\n## Prompt\n\n' + u.prompt +
      (u.negative ? '\n\n## Negative\n\n' + u.negative : '') + (u.param ? '\n\n## Parameter\n\n' + u.param : '') +
      '\n\n## Pengaturan\n\n' + state.hasil.arti.map((a) => '- **' + a.label + '**: ' + a.nilai).join('\n');
    unduh(namaFile + '.md', md, 'text/markdown');
  });
  wrap.querySelector('#eksporJson').addEventListener('click', () => {
    unduh(namaFile + '.json', JSON.stringify({ model: u.model, prompt: u.prompt, negative: u.negative, parameter: u.param, pengaturan: state.hasil.arti }, null, 2), 'application/json');
  });

  wrap.querySelector('#keRiwayat').addEventListener('click', () => go('#/riwayat'));
  wrap.querySelector('#ubah').addEventListener('click', () => go('#/'));
  wrap.querySelector('#baru').addEventListener('click', () => {
    setForm({ subjek: '', detail: '', aksi: '', lokasi: '', extra: '' });
    go('#/');
  });

  return wrap;
}

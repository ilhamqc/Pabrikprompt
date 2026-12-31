import { state, setForm, setHasil } from '../state.js';
import { buatHasil } from '../engine.js';
import {
  WAKTU, CUACA, CAHAYA, GAYA, LENS, SUDUT, DOF, KOMPOSISI, PALET, RASIO, LEVEL, CONTOH_SUBJEK
} from '../data/opsi.js';
import { URUTAN_MODEL, MODEL } from '../data/model.js';
import { el, esc, header, toast, grupChip } from '../ui.js';
import { ICONS } from '../icons.js';
import { go } from '../router.js';

const MODEL_CHIP = URUTAN_MODEL.map((id) => ({ id, label: MODEL[id].nama }));

export function renderIsian() {
  const f = state.form;
  const wrap = el('<div class="page"></div>');

  wrap.appendChild(header({
    judul: 'Pabrik Prompt',
    kanan: '<button class="icon-btn" id="keRiwayat" aria-label="Riwayat prompt">' + ICONS.riwayat + '</button>'
  }));

  wrap.appendChild(el(
    '<section class="card">' +
      '<div class="card-kepala">' +
        '<span class="nomor">1</span><h2 class="card-judul">Isi ide gambarnya</h2>' +
      '</div>' +
      '<p class="bantuan">Tulis dalam bahasa Inggris supaya hasil paling konsisten. Contoh: <b>a woman wearing a soft sage-green gamis</b></p>' +
      '<label class="label" for="subjek">Subjek utama</label>' +
      '<textarea id="subjek" class="input area" rows="2" placeholder="a woman wearing a soft sage-green gamis">' + esc(f.subjek) + '</textarea>' +
      '<div class="chip-contoh">' +
        CONTOH_SUBJEK.map((c) => '<button type="button" class="chip-kecil" data-contoh="' + esc(c) + '">' + esc(c.length > 34 ? c.slice(0, 32) + '...' : c) + '</button>').join('') +
      '</div>' +
      '<label class="label" for="aksi">Aksi (kata kerja)</label>' +
      '<input id="aksi" class="input" placeholder="sits reading a book" value="' + esc(f.aksi) + '">' +
      '<label class="label" for="lokasi">Lokasi / latar</label>' +
      '<input id="lokasi" class="input" placeholder="an old library" value="' + esc(f.lokasi) + '">' +
      '<label class="label" for="detail">Detail subjek</label>' +
      '<input id="detail" class="input" placeholder="long dark hair, sage-green cotton fabric" value="' + esc(f.detail) + '">' +
      '<label class="label" for="extra">Tambahan bebas (opsional)</label>' +
      '<input id="extra" class="input" placeholder="clean minimal composition, warm tones" value="' + esc(f.extra) + '">' +
      '<button class="btn btn-ai btn-lebar" id="perluasAI">' + ICONS.tongkat + ' Perluas ide ini dengan AI</button>' +
    '</section>'
  ));

  wrap.appendChild(el(
    '<details class="card detail-card" open>' +
      '<summary><span class="nomor">2</span>Gaya &amp; cahaya</summary>' +
      '<div class="detail-isi">' +
        grupChip({ grup: 'gaya', label: 'Gaya visual (pilih maks 2)', opsi: GAYA, multi: true, nilai: f.gaya }) +
        grupChip({ grup: 'cahaya', label: 'Pencahayaan', opsi: CAHAYA, nilai: f.cahaya }) +
        grupChip({ grup: 'waktu', label: 'Waktu', opsi: WAKTU, nilai: f.waktu }) +
        grupChip({ grup: 'cuaca', label: 'Cuaca', opsi: CUACA, nilai: f.cuaca }) +
        grupChip({ grup: 'palet', label: 'Palet warna', opsi: PALET, nilai: f.palet }) +
      '</div>' +
    '</details>'
  ));

  wrap.appendChild(el(
    '<details class="card detail-card">' +
      '<summary><span class="nomor">3</span>Kamera &amp; komposisi</summary>' +
      '<div class="detail-isi">' +
        grupChip({ grup: 'lens', label: 'Lensa', opsi: LENS, nilai: f.lens }) +
        grupChip({ grup: 'sudut', label: 'Sudut kamera', opsi: SUDUT, nilai: f.sudut }) +
        grupChip({ grup: 'dof', label: 'Kedalaman fokus', opsi: DOF, nilai: f.dof }) +
        grupChip({ grup: 'komposisi', label: 'Komposisi', opsi: KOMPOSISI, nilai: f.komposisi }) +
      '</div>' +
    '</details>'
  ));

  wrap.appendChild(el(
    '<details class="card detail-card">' +
      '<summary><span class="nomor">4</span>Model &amp; format</summary>' +
      '<div class="detail-isi">' +
        grupChip({ grup: 'model', label: 'Target generator', opsi: MODEL_CHIP, nilai: f.model }) +
        grupChip({ grup: 'rasio', label: 'Rasio gambar', opsi: RASIO, nilai: f.rasio }) +
        grupChip({ grup: 'level', label: 'Level detail', opsi: LEVEL, nilai: f.level }) +
        '<div class="grup" data-grup="variasi">' +
          '<div class="grup-label">Jumlah variasi prompt</div>' +
          '<div class="chips">' +
            [1, 2, 3, 4].map((n) => '<button type="button" class="chip-pilih' + (Number(f.variasi) === n ? ' pilih' : '') + '" data-grup="variasi" data-id="' + n + '" aria-pressed="' + (Number(f.variasi) === n ? 'true' : 'false') + '">' + n + '</button>').join('') +
          '</div>' +
        '</div>' +
        '<p class="catatan-model">' + esc(MODEL[f.model].catatan) + '</p>' +
      '</div>' +
    '</details>'
  ));

  wrap.appendChild(el(
    '<div class="tautan-baris">' +
      '<button class="link-btn" id="kePreset">' + ICONS.petir + ' Preset siap pakai</button>' +
      '<button class="link-btn" id="kosongkan">Kosongkan form</button>' +
    '</div>'
  ));

  wrap.appendChild(el(
    '<div class="sticky-bar">' +
      '<button class="btn btn-utama btn-lebar" id="buat">' + ICONS.petir + ' Buat Prompt</button>' +
    '</div>'
  ));

  // ---- interaksi ----
  const texts = { subjek: 'subjek', aksi: 'aksi', lokasi: 'lokasi', detail: 'detail', extra: 'extra' };
  Object.entries(texts).forEach(([id, key]) => {
    const elx = wrap.querySelector('#' + id);
    elx.addEventListener('input', () => setForm({ [key]: elx.value }));
  });

  function segarkanChip(grup) {
    const g = wrap.querySelector('[data-grup="' + grup + '"]');
    if (!g) return;
    const nilai = grup === 'gaya' ? state.form.gaya : [state.form[grup]];
    g.querySelectorAll('[data-id]').forEach((b) => {
      const on = nilai.map(String).includes(b.dataset.id);
      b.classList.toggle('pilih', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (grup === 'model') {
      const c = wrap.querySelector('.catatan-model');
      if (c) c.textContent = MODEL[state.form.model].catatan;
    }
  }

  wrap.addEventListener('click', (e) => {
    const contoh = e.target.closest('[data-contoh]');
    if (contoh) {
      const s = wrap.querySelector('#subjek');
      s.value = contoh.dataset.contoh;
      setForm({ subjek: s.value });
      return;
    }
    const chip = e.target.closest('.chip-pilih');
    if (!chip) return;
    const grup = chip.dataset.grup;
    const id = chip.dataset.id;
    if (grup === 'gaya') {
      const arr = state.form.gaya.slice();
      const i = arr.indexOf(id);
      if (i >= 0) { if (arr.length > 1) arr.splice(i, 1); }
      else { if (arr.length >= 2) arr.shift(); arr.push(id); }
      setForm({ gaya: arr });
    } else if (grup === 'variasi') {
      setForm({ variasi: Number(id) });
    } else {
      setForm({ [grup]: id });
    }
    segarkanChip(grup);
  });

  wrap.querySelector('#keRiwayat').addEventListener('click', () => go('#/riwayat'));
  wrap.querySelector('#kePreset').addEventListener('click', () => go('#/preset'));
  wrap.querySelector('#kosongkan').addEventListener('click', () => {
    setForm({ subjek: '', detail: '', aksi: '', lokasi: '', extra: '' });
    go('#/');
  });
  wrap.querySelector('#buat').addEventListener('click', () => {
    if (!state.form.subjek.trim()) {
      toast('Isi dulu subjek gambarnya');
      const s = wrap.querySelector('#subjek');
      s.focus();
      return;
    }
    setForm({});
    setHasil(buatHasil(state.form, state.form.model));
    go('#/hasil');
  });
  wrap.querySelector('#perluasAI').addEventListener('click', async () => {
    const btn = wrap.querySelector('#perluasAI');
    if (!state.form.subjek.trim()) { toast('Isi dulu subjek gambarnya'); return; }
    btn.disabled = true;
    btn.textContent = 'Meminta AI...';
    try {
      const res = await fetch('/api/tingkatkan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ide: state.form.subjek, model: state.form.model, gaya: state.form.gaya })
      });
      if (!res.ok) throw new Error('status ' + res.status);
      const data = await res.json();
      setForm({
        subjek: data.subjek || state.form.subjek,
        detail: data.detail || state.form.detail,
        aksi: data.aksi || state.form.aksi,
        lokasi: data.lokasi || state.form.lokasi,
        extra: data.extra || state.form.extra
      });
      toast('Ide sudah diperluas oleh AI');
      go('#/');
    } catch (e) {
      toast('Fitur AI belum aktif. Aktifkan Worker dulu (worker/README.md).');
      btn.disabled = false;
      btn.innerHTML = ICONS.tongkat + ' Perluas ide ini dengan AI';
    }
  });

  return wrap;
}

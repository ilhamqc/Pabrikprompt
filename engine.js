import {
  WAKTU, CUACA, CAHAYA, GAYA, LENS, SUDUT, DOF, KOMPOSISI, PALET, RASIO
} from './data/opsi.js';
import { MODEL, NEGATIF_SDXL, NEGATIF_MJ } from './data/model.js';

export const FORM_AWAL = {
  subjek: '', detail: '', aksi: '', lokasi: '', extra: '',
  waktu: 'sore', cuaca: 'cerah', cahaya: 'jendela',
  gaya: ['foto'], lens: '85', sudut: 'eye', dof: 'shallow',
  komposisi: 'medium', palet: 'hangat', rasio: '4:5', level: 'lengkap',
  model: 'umum', variasi: 3
};

export function formNormalisasi(f) {
  const g = { ...FORM_AWAL, ...(f || {}) };
  if (!Array.isArray(g.gaya) || !g.gaya.length) g.gaya = ['foto'];
  return g;
}

const cari = (daftar, id) => daftar.find((x) => x.id === id) || daftar[0];
const kapital = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : '');
const bersih = (s) => String(s || '').trim().replace(/\s+/g, ' ').replace(/[.,;]+$/, '');

export const VARIASI = [
  { cahaya: 'jendela', sudut: 'eye', komposisi: 'sepertiga', palet: 'hangat', label: 'Cahaya jendela, sudut mata' },
  { cahaya: 'golden', sudut: 'low', komposisi: 'medium', palet: 'emas', label: 'Golden hour, sudut bawah' },
  { cahaya: 'studio', sudut: 'eye', komposisi: 'closeup', palet: 'dingin', label: 'Studio, close-up' },
  { cahaya: 'neon', sudut: 'eye', komposisi: 'simetris', palet: 'hitamputih', label: 'Neon, simetris' }
];

function kalimatSubjek(f, t) {
  const waktu = cari(WAKTU, t.waktu || f.waktu);
  const cuaca = cari(CUACA, t.cuaca || f.cuaca);
  let s = kapital(bersih(f.subjek));
  const detail = bersih(f.detail);
  const aksi = bersih(f.aksi);
  const lokasi = bersih(f.lokasi);
  if (detail) s += ' with ' + detail;
  if (aksi) s += (detail ? ', ' : ' ') + aksi;
  if (lokasi) s += ' at ' + lokasi;
  s += ' ' + waktu.prompt;
  s += ' ' + cuaca.prompt;
  return s + '.';
}

function kalimatGaya(f) {
  const gaya = (f.gaya || []).map((g) => cari(GAYA, g));
  const palet = cari(PALET, f.palet);
  const extra = bersih(f.extra);
  let s = kapital(gaya.map((g) => g.prompt).join(', '));
  s += ', ' + palet.prompt;
  if (extra) s += ', ' + extra;
  return s + '.';
}

function kalimatKamera(f, t, gayaKamera) {
  const lens = cari(LENS, t.lens || f.lens);
  const sudut = cari(SUDUT, t.sudut || f.sudut);
  const dof = cari(DOF, t.dof || f.dof);
  const komp = cari(KOMPOSISI, t.komposisi || f.komposisi);
  return gayaKamera + ' ' + lens.prompt + ' ' + sudut.prompt + ', ' + dof.prompt + ', ' + komp.prompt + '.';
}

export function susunPrompt(f, modelId, tweak) {
  const m = MODEL[modelId] || MODEL.umum;
  const t = tweak || {};
  const level = f.level || 'lengkap';
  const cahaya = cari(CAHAYA, t.cahaya || f.cahaya);
  const gayaRingkas = (f.gaya || []).map((g) => cari(GAYA, g).ringkas);

  let prompt = '';
  let negative = '';
  let param = '';

  if (m.gaya === 'tag') {
    const bagian = [];
    bagian.push(cari(GAYA, (f.gaya || [])[0]).tag);
    bagian.push(bersih(f.subjek));
    if (bersih(f.detail)) bagian.push(bersih(f.detail));
    if (bersih(f.aksi)) bagian.push(bersih(f.aksi));
    if (bersih(f.lokasi)) bagian.push(bersih(f.lokasi));
    bagian.push(cari(WAKTU, t.waktu || f.waktu).tag);
    bagian.push(cari(CUACA, t.cuaca || f.cuaca).tag);
    bagian.push(cahaya.tag);
    bagian.push(cari(LENS, t.lens || f.lens).tag);
    bagian.push(cari(SUDUT, t.sudut || f.sudut).tag);
    bagian.push(cari(DOF, t.dof || f.dof).tag);
    bagian.push(cari(KOMPOSISI, t.komposisi || f.komposisi).tag);
    bagian.push(cari(PALET, t.palet || f.palet).tag);
    if (bersih(f.extra)) bagian.push(bersih(f.extra));
    bagian.push('highly detailed');
    bagian.push('sharp focus');
    prompt = bagian.join(', ') + '.';
    negative = NEGATIF_SDXL.join(', ');
  } else if (m.gaya === 'mj') {
    const lens = cari(LENS, t.lens || f.lens);
    const sudut = cari(SUDUT, t.sudut || f.sudut);
    const dof = cari(DOF, t.dof || f.dof);
    const komp = cari(KOMPOSISI, t.komposisi || f.komposisi);
    prompt = kalimatSubjek(f, t) + ' ' + cahaya.prompt + '. ' + kalimatGaya(f) + ' Shot on ' + lens.ringkas + ', ' + sudut.ringkas + ', ' + dof.ringkas + ', ' + komp.ringkas + '.';
    negative = '--no ' + NEGATIF_MJ;
  } else if (level === 'ringkas') {
    prompt = kapital(bersih(f.subjek)) +
      (bersih(f.aksi) ? ' ' + bersih(f.aksi) : '') +
      (bersih(f.lokasi) ? ' at ' + bersih(f.lokasi) : '') +
      ', ' + cahaya.ringkas + ', ' + gayaRingkas.join(', ') + '.';
  } else {
    prompt = kalimatSubjek(f, t) + ' ' + cahaya.prompt + '. ' + kalimatKamera(f, t, 'Captured on') + ' ' + kalimatGaya(f);
    if (level === 'sinematik') {
      prompt += ' Fine material and fabric detail, subtle film grain, controlled contrast, generous breathing space around the subject, true-to-life textures.';
    }
  }

  if (m.id === 'recraft') {
    const palet = cari(PALET, f.palet);
    if (palet.rgb) prompt += ' colors: ' + palet.rgb;
  }

  param = m.param(f.rasio, level);
  if (m.negatif === 'jangan') negative = '';

  let ringkas = kapital(bersih(f.subjek));
  if (bersih(f.detail)) ringkas += ', ' + bersih(f.detail);
  if (bersih(f.aksi)) ringkas += ', ' + bersih(f.aksi);
  if (bersih(f.lokasi)) ringkas += ' at ' + bersih(f.lokasi);
  ringkas += ', ' + cahaya.ringkas + ', ' + gayaRingkas.join(', ') + '.';

  return {
    model: m.id,
    modelNama: m.nama,
    prompt,
    negative,
    param,
    ringkas,
    catatan: m.catatan,
    negatif: m.negatif
  };
}

export function artiPrompt(f) {
  const baris = [];
  const push = (label, nilai) => { if (nilai) baris.push({ label, nilai }); };
  push('Subjek', bersih(f.subjek));
  push('Detail', bersih(f.detail));
  push('Aksi', bersih(f.aksi));
  push('Lokasi', bersih(f.lokasi));
  push('Waktu', cari(WAKTU, f.waktu).label);
  push('Cuaca', cari(CUACA, f.cuaca).label);
  push('Cahaya', cari(CAHAYA, f.cahaya).label);
  push('Gaya', (f.gaya || []).map((g) => cari(GAYA, g).label).join(' + '));
  push('Lensa', cari(LENS, f.lens).label);
  push('Sudut', cari(SUDUT, f.sudut).label);
  push('Kedalaman', cari(DOF, f.dof).label);
  push('Komposisi', cari(KOMPOSISI, f.komposisi).label);
  push('Warna', cari(PALET, f.palet).label);
  push('Rasio', f.rasio);
  push('Level', f.level === 'ringkas' ? 'Ringkas' : f.level === 'sinematik' ? 'Sinematik' : 'Lengkap');
  return baris;
}

export function buatHasil(f, modelId) {
  const form = formNormalisasi(f);
  const utama = susunPrompt(form, modelId);
  const jumlah = Math.max(1, Math.min(4, Number(form.variasi) || 1));
  const variasi = [];
  for (let i = 0; i < jumlah; i++) {
    const t = VARIASI[i % VARIASI.length];
    variasi.push({ label: t.label, ...susunPrompt(form, modelId, t) });
  }
  return { utama, variasi, arti: artiPrompt(form), form, model: modelId };
}

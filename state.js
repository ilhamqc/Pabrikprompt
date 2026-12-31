import { FORM_AWAL, formNormalisasi } from './engine.js';

const KUNCI = 'pabrik-prompt-v1';

function muat() {
  try {
    const s = JSON.parse(localStorage.getItem(KUNCI) || 'null');
    if (!s) return { form: { ...FORM_AWAL }, riwayat: [], hasil: null };
    return {
      form: formNormalisasi(s.form || {}),
      riwayat: Array.isArray(s.riwayat) ? s.riwayat : [],
      hasil: s.hasil || null
    };
  } catch (e) {
    return { form: { ...FORM_AWAL }, riwayat: [], hasil: null };
  }
}

export const state = muat();

export function simpan() {
  try {
    localStorage.setItem(KUNCI, JSON.stringify(state));
  } catch (e) { /* abaikan */ }
}

export function setForm(patch) {
  state.form = formNormalisasi({ ...state.form, ...patch });
  simpan();
}

export function setHasil(hasil) {
  state.hasil = hasil;
  simpan();
}

export function simpanRiwayat(item) {
  const id = 'p' + Date.now().toString(36);
  const baru = { id, ts: Date.now(), fav: false, ...item };
  state.riwayat.unshift(baru);
  if (state.riwayat.length > 60) state.riwayat.length = 60;
  simpan();
  return baru;
}

export function hapusRiwayat(id) {
  state.riwayat = state.riwayat.filter((r) => r.id !== id);
  simpan();
}

export function toggleFav(id) {
  const r = state.riwayat.find((x) => x.id === id);
  if (r) { r.fav = !r.fav; simpan(); }
  return r;
}

export function bersihkanSemua() {
  localStorage.removeItem(KUNCI);
}

import { ICONS } from './icons.js';
import { go } from './router.js';

export function el(html) {
  const t = document.createElement('template');
  t.innerHTML = String(html).trim();
  return t.content.firstElementChild;
}

export function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

export function header({ judul, back = null, kanan = '' }) {
  const h = el(
    '<header class="topbar">' +
      (back ? '<button class="icon-btn" aria-label="Kembali">' + ICONS.back + '</button>' : '<span class="icon-spacer"></span>') +
      '<h1 class="topbar-title">' + esc(judul) + '</h1>' +
      '<div class="topbar-right">' + (kanan || '') + '</div>' +
    '</header>'
  );
  if (back) h.querySelector('.icon-btn').addEventListener('click', () => go(back));
  return h;
}

let toastTimer = null;
export function toast(pesan, ms = 2600) {
  let t = document.getElementById('toast');
  if (!t) {
    t = el('<div id="toast" class="toast" role="status" aria-live="polite"></div>');
    document.body.appendChild(t);
  }
  t.textContent = pesan;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

export async function salin(teks) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(teks);
    } else {
      const ta = el('<textarea style="position:fixed;opacity:0"></textarea>');
      ta.value = teks;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast('Tersalin ke papan klip');
    return true;
  } catch (e) {
    toast('Gagal menyalin. Salin manual ya.');
    return false;
  }
}

export function unduh(nama, isi, tipe = 'text/plain') {
  const blob = new Blob([isi], { type: tipe + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = el('<a></a>');
  a.href = url;
  a.download = nama;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function grupChip({ grup, label, opsi, multi = false, maks = 2, nilai = [], catatan = '' }) {
  const dipilih = Array.isArray(nilai) ? nilai : [nilai];
  return (
    '<div class="grup" data-grup="' + esc(grup) + '">' +
      '<div class="grup-label">' + esc(label) + '</div>' +
      (catatan ? '<div class="grup-catatan">' + esc(catatan) + '</div>' : '') +
      '<div class="chips">' +
        opsi.map((o) =>
          '<button type="button" class="chip-pilih' + (dipilih.includes(o.id) ? ' pilih' : '') + '" ' +
          'data-grup="' + esc(grup) + '" data-id="' + esc(o.id) + '" aria-pressed="' + (dipilih.includes(o.id) ? 'true' : 'false') + '">' +
          esc(o.label) + '</button>'
        ).join('') +
      '</div>' +
    '</div>'
  );
}

export function chipModel(grup, label, opsi, nilai) {
  return (
    '<div class="grup" data-grup="' + esc(grup) + '">' +
      '<div class="grup-label">' + esc(label) + '</div>' +
      '<div class="chips">' +
        opsi.map((o) =>
          '<button type="button" class="chip-model' + (nilai === o.id ? ' pilih' : '') + '" ' +
          'data-grup="' + esc(grup) + '" data-id="' + esc(o.id) + '" aria-pressed="' + (nilai === o.id ? 'true' : 'false') + '">' +
          esc(o.label) + '</button>'
        ).join('') +
      '</div>' +
    '</div>'
  );
}

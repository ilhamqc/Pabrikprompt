import { state, hapusRiwayat, toggleFav, setForm, setHasil } from '../state.js';
import { buatHasil } from '../engine.js';
import { el, esc, header, toast, salin, unduh } from '../ui.js';
import { ICONS } from '../icons.js';
import { go } from '../router.js';

function waktu(ts) {
  const d = new Date(ts);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
}

export function renderRiwayat() {
  const wrap = el('<div class="page"></div>');
  wrap.appendChild(header({ judul: 'Riwayat Prompt', back: '#/' }));

  const daftar = state.riwayat;

  if (!daftar.length) {
    wrap.appendChild(el(
      '<section class="card kosong">' +
        '<div class="kosong-ico">' + ICONS.riwayat + '</div>' +
        '<h2 class="card-judul">Belum ada prompt tersimpan</h2>' +
        '<p class="selesai-teks">Buat prompt dulu, lalu tekan "Simpan ke riwayat" supaya bisa dipakai lagi kapan saja.</p>' +
        '<button class="btn btn-utama btn-lebar" id="buat">Buat prompt sekarang</button>' +
      '</section>'
    ));
    wrap.querySelector('#buat').addEventListener('click', () => go('#/'));
    return wrap;
  }

  wrap.appendChild(el(
    '<div class="riwayat-kepala">' +
      '<span>' + daftar.length + ' prompt tersimpan</span>' +
      '<button class="link-btn" id="eksporSemua">' + ICONS.unduh + ' Ekspor semua (.md)</button>' +
    '</div>'
  ));

  const list = el('<section class="riwayat-list"></section>');
  daftar.forEach((r) => {
    const item = el(
      '<article class="riwayat-item' + (r.fav ? ' fav' : '') + '">' +
        '<div class="riwayat-kepala2">' +
          '<span class="model-badge" style="background:' + esc((MODEL_COR(r.model))) + '">' + esc(r.modelNama || r.model) + '</span>' +
          '<span class="riwayat-waktu">' + waktu(r.ts) + '</span>' +
        '</div>' +
        '<p class="riwayat-subjek">' + esc(r.subjek || '(tanpa subjek)') + '</p>' +
        '<pre class="prompt-box mini">' + esc((r.prompt || '').slice(0, 260)) + ((r.prompt || '').length > 260 ? '...' : '') + '</pre>' +
        '<div class="riwayat-aksi">' +
          '<button class="ikon-btn" data-fav="' + r.id + '" aria-label="Tandai favorit">' + (r.fav ? ICONS.bintang : ICONS.bintangKosong) + '</button>' +
          '<button class="ikon-btn" data-salin="' + r.id + '" aria-label="Salin">' + ICONS.salin + '</button>' +
          '<button class="ikon-btn" data-buka="' + r.id + '" aria-label="Buka">' + ICONS.next + '</button>' +
          '<button class="ikon-btn hapus" data-hapus="' + r.id + '" aria-label="Hapus">' + ICONS.hapus + '</button>' +
        '</div>' +
      '</article>'
    );
    list.appendChild(item);
  });
  wrap.appendChild(list);

  list.addEventListener('click', (e) => {
    const fav = e.target.closest('[data-fav]');
    const sal = e.target.closest('[data-salin]');
    const buka = e.target.closest('[data-buka]');
    const hapus = e.target.closest('[data-hapus]');
    if (fav) { toggleFav(fav.dataset.fav); go('#/riwayat'); }
    else if (sal) { const r = state.riwayat.find((x) => x.id === sal.dataset.salin); if (r) salin(r.prompt); }
    else if (buka) {
      const r = state.riwayat.find((x) => x.id === buka.dataset.buka);
      if (r) {
        setForm(r.form || { subjek: r.subjek || '', model: r.model || 'umum' });
        setHasil(buatHasil(state.form, state.form.model));
        go('#/hasil');
      }
    } else if (hapus) { hapusRiwayat(hapus.dataset.hapus); toast('Dihapus'); go('#/riwayat'); }
  });

  wrap.querySelector('#eksporSemua').addEventListener('click', () => {
    const md = daftar.map((r, i) => '## ' + (i + 1) + '. ' + (r.modelNama || r.model) + ' - ' + waktu(r.ts) + '\n\n**Subjek:** ' + (r.subjek || '-') + '\n\n' + r.prompt +
      (r.negative ? '\n\n**Negative:** ' + r.negative : '') + (r.param ? '\n\n**Parameter:** ' + r.param : '')).join('\n\n---\n\n');
    unduh('riwayat-prompt.md', md, 'text/markdown');
  });

  return wrap;
}

function MODEL_COR(id) {
  const peta = {
    umum: '#64748B', midjourney: '#2E6BE6', flux: '#0EA5A5', nanobanana: '#F59E0B',
    seedream: '#8B5CF6', ideogram: '#EC4899', sdxl: '#EF4444', qwen: '#10B981', recraft: '#F97316'
  };
  return peta[id] || '#64748B';
}

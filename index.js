// Worker AI untuk Pabrik Prompt.
// Menjalankan situs statis sekaligus endpoint /api/tingkatkan lewat Workers AI (gratis 10.000 neuron/hari).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return json({ ok: true, waktu: new Date().toISOString() });
    }

    if (url.pathname === '/api/tingkatkan' && request.method === 'POST') {
      try {
        const body = await request.json();
        const ide = String(body.ide || '').trim().slice(0, 800);
        if (!ide) return json({ error: 'ide kosong' }, 400);

        const gaya = Array.isArray(body.gaya) ? body.gaya.join(', ') : 'foto';
        const sistem =
          'Kamu penulis prompt untuk AI image generator. Ubah ide mentah user jadi prompt gambar yang kuat. ' +
          'Balas HANYA JSON minified dengan kunci: subjek, detail, aksi, lokasi, extra. ' +
          'Semua nilai dalam bahasa Inggris, tanpa markdown, tanpa penjelasan. ' +
          'subjek: objek utama plus keterangan singkat. detail: ciri khas warna, bahan, tekstur. ' +
          'aksi: kata kerja singkat. lokasi: tempat. extra: detail tambahan untuk kualitas gambar. ' +
          'Gaya yang diminta: ' + gaya + '.';

        const pesan = [
          { role: 'system', content: sistem },
          { role: 'user', content: 'Ide: ' + ide }
        ];

        let hasil = null;
        for (const model of ['@cf/zai-org/glm-4.7-flash', '@cf/google/gemma-4-26b-a4b-it']) {
          try {
            const res = await env.AI.run(model, { messages: pesan, max_tokens: 400, temperature: 0.7 });
            const teks = (res && res.response) || '';
            const parsed = JSON.parse(bersihkanJson(teks));
            if (parsed && parsed.subjek) { hasil = parsed; break; }
          } catch (e) {
            continue;
          }
        }

        if (!hasil) return json({ error: 'Model AI tidak tersedia di akun ini' }, 503);
        return json({
          subjek: hasil.subjek || ide,
          detail: hasil.detail || '',
          aksi: hasil.aksi || '',
          lokasi: hasil.lokasi || '',
          extra: hasil.extra || ''
        });
      } catch (e) {
        return json({ error: 'Gagal memproses: ' + String(e.message || e) }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS'
    }
  });
}

function bersihkanJson(teks) {
  let t = String(teks || '').trim();
  t = t.replace(/^```[a-zA-Z]*$/, '').replace(/```$/, '');
  const awal = t.indexOf('{');
  const akhir = t.lastIndexOf('}');
  if (awal !== -1 && akhir !== -1 && akhir > awal) t = t.slice(awal, akhir + 1);
  return t;
}
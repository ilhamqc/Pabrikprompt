# Pabrik Prompt

Generator prompt untuk AI image generator. Isi ide singkat, dapat prompt lengkap
siap tempel ke Midjourney, FLUX, Nano Banana, Seedream, Ideogram, SDXL, Qwen-Image,
atau Recraft.

**Tanpa API key, tanpa internet, tanpa biaya.** Mesin prompt berjalan di browser.

## Fitur

- Form terstruktur: subjek, detail, aksi, lokasi, waktu, cuaca, pencahayaan, gaya,
  kamera (lensa, sudut, kedalaman fokus), komposisi, palet warna, rasio, level detail
- 9 preset generator, masing-masing dengan aturan sintaksnya sendiri
- Negative prompt hanya muncul di model yang memang membutuhkannya
- 1-4 variasi prompt sekaligus
- Riwayat prompt + favorit (tersimpan di perangkat)
- Ekspor .txt / .md / .json
- Preset siap pakai (kain, manekin, poster promo, konten reels, thumbnail, latar polos)
- PWA: bisa dipasang ke layar utama HP, jalan offline

## Struktur

```
index.html              halaman aplikasi
manifest.webmanifest    konfigurasi PWA
sw.js                   service worker (cache offline)
css/style.css           tampilan
js/main.js              titik masuk + daftar rute
js/router.js            router hash sederhana
js/engine.js            mesin penyusun prompt  <- inti aplikasi
js/state.js             state + localStorage
js/ui.js                komponen UI (header, toast, salin, unduh, chip)
js/icons.js             ikon SVG
js/data/opsi.js         semua pilihan (gaya, cahaya, kamera, ...) + teks prompt
js/data/model.js        aturan per generator
js/screens/             isian, hasil, riwayat, preset
worker/                 Worker AI opsional (lihat worker/README.md)
assets/icons/           ikon aplikasi
```

Tanpa build step.纯 HTML + CSS + JavaScript ES module.

## Menjalankan secara lokal

```bash
python3 -m http.server 8765
# buka http://127.0.0.1:8765
```

## Deploy ke Cloudflare Pages (gratis)

1. Upload folder ini ke repository GitHub (dari HP: aplikasi GitHub - "Upload files").
2. Cloudflare dashboard - Workers & Pages - Create - Pages - Connect to Git - pilih repo.
3. Karena tidak ada build step:
   - Build command: **kosongkan**
   - Build output directory: **/**
   - Framework preset: **None**
4. Deploy. Alamatnya jadi `nama-repo.pages.dev`, bisa dipakai juga sebagai custom domain.

## Deploy ke GitHub Pages

GitHub Pages tidak cocok untuk situs komersial menurut ketentuannya, jadi
Cloudflare Pages lebih aman kalau nanti aplikasinya dipakai untuk jualan.

## Aturan prompt per model

| Model | Bentuk prompt | Negative prompt | Catatan |
|---|---|---|---|
| Midjourney V9 | kalimat natural | flag `--no` | `--ar`, `--style raw`, `--stylize` |
| FLUX 3 / FLUX.1 | kalimat natural + bahasa kamera | jangan dipakai | guidance rendah, CFG tinggi merusak |
| Nano Banana 3 | kalimat natural + sumber cahaya fisik | jangan dipakai | negatif justru merusak hasil |
| Seedream 5.5 | natural + detail sinematik | jangan dipakai | paling kaya dari deskripsi lengkap |
| Ideogram 4.6 | natural + teks eksplisit | jangan dipakai | kuat merender tulisan |
| SDXL | gaya tag pendek | daftar terpisah | hindari tag usang seperti 8k/masterpiece |
| Qwen-Image 20B | kalimat natural | jangan dipakai | guidance 4.0 |
| Recraft V4.1 | natural + triplet RGB | jangan dipakai | warna ditulis sebagai RGB |

## Lisensi

Bebas dipakai dan dimodifikasi.

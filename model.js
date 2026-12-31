export const MODEL = {
  umum: {
    id: 'umum', nama: 'Umum', cor: '#64748B',
    gaya: 'natural', negatif: 'tidak',
    param: () => '',
    catatan: 'Prompt berbentuk kalimat natural. Aman dipakai di hampir semua generator gambar modern.'
  },
  midjourney: {
    id: 'midjourney', nama: 'Midjourney V9', cor: '#2E6BE6',
    gaya: 'mj', negatif: 'flag',
    param: (r, level) => '--ar ' + r + ' --style raw --stylize ' + (level === 'ringkas' ? 80 : level === 'sinematik' ? 400 : 150) + ' --v 9',
    catatan: 'Midjourney membaca prompt natural. Negative ditulis sebagai flag --no, bukan daftar terpisah.'
  },
  flux: {
    id: 'flux', nama: 'FLUX 3 / FLUX.1', cor: '#0EA5A5',
    gaya: 'natural', negatif: 'jangan',
    param: () => 'guidance 3.5, steps 28',
    catatan: 'FLUX membaca kalimat natural dengan bahasa kamera. Jangan pakai negative prompt dan jangan naikkan CFG.'
  },
  nanobanana: {
    id: 'nanobanana', nama: 'Nano Banana 3', cor: '#F59E0B',
    gaya: 'natural', negatif: 'jangan',
    param: (r) => 'aspect ratio ' + r,
    catatan: 'Nano Banana paling suka kalimat deskriptif dan sumber cahaya fisik yang jelas. Negative prompt justru merusak hasil.'
  },
  seedream: {
    id: 'seedream', nama: 'Seedream 5.5', cor: '#8B5CF6',
    gaya: 'natural', negatif: 'jangan',
    param: (r) => 'ratio ' + r,
    catatan: 'Seedream paling kaya dari prompt natural + detail sinematik (cahaya, warna, kamera yang jelas).'
  },
  ideogram: {
    id: 'ideogram', nama: 'Ideogram 4.6', cor: '#EC4899',
    gaya: 'natural', negatif: 'jangan',
    param: (r) => 'aspect_ratio ' + r + ', resolution 2K',
    catatan: 'Ideogram kuat merender tulisan. Kalimat teks yang harus muncul ditulis eksplisit di prompt.'
  },
  sdxl: {
    id: 'sdxl', nama: 'SDXL / FLUX-dev lokal', cor: '#EF4444',
    gaya: 'tag', negatif: 'daftar',
    param: (r) => 'sampler: dpm++ 2m karras, steps: 30, CFG: 5.0, size: ' + (r === '16:9' ? '1344x768' : r === '9:16' ? '768x1344' : '1024x1280'),
    catatan: 'SDXL cocok dengan gaya tag pendek. Hindari tag usang seperti 8k, masterpiece, atau 4k.'
  },
  qwen: {
    id: 'qwen', nama: 'Qwen-Image 20B', cor: '#10B981',
    gaya: 'natural', negatif: 'jangan',
    param: () => 'guidance 4.0, steps 30',
    catatan: 'Qwen-Image membaca kalimat natural, negative prompt tidak diperlukan.'
  },
  recraft: {
    id: 'recraft', nama: 'Recraft V4.1', cor: '#F97316',
    gaya: 'natural', negatif: 'jangan',
    param: () => 'style: digital illustration',
    catatan: 'Recraft menerima warna dalam bentuk triplet RGB, sertakan bila perlu.'
  }
};

export const URUTAN_MODEL = ['umum', 'midjourney', 'flux', 'nanobanana', 'seedream', 'ideogram', 'sdxl', 'qwen', 'recraft'];

export const NEGATIF_SDXL = [
  'lowres', 'jpeg artifacts', 'blurry', 'out of focus', 'bad anatomy',
  'deformed hands', 'extra fingers', 'extra limbs', 'mutated hands',
  'disfigured', 'floating limbs', 'cropped', 'watermark', 'signature',
  'text', 'logo', 'ugly', 'oversaturated', 'duplicate'
];

export const NEGATIF_MJ = 'watermark, text, signature, logo, extra fingers, deformed hands, ugly, blurry, lowres, duplicate';

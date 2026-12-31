// Semua label Bahasa Indonesia, prompt Bahasa Inggris
export const WAKTU = [
  { id: 'pagi', label: 'Pagi', prompt: 'in soft early-morning light', ringkas: 'morning light', tag: 'early morning' },
  { id: 'siang', label: 'Siang', prompt: 'under bright midday sun', ringkas: 'midday light', tag: 'midday sun' },
  { id: 'sore', label: 'Sore', prompt: 'in warm late-afternoon light', ringkas: 'late afternoon', tag: 'late afternoon' },
  { id: 'malam', label: 'Malam', prompt: 'at night', ringkas: 'night', tag: 'night' },
  { id: 'golden', label: 'Golden hour', prompt: 'in low golden-hour sunlight', ringkas: 'golden hour', tag: 'golden hour' },
  { id: 'blue', label: 'Blue hour', prompt: 'during blue hour just after sunset', ringkas: 'blue hour', tag: 'blue hour' }
];

export const CUACA = [
  { id: 'cerah', label: 'Cerah', prompt: 'under a clear sky', ringkas: 'clear sky', tag: 'clear sky' },
  { id: 'berawan', label: 'Berawan', prompt: 'under a soft overcast sky', ringkas: 'overcast', tag: 'overcast' },
  { id: 'hujan', label: 'Hujan', prompt: 'with light rain and wet reflective surfaces', ringkas: 'light rain', tag: 'rain' },
  { id: 'berkabut', label: 'Berkabut', prompt: 'in soft misty haze', ringkas: 'misty', tag: 'misty haze' },
  { id: 'salju', label: 'Salju', prompt: 'with light snowfall and frosted air', ringkas: 'snowfall', tag: 'snow' }
];

export const CAHAYA = [
  { id: 'jendela', label: 'Cahaya jendela', prompt: 'Soft 5600K north-window key light coming from 45 degrees camera left, gentle negative fill on the shadow side, natural falloff', ringkas: 'soft window light', tag: 'soft window light' },
  { id: 'golden', label: 'Golden hour', prompt: 'Warm 3200K golden-hour backlight, glowing rim light around the subject, long soft shadows stretching across the floor', ringkas: 'golden backlight', tag: 'golden hour backlight' },
  { id: 'studio', label: 'Studio softbox', prompt: 'Large softbox key light from camera left, white fill card camera right, clean controlled falloff, no harsh shadow', ringkas: 'studio softbox light', tag: 'studio softbox' },
  { id: 'rembrandt', label: 'Rembrandt', prompt: 'Classic Rembrandt lighting, single soft key 45 degrees above the subject, deep triangle shadow on the far cheek', ringkas: 'rembrandt lighting', tag: 'rembrandt lighting' },
  { id: 'backlit', label: 'Backlight', prompt: 'Strong backlight through the opening, glowing rim separating the subject from the background, faint haze catching the beam', ringkas: 'strong backlight', tag: 'backlit' },
  { id: 'neon', label: 'Neon', prompt: 'Saturated magenta and cyan neon practicals in the background, reflective damp surfaces, moody high-contrast falloff', ringkas: 'neon lighting', tag: 'neon lighting' },
  { id: 'malam', label: 'Malam / bulan', prompt: 'Cool blue moonlight as key, warm practical lamps glowing in the far background, deep soft shadows', ringkas: 'moonlight', tag: 'moonlight' },
  { id: 'flat', label: 'Difus', prompt: 'Overcast diffused daylight, even shadowless lighting, accurate colour and true texture', ringkas: 'diffused daylight', tag: 'diffused light' }
];

export const GAYA = [
  { id: 'foto', label: 'Foto realistik', prompt: 'editorial photography, natural skin and fabric texture, true-to-life colour, subtle 35mm grain', ringkas: 'realistic photo', tag: 'photorealistic' },
  { id: 'editorial', label: 'Editorial fashion', prompt: 'high-fashion editorial photograph, deliberate styling, magazine-cover quality, crisp fabric detail', ringkas: 'fashion editorial', tag: 'fashion editorial' },
  { id: 'ilustrasi', label: 'Ilustrasi digital', prompt: 'digital illustration, confident line work, flat shading, vivid colour, designed poster look', ringkas: 'digital illustration', tag: 'digital illustration' },
  { id: 'anime', label: 'Anime', prompt: 'anime key visual, expressive eyes, clean cel shading, painterly background, high detail', ringkas: 'anime', tag: 'anime style' },
  { id: '3d', label: 'Render 3D', prompt: '3D render, soft subsurface shading, clay-like materials, studio-grade lighting, clean background', ringkas: '3d render', tag: '3d render' },
  { id: 'cat', label: 'Lukisan minyak', prompt: 'oil painting, visible brush strokes, thick impasto texture, warm gallery lighting, museum quality', ringkas: 'oil painting', tag: 'oil painting' },
  { id: 'aquarel', label: 'Watercolor', prompt: 'watercolour painting, soft pigment blooms, cold-press paper texture, delicate washed edges', ringkas: 'watercolour', tag: 'watercolour' },
  { id: 'vektor', label: 'Vektor datar', prompt: 'flat vector illustration, geometric shapes, limited two-tone palette, crisp edges, modern brand look', ringkas: 'flat vector', tag: 'flat vector' },
  { id: 'cyber', label: 'Cyberpunk', prompt: 'cyberpunk aesthetic, neon rim lighting, rain-soaked atmosphere, high contrast, dense signage bokeh', ringkas: 'cyberpunk', tag: 'cyberpunk' },
  { id: 'vintage', label: 'Film vintage', prompt: '1970s analogue film photograph, faded colour cast, light leaks, visible grain, imperfect exposure', ringkas: 'vintage film', tag: 'vintage film' },
  { id: 'mono', label: 'Hitam putih', prompt: 'black and white photography, high contrast monochrome, silver tones, strong shape and shadow', ringkas: 'monochrome', tag: 'monochrome' },
  { id: 'produk', label: 'Foto produk studio', prompt: 'clean commercial product photography, precise garment construction, visible stitching and fabric weave, seamless background', ringkas: 'product photography', tag: 'product photography' }
];

export const LENS = [
  { id: '24', label: '24mm (lebar)', prompt: '24mm wide lens', ringkas: '24mm', tag: '24mm' },
  { id: '35', label: '35mm', prompt: '35mm documentary lens', ringkas: '35mm', tag: '35mm' },
  { id: '50', label: '50mm (natural)', prompt: '50mm prime lens at natural perspective', ringkas: '50mm', tag: '50mm' },
  { id: '85', label: '85mm (potret)', prompt: '85mm portrait lens', ringkas: '85mm', tag: '85mm' },
  { id: '100', label: '100mm macro', prompt: '100mm macro lens at very close focus distance', ringkas: '100mm macro', tag: '100mm macro' }
];

export const SUDUT = [
  { id: 'eye', label: 'Mata', prompt: 'at eye level', ringkas: 'eye level', tag: 'eye level' },
  { id: 'low', label: 'Sudut bawah', prompt: 'from a low angle looking slightly up', ringkas: 'low angle', tag: 'low angle' },
  { id: 'high', label: 'Sudut atas', prompt: 'from a slightly high angle looking down', ringkas: 'high angle', tag: 'high angle' },
  { id: 'top', label: 'Atas (flat lay)', prompt: 'shot straight down from directly overhead', ringkas: 'top-down', tag: 'top-down view' },
  { id: 'dutch', label: 'Miring', prompt: 'with a subtle dutch tilt', ringkas: 'dutch angle', tag: 'dutch angle' },
  { id: 'ots', label: 'Dari belakang bahu', prompt: 'over the shoulder of the subject', ringkas: 'over-the-shoulder', tag: 'over the shoulder' }
];

export const DOF = [
  { id: 'shallow', label: 'Dangkal', prompt: 'shallow depth of field with the subject sharp and the background melting into soft bokeh', ringkas: 'shallow depth of field', tag: 'shallow depth of field' },
  { id: 'medium', label: 'Sedang', prompt: 'moderate depth of field keeping subject and surroundings readable', ringkas: 'medium depth of field', tag: 'medium depth of field' },
  { id: 'deep', label: 'Dalam', prompt: 'deep focus, foreground and background both sharp and legible', ringkas: 'deep focus', tag: 'deep focus' }
];

export const KOMPOSISI = [
  { id: 'closeup', label: 'Close-up', prompt: 'tight close-up framing', ringkas: 'close-up', tag: 'close-up' },
  { id: 'medium', label: 'Medium shot', prompt: 'medium shot framing', ringkas: 'medium shot', tag: 'medium shot' },
  { id: 'wide', label: 'Wide', prompt: 'wide establishing framing with generous negative space', ringkas: 'wide shot', tag: 'wide shot' },
  { id: 'sepertiga', label: 'Rule of thirds', prompt: 'balanced rule-of-thirds composition', ringkas: 'rule of thirds', tag: 'rule of thirds' },
  { id: 'simetris', label: 'Simetris', prompt: 'centred symmetrical composition', ringkas: 'symmetrical', tag: 'symmetrical composition' },
  { id: 'diag', label: 'Diagonal', prompt: 'dynamic diagonal composition leading through the frame', ringkas: 'diagonal composition', tag: 'diagonal composition' }
];

export const PALET = [
  { id: 'hangat', label: 'Hangat', prompt: 'warm earthy palette of sand, terracotta and cream', ringkas: 'warm palette', tag: 'warm palette', rgb: '#E3B183,#C8845E,#8C5A3C' },
  { id: 'dingin', label: 'Dingin', prompt: 'cool palette of slate blue, steel grey and soft teal', ringkas: 'cool palette', tag: 'cool palette', rgb: '#8FA9C4,#5F7A96,#3E5568' },
  { id: 'redup', label: 'Redup', prompt: 'muted low-saturation palette with soft neutral tones', ringkas: 'muted palette', tag: 'muted palette', rgb: '#C7BFB2,#A79C8C,#7C7366' },
  { id: 'pastel', label: 'Pastel', prompt: 'pastel palette of mint, blush and powder blue', ringkas: 'pastel palette', tag: 'pastel palette', rgb: '#BFE3D2,#F2C9C9,#BBD3EC' },
  { id: 'cerah', label: 'Cerah', prompt: 'vibrant saturated palette with punchy contrast', ringkas: 'vibrant palette', tag: 'vibrant palette', rgb: '#F2542D,#FFC93C,#2E86DE' },
  { id: 'hitamputih', label: 'Hitam putih', prompt: 'monochrome palette of pure black and white with grey midtones', ringkas: 'monochrome palette', tag: 'monochrome palette', rgb: '#111111,#777777,#EEEEEE' },
  { id: 'emas', label: 'Emas', prompt: 'luxurious gold and deep navy palette', ringkas: 'gold and navy palette', tag: 'gold navy palette', rgb: '#D4AF37,#1F2A44,#8C6B1F' }
];

export const RASIO = [
  { id: '1:1', label: '1:1 (feed)', ukuran: '1024x1024' },
  { id: '4:5', label: '4:5 (feed portrait)', ukuran: '1024x1280' },
  { id: '3:2', label: '3:2 (foto)', ukuran: '1216x832' },
  { id: '16:9', label: '16:9 (wa/YT)', ukuran: '1344x768' },
  { id: '9:16', label: '9:16 (reels/tiktok)', ukuran: '768x1344' },
  { id: '2:3', label: '2:3 (poster)', ukuran: '832x1248' },
  { id: '21:9', label: '21:9 (banner)', ukuran: '1536x656' }
];

export const LEVEL = [
  { id: 'ringkas', label: 'Ringkas', hint: 'satu kalimat inti' },
  { id: 'lengkap', label: 'Lengkap', hint: 'subjek, cahaya, kamera, gaya' },
  { id: 'sinematik', label: 'Sinematik', hint: 'kalimat lengkap + detail sinematik' }
];

export const CEPAT = [
  { id: 'baju', label: 'Kain & jahitan', subjek: 'a folded sage-green cotton gamis shirt', detail: 'crisp collar, visible topstitching, soft fabric folds', aksi: 'laid flat', lokasi: 'a warm linen surface', cahaya: 'jendela', gaya: ['produk'], sudut: 'top', komposisi: 'medium', palet: 'hangat', rasio: '4:5', level: 'lengkap' },
  { id: 'manekin', label: 'Manekin / hanger', subjek: 'a plain matte dress form wearing a loose navy tunic', detail: 'no head, no arms, garment hanging naturally with soft shoulder folds', aksi: 'standing', lokasi: 'a minimal studio corner with a warm grey wall', cahaya: 'studio', gaya: ['produk'], komposisi: 'medium', palet: 'dingin', rasio: '4:5', level: 'lengkap' },
  { id: 'poster', label: 'Poster promo', subjek: 'a bold promotional poster for a modest fashion collection', detail: 'large empty space across the upper third reserved for a headline, minimal text placeholders, strong visual hierarchy', aksi: 'presented', lokasi: 'a bold flat colour background', cahaya: 'flat', gaya: ['ilustrasi'], komposisi: 'simetris', palet: 'emas', rasio: '4:5', level: 'sinematik' },
  { id: 'konten', label: 'Konten reels 9:16', subjek: 'a folded stack of neutral-tone everyday hijabs', detail: 'soft drape texture, neat edges, tidy arrangement', aksi: 'arranged', lokasi: 'a bright minimal tabletop', cahaya: 'jendela', gaya: ['foto'], komposisi: 'closeup', palet: 'pastel', rasio: '9:16', level: 'lengkap' },
  { id: 'thumb', label: 'Thumbnail YouTube', subjek: 'a stack of neatly folded premium cotton kemeja', detail: 'crisp texture, strong contrast between light and dark fabric', aksi: 'floating in mid-air', lokasi: 'a dark studio void with dramatic rim light', cahaya: 'neon', gaya: ['foto'], sudut: 'low', komposisi: 'medium', palet: 'hitamputih', rasio: '16:9', level: 'sinematik' },
  { id: 'latar', label: 'Latar polos', subjek: 'a clean empty seamless studio backdrop', detail: 'smooth gradient falloff, no props, no objects, subtle surface texture', aksi: 'standing', lokasi: 'an empty photo studio', cahaya: 'flat', gaya: ['produk'], komposisi: 'simetris', palet: 'redup', rasio: '1:1', level: 'lengkap' }
];

export const CONTOH_SUBJEK = [
  'a woman wearing a soft sage-green gamis',
  'a folded stack of cotton hijabs',
  'a matte mannequin wearing a linen shirt',
  'a coffee cup on a wooden table',
  'a small potted plant by a window',
  'a leather tote bag on a concrete bench'
];

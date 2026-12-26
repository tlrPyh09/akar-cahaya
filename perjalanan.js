// PROTOTYPE - NOT FOR PRODUCTION
// Going from one land to the next: a painted picture of the place while it is built, with the Paladin and Kiru running along a root of light.
'use strict';
const TO_ = { padang: 'adegan0', hutan: 'tempat_hutan', rawa: 'tempat_rawa', puncak: 'pohon_jurus', tebing: 'adegan10', kawah: 'adegan11', kota: 'adegan12', dasar: 'adegan13', telaga: 'adegan13', tepihutan: 'sela_tepihutan', akarbasah: 'sela_akarbasah', lerengkering: 'sela_lerengkering', celahangus: 'sela_celahangus', jalantempa: 'sela_jalantempa', tanggaturun: 'sela_tanggaturun' };
const TIPS = [
  'Monster ikut bertambah kuat saat levelmu naik, dan makin jauh dari kampung makin kuat. Angka di atas kepalanya adalah levelnya.',
  'Api kecil di tanganmu mengecil lebih cepat kalau kamu berlari. Batu tinggi membuatnya kuat lagi.',
  'Tangan Tungku Tua yang tersangkut di tanah adalah saat terbaik untuk menyerang.',
  'Penjaga Bara meniru jurus yang sedang kamu bawa. Isi slot jurus menentukan lawanmu.',
  'Setiap tungku kota yang menyala menambah peluang tempaan di kedai Cerek.',
  'Angkat perisai tepat sebelum pukulan mendarat, dan musuh akan limbung.',
  'Api unggun memulihkan darah dan menyimpan perjalanan. Di sana kamu juga bisa meracik.',
  'Celah sempit hanya muat untuk Kiru bayi. Periksa dulu sebelum ia tumbuh.',
  'Kiru boleh terlambat dewasa. Tidak ada pilihan yang salah.',
  'Monster berkilau emas lebih kuat, tapi hadiahnya berlipat.',
  'Tekan pedang saat melompat untuk menghantam sekeliling dari udara.',
  'Makin tinggi tempaan, makin besar risikonya. Jimat Tempa menahan penurunan.',
  'Tanda seru biru di atas warga berarti ada misi sampingan atau hadiah.',
  'Ngengat Bara lemah saat hinggap di api. Pancing ia ke mangkuk yang menyala.',
  'Angin di jembatan tebing tidak bisa mendorong orang yang mengangkat perisai.',
  'Di Kawah Bara, dua ketukan berarti lahar segera naik. Batu yang pucat dan tinggi selalu kering.',
  'Lahar juga melukai penempa dan puputan. Belut dan kelelawar tidak peduli.',
  'Binatang puputan menarik napas dulu sebelum meniup. Bertahan membuatmu tidak mudah terseret.',
  'Batu, peti, dan semak bisa dilompati. Pohon dan dinding tidak.',
  'Zirah dan senjata baru langsung mengubah penampilan Paladin.',
];
const wait_ = n => new Promise(f => setTimeout(f, n)), strip_ = {};
// The running frames side by side on one canvas: sliding it needs no work from the game, so it keeps moving while a land is built
function strip(c, img, B, names, W, T, key) {
  if (strip_[c.id] === key) return; strip_[c.id] = key; c.width = W * names.length; c.height = T; const q = c.getContext('2d');
  names.forEach((n, i) => { const [x, y, w, h, px, py] = B[n]; (typeof img === 'function' ? img : (g, ...a) => g.drawImage(img, ...a))(q, x, y, w, h, Math.round(W * (i + .5) - px), T - 6 - py, w, h); });
}
function curtain(id) { // hang the picture and set the two runners off
  const s = stage(); $('fi').src = `assets/${TO_[id]}.webp`; $('fn').textContent = LANDS[id].name; $('fn').append(Object.assign(document.createElement('small'), { textContent: `Monster level ${tingkat('', 0, id)}` })); $('ft').textContent = LANDS[id].sela ? LANDS[id].sub : TIPS[state.tip = ((state.tip ?? -1) + 1) % TIPS.length]; // the short roads are crossed too fast to read a tip
  strip($('fp'), pakaian, SH[badan()].b, [...Array(12)].map((_, i) => 'depan_lari' + i), 210, 206, dressed);
  strip($('fk'), lembar().im, lembar().b, larinya(), 210, 206, s + (state.w || '')); $('fk').parentNode.hidden = !state.f.kiru;
  const f = $('f'); f.classList.toggle('kiri', H.right < 0); f.classList.remove('on', 'jalan'); void f.offsetWidth; f.classList.add('on', 'jalan'); f.setAttribute('aria-hidden', 'false');
}
async function travel(id, x, z) {
  if (STILL) return enter(id, x, z); scene = 'fade'; joy.x = joy.y = joy.far = 0; const lama = LANDS[id].sela ? tune.jalan_sela : A && A.sela ? tune.jalan_lama * .75 : tune.jalan_lama; curtain(id); const t = performance.now(); await Promise.all([wait_(420), Promise.race([$('fi').decode().catch(() => 0), wait_(900)])]);
  enter(id, x, z); await wait_(Math.max(160, lama * 1000 - (performance.now() - t))); // a few frames are drawn behind the picture first
  $('f').classList.remove('on'); $('f').setAttribute('aria-hidden', 'true'); scene = 'play';
}
const packPictures = () => { for (const n of [...Object.values(TO_), 'adegan5', 'adegan6', 'adegan7', 'adegan8']) new Image().src = `assets/${n}.webp`; }; // fetched ahead, so no picture arrives late

// PROTOTYPE - NOT FOR PRODUCTION
// Going from one land to the next: the screen dims while the place is built, then the place itself is seen, live, with the Paladin and Kiru running along a root of light.
'use strict';
const TO_ = { padang: 'adegan0', hutan: 'tempat_hutan', rawa: 'tempat_rawa', puncak: 'pohon_jurus', tebing: 'adegan10', kawah: 'adegan11', kota: 'adegan12', dasar: 'adegan13', telaga: 'adegan13', tepihutan: 'sela_tepihutan', akarbasah: 'sela_akarbasah', lerengkering: 'sela_lerengkering', celahangus: 'sela_celahangus', jalantempa: 'sela_jalantempa', tanggaturun: 'sela_tanggaturun' };
const TIPS = [
  'Monster ikut bertambah kuat saat levelmu naik, dan makin jauh dari kampung makin kuat. Angka di atas kepalanya adalah levelnya.',
  'Api kecil di tanganmu mengecil lebih cepat kalau kamu berlari. Batu tinggi membuatnya kuat lagi.',
  'Tangan Tungku Tua yang tersangkut di tanah adalah saat terbaik untuk menyerang.',
  'Penjaga Bara meniru jurus yang sedang kamu bawa. Isi slot jurus menentukan lawanmu.',
  'Setiap tungku kota yang menyala menambah peluang tempaan di kedai Cerek.',
  'Angkat perisai tepat sebelum pukulan mendarat, dan musuh akan limbung.',
  'Api unggun memulihkan darah dan MP, dan menyimpan perjalanan. Di sana kamu juga bisa meracik.',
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
  const s = stage(); $('fn').textContent = LANDS[id].name; $('fn').append(Object.assign(document.createElement('small'), { textContent: `Monster level ${tingkat('', 0, id)}` })); $('ft').textContent = LANDS[id].sela ? LANDS[id].sub : TIPS[state.tip = ((state.tip ?? -1) + 1) % TIPS.length]; // the short roads are crossed too fast to read a tip
  strip($('fp'), pakaian, SH[badan()].b, [...Array(12)].map((_, i) => 'depan_lari' + i), 210, 206, dressed);
  strip($('fk'), lembar().im, lembar().b, larinya(), 210, 206, s + (state.w || '')); $('fk').parentNode.hidden = !state.f.kiru;
  const f = $('f'); f.classList.toggle('kiri', H.right < 0); f.classList.remove('on', 'jalan', 'tampak'); void f.offsetWidth; f.classList.add('on', 'jalan'); document.body.classList.add('pindah'); f.setAttribute('aria-hidden', 'false');
}
async function travel(id, x, z) {
  if (STILL) return enter(id, x, z); scene = 'fade'; joy.x = joy.y = joy.far = 0; const lama = LANDS[id].sela ? tune.jalan_sela : A && A.sela ? tune.jalan_lama * .75 : tune.jalan_lama; curtain(id); const t = performance.now(); await wait_(420);
  enter(id, x, z); sorot(); await gambar_(3); $('f').classList.add('tampak'); await wait_(180); KAM.a.x = H.x; KAM.a.z = H.z; KAM.a.d = 1; // the first frames are drawn in the dark: they are the slow ones
  await wait_(Math.max(LANDS[id].sela ? 700 : 1500, lama * 1000 - (performance.now() - t))); KAM.to = 0; document.body.classList.remove('pindah');
  $('f').classList.remove('on'); $('f').setAttribute('aria-hidden', 'true'); scene = 'play';
}
const gambar_ = n => Promise.race([new Promise(ok => { const f = () => n-- > 0 ? requestAnimationFrame(f) : ok(); f(); }), wait_(900)]);
function sorot() { // the camera begins deeper in the land and comes home to the hero
  const s = H.x > 0 ? -1 : 1, jauh = LANDS[state.area].sela ? 4 : 9; KAM.k = 0; kameraKe(Math.max(4 - A.w, Math.min(A.w - 4, H.x + s * jauh)), .9, H.z - 1, 1.22, 1.9); KAM.k = KAM.to = 1; KAM.obrol = 0;
}
const packPictures = () => { for (const n of [...new Set(Object.values(TO_))].filter(n => n.startsWith('adegan')).concat('adegan5', 'adegan6', 'adegan7', 'adegan8')) new Image().src = `assets/${n}.webp`; }; // fetched ahead, so no picture arrives late

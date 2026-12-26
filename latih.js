// PROTOTYPE - NOT FOR PRODUCTION
// Tiga Nyala: beside his lake Baraya teaches the fire in the chest to hold a sword with two hands.
// Break what cannot be cut, meet what is thrown, burn as high as it goes and let it out.
'use strict';
let LAT = null; const BATU_ = [[-4.2, 2.6], [4.4, 1.6], [0.6, 5.2]], NYALA_ = ['', 'Nyala pertama: Berat', 'Nyala kedua: Tepis', 'Nyala ketiga: Bara'];
const balikJob = () => { LAT = null; if (ksatria() && !state.f.jobbara) gantiJob('paladin'); }; // whoever leaves halfway is a Paladin again
const latihTuju = () => LAT.s === 1 ? `Pecahkan batu dengan tebasan berat (${LAT.n}/3)` : LAT.s === 2 ? `Tepis bola api Baraya (${LAT.n}/3)` : LAT.naik ? 'Sekarang lepaskan dengan tebasan berat' : 'Serang terus sampai Bara menyala, lalu lepaskan';
function mulaiLatih() {
  const s = Math.max(1, state.latih || 0), go = () => { gantiJob('bara'); H.hp = maxHp(); H.bara = 0; finish('kbamarah'); shake = .3; sfx('aum_tua'); later(1, () => latihTahap(s)); };
  if (s > 1) return talk([[BARAYA_, 'Kau kembali. Apinya juga. Kita lanjutkan dari tempat tadi.', 3]], go);
  talk([[BARAYA_, 'Ia sudah bicara, ya? Aku mendengarnya dari sini. Suaranya persis suaramu, tapi lebih tidak sabar.', 3], [HERO_, 'Ia ingin perisaiku diletakkan.'], [BARAYA_, 'Tentu. Perisai itu untuk menunggu. Ia dibuat dari orang yang maju lebih dulu.', 1], [BARAYA_, 'Kau tidak kehilangan apa-apa. Kau Paladin, dan kau juga ini. Ulurkan kedua tanganmu.'], ['', 'Dari telaga naik sebatang arang sepanjang badanmu. Di dalam retakannya, sesuatu bernapas.'], [BARAYA_, 'Tiga nyala. Kuajarkan satu per satu, pelan-pelan. Aku punya banyak waktu.', 3]], () => { state.latih = 1; give('bbarang'); save(); go(); });
}
function latihTahap(s) {
  latihBersih(); LAT = { s, n: 0, t: 1.2, L: [] }; state.latih = s; save(); banner(NYALA_[s], ['', 'Tahan serang sampai bilahnya menyala, lalu lepas', 'Tekan Tepis tepat sebelum apinya kena', 'Makin sering kena musuh, makin menyala'][s]);
  if (s === 1) { batuKawah(); for (const [x, z] of BATU_) { const g = new D3.Mesh(new D3.DodecahedronGeometry(.95, 1), M_.basal); g.scale.y = .9; g.position.set(x, -1.2, z); g.rotation.y = x; g.castShadow = true; WORLD.g.add(g); LAT.L.push({ x, z, g, u: 0 }); burst(x, .2, z, 24, AMBER, 3); } }
}
const latihBersih = () => { if (LAT) { for (const b of LAT.L) { b.g.removeFromParent(); b.g.geometry.dispose(); } LAT.L = []; } for (const f of FOES) if (f.latih) { burst(f.x, .7, f.z, 30, AMBER, 4); f.fig.hide(); f.fig.busy = 0; } FOES = FOES.filter(f => !f.latih); SHOT = SHOT.filter(q => q.mine); };
function latihKena(k, a, b, c) { // his blows report here while he is being taught
  if (!LAT) return; const L = LAT; if (L.s === 1 && k === 'berat') { for (const q of L.L) if (!q.off && Math.hypot(q.x - a, q.z - b) < tune.berat_luas + .6) { if (c < .6) { say(q.x, 2.4, q.z, 'Tahan lebih lama!', '#ffd9a0', 1); sfx('kena_batu'); continue; } q.off = 1; q.g.visible = false; L.n++; sfx('ledak'); sfx('kena_batu'); burst(q.x, .8, q.z, 60, '#8a6a5a', 6, { l: .9 }); burst(q.x, .8, q.z, 40, AMBER, 5); shake = .4; } if (L.n > 2) latihLulus([[BARAYA_, 'Nah. Batu itu lebih tua dari kampungmu, dan ia tidak marah.', 3], [BARAYA_, 'Pedang sebesar itu tidak bisa buru-buru. Tahan napasmu, lalu lepaskan.']]); }
  if (L.s === 2 && k === 'tepis') { L.n++; if (L.n > 2) latihLulus([[BARAYA_, 'Ha! Hampir kena alisku.', 3], [HERO_, 'Tanpa perisai rasanya seperti berdiri di tepi jurang.', 2], [BARAYA_, 'Bagus. Orang yang berdiri di tepi jurang tidak melamun.', 1]]); }
  if (L.s === 3 && k === 'ledak') { if (L.naik) { L.n = 1; latihLulus(null); } else say(H.x, 3, H.z, 'Belum menyala. Tunggu lebih panas!', '#ffd9a0', 1); }
}
function latihLulus(words) {
  const L = LAT, s = L.s; L.s = 9; H.safe = 3; SHOT = SHOT.filter(q => q.mine); sfx('quest'); later(.9, () => { latihBersih(); if (s < 3) { state.latih = s + 1; save(); return talk(words, () => latihTahap(s + 1)); } H.act = null; H.air = 0; later(.4, usaiLatih); });
}
function usaiLatih() {
  LAT = null; H.hp = maxHp(); talk([['', 'Apinya turun pelan-pelan, seperti binatang besar yang memutuskan untuk tidur di kakimu.'], [BARAYA_, 'Hangat, panas, menyala. Kalau menyala, kau juga ikut terbakar. Jangan lama-lama di sana.', 1], [HERO_, 'Rasanya ada dua orang yang bernapas.'], [BARAYA_, 'Kalian berdua boleh bergantian. Duduklah di api unggun mana saja, dan pilih siapa yang berdiri.', 3], [KIRU_, 'Piip!', 3]], () => { state.latih = 0; state.jp += 2; state.rest = ['telaga', 0, 7]; flag('jobbara'); sfx('fuse'); finish('kbamarah'); banner('Job baru: Ksatria Bara', 'Ganti job di api unggun, lewat Menu, Status'); later(3, () => banner(`${state.jp} poin jurus`, 'Pohon jurusnya masih kosong. Buka Menu, Jurus')); });
}
function latihStep(dt) {
  const L = LAT; if (!L) return; for (const b of L.L) { b.u = Math.min(1, b.u + dt * 1.6); b.g.position.y = -1.2 + 1.75 * b.u; const x = H.x - b.x, z = H.z - b.z, d = Math.hypot(x, z); if (!b.off && d < 1.25 && d > .01) { H.x = b.x + x / d * 1.25; H.z = b.z + z / d * 1.25; } if (!b.off && vr() < dt * 3) burst(b.x, .9, b.z, 1, AMBER, .5, { g: -1 }); }
  if (scene !== 'play') return; H.hp = Math.max(H.hp, maxHp() * .4); if (L.s === 1) { if (H.act === 'strike' && H.did && !L.w && L.L.some(b => !b.off && Math.hypot(b.x - H.x, b.z - H.z) < 2.6)) { L.w = 1; sfx('kena_batu'); say(H.x, 2.9, H.z, 'Tidak bergeming', '#d8cbb4'); } else if (H.act !== 'strike') L.w = 0; }
  if (L.s === 2 && (L.t -= dt) < 0) { L.t = 2.9; const x = H.x, z = H.z + 3.6, l = Math.hypot(x, z) || 1, v = 5.2; sfx('shot'); lamp(0, 2.4, -3.6, AMBER, 30, 10, .4); say(0, 3.6, -3.4, 'Siap...', '#ffd46a', 1); SHOT.push({ x: 0, z: -3.6, y: 2, vx: x / l * v, vz: z / l * v, t: 0, l: 4, n: maxHp() * .06, c: '#ffa040' }); }
  if (L.s === 3 && (L.t -= dt) < 0) { L.t = 1; const n = FOES.filter(f => f.latih && f.hp > 0).length; for (let i = n; i < 3; i++) putFoe('kadal', 0, 2.6, 1.1, { latih: 1 }); }
  if (L.s === 3) { H.diam = 0; if (H.bara >= tune.bara_nyala) L.naik = 1; } // no hurry: the heat waits for whoever is still learning
}
STORY2.push(['jobbara', 'Tiga Nyala: dua tangan di gagang pedang']);

// PROTOTYPE - NOT FOR PRODUCTION
// Three promises in the village once the towers burn: Bram's forge, Nira's soup without a name, Sura's silver prey
// (perak.js), the long table when all three are kept, and the page that looks ahead to Kawah Bara.
'use strict';
Object.assign(BARANG, {
  mata: { k: 'misi', n: 'Pecahan Mata Tombak', d: () => 'Besi biru yang patah enam puluh tahun lalu. Tepinya masih tajam.' },
  daun: { k: 'misi', n: 'Yang Hijau', d: () => 'Kiru menemukannya di padang. Nira sendiri tidak tahu namanya.' }, biji: { k: 'misi', n: 'Yang Keras', d: () => 'Kiru menemukannya di Hutan Kabut. Berbunyi kalau dikocok.' }, asin: { k: 'misi', n: 'Yang Asin', d: () => 'Kiru menemukannya di Rawa Spora, lalu bersin tiga kali.' },
  sup: { k: 'pakai', n: 'Sup Seruni', d: () => `Selama ${tune.sup_waktu} detik, jurus siap dua kali lebih cepat dan darah pulih ${pct(tune.sup_pulih)} tiap detik.`, use() { H.sup = tune.sup_waktu; burst(H.x, 1, H.z, 30, '#ffd98a', 2.6, { g: -2, l: 1 }); sfx('eat'); } },
  taringperak: { k: 'misi', n: 'Taring Perak', d: () => 'Dingin, dan lebih ringan dari dugaanmu. Bram bisa menempanya menjadi pedang.' },
  pedangperak: { k: 'senjata', n: 'Pedang Perak', d: () => 'Tidak bersuara saat ditarik. Kadang, di malam sunyi, ia terasa berat.', atk: () => tune.pperak_atk, mpt: () => tune.perak_mpt, wait: () => tune.pperak_wait, blade: [212, .16, 1.22], arc: [1.5, 1.9, 2.7] },
});
THINGS.tebing.push(['mata0', -14.2, 11.6], ['mata1', 15.2, -1], ['mata2', 25.4, 9.6]);
const pecahan = () => [0, 1, 2].filter(i => state.f['mata' + i]).length, laku3 = () => state.f.janji && state.f.resep && state.f.perak;
// How much a potion gives back: more once Nira cooks as her grandmother did
const pulihRamuan = () => tune.potion_heal + (state && state.f.resep ? tune.resep_heal : 0);
const ikuti = k => { state.titip = k; save(); };
// ---- a question with two answers -----------------------------------------------------------------------
let TANYA = null;
function pilih(q, opts) { TANYA = { opts, at: performance.now() }; scene = 'pilih'; $('pl').innerHTML = `<p>${q}</p>${opts.map((o, i) => `<button class="go" data-i="${i}"><b>${o[0]}</b><small>${o[1]}</small></button>`).join('')}`; $('pl').hidden = false; document.body.classList.add('milih'); sfx('quest'); }
function jawab(i) { if (!TANYA || !TANYA.opts[i] || !STILL && performance.now() - TANYA.at < 450) return; const f = TANYA.opts[i][2]; TANYA = null; $('pl').hidden = true; document.body.classList.remove('milih'); scene = 'play'; sfx('ui'); f(); }
// ---- Bram: the promise of his grandfather ---------------------------------------------------------------
function bramJanji() { // true when he had something new to say
  const f = state.f; if (!f.janji_) return talk([[BRAM_, 'Penjaga. Tolong lihat ini, dan bilang mataku tidak salah.', 1], ['', `Di ${f.palu1 ? 'gagang palu warisannya' : 'sisi landasannya'} ada cap kecil: matahari dengan satu sinar yang patah.`], [BRAM_, 'Cap kakekku. Tidak ada pandai besi lain yang memakainya.'], [LARAS_, 'Cap itu ada juga di tombakku.', 0], ['', 'Untuk sekali ini, Bram kehabisan kata-kata.'], [LARAS_, 'Mata tombak yang asli patah tiga di tebing, malam terakhir itu. Yang kupakai sekarang cuma pengganti.', 2], [BRAM_, 'Kakekku menjanjikan perbaikan seumur hidup untuk tombak itu. Gratis. Sampai tua ia mengomel karena tidak pernah ditagih.', 2], [BRAM_, 'Cari tiga pecahannya di Tebing Abu. Janji keluarga harus lunas.', 1]], () => { flag('janji_'); ikuti('bram'); banner('Janji Kakek', 'Cari tiga pecahan mata tombak di Tebing Abu'); }), 1;
  if (!f.janji && pecahan() > 2) return talk([[BRAM_, 'Tiga-tiganya. Lihat, capnya masih ada di pecahan terbesar.', 3], [BRAM_, 'Besi setua ini keras kepala. Aku memegang palu, kau membaca warnanya. Beri tanda tepat saat ia paling terang.', 1]], mulaiPalu), 1;
  if (!f.janji && !bramJanji.sudah) { bramJanji.sudah = 1; return talk([[BRAM_, `Pecahannya baru ${pecahan()} dari 3. Warnanya biru, jadi mudah dibedakan dari batu. Sementara itu, mau menempa?`]], () => kedai.open('tempa')), 1; } bramJanji.sudah = 0; return 0;
}
let PALU = null; const LANDASAN = [KAMPUNG.bram[0] + .27, KAMPUNG.bram[1] + .72];
function mulaiPalu() {
  const [x, z] = LANDASAN, h = near_(x + 1.35, z + .25, .2); H.x = h[0]; H.z = h[1]; H.right = -1; H.back = 0; H.act = null; H.vx = H.vz = 0; const p = PEOPLE.find(q => q.k === 'bram'); if (p) p.right = 1; joy.x = joy.y = joy.far = 0; for (const k in KEY) KEY[k] = 0; HERE = null; scene = 'palu'; document.body.classList.add('palu'); PALU = { n: 0, luput: 0, pas: 0, t: 0, T: tune.palu_lama, jeda: 1.5, kena: 0, kata: '', ok: 0 };
}
const landasan_ = () => PALU && PALU.at || LANDASAN;
function paluStep(dt) {
  const LANDASAN = landasan_();
  const P = PALU; if (!P || scene !== 'palu') return; P.kena = Math.max(0, P.kena - dt * 3.2); if (P.jeda > 0) { P.jeda -= dt; duetPalu(P); if (P.jeda <= 0 && P.n >= (P.perlu || tune.palu_perlu)) return selesaiPalu(); return; }
  if (P.irama && P.t < P.T && P.t + dt >= P.T) sfx('detak1'); P.t += dt; const k = Math.min(1, P.t / P.T); if (vr() < dt * 26 * k) burst(LANDASAN[0] + (vr() - .5) * .4, .95, LANDASAN[1] + .15, 1, k > .8 ? '#fff0b0' : '#ff8a35', .7, { g: -1.6, l: .8 }); if ((P.api = (P.api || 0) - dt) < 0) { P.api = .16; lamp(LANDASAN[0], .8, LANDASAN[1] + .6, k > .85 ? '#ffe2a0' : '#ff7a2a', 3 + k * k * 24, 6, .3); }
  if (P.t > P.T + longgar()) pukulan(0, 'Terlambat');
}
const longgar = () => tune.palu_pas * (PALU && PALU.luput > 4 ? 1.7 : 1); // the iron forgives a hand that keeps missing
function pukulPalu() { const P = PALU; if (!P || scene !== 'palu' || P.jeda > 0 || P.t < P.T * .2) return; const e = P.t - P.T, a = Math.abs(e), w = longgar(); pukulan(a < w ? a < w * .45 ? 2 : 1 : 0, e < 0 ? 'Terlalu cepat' : 'Terlambat'); }
function pukulan(ok, no) {
  const P = PALU, [x, z] = landasan_(); P.kena = 1; P.ok = ok; P.t = 0; P.jeda = .55; P.T = P.irama ? P.irama - .55 : tune.palu_lama * (1 - P.n * .045) * (.82 + rng() * .4);
  if (!ok) { P.luput++; P.n = Math.max(0, P.n - 1); P.kata = no; sfx('no'); burst(x, 1, z + .2, 8, '#8a7a70', 1.6); return; }
  P.n++; if (ok > 1) P.pas++; P.kata = ok > 1 ? 'Sempurna!' : 'Pas'; sfx(ok > 1 ? 'perfect' : 'hit'); sfx('heavy'); shake = Math.max(shake, ok > 1 ? .22 : .12); lamp(x, 1, z + .6, '#ffd890', 34, 8, .35); burst(x, 1, z + .2, ok > 1 ? 50 : 26, '#ffc060', 4.6, { l: .7, g: 6 }); if (P.n >= (P.perlu || tune.palu_perlu)) { P.jeda = 1.1; ringAt(x, z + .4, 5, 1, '#ffe2a0').soft = 1; flash(.5); }
}
function selesaiPalu() {
  const rapi = PALU.luput < 1, lalu = PALU.then; PALU = null; document.body.classList.remove('palu'); scene = 'play'; sfx('fuse'); if (lalu) return lalu(rapi);
  talk([['', 'Ketiga pecahan itu menyatu. Retakannya masih terlihat, seperti garis di telapak tangan.'], [LARAS_, 'Lebih ringan dari yang kuingat.', 3], [BRAM_, 'Dulu kau membawanya sendirian.'], ['', 'Bram mengusap cap di palunya, lama sekali.'], [BRAM_, 'Lunas, Kek.', 2], [LARAS_, 'Penjaga. Kalau kau terdesak di luar sana, aku akan datang. Itu janjiku sendiri.', 1], [BRAM_, rapi ? 'Tidak satu pun pukulanmu meleset! Ambil ini. Dan mulai sekarang aksesorimu juga bisa kutempa.' : 'Oh ya, dari tempaan tadi aku belajar satu trik. Mulai sekarang aksesorimu juga bisa kutempa.', 3]], () => { bagNow([['mata', 3]]); if (rapi) give('jimat', 2); state.jp++; flag('janji'); sfx('evolve'); banner('Janji Kakek lunas', rapi ? 'Aksesori bisa ditempa, 2 Jimat Tempa, 1 poin jurus' : 'Aksesori bisa ditempa, 1 poin jurus, Laras membantumu'); });
}
function besiDraw() { // the blade on the anvil, dull to white hot, and only while it is being struck
  besiZirah(); let q = WORLD.besi; if (!PALU || PALU.at || PALU.zirah) { if (q) q.visible = false; return; } if (!q) { q = WORLD.besi = new D3.Mesh(new D3.ConeGeometry(.13, .82, 4), new D3.MeshBasicMaterial({ color: '#333' })); q.rotation.set(0, 0, -Math.PI / 2); q.scale.z = .35; q.position.set(LANDASAN[0] + .06, .93, LANDASAN[1] + .05); A.g.add(q); }
  const P = PALU, k = P.jeda > 0 ? P.kena : Math.min(1, P.t / P.T), c = lin('#5a2016').lerp(lin('#ff6a1e'), Math.min(1, k * 1.5)).lerp(lin('#fff2b8'), Math.max(0, k - .6) * 2.2); q.visible = true; q.material.color.copy(c).multiplyScalar(.6 + k * 1.9);
}
function paluHud(u, W, S) { // the ring that closes in on the iron
  const P = PALU, LANDASAN = landasan_(); if (!P) return; const [x, y] = spot(LANDASAN[0], .95, LANDASAN[1]), r = 30 * u, k = Math.min(1.12, P.t / P.T), wait = P.jeda > 0; hx.lineCap = 'round';
  const ring = (R, w, c) => { hx.beginPath(); hx.arc(x, y, Math.max(2, R), 0, 7); hx.lineWidth = w; hx.strokeStyle = c; hx.stroke(); }; ring(r, 9 * u, '#160f0ac0'); ring(r, 5 * u, P.kena > .05 ? P.ok ? '#fff6d0' : '#ff7a5a' : '#ffd46a');
  if (!wait) { const near = Math.abs(P.t - P.T) < longgar(), R = r + Math.max(0, 1 - k) * 120 * u - Math.max(0, k - 1) * 60 * u; ring(R, 8 * u, '#160f0aa0'); ring(R, 4 * u, near ? '#ffffff' : `hsl(${18 + k * 26} 100% ${52 + k * 16}%)`); }
  if (P.kena > 0 && P.kata) ink(P.kata, x, y - r - 16 * u - (1 - P.kena) * 22 * u, 24 * u, P.ok ? '#ffe27a' : '#ff9a7a', Math.min(1, P.kena * 2));
  const n = P.perlu || tune.palu_perlu, g = 26 * u, y1 = S * (W > S ? .16 : .24); ink('Pukul saat kedua lingkaran bertemu', W / 2, y1, Math.min(22 * u, W * .05), '#ffe9b0'); for (let i = 0; i < n; i++) { hx.beginPath(); hx.arc(W / 2 + (i - (n - 1) / 2) * g, y1 + 24 * u, 8 * u, 0, 7); hx.fillStyle = i < P.n ? '#ffb347' : '#1a120ccc'; hx.fill(); hx.lineWidth = 2.5; hx.strokeStyle = '#ffd46a'; hx.stroke(); } ink(TOUCH_ ? 'Sentuh layar di mana saja' : 'Klik, J, atau Spasi', W / 2, y1 + 62 * u, Math.min(16 * u, W * .04), '#f4ead6');
}
// ---- Nira: a soup without a name ---------------------------------------------------------------------------
const BAU = { // where Kiru picks up the scent, where it ends; the riddle; the thing itself
  padang: { id: 'daun', at: [-13.2, 9.8], to: [-22.8, 10.6], t: 'Yang hijau tidur di kaki sumur, tapi tidak pernah minum.', d: 'Setangkai daun, dingin seperti batu sumur.' },
  hutan: { id: 'biji', at: [-19.4, 5.6], to: [-7.4, -3.6], t: 'Yang keras jatuh dari ranjang Ibu, setelah Ibu akhirnya tertidur.', d: 'Segenggam biji hitam. Kiru mengocoknya, lalu melompat kaget.' },
  rawa: { id: 'asin', at: [-12.8, -3.4], to: [-19.6, 10.4], t: 'Yang asin lahir di bawah lonceng terberat, setiap kali ia menangis.', d: 'Butiran bening yang berdenting pelan. Kiru menjilatnya, lalu menyesal.' },
}, BAU_ = Object.keys(BAU), dapat = () => BAU_.filter(a => state.f['bau_' + a]).length;
let ENDUS = null, CARI = 0; // the trail being followed; how long he has looked in vain here
function niraResep() {
  const f = state.f; if (!f.resep_) return talk([[NIRA_, 'Semua orang ingat lagi. Kakek bahkan ingat nama kambingnya yang dulu.', 0], [NIRA_, 'Aku masih tidak ingat nama nenekku.', 2], [HERO_, 'Apa yang masih kau ingat?', 0], [NIRA_, 'Bau supnya. Ia tidak pernah menulis resep, hanya teka-teki. Katanya, supaya kakiku belajar jalan dan hidungku belajar sabar.', 0], [NIRA_, 'Hidungku payah. Hidung Kiru tidak. Bawa ia ke tiga tempat dalam teka-teki ini, lalu ikuti ke mana ia pergi.', 1], [KIRU_, 'Piip!']], () => { flag('resep_'); ikuti('nira'); banner('Resep Tanpa Nama', 'Teka-tekinya tercatat di halaman Misi'); }), 1;
  if (!f.resep && dapat() > 2) return talk([[NIRA_, 'Tiga-tiganya. Aku tidak tahu apa namanya, tapi tanganku gemetar. Itu pertanda baik.', 2], [NIRA_, 'Sekarang urutannya. Nenek meninggalkan teka-teki juga untuk itu, tentu saja.', 1]], () => kedai.open('masak')), 1;
  if (!f.resep && !niraResep.sudah) { niraResep.sudah = 1; return talk([[NIRA_, `Baru ${dapat()} dari 3. Kalau bingung, berjalan-jalanlah di tempat yang disebut teka-tekinya. Kiru akan tahu lebih dulu darimu.`]], () => kedai.open('toko')), 1; } niraResep.sudah = 0; return 0;
}
function mulaiEndus() {
  const B = BAU[state.area], can = ground(), a = near_(...B.at, .4, can), b = near_(...B.to, .4, can), L = lorong(PET.x, PET.z, ...b), M = []; for (let i = 9; i < L.length - 6; i += 9) M.push(L[i]); M.push([b[0], b[1]]); ENDUS = { M, i: 0, t: 0, b, a }; PET.happy = 1.2; sfx('evolve'); say(PET.x, 1.8, PET.z, 'Piip! Piip!', '#9df2ff', 1); banner('Kiru mengendus sesuatu', 'Ikuti ke mana ia pergi');
}
function endusStep(dt) {
  const f = state.f, B = BAU[state.area]; if (!f.resep_ || !B || f['bau_' + state.area] || !f.kiru || scene !== 'play') return; const E = ENDUS;
  if (!E) { if (state.fight) return; CARI += dt; const d = Math.hypot(H.x - B.at[0], H.z - B.at[1]); if (d < 3.4) return mulaiEndus(); if ((endusStep.t = (endusStep.t || 0) - dt) < 0) { endusStep.t = 3.4; if (d < 11) { PET.happy = .7; say(PET.x, 1.7, PET.z, d < 7 ? 'Piip! Piip!' : 'Piip?', '#9df2ff'); } } return; }
  const m = E.M[E.i], last = E.i === E.M.length - 1, dp = Math.hypot(PET.x - m[0], PET.z - m[1]), dh = Math.hypot(H.x - m[0], H.z - m[1]); if ((E.t -= dt) < 0) { E.t = .8; ringAt(m[0], m[1], .8, .8, '#8ff2ff').soft = 1; burst(m[0], .1, m[1], 5, '#8ff2ff', .5, { g: -1.8, l: 1.2, s: 7 }); }
  if (!last && (dp < .7 && dh < 2.6 || dh < 1.1)) { E.i++; E.t = 0; sfx('pick'); } if (last && dp < .8) PET.happy = Math.max(PET.happy, .3);
}
function endusPet(dt) { // Kiru leads: he runs to the next mark and waits there. True while he does
  const E = ENDUS, P = PET; if (!E || state.fight || scene !== 'play' || P.act || Math.hypot(P.x - H.x, P.z - H.z) > 8.5) return 0; const m = E.M[E.i], dx = m[0] - P.x, dz = m[1] - P.z, l = Math.hypot(dx, dz); if (l < .45) { P.ph = 0; if (Math.abs(H.x - P.x) > .3) P.right = H.x > P.x ? 1 : -1; return 1; }
  const v = Math.min(5.4, 1.5 + l * 3), q = arah(P, m[0], m[1], v, dt, tune.kiru_loncat); if (!q) return 1; if (!slide(P, q[0] * v * dt, q[1] * v * dt) && !P.rute) { P.stuck = (P.stuck || 0) + dt; if (P.stuck > 1.2) { P.stuck = 0; P.x = m[0]; P.z = m[1]; unstick(P); } } else P.stuck = 0; if (Math.abs(dx) > .1) P.right = dx > 0 ? 1 : -1; P.ph += dt * (4.5 + v * 1.3); return 1;
}
function ambilBau() { const a = state.area, B = BAU[a]; ENDUS = null; CARI = 0; laku('ambil', PET.x); PET.happy = 1.6; give(B.id); flag('bau_' + a); sfx('chest'); burst(H.x, .6, H.z, 30, '#a8f0a0', 3); talk([['', B.d], [KIRU_, 'Piip.', 3]], () => banner(BARANG[B.id].n, dapat() > 2 ? 'Bawa semuanya ke Nira' : `Terkumpul ${dapat()} dari 3`)); }
// The pot: four things, one right order, told by the grandmother in her own way
const MASAK = { biji: ['Yang Keras', 'biji'], air: ['Air sumur', 'embun'], asin: ['Yang Asin', 'asin'], daun: ['Yang Hijau', 'daun'] }, URUT = ['biji', 'air', 'asin', 'daun']; let PANCI = [], ulas = '';
function kelirunya() { const P = PANCI, i = k => P.indexOf(k); return i('air') < i('biji') ? 'Bijinya lembek dan baunya seperti kaus kaki golem.' : i('asin') < i('air') ? 'Meletup! Alis Nira tinggal separuh.' : 'Daunnya menyerah dan berubah menjadi lumpur hijau.'; }
function pageMasak() {
  return `<div class="msk"><section><h3>Kata Nenek</h3><blockquote>Yang keras harus kering dulu. Jangan ada air yang mendahuluinya.</blockquote><blockquote>Yang asin larut di dalam air, bukan di wajan kosong.</blockquote><blockquote>Yang hijau cepat sedih. Masukkan saat semua sudah siap.</blockquote></section><section><div class="pn">${[0, 1, 2, 3].map(i => `<span>${PANCI[i] ? `<img class="pt" src="${ikon(MASAK[PANCI[i]][1])}" alt="">` : ''}<small>${PANCI[i] ? MASAK[PANCI[i]][0] : i + 1}</small></span>`).join('')}</div>${ulas ? `<p class="warn rs" role="status">${ulas}</p>` : `<p class="dim">Sentuh bahan sesuai urutan memasaknya.</p>`}<div class="bh">${Object.keys(MASAK).sort().map(k => `<button data-bahan="${k}" ${PANCI.includes(k) ? 'disabled' : ''}><img class="pt" src="${ikon(MASAK[k][1])}" alt=""><span>${MASAK[k][0]}</span></button>`).join('')}</div><div class="dua"><button class="q" data-kosong ${PANCI.length ? '' : 'disabled'}>Ulangi</button><button class="go" data-masak ${PANCI.length > 3 ? '' : 'disabled'}>Masak</button></div></section></div>`;
}
function masak() {
  if (PANCI.join() !== URUT.join()) { ulas = `${kelirunya()} Untung Nira membagi bahannya kecil-kecil. Coba lagi.`; PANCI = []; sfx('no'); return; } PANCI = []; ulas = ''; menu.close(); sfx('potion'); const [x, z] = KAMPUNG.nira; burst(x + 1.9, 1.2, z, 60, '#ffe2a0', 2.4, { g: -2, l: 1.8, s: 8 });
  talk([['', 'Uapnya naik pelan. Nira menghirupnya, lalu tidak bergerak.'], [NIRA_, '...Seruni.', 2], [NIRA_, 'Namanya Seruni. Ia memanggilku Kutu, dan selalu bilang matanya cuma kena asap.', 2], ['', 'Nira mengusap matanya.'], [HERO_, 'Kena asap?', 0], [NIRA_, 'Kena asap.', 3], [NIRA_, 'Ini, tiga mangkuk untukmu. Mulai sekarang ramuanku memakai caranya. Lebih manjur, dan sayangnya lebih enak.', 3]], () => { bagNow([['daun', 1], ['biji', 1], ['asin', 1]]); give('sup', 3); state.jp++; flag('resep'); sfx('evolve'); banner('Sup Seruni', `Ramuan kini memulihkan ${pct(pulihRamuan())} darah, dan 1 poin jurus`); });
}
// ---- all three are kept: a long table under the night sky -------------------------------------------------------
let JAMUAN = 0; const MEJA = [-.5, 9.6], KURSI = { kakek: [-2.75, -.72], laras: [-1.75, -.8], anak: [-.85, -.75], nira: [.1, -.8], sura: [1.15, -.8], bram: [2.35, -.75], petani: [-3.6, .15], penenun: [3.3, .1] };
function meja() { // built once, out of plain planks; it stands only that night
  if (WORLD.meja) return WORLD.meja; const G = new D3.Group(), wood = new D3.MeshLambertMaterial({ color: '#8a5a34', flatShading: true }), cloth = new D3.MeshLambertMaterial({ color: '#b5442f' }), clay = new D3.MeshLambertMaterial({ color: '#c98a52', flatShading: true }), crust = new D3.MeshLambertMaterial({ color: '#d99a45', flatShading: true }), iron = new D3.MeshLambertMaterial({ color: '#39363a' }), soup = glowM('#ffb648', .9), fire = glowM('#ffd27a', 2.2);
  const m = (g, c, x, y, z, sh = 1) => { const q = new D3.Mesh(g, c); q.position.set(x, y, z); q.castShadow = !!sh; q.receiveShadow = true; G.add(q); return q; };
  for (let i = 0; i < 3; i++) m(new D3.BoxGeometry(1.92, .09, .96), wood, -1.96 + i * 1.96, .74 + (i % 2) * .03, 0); m(new D3.BoxGeometry(5.6, .03, .42), cloth, 0, .815, 0); for (const x of [-2.6, -.9, .9, 2.6]) for (const z of [-.36, .36]) m(new D3.BoxGeometry(.1, .72, .1), wood, x, .36, z);
  for (const [i, x] of [-2.5, -1.7, -.95, .75, 1.55, 2.4].entries()) for (const z of [-.28, .3]) { if ((i + (z > 0)) % 4 === 3) { const b = m(new D3.IcosahedronGeometry(.13, 1), crust, x, .9, z); b.scale.set(1.35, .75, 1); continue; } m(new D3.CylinderGeometry(.13, .08, .1, 9), clay, x, .87, z); m(new D3.CircleGeometry(.1, 9), soup, x, .925, z, 0).rotation.x = -Math.PI / 2; }
  m(new D3.CylinderGeometry(.3, .22, .3, 12), iron, -.1, .97, 0); m(new D3.CircleGeometry(.26, 12), soup, -.1, 1.125, 0, 0).rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) m(new D3.CylinderGeometry(.06, .08, 2.7, 6), wood, s * 3.9, 1.35, -1.35); for (let i = 0; i < 13; i++) { const u = i / 12 * 2 - 1, y = 2.62 - (1 - u * u) * .55; if (i) { const c = m(new D3.CylinderGeometry(.012, .012, .68, 4), iron, (u - 1 / 12) * 3.9, y + (u > .08 ? -.03 : .03), -1.35, 0); c.rotation.z = Math.PI / 2 + (u - 1 / 12) * .3; } if (i % 2) m(new D3.OctahedronGeometry(.13), fire, u * 3.9, y - .16, -1.35, 0).scale.y = 1.3; }
  G.position.set(MEJA[0], 0, MEJA[1]); A.g.add(G); return WORLD.meja = G;
}
function kakekMakan() { talk([[KAKEK_, 'Bram tidak mengomel, Nira memakai panci besar, dan Sura pulang sebelum gelap. Tahu artinya apa?', 3], [HERO_, 'Kiamat?', 0], [KAKEK_, 'Makan malam!', 3], [KAKEK_, 'Duduklah bersama kami malam ini, Nak. Kawah itu masih ada besok pagi.', 0]], () => gelap(makanMalam)); }
function gelap(f) { if (STILL) return f(); scene = 'fade'; $('gl').hidden = false; void $('gl').offsetWidth; $('gl').classList.add('on'); setTimeout(() => { f(); setTimeout(() => { $('gl').classList.remove('on'); setTimeout(() => { $('gl').hidden = true; }, 700); }, 260); }, 700); }
function makanMalam() {
  JAMUAN = 1; H.hp = maxHp(); air(); meja().visible = true; for (const f of FOES) { f.fig.hide(); f.fig.busy = 0; } FOES = []; DROP = []; for (const p of PEOPLE) { const q = KURSI[p.k]; if (q) { p.x = p.tx = MEJA[0] + q[0]; p.z = p.tz = MEJA[1] + q[1]; p.wait = 99; p.ph = p.moving = 0; p.right = q[0] < 0 ? 1 : -1; } } H.x = MEJA[0] + .25; H.z = MEJA[1] + 2.35; H.back = 1; H.ph = 0; H.vx = H.vz = 0; PET.x = H.x - 1.25; PET.z = H.z - .1; PET.right = 1; PET.act = null; PET.ph = 0; look.set(H.x, 0, H.z - .8); quiet();
  const lepas = state.f.perak_lepas; talk([['', 'Malam itu meja terpanjang di kampung dikeluarkan. Ternyata itu tiga pintu yang disambung.'], [NIRA_, 'Sup Seruni. Satu orang satu mangkuk, jangan rebutan.', 3], [BRAM_, 'Siapa yang rebutan? Aku cuma memegang dua mangkuk.', 0], ['Anak', 'Kiru makan dari mangkukku! Kiru makan dari MANGKUKKU!', 1], [KIRU_, 'Piip.', 3], [KAKEK_, 'Dulu Kakak selalu duduk di sebelah kiriku.', 2], [LARAS_, 'Aku tahu. Karena itu aku duduk di sini.', 3],
    ...(lepas ? [['', 'Dari arah hutan terdengar satu lolongan panjang. Sura tidak mengambil busurnya.'], [SURA_, 'Ia cuma menyapa.', 3]] : [['', 'Hutan sunyi sekali. Sura menatap ke arahnya lama.'], [SURA_, 'Biasanya jam segini ia melolong.', 2]]), [HERO_, 'Besok aku turun ke Kawah Bara.', 0], ['', 'Tidak ada yang menjawab. Lalu Nira menuang satu mangkuk lagi.'], [NIRA_, 'Itu besok. Malam ini kau tambah.', 1]], gempa);
}
function gempa() { scene = 'fade'; shake = .7; sfx('slam'); sfx('roar'); burst(MEJA[0], 1, MEJA[1], 40, '#ffb060', 3); later(1.1, () => { shake = .6; sfx('slam'); }); later(2, () => talk([['', 'Semua sendok di meja bergetar. Sekali. Lalu sekali lagi, dengan jarak yang sama.'], [KAKEK_, 'Itu bukan gempa.', 1], [LARAS_, 'Bukan. Itu detak jantung.', 2]], () => tale(PENUTUP3, usaiMakan))); }
const PENUTUP3 = [
  [9, 'Sebelum fajar, seorang Paladin dan seekor makhluk biru menyeberangi jembatan. Malam itu tidak ada yang tidur di kampung.'],
  [10, 'Di dasar kawah, sesuatu yang jauh lebih tua dari ngengat memanggil satu nama. Nama kecil Laras, yang tidak pernah ia ceritakan kepada siapa pun.'],
  [10, 'Dan di bibir kawah sudah ada jejak sepatu zirah. Masih hangat. Ukurannya sama persis dengan milikmu.'],
  [10, 'Bab 2 berlanjut: Kawah Bara', 1],
];
function usaiMakan() { JAMUAN = 0; if (WORLD.meja) WORLD.meja.visible = false; flag('makan'); air(); populate(); H.back = 0; unstick(H); unstick(PET); state.rest = ['padang', H.x, H.z]; save(); showEnd(3); }
function jamuanDraw() { if (JAMUAN && (jamuanDraw.t = (jamuanDraw.t || 0) - 1) < 0) { jamuanDraw.t = 14; for (const [x, z, c] of [[-2, .8, '#ffb45a'], [2, .8, '#ffb45a'], [0, -1.1, '#ff9a4a']]) lamp(MEJA[0] + x, 1.7, MEJA[1] + z, c, 8.5, 8, 1.1); } }
// ---- friends who come when the fight is hard ----------------------------------------------------------------------
let KAWAN = null, jedaKawan = 6;
function kawanStep(dt) {
  const K = KAWAN; if (K) { K.t += dt; const T = .55; if (K.act === 'datang') { const u = Math.min(1, K.t / T); if (K.f.hp > 0 && u < .6) { K.x1 = K.f.x - K.s * .9; K.z1 = K.f.z + .1; } K.x = K.x0 + (K.x1 - K.x0) * u; K.z = K.z0 + (K.z1 - K.z0) * u; K.y = 5.5 * (1 - u) * (1 - u) + Math.sin(u * Math.PI) * 1.6; if (u >= 1) tiba(K); } else if (K.act === 'tiba') { if (K.t > .75) { K.act = 'pergi'; K.t = 0; } } else { const u = K.t / .5; K.x -= K.s * dt * 9; K.y = u * u * 5; if (u >= 1) { burst(K.x, K.y, K.z, 10, K.c, 2); K.fig.hide(); K.fig.busy = 0; KAWAN = null; } } return; }
  if (!state.f.janji && !state.f.perak_lepas || scene !== 'play' || UJI || !state.fight) return; jedaKawan -= dt; if (jedaKawan > 0) return; const f = aim(8); if (!f || f.k === 'perak') return; const L = []; if (state.f.janji && !PEOPLE.some(p => p.k === 'laras')) L.push('laras'); if (state.f.perak_lepas && state.f.perak) L.push('perak'); if (!L.length) { jedaKawan = 4; return; } const k = L[kawanStep.n = ((kawanStep.n ?? -1) + 1) % L.length], s = rng() < .5 ? 1 : -1; if (k === 'perak') siapPerak();
  KAWAN = { k, s, f, t: 0, act: 'datang', x0: f.x - s * 8, z0: f.z - 1.4, x1: f.x - s, z1: f.z, x: 0, z: 0, y: 5, fig: figure(k), c: k === 'laras' ? BEKU : '#e6eeff' }; KAWAN.x = KAWAN.x0; KAWAN.z = KAWAN.z0; if (k === 'perak') KAWAN.fig.big = 1.2; jedaKawan = tune.kawan_jeda; sfx(k === 'laras' ? 'swing' : 'roar'); say(H.x, 3, H.z, k === 'laras' ? 'Laras datang!' : 'Lolongan perak!', k === 'laras' ? '#a8ccff' : '#eef4ff', 1);
}
function tiba(K) { K.act = 'tiba'; K.t = 0; K.y = 0; sfx('slam'); shake = Math.max(shake, .3); lamp(K.x, 1.2, K.z + .5, K.c, 26, 9, .5); ringAt(K.x, K.z, 2.8, .4, K.c).soft = 1; burst(K.x, .2, K.z, 40, K.c, 4.6, { l: .8 }); for (const f of FOES) if (f.hp > 0 && f.in <= 0 && Math.hypot(f.x - K.x, f.z - K.z) < (K.k === 'laras' ? 2.9 : 1.9)) { damage(f, power() * (K.k === 'laras' ? tune.kawan_laras : tune.kawan_perak), K.x, K.z, 5, 1); if (K.k === 'perak' && f.hp > 0 && !KIND[f.k].boss) { f.act = 'daze'; f.dz = 2; f.t = 0; f.y = 0; if (f.ring) f.ring.dead = 1; } } }
function kawanDraw() { const K = KAWAN; if (!K) return; const r = (K.act === 'pergi' ? -K.s : K.s) > 0; K.fig.glow(.15, K.c); K.fig.show(K.k === 'laras' ? K.act === 'tiba' ? K.t < .4 ? 'laras9' : 'laras7' : 'laras8' : K.act === 'tiba' ? 'musuh_serang10' : 'musuh_serang9', K.x, K.y, K.z, !r, 0, .8); }
// ---- the bench that takes trinkets too, and the silver blade ----------------------------------------------------------
const PERAK_BAHAN = [['taring', 6], ['inti', 2]], PERAK_BIAYA = 160, bisaPerak = () => count('taringperak') && state.keping >= PERAK_BIAYA && PERAK_BAHAN.every(([k, n]) => count(k) >= n);
const kartuPerak = () => !count('taringperak') ? '' : `<div class="fg"><div class="it"><img class="pt" src="${ikon('pedangperak')}" alt=""><div><h2>Pedang Perak</h2><p class="dim">${effects('pedangperak').join(', ')}. Pasti berhasil.</p></div></div><div class="cs">${[['taringperak', 1], ...PERAK_BAHAN].map(([k, n]) => `<span class="${count(k) < n ? 'no' : ''}"><img class="pt" src="${ikon(k)}" alt="">${count(k)}/${n}<small>${BARANG[k].n}</small></span>`).join('')}<span class="${state.keping < PERAK_BIAYA ? 'no' : ''}"><img class="pt" src="${ikon('keping')}" alt="">${PERAK_BIAYA}<small>keping</small></span></div><button class="go" data-perak ${bisaPerak() ? '' : 'disabled'}>${bisaPerak() ? 'Tempa Pedang Perak' : 'Bahan belum cukup'}</button></div>`;
const titipan = {
  act(d) { // buttons on these pages; true when it was one of ours
    if (d.bahan) { if (PANCI.length < 4 && !PANCI.includes(d.bahan)) PANCI.push(d.bahan); ulas = ''; sfx('pick'); } else if ('kosong' in d) { PANCI = []; ulas = ''; sfx('ui'); } else if ('masak' in d) masak(); else if ('perak' in d) { if (bisaPerak()) { state.keping -= PERAK_BIAYA; bagNow([['taringperak', 1], ...PERAK_BAHAN]); give('pedangperak'); equip('pedangperak'); sfx('fuse'); menu.close(); banner('Pedang Perak', 'Sudah kamu genggam'); } } else if (d.titip) { ikuti(d.titip); sfx('ui'); } else return 0; return 1;
  },
  step(dt) { paluStep(dt); endusStep(dt); lacakStep(dt); kawanStep(dt); },
  draw(t, dt) { jamuanDraw(); besiDraw(); kawanDraw(); perakDraw(t, dt); },
  // Anything that was going on ends when he stands somewhere else
  reset() { zirahReset(); SENJA.r = SENJA.on = SENJA.giring = SENJA.beres = 0; SENJA.nyala = [0, 0, 0]; PALU = ENDUS = null; CARI = 0; JAMUAN = 0; TANYA = null; $('pl').hidden = true; document.body.classList.remove('palu', 'milih'); if (KAWAN) { KAWAN.fig.hide(); KAWAN.fig.busy = 0; KAWAN = null; } jedaKawan = 6; pudar(); SULUT = []; temuKembar.satu = 0; if (WORLD && WORLD.meja) WORLD.meja.visible = false; perakReset(); },
};
// ---- where to go for them, and what can be used -----------------------------------------------------------------------
const TIGA = { bram: ['janji_', 'janji'], nira: ['resep_', 'resep'], sura: ['perak_', 'perak'] };
function goalTitipan(P, W, thing) {
  const f = state.f, T = (x, z) => ({ at: 'tebing', x, z }); if (f.makan) return goalKawah(W); if (!f.pulang) return null; if (PALU) return ['Beri tanda saat besinya paling terang', null]; if (JAMUAN) return null; if (laku3()) return W('kakek', 'Semua janji sudah ditepati. Temui Kakek');
  const jalan_ = Object.keys(TIGA).filter(k => f[TIGA[k][0]] && !f[TIGA[k][1]]), k = BURU ? 'sura' : ENDUS ? 'nira' : jalan_.includes(state.titip) ? state.titip : jalan_[0]; if (!k) { const n = Object.keys(TIGA).find(q => !f[TIGA[q][1]]); return W(n, { bram: 'Bram menemukan sesuatu. Temui ia di tungkunya', nira: 'Nira melamun di kedainya. Ajak ia bicara', sura: 'Sura punya buruan yang tidak pernah ia ceritakan. Temui ia' }[n]); }
  if (k === 'bram') return pecahan() > 2 ? W('bram', 'Bawa pecahan mata tombak ke Bram') : [`Cari pecahan mata tombak yang berkilau biru (${pecahan()}/3)`, state.area === 'tebing' ? thing(T(0, 5), ['mata0', 'mata1', 'mata2']) : T(0, 5)];
  if (k === 'nira') { if (dapat() > 2) return W('nira', 'Bawa ketiga bahan ke dapur Nira'); if (ENDUS) { const m = ENDUS.M[ENDUS.i]; return ['Ikuti Kiru', { at: state.area, x: m[0], z: m[1] }]; } const a = BAU[state.area] && !f['bau_' + state.area] ? state.area : BAU_.find(q => !f['bau_' + q]), B = BAU[a]; return [`${B.t} (${dapat()}/3)`, a === state.area && CARI < tune.endus_sabar ? null : { at: a, x: B.at[0], z: B.at[1] }]; }
  return goalPerak(W);
}
function spotsTitipan(o) { if (ENDUS && ENDUS.i === ENDUS.M.length - 1) o.push([ENDUS.b[0], ENDUS.b[1], 1.7, 'Ambil', ambilBau]); spotsPerak(o); }
// True when this villager has something waiting for him in these stories
const adaTitip = k => { const f = state.f; return f.pulang && (k === 'bram' ? !f.janji_ || pecahan() > 2 && !f.janji : k === 'nira' ? !f.resep_ || dapat() > 2 && !f.resep : !f.perak_ || (f.perak_lepas || f.perak_kalah) && !f.perak); };
SIDE.push(
  { id: 'janji', on: 'janji_', i: 'mata', n: 'Janji Kakek', by: 'Bram', k: 'bram', d: () => pecahan() > 2 ? 'Bawa ketiga pecahan ke tungku Bram, lalu bantu ia menempanya.' : `Pecahan mata tombak di Tebing Abu: ${pecahan()} dari 3. Kilaunya biru.`, g: 'Aksesori bisa ditempa, Laras datang membantu, 1 poin jurus' },
  { id: 'resep', on: 'resep_', i: 'sup', n: 'Resep Tanpa Nama', by: 'Nira', k: 'nira', d: () => dapat() > 2 ? 'Semua bahan sudah ada. Masak bersama Nira di kedainya.' : `Kiru bisa mengendusnya kalau sudah dekat.${BAU_.map(a => `<br>${state.f['bau_' + a] ? 'Sudah: ' : ''}<i>${BAU[a].t}</i> (${LANDS[a].name})`).join('')}`, g: 'Ramuan lebih manjur, 3 Sup Seruni, 1 poin jurus' },
  { id: 'perak', on: 'perak_', i: 'taringperak', n: 'Pemburu Perak', by: 'Sura', k: 'sura', d: () => state.f.perak_lepas || state.f.perak_kalah ? 'Ceritakan semuanya kepada Sura di kampung.' : state.f.perak0 ? 'Hadapi Penerkam Perak di sarangnya di Hutan Kabut.' : 'Ikuti jejak perak dari api unggun Hutan Kabut. Jalan pelan, dan berhenti saat ia menoleh.', g: '120 keping, 1 poin jurus, dan sesuatu yang tergantung pilihanmu' },
);
STORY2.push(['janji', 'Mata tombak Laras utuh lagi'], ['resep', 'Nira mengingat Seruni'], ['perak', 'Sura berhenti mengejar'], ['makan', 'Makan malam di meja terpanjang']);
addEventListener('pointerdown', () => { if (scene === 'palu') pukulPalu(); });
addEventListener('keydown', e => { if (e.repeat) return; const k = e.key.toLowerCase(); if (scene === 'palu' && ('ej '.includes(k) || k === 'enter')) pukulPalu(); else if (scene === 'pilih' && /^[12]$/.test(k)) jawab(k - 1); });
$('pl').onclick = e => { const b = e.target.closest('button'); if (b) jawab(+b.dataset.i); };

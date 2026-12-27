// PROTOTYPE - NOT FOR PRODUCTION
// The people of Kota Senja, caught in the middle of one evening, and Wening, who was one evening late.
'use strict';
const WENING_ = 'Wening', RUMI_ = 'Rumi', DAMAR_ = 'Damar', RANU_ = 'Ranu', BANYU_ = 'Banyu'; Object.assign(ORANG, { [WENING_]: 'wening', [RUMI_]: 'rumi', [DAMAR_]: 'damar', [RANU_]: 'ranu', [BANYU_]: 'banyu', Tala: 'tala' });
// b: the bell that wakes them. beku: the picture they froze in
const WARGAS = {
  wening: { n: WENING_, s: 'wening', at: () => [-7, 1.7], k: .58 },
  damar: { n: DAMAR_, s: 'senja', b: 0, beku: 1, at: () => state.f.senjausai ? [-14.6, 7.4] : [-21.6, 7], k: .57 },
  banyu: { n: BANYU_, s: 'senja', b: 0, beku: 1, at: () => state.f.senjausai ? [-26, 3.4] : [-26.6, 3.4], k: .57 },
  rumi: { n: RUMI_, s: 'senja', b: 1, beku: 1, at: () => state.f.senjausai ? [-24.4, 3.2] : [11.2, 2.2], k: .57 },
  ranu: { n: RANU_, s: 'senja', b: 2, beku: 1, at: () => [21.4, 10.4], k: .57 },
};
const beku_ = p => !!(WARGAS[p.k] && p.k !== 'wening' && !cairDi(p.x, p.z)), bagian = () => ['jarum', 'bandul', 'gerigi'].filter(k => state.f[k]).length;
function wargaSenja() { // stand them where the evening has them
  if (state.area !== 'senja') return; for (const k in WARGAS) { const w = WARGAS[k], [x, z] = w.at(); PEOPLE.push({ k, x, z, tx: x, tz: z, right: k === 'banyu' && !state.f.senjausai || k === 'rumi' && state.f.senjausai ? -1 : 1, ph: 0, wait: 9, i: 0, o: vr() * 6, fig: figure(w.s) }); }
}
function posSenja(p, t) {
  const f = state.f, k = p.k, c = (t + p.o * 3) % 15, diam = [`${k}_diam${((t / 2.8 + p.o) * 8 | 0) % 8}`], satu = (i, lean) => [k + i, 0, lean]; if (beku_(p)) return satu(1);
  if (SAY && ORANG[SAY.lines[SAY.i][0]] === k) { const m = SAY.lines[SAY.i][2] || 0; return k === 'wening' ? satu(m === 2 ? 10 : 6) : k === 'ranu' && m ? diam : satu(3); }
  if (k === 'wening') { if (SENJA.giring || SERBU) return satu(9); if (f.senjausai) return c < 4 ? satu(10) : diam; return c < 5 ? satu(5) : c > 11 ? satu(8, Math.sin(t * 5) * .02) : diam; }
  if (k === 'damar') return !f.lampu3 || f.jarum ? c < 4 && f.senjausai ? satu(1) : diam : satu(2); if (k === 'rumi') return f.banyu1 && !f.bandul ? satu(2) : c < 4 && !f.senjausai ? satu(1) : diam;
  if (k === 'ranu') { if (f.gerigi) { if (vr() < .02) burst(p.x + .5, 2, p.z + .1, 1, '#ffe29a', .7, { g: -.9, l: 1.4 }); return satu(1, Math.sin(t * 2.2) * .035); } return f.ranu1 ? satu(2) : diam; } return f.senjausai ? c < 7 ? satu(1, Math.sin(t * 6) * .02) : diam : satu(2);
}
const SEJUK_ = new D3.Color('#7d9be6'), WAJAR_ = new D3.Color('#c9d2dc');
function ronaSenja(p) { p.fig.m.color.copy(beku_(p) ? SEJUK_ : WAJAR_); if (beku_(p)) p.fig.glow(.1, '#9fc8ff'); }
// ---- what they say ---------------------------------------------------------------------------------------------------
const PATUNG = {
  damar: 'Lelaki tua dengan galah lampu. Api di ujung galahnya juga membeku, bentuknya seperti daun kecil. Ia sedang menatap tiga lampu yang gelap.', rumi: 'Seorang perempuan mengulurkan roti ke arah jalan yang kosong. Salju menumpuk rapi di atas rotinya.',
  ranu: 'Pemuda dengan biola di bahunya. Matanya terpejam. Busurnya berhenti tepat sebelum nada pertama.', banyu: 'Pemuda bertas besar melambai ke arah kota. Kalau dilihat lama, lambaiannya terasa belum selesai.',
};
const upah = (n, f) => { flag(f); coins(n); gain(150 * A.wild / 9); sfx('quest'); shake = .12; H.hp = Math.min(maxHp(), H.hp + maxHp() * .3); };
const usaiBagian = (id, tambah) => { const n = bagian(); banner(BARANG[id].n, n > 2 ? 'Tiga bagian lengkap. Kembali ke Wening' : `${n} dari 3 bagian jam${tambah ? '. ' + tambah : ''}`); save(); };
function bicaraWening() {
  const f = state.f; if (!f.senja1) return talk([[WENING_, 'Empat ratus sebelas. Empat ratus dua belas. Tolong jangan bersuara dulu. ...Oh, sudah lupa sampai mana.', 0], [WENING_, 'Kau yang menyalakan suar itu? Wening. Penjaga jam. Satu-satunya yang masih bisa bergerak di kota ini, jadi maaf kalau aku terlalu banyak bicara.', 2], [HERO_, 'Mereka semua... masih hidup?'], [WENING_, 'Mereka baik-baik saja. Mereka hanya sedang berada di pukul enam kurang seperempat. Sudah lama sekali di sana.', 1], [WENING_, 'Jam ini harus diputar setiap sore. Suatu sore aku terlambat. Hanya satu sore.', 3], [WENING_, 'Loncengnya masih mau berbunyi sebentar, dan selama itu kota menghangat. Tapi jamnya tidak bisa menahannya. Tiga bagiannya kupinjamkan untuk pesta panen.', 0], [WENING_, 'Jarum panjang pada Damar, supaya digosok. Bandul pada Rumi. Gerigi kecil pada Ranu, entah untuk apa. Ketiganya membeku sambil memegangnya.', 2], [HERO_, 'Jadi bunyikan loncengnya, lalu tanyakan.'], [WENING_, 'Persis. Dan cepat-cepat. Mereka tidak tahu bahwa mereka pernah berhenti.', 1]], () => { flag('senja1'); banner('Bunyikan lonceng barat', 'Kota mencair selama loncengnya masih bergema'); });
  if (f.musimusai) return talk([[[WENING_, 'Tala mampir membawa daun. Katanya untuk jam. Kutaruh di angka enam, supaya sore tahu tempatnya.', 3]], [[WENING_, 'Burung itu lewat tepat di atas menara jam. Aku memutar jamnya sambil menangis. Tetap tepat waktu.', 2]], [[WENING_, 'Kau dengar? Itu suara talang air. Seribu hari salju, turun satu per satu.', 0]]][(state.wening = (state.wening || 0) + 1) % 3]);
  if (f.senjausai) return talk([[[WENING_, 'Kemarin aku memutar jam ini tepat waktu. Hari ini juga. Besok aku akan gugup sedikit, lalu memutarnya lagi.', 2]], [[WENING_, 'Tala ada di puncak Menara Musim. Kalau kau bertemu dengannya, jangan dimarahi. Beri tahu saja bahwa di sini sudah malam, dan tidak apa-apa.', 3]], [[WENING_, 'Malam pertama setelah sekian lama! Semua orang mengeluh mengantuk. Indah sekali.', 2]]][(state.wening = (state.wening || 0) + 1) % 3]);
  const n = bagian(); if (n < 3) return talk([[WENING_, n ? `${n} dari tiga. Aku tidak berani berharap, jadi aku menghitung saja.` : 'Lonceng kecil ada tiga: satu di barat, dua di seberang kanal. Jembatannya putus, tapi kanal beku bisa diinjak.', n ? 2 : 0], [WENING_, 'Pukul lagi loncengnya kalau ingin kota cepat membeku. Aku tahu, rasanya tidak sopan.', 0]]);
  talk(f.pasang ? [[WENING_, 'Bagian-bagiannya sudah di tempatnya. Kita coba sekali lagi?', 0]] : [[WENING_, 'Jarum. Bandul. Gerigi. Oh, kau membersihkannya juga.', 3], ['', 'Tangannya sudah tua, tapi tidak satu kali pun ragu. Tiga bunyi klik kecil, dan jam itu menarik napas.'], [WENING_, 'Sekali dentang penuh, dan sore itu akan selesai. Masalahnya, semua yang dingin di kota ini juga akan mendengarnya.', 1], [HERO_, 'Biar mereka datang ke kami.', 1], [KIRU_, 'Piip!', 2]], () => { if (!f.pasang) { bagNow([['jarumjam', 1], ['bandul', 1], ['gerigi', 1]]); flag('pasang'); sfx('chest'); } jagaJam(); });
}
function bicaraDamar() {
  const f = state.f; if (f.senjausai) return talk([[DAMAR_, ['Malam ini semua lampu menyala, dan aku duduk. Empat puluh tahun aku tidak pernah melihatnya sambil duduk.', 'Mulai besok anak-anak yang menyalakan. Aku hanya akan berdiri di belakang mereka dan bilang "sedikit ke kiri".'][(clock | 0) % 2]]]);
  if (!f.damar1) return talk([[DAMAR_, '...dan itulah sebabnya sumbu tidak boleh dipotong miring. Eh. Kau siapa? Anak tadi ke mana?'], [HERO_, 'Penjaga. Wening butuh jarum panjangnya kembali.'], [DAMAR_, 'Sudah kugosok, sudah mengilap. Tapi lihat itu. Tiga lampuku gelap. Malam ini malam terakhirku menyalakan lampu kota, dan tiga di antaranya gelap.', 1], [DAMAR_, 'Lututku tidak mau diajak berlari lagi. Ambil apiku. Nyalakan ketiganya selagi loncengnya masih berbunyi, dan jarum itu milikmu.']], () => { flag('damar1'); sfx('fuse'); banner('Lampu terakhir Damar', 'Nyalakan tiga lampu dalam satu dentang'); });
  if (!f.lampu3) return talk([[DAMAR_, 'Timur menara, barat menara, dan yang di dekat gerbang. Apinya hanya hidup selama kota ini hangat.']]);
  if (!f.jarum) return talk([['', 'Damar berdiri lama sekali memandangi ketiganya.'], [DAMAR_, 'Kau tahu, orang mengira pekerjaan ini soal api. Bukan. Ini soal pulang. Orang harus bisa melihat jalan pulang.', 1], [DAMAR_, 'Kukira aku akan sedih malam ini. Ternyata tidak. Sudah waktunya orang lain belajar jatuh dari tangga itu.'], [DAMAR_, 'Ini jarumnya. Bilang pada Wening, menitnya sudah kubersihkan. Semuanya.']], () => { give('jarumjam'); upah(260, 'jarum'); usaiBagian('jarumjam'); });
  return talk([[DAMAR_, 'Sudah cukup terang untukku.']]);
}
function bicaraRumi() {
  const f = state.f; if (f.senjausai) return talk([[RUMI_, 'Ia masih berangkat besok pagi. Tapi sekarang ia berangkat dengan perut kenyang, dan aku sudah melambai lebih dulu.']]);
  if (!f.rumi1) return talk([[RUMI_, 'Roti hangat! Dua keping, atau satu keping kalau kau kelihatan lapar. Kau kelihatan sangat lapar.'], [HERO_, 'Wening menanyakan bandul jamnya.'], [RUMI_, 'Bandul? Oh. Kupeluk dari tadi, ya. Aku kalau sedang marah memang memeluk benda.', 1], [RUMI_, 'Anakku, Banyu, berangkat merantau malam ini. Kami bertengkar. Kubilang, pergi saja sana. Lalu ia benar-benar pergi.', 1], [RUMI_, 'Ia pasti di gerbang barat, pura-pura membetulkan tali sepatu. Tolong bawakan roti ini. Selagi masih hangat.']], () => { flag('rumi1'); give('rotibanyu'); sfx('pick'); banner('Roti untuk Banyu', 'Bawa ke gerbang barat, di seberang kanal'); });
  if (!f.banyu1) return talk([[RUMI_, 'Gerbang barat. Tasnya besar sekali, tidak mungkin terlewat.']]);
  if (!f.bandul) return talk([[HERO_, 'Dari Banyu. Katanya, rotinya kurang asin.'], ['', 'Rumi memandangi bekas gigitan itu. Bahunya mulai bergetar, dan baru setelah beberapa saat ketahuan bahwa ia tertawa.', 0], [RUMI_, 'Waktu ia kecil dan malu mengucapkan sayang, ia selalu bilang: Bu, rotinya kurang asin. Lalu minta tambah.', 1], [RUMI_, 'Kalau begitu ia akan baik-baik saja. Aku juga. Ini bandulnya. Tanganku sekarang butuh kosong, untuk melambai.', 1]], () => { bagNow([['suratbanyu', 1]]); give('bandul'); upah(260, 'bandul'); usaiBagian('bandul'); });
  return talk([[RUMI_, 'Kalau kau melewati gerbang barat lagi, bilang syalnya jangan dilepas. Tidak, jangan bilang. Biar ia kedinginan sedikit, lalu ingat ibunya.']]);
}
function bicaraBanyu() {
  const f = state.f; if (f.senjausai) return talk([[BANYU_, 'Besok pagi aku berangkat. Ke selatan, melihat laut. Ibu bilang laut itu cuma sup yang lupa diangkat.']]);
  if (f.rumi1 && !f.banyu1) return talk([[BANYU_, 'Aku tidak menunggu siapa-siapa. Aku hanya membetulkan tali sepatu.'], [HERO_, 'Dari ibumu.'], ['', 'Banyu memegang roti itu dengan dua tangan. Ia menggigitnya sekali, lalu mengunyah lama sekali.'], [BANYU_, 'Bilang ke Ibu, rotinya kurang asin.', 1], [HERO_, 'Hanya itu?'], [BANYU_, 'Ibu pasti mengerti. Bawa sisanya, biar ia lihat aku memakannya.']], () => { bagNow([['rotibanyu', 1]]); give('suratbanyu'); flag('banyu1'); sfx('quest'); banner('Kurang asin', 'Kembalilah ke Rumi di seberang kanal'); });
  return talk([[BANYU_, f.banyu1 ? 'Kalau ia menangis, bilang aku juga. Eh, jangan. Bilang saja aku kelilipan.' : 'Malam ini aku merantau. Aku hanya berdiri di sini sebentar. Mungkin ada yang mau bilang hati-hati.', 1]]);
}
function bicaraRanu() {
  const f = state.f; if (f.senjausai) return talk([[RANU_, 'Tadi malam aku memainkan empat lagu. Yang ketiga salah semua, dan mereka tetap berdansa!']]);
  if (!f.ranu1) return talk([[RANU_, 'Tunggu, tunggu, belum siap. Aku main setelah hitungan ketiga. Satu. Dua. Dua setengah.', 1], [HERO_, 'Wening mencari gerigi kecil.'], [RANU_, 'Ini? Kalau diputar di dekat telinga, nadanya pas dengan senar keduaku. Kupakai untuk menyetem. Sebenarnya, kupakai supaya tidak perlu mulai.'], [RANU_, 'Aku belum pernah main di depan orang. Dan sekarang ada yang berdiri di belakang panggung. Besar. Ia ikut mendengarkan sejak tadi.', 1], ['', 'Salju di samping panggung bangkit. Lalu terus bangkit.']], () => { flag('ranu1'); shake = .5; sfx('roar'); penjagaTua(); banner('Penjaga Tua', 'Kulitnya hanya bisa dilukai selagi kota hangat'); });
  if (!f.tuakalah) return talk([[RANU_, 'Ia masih di sana! Selama dingin, tidak ada yang mempan padanya!', 1]]);
  if (!f.gerigi) return talk([[RANU_, 'Kau berdiri di depan benda itu dan tidak lari.', 1], [HERO_, 'Aku takut juga. Aku hanya mulai duluan.'], ['', 'Ranu tertawa pendek. Lalu ia meletakkan gerigi itu di tanganmu, dan mengangkat biolanya sebelum sempat berpikir.'], ['', 'Nada pertamanya sumbang. Nada keduanya tidak.'], [RANU_, 'Ambil geriginya. Aku sudah mulai, jadi sudah tidak perlu alasan.']], () => { give('gerigi'); upah(260, 'gerigi'); usaiBagian('gerigi'); });
  return talk([[RANU_, 'Jangan ditanya sekarang, nanti aku ingat bahwa aku gugup.', 1]]);
}
const BICARA_ = { wening: bicaraWening, damar: bicaraDamar, rumi: bicaraRumi, banyu: bicaraBanyu, ranu: bicaraRanu };
function loncengPertama() { talk([['', 'Bunyinya merambat seperti air hangat. Di mana pun ia lewat, salju lenyap, dan jendela-jendela menyala.'], [DAMAR_, '...jadi yang penting sumbunya, bukan apinya. Kalau miring...'], [HERO_, 'Mereka melanjutkan kalimatnya.'], [KIRU_, 'Piip?', 1]], () => banner('Kota mencair', 'Tapi kanal juga ikut mencair. Lihat jam kecil di atas kepalamu')); }
// ---- three lamps in one breath of the bell -------------------------------------------------------------------------------
SENJA.nyala = [0, 0, 0]; const lampuNyala = i => !!(state.f.senjausai || state.f.lampu3 || SENJA.nyala[i]);
function sulutLampu(i) {
  const [x, z] = LANDS.senja.lampu[i]; if (!cairDi(x, z)) return talk([['', 'Kaca lampunya tertutup es, dan sumbunya beku. Harus dinyalakan selagi kota hangat.']]); laku('lentera', x); SENJA.nyala[i] = 1; sfx('fuse'); lamp(x, 2.4, z + .6, '#ffb450', 24, 8, .9); burst(x, 2.4, z + .2, 40, '#ffc060', 3, { g: -1 }); const n = SENJA.nyala.filter(Boolean).length; say(x, 3.6, z, `Lampu ${n} dari 3`, '#ffd98a', 1);
  if (n < 3) { const T = [['pencuri', 'landak'], ['pencuri', 'penggali']][n - 1], j = [0, 1, 2].filter(q => !SENJA.nyala[q]).sort((a, b) => Math.abs(LANDS.senja.lampu[a][0] - H.x) - Math.abs(LANDS.senja.lampu[b][0] - H.x))[0], [a, b] = LANDS.senja.lampu[j]; for (const k of T) putFoe(k, a, b + 1, A.wild * tune.lampu_kuat); return; }
  flag('lampu3'); flash(.4); shake = .2; sfx('evolve'); later(.8, () => banner('Tiga lampu menyala', 'Bicaralah dengan Damar')); save();
}
// ---- the old guard by the stage -----------------------------------------------------------------------------------------------
function penjagaTua() { const q = putFoe('bekuan', 18, 9.4, A.wild * 1.04, { penjaga: 1 }); q.max = Math.round(q.max * tune.penjagatua_hp); q.hp = Math.round(q.max * (state.tuaLuka || 1)); /* his wounds stay when the hero falls */ q.fig.big = 1.42; q.cair = 0; ringAt(q.x, q.z, 5, 1, PUTIH).soft = 1; }
// ---- the last defence, while the evening swings to and fro --------------------------------------------------------------------
function jagaJam() { const [x, z] = LANDS.senja.menara; SENJA.on = 0; SENJA.giring = 1; SENJA.t = 1; sfx('heavy'); serbu('Jaga menara jam', x, z + 8, [['landak', 'penggali', 'pencuri'], ['bekuan', 'landak', 'penggali'], ['bekuan', 'bekuan', 'pencuri', 'landak']], A.wild * tune.jam_kuat, usaiSenja); }
function usaiSenja() {
  PACE = 9; SENJA.giring = 0; SENJA.beres = 1; H.hp = maxHp(); for (const q of FOES) if (!q.dead) { q.fig.hide(); q.fig.busy = 0; q.gone = 1; } FOES = FOES.filter(q => !q.gone);
  later(1, () => momenDentang(() => { SENJA.r = Math.max(SENJA.r, .2); flag('senjausai'); SENJA.on = 0; gather_(); state.jp++; coins(520); gain(320 * A.wild / 9); state.rest = ['senja', -8.6, 5]; save(); menangkan(); later(1.4, () => showEnd(8)); }));
}
// ---- the next step, what can be used here, what begins by being somewhere -----------------------------------------------------------
let tujuS = ''; const sisiL = z => z + (z > 5 ? -1 : 1.1); // the side of a bell where one stands
function arahS(k, teks, x, z, cair, lewat = '') { // the way there: a bell first when they sleep, the cold first when water lies between
  const S = (a, b) => ({ at: 'senja', x: a, z: b }), L = LANDS.senja.lonceng, barat = H.x < 5, di = x < 5, dekat = (w, a) => L.map((q, i) => [q, i]).filter(q => (q[1] === 0) === w).sort((p, q) => Math.abs(p[0][0] - a) - Math.abs(q[0][0] - a))[0][0]; if (state.area !== 'senja') return [teks, S(x, z)];
  if (barat !== di && !state.f.senjausai) { if (SENJA.on) { const q = dekat(barat, H.x); return ['Redam loncengnya supaya kanal bisa diseberangi', S(q[0], sisiL(q[1]))]; } return [teks, S(x, z)]; } if (cair && !SENJA.on && !cairDi(x, z)) { const q = dekat(di, x); return [lewat || 'Bunyikan lonceng terdekat, lalu ' + teks[0].toLowerCase() + teks.slice(1), S(q[0], sisiL(q[1]))]; } return [teks, S(x, z)];
}
function goalSenja() {
  const f = state.f, W = k => WARGAS[k].at(), n = `(${bagian()}/3 bagian)`; if (f.senjausai) return goalMenara(); if (!f.senja0) return ['Masuk ke Kota Senja lewat gerbang di ujung timur lembah', { at: 'senja', x: -27, z: 5 }]; if (!f.senja1) return ['Temui satu-satunya orang yang bergerak', { at: 'senja', x: -7, z: 2.4 }]; const [bx, bz] = LANDS.senja.lonceng[0]; if (!f.lonceng1) return ['Bunyikan lonceng barat', { at: 'senja', x: bx, z: sisiL(bz) }];
  if (SERBU || SENJA.giring || SENJA.beres) return null; if (bagian() > 2) return arahS('w', f.pasang ? 'Jaga menara jam bersama Wening' : 'Bawa ketiga bagian ke Wening', -7, 2.4, 0); const T = [];
  if (!f.jarum) { if (!f.damar1) T.push(['d', 'Bicara dengan Damar', ...W('damar'), 1]); else if (f.lampu3) T.push(['d', 'Ambil jarum panjang dari Damar', ...W('damar'), 1]); else { const i = [0, 1, 2].filter(i => !SENJA.nyala[i]).sort((a, b) => Math.abs(LANDS.senja.lampu[a][0] - H.x) - Math.abs(LANDS.senja.lampu[b][0] - H.x))[0] ?? 0, q = LANDS.senja.lampu[i]; T.push(['d', `Nyalakan tiga lampu dalam satu dentang (${SENJA.nyala.filter(Boolean).length}/3 lampu)`, q[0], q[1] - .4, 1]); } }
  if (!f.bandul) T.push(!f.rumi1 ? ['r', 'Bicara dengan Rumi, si pembuat roti', ...W('rumi'), 1] : !f.banyu1 ? ['r', 'Antar roti ke Banyu di gerbang barat', ...W('banyu'), 1] : ['r', 'Kembali ke Rumi', ...W('rumi'), 1]);
  if (!f.gerigi) { const q = FOES.find(q => q.penjaga && !q.dead); T.push(!f.ranu1 ? ['g', 'Bicara dengan Ranu di panggung', ...W('ranu'), 1] : !f.tuakalah ? ['g', 'Kalahkan Penjaga Tua selagi kota hangat', q ? q.x : 18, q ? q.z : 9.4, 1] : ['g', 'Ambil gerigi dari Ranu', ...W('ranu'), 1]); }
  const jauh = q => Math.hypot(q[2] - H.x, q[3] - H.z) + ((q[2] < 5) !== (H.x < 5) ? 9 : 0) - (q[0] === tujuS ? 7 : 0) - (q[0] === 'g' && f.ranu1 && !f.tuakalah && H.x > 9 ? 30 : 0); T.sort((a, b) => jauh(a) - jauh(b)); tujuS = T[0][0]; const [t, q] = arahS(...T[0]); return [/\(/.test(t) ? t : `${t} ${n}`, q];
}
function spotsSenja(o) {
  const f = state.f; if (state.area === 'lembah' && f.lembahusai && !SERBU) o.push([27.4, 5, 2, 'Masuk', keKota]); if (state.area !== 'senja') return; o.push([FIRE.senja[0], FIRE.senja[1] - 1.2, 1.9, 'Istirahat', rest]); if (SERBU || SENJA.giring || SENJA.beres && !f.senjausai) return; if (!f.senjausai && f.senja1) A.lonceng.forEach(([x, z], i) => (SENJA.on ? SENJA.lalu < 2.5 : SENJA.r > 0) || o.push([x, sisiL(z), 1.8, SENJA.on ? 'Redam' : 'Bunyikan', () => bunyikan(i)]));
  if (f.damar1 && !f.lampu3) A.lampu.forEach(([x, z], i) => { if (!SENJA.nyala[i]) o.push([x, z + (z > 5 ? -.7 : .8), 1.6, 'Nyalakan', () => sulutLampu(i)]); }); if (!cairDi(26.8, -1.9)) o.push([26.8, -.9, 1.6, 'Periksa', () => talk([['', 'Gerbang halaman ini tersumbat es setebal lengan. Ada peti di dalamnya. Mungkin terbuka selagi kota hangat.']])]); if (!f.senjausai) o.push([27.4, 5, 1.4, 'Periksa', () => talk([['', 'Gerbang timur. Terkunci, dan jalannya hilang di dalam salju.']])]);
}
function titikWarga(o, p) { if (SENJA.giring || SENJA.beres && !state.f.senjausai) return; const w = WARGAS[p.k]; o.push([p.x, p.z + .55, 1.8, beku_(p) ? 'Periksa' : 'Bicara', beku_(p) ? () => talk([['', PATUNG[p.k]]]) : BICARA_[p.k]]); return w; }
function langkahSenja() {
  const f = state.f; if (!f.senja0) { flag('senja0'); momenKota(() => banner('Kota Senja', 'Cari suara yang menghitung di alun-alun menara jam')); return 1; }
  if (f.ranu1 && !f.tuakalah) { const q = FOES.find(q => q.penjaga); if (!q && H.x > 12 && !state.fight) { penjagaTua(); return 1; } if (q && q.hp <= 0) { flag('tuakalah'); shake = .5; sfx('es_pecah'); coins(140); later(1, () => banner('Penjaga Tua tumbang', 'Bicaralah dengan Ranu selagi kota hangat')); save(); return 1; } }
  return 0;
}
const BAB3_ = ['senja0', 'senja1', 'jarum', 'bandul', 'gerigi', 'senjausai']; STORY2.push(['senja0', 'Masuk ke kota yang berhenti di satu sore'], ['senja1', 'Wening masih menghitung'], ['jarum', 'Lampu terakhir Damar, dan jarum panjang'], ['bandul', 'Roti yang kurang asin, dan bandul jam'], ['gerigi', 'Ranu memainkan nada pertama, dan gerigi kecil'], ['senjausai', 'Pukul enam kurang empat belas']); BAB3_.unshift('sarung', 'lembah0', 'suar0', 'suar1', 'suar2', 'lembahusai');
TITIK.lembah = [LANDS.lembah.exits[0], { to: 'loronggerbang', titik: { x: 27.2, z: 5 }, when: () => state.f.lembahusai }];

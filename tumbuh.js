// PROTOTYPE - NOT FOR PRODUCTION
// How Kiru grows: sari that has to be shared with the potions, two trials played as Kiru, three grown forms, and what only a small one can do.
'use strict';
const WUJUD = { // each has its own pictures in assets/wujud.png
  taring: { n: 'Taring', i: 'terkam', s: 'Penyerang', why: 'Kamu paling sering menyerang.', d: () => `Menggigit ${tune.taring_kali + 1} kali beruntun, dan mengacaukan serangan monster kecil.`, c: '#ff9a5a' },
  perisai: { n: 'Perisai', i: 'tahan', s: 'Pelindung', why: 'Kamu paling sering menangkis.', d: () => `Memancing monster menjauh darimu, dan menahan satu pukulan setiap ${tune.tameng_wait} detik.`, c: '#ffd46a' },
  embun: { n: 'Embun', i: 'embun', s: 'Penyembuh', why: 'Kamu paling sering memulihkan diri.', d: () => `Memulihkan ${String(+(tune.embun_pulih * 100).toFixed(1)).replace('.', ',')}% darahmu tiap detik di dekatnya, dan lebih banyak saat kamu sekarat.`, c: '#8ff5cf' },
};
const usia = () => stage() === 2 && state.w ? WUJUD[state.w].n : AGE[stage()];
// ---- older journeys: a Kiru that has already grown stays grown -------------------------------------------------
function dewasakan(s) {
  if (s.biasa) return s; const e = s.es || 0, u = e >= 36 ? 2 : e >= 9 ? 1 : 0, T = tune.teen_at, D = tune.adult_at;
  return Object.assign(s, { u, lulus: u, es: u > 1 ? D : u ? Math.round(T + (e - 9) / 27 * (D - T) * .6) : Math.round(e / 9 * T * .5), sari: s.sari || 0, w: null, biasa: { taring: 0, perisai: 0, embun: 0 }, harta: {} });
}
const biasa = (k, n) => { state.biasa[k] += n; };
const saran = () => Object.keys(WUJUD).reduce((a, b) => state.biasa[b] > state.biasa[a] ? b : a);
// ---- feeding -------------------------------------------------------------------------------------------------
const kurang = () => state.u > 1 ? 0 : Math.max(0, (state.u ? tune.adult_at : tune.teen_at) - state.es);
const kenyang = () => !!state.f.kiru && state.u < 2 && !kurang(), lolos = () => state.lulus > state.u;
const bolehUji = () => kenyang() && !lolos() && (state.u ? !!state.f.half2 : wardsLit() > 0);
const dekatApi = () => { const q = state.area !== 'puncak' && (state.area === 'telaga' ? state.f.tua && [-4.6, 7.9] : FIRE[state.area]); return !!q && Math.hypot(q[0] - H.x, q[1] - H.z) < 3.4; };
function kumpul(n = 1) { // sari goes into the pouch; what becomes of it is for the player to say
  state.sari = Math.min(999, state.sari + n); H.hp = Math.min(maxHp(), H.hp + tune.orb_heal * n * (1 + worn('orb'))); sfx('pick');
}
function hadiah(o, x, z) { // o: sari, keping, and things by name
  const L = []; for (const k in o) { if (k === 'sari') { kumpul(o[k]); L.push(`${o[k]} sari`); } else if (k === 'keping') L.push(`${coins(o[k])} keping`); else { give(k, o[k]); L.push(`${o[k]} ${BARANG[k].n}`); } } sfx('chest'); burst(x, .7, z, 50, '#ffe08a', 4, { l: .9 }); return L.join(', ').replace(/, ([^,]*)$/, ' dan $1');
}
function besarkan(w) { // one step in age, or another form
  state.u = Math.min(2, state.u + (w && state.u === 2 ? 0 : 1)); if (state.u === 2) { state.w = w || null; state.es = tune.adult_at; } bulu(); PET.grow = 1.5; PET.act = null; PET.y = 0; PET.seri = 0; sfx('evolve'); ringAt(PET.x, PET.z, 2.6, .9, state.w ? WUJUD[state.w].c : '#7feaff').soft = 1; burst(PET.x, .8, PET.z, 80, state.w ? WUJUD[state.w].c : '#9df5ff', 4.6, { l: 1.1, g: 3 }); lamp(PET.x, 1.2, PET.z + .8, state.w ? WUJUD[state.w].c : ICE_, 24, 8, 1.4);
  banner(state.w ? `Kiru dewasa: ${WUJUD[state.w].n}` : `Kiru tumbuh: ${AGE[state.u]}`, state.w ? `${WUJUD[state.w].s} yang setia` : 'Gigitannya jauh lebih kuat'); save();
}
// ---- the pictures of each form ------------------------------------------------------------------------------------
const lembar = () => stage() === 2 && state.w ? SH.wujud : SH.kiru; // the sheet he is drawn from now
const larinya = () => [0, 1, 2, 3].map(i => stage() === 2 && state.w ? state.w + (4 + i) : 'kiru_lari' + (stage() * 4 + i));
const mukaKiru = () => stage() === 2 && state.w ? ['wujud', state.w + '_muka'] : (n => [SHEETS.wajah[n] ? 'wajah' : 'potret', n])('kiru' + (stage() ? stage() + 1 : 0));
function bulu() { if (!KIRU) return; const q = lembar(); KIRU.b = q.b; KIRU.w = q.w; KIRU.h = q.h; KIRU.m.map = KIRU.m.emissiveMap = KIRU.a.material.map = KIRU.c.material.map = q.map; }
function gaya(w) { // a grown form has poses of its own; w is its name
  const P = PET, n = P.sakit > 0 ? 3 : P.howl > 0 ? w === 'perisai' ? P.howl > .3 ? 2 : 1 : 10 : P.tahan > 0 ? 1 : P.act === 'leap' ? P.t < .16 ? 8 : w === 'taring' && P.seri > 0 && P.t > .55 ? 2 : 9 : P.y > .05 ? 9 : P.happy > 0 || clock - P.since > 3.5 && !P.obat ? 11 : P.ph ? 4 + (P.ph | 0) % 4 : P.obat > 0 ? 1 : -1; return n < 0 ? `${w}_diam${(clock / 1.7 * 8 | 0) % 8}` : w + n;
}
// ---- what each form does in a fight -----------------------------------------------------------------------------------
const wujud = k => stage() === 2 && state.w === k;
function aksi(dt) {
  const P = PET; P.tmg = Math.max(0, (P.tmg || 0) - dt); for (const k of ['sakit', 'tahan', 'obat']) P[k] = Math.max(0, (P[k] || 0) - dt); if (H.hp <= 0 || scene !== 'play') return;
  if (wujud('perisai')) { P.pancing = (P.pancing ?? 2) - dt; if (P.pancing <= 0) { const L = FOES.filter(f => f.on && f.hp > 0 && f.in <= 0 && !KIND[f.k].boss && dist(f, P) < tune.pancing_luas); if (L.length) { P.pancing = tune.pancing_wait; for (const f of L) if (!f.act || f.act === 'warn') { f.act = null; if (f.ring) f.ring.dead = 1; f.pancing = tune.pancing_lama; f.idle = 0; } P.howl = .5; P.act = null; P.y = 0; sfx('kiru_lolong', P); ringAt(P.x, P.z, tune.pancing_luas, .5, WUJUD.perisai.c).soft = 1; say(P.x, 2.3, P.z, 'Ke sini!', WUJUD.perisai.c, 1); } } }
  if (wujud('embun') && dist(P, H) < 7 && H.hp < maxHp()) { const low = H.hp < maxHp() * .35; P.obat = .4; H.hp = Math.min(maxHp(), H.hp + maxHp() * tune.embun_pulih * (low ? 2 : 1) * dt); if (vr() < dt * (low ? 26 : 12)) { const p = vr(); burst(P.x + (H.x - P.x) * p, .9 + Math.sin(p * 3.14) * .7, P.z + (H.z - P.z) * p, 1, WUJUD.embun.c, .3, { g: -.8, l: .8, s: 6 }); } }
}
const ganggu = f => { if (wujud('taring') && f.act === 'warn' && !KIND[f.k].big && !KIND[f.k].boss) { f.act = null; f.wait = .6; if (f.ring) f.ring.dead = 1; } }; // his bite spoils the blow a small foe was winding up for
function lured(f, dt, go) { // a foe that has turned on Kiru
  f.pancing -= dt; const x = PET.x - f.x, z = PET.z - f.z, l = Math.hypot(x, z) || 1; if (Math.abs(x) > .2) f.right = x > 0 ? 1 : -1; if (l > KIND[f.k].r + .9) return go(x / l, z / l, f.k === 'golem' ? 1.3 : 2.4, PET.x, PET.z); f.cakar = (f.cakar || .3) - dt; if (f.cakar <= 0) { f.cakar = 1; PET.sakit = .2; KIRU.kick(f.right * 1.6, -.9); burst(PET.x, .9, PET.z + .1, 7, WUJUD.perisai.c, 2.4); sfx('block'); }
}
function tameng(x, z) { // Kiru takes a blow that was meant for the Paladin
  const P = PET; if (!wujud('perisai') || P.tmg > 0 || P.act || P.howl > 0 || dist(P, H) > 5.5) return 0; P.tmg = tune.tameng_wait; const l = Math.hypot(x - H.x, z - H.z) || 1, a = H.x + (x - H.x) / l * .9, b = H.z + (z - H.z) / l * .8; burst(P.x, .8, P.z, 10, WUJUD.perisai.c, 2); if (free3(a, b)) { P.x = a; P.z = b; } P.right = x > P.x ? 1 : -1; P.tahan = .6; H.safe = .45; sfx('perfect'); shake = Math.max(shake, .14); KIRU.kick(-P.right * 2.4, -1.2); say(P.x, 2.4, P.z, 'Kiru menahannya!', WUJUD.perisai.c, 1); ringAt(P.x, P.z, 1.8, .35, WUJUD.perisai.c).soft = 1; burst(P.x, 1, P.z + .1, 26, '#fff0b8', 4.2); return 1;
}
// ---- what a small Kiru can do: narrow gaps, and a nose for buried things ---------------------------------------------------
const LIANG = { padang: [[-18, -.5], [20, 10]], hutan: [[-3, 10.6], [25.5, 14]], rawa: [[18, 10], [-8, 11]] }, TANAM = { padang: [[-24, 8.6], [10.6, 5.6]], hutan: [[-9, 7.2], [-2.6, 1.6]], rawa: [[-22, 9.6], [12.6, 1.6]] };
const ISI = { padang_l0: { sari: 5, keping: 25 }, padang_l1: { sari: 5, taring: 2 }, hutan_l0: { sari: 6, embun: 2 }, hutan_l1: { sari: 6, getah: 4 }, rawa_l0: { sari: 7, inti: 2 }, rawa_l1: { sari: 7, jimat: 1 }, padang_t0: { sari: 2, keping: 20 }, padang_t1: { sari: 2, duri: 2 }, hutan_t0: { sari: 3, keping: 30 }, hutan_t1: { sari: 3, ramuan: 1 }, rawa_t0: { sari: 4, keping: 40 }, rawa_t1: { sari: 4, inti: 1 } };
const liangSisa = () => Object.keys(ISI).filter(k => k.includes('_l') && state.harta[k] !== 2).length;
function setLiang(S) { // low holes between old stones, each beside a place where one can stand
  const can = ground(), eye = glowM('#8ff2ff', 1.5), id = state.area, out = { L: [], T: (TANAM[id] || []).map(([x, z], i) => [...near_(x, z, .4, can), `${id}_t${i}`]) };
  const batu = M_.stone.clone(), gelap = new D3.MeshBasicMaterial({ color: '#04070a' }), rune = glowM('#4fd8ea', 1.1), kaki = (x, z) => can(x, z) && can(x, z + .9) && can(x, z + 1.5);
  batu.emissive.set('#ffffff'); batu.emissiveMap = batu.map; batu.emissiveIntensity = .22;
  for (const [i, q] of (LIANG[id] || []).entries()) { // two standing stones, a cap, darkness between them
    const [x, z] = near_(q[0], q[1], .95, kaki), g = new D3.Group(); g.position.set(x, 0, z - .1); box(g, -.72, .5, 0, .46, 1.05, .7, batu, { rz: .07, ry: .1 }); box(g, .74, .46, .03, .5, .98, .66, batu, { rz: -.09, ry: -.12 }); box(g, .02, 1.16, .04, 2.1, .4, .92, batu, { rz: i ? .05 : -.045 }); boulder(g, -1.15, .14, .25, .26, i + 3); boulder(g, 1.2, .12, .3, .22, i + 6);
    const d = new D3.Mesh(new D3.PlaneGeometry(1.04, 1), gelap); d.position.set(0, .5, .16); const e = new D3.Mesh(new D3.OctahedronGeometry(.075), eye), r = new D3.Group(); e.position.set(.05, .36, .3); for (const [a, b, w, h, t] of [[-.5, 0, .3, .05, .8], [-.36, 0, .3, .05, -.8], [.05, .02, .2, .2, .785], [.5, 0, .3, .05, .8], [.64, 0, .3, .05, -.8]]) { const m = new D3.Mesh(new D3.PlaneGeometry(w, h), rune); m.position.set(a, 1.16 + b, .52); m.rotation.z = t; r.add(m); }
    r.userData.live = e.userData.live = 1; g.add(d, e, r); S.add(g); SOLID.push([x, z - .15, 1.35, .6]); out.L.push({ x, z, id: `${id}_l${i}`, e, r });
  }
  return out;
}
function masuk(q) { // through the gap and out again
  if (!state.f.kiru) return talk([['', 'Celah di antara batu tua. Terlalu sempit untuk zirahmu.']]); if (state.area === 'dasar') return celahBa(q); if (state.u) return talk([['', 'Kiru menjulurkan kepala ke celah itu, lalu menatapmu. Bahunya sudah terlalu lebar.']]); PET.masuk = { t: 0, q }; PET.act = null; PET.hop = null; PET.y = 0; HERE = null;
}
function gali(id, x, z) { laku('ambil', x); state.harta[id] = 2; banner('Harta terpendam', hadiah(ISI[id], x, z)); save(); }
function kecilStep(dt) { // true while Kiru is busy in a gap
  const P = PET, m = P.masuk; if (m) { m.t += dt; const q = m.q, z = q.z + .75; if (m.t < 1.1 && Math.hypot(P.x - q.x, P.z - z) > .15) { const k = Math.min(1, dt * 6); if (Math.abs(q.x - P.x) > .1) P.right = q.x > P.x ? 1 : -1; P.x += (q.x - P.x) * k; P.z += (z - P.z) * k; P.ph += dt * 10; } else { P.ph = 0; m.in = 1; if (vr() < dt * 9) burst(q.x, .3, q.z + .6, 1, '#8ff2ff', 1, { g: -1 }); if (m.t > 2.5) { P.masuk = null; P.happy = 1; if (state.area === 'dasar') { dapatBa(q); return 1; } state.harta[q.id] = 2; const w = hadiah(ISI[q.id], q.x, q.z + .7); if (!liangSisa()) { state.jp++; banner('Semua celah sudah dijelajahi', `Kiru membawa ${w}, dan kamu mendapat 1 poin jurus`); } else banner('Kiru keluar dari celah', `Ia membawa ${w}`); save(); } } return 1; }
  if (state.u < 2 && scene === 'play' && !state.fight && (P.cium = (P.cium || 0) - dt) < 0 && WORLD.kecil) { P.cium = .5; for (const [x, z, id] of WORLD.kecil.T) if (!state.harta[id] && Math.hypot(x - H.x, z - H.z) < tune.cium_luas) { state.harta[id] = 1; P.happy = 1.4; sfx('evolve'); say(P.x, 1.8, P.z, 'Piip! Piip!', '#9df2ff', 1); banner('Kiru mencium sesuatu', 'Gali di tempat tanah berkilau'); save(); break; } }
  return 0;
}
function kecilSpots(o) {
  const W = WORLD.kecil; if (!W || SERBU) return; for (const q of W.L) if (state.harta[q.id] !== 2) o.push([q.x, q.z + .8, 1.6, state.f.kiru && (!state.u || state.area === 'dasar' && ingat() > 2) ? 'Suruh Kiru masuk' : 'Periksa', () => masuk(q)]); for (const [x, z, id] of W.T) if (state.harta[id] === 1) o.push([x, z, 1.4, 'Gali', () => gali(id, x, z)]);
  if (state.area === 'hutan' && bolehUji()) LANDS.hutan.wards.forEach(([x, z], i) => { if (state.f['ward' + i]) o.push([x, z + 1.2, 1.9, 'Ujian Kiru', () => tawar(i)]); });
}
function kecilDraw(t) { const W = WORLD.kecil; if (!W) return; for (const q of W.L) { const on = state.harta[q.id] !== 2; q.e.visible = q.r.visible = on; q.e.scale.setScalar(.7 + .5 * Math.abs(Math.sin(t * 1.7 + q.x))); } for (const [x, z, id] of W.T) if (state.harta[id] === 1 && vr() < .2) burst(x + (vr() - .5) * .7, .08, z + (vr() - .5) * .4, 1, '#ffe08a', .6, { g: -1.6, l: 1.1 }); }
// ---- the trials: for a while the player is Kiru --------------------------------------------------------------------------------
let UJI = null; const JAGA = [['beetle', 'beetle'], ['beetle', 'prowler', 'beetle'], ['prowler', 'beetle', 'beetle', 'prowler'], ['beetle', 'prowler', 'beetle', 'prowler', 'beetle']];
function tawar(i) {
  const [x, z] = LANDS.hutan.wards[i]; if (FOES.some(q => !q.dead && Math.hypot(q.x - x, q.z - z) < 6)) return talk([['', 'Masih ada monster di sekitar pelita. Kalahkan dulu mereka.']]);
  if (!state.u) return talk([['', 'Bayangan berkumpul di tepi cahaya pelita. Kiru berdiri di depanmu, bulunya tegak.'], [KIRU_, 'Piip!', 1], [HERO_, 'Kau mau menjaganya sendirian? Baiklah. Aku tidak akan melangkah, apa pun yang terjadi.', 1]], () => mulaiUji('jaga', i));
  talk([['', 'Pelita meredup sekejap. Kabut terakhir di hutan ini turun, tebal seperti wol basah.'], [HERO_, 'Kiru? Kiru! Aku tidak bisa melihatmu!', 2], ['', 'Saat cahaya kembali, hanya ada Kiru. Dan jejak kaki yang menghilang ke dalam kabut.']], () => mulaiUji('cari', i));
}
function lorong(x0, z0, x1, z1) { // the way on foot from one place to another
  const G = .4, K = (i, j) => i * 1000 + j, a = [Math.round(x0 / G), Math.round(z0 / G)], b = [Math.round(x1 / G), Math.round(z1 / G)], from = new Map([[K(...a), null]]), o = [a]; let e = null; for (let q = 0; q < o.length; q++) { const [i, j] = o[q]; if (Math.abs(i - b[0]) + Math.abs(j - b[1]) < 3) { e = o[q]; break; } for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = K(i + u, j + v); if (from.has(k) || !free3((i + u) * G, (j + v) * G) || !free3((i + u / 2) * G, (j + v / 2) * G)) continue; from.set(k, [i, j]); o.push([i + u, j + v]); } } const P = []; while (e) { P.push([e[0] * G, e[1] * G]); e = from.get(K(...e)); } return P.reverse();
}
function bayang(k, x, z, hp, o = {}) { const f = spawn(k, { x, z, near: .01 }, -1, 0); Object.assign(f, { x, z, uji: 1, on: 1, wave: 1, hp, max: hp, in: .7, wait: .5, cross: 0 }, o); f.fig.m.color.set('#4a3f8c'); burst(x, .6, z, 16, '#8a6cff', 2.6); return f; }
// The second trial goes by way of another place, so that it is a real walk
function mulaiUji(k, i) {
  const can = ground(), [x, z] = LANDS.hutan.wards[i], P = PET; for (const f of FOES) f.fig.hide(); UJI = { k, i, x, z, t: 0, simpan: FOES, lama: [H.x, H.z], api: tune.uji_api + Math.min(3, state.gagal || 0), most: tune.uji_api + Math.min(3, state.gagal || 0), hati: tune.uji_hati, n: -1, jeda: 1.2, cium: 0 }; FOES = []; SHOT = []; RING = []; DROP = []; const s = near_(x + .2, z + 1.9, .4, can); Object.assign(P, { x: s[0], z: s[1], act: null, y: 0, ph: 0, hop: null, howl: 0, giant: 0, masuk: null, loncat: null, rute: null, kena: 0, lari: 0, siap: 0, aman: 0, mx: 1, mz: 0 }); H.act = null; H.vx = H.vz = H.kx = H.kz = H.y = 0; H.air = 0; H.back = 0;
  if (k === 'jaga') { const h = near_(x + (x > 0 ? -4.6 : 4.6), z + 3.4, .4, can); H.x = h[0]; H.z = h[1]; H.right = x > H.x ? 1 : -1; WORLD.wards[i].on(1); banner('Jaga pelitanya', 'Sekarang kamu adalah Kiru'); }
  else { const Q = [...LANDS.hutan.wards.filter((_, j) => j !== i).map(w => [w[0], w[1] + 2.2]), [23.4, 6.4]].map(([a, b]) => { const h = near_(a, b, .5, can); return { h, L: lorong(s[0], s[1], h[0], h[1]) }; }); let best = null; for (const v of Q) for (const e of Q) if (v !== e && v.L.every(q => Math.hypot(q[0] - e.h[0], q[1] - e.h[1]) > 8)) { const L = [...v.L, ...lorong(v.h[0], v.h[1], e.h[0], e.h[1])]; if (!best || L.length > best.L.length) best = { h: e.h, L }; } best = best || Q.reduce((a, b) => b.L.length > a.L.length ? b : a); UJI.jalan = best.L; H.x = best.h[0]; H.z = best.h[1]; UJI.jejak = []; for (let j = 14; j < best.L.length - 8; j += 14) UJI.jejak.push(best.L[j]); UJI.n = 0; UJI.jejak.forEach(([a, b], j) => { if (j % 2) { const q = near_(a + (j % 4 > 1 ? 1.8 : -1.8), b + 1.2, .4, can); bayang(j % 4 > 1 ? 'prowler' : 'beetle', q[0], q[1], j % 4 > 1 ? 3 : 2, { tidur: 1, hx: q[0], hz: q[1] }); } }); for (const a of [-1.9, 1.9]) { const q = near_(H.x + a, H.z + .5, .3, can); bayang('prowler', q[0], q[1], 3, { tidur: 1, akhir: 1, hx: q[0], hz: q[1] }); } banner('Temukan Paladin', 'Sekarang kamu adalah Kiru'); }
  document.body.classList.add('uji'); tombol(); sfx('roar'); scene = 'play'; look.x = P.x;
}
const tombol = () => { for (const [b, a, c, n, m] of [['s', ksatria() ? 'bbarang' : 'kuat', 'terkam', 'Serang', 'Gigit'], ['g', ksatria() ? 'kbtepis' : 'tahan', 'ikat', ksatria() ? 'Tepis' : 'Tangkis', 'Endus']]) { $(b).style.setProperty('--i', `url(${ikon(UJI ? c : a)})`); $(b).setAttribute('aria-label', UJI ? m : n); } };
function lepasUji() { // the wood is as it was
  if (!UJI) return; for (const f of FOES) { f.fig.hide(); f.fig.busy = 0; } FOES = UJI.simpan; const [x, z] = UJI.lama; H.x = x; H.z = z; H.safe = 1; PET.x = x - H.right; PET.z = z + .4; PET.act = null; PET.y = PET.kena = PET.lari = 0; unstick(PET); UJI = null; document.body.classList.remove('uji'); tombol(); look.x = x; look.z = z - .8;
}
function tutupUji(ok) {
  const k = UJI.k, i = UJI.i; if (!ok) { state.gagal = (state.gagal || 0) + 1; sfx('die'); return talk([['', k === 'jaga' ? 'Api pelita tinggal setitik biru. Kau melangkah masuk, dan bayangan itu mundur.' : 'Kabut menutup.'], [HERO_, 'Tidak apa-apa. Lain kali.', 1], [KIRU_, 'Piip...', 1]], () => { lepasUji(); banner('Belum berhasil', k === 'jaga' ? 'Coba lagi kapan saja. Apinya akan lebih tahan' : 'Coba lagi kapan saja'); }); }
  sfx('fuse'); PET.happy = 1.2; state.lulus = state.u + 1; state.gagal = 0; save(); talk(k === 'jaga' ? [['', 'Bayangan terakhir pecah menjadi embun. Di belakang Kiru, pelita itu masih menyala.'], [HERO_, 'Sendirian. Kau melakukannya sendirian.', 3], [KIRU_, 'Piip!', 1]] : [[KIRU_, 'Auuu!'], [HERO_, 'Kau menemukanku. Di kabut setebal ini, kau menemukanku.', 3], ['', 'Kiru menggigit ujung jubahmu dan menuntunmu pulang, selangkah demi selangkah, sampai pelita itu terlihat lagi.']], () => { lepasUji(); const w = WORLD.wards[i]; ringAt(w.x, w.z, 6, 1.1, '#7feaff').soft = 1; burst(PET.x, .8, PET.z, 60, '#9df5ff', 4); kedai.open('kiru'); });
}
function tepi(U, a) { // the edge of the light, with nothing between there and the lamp
  for (let r = 6.4; r > 3; r -= .7) for (let i = 0; i < 24; i++) { const b = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .26, x = Math.cos(b), z = Math.sin(b) * .8; let ok = 1; for (let q = r; q > 2.4 && ok; q -= .25) ok = free3(U.x + x * q, U.z + z * q); if (ok) return [U.x + x * r, U.z + z * r]; } return near_(U.x, U.z + 3, .3, ground());
}
function gigit() {
  const P = PET; if (P.act || P.kena > 0 || P.siap > 0) return; let f = null, bd = 2.9; for (const q of FOES) if (q.hp > 0 && q.in <= 0) { const d = dist(P, q); if (d < bd) { bd = d; f = q; } } const x = f ? f.x - P.x : P.mx, z = f ? f.z - P.z : P.mz, l = Math.hypot(x, z) || 1; P.act = 'leap'; P.t = 0; P.did = 0; P.f = f; P.bx = x / l; P.bz = z / l; P.v = f ? Math.min(7, Math.max(0, l - .7) / .26) : 5; if (Math.abs(x) > .1) P.right = x > 0 ? 1 : -1; sfx('swing');
}
function endus() { const U = UJI; if (U.k !== 'cari' || U.cium > .4 || PET.kena > 0) return; U.cium = 2.2; sfx('pick'); say(PET.x, 1.8, PET.z, 'Endus, endus', '#9df2ff'); }
function tekan(a) { if (a === 'strike') gigit(); else if (a === 'dodge' || a === 'jump') { const P = PET; if (P.lari > 0 || P.jl > 0 || P.kena > 0) return; P.act = null; P.y = 0; P.lari = .26; P.jl = .75; P.aman = .34; sfx('dodge'); burst(P.x, .1, P.z, 7, '#b9a878', 1.5, { g: 3 }); } else endus(); }
function ujiPet(dt) {
  const P = PET; for (const k of ['siap', 'jl', 'aman', 'lari', 'kena', 'happy']) if (P[k] > 0) P[k] = Math.max(0, P[k] - dt); if (P.grow > 0) P.grow -= dt; if (scene !== 'play') { P.ph = 0; return; }
  if (P.kena > 0) { slide(P, P.kx * dt, P.kz * dt); P.kx *= 1 - dt * 5; P.kz *= 1 - dt * 5; P.ph = 0; P.act = null; P.y = Math.max(0, Math.sin(P.kena / .5 * 3.14) * .3); return; } if (KEY.l || KEY.tangkis) endus();
  if (P.act === 'leap') { P.t += dt / .3; if (P.t < .85) slide(P, P.bx * P.v * dt, P.bz * P.v * dt); P.y = Math.sin(Math.min(1, P.t) * Math.PI) * .45; if (!P.did && P.t > .5) { P.did = 1; for (const f of FOES) if (f.hp > 0 && f.in <= 0 && dist(P, f) < 1.05 + KIND[f.k].r * .6) { f.hp--; f.flash = 1; f.tidur = 0; f.cross = 3.4; if (f.act === 'warn') { f.act = null; f.wait = .7; } f.kx = P.bx * 5; f.kz = P.bz * 5; sfx('hit'); stop = .04; burst(f.x, .9, f.z, 12, '#9df2ff', 3.4); if (f.hp <= 0) { f.dead = .001; f.y = 0; burst(f.x, .9, f.z, 26, '#8a6cff', 3.6, { l: .8 }); say(f.x, 2, f.z, 'Buyar!', '#c9b8ff'); } } } if (P.t >= 1) { P.act = null; P.y = 0; P.siap = .14; } return; }
  let [x, z] = wish(); const l = Math.hypot(x, z); if (l > .2) { P.mx = x / l; P.mz = z / l; if (Math.abs(x) > .15) P.right = x > 0 ? 1 : -1; } if (P.lari > 0) { slide(P, P.mx * 12 * dt, P.mz * 10.4 * dt); P.ph += dt * 16; return; }
  if ((KEY.j || KEY.serang) && !P.siap) return gigit(); const v = tune.uji_laju * Math.min(1, l); if (v > .4) { slide(P, x * tune.uji_laju * dt, z * tune.uji_laju * .86 * dt); P.ph += dt * (4.5 + v * 1.3); } else P.ph = 0;
}
function kenaPet(f) { const P = PET, U = UJI; if (P.aman > 0 || P.kena > 0) return; const l = Math.hypot(P.x - f.x, P.z - f.z) || 1; P.kena = .5; P.aman = 1.2; P.kx = (P.x - f.x) / l * 6; P.kz = (P.z - f.z) / l * 6; sfx('hurt'); shake = .2; burst(P.x, .6, P.z, 14, '#ffb0a0', 3); if (U.k === 'cari' && --U.hati <= 0) { const q = U.n ? U.jejak[U.n - 1] : U.jalan[0]; P.x = q[0]; P.z = q[1]; P.kena = 0; P.aman = 2; U.hati = tune.uji_hati; look.x = P.x; look.z = P.z - .8; for (const o of FOES) if (o.hp > 0) { o.tidur = 1; o.act = null; o.x = o.hx; o.z = o.hz; } banner('Kiru mundur ke jejak terakhir', 'Bayangan itu bisa digigit atau dihindari'); } }
function ujiFoe(f, dt) { // shadows: they want the flame, until something bites them; one that is held up seeps through
  f.ouch = f.flash > .9 ? .24 : Math.max(0, (f.ouch || 0) - dt); f.flash = Math.max(0, f.flash - dt * 7); if (f.dead) { f.dead += dt / 1.1; return; } if (f.in > 0) { f.in -= dt; return; } if (diUdara(f, dt)) return; slide(f, f.kx * dt, f.kz * dt); f.kx *= Math.exp(-dt * 8); f.kz *= Math.exp(-dt * 8); f.moving = 0; f.wait -= dt; f.cross -= dt; const U = UJI; if (!U || scene !== 'play') return;
  const lamp_ = U.k === 'jaga' && !(f.cross > 0), T = lamp_ ? U : PET, x = T.x - f.x, z = T.z - f.z, l = Math.hypot(x, z) || 1, v = tune.uji_musuh * (f.k === 'prowler' ? 1.25 : 1); if (f.tidur) { if (l < 4) { f.tidur = 0; f.wait = .5; say(f.x, 1.9, f.z, '!', '#c9a0ff', 1); } return; } if (U.k === 'cari' && l > 9) { f.tidur = 1; return; }
  if (f.act === 'warn') { f.t += dt; if (f.t > .6) { f.act = 'go'; f.t = f.did = 0; f.ax = x / l; f.az = z / l; f.api = lamp_; } return; }
  if (f.act === 'go') { f.t += dt; if (f.t < .28) slide(f, f.ax * (f.api ? 2 : 6.5) * dt, f.az * (f.api ? 2 : 6.5) * dt); f.y = f.k === 'prowler' ? Math.max(0, Math.sin(f.t / .42 * 3.14)) * .7 : 0; if (!f.did && f.t > .14) { if (f.api) { f.did = 1; U.api--; U.sakit = .5; sfx('slam'); shake = .18; burst(U.x, 2, U.z + .2, 22, '#9ff6ff', 3.4); } else if (f.t < .4 && dist(f, PET) < 1.15) { f.did = 1; kenaPet(f); } } if (f.t > .6) { f.act = null; f.y = 0; f.wait = 1.1 + rng() * .5; } return; }
  if (Math.abs(x) > .2) f.right = x > 0 ? 1 : -1; if (l < (lamp_ ? 2.35 : 1.9)) { if (f.wait <= 0) { f.act = 'warn'; f.t = 0; } return; } { const a = f.x, b = f.z; const q = arah(f, T.x, T.z, v, dt, tune.monster_loncat); if (!q) return; slide(f, q[0] * v * dt, q[1] * v * dt); f.macet = Math.hypot(f.x - a, f.z - b) < v * dt * .5 ? (f.macet || 0) + dt : f.macet > .8 && !free3(f.x, f.z) ? f.macet : Math.max(0, (f.macet || 0) - dt); if (f.macet > .8) { f.x = a + x / l * v * dt; f.z = b + z / l * v * dt; } } f.moving = 1; f.ph += dt * (3 + v * 1.4);
}
function ujiStep(dt) {
  const U = UJI; if (scene !== 'play') return; U.t += dt; U.sakit = Math.max(0, (U.sakit || 0) - dt); U.cium = Math.max(0, U.cium - dt); const hidup = FOES.filter(f => f.hp > 0).length;
  if (U.k === 'jaga') { WORLD.wards[U.i].on((.35 + .65 * U.api / U.most) * (U.sakit > 0 && Math.sin(clock * 50) > 0 ? .3 : 1)); if (U.api <= 0) return tutupUji(0); if (hidup) return; if ((U.jeda -= dt) > 0) return; if (++U.n >= JAGA.length) return tutupUji(1); U.jeda = 1.2; JAGA[U.n].forEach((k, j) => { const q = tepi(U, (j + .5) / JAGA[U.n].length * 3.4 - .3 + rng() * .4); bayang(k, q[0], q[1], k === 'prowler' ? 3 : 2); }); sfx('roar'); if (U.n) say(PET.x, 2, PET.z, `Gelombang ${U.n + 1} dari ${JAGA.length}`, '#ffd9a0', 1); return; }
  const q = U.jejak[U.n]; if (q) { const d = Math.hypot(q[0] - PET.x, q[1] - PET.z); U.tanda = (U.tanda || 0) - dt; if (d < 9 && U.tanda < 0) { U.tanda = .9; ringAt(q[0], q[1], .8, .8, '#8ff2ff').soft = 1; } if (d < 9 && vr() < dt * 40) burst(q[0] + (vr() - .5) * .7, .1, q[1] + (vr() - .5) * .5, 1, '#8ff2ff', .5, { g: -1.8, l: 1.2, s: 7 }); if (d < 1.1) { U.n++; PET.happy = .4; sfx('fuse'); ringAt(q[0], q[1], 1.6, .5, '#8ff2ff').soft = 1; U.hati = Math.min(tune.uji_hati, U.hati + 1); if (U.n >= U.jejak.length) say(PET.x, 2, PET.z, 'Dekat sekali!', '#9df2ff', 1); } }
  if (U.cium > 0 && vr() < dt * 60) { let b = 0, bd = 1e9; for (let j = U.n * 14; j < Math.min(U.jalan.length, U.n * 14 + 16); j++) { const d = Math.hypot(U.jalan[j][0] - PET.x, U.jalan[j][1] - PET.z); if (d < bd) { bd = d; b = j; } } const p = U.jalan[Math.min(U.jalan.length - 1, b + 2 + (vr() * 11 | 0))]; burst(p[0] + (vr() - .5) * .3, .35, p[1] + (vr() - .5) * .3, 1, '#c8fbff', .25, { g: -.6, l: .9, s: 8 }); }
  if (dist(PET, H) < 2.3 && !FOES.some(f => f.akhir && f.hp > 0)) tutupUji(1);
}
const ujiGoal = () => UJI.k === 'jaga' ? 'Jaga api pelita sendirian' : UJI.n < UJI.jejak.length ? 'Ikuti jejak Paladin di dalam kabut. Tombol cakar untuk mengendus' : 'Paladin dikepung! Usir bayangannya';
function ujiHud(fx, fy, fr, bx, T, u) { // in the Paladin's corner: Kiru's face, and the flames of the lamp or his courage
  const U = UJI, jaga = U.k === 'jaga', n = jaga ? U.most : tune.uji_hati, v = jaga ? U.api : U.hati, [f, k] = mukaKiru(), [x, y, w, h] = SHEETS[f][k]; hx.save(); hx.beginPath(); hx.arc(fx, fy, fr, 0, 7); hx.fillStyle = '#17302f'; hx.fill(); hx.clip(); { const s = fr * 2.1 / Math.min(w, h); hx.drawImage(SH[f].im, x, y, w, h, fx - w * s / 2, fy - h * s / 2, w * s, h * s); } hx.restore();
  ink(jaga ? 'Api pelita' : 'Keberanian Kiru', bx + 8 * u, T + 22 * u, 15 * u, '#ffe9c0', 1, 'left'); ink(jaga ? `Gelombang ${Math.max(1, U.n + 1)} dari ${JAGA.length}` : `Jejak ${U.n} dari ${U.jejak.length}`, bx + 8 * u, T + 78 * u, 14 * u, '#ffd9a0', 1, 'left');
  for (let i = 0; i < n; i++) { const on = i < v, a = bx + 18 * u + i * 23 * u, b = T + 46 * u, r = 9 * u * (on ? 1 + .08 * Math.sin(clock * 6 + i) : .8); hx.beginPath(); hx.moveTo(a, b - r * 1.5); hx.quadraticCurveTo(a + r * 1.2, b - r * .1, a, b + r); hx.quadraticCurveTo(a - r * 1.2, b - r * .1, a, b - r * 1.5); hx.lineWidth = 4 * u; hx.strokeStyle = '#160f0acc'; hx.stroke(); hx.fillStyle = on ? jaga ? '#8ff2ff' : '#ffb35a' : '#4a4038'; hx.fill(); }
}
// ---- the page about Kiru ----------------------------------------------------------------------------------------------------------
const tumbuh = (() => {
  let msg = '', good = 1, yakin = ''; const img = id => `<img class="pt" src="${ikon(id)}" alt="">`, off = b => b ? '' : 'disabled';
  const kabar = () => state.u > 1 ? state.w ? '' : 'Pilih wujudnya' : lolos() ? 'Siap tumbuh kapan saja' : !kenyang() ? `Butuh ${kurang()} sari lagi` : bolehUji() ? 'Siap diuji. Bawa Kiru ke pelita yang menyala di Hutan Kabut' : state.u ? 'Kalahkan Raja Bara dulu, baru ujiannya terbuka' : 'Nyalakan satu pelita di Hutan Kabut dulu, baru ujiannya terbuka';
  const ujian = () => state.u ? 'Kalian terpisah di dalam kabut, dan ia harus menemukanmu.' : 'Kiru menjaga satu pelita sendirian.';
  const wajah_ = {}; function wajah([f, n]) { if (wajah_[n]) return wajah_[n]; const [x, y, a, b] = SHEETS[f][n], c = document.createElement('canvas'); c.width = a; c.height = b; c.getContext('2d').drawImage(SH[f].im, x, y, a, b, 0, 0, a, b); return wajah_[n] = c.toDataURL(); }
  const potret = () => `<img class="kp_" src="${wajah(mukaKiru())}" alt="">`;
  function wujudKartu(k, pilih, ganti) {
    const w = WUJUD[k], sum = Object.values(state.biasa).reduce((a, b) => a + b, 0) || 1, p = Math.round(state.biasa[k] / sum * 100), s = saran() === k && sum > 1, kini = stage() === 2 && state.w === k; return `<div class="fg wj ${kini ? 'kini' : ''}" style="--c:${w.c}"><div class="it"><img src="${wajah(['wujud', k + '_muka'])}" alt=""><div><h2>${w.n}</h2><p class="dim">${w.s}</p></div></div><p>${w.d()}</p><div class="od r2" style="--c:${w.c}"><b>${p}%</b><div><i><u style="width:${p}%"></u></i><p>${s ? `<strong>Disarankan.</strong> ${w.why}` : 'Dari kebiasaanmu bertarung'}</p></div></div>${kini ? '<p class="ok">Wujud Kiru sekarang.</p>' : pilih ? `<button class="go" data-wujud="${k}">Pilih ${w.n}</button>` : ganti ? `<button class="go" data-wujud="${k}" ${off(mampu())}>${yakin === k ? 'Yakin? Sentuh sekali lagi' : `Ganti: ${tune.ganti_keping} keping, ${tune.ganti_sari} sari`}</button>` : ''}</div>`;
  }
  const mampu = () => state.keping >= tune.ganti_keping && state.sari >= tune.ganti_sari, diAltar = () => state.area === 'padang' && Math.hypot(H.x - 1.7, H.z + 2.1) < 2.4;
  function page() {
    if (UJI) return `<div class="fs"><div class="fg"><h2>Kiru sedang diuji</h2><p>${ujian()}</p><button class="go" data-lanjutuji>Lanjutkan</button><button class="q" data-batal>Hentikan ujian. Bisa diulang kapan saja</button></div></div>`;
    const u = state.u, t = u ? tune.adult_at : tune.teen_at, a = u ? state.es - tune.teen_at : state.es, b = u ? tune.adult_at - tune.teen_at : tune.teen_at, pilih = u === 1 && lolos() || u === 2 && !state.w, m = Math.min(state.sari, kurang());
    const wujud_ = u ? `<h3 class="rh">${pilih ? 'Kiru siap dewasa. Pilih wujudnya' : u > 1 ? diAltar() ? 'Ganti wujud di altar' : 'Tiga wujud dewasa' : 'Kelak ia menjadi salah satu dari ini'}</h3><div class="fs tiga">${Object.keys(WUJUD).map(k => wujudKartu(k, pilih, !pilih && u > 1 && diAltar())).join('')}</div>${pilih ? '<p class="dim">Tidak ada pilihan yang salah. Kamu juga boleh menutup halaman ini dan memilih nanti.</p>' : ''}` : '';
    return `${pilih ? wujud_ : ''}<p class="kp">${img('sari')}<b>${state.sari}</b> sari cahaya di kantong</p>${msg ? `<p class="${good ? 'ok' : 'warn'} rs" role="status">${msg}</p>` : ''}
<div class="fs"><div class="fg"><div class="it">${potret(state.w)}<div><h2>Kiru <em>${usia()}</em></h2><p class="dim">${u > 1 ? `Gigitan ${Math.round(petPower())}` : kabar()}</p></div></div>
${u > 1 ? `<p>${state.w ? WUJUD[state.w].d() : 'Kiru sudah besar, tapi belum punya wujud. Pilih satu di bawah, gratis.'}</p>${state.w ? '<p class="dim">Wujudnya bisa diganti di altar Padang Akar, dengan harga mahal.</p>' : ''}` : `<div class="xp biru"><i style="width:${Math.min(100, Math.max(0, a / b * 100))}%"></i></div><p class="dim">Sudah makan ${state.es} dari ${t} sari untuk menjadi ${AGE[u + 1]}</p>
${kurang() ? `<div class="dua"><button class="go" data-pakan="5" ${off(m)}>Beri ${Math.min(5, m) || 5}</button><button class="go" data-pakan="999" ${off(m)}>Beri semua${m ? ` (${m})` : ''}</button></div>` : ''}
${!u && lolos() ? '<button class="go" data-tumbuh>Biarkan Kiru tumbuh</button>' : ''}<ul class="ds satu"><li class="${kurang() ? 'blm' : ''}">Cukup makan sari</li><li class="${lolos() ? '' : 'blm'}">Lulus ujian: ${ujian()}</li></ul>
<p class="dim">${u ? 'Boleh ditunda. Sebelum dewasa, ia masih bisa mengendus harta terpendam.' : `Boleh ditunda. Selagi bayi, ia bisa masuk celah sempit (sisa ${liangSisa()}) dan mengendus harta terpendam.`}</p>`}</div></div>${pilih ? '' : wujud_}`;
  }
  function act(d) {
    if (!('pakan' in d || 'tumbuh' in d || 'wujud' in d || 'batal' in d || 'lanjutuji' in d || 'kiru' in d)) return 0; if (d.wujud !== yakin) yakin = d.wujud && state.u === 2 && state.w ? yakin : ''; msg = '';
    if ('kiru' in d) { menu.go('kiru'); sfx('ui'); } else if ('lanjutuji' in d) menu.close(); else if ('batal' in d) { menu.close(); lepasUji(); banner('Ujian dihentikan', 'Bisa diulang kapan saja'); }
    else if (d.pakan) { const n = Math.min(+d.pakan, state.sari, kurang()); state.sari -= n; state.es += n; PET.happy = 1; sfx('eat'); good = 1; msg = kurang() ? `Kiru makan ${n} sari.` : `Kiru kenyang. ${kabar()}.`; save(); }
    else if ('tumbuh' in d) { menu.close(); besarkan(); } else if (d.wujud) { if (state.u === 2 && state.w) { if (!mampu() || !diAltar()) return 1; if (yakin !== d.wujud) { yakin = d.wujud; sfx('ui'); return 1; } state.keping -= tune.ganti_keping; state.sari -= tune.ganti_sari; yakin = ''; } menu.close(); besarkan(d.wujud); } return 1;
  }
  // Kiru's line in the journal
  const jurnal = () => { if (!state.f.kiru) return ''; const ok = state.u > 1 && state.w; return `<article class="jc ${ok ? 'ok_' : ''}"><img class="pt" src="${ikon('ikat')}" alt=""><div><header><h3>Kiru tumbuh</h3><span class="jt ${ok ? 'sel' : ''}">${ok ? 'Selesai' : ['Bayi', 'Remaja', 'Dewasa'][state.u || 0]}</span></header><p>${state.u > 1 ? state.w ? `Dewasa, wujud ${WUJUD[state.w].n}.` : 'Pilih wujudnya di halaman Kiru.' : `${kabar()}.`}</p>${state.u ? '' : `<dl><div><dt>Celah sempit</dt><dd>${liangSisa()} belum dimasuki, hanya bisa selagi bayi</dd></div></dl>`}</div></article>`; };
  return { page, act, kabar, jurnal, clear() { msg = yakin = ''; }, get poin() { return !!state.f.kiru && (state.u < 2 && lolos() || state.u === 2 && !state.w); } };
})();
kedai.PAGE.kiru = tumbuh.page;

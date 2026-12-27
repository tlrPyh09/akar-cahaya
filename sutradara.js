// PROTOTYPE - NOT FOR PRODUCTION
// The director: scenes of the story played by the figures themselves. A scene is a list of moments; each lasts l seconds or as long
// as its lines (kata). Everything that counts for the journey happens in the end piece, so a scene may be skipped at any moment.
'use strict';
let FILM = null; // the scene being played: moments, which one, seconds in it, and what the figures were told
const KAM = { k: 0, to: 0, x: 0, y: 0, z: 0, d: 1, s: 1, v: 2, a: { x: 0, y: 0, z: 0, d: 1, s: 1 } }; // the scene's own camera: how much it rules, its aim, distance, slope and speed
const kameraKe = (x, y, z, d, v = 2, s = 1) => { Object.assign(KAM.a, { x, y, z, d, s }); KAM.v = v; if (KAM.k < .01) Object.assign(KAM, KAM.a); };
const redam = (v, s = .4) => { if (audio && audio.bus) { const g = audio.bus.lagu.gain, t = audio.ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v, t, s); } }; // the music steps back
const bobot = () => KAM.k * KAM.k * (3 - 2 * KAM.k), alih = (a, b) => a + (b - a) * bobot();
function kameraFilm(dt, J, wide) { // after the camera of the game has been placed
  kameraFilm.J = J; bicara(dt);   KAM.k = KAM.to > KAM.k ? Math.min(1, KAM.k + dt / (KAM.obrol ? tune.bicara_masuk : tune.film_masuk)) : Math.max(0, KAM.k - dt / (KAM.obrol ? tune.bicara_keluar * (state.fight || state.bossOn ? .5 : 1) : tune.film_keluar)); if (!KAM.k) return;
  const q = 1 - Math.exp(-dt * KAM.v); for (const n of ['x', 'y', 'z', 'd', 's']) KAM[n] += (KAM.a[n] - KAM[n]) * q;
  const P = CAM.position, d = KAM.d * J, sh = shake * tune.shake * (1 - bobot() + KAM.d); P.set(alih(look.x, KAM.x), alih(OFF.y * J, KAM.y + OFF.y * d * KAM.s), alih(look.z + OFF.z * J, KAM.z + OFF.z * d)); P.x += (vr() - .5) * sh * 2; P.y += (vr() - .5) * sh * 2; CAM.lookAt(alih(look.x, KAM.x), alih(.5, KAM.y), alih(look.z + (wide ? 0 : 1.3), KAM.z));
}
// ---- every talk: the camera comes to the one who speaks -------------------------------------------------------------
let TEMU = null, CAKAP = null; // the place he used last; the line the camera is looking at
const TUBUH = { 'Pohon Tua': [.24, 1.1], 'Raja Gerhana': [.34, 1.3], 'Tungku Tua': [.4, 1] }; // the great ones need room: farther, higher
function dimana(w) { // where the one who speaks stands, when he can be seen
  if (w === HERO_) return H; let p = w === KIRU_ ? state.f.kiru && !PET.masuk && PET : w === KEMBAR_ ? KEMBAR : w === TREE_ ? state.area === 'padang' && { x: 8.6, z: -1.2 } : w === MUSIM_ && !MA.on ? !MA.sembunyi && state.area === 'pucuk' && MA : w === KING_ || w === TUNGKU_ || w === MUSIM_ ? FOES.find(f => KIND[f.k].boss && !f.dead) : PEOPLE.find(q => q.k === (w === LARAS_ ? 'laras' : ORANG[w] || w.toLowerCase())) || KAWAN && KAWAN.k === w.toLowerCase() && KAWAN;
  if (!p && TEMU) p = { x: TEMU[0], z: TEMU[1] }; return p && Math.hypot(p.x - H.x, p.z - H.z) < 7.5 ? p : null;
}
function bicara(dt) {
  if (FILM) { if (CAKAP) { CAKAP = null; document.body.classList.remove('cakap', 'panjang'); } return; }
  const s = scene === 'talk' && !TALE && SAY, L = s && s.lines, ada = s && L.some(l => l[0] && l[0] !== RUNE); // a sign or a hint is only read
  if (!ada) { if (CAKAP) { CAKAP = null; document.body.classList.remove('cakap', 'panjang'); KAM.to = 0; redam(1, .7); } return; }
  if (!CAKAP) { document.body.classList.add('cakap'); redam(.5, .5); } if (CAKAP && CAKAP.s === s && CAKAP.i === s.i) { KAM.a.d = Math.max(KAM.a.d - dt * .006, CAKAP.d - .06); return; } // it creeps closer while the line lasts
  const baru = !CAKAP || CAKAP.s !== s, w = L[s.i][0], lawan = L.find(l => l[0] && l[0] !== HERO_ && l[0] !== RUNE && l[0] !== KIRU_), q = lawan && dimana(lawan[0]) || state.f.kiru && L.some(l => l[0] === KIRU_) && dimana(KIRU_) || H; if (baru) { document.body.classList.toggle('panjang', L.length > 2); if (Math.abs(q.x - H.x) > .3 && !H.act) H.right = q.x > H.x ? 1 : -1; }
  const p = w && dimana(w) || (w ? q : null), o = p === H || !p ? q : H, u = p ? .64 : .5, a = p || H, [jauh, tinggi] = TUBUH[w] || TUBUH[lawan && lawan[0]] || [0, 0], d = Math.min(1, (L.length < 2 ? .72 : tune.bicara_dekat) + Math.max(0, Math.abs(a.x - o.x) - 1.6) * .07 + Math.abs(a.z - o.z) * .03 + jauh);
  // The words and the face take the bottom of the screen: the figures are set in the middle of what is left
  const S = innerHeight, kotak = 66 + 27 * (Math.ceil(L[s.i][1].length * 9.6 / (Math.min(680, innerWidth - 28) - 60)) + (w ? 1 : 0)) + (w ? 105 : 0), naik = Math.max(0, Math.min(.34, (kotak + 22 - S * .04) / 2 / S)), J = kameraFilm.J || 1, D = Math.hypot(OFF.y, OFF.z), lihat = 2 * D * J * d * Math.tan(CAM.fov * Math.PI / 360);
  KAM.obrol = KAM.to = 1; kameraKe(a.x * u + o.x * (1 - u), .9 + tinggi, a.z * u + o.z * (1 - u) + naik * lihat * D / OFF.y, d, 1.7); CAKAP = { s, i: s.i, d };
}
function minggir(p) { // a neighbour who stands before the ones who talk dissolves until they are done
  const siapa = CAKAP && CAKAP.s.lines.some(l => l[0] && (l[0] === LARAS_ ? 'laras' : ORANG[l[0]] || l[0].toLowerCase()) === p.k), to = CAKAP && !siapa && p.z > Math.min(H.z, KAM.a.z) - .2 && Math.abs(p.x - KAM.a.x) < 3 ? 1 : 0; if (!to && !p.samar) return;
  p.samar = Math.abs(to - (p.samar || 0)) < .03 ? to : (p.samar || 0) + (to - (p.samar || 0)) * .14; p.fig.u.value = p.samar; if (p.samar > .5) p.fig.c.visible = p.fig.o.visible = false;
}
function lewati() { if (FILM) { sfx('ui'); return tamat(1); } if (!CAKAP || !SAY) return; SAY.i = SAY.lines.length - 1; SAY.n = SAY.lines[SAY.i][1].length; lisan.diam(); next(); } // what the talk brings still comes
function film(L, usai) {
  FILM = { L, i: -1, t: 0, usai, ke: null, pose: null, pet: null }; for (const k in KEY) KEY[k] = 0; joy.x = joy.y = joy.far = 0; H.vx = H.vz = 0; H.act = null; HERE = null; $('e').hidden = true; document.body.classList.add('film'); KAM.obrol = 0; KAM.to = 1; maju();
}
function maju() { if (!FILM) return; const s = FILM.L[++FILM.i]; FILM.t = 0; if (!s) return tamat(); scene = 'film'; if (s.in) s.in(); if (s.kata) talk(s.kata, maju); }
function tamat(lompat = 0) { const f = FILM; if (!f) return; if (lompat && KAM.k > .5) KAM.k = .5; FILM = null; SAY = null; lisan.diam(); $('t').hidden = true; scene = 'play'; KAM.to = 0; MOOD.hold = Math.min(MOOD.hold, .1); redam(1, .8); document.body.classList.remove('film'); f.usai(lompat); }
function filmStep(dt) {
  const f = FILM; if (!f) return; H.safe = Math.max(H.safe || 0, .5); const s = f.L[f.i], t0 = f.t; f.t += dt; if (s.tiap) s.tiap(Math.min(1, f.t / (s.l || 1)), f.t, dt); for (const [t, g] of s.saat || []) if (t0 < t && f.t >= t) g(); if (FILM === f && scene === 'film' && f.t >= s.l) maju();
}
const filmArah = () => { const q = FILM && FILM.ke; if (!q) return [0, 0]; const x = q[0] - H.x, z = q[1] - H.z, l = Math.hypot(x, z); if (l < .12) { FILM.ke = null; return [0, 0]; } return [x / l * .8, z / l * .8]; };
$('lw').onclick = lewati;
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (CAKAP && k === 'escape') { e.stopImmediatePropagation(); return lewati(); } if (!FILM) return; if (k === 'escape') tamat(1); else if (scene === 'talk') return; if (k !== 'm') { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
// ---- sounds of the scenes ------------------------------------------------------------------------------------------
Object.assign(SFX, {
  degup: (t, o) => { for (const [a, v] of [[0, .5], [.24, .34]]) { voice(74, t + a, .26, 'sine', v, o, { slide: 44, a: .01 }); voice(148, t + a, .12, 'sine', v * .3, o, { slide: 90, a: .008 }); } },
  ketuk: (t, o) => { pukul('cangkang', t, .5, o, .82); pukul('tak', t + .004, .22, o, .62); pukul('cangkang', t, .16, audio.bus.aula, .82); }, retak: (t, o) => { pukul('kaca', t, .1 + vr() * .06, o, .62 + vr() * .5); pukul('cangkang', t, .3, o, 1.2 + vr() * .4); },
  jelang: (t, o) => { for (const [n, v] of [[50, .1], [57, .1], [62, .09], [64, .07], [69, .07]]) nada('vokal', n, t, 2.5, v, o, { a: 2.4, r: .16 }); hiss(t, 2.6, .12, 500, o, 'bandpass', 5200, 2.4); },
  tetas: (t, o) => { pukul('taiko', t, .55, o, .8); pukul('kaca', t, .3, o, .8); pukul('kaca', t + .05, .2, o, 1.3); pukul('simbal', t, .16, o, 1.1); arpa(t + .06, o, [74, 78, 81, 86, 90, 93], .07, .16, 'saron', 1.4); for (const n of [50, 57, 62, 66]) nada('vokal', n, t, .9, .07, o, { a: .02, r: 1.8 }); },
  nina: (t, o) => { [[78, 0], [81, .5], [86, 1], [85, 1.75], [81, 2], [78, 2.5], [76, 3], [74, 3.75]].forEach(([n, a]) => { nada('petik', n, t + a, 1.1, .26, o); nada('saron', n + 12, t + a, 1.2, .05, o); }); for (const [n, a] of [[50, 0], [57, 0], [55, 1.75], [59, 1.75], [50, 3.75], [57, 3.75], [66, 3.75]]) nada('dawai', n, t + a, 1.7, .05, o, { a: .5, r: 1.1 }); },
});
// ---- Kiru comes out of the egg -------------------------------------------------------------------------------------
function adeganKiru(usai) {
  const X = 17.2, Z = 9.7, E = WORLD.egg, kulit = E.children[0], asal = kulit.material.emissiveIntensity, sisa = [], C = new D3.Color('#0d2f6b'), retakan = []; let goyang = 0, dorong = 0, terang = 0;
  { const g = new D3.PlaneGeometry(1, 1), m = new D3.MeshBasicMaterial({ color: C, side: D3.DoubleSide }); // cracks: dark splinters laid on the glowing shell, one after another
    for (const [a, y, r, n] of [[-.15, .62, .9, 4], [.35, .74, -.7, 3], [-.5, .4, .5, 4], [.2, .34, -.95, 4], [.62, .5, .8, 3], [-.05, .9, .3, 3]]) { let A = a, Y = y, w = r; const G = new D3.Group(); for (let i = 0; i < n; i++) { const l = .15, q = new D3.Mesh(g, m), k = Math.sqrt(Math.max(.05, 1 - ((Y - .5) / .546) ** 2)) * .435; q.position.set(Math.sin(A) * k, Y, Math.cos(A) * k + .004); q.rotation.set(0, A, w, 'YXZ'); q.scale.set(l * 1.1, .05 - i * .008, 1); G.add(q); A += Math.cos(w) * l / .43; Y += Math.sin(w) * l; w += i % 2 ? 1.25 : -1.25; } G.visible = false; E.add(G); retakan.push(G); } }
  const tepi = g => { const p = g.attributes.position; for (let i = 0; i < 15; i++) p.setY(i, p.getY(i) + (i % 2 ? .1 : -.02)); g.computeVertexNormals(); return g; }; // the broken rim
  const bawah = new D3.Mesh(tepi(new D3.SphereGeometry(.42, 14, 5, 0, 6.2832, 1.72, 1.42)), new D3.MeshLambertMaterial({ color: '#a9d6ff', emissive: '#2f7fd0', emissiveIntensity: .5, side: D3.DoubleSide })); bawah.scale.y = 1.3; bawah.position.set(X, .5, Z); bawah.visible = false; SC.add(bawah); sisa.push(bawah);
  const atur = dt => { dorong += (-goyang * 260 - dorong * 9) * dt; goyang += dorong * dt; E.rotation.z = goyang; kulit.material.emissiveIntensity = asal + terang + .25 * Math.sin(clock * 5); }, ketuk = k => () => { dorong += 1.5 * k; sfx('ketuk', { x: X, z: Z }); burst(X - .3, .6, Z + .4, 7, '#cfefff', 1.1, { l: .5, s: 4 }); lamp(X, .7, Z + .7, '#8fe6ff', 9, 5, .5); shake = Math.max(shake, .02); }, belah = i => () => { retakan[i].visible = true; dorong += (i % 2 ? -1 : 1) * (1.2 + i * .35); terang += .07; sfx('retak', { x: X, z: Z }); burst(X, .5 + i * .08, Z + .45, 8, '#d8fbff', 1.6 + i * .2, { l: .5, s: 4 }); lamp(X, .8, Z + .6, '#9df5ff', 8 + i * 5, 6, .45); shake = Math.max(shake, .02 + i * .012); };
  const P = PET, kiru = o => Object.assign(P, o); FILM_BERES = () => { for (const q of sisa) SC.remove(q); for (const g of retakan) E.remove(g); kulit.material.emissiveIntensity = asal; E.rotation.z = 0; };
  const raih = () => { H.right = 1; H.back = 0; FILM.pose = 4; };
  film([
    { l: 2.3, in() { redam(.1, .5); dim(.85, 99); FILM.ke = [15.75, 10.1]; kameraKe(16.4, .7, 10.6, .62, 1.6); }, saat: [[.7, () => sfx('degup')], [1.7, () => sfx('degup')]], tiap: (p, t, dt) => { atur(dt); terang = Math.max(0, Math.sin(t * 6.3)) * .5; if (vr() < dt * 2) lamp(X, .6, Z + .6, '#7fdcff', 5, 5, .7, { grow: 1 }); } },
    { kata: [['', 'Cangkangnya hangat. Ada yang bergerak di dalamnya.']], in() { raih(); kameraKe(16.6, .7, 10.5, .52, 1); }, tiap: (p, t, dt) => atur(dt) },
    { l: 3.5, in() { kameraKe(16.75, .65, 10.1, .42, 1.1); redam(.02, .3); terang = .1; }, saat: [[.7, ketuk(1)], [1.5, ketuk(-1)], [2.3, ketuk(1.5)]], tiap: (p, t, dt) => atur(dt) },
    { kata: [[HERO_, 'Tidak apa-apa. Aku di sini.', 1, 'lembut']], in() { kameraKe(16.2, .9, 10.5, .48, 1.4); }, tiap: (p, t, dt) => atur(dt) },
    { l: 1.7, in() { kameraKe(16.95, .6, 10, .36, 1.6); }, saat: [[.45, () => { lisan.cicit('takut', { x: X, z: Z }, 1); dorong -= .9; }]], tiap: (p, t, dt) => atur(dt) },
    { l: 2.75, in() { sfx('jelang'); kameraKe(17.15, .6, 9.95, .27, .7); }, saat: [[.25, belah(0)], [.95, belah(1)], [1.45, belah(2)], [1.85, belah(3)], [2.15, belah(4)], [2.4, belah(5)]], tiap: (p, t, dt) => { atur(dt); terang += dt * .12; if (vr() < dt * 26 * p) burst(X + (vr() - .5) * .6, .3 + vr() * .8, Z + .35, 1, '#bff8ff', 1.2, { g: -2, l: .8 }); } },
    { l: 1.1, in() { sfx('tetas'); flash(1); wave(X, .7, Z, 1.1, .7); rays(X, .7, Z + .4, 5, '#b9f8ff', 1); beam(X, Z, 1.5, '#9df5ff', 1.2, 9); lamp(X, 1, Z + .7, '#b9f8ff', 60, 11, 1.1); shake = .2; burst(X, .6, Z, 90, '#9df5ff', 5, { l: 1.1, g: 3 }); burst(X, .8, Z, 26, '#6fb4f0', 4.4, { l: 1.2, g: 9, s: 9, up: 3 }); E.visible = false; bawah.visible = true; FILM.kiru = FILM.duduk = 1; kiru({ x: X, y: .2, z: Z, right: 1, ph: 0, act: null, happy: 0, grow: 0, since: clock }); kameraKe(17.05, .5, 10.05, .34, 3); }, tiap: (p, t) => { H.x = 15.75 - .3 * (1 - (1 - Math.min(1, t / .35)) ** 2); } },
    { l: 2.9, in() { kameraKe(17.1, .5, 9.95, .25, .9); dim(.45, 99); }, saat: [[1.35, () => { P.right = -1; P.since = clock; KIRU.kick(0, .8); }]], tiap: (p, t, dt) => { P.since = clock; if (vr() < dt * 7) burst(X + (vr() - .5) * 1.4, .2 + vr(), Z + (vr() - .5), 1, '#c9fbff', .3, { g: -.4, l: 1.4, s: 4 }); lamp(X, .9, Z + .9, '#a8eeff', 2.2, 5, .3); } },
    { kata: [[KIRU_, 'Piip...?', 1, 'tanya'], [HERO_, 'Halo, kecil.', 1, 'hangat']], in() { kameraKe(16.35, .8, 10.35, .42, 1.6); }, tiap: () => { P.since = clock; } },
    { l: 1.9, in() { kameraKe(16.4, .55, 10.4, .38, 1.8); P.since = clock; }, saat: [[.3, () => { FILM.duduk = 0; sfx('jump'); KIRU.kick(0, -1.4); }], [.92, () => { sfx('step', P); KIRU.kick(-.8, -2.2); burst(P.x, .06, P.z, 9, '#a08c5c', 1, { g: 2, s: 4 }); }], [1.35, () => lisan.cicit('rindu', P)]], tiap: (p, t) => { const u = Math.max(0, Math.min(1, (t - .32) / .6)); kiru({ x: X - .62 * u, z: Z + .62 * u, y: .2 * (1 - u) + Math.sin(u * Math.PI) * .75, since: clock }); } },
    { l: 1.5, in() { sfx('nina'); dim(.2, 99); }, tiap: (p, t, dt) => { H.x = 15.45 + .1 * p; const u = Math.min(1, t / .75); P.x = 16.58 - .13 * u; P.z = 10.32 + .12 * u; P.y = 0; P.ph = u < 1 ? P.ph + dt * 9 : 0; P.since = clock; }, saat: [[.95, () => { P.happy = 1.1; }]] },
    { kata: [[KIRU_, 'Piip!', 0, 'senang'], [HERO_, 'Baiklah. Kita jalan berdua.', 1, 'hangat']], in() { kameraKe(16, .8, 10.7, .46, 1.2); }, tiap: () => { if (SAY && !SAY.i) P.happy = Math.max(P.happy, .3); } },
    { l: 2.2, in() { FILM.pose = null; H.right = 1; MOOD.hold = .1; kameraKe(16.2, .9, 10.9, .8, 1); redam(.6, 1.2); }, tiap: (p, t, dt) => { P.since = clock; if (vr() < dt * 10) burst(X + (vr() - .5) * 5, .1 + vr(), Z + (vr() - .3) * 2.4, 1, '#c9fbff', .4, { g: -.8, l: 1.6, s: 4 }); } },
  ], () => { FILM_BERES(); H.right = 1; usai(); });
}
let FILM_BERES = null;
// ---- ?adegan=kiru: the scene alone, to be judged. Nothing is saved, the player's own journey is not touched ---------------
const CONTOH_ = { kiru: () => { fresh(); state.f.met = 1; enter('padang', 14.6, 11); BAN = null; for (const f of FOES) f.fig.hide(); FOES = []; adeganKiru(() => { flag('kiru'); PET.happy = 1.4; later(1.6, () => pratonton(1)); }); } };
const usaiContoh = () => later(1.6, () => pratonton(1)), siapContoh = (area, x, z, f) => { // a Bab 1 journey just before the moment, made up on the spot
  const s = JSON.parse(BAB[2].s); fresh(s); for (const k of ['last', 'usai', 'abu0', 'abu1', 'minyak2', 'jalanabu']) delete state.f[k]; for (const k in f) if (f[k]) state.f[k] = 1; else delete state.f[k]; state.kabarpohon = 0; H.hp = maxHp(); enter(area, x, z); H.hp = maxHp(); BAN = null; PACE = 9e9; for (const o of FOES) { o.fig.hide(); o.fig.busy = 0; } FOES = []; scene = 'play'; };
function pratonton(lagi) {
  const main = CONTOH_[Q.get('adegan')]; if (!main) return 0; scene = 'title'; document.body.classList.add('idle'); $('m').hidden = false; $('p').textContent = ''; $('go').textContent = lagi ? 'Putar lagi' : 'Putar adegan'; $('go').disabled = false; $('bab').hidden = $('kode').hidden = true; $('new').hidden = false; $('new').textContent = 'Main gamenya'; $('new').onclick = () => { location.href = location.pathname; };
  $('go').onclick = () => { layar.begin(); startAudio(); document.body.classList.remove('idle'); $('m').hidden = true; main(); }; return 1;
}

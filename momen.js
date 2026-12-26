// PROTOTYPE - NOT FOR PRODUCTION
// The great moments of the story, played by the figures themselves (the director is in sutradara.js). What a moment changes is
// done by the function it is given, at the end, so a scene that is skipped leaves the same journey behind.
'use strict';
const landai = p => { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }, ruas = (t, a, b) => landai((t - a) / (b - a));
const adegan_ = (L, usai, o = {}) => { // o: gambar, drawn over the land every frame; beres, what is cleared away
  PET.ph = 0; PET.act = null; const L_ = L[0], masuk = L_.in; L_.in = () => { Object.assign(FILM, { gambar: o.gambar }); if (masuk) masuk(); }; film(L, n => { if (o.beres) o.beres(); usai(n); });
};
const melangkah = (x, z, t = .9) => { const a = H.x, b = H.z; return s => { const p = Math.min(1, s / t); H.x = a + (x - a) * p; H.z = b + (z - b) * p; }; }; // he takes his mark, whatever stood in the way
Object.assign(SFX, {
  padam: (t, o) => { pukul('kaca', t, .07, o, 1.5 + vr() * .7); voice(520 + vr() * 300, t, .22, 'sine', .05, o, { slide: 180, a: .005 }); },
  telan: (t, o) => { for (const n of [26, 33, 38]) nada('vokal', n, t, 3.4, .13, o, { a: 1.6, r: 1.4 }); hiss(t, 4, .16, 1400, o, 'bandpass', 160, 1.6); voice(58, t, 4, 'sine', .3, o, { slide: 34, a: 1.4 }); },
  tapak: (t, o) => { pukul('taiko', t, .8, o, .58); hiss(t, .5, .2, 320, o, 'lowpass', 90, .01); }, temu: (t, o) => { pukul('kaca', t, .34, o, .7); pukul('gong', t, .3, o, 1.2); pukul('simbal', t, .14, o, 1); },
});
// ---- the two halves close: the heart is whole again -----------------------------------------------------------------
function momenMenyatu(usai) {
  const X = 1.7, Y = 1.85, Z = -3.2, R = WORLD.relic, dua = R.clone(); dua.userData.live = 1; dua.matrixAutoUpdate = true; SC.add(dua); let a = 0, r = .95, w = .7, utuh = 0, naik = 0, besar = 1; const biru = R.material.color.clone(), emas = lin('#ffdf8a').multiplyScalar(2.4);
  const alir = (x, y, z, n, c = '#ffe9a0') => burst(x, y, z, n, c, .5, { g: -.6, l: .9, s: 4 });
  const gambar = (t, dt) => {
    a += w * dt; const p = landai(naik), q = utuh ? 0 : r; R.position.set(X - Math.cos(a) * q * p, 1.62 + (Y - 1.62) * p + Math.sin(a * 2) * .06 * p, Z - Math.sin(a) * q * .55 * p);
    if (utuh) { besar += (1.5 - besar) * Math.min(1, dt * 5); const b = besar * (1 + .5 * Math.exp(-utuh * 5) * Math.cos(utuh * 22)); utuh += dt; R.scale.set(b, b * 1.6, b); dua.visible = false; R.material.color.copy(emas).lerp(biru, ruas(utuh, 5, 12)); R.rotation.y = utuh * 1.6; return; }
    R.scale.set(1, 1.6, .5); R.rotation.y = -a; dua.visible = naik > 0; const T = [X + Math.cos(a) * q, Y + Math.sin(a * 2 + 3) * .06, Z + Math.sin(a) * q * .55], S_ = [H.x + .3, 1.15, H.z + .25]; dua.scale.set(1, 1.6, .5); dua.rotation.y = -a; dua.position.set(S_[0] + (T[0] - S_[0]) * p, S_[1] + (T[1] - S_[1]) * p + Math.sin(p * Math.PI) * .55, S_[2] + (T[2] - S_[2]) * p);
    if (dt && naik > 0 && vr() < dt * 30) alir(dua.position.x, dua.position.y, dua.position.z, 1, '#8ff3ff'); if (dt && naik > .9 && vr() < dt * 30) alir(R.position.x, R.position.y, R.position.z, 1);
  };
  let jalan;
  adegan_([
    { l: 2, in() { redam(.1, .5); dim(.7, 99); jalan = melangkah(X - .1, -1.45); H.back = 1; kameraKe(X, 1.3, -2.1, .5, 1.6); }, saat: [[.5, () => sfx('degup')], [1.5, () => sfx('degup')]], tiap: (p, t, dt) => { jalan(t); PET.x += (X - 2.15 - PET.x) * Math.min(1, dt * 4); PET.z += (-2.35 - PET.z) * Math.min(1, dt * 4); PET.right = 1; } },
    { l: 2.5, in() { H.back = 0; H.right = 1; FILM.pose = 4; sfx('jelang'); kameraKe(X + .15, 1.45, -2.3, .36, 1.3); }, tiap: (p, t, dt) => { naik = ruas(t, .3, 2.3); lamp(dua.position.x, dua.position.y, dua.position.z + .5, '#8ff3ff', 6, 4, .3); } },
    { kata: [['', 'Kedua belahan saling mencari, lalu menutup seperti luka yang sembuh.']], in() { naik = 1; kameraKe(X, 1.5, -2.6, .32, .8); }, tiap: () => { w = 1.5; } },
    { l: 2.7, in() { naik = 1; sfx('jelang'); redam(.02, .3); kameraKe(X, 1.75, -2.9, .24, .7); }, tiap: (p, t, dt) => { w = 1.5 + p * p * 15; r = .95 - .62 * p * p; shake = Math.max(shake, p * .03); lamp(X, Y, Z + .6, '#ffe9c0', 4 + p * 20, 6, .2); if (vr() < dt * 40 * p) alir(X + (vr() - .5) * 2, .4 + vr() * 2.4, Z + .3 + vr(), 1); } },
    { l: .55, in() { w = 0; dim(.97, 99); }, tiap: p => { r = .33 * (1 - p * p * p); } },
    { l: 1.7, in() { utuh = .001; sfx('temu'); flash(1); shake = .3; wave(X, Y, Z, 1.6, .9); rays(X, Y, Z + .4, 6, '#ffe9a0', 1.2); beam(X, Z, 1.6, '#ffe9a0', 1.6, 12); lamp(X, 2, Z + .8, '#ffe2a0', 90, 14, 1.6); burst(X, Y, Z, 130, '#ffe9a0', 6, { l: 1.4, g: 2 }); burst(X, Y, Z, 50, '#8ff3ff', 4, { l: 1.2, g: 0 }); kameraKe(X, 1.7, -2.6, .42, 3); dim(.35, 99); } },
    { l: 3.4, in() { sfx('fuse'); H.back = 1; FILM.pose = null; dim(.1, .2); redam(.5, 1.2); kameraKe(5, 1.8, -.6, .95, .9); }, saat: [[.1, () => { ringAt(X, Z, 7, 1.2, '#ffe9a0').soft = 1; }], [.6, () => { ringAt(X, Z, 13, 1.8, '#ffe9a0').soft = 1; }], [1.1, () => { for (let i = 0; i < 5; i++) lamp(8.6 + (i - 2) * .8, 1 + i * .9, .4, '#ffdf90', 26, 9, 2.6, { grow: 1 }); burst(8.6, 4, -.2, 70, '#ffe9a0', 4.5, { l: 2, g: .6 }); shake = .08; }]], tiap: (p, t, dt) => { if (vr() < dt * 40) alir(-2 + vr() * 14, vr() * 3, -3 + vr() * 5, 1); } },
    { kata: [[TREE_, 'Jantungku. Utuh. Penjaga, berdirilah tegak: sebagian cahayanya milikmu sekarang.']], in() { H.back = 0; H.right = 1; kameraKe(7.8, 2.4, .2, .72, 1.6); } },
    { l: 2.7, in() { kameraKe(H.x + .1, 1.35, -1.5, .34, 1.8); dim(.55, 99); FILM.pose = 5; sfx('jelang'); }, tiap: (p, t, dt) => { const k = landai(p); for (let i = 0; i < 2; i++) if (vr() < dt * 50) { const u = vr(); burst(X + (H.x - X) * u, Y + (1 - Y) * u + Math.sin(u * 3.1) * .6, Z + (H.z - Z) * u + .1, 1, '#ffe9a0', .3, { g: 0, l: .6, s: 5 }); } H.shine = Math.max(H.shine || 0, k * .75); lamp(H.x, 1.2, H.z + .7, '#ffe2a0', 6 + 14 * k, 5, .2); } },
    { kata: [[HERO_, 'Mereka bukan jahat. Mereka hanya tidak mau melepaskan.', 1], [TREE_, 'Karena itulah tunas baru tumbuh. Jaga Kiru. Yang retak bukan hanya aku.']], in() { FILM.pose = 8; dim(.2, 99); kameraKe(H.x + .3, 1.1, -1.1, .42, 1.2); }, tiap() { if (SAY && SAY.i && FILM.pose === 8) { FILM.pose = null; kameraKe((H.x + PET.x) / 2, .9, (H.z + PET.z) / 2, .46, 1.2); PET.happy = 1.2; } } },
    { l: .5, in() { FILM.pose = null; } },
  ], usai, { gambar, beres() { SC.remove(dua); R.material.color.copy(biru); R.position.set(X, 1.62, Z); } });
  gambar(0, 0);
}
// ---- the sun is swallowed, and then the stars ------------------------------------------------------------------------
function momenMalam(usai) {
  const T = 8.6, G = new D3.Group(), N = 84, disk = (n, f) => tex(n, n, B => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const c = f(Math.hypot(x - n / 2 + .5, y - n / 2 + .5), x, y); if (c) B.set(x, y, col(c)); } }, { wrap: D3.ClampToEdgeWrapping });
  const mk = (map, s, z, o) => { const m = new D3.Mesh(new D3.PlaneGeometry(s, s), new D3.MeshBasicMaterial(Object.assign({ map, transparent: true, depthWrite: false }, o))); m.position.z = z; m.renderOrder = 5 + z * 10; G.add(m); return m; };
  const sun = mk(disk(48, r => r < 20 ? '#ffe9b0' : 0), 5.2, 0, { color: lin('#ffd98a').multiplyScalar(2.2) }), korona = mk(disk(64, (r, x, y) => { const a = Math.atan2(y - 32, x - 32), l = 18 + 4 * Math.abs(Math.sin(a * 7 + 1)) ** 6 + 9 * Math.abs(Math.sin(a * 5.5 + Math.sin(a * 2))) ** 9; return r < l ? r < 18.5 ? '#ffb84a' : '#c8701e' : 0; }), 8.4, -.1, { blending: D3.AdditiveBlending, opacity: 0 }), hitam = mk(disk(48, r => r < 18.6 ? '#04050a' : 0), 5.2, .1, {});
  const P = new Float32Array(N * 3), C = new Float32Array(N * 3), bin = []; for (let i = 0; i < N; i++) { let x, y; do { x = (vr() - .5) * 26; y = (vr() - .42) * 20; } while (Math.hypot(x, y) < 3.6); P.set([x, y, -.4], i * 3); bin.push({ o: Math.hypot(x, y) * .16 + vr() * 1.3, b: .5 + vr() * .8, k: vr() * 6 }); }
  const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.BufferAttribute(P, 3)); g.setAttribute('color', new D3.BufferAttribute(C, 3)); const titik = new D3.Points(g, new D3.PointsMaterial({ size: Math.max(2, R3.domElement.height / 260), sizeAttenuation: false, vertexColors: true, transparent: true, blending: D3.AdditiveBlending, depthWrite: false })); G.add(titik); SC.add(G); G.traverse(o => { o.frustumCulled = false; });
  let m = 0, tutup = 0, nyala = 0, mati = -9, api = 0, langit = 0, hitung = 0; const u = LENS.mix.uniforms, A_ = LANDS.padang, c = new D3.Color(), camp = (to, a, b) => to.set(a).lerp(c.set(b), m);
  const gambar = (t, dt) => {
    camp(SUNL.color, A_.sun[0], NIGHT.sun[0]); camp(SKY.color, A_.sky[0], NIGHT.sky[0]); camp(SKY.groundColor, A_.sky[1], NIGHT.sky[1]); SC.background = lin(A_.back).lerp(lin(NIGHT.back), m); u.hz.value.set(...A_.haze.map((v, i) => v + (NIGHT.haze[i] - v) * m)); u.sf.value.set(...A_.shaft.map((v, i) => v + (NIGHT.shaft[i] - v) * m)); MO.material.uniforms.uK.value.set(...A_.mote.map((v, i) => v + (NIGHT.mote[i] - v) * m));
    if (langit) { u.tj.value = LENS.pilih.uniforms.tj.value = 0; } G.visible = langit > 0; G.quaternion.copy(CAM.quaternion); hitam.position.x = (1 - tutup) * 6.4; hitam.position.y = (1 - tutup) * 2.6; hitam.visible = tutup > .02; korona.material.opacity = ruas(tutup, .93, 1) * (.7 + .2 * Math.sin(t * 5)) * (1 + api); korona.scale.setScalar(1 + api * .5); korona.rotation.z = t * .05; sun.material.color.copy(lin('#ffd98a')).multiplyScalar(2.2 + api * 2);
    for (let i = 0; i < N; i++) { const s = bin[i], on = Math.max(0, Math.min(1, nyala * 2.4 - s.o * .5)), off = mati > s.o ? 0 : mati > s.o - .12 ? 2.5 : 1, v = s.b * on * off * (.75 + .25 * Math.sin(t * 3 + s.k)); if (!off && !s.d && on) { s.d = 1; if (hitung++ % 4 === 0) sfx('padam'); } C.set([v * .8, v * .92, v * 1.2], i * 3); } g.attributes.color.needsUpdate = true;
  };
  const atas = (d, v) => { langit = 1; G.position.set(T - .6, 16.2, -13); kameraKe(T - .5, 7.6, -.4, d, v, -.42); };
  adegan_([
    { kata: [[TREE_, 'Tunggu. Lihat ke atas, Penjaga.', 2]], in() { redam(.15, .5); H.right = T > H.x ? 1 : -1; kameraKe(T - .2, 2.2, .5, .66, 1.8); } },
    { l: 4.6, in() { FILM.pose = null; H.back = 1; atas(.62, 1.5); redam(0, .6); }, saat: [[.9, () => sfx('telan')]], tiap: (p, t) => { tutup = ruas(t, 1, 4.3); m = ruas(t, 1.3, 4.4); nyala = ruas(t, 3, 4.6); } },
    { l: 1.5, in() { tutup = m = 1; api = 1; flash(.5); sfx('temu'); shake = .12; }, tiap: (p, t, dt) => { api = Math.exp(-t * 2.2); nyala = 1; } },
    { kata: [['', 'Bintang padam satu per satu. Bukan malam yang datang. Ada yang menelan langit.']], in() { mati = 0; kameraKe(T - .5, 8, -.4, .56, .6, -.42); }, tiap: (p, t) => { mati = t * .62; } },
    { l: 2.6, in() { mati = 9; }, saat: [[.5, () => { sfx('aum_gerhana'); shake = .42; api = 1.4; for (let i = 0; i < 40; i++) burst(T + (vr() - .5) * 9, 5 + vr() * 4, vr() * 2, 1, vr() < .5 ? '#6f8f4a' : '#c78a3a', .7, { g: 1.6, l: 2.6, s: 6 }); }], [.7, () => { PET.happy = 0; KIRU.kick(0, -1.6); }]], tiap: (p, t, dt) => { api = Math.max(0, api - dt * .7); } },
    { kata: [[TREE_, 'Raja Gerhana. Lebih tua dari Ibu, lebih tua dari Bara. Ia menunggu jantungku utuh supaya bisa menelannya sekaligus.', 1], [TREE_, 'Ia sudah di puncakku. Pergilah berpamitan pada kampung, lalu kembalilah. Yang di atas sana tidak semua orang pulang darinya.']], in() { langit = 0; H.back = 0; kameraKe(T - .3, 1.9, .8, .7, 1.3); redam(.25, 1); } },
    { l: .5 },
  ], usai, { gambar, beres() { SC.remove(G); for (const q of [sun, korona, hitam]) { q.material.map.dispose(); q.material.dispose(); q.geometry.dispose(); } g.dispose(); titik.material.dispose(); air(); } });
}
// ---- Raja Gerhana comes down ------------------------------------------------------------------------------------------
function momenRaja(usai) {
  const X = 0, Z = -.5, F = figure('akhir'); F.hide(); let ada = 0, y = 0, pose = 'akhir5', hisap = 0, lari = 0, kaki = 0, jalan, putih = 0, siluet = 0; const asap = (x, z, n = 1) => burst(x, .2 + vr() * .8, z, n, vr() < .6 ? '#241746' : '#6a4ad0', .7, { g: -1.4, l: 1.3, s: 11 });
  const gambar = (t, dt) => {
    if (WORLD.heart) { const n = (.45 + .1 * Math.sin(t * 9)) * (1 - .55 * hisap); WORLD.heart.scale.set(n, n * 1.4, n); WORLD.light.intensity = 22 * n; }
    if (!ada) return F.hide(); F.move(0, F.sq || 0, dt); F.sq = (F.sq || 0) * Math.exp(-dt * 5); F.show(pose === 'diam' ? 'akhir_diam' + (clock / 2.4 * 8 | 0) % 8 : pose, X, y, Z, false, 0, KIND.gerhana.wide); F.glow(putih, '#ffcf6a'); if (dt) putih = Math.max(0, putih - dt * .9);
  };
  const tapak = k => () => { sfx('tapak'); shake = Math.max(shake, .06 + k * .06); burst(X, .1, 2.4, 8 + k * 6, '#a8804a', 2 + k, { g: 5 }); lamp(X, 1.4, -3, '#ffc255', 10, 9, .4); };
  adegan_([
    { l: 2.8, in() { redam(.05, .5); dim(.8, 99); jalan = melangkah(-.2, 4.7); H.back = 1; PET.x = H.x - 1.1; kameraKe(X, 1.1, 1.2, .62, 1.5); PET.right = 1; }, saat: [[1.1, () => sfx('degup')], [2.1, () => sfx('degup')]], tiap: (p, t, dt) => { jalan(t); PET.x += (-1.35 - PET.x) * Math.min(1, dt * 4); PET.z += (4.95 - PET.z) * Math.min(1, dt * 4); lari = landai(p); for (let i = 0; i < 3; i++) if (vr() < dt * 50) { const a = vr() * 6.28, r = 5.4 * (1 - lari) + .6; asap(X + Math.cos(a) * r, .4 + Math.sin(a) * r * .7); } } },
    { l: 3.2, in() { kameraKe(X, 2.2, -2.2, .48, 1); redam(0, .4); }, saat: [[.4, tapak(0)], [1.3, tapak(1)], [2.1, tapak(2)], [2.75, () => { sfx('breath'); kameraKe(X, 4.4, -1, .74, 2.4, .35); }]], tiap: (p, t, dt) => { hisap = .5 * p; if (vr() < dt * 45) asap(X + (vr() - .5) * 3, -2.4); } },
    { l: .5, in() { ada = 1; y = 9; pose = 'akhir5'; ringAt(X, Z, 2.6, .5, '#ff6a3a'); }, tiap: p => { y = 9 * (1 - p * p); } },
    { l: 2.1, in() { y = 0; pose = 'akhir6'; F.sq = -.22; putih = .5; sfx('slam'); sfx('tapak'); flash(.7); shake = .75; wave(X, .6, Z, 1.8, .9); burst(X, .1, Z + .3, 90, '#ffc860', 7, { l: 1, g: 6 }); burst(X, .1, Z + .5, 60, '#8a6a44', 6, { l: 1.2, g: 7, s: 8, up: 2.4 }); ringAt(X, Z, 6, .9, '#ffe2a0').soft = 1; H.back = 1; kameraKe(X, 2.1, 1.1, .7, 4, .55); dim(.5, 99); }, saat: [[.8, () => { pose = 'akhir7'; }], [1.5, () => { pose = 'diam'; }]], tiap: (p, t, dt) => { const k = Math.min(1, t / .4); H.z = 4.7 + .55 * (1 - (1 - k) ** 2); PET.z = 4.95 + .5 * (1 - (1 - k) ** 2); } },
    { kata: [[KING_, 'Bayanganku habis. Bagus. Aku memang ingin mengunyahmu sendiri.', 2]], in() { pose = 'diam'; kameraKe(X, 2.7, .3, .5, 1.1, .42); redam(.15, 1); } },
    { l: 2.5, in() { pose = 'akhir3'; sfx('jelang'); kameraKe(X, 2.8, -.6, .5, 1.4, .5); }, tiap: (p, t, dt) => { hisap = .5 + .5 * landai(p); for (let i = 0; i < 3; i++) if (vr() < dt * 50) { const u = vr(); burst(X + (vr() - .5) * (1 - u), 2 + u * .4 + Math.sin(u * 3.1) * .8, -3.7 + u * 3.4, 1, '#ffd873', .35, { g: 0, l: .5, s: 6 }); } putih = Math.max(putih, .5 * landai(p)); lamp(X, 2.4, Z + 1.4, '#ffc255', 6 + 20 * p, 8, .2); } },
    { l: 2.2, in() { pose = 'akhir8'; F.sq = .12; putih = .9; sfx('aum_gerhana'); shake = .6; flash(.35); wave(X, 2.4, Z, 1.5, 1); rays(X, 2.6, Z + .6, 7, '#ffc255', 1.1); burst(X, 2.4, Z + .4, 80, '#ffd24a', 6, { l: 1, g: 0 }); kameraKe(X, 2, 1.6, .78, 1.6, .6); }, tiap: (p, t, dt) => { shake = Math.max(shake, .22 * (1 - p)); H.z = Math.min(5.7, H.z + dt * .25); } },
  ], usai, { gambar, beres() { F.hide(); F.busy = 0; H.back = 1; } });
}
const rajaDatang = lompat => { if (lompat) { sfx('aum_gerhana'); shake = .4; } banner(KING_, 'Yang menelan cahaya'); summon(p => p.of[0] === 'gerhana'); for (const f of FOES) if (f.k === 'gerhana' && !f.dead) { f.x = f.hx = 0; f.z = f.hz = -.5; f.in = 0; f.wait = Math.max(f.wait, 1.4); f.on = 1; f.n = f.mad = 0; } };
if (typeof CONTOH_ !== 'undefined') Object.assign(CONTOH_, { // ?adegan=...: one moment alone, nothing is saved
  menyatu: () => { siapContoh('padang', 1.7, -.6, { half2: 1, fused: 0, malam: 0 }); momenMenyatu(() => { flag('fused'); usaiContoh(); }); },
  malam: () => { siapContoh('padang', 8, .9, { malam: 0, naik: 0 }); momenMalam(() => { flag('malam'); air(); usaiContoh(); }); },
  raja: () => { siapContoh('puncak', 0, 5.4, { bayang: 1, last: 0, naik: 1 }); momenRaja(() => { rajaDatang(); state.bossOn = 0; for (const o of FOES) o.on = 0; usaiContoh(); }); },
});

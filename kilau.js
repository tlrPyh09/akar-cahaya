// PROTOTYPE - NOT FOR PRODUCTION
// The light show: the world dims for a breath while a skill is used, and the skill's own light falls
// on ground, trees and figures. Also circles of runes, pillars of light, rays, and a wave through the air.
'use strict';
const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches, GOLD_ = '#ffd37a', ICE_ = '#8fdcff', LEAF_ = '#c8f07a', WARM_ = '#ff9d42';
let LAMPS = [], BEAMS = [], RUNES = [], RAYS = [], SHOW = [], MOOD = { k: 0, to: 0, hold: 0 }, FLASH = 0, WAVE = { t: 9, l: 1, s: 0, x: 0, y: 0, z: 0 }, BULB = [], lastArc = 0;
function lightKit() {
  BULB = [...Array(matchMedia('(pointer:coarse)').matches ? 3 : 4)].map(() => { const l = new D3.PointLight('#ffffff', 0, 9, 1.4); l.position.set(0, -50, 0); SC.add(l); return l; });
  const near = m => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvec4 nearer=projectionMatrix*(mvPosition+vec4(0.,0.,1.1,0.));gl_Position.z=nearer.z/nearer.w*gl_Position.w;'); }; return m; };
  const shaft = tex(48, 64, B => { for (let y = 0; y < 64; y++) for (let x = 0; x < 48; x++) { const e = Math.abs(x - 23.5) / 24, streak = .72 + .28 * Math.sin(x * 1.9) * Math.sin(x * .7 + 1), up = Math.pow(y / 63, .7), v = Math.max(0, 1 - e * e * 1.15) * streak * up * (e < .22 ? 1.25 : .8), q = Math.min(255, Math.round(v * 6) / 6 * 235) | 0; B.set(x, y, col('#' + [q, q, q].map(n => n.toString(16).padStart(2, '0')).join(''))); } }, { wrap: D3.ClampToEdgeWrapping });
  BEAMS = [...Array(10)].map(() => { const g = new D3.PlaneGeometry(1, 1); g.translate(0, .5, 0); return addM(g, { map: shaft }); });
  const rune = tex(128, 128, B => { const R = mkRand(21), dot = (x, y, v) => B.set(Math.round(x), Math.round(y), col(v > .8 ? '#ffffff' : v > .5 ? '#b8b8b8' : '#6a6a6a')), ring = (r, w, v) => { for (let a = 0; a < 900; a++) for (let k = 0; k < w; k++) dot(63.5 + Math.cos(a / 900 * 6.2832) * (r - k), 63.5 + Math.sin(a / 900 * 6.2832) * (r - k), v); }; ring(62, 2, 1); ring(57, 1, .6); ring(44, 1, 1); ring(22, 1, .7);
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, c = Math.cos(a), s = Math.sin(a), G = [...Array(6)].map(() => [(R() * 5 | 0) - 2, (R() * 7 | 0) - 3]); for (let k = 1; k < 6; k++) for (let t = 0; t <= 1; t += .12) { const u = lerp(G[k - 1][0], G[k][0], t), v = lerp(G[k - 1][1], G[k][1], t) + 50.5; dot(63.5 + c * v - s * u, 63.5 + s * v + c * u, 1); } }
    for (const o of [0, Math.PI / 3]) for (let i = 0; i < 3; i++) { const a = o + i * 2.0944, b = a + 2.0944; for (let t = 0; t <= 1; t += .006) dot(63.5 + lerp(Math.cos(a), Math.cos(b), t) * 43, 63.5 + lerp(Math.sin(a), Math.sin(b), t) * 43, .7); } }, { wrap: D3.ClampToEdgeWrapping });
  RUNES = [...Array(4)].map(() => { const g = new D3.PlaneGeometry(2, 2); g.rotateX(-Math.PI / 2); const q = addM(g, { map: rune }); near(q.material); return q; });
  const star = tex(96, 96, B => { for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) { const dx = x - 47.5, dy = y - 47.5, r = Math.hypot(dx, dy) / 48; if (r > 1) continue; const a = Math.atan2(dy, dx), ray = Math.pow(Math.abs(Math.sin(a * 6 + 1) * Math.sin(a * 3.5 + .4)), 3), v = Math.max(0, (1 - r) * (.22 / (r + .16)) + ray * (1 - r) * .75), q = Math.min(255, Math.round(v * 7) / 7 * 255) | 0; if (q) B.set(x, y, col('#' + [q, q, q].map(n => n.toString(16).padStart(2, '0')).join(''))); } }, { wrap: D3.ClampToEdgeWrapping });
  RAYS = [...Array(6)].map(() => addM(new D3.PlaneGeometry(1, 1), { map: star }));
}
// ---- words the skills use ---------------------------------------------------------------------------
const lamp = (x, y, z, c, i, d = 8, l = .5, o = {}) => { LAMPS.push(Object.assign({ x, y: y + .7, z, c: lin(c === GOLD_ ? WARM_ : c), i: i * 1.7, d: d * 1.15, l, t: 0 }, o)); if (LAMPS.length > 40) LAMPS.shift(); };
const show = (k, x, z, s, c, l, o = {}) => { SHOW.push(Object.assign({ k, x, z, s, c: lin(c), l, t: 0 }, o)); if (SHOW.length > 40) SHOW.shift(); };
const beam = (x, z, s, c, l = .7, h = 9) => show('beam', x, z, s, c, l, { h }), rune = (x, z, s, c, l = 1, o) => show('rune', x, z, s, c, l, o), rays = (x, y, z, s, c, l = .35) => show('rays', x, z, s, c, l, { y });
const dim = (k, hold) => { if (k >= MOOD.to || MOOD.hold <= 0) { MOOD.to = k; MOOD.hold = hold; } else MOOD.hold = Math.max(MOOD.hold, hold * .6); }, flash = k => { FLASH = Math.max(FLASH, k * (CALM ? .35 : 1)); };
const wave = (x, y, z, s = 1, l = .55) => { if (!CALM) WAVE = { t: 0, l, s, x, y, z }; };
const draw_in = (x, y, z, r, n, c) => { for (let i = 0; i < n && FX.length < 380; i++) { const a = vr() * 6.283, q = r * (.6 + vr() * .5), h = vr() * 1.6, l = .32 + vr() * .16; FX.push({ x: x + Math.cos(a) * q, y: y + h, z: z + Math.sin(a) * q * .7, vx: -Math.cos(a) * q / l, vy: -h / l * .6, vz: -Math.sin(a) * q * .7 / l, t: 0, l, g: 0, s: 6, c: lin(c) }); } };
const embers = (x, z, r, n, c, l = 1.3) => { for (let i = 0; i < n && FX.length < 380; i++) { const a = vr() * 6.283, q = Math.sqrt(vr()) * r; FX.push({ x: x + Math.cos(a) * q, y: vr() * .4, z: z + Math.sin(a) * q * .7, vx: (vr() - .5) * .8, vy: 1.4 + vr() * 2.6, vz: 0, t: -vr() * .25, l: l * (.5 + vr() * .6), g: -.6, s: 4 + vr() * 3, c: lin(c) }); } };
// How dark it gets, for how long, and in which colour, per skill
const TONE = { cahaya: [.42, .45, GOLD_], putar: [.55, .7, GOLD_], hantam: [.5, .5, ICE_], hujan: [.8, 1.1, GOLD_], hakim: [1, 1.05, GOLD_], dinding: [.6, .7, ICE_], kubah: [.7, .8, GOLD_], terkam: [.6, .7, ICE_], lolong: [.75, .9, ICE_], purba: [.9, 1.1, '#a9b8ff'], akar: [1, 1.6, LEAF_] };
function opening(id) { const q = TONE[id]; if (!q) return; dim(q[0], q[1]); const c = q[2], big = q[0] > .5; rune(H.x, H.z, big ? 2.1 : 1.35, c, big ? 1.1 : .7, { spin: big ? 1.6 : 2.4 }); lamp(H.x, 1.2, H.z + .7, c, big ? 26 : 13, big ? 10 : 7, big ? .7 : .45, { grow: 1 }); draw_in(H.x, .3, H.z, big ? 2.6 : 1.6, big ? 34 : 14, c); if (big) embers(H.x, H.z, 1.6, 22, c); }
const FINISH = {
  cahaya() { flash(.25); rays(H.x + H.right * .8, 1.1, H.z + .1, 2.6, GOLD_); },
  putar() { lamp(H.x, 1, H.z + .6, GOLD_, 22, 8, .3); embers(H.x, H.z, 2.4, 10, GOLD_, .8); wave(H.x, .9, H.z, .45, .4); },
  hantam(x, z) { flash(.45); lamp(x, 1.2, z + .5, ICE_, 34, 8, .35); rays(x, 1.1, z + .2, 4, ICE_); wave(x, 1, z, .8); },
  hujan(x, z) { lamp(x, .9, z + .4, GOLD_, 17, 6, .4); beam(x, z, .8, GOLD_, .45, 7); },
  hakim(x, z) { flash(1); lamp(x, 1.6, z + .8, '#ffb866', 58, 15, .95); beam(x, z, 3.6, '#ffc873', 1.05, 12); rays(x, 1, z + .3, 8, '#ffe9b0', .5); rune(x, z, 3.1, GOLD_, 1.3, { spin: .7 }); embers(x, z, 3, 60, GOLD_, 1.7); wave(x, .8, z, 1.7, .75); },
  dinding(x, z) { flash(.35); rays(x, 1.2, z, 4, ICE_); embers(x, z, 1.6, 20, ICE_); },
  kubah(x, z) { flash(.5); beam(x, z, 3.6, GOLD_, 1, 8); rune(x, z, 2.7, GOLD_, tune.kubah_time, { spin: .35, keep: 1 }); wave(x, .8, z, .9, .7); },
  terkam(x, z) { flash(.35); lamp(x, 1, z + .5, ICE_, 30, 8, .4); rays(x, .9, z + .2, 4.4, ICE_); wave(x, .7, z, .8); },
  lolong(x, z) { flash(.5); lamp(x, 1.4, z + .6, ICE_, 30, 13, .9); beam(x, z, 2, ICE_, .9, 9); for (let i = 0; i < 3; i++) later(i * .2, () => wave(x, 1, z, .9, .6)); rune(x, z, 2.6, ICE_, 1.2, { spin: -1.2 }); },
  purba(x, z) { flash(.5); lamp(x, 1.6, z + .7, '#a9c4ff', 46, 14, 1.2); beam(x, z, 3, '#a9c4ff', 1.2, 12); rune(x, z, 3.2, '#a9c4ff', 1.6, { spin: 1 }); embers(x, z, 2.6, 46, '#bfe4ff', 1.7); wave(x, 1, z, 1.5, .8); },
  akar(x, z) { flash(.45); lamp(x, 2.4, z + .8, LEAF_, 46, 17, .75); rune(x, z, 5, LEAF_, 1.1, { spin: .8 }); for (const q of foesIn(x, z, 10.5)) beam(q.x, q.z, 1.7, LEAF_, .7, 9); embers(x, z, 6, 40, LEAF_, 1.8); wave(x, .6, z, 1.6, .7); },
  balas(x, z) { flash(.55); lamp(x, 1.2, z + .6, '#ffe9a8', 45, 10, .5); rays(x, 1.1, z + .2, 5, '#ffe9a8'); wave(x, 1, z, 1); },
  naik(x, z) { beam(x, z, 2.4, GOLD_, 1.4, 11); rune(x, z, 2.2, GOLD_, 1.6, { spin: .9 }); embers(x, z, 1.6, 40, GOLD_, 2); flash(.4); },
};
const TERDENGAR = {}, finish = (id, x = H.x, z = H.z) => { const n = 'j_' + id; if (SFX[n] && id !== 'hakim' && !(clock - TERDENGAR[n] < 1.1 && clock >= TERDENGAR[n])) { TERDENGAR[n] = clock; sfx(n); } if (FINISH[id]) FINISH[id](x, z); };
// Three or four real lamps serve every light in the fight. A lamp stays with the light it has, and swells and fades: one that jumped to full
// strength, or from one place to another, made the whole screen blink at every cut of the sword.
const TEPI = new D3.Vector3();
function aturLampu(L, dt) {
  const n = BULB.filter(b => b.visible).length, best = L.slice(0, n), rest = [...best]; for (const b of BULB) { const l = b.k && L.find(l => l.k === b.k); b.l = l && (best.includes(l) || l.i > (best[n - 1] || l).i * .7) ? l : null; if (b.l) { const i = rest.indexOf(l); if (i >= 0) rest.splice(i, 1); } }
  for (const b of BULB) {
    if (!b.visible) continue; if (!b.l && rest.length && (b.intensity < 1.5 || !dt)) { b.l = rest.shift(); b.k = b.l.k; b.intensity = dt ? Math.min(b.intensity, 1.5) : 0; } const l = b.l, to = l ? l.i * tune.sinar : 0; if (l) { b.position.set(l.x, l.y, l.z); b.color.copy(l.c); b.distance = l.d; } else if (b.intensity < .05) b.k = null;
    b.intensity = dt ? b.intensity + (to - b.intensity) * (1 - Math.exp(-dt * (to > b.intensity ? tune.lampu_naik : tune.lampu_turun))) : to;
  }
}
// ---- every picture -----------------------------------------------------------------------------------
const FOELIGHT = { mother: '#6fe8cc', king: '#ff7a30', gerhana: '#ffc455', laras: '#8fc4ff', ngengat: '#ff9a4a', tua: '#ff8a4a' };
function kilau(t, dt) {
  const U = LENS.mix.uniforms, boss = FOES.find(f => f.on && KIND[f.k].boss && !f.dead), base = boss ? .26 : 0; if (MOOD.hold > 0) MOOD.hold -= dt; const to = Math.max(base, MOOD.hold > 0 ? MOOD.to : 0) * tune.remang; MOOD.k += (to - MOOD.k) * (1 - Math.exp(-dt * (to > MOOD.k ? 13 : 3.6)));
  if (scene === 'title') MOOD.k = 0; { const f = .5 + .5 * tune.awan; SUNL.intensity = A.sun[1] * (1 + .3 * f) * (1 - .84 * MOOD.k); SKY.intensity = A.sky[2] * (1 - .3 * f) * (1 - .6 * MOOD.k); } FLASH = Math.max(0, FLASH - dt * 3.2);
  U.dk.value = MOOD.k; U.sp.value.set(alih(H.x, KAM.x), alih(H.z, KAM.z), 3.4); U.fl.value = FLASH * tune.kilat; U.ck.value = tune.awan * (A.fog ? .55 : 1); U.cw.value = t % 6000;
  { const w = WAVE, p = w.t / w.l; w.t += dt; if (p < 1) { V3.set(w.x, w.y, w.z).project(CAM); U.sh.value.set(V3.x * .5 + .5, V3.y * .5 + .5, .02 + .42 * Math.sqrt(p) * (.6 + .4 * w.s), .02 * w.s * (1 - p) * (1 - p)); } else U.sh.value.w = 0; }
  // Blows, cuts and shots carry light of their own
  for (const r of RING) if (r.soft && !r.lit) { r.lit = 1; lamp(r.x, .9, r.z + .4, r.c, 9 + r.r * 5, 4 + r.r * 1.8, .4); } if (H.arc > 0 && !(lastArc > 0 && lastArc <= H.arc)) { const a = (BARANG[state.gear.senjata] || {}).arc; lamp(H.x + H.right, 1.1, H.z + .6, '#ffffff', 7, 5, .22, { c: a ? new D3.Color(a[0] / 3, a[1] / 3, a[2] / 3) : lin('#ffe2b0') }); } lastArc = H.arc;
  for (const l of LAMPS) l.t += dt; LAMPS = LAMPS.filter(l => l.t < l.l); const L = LAMPS.map(l => { const p = l.t / l.l; return { k: l, x: l.x, y: l.y, z: l.z, c: l.c, d: l.d, i: l.i * (l.grow ? Math.min(1, p * 5) * (1 - Math.max(0, p - .55) / .45) : (1 - p) * (1 - p)) }; });
  for (const z of ZONA) { const o = Math.min(1, z.t * 4, (z.l - z.t) * 2); L.push({ k: z, x: z.x, y: 1.5, z: z.z + .4, c: lin(z.k === 'kubah' ? GOLD_ : ICE_), d: 8, i: 26 * o * (1 + .12 * Math.sin(t * 6)) }); } for (const s of SHOT) { if (s.mine && dt && FX.length < 360) { const a = s.x - (s.vx || 0) * .02; for (let i = 0; i < 2; i++) FX.push({ x: a, y: .4 + vr() * 1.6, z: s.z + (vr() - .5) * .5, vx: (vr() - .5) * 1.5, vy: .4 + vr(), vz: 0, t: 0, l: .35 + vr() * .4, g: -.4, s: 5, c: lin(s.api ? AMBER : GOLD_) }); } L.push({ k: s, x: s.x, y: s.y || .9, z: s.z + .3, c: lin(s.api ? AMBER : s.mine ? GOLD_ : s.c || '#ff6f8e'), d: s.mine ? 8 : 5, i: s.mine ? 38 : 9 }); }
  if (boss) L.push({ k: boss, x: boss.x, y: 2.2 + (boss.y || 0), z: boss.z + 1.3, c: lin(FOELIGHT[boss.k]), d: 9, i: 13 + 4 * Math.sin(t * 3) + (boss.act === 'warn' ? 16 : 0) }); if (PET.giant > 0) L.push({ k: PET, x: PET.x, y: 1.4, z: PET.z + .8, c: lin(ICE_), d: 7, i: 13 });
  L.sort((a, b) => b.i - a.i); aturLampu(L, dt);
  { const s = lin(A.sun[0]), k = 1 - MOOD.k * .8, l = L[0], g = l ? Math.min(1.6, l.i / 22) * tune.sinar : 0; V3.set(l ? l.c.r * g : 0, l ? l.c.g * g : 0, l ? l.c.b * g : 0); TEPI.lerp(V3, dt ? 1 - Math.exp(-dt * tune.lampu_naik) : 1); RIM.value.set(s.r * k, s.g * k, s.b * k).multiplyScalar(A.fog ? .95 : 1.05).add(TEPI); }
  const N = { beam: 0, rune: 0, rays: 0 }, P = { beam: BEAMS, rune: RUNES, rays: RAYS }; for (const k in P) for (const q of P[k]) q.visible = false; for (const s of SHOW) s.t += dt; SHOW = SHOW.filter(s => s.t < s.l);
  for (let i = SHOW.length - 1; i >= 0; i--) { const s = SHOW[i], q = P[s.k][N[s.k]++]; if (!q) continue; const p = s.t / s.l, e = 1 - (1 - Math.min(1, s.t * 7)) ** 3; q.visible = true; q.material.color.copy(s.c);
    if (s.k === 'beam') { q.position.set(s.x, 0, s.z - .12); q.rotation.set(-.12, 0, 0); q.scale.set(s.s * (.35 + .65 * e) * (1 - p * .55), s.h, 1); q.material.opacity = Math.min(1, s.t * 14) * (1 - p) * .85; q.material.color.multiplyScalar(1.5); }
    else if (s.k === 'rune') { if (s.keep) { s.x = H.x; s.z = H.z; } q.position.set(s.x, .07, s.z); q.rotation.y = t * (s.spin || 1); const r = s.s * (.55 + .45 * e); q.scale.set(r, 1, r * .85); q.material.opacity = Math.min(1, s.t * 8, (s.l - s.t) * 3) * (s.keep ? .5 : .9); q.material.color.multiplyScalar(1.7); }
    else { q.position.set(s.x, s.y, s.z); q.quaternion.copy(CAM.quaternion); q.rotateZ(s.x * 3 + p * .5); q.scale.setScalar(s.s * (.5 + .7 * e)); q.material.opacity = (1 - p) * (1 - p); q.material.color.multiplyScalar(1.6); } }
}
const quiet = () => { LAMPS = []; SHOW = []; MOOD.hold = 0; FLASH = 0; WAVE.t = 9; };

// PROTOTYPE - NOT FOR PRODUCTION
// The pixel sculptor: every figure is built from solid shapes, drawn straight onto the pixel grid
// with palette ramps, outlines and per-pixel light, so gear shows from every side.
'use strict';
// ---- Small maths -------------------------------------------------------------------------
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const ss = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
function h2(x, y, s = 0) { let n = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 1274126177)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); n ^= n >>> 16; return (n >>> 0) / 4294967296; }
function vn(x, y, s) { const a = Math.floor(x), b = Math.floor(y), f = x - a, g = y - b, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h2(a, b, s), h2(a + 1, b, s), u), lerp(h2(a, b + 1, s), h2(a + 1, b + 1, s), u), v); }
const fbm = (x, y, s = 0) => vn(x, y, s) * .55 + vn(x * 2.1, y * 2.1, s + 7) * .3 + vn(x * 4.3, y * 4.3, s + 13) * .15;
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - .47);
const bay = (x, y) => BAY[(y & 3) * 4 + (x & 3)];
function mkRand(s) { return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const vr = mkRand(77); // looks only; gameplay reads rng()
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x]; }

// ---- Materials: a dark-to-light ramp, shadows cooler and lights warmer ----------------------
const MATS = [null];
function mat(r, o = {}) { const m = { r: r.map(hex), n: r.length, metal: o.metal || 0, glow: o.glow || 0, tex: o.tex || 0, i: MATS.length }; MATS.push(m); return m; }
const glow = (h, g = 1) => mat([h, h], { glow: g });
const K = {
  steel: mat(['#10142e', '#263058', '#465889', '#7589bb', '#b3c6ea', '#f4f8ff'], { metal: 1 }),
  gold: mat(['#43200f', '#84460f', '#cc8420', '#ffc845', '#fff0a4'], { metal: .8 }),
  red: mat(['#2b0a26', '#5c1235', '#9c1f3c', '#d84246', '#ff8259']),
  under: mat(['#0b0c1c', '#191c36', '#2b3157', '#434b7a']),
  skin: mat(['#5a2b34', '#a05a4c', '#e0a07a', '#ffd6ab']),
  bark: mat(['#0a1a26', '#12363c', '#1d5c50', '#3a9068', '#8ed88a'], { metal: .35 }),
  moss: mat(['#0c2a26', '#17513c', '#2f8650', '#7ccb5e', '#d8f58a']),
  bone: mat(['#3a2c4a', '#7c6a7a', '#bfae9f', '#f1e6c8', '#fffbe8']),
  obsid: mat(['#0c0710', '#1e0e1c', '#3a1826', '#66262f', '#b8482f'], { metal: .9 }),
  white: mat(['#3a2f74', '#6d62ac', '#aaa2dc', '#e2dcfa', '#ffffff'], { metal: .8 }),
  blue: mat(['#0f1440', '#1f2f7d', '#3560c4', '#66a6f2', '#c0ecff']),
  teal: mat(['#08202e', '#0d4650', '#178076', '#46c79a', '#b8f7c4']),
  wood: mat(['#1c0f1c', '#3d2028', '#6b3a2e', '#a3663c', '#dfa35c']),
  cloth: mat(['#1b1636', '#36295c', '#5d4690', '#9372c4', '#cfb1ef']),
  gCyan: glow('#7dfcff'), gMint: glow('#8dffb8'), gGold: glow('#ffe27a'), gWhite: glow('#fffbe0'), gRed: glow('#ff4a3d'),
  gLava: glow('#ff8a2b'), gLavaHi: glow('#ffe07a'), gPink: glow('#ff7ad9'), gViolet: glow('#b48bff'), gSpore: glow('#c8ff6a'), dark: mat(['#05050d', '#0a0a18']),
  pet: mat(['#16103c', '#2b2470', '#4644a8', '#6c74d8', '#b4c4ff']), petB: mat(['#3c3a7d', '#7a86c9', '#b9cdf3', '#effaff']),
  chit: mat(['#1c0a24', '#43163d', '#7a2650', '#bb4a5c', '#f79a72'], { metal: .5 }),
  petal: mat(['#3a0a3f', '#7d1764', '#cf2f83', '#ff6d9d', '#ffc4c9']),
  stem: mat(['#0b2430', '#14493f', '#2b7c4a', '#79bd55']),
  hide: mat(['#0a0a1c', '#191a3a', '#2f2f5e', '#50508c', '#8886bd']),
  rock: mat(['#120c1a', '#2a1d30', '#4a3444', '#755660', '#ad8a86']), stone: mat(['#141a34', '#2a3558', '#4b5c82', '#7e93ae', '#c0d2d6'], { tex: .25 }),
  toad: mat(['#0d2030', '#1b4350', '#337468', '#6bab7c', '#c0e2a0'], { tex: .3 }),
  cap: mat(['#2a0f4c', '#55218a', '#8c3cc4', '#c96be6', '#ffb5ee']), gill: mat(['#4a2a78', '#9a63c0', '#e7a8e2'], { glow: .45 }),
  sil: mat(['#0a0d24', '#131a3c', '#1f2a58']),
};
// ---- The z-buffered sculptor -----------------------------------------------------------------
const CP = Math.cos(.46), SP = Math.sin(.46), SB = 360;
const zb = new Float32Array(SB * SB), nX = new Float32Array(SB * SB), nY = new Float32Array(SB * SB), nZ = new Float32Array(SB * SB), mb = new Uint8Array(SB * SB), ib = new Uint16Array(SB * SB);
let sw = 0, sh = 0, sox = 0, soy = 0, pid = 0, M = null; const mst = [];
const mm = (a, b) => [a[0] * b[0] + a[1] * b[4] + a[2] * b[8], a[0] * b[1] + a[1] * b[5] + a[2] * b[9], a[0] * b[2] + a[1] * b[6] + a[2] * b[10], a[0] * b[3] + a[1] * b[7] + a[2] * b[11] + a[3],
  a[4] * b[0] + a[5] * b[4] + a[6] * b[8], a[4] * b[1] + a[5] * b[5] + a[6] * b[9], a[4] * b[2] + a[5] * b[6] + a[6] * b[10], a[4] * b[3] + a[5] * b[7] + a[6] * b[11] + a[7],
  a[8] * b[0] + a[9] * b[4] + a[10] * b[8], a[8] * b[1] + a[9] * b[5] + a[10] * b[9], a[8] * b[2] + a[9] * b[6] + a[10] * b[10], a[8] * b[3] + a[9] * b[7] + a[10] * b[11] + a[11]];
const push = () => mst.push(M), pop = () => { M = mst.pop(); };
const tr = (x, y, z) => { M = mm(M, [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z]); };
const sc = (x, y = x, z = x) => { M = mm(M, [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0]); };
const RX = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, -s, 0, 0, s, c, 0]; };
const RY = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 0, 1, 0, 0, -s, 0, c, 0]; };
const RZ = a => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, 0, s, c, 0, 0, 0, 0, 1, 0]; };
const rX = a => { M = mm(M, RX(a)); }, rY = a => { M = mm(M, RY(a)); }, rZ = a => { M = mm(M, RZ(a)); };
function sBegin(w, h, ox, oy, yaw = 0, scale = 1) {
  sw = w; sh = h; sox = ox; soy = oy; pid = 0; mst.length = 0; const n = w * h; zb.fill(-1e6, 0, n); mb.fill(0, 0, n);
  M = mm([1, 0, 0, 0, 0, -CP, SP, 0, 0, SP, CP, 0], RY(yaw)); if (scale !== 1) sc(scale);
}
function prim(type, A, m, o) {
  const a = A[0], b = A[1], c = A[2], d = A[4], e = A[5], f = A[6], g = A[8], h = A[9], i = A[10];
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g); if (Math.abs(det) < 1e-9) return;
  const k = 1 / det, i0 = (e * i - f * h) * k, i1 = (c * h - b * i) * k, i2 = (b * f - c * e) * k, i3 = (f * g - d * i) * k, i4 = (a * i - c * g) * k, i5 = (c * d - a * f) * k, i6 = (d * h - e * g) * k, i7 = (b * g - a * h) * k, i8 = (a * e - b * d) * k;
  const cx = A[3] + sox, cy = A[7] + soy, cz = A[11];
  const hx = type === 0 ? Math.hypot(a, b, c) : Math.abs(a) + Math.abs(b) + Math.abs(c), hy = type === 0 ? Math.hypot(d, e, f) : Math.abs(d) + Math.abs(e) + Math.abs(f);
  const x0 = Math.max(0, Math.floor(cx - hx)), x1 = Math.min(sw - 1, Math.ceil(cx + hx)), y0 = Math.max(0, Math.floor(cy - hy)), y1 = Math.min(sh - 1, Math.ceil(cy + hy));
  const fn = o && o.fn, cut = o && o.cut !== undefined ? o.cut : -9, inn = o && o.inn, tp = o && o.taper !== undefined ? o.taper : 1, mm_ = (1 + tp) / 2, nn = (tp - 1) / 2, dith = o && o.dith; pid++;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (dith && ((x + y) & 1)) continue;
    const ox = x + .5 - cx, oy = y + .5 - cy, px = i0 * ox + i1 * oy, py = i3 * ox + i4 * oy, pz = i6 * ox + i7 * oy;
    let t, lx, ly, lz, nx, ny, nz, mt = m;
    if (type === 0) {
      const qa = i2 * i2 + i5 * i5 + i8 * i8, qb = px * i2 + py * i5 + pz * i8, qc = px * px + py * py + pz * pz - 1, ds = qb * qb - qa * qc; if (ds < 0) continue;
      const sq = Math.sqrt(ds); t = (-qb + sq) / qa; ly = py + t * i5;
      if (ly < cut) { t = (-qb - sq) / qa; ly = py + t * i5; if (ly < cut) continue; if (inn) mt = inn; }
      lx = px + t * i2; lz = pz + t * i8; nx = lx; ny = ly; nz = lz;
    } else if (type === 1) {
      let lo = -1e9, hi = 1e9, ax = 0;
      for (let j = 0; j < 3; j++) { const p = j === 0 ? px : j === 1 ? py : pz, q = j === 0 ? i2 : j === 1 ? i5 : i8; if (Math.abs(q) < 1e-7) { if (p < -1 || p > 1) { lo = 1; hi = 0; break; } continue; } let u = (-1 - p) / q, v = (1 - p) / q; if (u > v) { const w = u; u = v; v = w; } if (u > lo) lo = u; if (v < hi) { hi = v; ax = j; } }
      if (lo > hi) continue; t = hi; lx = px + t * i2; ly = py + t * i5; lz = pz + t * i8; nx = ax === 0 ? Math.sign(lx) : 0; ny = ax === 1 ? Math.sign(ly) : 0; nz = ax === 2 ? Math.sign(lz) : 0;
    } else {
      t = -1e9; const r = mm_ + nn * py, qa = i2 * i2 + i8 * i8 - nn * nn * i5 * i5, qb = px * i2 + pz * i8 - nn * i5 * r, qc = px * px + pz * pz - r * r;
      if (Math.abs(qa) > 1e-9) { const ds = qb * qb - qa * qc; if (ds >= 0) { const sq = Math.sqrt(ds); for (const u of [(-qb + sq) / qa, (-qb - sq) / qa]) { const v = py + u * i5; if (v >= -1 && v <= 1 && mm_ + nn * v >= 0 && u > t) { t = u; nx = px + u * i2; nz = pz + u * i8; ny = -nn * (mm_ + nn * v); } } } }
      if (Math.abs(i5) > 1e-9) for (const s of [-1, 1]) { const u = (s - py) / i5, rr = mm_ + nn * s, X = px + u * i2, Z = pz + u * i8; if (u > t && X * X + Z * Z <= rr * rr) { t = u; nx = 0; ny = s; nz = 0; } }
      if (t < -1e8) continue; lx = px + t * i2; ly = py + t * i5; lz = pz + t * i8;
    }
    const z = t + cz, q = y * sw + x; if (z <= zb[q]) continue;
    if (fn) { const r = fn(lx, ly, lz, x, y); if (r === 0) continue; if (r) mt = r; }
    let vx = i0 * nx + i3 * ny + i6 * nz, vy = i1 * nx + i4 * ny + i7 * nz, vz = i2 * nx + i5 * ny + i8 * nz; const l = (vz < 0 ? -1 : 1) / (Math.hypot(vx, vy, vz) || 1);
    zb[q] = z; nX[q] = vx * l; nY[q] = vy * l; nZ[q] = vz * l; mb[q] = mt.i; ib[q] = pid;
  }
}
const place = (cx, cy, cz, rx, ry, rz, o) => { let A = mm(M, [1, 0, 0, cx, 0, 1, 0, cy, 0, 0, 1, cz]); if (o) { if (o.ry) A = mm(A, RY(o.ry)); if (o.rx) A = mm(A, RX(o.rx)); if (o.rz) A = mm(A, RZ(o.rz)); } return mm(A, [rx, 0, 0, 0, 0, ry, 0, 0, 0, 0, rz, 0]); };
const Eb = (cx, cy, cz, rx, ry, rz, m, o) => prim(0, place(cx, cy, cz, rx, ry, rz, o), m, o);
const Bx = (cx, cy, cz, rx, ry, rz, m, o) => prim(1, place(cx, cy, cz, rx, ry, rz, o), m, o);
function Lb(p, q, r1, r2, m, o) { // a tapered limb from p to q
  let ux = (q[0] - p[0]) / 2, uy = (q[1] - p[1]) / 2, uz = (q[2] - p[2]) / 2; const l = Math.hypot(ux, uy, uz) || 1e-3, a = ux / l, b = uy / l, c = uz / l;
  let sx, sy, sz; if (Math.abs(b) < .9) { sx = c; sy = 0; sz = -a; } else { sx = 1 - a * a; sy = -a * b; sz = -a * c; } const n = Math.hypot(sx, sy, sz); sx /= n; sy /= n; sz /= n;
  const tx = b * sz - c * sy, ty = c * sx - a * sz, tz = a * sy - b * sx, F = (o && o.flat) || 1;
  prim(2, mm(M, [sx * r1, ux, tx * r1 * F, (p[0] + q[0]) / 2, sy * r1, uy, ty * r1 * F, (p[1] + q[1]) / 2, sz * r1, uz, tz * r1 * F, (p[2] + q[2]) / 2]), m, { ...o, taper: r2 / r1 });
}
function curve(pts, r1, r2, m, o) { for (let i = 0; i < pts.length - 1; i++) { const a = lerp(r1, r2, i / (pts.length - 1)), b = lerp(r1, r2, (i + 1) / (pts.length - 1)); Lb(pts[i], pts[i + 1], a, b, m, o); if (b > 1) Eb(...pts[i + 1], b, b, b, m, o); } }
const tv = p => [M[0] * p[0] + M[1] * p[1] + M[2] * p[2] + M[3] + sox, M[4] * p[0] + M[5] * p[1] + M[6] * p[2] + M[7] + soy, M[8] * p[0] + M[9] * p[1] + M[10] * p[2] + M[11]];
function T3(p, q, r, m, o) {
  const a = tv(p), b = tv(q), c = tv(r), ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(ar) < 1e-6) return; if (!o || !o.same) pid++;
  let ux = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), uy = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), uz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); const l = (uz < 0 ? -1 : 1) / (Math.hypot(ux, uy, uz) || 1); ux *= l; uy *= l; uz *= l;
  const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(sw - 1, Math.ceil(Math.max(a[0], b[0], c[0]))), y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(sh - 1, Math.ceil(Math.max(a[1], b[1], c[1]))), D = o && o.dith;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    if (D && ((x + y) & 1)) continue; const X = x + .5, Y = y + .5, w1 = ((X - a[0]) * (c[1] - a[1]) - (Y - a[1]) * (c[0] - a[0])) / ar, w2 = ((b[0] - a[0]) * (Y - a[1]) - (b[1] - a[1]) * (X - a[0])) / ar, w0 = 1 - w1 - w2;
    if (w0 < -.02 || w1 < -.02 || w2 < -.02) continue; const z = a[2] * w0 + b[2] * w1 + c[2] * w2, i = y * sw + x; if (z <= zb[i]) continue;
    zb[i] = z; nX[i] = ux; nY[i] = uy; nZ[i] = uz; mb[i] = m.i; ib[i] = pid;
  }
}
const Q4 = (a, b, c, d, m, o) => { T3(a, b, c, m, o); T3(a, c, d, m, { ...o, same: 1 }); };
// ---- Shading to two layers: colour, and light the figure gives or catches ----------------------
function mkSpr(w, h, ox, oy) { const [c, x] = mkCanvas(w, h), [e, ex] = mkCanvas(w, h), im = x.createImageData(w, h), ie = ex.createImageData(w, h); return { w, h, ox, oy, c, x, e, ex, im, ie, u: new Uint32Array(im.data.buffer), v: new Uint32Array(ie.data.buffer) }; }
const pk = (r, g, b) => (255 << 24 | (b > 255 ? 255 : b) << 16 | (g > 255 ? 255 : g) << 8 | (r > 255 ? 255 : r)) >>> 0;
const NOL = new Uint8Array(256); NOL[0] = 1; // light itself gets no dark outline
function sFinish(S, o = {}) {
  if (!NOL[255]) { NOL[255] = 1; for (const m of MATS) if (m && m.glow >= 1) NOL[m.i] = 1; }
  const w = sw, h = sh, u = S.u, v = S.v, L = o.lights || [], fill = o.fill || 0, flash = o.flash || 0, sil = o.sil, oc = o.out || [9, 8, 22], OUT = pk(oc[0], oc[1], oc[2]), BLK = pk(0, 0, 0);
  for (let y = 0, q = 0; y < h; y++) for (let x = 0; x < w; x++, q++) {
    const mi = mb[q];
    if (!mi) { const near = (x > 0 && !NOL[mb[q - 1]]) || (x < w - 1 && !NOL[mb[q + 1]]) || (y > 0 && !NOL[mb[q - w]]) || (y < h - 1 && !NOL[mb[q + w]]); u[q] = near ? OUT : 0; v[q] = near ? (o.rim ? pk(o.rim[0], o.rim[1], o.rim[2]) : BLK) : 0; continue; }
    const m = MATS[mi], a = nX[q], b = nY[q], c = nZ[q];
    if (sil) { const e = c < .45 ? 1 : 0; u[q] = e ? pk(40, 56, 110) : pk(14, 18, 44); v[q] = e ? pk(28, 60, 110) : BLK; continue; }
    if (flash) { u[q] = pk(255, 255, 255); v[q] = pk(255 * flash, 250 * flash, 235 * flash); continue; }
    if (m.glow >= 1) { const r = m.r[1]; u[q] = pk(r[0] * .3, r[1] * .3, r[2] * .3); v[q] = pk(r[0] * .92, r[1] * .92, r[2] * .92); continue; }
    const dif = Math.max(0, -.5 * a - .66 * b + .56 * c); let lum = .1 + .66 * dif - .14 * b;
    if (m.metal) { const s = Math.max(0, -.3 * a - .42 * b + .857 * c), s2 = s * s, s8 = s2 * s2 * s2 * s2; lum += m.metal * (s8 * s8 * .55 - .1 + (b > .25 && b < .5 ? .14 : 0)); }
    const z = zb[q], id = ib[q]; let occ = 0;
    if (x > 0 && ib[q - 1] !== id && zb[q - 1] > z + 1.2) occ = 1; if (x < w - 1 && ib[q + 1] !== id && zb[q + 1] > z + 1.2) occ = 1; if (y > 0 && ib[q - w] !== id && zb[q - w] > z + 1.2) occ = 1.4; if (y < h - 1 && ib[q + w] !== id && zb[q + w] > z + 1.6) occ = Math.max(occ, .7);
    let I = lum * m.n - .55 + (m.tex ? (h2(x >> 1, y >> 1, id) - .5) * m.tex * m.n : 0) - occ * .9; I = I < 0 ? 0 : I > m.n - 1 ? m.n - 1 : Math.round(I);
    const C = m.r[I]; let er = C[0] * (fill + m.glow), eg = C[1] * (fill + m.glow), eb = C[2] * (fill + m.glow);
    for (const l of L) { const d = a * l.x + b * l.y + c * l.z; if (d < .22) continue; const k = (d > .86 ? 1 + m.metal * .9 : d > .55 ? .55 : .24) * (.24 + m.metal * .08), al = .4 + (C[0] + C[1] + C[2]) / 900; er += l.r * k * al; eg += l.g * k * al; eb += l.b * k * al; }
    u[q] = pk(C[0], C[1], C[2]); v[q] = pk(er | 0, eg | 0, eb | 0);
  }
  S.x.putImageData(S.im, 0, 0); S.ex.putImageData(S.ie, 0, 0); return S;
}
function bake(w, h, ox, oy, fn, o = {}) { const S = mkSpr(w, h, ox, oy); sBegin(w, h, ox, oy, o.yaw || 0, o.scale || 1); fn(); sFinish(S, o); S.im = S.ie = S.u = S.v = null; return S; }

// ---- Pixel type: a 5x7 letter set, drawn dot by dot -------------------------------------------
const GLY = '000000000000005F00000007000700147F147F14242A7F2A12231308646236495620500008070300001C2241000041221C002A1C7F1C2A08083E080800807030000808080808000060600020100804023E5149453E00427F400072494949462141494D331814127F1027454545393C4A49493141211109073649494936464949291E0000140000004034000000081422411414141414004122140802015909063E415D594E7C1211127C7F494949363E414141227F4141413E7F494949417F090909013E414151737F0808087F00417F41002040413F017F081422417F404040407F021C027F7F0408107F3E4141413E7F090909063E4151215E7F09192946264949493203017F01033F4040403F1F2040201F3F4038403F631408146303047804036159494D43007F4141410204081020004141417F04020102044040404040000307080020545478407F284444383844444428384444287F385454541800087E090218A4A49C787F0804047800447D40002040403D007F1028440000417F40007C047804787C080404783844444438FC1824241818242418FC7C08040408485454542404043F44243C4040207C1C2040201C3C4030403C44281028444C9090907C4464544C440008364100000077000000413608000201020402';
const GW = {}; for (let i = 0; i < 95; i++) { const cols = []; for (let j = 0; j < 5; j++) cols.push(parseInt(GLY.substr((i * 5 + j) * 2, 2), 16)); if (i === 0) { GW[' '] = [0, 0, 0]; continue; } while (cols.length > 1 && !cols[0]) cols.shift(); while (cols.length > 1 && !cols[cols.length - 1]) cols.pop(); GW[String.fromCharCode(32 + i)] = cols; }
const txW = s => { let w = 0; for (const c of s) w += (GW[c] || GW['?']).length + 1; return w - 1; };
const txC = new Map();
function txt(g, s, x, y, col = '#fff', al = 'left', out = '#0a0a1e') {
  s = String(s); const k = s + col + out; let c = txC.get(k); const w = txW(s);
  if (!c) { if (txC.size > 500) txC.clear(); const [cv, q] = mkCanvas(w + 2, 11); for (const [cc, off] of out ? [[out, [[0, 1], [2, 1], [1, 0], [1, 2], [2, 2]]], [col, [[1, 1]]]] : [[col, [[1, 1]]]]) { q.fillStyle = cc; for (const [ox, oy] of off) { let X = ox; for (const ch of s) { const G = GW[ch] || GW['?']; G.forEach((b, i) => { for (let j = 0; j < 8; j++) if (b >> j & 1) q.fillRect(X + i, oy + j, 1, 1); }); X += G.length + 1; } } } c = cv; txC.set(k, c); }
  g.drawImage(c, Math.round(al === 'center' ? x - w / 2 : al === 'right' ? x - w : x) - 1, Math.round(y) - 1);
}
function wrap(s, w) { const o = []; let l = ''; for (const p of s.split(' ')) { if (l && txW(l + ' ' + p) > w) { o.push(l); l = p; } else l = l ? l + ' ' + p : p; } if (l) o.push(l); return o; }
const bigC = new Map(); // large lettering: thresholded to hard pixels, with a metal ramp
function big(g, s, x, y, size, cols = ['#fff8d8', '#ffd45e', '#d98a2b', '#8a4218'], outc = '#140a26') {
  const k = s + size + cols[0]; let c = bigC.get(k);
  if (!c) {
    const f = `bold ${size}px Georgia, "DejaVu Serif", serif`, [, m] = mkCanvas(4, 4); m.font = f; const w = Math.ceil(m.measureText(s).width) + 8, h = Math.ceil(size * 1.45), [cv, q] = mkCanvas(w, h);
    q.font = f; q.textBaseline = 'alphabetic'; q.fillStyle = '#fff'; q.fillText(s, 4, size * 1.05 | 0); const d = q.getImageData(0, 0, w, h), a = d.data, on = (X, Y) => X >= 0 && Y >= 0 && X < w && Y < h && a[(Y * w + X) * 4 + 3] > 120, B = []; for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) B.push(on(X, Y));
    const at = (X, Y) => X >= 0 && Y >= 0 && X < w && Y < h && B[Y * w + X], R = cols.map(hex), O = hex(outc), top = size * .3, bot = size * 1.08;
    for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) { const i = (Y * w + X) * 4; let p = null; if (at(X, Y)) { let t = clamp((Y - top) / (bot - top), 0, .999) * R.length + bay(X, Y) * .8; p = R[clamp(Math.floor(t), 0, R.length - 1)]; if (!at(X, Y - 1)) p = R[0]; if (!at(X, Y + 1)) p = R[R.length - 1]; } else for (let j = -1; j <= 2 && !p; j++) for (let l = -1; l <= 1; l++) if (at(X + l, Y - j)) { p = O; break; } if (p) { a[i] = p[0]; a[i + 1] = p[1]; a[i + 2] = p[2]; a[i + 3] = 255; } else a[i + 3] = 0; }
    q.putImageData(d, 0, 0); c = cv; bigC.set(k, c);
  }
  g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height / 2));
}
// ---- Hard-edged ground shapes -------------------------------------------------------------------
function elli(g, cx, cy, rx, ry) { cx = Math.round(cx); cy = Math.round(cy); for (let y = -Math.floor(ry); y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - y * y / (ry * ry)))); g.fillRect(cx - w, cy + y, w * 2 + 1, 1); } }
function ring(g, cx, cy, rx, ry, a0 = 0, a1 = TAU, th = 1) { const n = Math.ceil((rx + ry) * .8 * (a1 - a0) + 4); let lx, ly; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = Math.round(cx + Math.cos(a) * rx), y = Math.round(cy + Math.sin(a) * ry); if (x === lx && y === ly) continue; lx = x; ly = y; g.fillRect(x, y, th, th); } }
const lightC = new Map(); // light pools in stepped, dithered bands
function lightSpr(r, col) { r = Math.max(8, Math.round(r / 8) * 8); const k = r + '|' + col.join(); let c = lightC.get(k); if (c) return c; const [cv, x] = mkCanvas(r * 2, Math.round(r * 1.5)), h = cv.height, d = x.createImageData(cv.width, h); for (let j = 0; j < h; j++) for (let i = 0; i < r * 2; i++) { const D = Math.hypot((i + .5 - r) / r, (j + .5 - h / 2) / (h / 2)); if (D >= 1) continue; let f = (1 - D) * (1 - D) * (1 + D * .7); f = Math.max(0, Math.round(f * 14 + bay(i, j) * .9)) / 14; const q = (j * r * 2 + i) * 4; d.data[q] = col[0]; d.data[q + 1] = col[1]; d.data[q + 2] = col[2]; d.data[q + 3] = f * 255; } x.putImageData(d, 0, 0); if (lightC.size > 300) lightC.clear(); lightC.set(k, cv); return cv; }

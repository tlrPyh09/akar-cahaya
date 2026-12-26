// PROTOTYPE - NOT FOR PRODUCTION
// The painter: hard-edged plates, leaves and brush dabs in a small muted palette. No blur, no dither.
'use strict';
const pR = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), s | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pH = h => (255 << 24 | parseInt(h.slice(5, 7), 16) << 16 | parseInt(h.slice(3, 5), 16) << 8 | parseInt(h.slice(1, 3), 16)) >>> 0;
const C1 = {}, col = h => C1[h] || (C1[h] = pH(h));
class Buf {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); }
  set(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  poly(P, c, only) { c = typeof c === 'string' ? col(c) : c; let a = 1e9, b = -1e9; for (const p of P) { a = Math.min(a, p[1]); b = Math.max(b, p[1]); } for (let y = Math.floor(a); y <= b; y++) { const X = [], Y = y + .5; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; if ((p[1] <= Y) !== (q[1] <= Y)) X.push(p[0] + (Y - p[1]) / (q[1] - p[1]) * (q[0] - p[0])); } X.sort((m, n) => m - n); for (let i = 0; i < X.length - 1; i += 2) for (let x = Math.round(X[i]); x < Math.round(X[i + 1]); x++) if (!only || this.get(x, y)) this.set(x, y, c); } }
  line(x0, y0, x1, y1, c, only) { c = typeof c === 'string' ? col(c) : c; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); if (!only || this.get(x, y)) this.set(x, y, c); } }
  over(B, X, Y, flip) { for (let y = 0; y < B.h; y++) for (let x = 0; x < B.w; x++) { const c = B.d[y * B.w + x]; if (c) this.set(X + (flip ? B.w - 1 - x : x), Y + y, c); } }
  canvas() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; const x = c.getContext('2d'), im = x.createImageData(this.w, this.h); new Uint32Array(im.data.buffer).set(this.d); x.putImageData(im, 0, 0); return c; }
}
const INK = '#04060a';
// One plate: base shape, inner planes [colour, points], struck edges, then a black outline of its own.
function plate(B, P, base, planes = [], o = {}) {
  const T = new Buf(B.w, B.h); T.poly(P, base); for (const [c, q] of planes) q.length === 2 ? T.line(...q[0], ...q[1], c, 1) : T.poly(q, c, 1);
  const w = B.w, s = T.d.slice(), E = o.hi && col(o.hi), L = o.lo && col(o.lo), br = o.br === undefined ? .8 : o.br;
  for (let y = 0; y < B.h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!s[i]) continue; const up = !s[i - w], lf = !s[i - 1], dn = !s[i + w], rt = !s[i + 1]; if (E && (up || (lf && !dn)) && !rt && Math.sin(x * 1.7 + y * 2.3 + (o.s || 0)) < br * 2 - 1 + .4) T.d[i] = E; else if (L && (dn || rt)) T.d[i] = L; }
  const k = col(o.ink || INK), t = T.d.slice(); for (let y = 0; y < B.h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (t[i]) B.d[i] = t[i]; else if ((x && t[i - 1]) || (x < w - 1 && t[i + 1]) || (y && t[i - w]) || (y < B.h - 1 && t[i + w])) B.d[i] = k; }
}
// ---- Armour palettes: dark to light, then trim ----------------------------------------------
const AP = {
  jaga: { a: ['#0a171e', '#142f3d', '#2b4350', '#3d5c4c', '#5e7c65', '#8f9d90', '#d8d3af'], g: ['#5a3a24', '#8f7a3c', '#bfae68', '#e6dcae'], r: ['#2c0f20', '#5a1c28', '#7e2a30', '#a24541'] },
};
function knightFront(B, X, Y, A = AP.jaga) { // the Paladin facing the viewer, greatsword planted, shield at rest
  const fy = y => y > 43 ? 43 + (y - 43) * 1.2 : y, S = P => P.map(p => [p[0] + X, fy(p[1]) + Y]), a = A.a, g = A.g, r = A.r, pl = (P, b, q, o) => plate(B, S(P), b, (q || []).map(([c, m]) => [c, S(m)]), o), met = { hi: a[5], lo: a[0] }, gold = { hi: g[3], lo: g[0], br: .7 };
  // cape behind
  pl([[14, 21], [50, 21], [59, 32], [66, 50], [71, 63], [62, 67], [55, 65], [46, 69], [28, 66], [14, 66], [7, 61], [8, 40]], r[1], [[r[0], [[14, 21], [46, 21], [50, 66], [28, 66], [18, 66], [13, 40]]], [r[2], [[54, 27], [59, 33], [66, 50], [70, 62], [64, 66], [58, 48]]], [r[3], [[57, 32], [60, 36], [66, 52], [68, 61], [65, 62], [61, 48]]], [r[2], [[8, 40], [11, 40], [10, 62], [7, 61]]], [r[0], [[56, 34], [62, 65]]]], { lo: r[0] });
  // legs
  for (const [x, f] of [[19, 1], [36, -1]]) { const m = q => f > 0 ? x + q : x + 11 - q; const F = P => P.map(p => [m(p[0]), p[1]]);
    pl(F([[1, 48], [10, 48], [10, 57], [2, 57]]), a[1], [[a[2], F([[2, 48], [5, 48], [5, 57], [3, 57]])]], { lo: a[0] });
    pl(F([[1, 58], [10, 58], [10, 66], [2, 66]]), a[1], [[a[2], F([[1, 58], [7, 58], [6, 66], [2, 66]])], [a[4], F([[3, 59], [5, 59], [4, 66], [3, 66]])]], { lo: a[0] });
    pl(F([[-3, 67], [1, 65], [9, 65], [10, 70], [-4, 70]]), a[2], [[a[4], F([[-2, 67], [3, 65], [3, 67], [-3, 69]])], [a[6], [[m(-3), 68], [m(-1), 68]]]], { lo: a[0] });
    pl(F([[0, 53], [4, 51], [10, 53], [9, 59], [5, 61], [1, 59]]), a[3], [[a[4], F([[1, 53], [4, 52], [5, 56], [2, 58]])], [a[1], F([[7, 53], [10, 53], [9, 60], [6, 60]])]], met); }
  // long coat panels and tassets
  pl([[19, 40], [30, 41], [29, 60], [22, 62], [15, 58]], a[2], [[a[1], [[26, 40], [30, 41], [29, 60], [25, 61]]], [a[1], [[22, 43], [19, 59]]], [a[3], [[15, 57], [29, 59], [29, 60], [22, 62], [15, 59]]]], { hi: a[4], lo: a[0], br: .4 });
  pl([[34, 41], [45, 40], [50, 57], [43, 62], [35, 60]], a[1], [[a[2], [[35, 41], [39, 41], [41, 61], [35, 60]]], [a[0], [[43, 42], [45, 60]]], [a[3], [[35, 59], [50, 56], [50, 58], [43, 62], [35, 61]]]], { hi: a[3], lo: a[0], br: .4 });
  pl([[27, 41], [37, 41], [38, 61], [32, 66], [26, 61]], r[1], [[r[2], [[27, 41], [32, 41], [31, 64], [26, 61]]], [r[0], [[35, 41], [37, 41], [38, 61], [35, 63]]], [g[2], [[32, 46], [33, 46], [33, 58], [32, 58]]], [g[2], [[32, 49], [28, 46]]], [g[2], [[33, 49], [36, 46]]], [g[1], [[32, 53], [29, 51]]], [g[1], [[33, 53], [36, 51]]], [g[1], [[32, 57], [29, 60]]], [g[1], [[33, 57], [36, 60]]]], { lo: g[1] });
  pl([[17, 39], [28, 40], [27, 49], [21, 51], [15, 47]], a[3], [[a[4], [[17, 40], [22, 40], [20, 49], [16, 47]]], [a[1], [[25, 40], [28, 40], [27, 49], [24, 50]]], [a[1], [[16, 44], [28, 45]]]], met);
  pl([[36, 40], [47, 39], [49, 47], [43, 51], [37, 49]], a[2], [[a[3], [[37, 41], [40, 40], [41, 50], [37, 49]]], [a[1], [[44, 40], [47, 39], [49, 47], [45, 50]]], [a[0], [[37, 45], [48, 44]]]], met);
  // breastplate, fauld, belt
  pl([[20, 21], [44, 21], [46, 30], [42, 40], [22, 40], [18, 30]], a[1], [[a[3], [[21, 22], [32, 23], [31, 33], [23, 34], [19, 29]]], [a[4], [[22, 23], [28, 23], [25, 30], [21, 29]]], [a[2], [[33, 23], [40, 22], [41, 31], [33, 33]]], [a[0], [[23, 35], [42, 35], [41, 37], [23, 37]]], [a[2], [[23, 37], [33, 37], [32, 40], [23, 40]]], [a[0], [[32, 22], [32, 35]]], [a[5], [[20, 31], [31, 34]]], [a[4], [[33, 34], [43, 31]]]], met);
  pl([[21, 39], [43, 39], [43, 43], [21, 43]], g[0], [[g[1], [[21, 40], [34, 40], [34, 42], [21, 42]]]], {}); pl([[29, 38], [35, 38], [36, 41], [35, 44], [29, 44], [28, 41]], g[1], [[g[2], [[29, 38], [32, 38], [31, 44], [28, 41]]], [r[2], [[31, 40], [34, 40], [34, 43], [31, 43]]]], { hi: g[3] });
  // arms
  pl([[9, 33], [18, 34], [18, 43], [12, 45], [8, 41]], a[1], [[a[2], [[9, 34], [13, 34], [13, 43], [9, 41]]]], { lo: a[0] });
  pl([[46, 34], [55, 33], [56, 41], [53, 46], [47, 44]], a[1], [[a[2], [[47, 35], [50, 35], [50, 45], [47, 43]]]], { lo: a[0] });
  // gorget then pauldrons: broad, square, three plates each with gold lips
  pl([[24, 18], [40, 18], [43, 24], [32, 28], [21, 24]], a[1], [[a[2], [[24, 19], [32, 20], [31, 27], [22, 24]]]], { hi: a[5], lo: g[1] });
  for (const f of [1, -1]) { const m = x => f > 0 ? x : 64 - x, F = P => P.map(p => [m(p[0]), p[1]]), n = f > 0 ? 1 : 0;
    pl(F([[7, 31], [19, 33], [18, 39], [8, 37]]), a[1 + n], [[a[1], F([[14, 32], [19, 33], [18, 39], [14, 38]])]], { hi: a[4], lo: a[0] });
    pl(F([[5, 25], [20, 27], [20, 34], [6, 32]]), a[1 + n], [[a[2 + n], F([[6, 26], [12, 26], [12, 32], [6, 31]])], [a[1], F([[16, 27], [20, 27], [20, 34], [16, 33]])]], { hi: a[5], lo: a[0] });
    pl(F([[4, 19], [6, 15], [20, 17], [24, 21], [22, 28], [5, 27]]), a[2], [[a[3 + n], F([[4, 20], [7, 15], [16, 18], [14, 26], [6, 26]])], [a[1], F([[18, 18], [24, 21], [22, 28], [17, 27]])], [a[4 + n], F([[7, 20], [10, 18], [13, 18], [10, 22]])]], { hi: n ? a[6] : a[5], lo: g[1 + n], br: .9 });
    if (n) pl(F([[11, 20], [15, 20], [16, 23], [13, 26], [10, 23]]), g[1], [[g[2], F([[11, 20], [13, 20], [13, 25], [10, 23]])]], { hi: g[3] }); }
  // helm: rounded skull, brow band, cross-slit visor, crest of leaves in gold
  pl([[24, 9], [27, 4], [32, 2], [37, 4], [41, 9], [42, 17], [38, 23], [32, 25], [26, 23], [22, 17]], a[2], [[a[3], [[24, 9], [27, 4], [32, 2], [37, 4], [39, 8], [36, 11], [24, 12]]], [a[4], [[25, 9], [28, 5], [31, 4], [30, 9], [26, 11]]], [a[6], [[27, 6], [30, 5], [29, 8], [27, 8]]], [a[1], [[36, 12], [42, 10], [42, 17], [38, 23], [35, 24]]], [a[3], [[24, 16], [29, 17], [29, 22], [26, 22]]], [a[0], [[33, 13], [33, 25]]]], { hi: a[5], lo: a[0], br: .5 });
  const q = (P, c) => B.poly(S(P), c); q([[23, 11], [41, 11], [42, 14], [32, 16], [22, 14]], g[1]); q([[23, 11], [31, 12], [31, 14], [22, 13]], g[2]); B.line(X + 22, Y + 10, X + 42, Y + 10, INK, 1); B.line(X + 21, Y + 11, X + 21, Y + 17, INK); B.line(X + 42, Y + 11, X + 42, Y + 17, INK); q([[23, 14], [32, 16], [41, 14], [41, 17], [32, 18], [23, 17]], INK); q([[31, 11], [34, 11], [34, 24], [31, 24]], g[1]); q([[31, 11], [32, 11], [32, 24], [31, 24]], g[3]); for (const x of [26, 28, 36, 38]) B.line(X + x, Y + 19, X + x, Y + 21, INK);
  pl([[31, 10], [30, 3], [32, 0], [34, 3], [34, 10]], a[1], [[a[5], [[31, 10], [30, 3], [32, 1], [32, 10]]]], {});
  // sword, then the gauntlet on its grip
  const w = ['#4b5f62', '#7d938c', '#d8d3af', '#f1ecd2']; pl([[6, 50], [14, 50], [14, 68], [10, 74], [6, 68]], w[2], [[w[3], [[6, 50], [8, 50], [8, 70], [6, 68]]], ['#5f8f8b', [[12, 50], [14, 50], [14, 68], [12, 71]]], [w[0], [[9, 50], [11, 50], [11, 64], [10, 66], [9, 64]]]], {});
  pl([[-1, 46], [4, 45], [10, 47], [16, 45], [21, 46], [20, 50], [15, 49], [10, 52], [5, 49], [0, 50]], g[1], [[g[2], [[0, 46], [10, 47], [10, 50], [1, 48]]], [r[2], [[9, 47], [11, 47], [11, 50], [9, 50]]]], { hi: g[3], lo: g[0] }); pl([[8, 37], [12, 37], [12, 46], [8, 46]], r[1], [[r[0], [[8, 41], [12, 40]]], [r[0], [[8, 44], [12, 43]]]], {}); pl([[8, 33], [12, 33], [13, 36], [10, 38], [7, 36]], g[2], [[r[2], [[9, 34], [11, 34], [11, 36], [9, 36]]]], { hi: g[3] });
  pl([[5, 38], [14, 38], [16, 42], [13, 46], [6, 45]], a[2], [[a[4], [[6, 38], [11, 38], [10, 41], [5, 41]]], [a[1], [[6, 43], [15, 42]]]], { hi: a[6], lo: a[0] });
  // shield at rest: tall, clipped corners, a rooted tree on the field
  pl([[45, 39], [53, 36], [61, 39], [62, 54], [58, 65], [53, 70], [48, 65], [44, 54]], g[1], [[a[1], [[47, 41], [53, 39], [59, 41], [60, 54], [56, 63], [53, 67], [50, 63], [46, 54]]], [a[3], [[47, 41], [53, 39], [53, 66], [50, 62], [46, 54]]], [a[4], [[47, 41], [51, 40], [49, 52], [46, 52]]]], { hi: g[3], lo: g[0] });
  for (const [x0, y0, x1, y1, c] of [[53, 44, 53, 61, 3], [52, 44, 52, 61, 2], [52, 50, 49, 46, 2], [53, 50, 57, 46, 2], [52, 54, 48, 51, 1], [53, 54, 58, 51, 1], [52, 59, 50, 62, 2], [53, 59, 56, 62, 1]]) B.line(X + x0, Y + fy(y0), X + x1, Y + fy(y1), g[c]);
}

// ---- Nature: leaves one by one, bark along the grain, ground in brush dabs ------------------
const LEAF = [ // 2 lit half, 1 body, 0 shaded edge
  ['..2...','.221..','22111.','221110','.21110','.2110.','..110.','...0..'],
  ['.2..1.','221.11','222110','.21110','..210.','..10..','..0...'],
  ['...22.','..221.','2221.1','.22111','..2110','..11.0','.11...','.0....'],
  ['.22..','2211.','22110','.2110','..10.','..1..'],
  ['..2..','.221.','22110','.110.','..0..'],
].map(a => a.map(r => [...r]));
function leaf(B, x, y, k, f, c, test) { const L = LEAF[k]; for (let j = 0; j < L.length; j++) for (let i = 0; i < L[j].length; i++) { const v = L[j][f ? L[j].length - 1 - i : i]; if (v !== '.' && (!test || test(x + i, y + j))) B.set(x + i, y + j, col(c[+v])); } }
const LV = ['#0f2426', '#163a3a', '#28504c', '#4d5a2c', '#6e6a30', '#8b8744', '#98a04b', '#abb16e', '#c3c283'];
const BU = ['#0c1f24', '#123129', '#1a4530', '#28552b', '#3a6229', '#4f7a34', '#6f9240'];
// Broad lobed sprays, one flat tone each: neighbours of one tone melt together, so only the
// ragged tips show where light turns to shade.
const SPRAY = [
  ['...##....','.#####.#.','########.','.########','#######..','.#######.','..###.##.','..##...#.','...#.....'],
  ['..#.##..','.######.','########','.######.','#######.','.##.###.','.#..##..','.....#..'],
  ['.....##...','.##.####..','.########.','##########','.########.','..#######.','.###.###..','.##...##..','..#....#..'],
  ['..##..','.####.','######','.####.','##.##.','.#..#.'],
  ['...#...','.#####.','#######','#######','.#####.','..###..'],
];
function clump(B, R, cx, cy, rx, ry, P, o = {}) { // one mass of foliage: low sprays first, upper ones hang over them
  const L = [], n = 8 + rx * ry * (o.d || .2) * .42, sd = R() * 99, z = o.z || 0; for (let i = 0; i < n; i++) { const a = R() * 6.283, r = Math.pow(R(), .55); L.push([Math.cos(a) * r, Math.sin(a) * r, R()]); } L.sort((p, q) => q[1] - p[1]);
  for (const [x, y, u] of L) {
    const X = cx + x * rx, Y = cy + y * ry, m = fbm(X / 8 + sd, Y / 6, 5) - .5, lit = -x * .5 - y * .85 + m * 1.25 + (o.l || 0), k = Math.max(0, Math.min(P.length - 1, Math.round((lit * .42 + .46) * (P.length - 1)))), S = SPRAY[z ? 4 : u * 4 | 0], f = x > 0, w = S[0].length;
    for (let j = 0; j < S.length; j++) for (let i = 0; i < S[j].length; i++) if (S[j][f ? S[j].length - 1 - i : i] === '#') { const low = j >= S.length - 2 || (S[j + 1] && S[j + 1][f ? S[j].length - 1 - i : i] !== '#' && u > .5); B.set(X - w / 2 + i, Y - 4 + j, col(P[Math.max(0, low ? k - 1 : k)])); }
    if (u > .72 && k < P.length - 1) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [-1, 1], [2, -1]]) B.set(X - 1 + a, Y - 2 + b, col(P[k + 1]));
  }
}
const BK = ['#1d0f20', '#2f1a28', '#4a2c32', '#5f382f', '#744535', '#8a593b', '#a5714a'];
function limb(B, R, P, r0, r1, o = {}) { // a trunk, branch or root along a bent line, grain running with it
  const n = 60, Q = t => { const m = (P.length - 1) * t, i = Math.min(P.length - 2, m | 0), f = m - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], h = k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f); return [h(0), h(1)]; };
  let L = 0; for (let i = 0; i < n; i++) { const a = Q(i / n), b = Q((i + 1) / n); L += Math.hypot(a[0] - b[0], a[1] - b[1]); } const T = new Buf(B.w, B.h), N = Math.ceil(L * 2.4), sd = R() * 99;
  for (let i = 0; i <= N; i++) { const t = i / N, p = Q(t), q = Q(Math.min(1, t + .01)), q0 = Q(Math.max(0, t - .01)), dx = q[0] - q0[0], dy = q[1] - q0[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, r = r0 + (r1 - r0) * Math.pow(t, o.p || .7), M = Math.ceil(r * 2.4) + 1; for (let j = -M; j <= M; j++) { const u = j / M, x = p[0] + nx * u * r, y = p[1] + ny * u * r, side = -(nx * u) * .85 - ny * u * .5, gr = Math.sin(u * 7 + t * (o.tw || 5) + sd) + .6 * Math.sin(u * 15 - t * 9 + sd * 2); const bl = fbm(t * 9 + sd, u * 1.6 + 5, 7) - .5; let k = 2.9 + side * 3.3 + bl * 3.4 + (gr < -1.15 ? -1.6 : 0); T.set(x, y, col(BK[Math.max(0, Math.min(6, Math.round(k)))])); } }
  const w = B.w; for (let y = 1; y < B.h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (T.d[i]) B.d[i] = T.d[i]; else if (r0 > 2 && (T.d[i - 1] || T.d[i - w])) B.d[i] = col(BK[0]); }
}
function rock(B, x, y, s, f) { // struck planes: pale to the light, blue-black away from it
  const m = P => P.map(p => [x + (f ? -p[0] : p[0]) * s, y + p[1] * s]), q = (P, c) => B.poly(m(P), c), d = f ? 1 : 0; q([[-20, 0], [-17, -12], [-9, -21], [2, -23], [11, -15], [18, -8], [21, 0], [8, 3], [-10, 3]], '#1a292b');
  q([[-20, 0], [-17, -12], [-9, -21], [2, -23], [4, -12], [1, 2], [-10, 3]], d ? '#274040' : '#728a7d'); q([[-15, -11], [-8, -20], [1, -22], [2, -14], [-5, -10]], d ? '#456060' : '#a3ae9d'); q([[-19, -1], [-15, -10], [-6, -9], [-9, 2]], d ? '#1f3436' : '#567164'); q([[-4, -9], [2, -13], [3, -4], [-1, 2], [-5, 0]], d ? '#345252' : '#8f9d90'); q([[2, -23], [11, -15], [10, -6], [4, -12]], d ? '#8f9d90' : '#274040'); q([[11, -15], [18, -8], [16, 0], [10, -4]], d ? '#728a7d' : '#1f3436'); q([[4, -10], [9, -6], [7, 1], [2, 1]], d ? '#567164' : '#31494a');
}
function tuft(B, R, x, y, n, h, P) { for (let i = 0; i < n; i++) { const a = (i / (n - 1 || 1) - .5) * 1.7 + (R() - .5) * .3, l = h * (.55 + R() * .6), c = P[Math.min(P.length - 1, (R() * P.length) | 0)]; let px = x + (i - n / 2) * .9, py = y; for (let j = 0; j < l; j++) { const t = j / l; B.set(px, py, col(c)); if (t < .5) B.set(px + 1, py, col(P[0])); px += a * t * 1.3; py -= 1 - Math.abs(a) * t * .55; } } }
function rosette(B, R, x, y, r, P) { const n = 7 + (R() * 3 | 0), A = []; for (let i = 0; i < n; i++) A.push(i / n * 6.283 + R() * .4); A.sort((a, b) => Math.sin(a) - Math.sin(b)); for (const a of A) { const l = r * (.8 + R() * .4), dx = Math.cos(a), dy = Math.sin(a) * .6 - .25, X = x + dx * l, Y = y + dy * l, w = r * .27, mx = x + dx * l * .55, my = y + dy * l * .55; B.poly([[x, y], [mx - dy * w, my + dx * w], [X, Y], [mx + dy * w, my - dx * w]], P[1]); B.poly([[x, y], [X, Y], [mx + dy * w, my - dx * w]], dx < .3 ? P[2] : P[0]); } }
const flower = (B, x, y) => { const w = col('#e9ead2'), s = col('#a9b59b'); for (const [i, j] of [[0, -1], [-1, 0], [1, 0], [0, 1], [-1, -1], [2, 0]]) B.set(x + i, y + j, w); B.set(x + 1, y + 1, s); B.set(x, y, col('#c9a43c')); B.set(x, y + 2, col('#25483d')); B.set(x, y + 3, col('#25483d')); };

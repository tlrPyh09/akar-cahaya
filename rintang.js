// PROTOTYPE - NOT FOR PRODUCTION
// Nobody stays stuck behind a stone: whoever walks and gets nowhere leaps over what is low, and looks for the way round what is tall.
'use strict';
// A spot beyond the obstacle: nothing taller than the waist on the way, and firm ground that can be reached on foot
function seberang(o, gx, gz, far) {
  const l = Math.hypot(gx - o.x, gz - o.z), a0 = Math.atan2(gz - o.z, gx - o.x); let best = null;
  for (const a of [0, .35, -.35, .7, -.7]) { const ux = Math.cos(a0 + a), uz = Math.sin(a0 + a); let shut = 0; for (let d = .2; d <= Math.min(far, l + .4); d += .15) { const x = o.x + ux * d, z = o.z + uz * d; if (!overhead(x, z)) break; if (!free3(x, z)) { shut = 1; continue; } if (!shut || !footing()(x, z)) continue; const gain = l - Math.hypot(gx - x, gz - z); if (gain > .5 && (!best || gain / d > best.v + .1)) best = { v: gain / d, x, z, d }; break; } }
  return best;
}
const lurus = (x0, z0, x1, z1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / .25); if (l > 9) return false; for (let i = 1; i < n; i++) if (!free3(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) return false; return true; };
// Which way to walk now to reach a goal, at speed v. hop: how far this one can leap, 0 when it is too heavy. null: it has just left the ground
function arah(o, gx, gz, v, dt, hop) {
  const dx = gx - o.x, dz = gz - o.z, l = Math.hypot(dx, dz) || 1; let c = o.cek; if (!c || clock - c.at > .25) c = o.cek = { t: 0, x: o.x, z: o.z, far: 0 }; c.at = clock; c.t += dt; c.far += v * dt;
  if (c.t > tune.macet_waktu) {
    const slow = Math.hypot(o.x - c.x, o.z - c.z) < c.far * .45 && l > .9; c.t = c.far = 0; c.x = o.x; c.z = o.z;
    if (slow) { const to = hop && seberang(o, gx, gz, hop); if (to) { loncat(o, to); return null; } cari(o, gx, gz); }
  }
  const r = o.rute; if (r) {
    if (r.i >= r.L.length || clock > r.end || lurus(o.x, o.z, gx, gz)) o.rute = null; else {
      if (Math.hypot(gx - r.gx, gz - r.gz) > 2) cari(o, gx, gz); const L = o.rute.L; let i = o.rute.i; for (let k = Math.min(L.length - 1, i + 5); k > i; k--) if (lurus(o.x, o.z, ...L[k])) { i = k; break; } if (Math.hypot(L[i][0] - o.x, L[i][1] - o.z) < .3) i++; o.rute.i = i;
      if (i < L.length) { const a = L[i][0] - o.x, b = L[i][1] - o.z, n = Math.hypot(a, b) || 1; return [a / n, b / n]; }
    }
  }
  return [dx / l, dz / l];
}
// The way round on foot, best guess first, over squares that are looked at once and remembered
const petak = (i, j) => { const M = A.petak && A.petakKey === A.footKey ? A.petak : (footing(), A.petakKey = A.footKey, A.petak = new Map()), k = i * 1000 + j; let v = M.get(k); if (v === undefined) M.set(k, v = free3(i * .4, j * .4)); return v; };
function jalan(x0, z0, x1, z1) {
  const G = .4, K = (i, j) => i * 1000 + j, a = [Math.round(x0 / G), Math.round(z0 / G)], b = [Math.round(x1 / G), Math.round(z1 / G)], h = (i, j) => Math.abs(i - b[0]) + Math.abs(j - b[1]), from = new Map([[K(...a), null]]), Q = [[]]; let e = null, seen = 0, at = 0; Q[at = h(...a)] = [[a[0], a[1], 0]];
  for (; at < Q.length && !e; at++) for (const L = Q[at] || []; L.length && !e;) { const [i, j, g] = L.pop(); if (h(i, j) < 3) { e = [i, j]; break; } if (++seen > tune.jalan_cari) return []; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const m = i + u, n = j + v, k = K(m, n); if (from.has(k) || !petak(m, n)) continue; from.set(k, [i, j]); const f = Math.max(at, g + 1 + h(m, n)); (Q[f] || (Q[f] = [])).push([m, n, g + 1]); } }
  const P = []; while (e) { P.push([e[0] * G, e[1] * G]); e = from.get(K(...e)); } return P.reverse();
}
function cari(o, gx, gz) { if ((o.cari || 0) > clock) return; const L = jalan(o.x, o.z, gx, gz); o.cari = clock + (L.length ? .8 : 3); if (L.length > 1) o.rute = { L, i: 1, gx, gz, end: clock + 8 }; }
function loncat(o, to) { o.loncat = { t: 0, T: .3 + to.d * .07, from: [o.x, o.z], to: [to.x, to.z], h: .8 + to.d * .16 }; o.rute = null; o.side = 0; if (Math.abs(to.x - o.x) > .1) o.right = to.x > o.x ? 1 : -1; burst(o.x, .05, o.z, 7, '#b9a878', 1.4, { g: 3 }); if (Math.abs(o.x - H.x) < 9) sfx('jump'); if (o.fig) o.fig.kick(0, 1.2); }
function diUdara(o, dt) { // true while it is in the air
  const h = o.loncat; if (!h) return 0; h.t += dt; const p = Math.min(1, h.t / h.T); o.x = h.from[0] + (h.to[0] - h.from[0]) * p; o.z = h.from[1] + (h.to[1] - h.from[1]) * p; o.y = Math.sin(p * Math.PI) * h.h; if (p >= 1) { o.y = 0; o.loncat = o.cek = null; unstick(o); burst(o.x, .05, o.z, 8, '#b9a878', 1.4, { g: 3 }); if (o.fig) o.fig.kick(0, -1.2); } return 1;
}

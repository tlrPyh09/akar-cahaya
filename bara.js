// PROTOTYPE - NOT FOR PRODUCTION
// Who lives in Kawah Bara: a smith with nobody in the armour, a bat of black glass, a pair of bellows that
// grew legs, and an eel that swims in lava as if it were a pond.
'use strict';
Object.assign(KIND, {
  penempa: { s: 'kawahan', r: .95, h: 3.2, es: 4, n: 'Penempa Kosong', wide: 1, big: 1 }, kelelawar: { s: 'kawahan', r: .55, h: 3, es: 2, n: 'Kelelawar Kaca', wide: .55 },
  puputan: { s: 'kawahan', r: .9, h: 2.3, es: 3, n: 'Binatang Puputan', wide: 1.05, big: 1 }, belut: { s: 'kawahan', r: .8, h: 2.3, es: 3, n: 'Belut Lahar', wide: 1 },
});
for (const k of ['penempa', 'kelelawar', 'puputan', 'belut']) ABUAN[k] = 2;
Object.assign(BAHAN, { penempa: 'inti', kelelawar: 'taring', puputan: 'getah', belut: 'duri' });
const TAHAN_LAHAR = ['kadal', 'hantu', 'kelelawar', 'belut'], di_corong = (f, c) => ((H.x - f.x) * f.ax + (H.z - f.z) * f.az) / (Math.hypot(H.x - f.x, H.z - f.z) || 1) > c;
function kawahanWarn(f, dt, dmg, dx, dz, l) { // true once the blow begins
  f.t += dt; const T = tune[f.k + '_warn'] * (f.kali ? .62 : 1);
  if (f.k === 'kelelawar') { f.y += (1.9 - f.y) * Math.min(1, dt * 6); if (Math.abs(dx) > .2) f.right = dx > 0 ? 1 : -1; }
  if (f.k === 'puputan') { // it breathes in, and everything loose comes along
    if (Math.abs(dx) > .2) f.right = dx > 0 ? 1 : -1; if (dx * dx + dz * dz < 36 && l > 1.4 && !aloft()) { const v = tune.puputan_tarik * (H.act === 'guard' ? .35 : 1) * Math.min(1, f.t * 2) * dt; slide(H, -dx / l * v, -dz / l * v); } if (vr() < dt * 50) { const a = Math.atan2(dz, dx) + (vr() - .5) * 1.1, r = 2 + vr() * 2.4; FX.push({ x: f.x + Math.cos(a) * r, y: .3 + vr() * 1.3, z: f.z + Math.sin(a) * r, vx: -Math.cos(a) * r * 2.4, vy: .3, vz: -Math.sin(a) * r * 2.4, t: 0, l: .4, g: 0, s: 4, c: lin('#d8b49a') }); }
  }
  if (f.t < T) return; f.act = 'go'; f.t = 0; f.did = 0; f.ax = dx / l; f.az = dz / l; f.fx = f.x; f.fz = f.z;
  if (f.k === 'penempa') sfx('heavy'); if (f.k === 'kelelawar') { sfx('swing'); if (Math.abs(dx) > .1) f.right = dx > 0 ? 1 : -1; } if (f.k === 'puputan') sfx('breath'); if (f.k === 'belut') { sfx(f.selam ? 'slam' : 'swing'); if (f.selam) { shake = Math.max(shake, .2); burst(f.x, .1, f.z, 40, '#ff8a35', 4.6, { l: .8 }); lamp(f.x, .8, f.z + .6, '#ff7a24', 20, 6, .4); } }
}
function kawahanGo(f, dt, dmg, d) {
  f.t += dt; let end = 1;
  if (f.k === 'penempa') { // two blows: the second one looks for you, and cracks the ground
    if (!f.did && f.t > .1) { f.did = 1; sfx('slam'); shake = .28; if (f.ring) f.ring.dead = 1; ringAt(f.sx, f.sz, 1.9, .3, '#ffc890').soft = 1; burst(f.sx, .1, f.sz, 26, '#8a7a70', 4, { l: .7 }); if (!aloft() && Math.hypot(H.x - f.sx, (H.z - f.sz) * 1.25) < 1.8) wound(dmg, f.sx, f.sz, f); if (f.act !== 'daze' && f.kali) for (let i = 1; i < 5; i++) blast(f.sx + f.ax * i * 1.2, f.sz + f.az * i, .8, .2 + i * .15, dmg * .5, BARA); }
    if (f.act === 'go' && !f.kali && f.t > .34) { const x = H.x - f.x, z = H.z - f.z, n = Math.hypot(x, z) || 1; f.act = 'warn'; f.kali = 1; f.t = f.did = 0; bidik(f, x / n, z / n, n); if (Math.abs(x) > .2) f.right = x > 0 ? 1 : -1; return; } end = 1.25;
  } else if (f.k === 'kelelawar') { // straight through, low, and away
    if (f.t < .5) { const v = 10.5 * dt; slide(f, f.ax * v, f.az * v); f.y = Math.max(.35, 1.9 - f.t * 9); if (vr() < dt * 50) burst(f.x, f.y + .8, f.z, 1, '#9fb0e8', .8, { l: .4, g: 1 }); if (!f.did && d < 1.15) { f.did = 1; wound(dmg, f.x, f.z, f); } } else f.y += (1.2 - f.y) * Math.min(1, dt * 4); end = .85;
  } else if (f.k === 'puputan') { // a furnace wind: it burns a little and pushes a lot
    if (f.t < .75) { const a = Math.atan2(f.az, f.ax); for (let i = 0; i < 3; i++) { const q = a + (vr() - .5) * .75, v = 8 + vr() * 3; FX.push({ x: f.x + f.right * .95, y: .75 + vr() * .4, z: f.z + .1, vx: Math.cos(q) * v, vy: .3, vz: Math.sin(q) * v * .85, t: 0, l: .5, g: -1, s: 6, c: lin(vr() < .4 ? '#ffb04a' : vr() < .5 ? '#ff6a24' : '#e8c8b0') }); } if (d < 5 && di_corong(f, .74) && !aloft()) { const v = tune.puputan_dorong * (H.act === 'guard' ? .4 : 1) * (1 - f.t) * dt; slide(H, f.ax * v, f.az * v); if (!f.did && f.t > .08) { f.did = 1; wound(dmg, f.x, f.z, f); } } } end = 1.6;
  } else { // up out of the ground, or a bite from where it lies
    if (!f.selam && f.t < .2) slide(f, f.ax * dt * 5, f.az * dt * 5); if (!f.did && f.t > .04 && f.t < .3 && !(f.selam && aloft()) && d < (f.selam ? 1.55 : 1.7) && (f.selam || di_corong(f, .4))) { f.did = 1; wound(dmg * (f.selam ? 1 : .75), f.x, f.z, f); } end = f.selam ? 1.5 : .8; }
  if (f.t > end && f.act === 'go') { f.act = null; f.kali = f.selam = 0; f.wait = { penempa: 1.5, kelelawar: 1.5, puputan: 1.8, belut: 1.6 }[f.k] + rng() * .7; }
}
function bidik(f, x, z, l) { const m = Math.min(l, 1.9); f.ax = x; f.az = z; f.sx = f.x + x * m; f.sz = f.z + z * m; f.ring = ringAt(f.sx, f.sz, 1.8, tune.penempa_warn * (f.kali ? .62 : 1), BARA); }
function kawahanWalk(f, dt, d, dx, dz, l, busy, go) {
  const v = tune[f.k + '_speed'] * PX, x = dx / l, z = dz / l, mulai = () => { f.act = 'warn'; f.t = f.did = f.kali = f.selam = 0; };
  if (f.k === 'penempa') { if (f.wait <= 0 && d < 3 && !busy) { mulai(); return bidik(f, x, z, l); } if (d > 1.9) go(x, z, v); return; }
  if (f.k === 'puputan') { if (f.wait <= 0 && d < 5 && !busy) return mulai(); if (d > 3.4) go(x, z, v); else if (d < 2) go(-x, -z, v * .7); return; }
  if (f.k === 'belut') { if (f.wait <= 0 && !busy && d < 7) { mulai(); if (d < 1.9 || !free3(H.x, H.z)) { if (d > 2.6) f.act = null; else return; } else { const T = tune.belut_warn; burst(f.x, .2, f.z, 26, '#ff8a35', 3); sfx('breath'); f.selam = 1; f.x = H.x; f.z = H.z; f.in = T; f.t = 9; f.ring = ringAt(H.x, H.z, 1.5, T, BARA); return; } } if (d > 2.4) go(x, z, v); else { const s = f.o > 3.14 ? 1 : -1; go(-z * s, x * s, v * .4); } return; }
  f.y = (f.y || 0) + (1.15 + Math.sin(clock * 3 + f.o) * .2 - (f.y || 0)) * Math.min(1, dt * 4); if (f.wait <= 0 && d < 6 && !busy) return mulai(); const s = f.o > 3.14 ? 1 : -1; if (d > 4.4) go(x, z, v); else go(-z * s + (d < 3 ? -x : 0), x * s + (d < 3 ? -z : 0), v * .7);
}
function kawahanPose(f) {
  const k = f.k; if (f.dead) return k + '_pukul3'; if (f.act === 'daze' || f.ouch > 0) return k + '_pukul2'; if (f.act === 'warn') return k + (k === 'kelelawar' && f.t < .25 ? '0' : '_pukul0'); if (f.act === 'go') return k === 'kelelawar' ? f.t < .5 ? k + '_pukul1' : k + (clock * 9 | 0) % 4 : k === 'puputan' && f.t > .8 ? k + '_diam' + (clock * 7 | 0) % 8 : k === 'belut' && (f.selam ? f.t < .16 || f.t > .6 : f.t > .45) ? k + '_diam' + (clock * 4 | 0) % 8 : k + '_pukul1';
  if (k === 'kelelawar') return k + ((clock * 8 + f.o * 4 | 0) % 4); if (f.moving) return k + (Math.abs(f.ph) * (k === 'penempa' ? .8 : 1.1) | 0) % 4; return k + '_diam' + ((clock / 2.2 * 8 + f.o * 2 | 0) % 8);
}

// PROTOTYPE - NOT FOR PRODUCTION
// Who lives in Tebing Abu: four beasts of ash, Laras with the lantern spear, and Ngengat Bara, the moth
// that eats memories and cannot leave a flame alone.
'use strict';
Object.assign(KIND, {
  kadal: { s: 'abu', r: .75, h: 1.9, es: 2, n: 'Kadal Bara', wide: 1 }, hantu: { s: 'abu', r: .6, h: 2.7, es: 2, n: 'Hantu Lentera', wide: .6 }, kepiting: { s: 'abu', r: 1, h: 2.2, es: 4, n: 'Kepiting Basal', wide: 1.2, big: 1 }, nasar: { s: 'abu', r: .75, h: 2.7, es: 2, n: 'Nasar Abu', wide: .95 },
  laras: { s: 'laras', r: .75, h: 3.1, es: 6, n: 'Laras', wide: .75, big: 1, boss: 1 }, ngengat: { s: 'ngengat', r: 1.4, h: 4.6, es: 10, n: 'Ngengat Bara', wide: 1.9, big: 1, boss: 1 },
});
const ABUAN = { kadal: 1, hantu: 1, kepiting: 1, nasar: 1 }, BARA = '#ff8a3a', BEKU = '#8fc4ff';
// ---- the four beasts: what happens the moment a warning ends, and after -----------------------------------
function abuanWarn(f, dt, dmg, dx, dz, l) { // true once the blow begins
  if (ABUAN[f.k] > 2) return saljuWarn(f, dt, dmg, dx, dz, l); if (ABUAN[f.k] > 1) return kawahanWarn(f, dt, dmg, dx, dz, l);
  f.t += dt; const T = tune[f.k + '_warn']; if (f.k === 'nasar') f.y = Math.min(1.7, f.t / T * 1.9); if (f.k !== 'kepiting' && f.t < T * .6 && Math.abs(dx) > .2) f.right = dx > 0 ? 1 : -1; if (f.t < T) return;
  f.act = 'go'; f.t = 0; f.did = 0; const n = Math.hypot(H.x - f.x, H.z - f.z) || 1; f.ax = (H.x - f.x) / n; f.az = (H.z - f.z) / n; f.far = n; f.fx = f.x; f.fz = f.z;
  if (f.k === 'kadal') sfx('breath'); if (f.k === 'hantu') { sfx('shot'); shots(f, 1.6, [Math.atan2(f.az, f.ax)], 4.2, dmg, BEKU); SHOT[SHOT.length - 1].kejar = 1.5; } if (f.k === 'kepiting') sfx('heavy'); if (f.k === 'nasar') { sfx('swing'); f.sx = H.x; f.sz = H.z; f.ring = ringAt(f.sx, f.sz, 1.25, .34, BARA); }
}
function abuanGo(f, dt, dmg, d) {
  if (ABUAN[f.k] > 2) return saljuGo(f, dt, dmg, d); if (ABUAN[f.k] > 1) return kawahanGo(f, dt, dmg, d);
  f.t += dt; let end = .7;
  if (f.k === 'kadal') { // a cone of fire breath, short and wide
    if (f.t < .5) { const a = Math.atan2(f.az, f.ax); for (let i = 0; i < 2; i++) { const q = a + (vr() - .5) * .9; FX.push({ x: f.x + f.right * .8, y: .7 + vr() * .3, z: f.z + .1, vx: Math.cos(q) * 6.5, vy: .4, vz: Math.sin(q) * 5, t: 0, l: .38, g: -1, s: 7, c: lin(vr() < .5 ? '#ffb04a' : '#ff6a24') }); } if (!f.did && d < 2.7) { const c = ((H.x - f.x) * f.ax + (H.z - f.z) * f.az) / (Math.hypot(H.x - f.x, H.z - f.z) || 1); if (c > .72) { f.did = 1; wound(dmg, f.x, f.z, f); } } } end = .8; }
  else if (f.k === 'hantu') end = .6;
  else if (f.k === 'kepiting') { if (!f.did && f.t > .1) { f.did = 1; sfx('slam'); shake = .3; if (f.ring) f.ring.dead = 1; ringAt(f.sx, f.sz, 2.1, .32, '#ffc890').soft = 1; burst(f.sx, .1, f.sz, 30, '#8a7a70', 4.2, { l: .7 }); if (!aloft() && Math.hypot(H.x - f.sx, (H.z - f.sz) * 1.25) < 2) wound(dmg, f.sx, f.sz, f); if (f.act !== 'daze') { const a = Math.atan2(f.az, f.ax); for (let i = 1; i < 4; i++) blast(f.sx + Math.cos(a) * i * 1.3, f.sz + Math.sin(a) * i * 1.1, .85, .22 + i * .17, dmg * .55, BARA); } } end = .95; }
  else { const T = .36; if (f.t < T) { const p = f.t / T; slide(f, (f.sx - f.fx) / T * dt, (f.sz - f.fz) / T * dt); f.y = 1.7 * (1 - p); } else f.y = 0; if (!f.did && f.t > .24 && d < 1.35) { f.did = 1; wound(dmg, f.x, f.z, f); } end = .85; }
  if (f.t > end && f.act === 'go') { f.act = null; f.y = 0; f.wait = { kadal: 1.3, hantu: 1.7, kepiting: 1.6, nasar: 1.7 }[f.k] + rng() * .7; }
}
function abuanWalk(f, dt, d, dx, dz, l, busy, go) { // true when it has used its turn
  if (ABUAN[f.k] > 2) return saljuWalk(f, dt, d, dx, dz, l, busy, go); if (ABUAN[f.k] > 1) return kawahanWalk(f, dt, d, dx, dz, l, busy, go);
  const v = tune[f.k + '_speed'] * PX, x = dx / l, z = dz / l, warn = tune[f.k + '_warn']; const mulai = () => { f.act = 'warn'; f.t = 0; f.did = 0; };
  if (f.k === 'hantu') { // keeps its distance; when cornered it goes out like a lamp and is lit somewhere else
    if (d < 1.9 && f.wait < 1 && !(f.pindah > 0)) { f.pindah = 4; for (let t = 0; t < 20; t++) { const a = rng() * 6.283, X = H.x + Math.cos(a) * 4.4, Z = H.z + Math.sin(a) * 3.4; if (free3(X, Z)) { burst(f.x, 1.2, f.z, 22, BEKU, 2.4, { g: -1 }); f.x = X; f.z = Z; f.in = .5; sfx('breath'); break; } } return; } f.pindah = (f.pindah || 0) - dt; if (f.wait <= 0 && d < 7 && !busy) return mulai(); if (d > 5) go(x, z, v); else if (d < 3.2) go(-x, -z, v * .8); else { const s = f.o > 3.14 ? 1 : -1; go(-z * s, x * s, v * .45); } return; }
  if (f.k === 'kadal') { if (f.wait <= 0 && d < 2.5 && !busy) return mulai(); if (d > 1.9) go(x, z, v); return; }
  if (f.k === 'kepiting') { if (f.wait <= 0 && d < 3 && !busy) { mulai(); f.ax = x; f.az = z; const m = Math.min(l, 1.8); f.sx = f.x + x * m; f.sz = f.z + z * m; f.ring = ringAt(f.sx, f.sz, 2, warn, BARA); return; } if (d > 1.8) go(x, z, v); return; }
  if (f.wait <= 0 && d < 6 && !busy) return mulai(); const s = f.o > 3.14 ? 1 : -1; if (d > 4.2) go(x, z, v); else go(-z * s + (d < 2.8 ? -x : 0), x * s + (d < 2.8 ? -z : 0), v * .7);
}
function abuanPose(f) {
  if (ABUAN[f.k] > 2) return saljuPose(f); if (ABUAN[f.k] > 1) return kawahanPose(f);
  if (f.dead) return f.k + '_pukul3'; if (f.act === 'daze' || f.ouch > 0) return f.k + '_pukul2'; if (f.act === 'warn') return f.k === 'nasar' && f.y > .5 ? 'nasar' + (1 + (clock * 9 | 0) % 2) : f.k + '_pukul0'; if (f.act === 'go') return f.k + '_pukul' + (f.k === 'nasar' && f.t > .5 ? 0 : 1);
  if (f.k === 'hantu' || f.moving) return f.k + (Math.abs(f.ph) * (f.k === 'hantu' ? 1 : 1.2) + (f.k === 'hantu' ? clock * 4 : 0) | 0) % 4; return f.k + '_diam' + ((clock / 2 * 8 + f.o * 2 | 0) % 8);
}
// ---- Laras: thrust, sweep, leap; she never tires, she slips -------------------------------------------------
function larasStep(f, dt, d, dx, dz, l, dmg) {
  const hard = f.hp < f.max * .5, warn = tune.laras_warn * (hard ? .82 : 1), look_ = () => { if (Math.abs(dx) > .3) f.right = dx > 0 ? 1 : -1; }; f.t += dt; if (d < .95 && !f.y) slide(H, dx / l * 3 * dt, dz / l * 3 * dt);
  if (hard && !f.mad) { f.mad = 1; sfx('skill'); shake = .25; banner('Lentera Laras menyala biru!', 'Gerakannya makin cepat'); burst(f.x, 1.6, f.z, 60, BEKU, 5, { l: 1, g: -1 }); }
  if (!f.act) { look_(); if (scene !== 'play') return; if (f.wait > 0) { const v = tune.laras_speed * PX; if (d > 3.4) { const q = arah(f, H.x, H.z, v, dt, 0); slide(f, q[0] * v * dt, q[1] * v * dt); f.moving = 1; } else if (d < 2) { slide(f, -dx / l * v * .8 * dt, -dz / l * v * .8 * dt); f.moving = 1; } else { const s = (f.n || 0) % 2 ? 1 : -1; slide(f, -dz / l * s * v * .5 * dt, dx / l * s * v * .5 * dt); f.moving = 1; } f.ph += dt * 5; return; }
    f.n = (f.n || 0) + 1; f.t = f.did = 0; if (f.n % 5 === 0) { f.act = 'daze'; f.dz = tune.boss_tired; f.wait = .5; say(f.x, KIND.laras.h, f.z, 'Lelah!', '#a8f0a0', 1); return; }
    f.mv = [0, 1, 2, 0][(f.n - 1 - (f.n / 5 | 0)) % 4]; if (f.mv === 1 && d > 3.2) f.mv = 0; if (f.mv === 0 && d > 6) f.mv = 2; f.act = 'warn'; f.kali = 0; f.sx = H.x; f.sz = H.z; if (f.mv === 1) f.ring = ringAt(f.x, f.z, 2.7, warn, BEKU); if (f.mv === 2) f.ring = ringAt(f.sx, f.sz, 2.2, warn + .5, BEKU); return; }
  if (f.act === 'warn') { if (f.mv === 0) look_(); if (f.t < warn) return; f.act = 'go'; f.t = 0; f.did = 0; f.fx = f.x; f.fz = f.z; f.ax = dx / l; f.az = dz / l; sfx(f.mv === 1 ? 'heavy' : 'swing'); return; }
  let end = .7;
  if (f.mv === 0) { if (f.t < .22) { slide(f, f.ax * 12 * dt, f.az * 12 * dt); burst(f.x, .1, f.z, 1, '#cbbdb2', 1, { g: 2 }); } const u = (H.x - f.x) * f.ax + (H.z - f.z) * f.az, w = Math.abs((H.x - f.x) * f.az - (H.z - f.z) * f.ax); if (!f.did && f.t < .34 && u > -.3 && u < 2.8 && w < .75) { f.did = 1; wound(dmg, f.x, f.z, f); } if (f.act === 'go' && f.t > .36 && f.kali < (hard ? 2 : 1)) { f.kali++; f.act = 'warn'; f.t = warn * .45; f.did = 0; return; } }
  else if (f.mv === 1) { if (!f.did && f.t > .08) { f.did = 1; if (f.ring) f.ring.dead = 1; ringAt(f.x, f.z, 2.7, .3, BEKU).soft = 1; lamp(f.x, 1.2, f.z + .5, BEKU, 24, 8, .4); if (!aloft() && d < 2.75) wound(dmg * .9, f.x, f.z, f); if (hard && f.act === 'go') { const n = 9; shots(f, 1, [...Array(n)].map((_, i) => i / n * 6.283), 4.6, dmg * .5, BEKU); } } }
  else { const T = .5, p = f.t / T; if (p < 1) { f.y = Math.sin(p * Math.PI) * 2.4; slide(f, (f.sx - f.fx) / T * dt, (f.sz - f.fz) / T * dt); } else { f.y = 0; if (!f.did) { f.did = 1; sfx('slam'); shake = .35; if (f.ring) f.ring.dead = 1; ringAt(f.x, f.z, 2.4, .35, BEKU).soft = 1; burst(f.x, .1, f.z, 40, '#cfe0ff', 4.6, { l: .7 }); wave(f.x, .8, f.z, .7); if (!aloft() && d < 2.2) wound(dmg * 1.1, f.x, f.z, f); if (hard) for (let i = 0; i < 5; i++) { const a = rng() * 6.283, r = 1.8 + rng() * 2.6; blast(H.x + (i ? Math.cos(a) * r : 0), H.z + (i ? Math.sin(a) * r * .7 : 0), 1.1, .7 + i * .12, dmg * .6, BEKU); } } } end = 1.25; }
  if (f.t > end && f.act === 'go') { f.act = null; f.y = 0; f.wait = tune.laras_rest * (hard ? .65 : 1); }
}
function larasPose(f) { const t = f.t; if (f.dead) return 'laras12'; if (f.act === 'daze' || f.ouch > 0 && !f.act) return f.act ? 'laras7' : 'laras11'; if (f.act === 'warn') return f.mv === 1 ? 'laras10' : f.mv === 2 ? 'laras7' : 'laras4'; if (f.act === 'go') return f.mv === 0 ? t < .45 ? 'laras5' : 'laras7' : f.mv === 1 ? 'laras6' : t < .5 ? 'laras8' : t < 1.05 ? 'laras9' : 'laras7'; return f.moving ? 'laras' + (f.ph | 0) % 4 : 'laras_diam' + (clock / 2 * 8 | 0) % 8; }
// ---- Ngengat Bara: out of reach while it flies. A flame draws it down; a flame it has eaten is dark a while -----------
function ngengatStep(f, dt, d, dx, dz, l, dmg) {
  const hard = f.hp < f.max * .5, warn = tune.ngengat_warn * (hard ? .8 : 1), O = WORLD.obor || []; f.t += dt; f.ph += dt * 6; for (const o of O) if (o.k < 1 && !(o.makan > 0)) o.k = Math.min(1, o.k + dt / tune.obor_lama); else if (o.makan > 0) o.makan -= dt;
  if (hard && !f.mad) { f.mad = 1; sfx('aum_ngengat'); shake = .4; banner('Ngengat Bara mengamuk!', 'Giring ia ke api, lalu serang selagi menempel'); burst(f.x, 2.4, f.z, 90, BARA, 6, { l: 1.1, g: -1 }); }
  if (f.act !== 'hinggap' && f.act !== 'daze' && f.act !== 'go') f.y += (1.05 - f.y) * Math.min(1, dt * 3);
  if (!f.act) { if (Math.abs(dx) > .3) f.right = dx > 0 ? 1 : -1; if (scene !== 'play') return; const v = tune.ngengat_speed * PX, api = O.find(o => o.k > .95 && Math.hypot(o.x - f.x, o.z + .9 - f.z) < 2.6); if (api && f.n > 1) { f.act = 'hinggap'; f.t = 0; f.o_ = api; api.makan = tune.ngengat_tempel; sfx('breath'); say(f.x, KIND.ngengat.h, f.z, 'Terpikat api!', '#ffd24a', 1); return; }
    if (f.wait > 0) { const s = (f.n || 0) % 2 ? 1 : -1, far = d > 4 ? 1 : d < 2.6 ? -.7 : 0; const x = dx / l * far - dz / l * s * .6, z = dz / l * far + dx / l * s * .6; slide(f, x * v * dt, z * v * dt); f.moving = 1; if (vr() < dt * 14) burst(f.x, 2, f.z, 1, BARA, .6, { g: 1.4, l: 1 }); return; }
    f.n = (f.n || 0) + 1; f.t = f.did = 0; f.mv = [0, 1, 2][(f.n - 1) % 3]; f.act = 'warn'; f.sx = H.x; f.sz = H.z; if (f.mv === 0) f.ring = ringAt(f.sx, f.sz, 2.1, warn + .35, BARA); if (f.mv === 2) { sfx('aum_ngengat'); for (let i = 0; i < (hard ? 8 : 5); i++) { const a = rng() * 6.283, r = 1.6 + rng() * 3.4; blast(H.x + (i ? Math.cos(a) * r : 0), H.z + (i ? Math.sin(a) * r * .7 : 0), 1.3, warn + .2 + i * .15, dmg * .7, BARA); } } return; }
  if (f.act === 'hinggap') { const o = f.o_; f.x += (o.x + .5 - f.x) * Math.min(1, dt * 5); f.z += (o.z + .75 - f.z) * Math.min(1, dt * 5); f.y = Math.max(0, f.y - dt * 3); o.k = Math.max(0, 1 - f.t / tune.ngengat_tempel); if (vr() < dt * 24) burst(o.x, 1.9, o.z + .2, 1, '#ffc04a', 1, { g: -1.5 }); if (f.t > tune.ngengat_tempel) { f.act = null; f.t = 0; f.wait = .5; o.k = 0; o.makan = 0; burst(f.x, 1.4, f.z, 30, '#d8c8b8', 3.4); } return; }
  if (f.act === 'warn') { if (f.mv === 1 && Math.abs(dx) > .3) f.right = dx > 0 ? 1 : -1; if (f.t < warn) return; f.act = 'go'; f.t = 0; f.did = 0; f.fx = f.x; f.fz = f.z; f.y0 = f.y; sfx(f.mv ? 'breath' : 'heavy'); return; }
  let end = .9;
  if (f.mv === 0) { const T = .35, p = f.t / T; if (p < 1) { f.y = f.y0 * (1 - p); slide(f, (f.sx - f.fx) / T * dt, (f.sz - f.fz) / T * dt); } else { f.y = 0; if (!f.did) { f.did = 1; sfx('slam'); shake = .4; if (f.ring) f.ring.dead = 1; ringAt(f.x, f.z, 2.4, .35, '#ffd0a0').soft = 1; burst(f.x, .1, f.z, 44, '#b8a698', 4.6, { l: .8 }); if (!aloft() && d < 2.25) wound(dmg, f.x, f.z, f); } } end = 1.5; }
  else if (f.mv === 1) { const k = Math.floor(f.t / .26); if (k < (hard ? 4 : 3) && k >= f.did) { f.did = k + 1; sfx('shot'); const a = Math.atan2(dz, dx); shots(f, 1.8, (k % 2 ? [-.45, -.15, .15, .45] : [-.6, -.3, 0, .3, .6]).map(q => a + q), 4.6, dmg * .55, BARA); if (d < 5) UDARA.debu = 3; } end = 1.3; }
  if (f.t > end && f.act === 'go') { f.act = null; f.wait = tune.ngengat_rest * (hard ? .7 : 1); }
}
function ngengatPose(f) { if (f.dead) return 'ngengat11'; if (f.act === 'daze') return 'ngengat9'; if (f.act === 'hinggap') return 'ngengat8'; if (f.act === 'warn') return ['ngengat4', 'ngengat6', 'ngengat10'][f.mv]; if (f.act === 'go') return f.mv === 0 ? f.t < .35 ? 'ngengat5' : 'ngengat7' : f.mv === 1 ? 'ngengat6' : 'ngengat10'; return 'ngengat' + (f.ph | 0) % 4; }
const TOKOH = { laras: [larasStep, larasPose], ngengat: [ngengatStep, ngengatPose] };

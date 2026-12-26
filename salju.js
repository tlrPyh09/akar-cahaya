// PROTOTYPE - NOT FOR PRODUCTION
// Who woke in the snow: a digger that comes up from below, a guard with ice for a shell,
// a hedgehog that rolls, and a small thief who cannot bear a light that is not its own.
'use strict';
const SALJUAN = ['penggali', 'bekuan', 'landak', 'pencuri'], PUTIH = '#e6f2ff', BIRU_ES = '#8fd8ff';
Object.assign(KIND, {
  penggali: { s: 'salju', r: .8, h: 2.3, es: 3, n: 'Penggali Salju', wide: 1 }, bekuan: { s: 'salju', r: .95, h: 3.2, es: 4, n: 'Penjaga Beku', wide: 1, big: 1 },
  landak: { s: 'salju', r: .85, h: 2.3, es: 3, n: 'Landak Es', wide: 1 }, pencuri: { s: 'salju', r: .55, h: 2.4, es: 2, n: 'Pencuri Lampu', wide: .6 },
});
for (const k of SALJUAN) ABUAN[k] = 3;
Object.assign(BAHAN, { penggali: 'taring', bekuan: 'inti', landak: 'duri', pencuri: 'getah' });
const dalamSalju = f => f.k === 'penggali' && f.bawah && f.on && !f.dead && f.act !== 'daze'; // out of reach, except for a blow heavy enough to shake the ground
// ---- what each of them does ------------------------------------------------------------------------------------
const kepul = (x, z, n = 1, v = 1.6) => burst(x, .15, z, n, PUTIH, v, { l: .6, g: 3 });
function saljuWarn(f, dt, dmg, dx, dz, l) {
  f.t += dt; const T = tune[f.k + '_warn']; if (f.k !== 'bekuan' && Math.abs(dx) > .2) f.right = dx > 0 ? 1 : -1; if (f.k === 'landak' && vr() < dt * 40) kepul(f.x - f.right * .5, f.z, 1, 2);
  if (f.t < T) return; f.act = 'go'; f.t = f.did = 0; f.ax = dx / l; f.az = dz / l;
  if (f.k === 'penggali') { sfx('slam'); shake = Math.max(shake, .2); f.bawah = 0; kepul(f.x, f.z, 44, 5); ringAt(f.x, f.z, 1.7, .3, PUTIH).soft = 1; } else if (f.k === 'landak') { sfx('swing'); f.ruam = 0; } else if (f.k === 'bekuan') sfx('heavy'); else { sfx('shot'); shots(f, 1.5, [Math.atan2(f.az, f.ax)], 4.6, dmg, BIRU_ES); SHOT[SHOT.length - 1].kejar = 1.2; }
}
function saljuGo(f, dt, dmg, d) {
  f.t += dt; let end = .7; if (f.k === 'pencuri') end = .6;
  if (f.k === 'penggali') { if (!f.did && f.t < .25 && d < 1.55 && !aloft()) { f.did = 1; wound(dmg, f.x, f.z, f); } end = tune.penggali_lama; } // up in the open for a while: now it can be hit
  else if (f.k === 'bekuan') { if (!f.did && f.t > .12) { f.did = 1; sfx('slam'); shake = .3; if (f.ring) f.ring.dead = 1; ringAt(f.sx, f.sz, 2.1, .32, PUTIH).soft = 1; kepul(f.sx, f.sz, 34, 4.4); if (!aloft() && Math.hypot(H.x - f.sx, (H.z - f.sz) * 1.25) < 2) wound(dmg, f.sx, f.sz, f); if (f.act !== 'daze') for (let i = 1; i < 5; i++) blast(f.sx + f.ax * i * 1.25, f.sz + f.az * i * 1.05, .85, .25 + i * .16, dmg * .5, BIRU_ES); } end = 1.35; }
  else if (f.k === 'landak') { // a ball of ice: straight on, then every spine at once
    const T = tune.landak_guling; if (f.t < T) { const v = tune.landak_laju * (1 - .3 * f.t / T) * dt, x = f.x, z = f.z; slide(f, f.ax * v, f.az * v); if (vr() < dt * 70) kepul(f.x, f.z); if (Math.hypot(f.x - x, f.z - z) < v * .3) { f.t = 0; f.act = 'daze'; f.dz = 1.5; shake = Math.max(shake, .16); sfx('slam'); kepul(f.x, f.z, 26, 4); return; } if (!f.did && d < 1.25 && !aloft()) { f.did = 1; wound(dmg, f.x, f.z, f); } }
    else if (!f.ruam && f.t > T + .28) { f.ruam = 1; sfx('shot'); const a = Math.atan2(H.z - f.z, H.x - f.x); shots(f, .8, [-.7, -.35, 0, .35, .7].map(q => a + q), 6.4, dmg * .55, BIRU_ES); burst(f.x, .9, f.z, 24, BIRU_ES, 4, { l: .5 }); } end = T + 1.3;
  }
  if (f.t > end && f.act === 'go') { f.act = null; f.wait = { penggali: 1.1, bekuan: 1.7, landak: 1.7, pencuri: 1.9 }[f.k] + rng() * .7; if (f.k === 'penggali') { f.bawah = 1; f.t = 0; kepul(f.x, f.z, 24, 3); sfx('rustle'); } }
}
function saljuWalk(f, dt, d, dx, dz, l, busy, go) {
  const v = tune[f.k + '_speed'] * PX, x = dx / l, z = dz / l, mulai = () => { f.act = 'warn'; f.t = f.did = 0; }, s = f.o > 3.14 ? 1 : -1;
  if (f.k === 'penggali') { if (!f.bawah) { f.bawah = 1; kepul(f.x, f.z, 24, 3); sfx('rustle'); } if (f.wait <= 0 && d < 1.5 && !busy) { const T = tune.penggali_warn; mulai(); f.ring = ringAt(f.x, f.z, 1.5, T, BIRU_ES); return; } if (d > .7) go(x, z, v); return; } // a hump that hurries through the snow, stops, and then...
  if (f.k === 'bekuan') { if (f.wait <= 0 && d < 3.1 && !busy) { mulai(); const m = Math.min(l, 1.9); f.ax = x; f.az = z; f.sx = f.x + x * m; f.sz = f.z + z * m; f.ring = ringAt(f.sx, f.sz, 2, tune.bekuan_warn, BIRU_ES); return; } if (d > 1.9) go(x, z, v * (f.kulit > 0 ? 1 : 1.45)); return; }
  if (f.k === 'landak') { if (f.wait <= 0 && d < 7 && !busy) return mulai(); if (d > 5) go(x, z, v); else if (d < 2.6) go(-x, -z, v); else go(-z * s, x * s, v * .5); return; }
  // the thief: a light nearby is worth more than any fight
  const M = f.api ? null : apiTerdekat(f, 13); if (M) { const a = M.x - f.x, b = M.z + .9 - f.z, n = Math.hypot(a, b); if (n < 1.1) { f.moving = 0; f.curi = (f.curi || 0) + dt; f.right = a > 0 ? 1 : -1; if (vr() < dt * 40) FX.push({ x: M.x, y: 1.5, z: M.z + .2, vx: (f.x - M.x) * 2, vy: .4, vz: (f.z - M.z) * 2, t: 0, l: .5, g: 0, s: 5, c: lin('#ffb450') }); if (f.curi > tune.pencuri_curi) { f.curi = 0; f.api = M.i + 1; padamkan(M.i, f); } return; } f.curi = 0; go(a / n, b / n, v * 1.25, M.x, M.z + .9); return; }
  if (f.wait <= 0 && d < 7 && !busy) return mulai(); if (d > 5.4) go(x, z, v); else if (d < 3.6) go(-x, -z, v); else go(-z * s, x * s, v * .5);
}
function saljuPose(f) {
  const k = f.k; if (f.dead) return k + '_pukul3'; if (f.act === 'daze' || f.ouch > 0) return k + '_pukul2'; if (f.act === 'warn') return k + '_pukul0'; if (f.act === 'go') return k === 'penggali' && f.t > .5 || k === 'landak' && f.t > tune.landak_guling + .6 ? k + '_diam' + (clock * 5 | 0) % 8 : k + '_pukul1';
  if (k === 'pencuri' || f.moving) return k + (Math.abs(f.ph) * (k === 'bekuan' ? .8 : 1.1) + (k === 'pencuri' ? clock * 4 : 0) | 0) % 4; return k + '_diam' + ((clock / 2.2 * 8 + f.o * 2 | 0) % 8);
}
// The guard's ice takes most of a blow until it breaks; then he stands there, surprised, for a while
function saljuTahan(f, n) {
  if (dalamSalju(f)) { if (!['cast', 'berat', 'skill', 'plunge'].includes(H.act)) return 0; f.bawah = 0; f.act = 'daze'; f.t = 0; f.dz = 1.6; if (f.ring) f.ring.dead = 1; kepul(f.x, f.z, 40, 5); sfx('slam'); say(f.x, 2.8, f.z, 'Tersentak keluar!', '#bfeaff', 1); return n; } if (f.k !== 'bekuan') return n; if (f.kulit === undefined) f.kulit = tune.bekuan_kulit; if (f.kulit <= 0) return n; f.kulit -= H.act === 'cast' || H.act === 'berat' || H.act === 'skill' || H.act === 'strike' && H.co === 2 ? 2 : 1;
  if (f.kulit > 0) { burst(f.x, 1.6, f.z + .2, 14, BIRU_ES, 3.4, { l: .6 }); return n * tune.bekuan_tahan; } f.act = 'daze'; f.t = 0; f.dz = 2.2; if (f.ring) f.ring.dead = 1; sfx('slam'); shake = Math.max(shake, .24); burst(f.x, 1.5, f.z + .2, 60, BIRU_ES, 5.4, { l: .9 }); say(f.x, 4, f.z, 'Esnya pecah!', '#bfeaff', 1); return n;
}
function saljuGugur(f) { // what a fallen thief was carrying goes home
  if (f.k !== 'pencuri') return; if (f.api) { const i = f.api - 1; f.api = 0; delete PADAM_[i]; burst(f.x, 1.4, f.z, 40, '#ffb450', 3.4, { g: -1.4, l: 1 }); say(f.x, 2.9, f.z, 'Apinya pulang', '#ffcf6a'); }
  if (state.area === 'lembah' && state.f.lembah1 && !state.f.suar2 && (state.sumbu || 0) < 3) { state.sumbu = (state.sumbu || 0) + 1; save(); sfx('quest'); banner(`Sumbu Suar ${state.sumbu} dari 3`, state.sumbu > 2 ? 'Pasang di suar timur' : 'Pencuri Lampu membawanya ke mana-mana'); }
}
// The hump under which a digger travels
const GUNDUK_ = []; function gundukDraw() {
  let n = 0; for (const f of FOES) if (dalamSalju(f) && f.in <= 0 && Math.abs(f.x - look.x) < 16) { let m = GUNDUK_[n]; if (!m) { m = new D3.Mesh(new D3.SphereGeometry(1, 12, 7), new D3.MeshLambertMaterial({ color: '#9dc0ec' })); m.castShadow = m.receiveShadow = true; SC.add(m); GUNDUK_.push(m); } n++; m.visible = true; const g = f.act === 'warn' ? 1 + .25 * Math.sin(f.t * 40) : 1; m.position.set(f.x, -.12, f.z); m.scale.set(1.05 * g, (.56 + .06 * Math.sin(clock * 9 + f.o)) * g, .72 * g); if (f.moving && vr() < .4) kepul(f.x + (vr() - .5) * .8, f.z + .3, 1, 1.4); } for (; n < GUNDUK_.length; n++) GUNDUK_[n].visible = false;
}

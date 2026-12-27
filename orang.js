// PROTOTYPE - NOT FOR PRODUCTION
// The villagers and what they do all day, on the painted sheet that tools/warga.py cuts.
'use strict';
const ORANG = { Bram: 'bram', Nira: 'nira', Sura: 'sura', Petani: 'petani', Penenun: 'penenun', Anak: 'anak', Kakek: 'kakek' };
const STEPS_ = { petani: [0, 3, 1, 3], penenun: [0, 1, 2, 3], anak: [0, 1, 2, 3], kakek: [0, 1, 2, 3] }, HELLO = { petani: 3, penenun: 1, anak: 1, kakek: 3 }, DAILY = { petani: [1, 0, 1, 2], penenun: [0, 2, 0, 3], anak: [2, 3, 1, 0], kakek: [0, 1, 2, 3] };
// Which picture, how high off the ground, how far it leans
function folkPose(p, t) {
  if (WARGAS[p.k]) return posSenja(p, t); if (p.k === 'tala') return talaFolk(p, t); if (p.k === 'laras') return larasFolk(p, t); if (p.k === 'cerek') return cerekFolk(p, t);
  const f = state.f, k = p.k, d = Math.hypot(p.x - H.x, p.z - H.z), rest = [`${k}_diam${((t / 2.6 + p.o) * 8 | 0) % 8}`], one = (i, lean) => [k + i, 0, lean], hop = () => [k + 1, Math.abs(Math.sin(t * 5)) * .32];
  if (p.moving) { const i = p.ph / 2 | 0; return [`${k}_jalan${STEPS_[k][i % 4]}`, k === 'anak' && i % 4 === 1 ? .1 : i % 2 * .03]; }
  if (SAY && ORANG[SAY.lines[SAY.i][0]] === k) { const m = SAY.lines[SAY.i][2] || 0; return k === 'bram' ? m === 3 ? one(3) : rest : k === 'sura' ? !f.sura ? one(2) : m === 2 ? rest : one(3) : k === 'anak' ? hop() : one(3); }
  if (PALU && k === 'bram') return one(PALU.kena > .35 ? 2 : 1); if (JAMUAN) return k === 'anak' && (t + 2) % 5 < 1.4 ? hop() : k === 'bram' && t % 7 < 2 ? one(3) : rest; if (k === 'sura' && !f.sura) return one(2); const c = (t + p.o * 3) % 14, tick_ = (at, fn) => { if (at && !p.hit) fn(); p.hit = at; };
  if (k in HELLO) { if (d > 4) p.met = 0; else if (d < 3 && !p.met) p.met = t; if (p.met && t - p.met < 1.9) return k === 'anak' ? hop() : one(HELLO[k]); const i = DAILY[k][p.i % 4]; return i === 0 || d < 1.7 ? rest : k === 'petani' && i === 1 ? one(1, Math.sin(t * 3.4) * .06) : k === 'anak' && i === 1 ? hop() : k === 'anak' && i === 2 ? c % 1.3 < .55 ? one(2) : rest : one(i); }
  if (d < 2.4) return rest;
  if (k === 'bram') { if (!f.tungku || c > 10) return rest; const down = c % 1.25 > .8; tick_(down, () => burst(p.x + 1.05, .95, p.z - .2, 12, '#ffc060', 2.6, { l: .5, g: 5 })); p.right = 1; return one(down ? 2 : 1); }
  if (k === 'nira') { if (f.half1 && c < 9) { p.right = 1; if (vr() < .06) burst(p.x + 1, 1.05, p.z - .3, 1, '#8dffb0', .5, { g: -1, l: .9 }); return one(1, Math.sin(t * 2.6) * .035); } return c > 9 && c < 12 ? one(2) : rest; }
  if (!f.half1) return c < 5 ? one(2) : rest; const aim = c % 7 > 3.2 && c % 7 < 5.4; tick_(!aim, () => { if (state.area === 'padang' && !SERBU) burst(-9.6, 1.2, 10, 7, '#efe2bd', 1.6, { l: .4 }); }); if (aim) { p.right = -1; return one(1); } return rest;
}

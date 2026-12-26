// PROTOTYPE - NOT FOR PRODUCTION
// The skill that comes with grandfather's armour, one for each job: he plants himself like a fortress, takes every blow
// for three seconds without a scratch, and then gives all of it back at once. Also the late loading of the armour's pictures.
'use strict';
const BENTENG = { cbenteng: 1, kbbenteng: 1 }, bentengT = { get T() { return tune.benteng_lama + .75; } };
for (const [id, job, n, d] of [['cbenteng', undefined, 'Benteng Cahaya', 'Berdiri di balik perisai menara. Semua pukulan ditahan tanpa luka, lalu dilepas kembali sebagai ledakan cahaya. Tekan serang untuk melepas lebih cepat.'], ['kbbenteng', 'bara', 'Benteng Bara', 'Pedang ditancapkan dan zirah mengunci. Semua pukulan ditelan tanpa luka, lalu dilepas kembali sebagai ledakan api. Tekan serang untuk melepas lebih cepat.']]) JURUS[id] = Object.defineProperty({ job, c: 3, r: 1, n, d, at: 1 }, 'T', { get: () => bentengT.T, enumerable: true });
Object.assign(LEBIH, { cbenteng: 'Sebagian dari pukulan yang ditahan kembali menjadi darahmu.', kbbenteng: 'Setiap pukulan yang ditelan mengisi Baramu.' });
Object.assign(CERMIN, { cbenteng: 'dinding', kbbenteng: 'dinding' });
SUSUN.unshift('cbenteng'); SUSUN_BARA.unshift('kbbenteng');
const berBenteng = () => H.act === 'cast' && !!BENTENG[H.cast] && !H.did, warnaBenteng = () => H.cast === 'kbbenteng' ? AMBER : '#ffe9a8';
function bentengTahan(n, x, z, f) { // a blow lands on the fortress, and stays there
  const id = H.cast, c = warnaBenteng(); H.serap += n; H.telan++; H.kx = H.kz = 0; const k = bentengIsi(); sfx(k > .99 ? 'perfect' : 'block'); shake = Math.max(shake, .1); burst(H.x + Math.sign(x - H.x || 1) * .6, 1.2, H.z + .15, 16, c, 3.6, { l: .5 }); lamp(H.x, 1.2, H.z + .6, c, 14 + 22 * k, 7, .3); draw_in(H.x, .9, H.z, 1.8, 16, c);
  if (!(H.kataB > clock)) { H.kataB = clock + .4; say(H.x, 3, H.z, k > .99 ? 'Penuh!' : 'Ditahan', c, 1); } if (pangkat(id) > 2) { if (id === 'kbbenteng') isiBara(tune.benteng_bara); else H.hp = Math.min(maxHp(), H.hp + Math.min(maxHp() * .04, softened(n) * tune.benteng_darah)); } if (f && !KIND[f.k].boss) stagger(f, .35);
}
const bentengIsi = () => Math.min(1, (H.serap || 0) / maxHp() * tune.benteng_balik / tune.benteng_maks); // how much of what it can hold it holds, 0 to 1
function bentengGerak(id) {
  return () => {
    if (!H.hits.has(id)) { H.hits.add(id); H.serap = H.telan = 0; sfx('heavy'); shake = Math.max(shake, .12); } const t = H.t, L = tune.benteng_lama, c = warnaBenteng(), k = bentengIsi(); H.vx = H.vz = 0;
    if (!H.did && t < L) { if (vr() < .25 + .6 * k) { const a = vr() * 6.283; burst(H.x + Math.cos(a) * 1.3, .1, H.z + Math.sin(a) * .9, 1, c, .4, { g: -2.2, l: .8 }); } if (!(H.denyut > clock)) { H.denyut = clock + .5; ringAt(H.x, H.z, 1.5 + k * .6, .45, c).soft = 1; } if (H.next && t > .35) { H.t = L; H.next = 0; } return 0; }
    if (H.did) return 0; H.did = 1; H.next = 0; H.safe = Math.max(H.safe, .5); const R = tune.benteng_luas * (1 + .35 * k), n = power() * tune.benteng_power * kuatJ(id) * (1 + k * tune.benteng_maks); finish(id, H.x, H.z); sfx('slam'); sfx('ledak'); shake = .35 + .3 * k; stop = .05 + .05 * k; ringAt(H.x, H.z, R, .5, c).soft = 1; ringAt(H.x, H.z, R * .6, .35, '#fff6dc').soft = 1; burst(H.x, .7, H.z, 60 + 80 * k | 0, c, 5.5 + 2 * k, { l: 1, up: 2 });
    if (k > .05) say(H.x, 3.1, H.z, k > .99 ? 'Dilepas semuanya!' : 'Dilepas!', '#fff0c0', 1); H.tanpa = 1; for (const f of foesIn(H.x, H.z, R)) { damage(f, n, H.x, H.z, 9); if (id === 'kbbenteng') f.bakar = 2.6; stagger(f, .8 + k); } H.tanpa = 0; for (const s of SHOT) if (!s.mine && Math.hypot(s.x - H.x, s.z - H.z) < R) s.t = 99; return 0;
  };
}
Object.assign(GERAK, { cbenteng: bentengGerak('cbenteng'), kbbenteng: bentengGerak('kbbenteng') });
Object.assign(TONE, { cbenteng: [.6, 1, GOLD_], kbbenteng: [.6, 1, AMBER] });
Object.assign(FINISH, {
  cbenteng(x, z) { flash(.7); beam(x, z, 3, '#ffe9b0', .9, 11); rays(x, 1, z + .3, 8, '#fff3cc', .5); rune(x, z, 3.2, GOLD_, 1.1, { spin: 1 }); lamp(x, 1.5, z + .7, WARM_, 54, 14, .8); embers(x, z, 3, 40, '#ffe9a8', 1.7); wave(x, .8, z, 1.4, .7); },
  kbbenteng(x, z) { flash(.7); beam(x, z, 3, '#ff9a45', .9, 10); rays(x, 1, z + .3, 8, '#ffc070', .5); rune(x, z, 3.2, AMBER, 1.1, { spin: -1 }); lamp(x, 1.5, z + .7, AMBER, 58, 14, .8); embers(x, z, 3.2, 50, '#ffb050', 1.8); wave(x, .8, z, 1.5, .7); },
});
Object.assign(SFX, { j_cbenteng: (t, o) => { pukul('gong', t, .36, o, .8); arpa(t, o, [57, 64, 69, 76], .05, .16); hiss(t, .6, .3, 500, o, 'lowpass', 2400, .03); }, j_kbbenteng: (t, o) => { pukul('gong', t, .4, o, .7); pukul('taiko', t + .02, .6, o, .6); hiss(t, .9, .4, 260, o, 'lowpass', 1700, .04); } });
function bentengPose() { // the great armour has pictures of its own for this; whoever has not, stands behind the shield
  const f = H.back ? 'belakang' : 'depan', t = H.t, L = tune.benteng_lama; if (tank3()) return f + '_benteng' + (H.did ? t < L + .4 ? 3 : 2 : t < .14 ? 0 : t < .3 ? 1 : bentengIsi() > .5 || H.telan && clock < H.kataB - .28 ? 3 : 2);
  const b = SH[badan()].b, n = H.did && t < L + .45 ? f + '_jurus15' : f + '8'; return b[n] ? n : b[f + '8'] ? f + '8' : 'depan8';
}
function bentengHud(u) { // over his head: how long he still holds, and how much he holds
  if (!berBenteng() || scene !== 'play') return; const [x, y] = spot(H.x, 3.5, H.z), w = 92 * u, h = 9 * u, k = bentengIsi(), c = warnaBenteng(); hx.globalAlpha = 1; hx.fillStyle = '#120c0ae0'; hx.fillRect(x - w / 2 - 3, y - 3, w + 6, h + 9 * u); hx.fillStyle = c; hx.fillRect(x - w / 2, y, w * k, h); hx.fillStyle = '#ffffff90'; hx.fillRect(x - w / 2, y + h + 2 * u, w * Math.max(0, 1 - H.t / tune.benteng_lama), 3 * u);
}
// ---- the pictures of the armour are heavy (2 to 3 MB a job), so they come only when the story needs them -----------------------------
const butuhZirah = () => !!(state && (state.f.zirah3 || state.f.zbjadi)), lembar3 = () => ksatria() ? 'bara3' : 'zirah3', ANTRE = {};
function muatZirah(then) { // for the job he has now; then(1) once they are here
  const k = lembar3(); if (SH[k]) { if (then) then(1); return; } if (ANTRE[k]) { if (then) ANTRE[k].push(then); return; } const L = ANTRE[k] = then ? [then] : [], usai = ok => { delete ANTRE[k]; for (const f of L) f(ok); }, s = document.createElement('script');
  s.onload = () => { const im = new Image(); im.onload = () => { SH[k] = { b: SHEETS[k], w: im.width, h: im.height, im, map: null }; delete PICS[k]; usai(1); }; im.onerror = () => usai(0); im.src = PICS[k]; }; s.onerror = () => { s.remove(); usai(0); }; s.src = `assets/${k}.js`; document.head.append(s);
}
function siapZirah() { if (butuhZirah() && !SH[lembar3()]) muatZirah(ok => { if (ok && state.f.zirah3) { dressed = ''; dress(); } }); }

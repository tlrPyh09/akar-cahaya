// PROTOTYPE - NOT FOR PRODUCTION
// Two kinds of strength. MP (blue) pays for every skill. Nothing gives it back but the blue potion and gear that says so (mpk, mpt, mpr): no fire, no rest, no level, no reload.
// SP (yellow, H.g) pays for rolling, guarding, the heavy blow, the blow from the air and running in a fight; it comes back by itself.
'use strict';
Object.assign(STATUS, { jiwa: { n: 'Jiwa', d: 'MP maksimal' } });
const maxMp = () => Math.round(tune.mp_awal + (state.lv - 1) * tune.mp_level + (state.st.jiwa || 0) * tune.mp_point);
const ringan = () => state.f.last ? 1 : tune.ringan_bab1; // the first chapter teaches, so everything costs less there
const biayaMp = id => Math.round(tune[id + '_mp'] * ringan()), cukupMp = id => LAT || H.mp >= biayaMp(id);
let ramai_ = 0, ramaiT = -1; const bertarung = () => { if (ramaiT !== clock) { ramaiT = clock; ramai_ = FOES.some(f => f.on && !f.dead && f.hp > 0 && f.in <= 0 && dist(f, H) < 11) || !!TUA && !TUA.s; } return ramai_; };
function isiMp(n) { const m = maxMp(); if (H.mp < m && n > 0) H.mp = Math.min(m, H.mp + n); }
const mpAwal = s => s.mp === undefined ? maxMp() : Math.max(0, Math.min(maxMp(), +s.mp || 0)); // a new journey starts full; an old one goes on with what it had
function bayarMp(id) { // pays for a skill; without enough of it nothing happens but a word and a blink of the bar
  if (cukupMp(id)) { if (!LAT) H.mp -= biayaMp(id); return 1; }
  H.mpKurang = .5; if (!(H.kataMp > clock)) { H.kataMp = clock + 1.2; say(H.x, 2.7, H.z, count('ramuanbiru') ? 'MP kurang, minum Ramuan Biru' : 'MP kurang', '#9fc4ff'); sfx('block'); } return 0;
}
const lelah = () => H.lelah > 0 || H.g <= 0;
function bayarSp(n) { // any breath left is enough for one more move, but whoever spends the last of it has to stand and pant
  if (LAT) return 1; if (lelah()) { H.spKurang = .4; if (!(H.kataSp > clock)) { H.kataSp = clock + 1.2; say(H.x, 2.7, H.z, 'Kehabisan napas', '#ffd98a'); } return 0; }
  H.g -= n * ringan(); H.spT = tune.sp_jeda; if (H.g <= 0) { H.g = 0; H.lelah = tune.sp_lelah; H.spT = 0; } return 1;
}
function kenaMp() { if (H.act !== 'strike' || H.mpT === clock) return; H.mpT = clock; isiMp(worn('mpk') * (H.co === 2 ? 1.6 : 1)); } // once for each cut, however many it meets
function tepatMp() { isiMp(worn('mpt')); }
function tenagaStep(dt, jaga) {
  const ramai = bertarung(); for (const k of ['lelah', 'spT', 'mpKurang', 'spKurang']) if (H[k] > 0) H[k] -= dt;
  if (H.rb > 0) H.rb -= dt; if (LAT) { H.g = tune.guard_max; return; }
  if (ramai) isiMp(worn('mpr') * dt); state.mp = +H.mp.toFixed(1); if (!ramai && scene === 'play') state.mpT = state.mp; // mpT: what he had before the fight, and what he has again if he falls in it
  if (H.run && ramai) bayarSp(tune.sp_lari * dt); else if (!jaga && !(H.spT > 0) && H.act !== 'dodge' && H.act !== 'berat') H.g = Math.min(tune.guard_max, H.g + tune.guard_back * dt);
}
function segar() { H.g = tune.guard_max; H.lelah = 0; }
// ---- the blue potion ---------------------------------------------------------------------------------------------------
BARANG.ramuanbiru = { k: 'pakai', n: 'Ramuan Biru', d: () => `Memulihkan ${pct(tune.rb_pulih)} MP. Setelah diminum, tunggu ${tune.rb_jeda} detik.`, use() { if (H.rb > 0) return `Tunggu ${Math.ceil(H.rb)} detik lagi`; if (H.mp >= maxMp()) return 'MP-mu masih penuh'; H.rb = tune.rb_jeda; isiMp(maxMp() * tune.rb_pulih); burst(H.x, 1, H.z, 26, '#7ab0ff', 2.6, { g: -2, l: .9 }); sfx('eat'); } };
RESEP.splice(1, 0, { k: 'ramuanbiru', j: 1, b: [['duri', 3]], buka: () => 1, dari: '' }); // known from the first fire, from a shell that falls in every land: whoever runs dry always has a way back
function minumBiru() { // its own button, always there: the bar has no other source for most of the journey
  if (UJI || scene !== 'play' || H.act === 'down') return; const no = count('ramuanbiru') ? useItem('ramuanbiru') : 'Ramuan Biru habis, racik di api unggun'; if (no) say(H.x, 2.7, H.z, no, '#bcd2ff'); else laku('minum');
}
LOOT.splice(1, 0, ['ramuanbiru', .3]);
// ---- on the screen: the second and the third bar -------------------------------------------------------------------------
function tenagaHud(frame, x, y, w, u) {
  const kedip = Math.sin(clock * 40) > 0; frame(x, y, w, 20 * u, H.mp / maxMp(), H.mpKurang > 0 && kedip ? '#dfeaff' : '#3f74e8');
  frame(x, y + 17 * u, w * .88, 18 * u, H.g / tune.guard_max, H.broke > 0 || H.lelah > 0 ? '#7a6248' : H.spKurang > 0 && kedip ? '#fff3d0' : '#dcb45a');
  ink('MP', x + w + 4 * u, y + 14 * u, 13 * u, '#bcd2ff', 1, 'left'); ink('SP', x + w * .88 + 4 * u, y + 30.5 * u, 13 * u, '#ffe0a0', 1, 'left');
}

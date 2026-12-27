// PROTOTYPE - NOT FOR PRODUCTION
// Baraya still remembers everybody who ever fought in this land. Who asks for it may meet them once more, stronger.
'use strict';
let ULANG = null; const LAWAN = { // bosses in order: what the first victory gives
  mother: { n: 'Ibu Spora', bab: 1, h: 'jimat', x: () => tune.ulang_ibu }, king: { n: 'Raja Bara', bab: 1, h: 'bbkaca', x: () => tune.ulang_raja }, gerhana: { n: 'Raja Gerhana', bab: 1, h: 'jimat' },
  laras: { n: 'Laras', bab: 2, h: 'jimat' }, ngengat: { n: 'Ngengat Bara', bab: 2, h: 'bbsayap' }, perak: { n: 'Penerkam Perak', bab: 2, h: 'jimat', ada: () => state.f.perak_lepas || state.f.perak_kalah }, kembar: { n: 'Penjaga Bara', bab: 2, h: 'jimat' }, tua: { n: 'Tungku Tua', bab: 2, h: 'bbaraya' },
};
const menangKe = k => (state.ulang || {})[k] | 0;
function daftarUlang(bab) {
  if (!bab) return pilih('"Aku ingat semua yang pernah jatuh di negeri ini. Di sini mereka sekuat ketakutanmu. Siapa?"', [['Bab 1: Pusaka yang Terbelah', 'Tiga ingatan', () => daftarUlang(1)], ['Bab 2: Kawah Bara', 'Lima ingatan', () => daftarUlang(2)], ...state.f.zirah3 || state.f.musimusai ? [['Bab 3: Musim Terakhir', state.f.zirah3 && state.f.musimusai ? 'Dua ingatan' : 'Satu ingatan', () => daftarUlang(3)]] : [], ['Tidak sekarang', 'Kembali ke telaga', () => {}]]);
  pilih('Mereka lebih kuat dari dulu, dan tidak pernah di bawah levelmu.', [...Object.entries(LAWAN).filter(q => q[1].bab === bab && (!q[1].ada || q[1].ada())).map(([k, o]) => [o.n, menangKe(k) ? `Sudah menang ${menangKe(k)} kali` : `Hadiah pertama: ${BARANG[o.h].n}`, () => mulaiUlang(k)]), ['Kembali', 'Pilih bab lain', () => daftarUlang()]]);
}
function oborTelaga(on) { // the moth only comes down where a flame is
  const W = WORLD; if (!W.oborT) { if (!on) return; batuKawah(); W.oborT = [[-6.4, .6], [6.4, .6], [-6.6, 5.4], [6.6, 5.4]].map(([x, z]) => { const g = new D3.Group(), p = new D3.Mesh(new D3.CylinderGeometry(.34, .46, 1.5, 7), M_.basal), f = flame(); p.position.y = .7; f.position.set(0, 1.95, .05); f.rotation.x = -.25; g.add(p, f); g.position.set(x, 0, z); W.g.add(g); return { x, z, k: 1, g, f }; }); }
  for (const o of W.oborT) { o.g.visible = !!on; o.k = 1; o.makan = 0; } W.obor = on ? W.oborT : null;
}
function mulaiUlang(k) {
  if (k === 'hampa' && !SH[badan3()]) return muatZirah(ok => ok && scene === 'play' && state.area === 'telaga' ? mulaiUlang(k) : banner('Ingatan itu belum jelas', 'Periksa sambungan internetmu, lalu coba lagi'));
  state.rest = ['telaga', 0, 7]; state.fase = 0; H.x = 0; H.z = 6.6; H.back = 1; H.hp = maxHp(); segar(); H.cd = {}; H.saved = H.abu = 0; state.bag.ramuan = Math.max(count('ramuan'), tune.ramuan_api); PET.x = -1; PET.z = 7; save(); ULANG = { k, t: 0 }; let f;
  if (k === 'tua') { mulaiTua(); f = TUA.f; } else { if (k === 'perak') siapPerak(); if (k === 'kembar') KIND.kembar.s = lembarKembar(); if (k === 'hampa') KIND.hampa.s = lembarHampa(); oborTelaga(k === 'ngengat'); f = spawn(k, { x: 0, z: .6, near: .01 }, -1, 0); f.x = f.hx = 0; f.z = f.hz = .6; if (k === 'perak') f.fig.big = 1.22; if (k === 'kembar') { f.fig.big = 1; f.ke = undefined; } if (k === 'hampa') hampaBaru(f); }
  const l = Math.max(f.lvl, state.lv + tune.ulang_level - (state.lunak || 0)), p = kuatnya(k, l), hp = f.hp / f.max, x = LAWAN[k].x ? LAWAN[k].x() : 1; f.lvl = l; f.max = Math.round(tune[k + '_hp'] * p * tune.ulang_hp * x); f.hp = Math.round(f.max * hp); f.pow = p * tune.ulang_dmg * x; f.ulang = 1; if (k !== 'tua') { wake(f); f.wait = 1.4; f.fig.m.color.set('#e8b49a'); burst(0, 1.2, .6, 90, AMBER, 4, { g: -1.4, l: 1.2 }); } flash(.4); finish('kbabu', 0, .6);
  banner('Ingatan: ' + LAWAN[k].n, `Level ${l}`);
}
function menangUlang(f) {
  const k = ULANG ? ULANG.k : f.k, n = menangKe(k), o = LAWAN[k], x = k === 'tua' ? 0 : f.x, z = k === 'tua' ? 0 : f.z; if (f.ring) f.ring.dead = 1; for (const q of FOES) { q.fig.hide(); q.fig.busy = 0; } FOES = []; SHOT = SHOT.filter(s => s.mine); for (const r of RING) r.dead = 1; LATER.length = 0; BILAH = []; H.tg = null; stop = .3; shake = .7; sfx('chest'); flash(.6); burst(x, 1.4, z, 150, AMBER, 6, { l: 1.4, g: -.6 }); finish('kbabu', x, z);
  ulangBersih(); buangHampa(); state.bossOn = state.fight = 0; (state.ulang = state.ulang || {})[k] = n + 1; state.lunak = 0; H.hp = Math.max(H.hp, Math.round(maxHp() * .6)); H.safe = 2; gain(tune.xp_ulang); const c = coins(n ? 90 : 220); if (n) { give('inti', 2); give(rng() < .5 ? 'taring' : 'duri', 2); if (rng() < .34) give('jimat'); } else { state.jp++; give(o.h, o.h === 'jimat' ? 2 : 1); } save();
  later(.8, () => { banner(n ? 'Ingatan itu tenang lagi' : `${o.n} dikenang`, n ? `+${c} keping dan bahan tempa` : `${BARANG[o.h].n}, 1 poin jurus, ${c} keping`); sfx('fuse'); });
}
function ulangBersih() { ULANG = null; if (WORLD && WORLD.oborT) oborTelaga(0); if (TUA && state.f.tua) { TUA = null; A.retak = []; LAHAR.t = 0; for (const g of TANGAN_) { g.hide(); g.busy = 0; } TANGAN_.length = 0; } if (state.f.tua) state.fase = 0; pudar(); }
function ulangDraw() { const L = WORLD.obor === WORLD.oborT && WORLD.oborT; if (L) for (const o of L) { o.f.visible = o.k > .05; o.f.scale.setScalar(.35 + o.k * .85); } }

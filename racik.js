// PROTOTYPE - NOT FOR PRODUCTION
// Making things from what monsters leave behind: recipes that open one by one, a page to make them at a fire
// or at a villager's table, and two new things to use in a fight.
'use strict';
Object.assign(BARANG, {
  cendawan: { k: 'bahan', n: 'Cendawan Rimba', d: () => 'Tumbuh di punggung monster hutan dan rawa. Bahan roti dan salep.' },
  minyakbara: { k: 'pakai', n: 'Minyak Bara', d: () => `Selama ${tune.oli_waktu} detik setiap tebasan membakar musuh.`, use() { if (H.oli > 0) return 'Pedangmu masih menyala'; H.oli = tune.oli_waktu; burst(H.x + H.right * .5, 1.2, H.z, 40, '#ff9a3a', 3, { g: -1.5, l: 1 }); sfx('fuse'); } },
  bomduri: { k: 'pakai', n: 'Bom Duri', d: () => 'Dilempar ke musuh terdekat. Durinya melukai dan melimbungkan semua di sekitarnya.', use: () => lemparBom() },
});
const RESEP = [ // k: what it makes, j: how many, b: from what, buka: when it is known, dari: who teaches it
  { k: 'ramuan', j: 2, b: [['getah', 2], ['embun', 1]], buka: () => true, dari: '' },
  { k: 'roti', j: 1, b: [['cendawan', 2], ['getah', 1]], buka: () => state.f.nira, dari: 'Berkenalan dengan Nira di Hutan Kabut' },
  { k: 'jimat', j: 1, b: [['inti', 2], ['embun', 1]], buka: () => state.f.tempa1, dari: 'Menempa sekali di tungku Bram' },
  { k: 'bomduri', j: 2, b: [['duri', 3], ['inti', 1]], buka: () => state.f.lidah, dari: 'Mengalahkan Golem Rawa' },
  { k: 'minyakbara', j: 1, b: [['taring', 2], ['getah', 2]], buka: () => state.f.half2, dari: 'Mengalahkan Raja Bara' },
  { k: 'salep', j: 1, b: [['cendawan', 2], ['embun', 1]], buka: () => state.f.cerek1, dari: 'Berkenalan dengan Cerek di Kota Penempa' },
];
const CEPAT = ['bomduri', 'minyakbara', 'embun', 'roti', 'sup', 'salep']; // what may sit on the quick button
function lemparBom() {
  if (H.bom > 0) return 'Bom berikutnya belum siap'; H.bom = tune.bom_jeda; if (scene === 'menu') menu.close(); const f = aim(8), d = ahead(f, 3.4), x = d.px, z = d.pz, x0 = H.x, z0 = H.z; if (f) face(H, f.x - H.x, f.z - H.z); laku('ambil', x); sfx('swing'); ringAt(x, z, tune.bom_luas, .5, '#ffe2a0').soft = 1;
  for (let i = 1; i < 12; i++) later(i * .04, () => { const p = i / 12; burst(x0 + (x - x0) * p, 1.2 + Math.sin(p * Math.PI) * 1.8, z0 + (z - z0) * p, 3, '#ff8f70', .5, { g: 0, l: .3, s: 8 }); });
  later(.5, () => { sfx('slam'); shake = Math.max(shake, .3); lamp(x, 1, z + .5, '#ffb060', 26, 7, .4); ringAt(x, z, tune.bom_luas, .35, '#ff9a6a').soft = 1; burst(x, .4, z, 60, '#ff8f60', 6, { l: .7, up: 2 }); burst(x, .3, z, 30, '#d9c4a0', 7, { l: .6 }); for (const q of foesIn(x, z, tune.bom_luas)) { damage(q, power() * tune.bom_power, x, z, 6); stagger(q, .9); } });
}
const bakar = f => { if (H.oli > 0) f.bakar = 2.1; }; // the oiled blade has touched it
const cepatnya = () => count(state.cepat) > 0 ? state.cepat : null;
function pakaiCepat() { const id = cepatnya(); if (!id || UJI || scene !== 'play' || H.act === 'down') return; const no = useItem(id); if (no) say(H.x, 2.7, H.z, no, '#ffd9c0'); else if (id !== 'bomduri') laku('minum'); }
const racik = (() => {
  let msg = '', good = 1, cek = 0; const img = id => `<img class="pt" src="${ikon(id)}" alt="">`;
  const meja = () => dekatApi() || PEOPLE.some(p => (p.k === 'nira' || p.k === 'cerek') && Math.hypot(p.x - H.x, p.z - H.z) < 3.6), maks = k => k === 'ramuan' ? tune.ramuan_maks : muatan(k), tahu = r => !!r.buka();
  const cukup = (r, n = 1) => r.b.every(([k, q]) => count(k) >= q * n) && count(r.k) < maks(r.k), bisa = () => RESEP.some(r => tahu(r) && cukup(r));
  function buat(k, n = 1) { const r = RESEP.find(q => q.k === k); if (!r || !meja() || !tahu(r) || !cukup(r, n)) return 0; bagNow(r.b.map(([a, q]) => [a, q * n])); const j = Math.min(r.j * n, maks(k) - count(k)); give(k, j); if (!cepatnya() && (k === 'bomduri' || k === 'minyakbara')) state.cepat = k; good = 1; msg = `${j} ${BARANG[k].n} selesai diracik.`; sfx('potion'); return j; }
  function kartu(r) {
    const b = BARANG[r.k]; if (!tahu(r)) return `<div class="fg kunci"><div class="it">${img(r.k)}<div><h2>Resep belum diketahui</h2><p class="dim">${r.dari}</p></div></div></div>`; const penuh = count(r.k) >= maks(r.k), ok = cukup(r), lima = cukup(r, 5) && r.k !== 'ramuan' && maks(r.k) - count(r.k) >= 5 * r.j;
    return `<div class="fg"><div class="it">${img(r.k)}<div><h2>${b.n} <em>×${r.j}</em></h2><p class="dim">Kamu punya ${count(r.k)}${maks(r.k) < 99 ? ` dari ${maks(r.k)}` : ''}</p></div></div><p>${b.d()}</p><div class="cs">${r.b.map(([k, n]) => `<span class="${count(k) < n ? 'no' : ''}">${img(k)}${count(k)}/${n}<small>${BARANG[k].n}</small></span>`).join('')}</div>${ok ? r.b.filter(([k, n]) => need(k) && count(k) - n < need(k)).map(([k]) => `<p class="warn">Misimu sekarang butuh ${need(k)} ${BARANG[k].n}. Meracik ini mengurangi bahannya.</p>`).join('') : ''}<div class="${lima ? 'dua' : ''}"><button class="go" data-racik="${r.k}" ${meja() && ok ? '' : 'disabled'}>${penuh ? 'Kantong ramuan penuh' : !ok ? 'Bahan belum cukup' : meja() ? 'Racik' : 'Racik di api unggun'}</button>${lima ? `<button class="go" data-racik="${r.k}" data-kali="5" ${meja() ? '' : 'disabled'}>Racik 5 kali</button>` : ''}</div></div>`;
  }
  const page = () => `${meja() ? '' : '<p class="warn">Resep bisa dibaca di mana saja. Untuk meracik, datangi api unggun, Nira, atau Cerek.</p>'}${msg ? `<p class="${good ? 'ok' : 'warn'} rs" role="status">${msg}</p>` : ''}<div class="fs">${[...RESEP].sort((a, b) => tahu(b) - tahu(a)).map(kartu).join('')}</div><p class="dim">Bahan dijatuhkan monster. Nira juga menjual Embun Jernih dan Cendawan Rimba.</p>`;
  function act(d) { if ('keracik' in d) { msg = ''; menu.go('racik'); sfx('ui'); return 1; } if (d.cepat) { state.cepat = state.cepat === d.cepat ? null : d.cepat; sfx('block'); save(); return 1; } if (!d.racik) return 0; buat(d.racik, +d.kali || 1); return 1; }
  function step(dt) { // the oil burns down, fire eats at what it touched, new recipes are announced
    if (H.bom > 0) H.bom -= dt;
    if (H.oli > 0) { H.oli -= dt; if (vr() < dt * 26) burst(H.x + H.right * (.5 + vr() * .5), .8 + vr(), H.z + .1, 1, vr() < .5 ? '#ffb040' : '#ff6a2a', .5, { g: -1.6, l: .5, s: 6 }); if (H.oli <= 0) say(H.x, 2.7, H.z, 'Minyaknya habis', '#ffc890'); }
    for (const f of FOES) if (f.bakar > 0 && f.hp > 0) { const n = Math.floor(f.bakar / .5); f.bakar -= dt; if (vr() < dt * 14) burst(f.x + (vr() - .5) * .8, .4 + vr() * KIND[f.k].h * .6, f.z + .1, 1, '#ff8a30', .6, { g: -2, l: .5, s: 7 }); if (Math.floor(f.bakar / .5) < n) damage(f, power() * tune.oli_bakar, f.x, f.z, 0, 2); }
    if ((cek += dt) < 1 || scene !== 'play' || state.fight || SERBU) return; cek = 0; if (state.kabarpohon) { state.kabarpohon = 0; save(); return banner('Pohon jurus berubah', `${state.jp} poin kembali. Buka Menu, lalu Jurus`); }
    { const r = RESEP.find(r => tahu(r) && !(state.resepnya || []).includes(r.k) && !['ramuan', 'ramuanbiru'].includes(r.k)); /* those two are known from the first day */ if (r) { state.resepnya = [...(state.resepnya || []), r.k]; state.resep = 1 + state.resepnya.length; save(); banner(`Resep baru: ${BARANG[r.k].n}`, 'Buka Menu, lalu Racik'); sfx('quest'); } }
  }
  return { page, act, step, buat, bisa, meja, clear() { msg = ''; } };
})();

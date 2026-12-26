// PROTOTYPE - NOT FOR PRODUCTION
// The second job, Ksatria Bara: the same person, two hands on one great sword, no shield. Which job is worn, how it is
// changed, the Bara that rises with every blow, the heavy blow that lets it out, and the parry that must be timed.
'use strict';
const JOB = { paladin: { n: 'Paladin', d: 'Bertahan di balik perisai, lalu menghukum.', dasar: 'cahaya', senjata: 'penjaga', cabang: ['Pedang', 'Perisai', 'Kiru', 'Puncak'] }, bara: { n: 'Ksatria Bara', d: 'Tanpa perisai. Makin sering mengenai musuh, makin menyala.', dasar: 'kbtebas', senjata: 'bbarang', cabang: ['Pedang', 'Nyala', 'Kiru', 'Puncak'] } };
const ksatria = () => state.job === 'bara', jobnya = () => JOB[ksatria() ? 'bara' : 'paladin'], dasarJ = () => jobnya().dasar, cabangN = c => jobnya().cabang[c];
const jurusKu = () => Object.keys(JURUS).filter(k => JURUS[k].c === 2 || (JURUS[k].job === 'bara') === ksatria()).filter(k => !BENTENG[k] || state.f.zb_ || state.f.zirah3); // the shared branch of Kiru and the skills of this job; the fortress shows once its armour is known of
const pantas = id => BARANG[id].k !== 'senjata' || !!BARANG[id].besar === ksatria(); // a great sword needs two free hands
// ---- changing the job: everything about the body stays, the skills and the sword change places ---------------------
function gantiJob(j) { // gives back how many grades had to be let go, or -1 when nothing changed
  const s = state, lama = ksatria() ? 'bara' : 'paladin'; if (j === lama) return -1; const total = s.jp + habis(s), K = Object.fromEntries(Object.entries(s.know).filter(q => JURUS[q[0]] && JURUS[q[0]].c === 2)), punya = Object.fromEntries(Object.entries(s.know).filter(q => JURUS[q[0]] && JURUS[q[0]].c !== 2));
  s.lain = s.lain || {}; s.lain[lama] = { know: punya, slot: [...s.slot], senjata: s.gear.senjata }; const n = s.lain[j] || { know: { [JOB[j].dasar]: 1 }, slot: [JOB[j].dasar, null, null], senjata: JOB[j].senjata }; delete s.lain[j]; s.job = j;
  s.know = { ...n.know, ...K }; s.slot = [0, 1, 2].map(i => n.slot[i] && s.know[n.slot[i]] ? n.slot[i] : null); s.gear.senjata = BARANG[n.senjata] && count(n.senjata) ? n.senjata : JOB[j].senjata; if (!count(s.gear.senjata)) s.bag[s.gear.senjata] = 1;
  let lepas = 0; s.jp = total - habis(s); while (s.jp < 0) { const L = Object.keys(s.know).filter(k => JURUS[k].c !== 2 && !(k === JOB[j].dasar && s.know[k] < 2)).sort((a, b) => (JURUS[b].c === 3) - (JURUS[a].c === 3) || JURUS[b].r - JURUS[a].r); if (!L.length) { s.jp = 0; break; } if (--s.know[L[0]] < 1) { delete s.know[L[0]]; s.slot = s.slot.map(k => k === L[0] ? null : k); } lepas++; s.jp = total - habis(s); }
  H.cd = {}; H.bara = H.balas = H.marah = 0; H.act = null; ZONA = []; APIZONA = []; segar(); H.hp = Math.min(H.hp, maxHp()); dress(); siapZirah(); tombol(); return lepas;
}
const bisaGanti = () => !!state.f.jobbara && dekatApi() && !state.fight && !SERBU;
let kabarJob = '';
function tukarJob() { // from the status page, beside any campfire
  if (!bisaGanti()) return 0; const n = gantiJob(ksatria() ? 'paladin' : 'bara'); H.hp = maxHp(); kabarJob = n > 0 ? `Poinmu dipakai untuk jurus Kiru, jadi ${n} tingkat jurus dilepas.` : state.jp ? `${state.jp} poin jurus belum dipakai.` : ''; save(); sfx(ksatria() ? 'j_kbamarah' : 'j_kubah'); flash(.5); burst(H.x, 1, H.z, 60, ksatria() ? AMBER : '#ffe9a8', 4, { g: -1.4, l: 1 }); return 1;
}
const SUSUN_BARA = ['kbkilat', 'kbtepis', 'kbpusar', 'kbdarah', 'kbbelah', 'kbtebas', 'kbkilat', 'kbjejak', 'terkam', 'ikatan', 'lolong', 'kbamarah', 'kbsurya', 'kbpusar', 'kbtebas', 'kbsurya', 'kbabu', 'kbnama', 'kbsurya', 'kbbelah', 'kbnama', 'kbamarah', 'kbdarah', 'kbkilat'];
function susunkan() { const L = ksatria() ? SUSUN_BARA : SUSUN; let n = 0, go = 1; while (go) { go = 0; for (const k of L) if (!lack(k) && pangkat(k) < L.filter(q => q === k).length) { naikJ(k); go = 1; n++; break; } } if (n) { save(); sfx('evolve'); } return n; } // for whoever would rather fight than read
// ---- Bara: warm, hot, ablaze ---------------------------------------------------------------------------------------
const BARA_N = [['Hangat', '#d9843a'], ['Panas', '#ff8a2a'], ['Menyala', '#ffd060']], baraT = () => !ksatria() ? 0 : (H.bara || 0) >= tune.bara_nyala ? 2 : (H.bara || 0) >= tune.bara_panas ? 1 : 0;
const baraKuat = () => !ksatria() ? 1 : tune.kb_atk * (1 + [tune.hangat_atk, tune.panas_atk, tune.nyala_atk][baraT()]), baraCepat = () => ksatria() ? tune.kb_cepat * (1 + baraT() * tune.panas_cepat) : 1, baraLuka = () => ksatria() && baraT() ? 1 + tune.panas_luka : 1;
const jangkau = () => tune.swing_reach + (ksatria() ? tune.kb_jangkau : 0), balasan = () => ksatria() && H.balas > 0 ? tune.tepis_balas : 1, kukuh = () => H.gt > 0 || ksatria() && !!(KEY.l || KEY.tangkis);
function isiBara(n) { if (!ksatria()) return; const t = baraT(); H.bara = Math.max(0, Math.min(100, (H.bara || 0) + n)); H.diam = 0; if (baraT() > t) { const [nama, c] = BARA_N[baraT()]; sfx('nyala'); say(H.x, 2.9, H.z, nama + '!', c, 1); lamp(H.x, 1.2, H.z + .6, AMBER, 24, 8, .5); burst(H.x, .4, H.z, 34, AMBER, 3.4, { g: -2, l: 1 }); ringAt(H.x, H.z, 1.8 + baraT() * .6, .35, AMBER).soft = 1; } }
function baraKena(f, n) { // called for every blow of his own that lands
  if (!ksatria() || H.tanpa) return; isiBara(H.kenaT === clock ? tune.bara_lagi : tune.bara_kena); H.kenaT = clock; if (baraT()) f.bakar = 2.1;
  if (has('kbdarah') && !(H.isapT > clock)) { H.isapT = clock + .12; H.hp = Math.min(maxHp(), H.hp + maxHp() * tune.kbdarah_heal * kuatJ('kbdarah') * (pangkat('kbdarah') > 2 && baraT() > 1 ? 2 : 1)); }
}
// Ground that burns: walks with nobody, bites whoever stands in it
let APIZONA = []; const apiZona = (x, z, r, l, p) => { APIZONA.push({ x, z, r, l, p, t: 0, n: 0 }); if (APIZONA.length > 26) APIZONA.shift(); };
function baraStep(dt) {
  for (const q of APIZONA) { q.t += dt; if (vr() < dt * (8 + q.r * 12)) { const a = vr() * 6.283, r = Math.sqrt(vr()) * q.r; burst(q.x + Math.cos(a) * r, .08, q.z + Math.sin(a) * r * .75, 1, vr() < .4 ? '#ffd060' : '#ff7a2a', .5, { g: -2.6, l: .7, s: 7 }); } if (q.t > (q.n + 1) * .5) { q.n++; H.tanpa = 1; for (const f of foesIn(q.x, q.z, q.r)) damage(f, power() * q.p, q.x, q.z, 0, 2); H.tanpa = 0; } } APIZONA = APIZONA.filter(q => q.t < q.l);
  if (!ksatria()) return; const t = baraT(), press = !!(KEY.l || KEY.tangkis); for (const k of ['balas', 'marah', 'jedaTepis']) if (H[k] > 0) H[k] -= dt;
  if (press && !H.tekan && scene === 'play' && !(H.jedaTepis > 0) && !H.air && (!H.act || H.act === 'berat' && !H.lepas || H.act === 'strike' && H.did) && bayarSp(tune.sp_tepis)) { const f = aim(); if (f) face(H, f.x - H.x, f.z - H.z); H.act = 'tepis'; H.t = H.next = 0; H.jedaTepis = tune.tepis_jeda; sfx('swing2'); } H.tekan = press;
  if (scene !== 'play') return; H.diam = (H.diam || 0) + dt; if (H.marah > 0 && pangkat('kbamarah') > 2) H.diam = 0; if (H.diam > tune.bara_sabar && H.bara > 0) H.bara = Math.max(0, H.bara - tune.bara_turun * dt);
  if (t > 1 && !(H.marah > 0) && H.hp > maxHp() * .06) H.hp = Math.max(maxHp() * .06, H.hp - maxHp() * tune.nyala_darah * dt); // ablaze: he burns as well, though never to the end
  if (t && vr() < dt * (t > 1 ? 34 : 14)) burst(H.x + (vr() - .5) * .8, .2 + vr() * 1.9 + H.y, H.z + .1, 1, vr() < .5 ? '#ffb040' : '#ff6a2a', .5, { g: -1.8, l: .7, s: t > 1 ? 7 : 5 });
  if (H.act === 'dodge' && has('kbjejak') && !(H.jejakT > clock)) { H.jejakT = clock + .06; apiZona(H.x, H.z, .85, tune.kbjejak_time * (pangkat('kbjejak') > 2 ? 1.8 : 1), tune.kbjejak_power * kuatJ('kbjejak')); }
}
// ---- the parry: a short window, then nothing at all --------------------------------------------------------------------
const tepisMulai = () => ksatria() && H.act === 'tepis' && H.t < tune.tepis_time;
function tepis(f) { // the blow has met the blade
  sfx('perfect'); say(H.x, 2.8, H.z, 'Tepis!', '#ffb050', 1); burst(H.x + H.right * .5, 1.3, H.z + .1, 30, '#ffc070', 5); lamp(H.x + H.right * .6, 1.3, H.z + .4, AMBER, 30, 7, .3); stop = .1; if (f) { f.act = 'daze'; f.dz = KIND[f.k].boss ? 1.7 : 1.3; f.t = 0; f.y = 0; } H.safe = .35; H.act = null; H.balas = tune.tepis_lama; H.jedaTepis = .1; state.tepat = (state.tepat || 0) + 1; isiBara(tune.tepis_bara); H.g = Math.min(tune.guard_max, H.g + 20); tepatMp(); latihKena('tepis');
  if (!has('kbtepis')) return; const R = pangkat('kbtepis') > 2 ? 4 : 2.8; finish('kbtepis'); ringAt(H.x, H.z, R, .35, AMBER).soft = 1; burst(H.x, .8, H.z, 50, AMBER, 5.4, { l: .7 }); for (const q of foesIn(H.x, H.z, R)) { damage(q, power() * tune.kbtepis_power * kuatJ('kbtepis'), H.x, H.z, 6); q.bakar = 2.6; if (R > 3) stagger(q, 1.1); }
}
// ---- the heavy blow: held, then let go -------------------------------------------------------------------------------------
function mulaiBerat() { if (!bayarSp(tune.sp_berat)) return begin('strike'); H.act = 'berat'; H.t = H.did = H.next = H.lepas = H.penuh = H.isi = 0; }
function beratStep(dt, x, z) { // gives back the push on his feet
  const held = KEY.j || KEY.serang; if (!H.lepas) {
    H.isi = Math.min(1, H.t / tune.berat_isi); H.last = clock; const f = aim(4.6 + tune.kb_jangkau); if (f) face(H, f.x - H.x, f.z - H.z); else face(H, x, z); if (H.isi >= 1 && !H.penuh) { H.penuh = 1; sfx('nyala'); lamp(H.x, 2, H.z + .5, AMBER, 26, 7, .35); burst(H.x + H.right * -.2, 2.4, H.z, 26, '#ffc060', 3, { g: -1 }); } if (vr() < dt * (14 + 46 * H.isi)) draw_in(H.x, .8, H.z, 1.5, 1, '#ff9a40');
    if (!held && H.t < tune.berat_min) { H.act = null; begin('strike'); return [0, 0]; } if (!held || H.t > tune.berat_isi + tune.berat_tahan) { H.lepas = 1; H.t = H.did = 0; H.next = 0; H.tg = f; H.dir = ahead(f, 2.2); H.co = 2; H.arc = 0; sfx('swing3'); } return [0, 0]; // both feet planted
  }
  const d = H.dir; if (!H.did && H.t > .1) { H.did = 1; H.arc = .001; pukulBerat(H.x + d.x * 1.25, H.z + d.z, H.isi); } if (H.t > .5) { H.act = null; if ((H.next || held) && scene === 'play') begin('strike'); } return H.t < .1 && (!H.tg || d.l > 1.4) ? [d.x * 9, d.z * 7] : [0, 0];
}
function pukulBerat(x, z, isi) {
  const b = H.bara || 0, n = power() * tune.berat_power * (.55 + .65 * isi) * balasan(); sfx('slam'); shake = Math.max(shake, .22 + .12 * isi); stop = Math.max(stop, .05); ringAt(x, z, 2, .3, '#ffd0a0').soft = 1; burst(x, .1, z, 34, '#d8a070', 4.6, { l: .7 }); mark(x, z, 1.6, 1, 1); sweep();
  for (const f of foesIn(x, z, tune.berat_luas)) { damage(f, n, H.x, H.z, 9); if (isi > .6) stagger(f, .9); } latihKena('berat', x, z, isi);
  if (b < tune.ledak_min) return; const k = b / 100, R = tune.ledak_luas * (.55 + .45 * k), kena = foesIn(x, z, R); H.bara = 0; H.tanpa = 1; for (const f of kena) { damage(f, power() * tune.ledak_power * k * k, x, z, 7); f.bakar = 2.6; } H.tanpa = 0; // the fire goes out with the blow
  sfx('ledak'); shake = Math.max(shake, .3 + .3 * k); flash(.25 + .45 * k); dim(.5 + .4 * k, .5); lamp(x, 1.4, z + .6, AMBER, 26 + 34 * k, 9 + 6 * k, .7); ringAt(x, z, R, .45, AMBER).soft = 1; if (k > .7) { beam(x, z, 2.6, '#ff9a45', .8, 9); rays(x, 1, z + .2, 6, '#ffc070', .45); } wave(x, .8, z, .7 + k, .6); burst(x, .3, z, 50 + 70 * k | 0, AMBER, 5 + 2 * k, { l: 1, up: 2.2 }); embers(x, z, R * .8, 24 + 40 * k | 0, '#ffb050', 1.6); latihKena('ledak', b, kena.length);
}
function bangkitAbu() { // once between two campfires, death is refused
  H.abu = 1; H.hp = Math.max(1, Math.round(maxHp() * (pangkat('kbabu') > 2 ? .55 : .3 * kuatJ('kbabu')))); H.safe = 2; if (pangkat('kbabu') > 2) isiBara(100); finish('kbabu'); say(H.x, 2.9, H.z, 'Bangkit dari Abu!', '#ffd46a', 1); shake = .5; ringAt(H.x, H.z, 4, .6, AMBER).soft = 1; burst(H.x, .6, H.z, 120, AMBER, 6, { l: 1.3, g: -1 }); H.tanpa = 1; for (const f of foesIn(H.x, H.z, 4)) { damage(f, power() * tune.kbabu_power * kuatJ('kbabu'), H.x, H.z, 9); stagger(f, 1.4); } H.tanpa = 0;
}
// ---- how he stands, and how his pictures take colour -------------------------------------------------------------------------
function baraPose(f) { if (H.act === 'berat') return f + (!H.lepas ? '_berat' + (H.t > tune.berat_isi * .5 ? 1 : 0) : H.t < .1 ? '_berat2' : H.t < .34 ? '_berat3' : '_tebas11'); if (H.act === 'tepis') return f + (H.t < tune.tepis_time ? '_tepis0' : '_tepis1'); return null; }
// His blade is kept in green inks (tools/ksatria.py) and takes the colour of the sword; skin, hair, leather and the glowing cracks stay
function tempa_(r, g, b, L) { const [h, s, v] = toHsv(r, g, b); if (s > .3 && h > 92 && h < 156) { const q = L.blade || [214, .14, 1.12]; return toRgb(q[0] % 360, Math.min(1, q[1] * (v > .7 ? .75 : 1)), Math.min(1, v * Math.max(.8, q[2]))); } let q = null; if (v > .17 && (s < .1 || (s < .36 && h > 190 && h < 310))) q = L.steel && [L.steel[0], L.steel[1], Math.max(.74, L.steel[2])]; else if ((h < 13 || h > 338) && s > .6 && v > .19) q = L.cloth; return q ? toRgb(q[0] % 360, Math.min(1, q[1] * (v > .7 ? .75 : 1)), Math.min(1, v * q[2])) : [r, g, b]; }
function baraHud(x, y, w, u) { // the name of the heat, and where it changes
  const t = baraT(), [n, c] = BARA_N[t], k = 20 * u / 31, a = x + 9.5 * k, W = w - 19 * k; hx.fillStyle = '#160f0acc'; for (const p of [tune.bara_panas, tune.bara_nyala]) hx.fillRect(a + W * p / 100 - 1, y + 5 * u, 2, 10 * u); if (H.bara > 0 || t) ink(H.marah > 0 ? 'Amarah ' + Math.ceil(H.marah) : n, x + w + 6 * u, y + 15 * u, 13 * u, c, 1, 'left');
  const m = PIC.bara || (PIC.bara = Object.assign(new Image(), { src: ikon('bara') })), s = (21 + 3 * t + (t > 1 ? Math.sin(clock * 9) * 1.4 : 0)) * u; if (!m.complete) return; // the ember at its root is dull while cold and swells with the heat
  hx.save(); hx.imageSmoothingEnabled = true; hx.imageSmoothingQuality = 'high'; hx.globalAlpha = H.bara > 0 || t ? 1 : .55; hx.drawImage(m, x + 20 * u - s / 2, y + 8 * u - s / 2, s, s); hx.restore();
}
function kartuJob() { // on the status page: who he is now, and the other way to fight
  if (!state.f.jobbara) return ''; const j = ksatria() ? 'paladin' : 'bara', ya = bisaGanti(); const t = `<div class="jo">${`<img class="${UI.icon('kbtebas') ? 'pt' : 'px'}" src="${ikon(j === 'bara' ? 'bbarang' : 'tahan')}" alt="">`}<div><h3>${JOB[j].n}</h3><p>${kabarJob || JOB[j].d}</p></div><button class="go" data-job ${ya ? '' : 'disabled'}>${ya ? 'Ganti job' : 'Di api unggun'}</button></div>`; kabarJob = ''; return t;
}

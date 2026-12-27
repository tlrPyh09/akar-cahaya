// PROTOTYPE - NOT FOR PRODUCTION
// Recorded effects (ElevenLabs made them, tools/efek11.py cut them, assets/efek.js holds them). Each takes the place of the one made in
// code (SFX) once it is ready; until then, and for the small tunes, the bells of the riddle, the drums and Kiru's chirps, the code is heard.
'use strict';
const EFEK_ = {}; // sound: its takes
// effect: layers [sound or a choice of them, pitch, strength, seconds later]; 1 at the end keeps the one made in code beside it
const GEMA_ = {
  swing: [['ayun']], swing2: [['ayun', 1.12]], swing3: [['berat', 1.08]], heavy: [['berat', .92]], hit: [['daging']], kena_daging: [['daging']], kena_batu: [['batu']], kena_logam: [['logam']], kena_cangkang: [['cangkang']], kena_daun: [['daun']], kena_kaca: [['kaca', 1.1]], kena_roh: [['roh']],
  crit: [['krit']], block: [['tangkis']], perfect: [['tepis']], hurt: [['luka']], helm_tutup: [['tutup']], helm_buka: [['buka']], jump: [['lompat']], dodge: [['guling']], land: [['darat']], step: [['k_rumput']],
  kaki_rumput: [['k_rumput']], kaki_batu: [['k_batu']], kaki_kayu: [['k_kayu']], kaki_salju: [['k_salju']], kaki_air: [['k_air']], kaki_becek: [['k_air', .78]], kaki_abu: [['k_abu']], kaki_es: [['k_batu', 1.2], ['kaca', 1.5, .16]], kaki_berat: [['k_batu', .72], ['hentak', 1.3, .3]], rustle: [['semak']],
  slam: [[['hantam', 'hentak', 'tinju']]], tapak: [['hentak', .85]], shot: [['tembak']], breath: [['angin', 1.25]], bite: [['gigit']], roar: [[['aum', 'geram']]], lahar: [['lahar']], nyala: [['nyala']], padam: [['padam', .85]], ledak: [['ledak']], kepak: [['kepak']],
  skill: [['daya'], ['ayun', .95, .6]], j_cahaya: [['cahaya']], j_putar: [['putar']], j_hujan: [['hujan']], j_hakim: [['hakim']], j_hantam: [['berat', 1, .7], ['tinju', 1, 1, .12]], j_dinding: [['perisai', .9]], j_kubah: [['perisai', 1.12], ['daya', 1.2, .5]], j_akar: [['akar']], j_terkam: [['k_gigit', 1, 1, 0, 'k']], j_lolong: [['lolong', 1, 1, 0, 'k']], j_purba: [['k_purba', .92]],
  j_kbtebas: [['api', 1.06]], j_kbkilat: [['api', 1.3]], j_kbpusar: [['putar', .9], ['api', .95, .7, .1]], j_kbbelah: [['berat', .9, .8], ['ledak', 1.1, 1, .16]], j_kbsurya: [['hakim', .92, .8], ['ledak', .85, 1, .2]], j_kbtepis: [['tepis', .9], ['nyala', 1.3, .5]], j_kbamarah: [['daya', .75], ['nyala', .85, 1]], j_kbabu: [['nyala', .8], ['padam', .8, .5, .2]], j_kbnama: [['daya', .85], ['nyala', 1.1, .5]], j_cbenteng: [['perisai', .82]], j_kbbenteng: [['perisai', .8], ['nyala', .9, .7]],
  aum_mother: [['a_mother']], aum_king: [['a_king']], aum_gerhana: [['a_gerhana']], aum_ngengat: [['a_ngengat']], aum_tua: [['a_tua']], aum_perak: [['buka', .7, .9], ['a_gerhana', 1.25, .6, .2]], aum_laras: [['logam', .8, .5], 1], aum_kembar: [['logam', .7, .6], ['api', .8, .8, .05]],
  kiru_gigit: [['k_gigit', 1, 1, 0, 'k']], kiru_lolong: [['lolong', 1, 1, 0, 'k']], kiru_sakit: [['k_sakit', 1, 1, 0, 'k']],
  chest: [['peti'], 1], potion: [['minum']], eat: [['makan']], pick: [['koin', 1.1, .7], 1], ui: [['ui']], level: [['wujud', 1.1, .5], 1], evolve: [['wujud', .9, .8], 1], fuse: [['wujud', 1, .6], 1],
  burung: [['burung']], katak: [['katak']], hantu_malam: [['hantu_malam']], elang: [['elang']],
  lonceng_senja: [['lonceng']], detik_: [['detik']], degup: [['degup']], beku_: [['beku']], es_pecah: [['kaca', .75], ['batu', 1, .4]], retak: [['telur']], tetas: [['telur', .9], ['wujud', 1.15, .7, .15], 1], tongkat: [['tongkat']],
};
const KERAS_ = { swing: 0.35, swing2: 0.4, swing3: 0.53, heavy: 0.4, hit: 0.86, kena_daging: 0.83, kena_batu: 0.82, kena_logam: 0.68, kena_cangkang: 0.7, kena_daun: 0.83, kena_kaca: 0.41, kena_roh: 0.43, crit: 1.04, block: 0.62, perfect: 0.58, hurt: 0.79, helm_tutup: 0.31, helm_buka: 0.23, jump: 0.22, dodge: 0.41, land: 0.5, step: 0.61, kaki_rumput: 0.26, kaki_batu: 0.36, kaki_kayu: 0.38, kaki_salju: 0.24, kaki_air: 0.28, kaki_becek: 0.24, kaki_abu: 0.16, kaki_es: 0.23, kaki_berat: 0.52, rustle: 0.16, slam: 1.1, tapak: 1.1, shot: 0.25, breath: 0.49, bite: 0.62, roar: 0.77, lahar: 0.31, nyala: 0.38, padam: 0.3, ledak: 1.1, kepak: 0.67, skill: 0.41, j_cahaya: 0.57, j_putar: 0.37, j_hujan: 0.25, j_hakim: 0.92, j_hantam: 0.35, j_dinding: 0.46, j_kubah: 0.4, j_akar: 1.0, j_terkam: 0.4, j_lolong: 0.73, j_purba: 1.1, j_kbtebas: 0.48, j_kbkilat: 0.48, j_kbpusar: 0.48, j_kbbelah: 1.08, j_kbsurya: 1.1, j_kbtepis: 0.37, j_kbamarah: 1.02, j_kbabu: 0.76, j_kbnama: 0.28, j_cbenteng: 0.83, j_kbbenteng: 1.1, aum_mother: 0.73, aum_king: 0.91, aum_gerhana: 1.1, aum_ngengat: 0.41, aum_tua: 1.1, aum_perak: 0.78, aum_laras: 0.5, aum_kembar: 0.81, kiru_gigit: 0.28, kiru_lolong: 0.73, kiru_sakit: 0.23, chest: 0.22, potion: 0.52, eat: 0.7, pick: 0.48, ui: 0.21, level: 0.46, evolve: 0.47, fuse: 0.31, burung: 0.16, katak: 0.2, hantu_malam: 0.2, elang: 0.13, lonceng_senja: 1.1, detik_: 0.27, degup: 0.82, beku_: 0.29, es_pecah: 0.37, retak: 0.37, tetas: 0.66, tongkat: 0.55 }; // measured beside the ones made in code, so that the recordings sit at the same height in the mix
const gema = (() => {
  const buka = {}, giliran = {}; let mulai = 0, sedia = 0;
  const urai = b => new Promise((ok, no) => { const s = atob(b), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const p = audio.ac.decodeAudioData(u.buffer, ok, no); if (p && p.catch) p.catch(no); });
  async function siapkan() { // a few at a time, so that the game does not feel it
    if (mulai || !audio || !tune.rekaman) return; mulai = 1;
    try { await new Promise((ok, no) => { if (EFEK_.ayun) return ok(); const s = document.createElement('script'); s.src = 'assets/efek.js'; s.onload = ok; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
      for (const k in EFEK_) { const L = []; for (const b of EFEK_[k]) try { L.push(await urai(b)); } catch (e) { } if (L.length) buka[k] = L; EFEK_[k] = 1; } sedia = 1;
    } catch (e) { setTimeout(() => { mulai = 0; }, 30000); }
  }
  const pilih = k => { const L = buka[k]; let i = (vr() * L.length) | 0; if (L.length > 1 && i === giliran[k]) i = (i + 1) % L.length; giliran[k] = i; return L[i]; }; // never the same take twice in a row
  function bunyi(n, t, o) { // 0: not here, let the code speak; 1: heard; 2: heard, and the code may join
    const G = GEMA_[n]; if (!G) return 0; if (!mulai) siapkan(); if (!tune.rekaman) return 0; const L = G.filter(q => q !== 1), u = kiru.usia(); if (L.some(q => q[4] === 'k') && !u) return 0; // the little one chirps
    if (L.some(([k]) => ![].concat(k).every(x => buka[x]))) return 0; const v = (KERAS_[n] || .5) * tune.efek_rekam;
    for (const [k, r = 1, w = 1, d = 0, s] of L) { const q = audio.ac.createBufferSource(), g = audio.ac.createGain(), K = [].concat(k); q.buffer = pilih(K[(vr() * K.length) | 0]); q.playbackRate.value = r * (s && u === 1 ? 1.35 : 1) * (n.startsWith('lonceng') || n === 'ui' ? 1 : .94 + vr() * .12); g.gain.value = v * w; q.connect(g); g.connect(o); q.start(t + d); }
    return G.includes(1) ? 2 : 1;
  }
  return { siapkan, bunyi, buka, get sedia() { return sedia; } };
})();

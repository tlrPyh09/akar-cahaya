// PROTOTYPE - NOT FOR PRODUCTION
// Speaking: the first syllables of a line are really said, by a throat made of numbers, in the mood of the line; the rest is a soft murmur.
'use strict';
const lisan = (() => {
  const VOKAL = { a: [760, 1250, 2550], i: [300, 2150, 2950], u: [340, 820, 2350], e: [480, 1800, 2500], o: [500, 920, 2450] };
  const KONS = { // where the mouth starts: three tones of the throat, loudness of the voice, breath, a burst when it opens
    p: [350, 800, 2300, 0, 0, .8], b: [280, 800, 2300, .22, 0, .4], t: [350, 1750, 2700, 0, 0, 1], d: [280, 1700, 2600, .22, 0, .5], k: [350, 2050, 2500, 0, 0, 1], g: [280, 2000, 2450, .22, 0, .5], c: [320, 2100, 2800, 0, .3, 1], j: [280, 2100, 2800, .22, .1, .6],
    m: [270, 1000, 2200, .4, 0, 0], n: [270, 1450, 2500, .4, 0, 0], l: [360, 1300, 2600, .6, 0, 0], r: [420, 1300, 1900, .55, 0, 0], w: [300, 700, 2200, .55, 0, 0], y: [280, 2200, 2900, .55, 0, 0], h: [0, 0, 0, 0, .8, 0], s: [350, 1700, 2600, 0, .5, 0],
  };
  // Who speaks: pitch, size of the throat, breath, syllables a second, how many are said. helm: steel or copper around the mouth; getar: a trembling voice;
  // kasar: gravel; dobel: a second throat beside the first; ruang: how much of the hall answers; lagak: how lively the tune is
  const TOKOH = {
    Paladin: { f: 98, b: .9, h: .05, v: 6.6, c: 2, helm: .5 }, 'Penjaga Bara': { f: 90, b: .88, h: .1, v: 6.2, c: 2, helm: .5, dobel: 1.03, kasar: .5, ruang: .3 },
    'Pohon Tua': { f: 82, b: .82, h: .12, v: 5, c: 2, kasar: .35, ruang: .6, lagak: .6 }, 'Raja Gerhana': { f: 74, b: .76, h: .12, v: 4.8, c: 2, dobel: .75, kasar: .5, ruang: .8, lagak: .5 }, 'Tungku Tua': { f: 76, b: .74, h: .2, v: 4.8, c: 2, kasar: .4, dobel: 1.5, ruang: .7, lagak: .6 },
    Bram: { f: 104, b: .93, h: .05, v: 6.8, c: 2, kasar: .35 }, Kakek: { f: 124, b: .98, h: .16, v: 5.8, c: 2, getar: 1 }, Nira: { f: 232, b: 1.17, h: .06, v: 7.2, c: 3, lagak: 1.4 }, Sura: { f: 196, b: 1.13, h: .04, v: 7.4, c: 2, lagak: .8 }, Laras: { f: 208, b: 1.14, h: .08, v: 6.8, c: 2 },
    Cerek: { f: 176, b: 1.1, h: .02, v: 8, c: 3, helm: .55, lagak: 3 }, Baraya: { f: 252, b: 1.24, h: .1, v: 6.4, c: 2, dobel: 1.012, ruang: .5 }, Wening: { f: 186, b: 1.1, h: .14, v: 6, c: 2, getar: 1 }, Rumi: { f: 200, b: 1.12, h: .12, v: 6.2, c: 2, getar: .6 },
    Damar: { f: 118, b: .97, h: .05, v: 7, c: 2 }, Ranu: { f: 142, b: 1.02, h: .06, v: 7.4, c: 3, lagak: 1.8 }, Banyu: { f: 156, b: 1.05, h: .08, v: 6.8, c: 2 }, Petani: { f: 134, b: 1, h: .05, v: 7, c: 2, lagak: 1.5 }, Penenun: { f: 206, b: 1.12, h: .1, v: 6.8, c: 2, lagak: 1.4 },
    Anak: { f: 298, b: 1.32, h: .06, v: 7.8, c: 3, lagak: 2 }, Tala: { f: 286, b: 1.3, h: .08, v: 7.2, c: 2, lagak: 1.6 }, 'Suara di balik gerbang': { f: 186, b: 1.1, h: .14, v: 6, c: 2, getar: 1, helm: .4 }, Suara: { f: 168, b: 1.05, h: .3, v: 6, c: 2, ruang: .9 },
  };
  const orang = w => !w || w === RUNE || w === KIRU_ ? null : TOKOH[w] || (TOKOH[w] = { f: 125 + h2(w.length, w.charCodeAt(0)) * 110, b: 1.05, h: .06, v: 6.8, c: 2 });
  const LAGAK = [0, 1.6, -.6]; // each syllable holds its own pitch, in half tones: nobody slides from one to the next
  const RASA = { biasa: [0, 1, 1], lembut: [-1, .94, .72], hangat: [1, 1, .9], tegang: [1, 1.1, 1], sedih: [-1.5, .92, .72], seru: [3, 1.12, 1.15], tanya: [.5, 1.02, .92], lirih: [-1, .94, .5] }; // mood: half tones up or down, speed, loudness
  // The mood is read from the line: its marks first, then the face that goes with it (1 worried, 2 sad, 3 glad)
  const rasaDari = (t, m) => /^["(]?\.\.\./.test(t) ? 'lirih' : /!["']?$/.test(t) ? 'seru' : /\?["']?$/.test(t) ? 'tanya' : ['biasa', 'tegang', 'sedih', 'hangat'][m || 0], kicauDari = t => /!/.test(t) ? 'senang' : /\?/.test(t) ? 'tanya' : /\.\.\./.test(t) ? 'takut' : 'rindu';
  const suku = (t, n = 3) => { const L = []; for (const m of (t.toLowerCase().split(/[.!?]+/).find(q => /[aiueo]/.test(q)) || '').matchAll(/([bcdghjklmnprstwy])?([aiueo])/g)) { L.push([m[1] || '', m[2]]); if (L.length >= n) break; } return L; };
  function gema(L, T, R) { // syllables to sound: a pulse and a little breath through four rooms of the throat
    const [nada_, laju, kuat] = R, P = [], hidup = T.lagak || 1; let t = 0;
    L.forEach(([c, v], i) => { const d = 1 / T.v / laju * (i && i === L.length - 1 ? 1.15 : 1), K = KONS[c], k = K ? c === 's' ? .06 : .04 : 0, f = T.f * 2 ** ((nada_ + LAGAK[i % 3] * hidup) / 12); if (K) P.push([t, K[0] ? K : VOKAL[v], K[3], K[4], K[5], f, 0]); P.push([t + k, VOKAL[v], 1, 0, 0, f, d - k]); t += d; });
    P.push([t, P[P.length - 1][1], 0, 0, 0, P[P.length - 1][5] * .97, 0]);
    const N = (t + .07) * LAJU | 0, y = new Float32Array(N), F = [...P[0][1]].slice(0, 3).map(f => f * T.b), z = new Float64Array(8), B = [80, 105, 160, 260], q = [[], [], [], []]; let ph = 0, a = 0, n = 0, k = 0, letup = P[0][4], f0 = P[0][5], goyang = 0, putaran = 0;
    for (let i = 0; i < N; i++) {
      const s = i / LAJU; while (k + 1 < P.length && P[k + 1][0] <= s) { k++; if (P[k - 1][4]) letup = P[k - 1][4]; } const [at, G, ta, tn, , ft, d] = P[k];
      if (i % 48 === 0) { for (let j = 0; j < 3; j++) F[j] += (G[j] * T.b - F[j]) * .2; [...F, 3500].forEach((f, j) => { const r = Math.exp(-Math.PI * B[j] / LAJU), c = -r * r, b = 2 * r * Math.cos(6.283185 * f / LAJU); q[j] = [1 - b - c, b, c]; }); goyang += (vr() - .5) * .004 - goyang * .1; }
      f0 += (ft - f0) * .004; ph += f0 * (1 + goyang + (T.getar ? T.getar * .028 * Math.sin(s * 37) : 0)) / LAJU; if (ph >= 1) { ph -= 1; putaran++; } const u = d ? Math.min(1, (s - at) / d) : 0; // every syllable is struck and let go
      a += (ta * (1 - .75 * u * u) - a) * .011; n += (tn + T.h * a - n) * .011; const e = ph < .4 ? .5 * Math.sin(ph * 7.854) : ph < .6 ? -Math.sin((ph - .4) * 7.854) : 0; let x = e * a * (T.kasar && putaran & 1 ? 1 - T.kasar : 1) + (vr() * 2 - 1) * (n * .4 + letup * .5); letup *= .98;
      for (let j = 0; j < 4; j++) { const [g, b, c] = q[j], o = g * x + b * z[j * 2] + c * z[j * 2 + 1]; z[j * 2 + 1] = z[j * 2]; z[j * 2] = o; x = o; } y[i] = x;
    }
    if (T.helm) for (let i = 41; i < N; i++) y[i] += T.helm * (y[i - 41] - (i > 66 ? .5 * y[i - 67] : 0)); // steel close around the mouth
    if (T.dobel) { rapat(y); const z2 = gema(L, { ...T, f: T.f * T.dobel, dobel: 0 }, [nada_, laju, .7]); for (let i = 0; i < N && i < z2.length; i++) y[i] += z2[i]; }
    rapat(y); for (let i = 0; i < 300; i++) y[N - 1 - i] *= i / 300; for (let i = 0; i < N; i++) y[i] *= kuat; return y;
  }
  // A small creature: glides of a clear tone, each [from, by way of, to, seconds, rest after]
  const KICAU = { takut: [[1240, 1300, 1020, .3, .05]], tanya: [[1320, 1420, 1260, .1, .07], [1380, 1560, 2150, .27, 0]], senang: [[1650, 2100, 2350, .1, .05], [1850, 2400, 2600, .11, .05], [2050, 2750, 2100, .24, 0]], rindu: [[1450, 1820, 1500, .24, 0]] };
  function kicau(k, besar = 1) { // besar: a grown Kiru chirps lower
    const L = KICAU[k], y = new Float32Array(L.reduce((s, q) => s + q[3] + q[4], .02) * LAJU | 0); let at = 0;
    for (const [a_, b_, c_, d, j] of L) { const a = a_ * besar, b = b_ * besar, c = c_ * besar; const n = d * LAJU | 0; let p = 0; for (let i = 0; i < n; i++) { const u = i / n, f = u < .45 ? a + (b - a) * Math.sin(u / .9 * Math.PI) : b + (c - b) * (1 - Math.cos((u - .45) / .55 * Math.PI)) / 2, g = Math.min(1, i / 260, (n - i) / 700) * (1 - (k === 'takut' ? .45 : .14) * (.5 + .5 * Math.sin(i / LAJU * (k === 'takut' ? 88 : 190)))); p += 6.283185 * f / LAJU; y[at + i] = g * (Math.sin(p) + .3 * Math.sin(2 * p) + .1 * Math.sin(3 * p) + (vr() - .5) * .16); } at += (d + j) * LAJU | 0; }
    return rapat(y);
  }
  let kini = null, sampai = 0, huruf = 0; const siap = () => audio && audio.bus && !audio.dead && !muted && audio.ac.state === 'running';
  function putar(y, vol, ke = audio.bus.efek, ruang = 0) { const ac = audio.ac, b = ac.createBuffer(1, y.length, LAJU), s = ac.createBufferSource(), g = ac.createGain(); b.getChannelData(0).set(y); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(ke); if (ruang) { const r = ac.createGain(); r.gain.value = ruang; g.connect(r); r.connect(audio.bus.aula); } s.start(ac.currentTime + .01); return { s, g, d: b.duration }; }
  function diam() { if (kini && audio) { const t = audio.ac.currentTime; kini.g.gain.setTargetAtTime(0, t, .02); try { kini.s.stop(t + .15); } catch (e) { /* over already */ } } kini = null; }
  function cicit(k, at, tutup) { // tutup: heard through a shell
    if (!siap()) return; let o = at ? tempatkan(at, audio.bus.efek) : audio.bus.efek; if (tutup) { const f = audio.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(o); o = f; } putar(kicau(k, [1, .74, .5][stage()]), tutup ? .4 : .15, o);
  }
  let rasa_ = 'biasa';
  function mulai(w, t, rasa, m) { // a new line is on the page; m: the face beside it
    diam(); huruf = 0; if (!siap()) return; if (w === KIRU_) return cicit(KICAU[rasa] ? rasa : kicauDari(t)); if (w === RUNE) return mulaiUcap(w); const T = orang(w), L = T && suku(t, T.c); if (!T || !L.length) return; rasa_ = rasa || rasaDari(t, m);
    kini = putar(gema(L, T, RASA[rasa_]), .5, audio.bus.efek, T.ruang); sampai = audio.ac.currentTime + kini.d;
  }
  function lanjut(w, n, t) { // n letters are on the page: now and then one more syllable, under the breath
    if (w === RUNE) return ucap(w, n, t[n - 1]); const T = orang(w); if (!T || !siap() || audio.ac.currentTime < sampai || n < huruf + 8) return; huruf = n; const c = (t.slice(0, n).toLowerCase().match(/[aiueo](?=[^aiueo]*$)/) || ['a'])[0], [a, v] = RASA[rasa_];
    kini = putar(gema([['m', c]], { ...T, v: 12 }, [a - 1 + (rasa_ === 'tanya' && n > t.length - 10 ? 4 : vr() * 2), v, 1]), .125 * (rasa_ === 'lirih' ? .6 : 1), audio.bus.efek, T.ruang); sampai = audio.ac.currentTime + kini.d;
  }
  return { mulai, lanjut, diam, cicit, gema, kicau, suku, orang, rasaDari, TOKOH, RASA };
})();

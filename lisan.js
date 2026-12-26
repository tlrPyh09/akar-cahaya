// PROTOTYPE - NOT FOR PRODUCTION
// Speaking: the first syllables of a line are really said, by a throat made of numbers, in the mood of the line; the rest is a soft murmur.
'use strict';
const lisan = (() => {
  const VOKAL = { a: [760, 1250, 2550], i: [300, 2150, 2950], u: [340, 820, 2350], e: [480, 1800, 2500], o: [500, 920, 2450] };
  const KONS = { // where the mouth starts: three tones of the throat, loudness of the voice, breath, a burst when it opens
    p: [350, 800, 2300, 0, 0, .8], b: [280, 800, 2300, .22, 0, .4], t: [350, 1750, 2700, 0, 0, 1], d: [280, 1700, 2600, .22, 0, .5], k: [350, 2050, 2500, 0, 0, 1], g: [280, 2000, 2450, .22, 0, .5], c: [320, 2100, 2800, 0, .3, 1], j: [280, 2100, 2800, .22, .1, .6],
    m: [270, 1000, 2200, .4, 0, 0], n: [270, 1450, 2500, .4, 0, 0], l: [360, 1300, 2600, .6, 0, 0], r: [420, 1300, 1900, .55, 0, 0], w: [300, 700, 2200, .55, 0, 0], y: [280, 2200, 2900, .55, 0, 0], h: [0, 0, 0, 0, .8, 0], s: [350, 1700, 2600, 0, .5, 0],
  };
  const TOKOH = { Paladin: { f: 112, b: .95, n: .1, v: 4.7, vol: .5 } }; // pitch, size of the throat, breath, syllables a second
  const RASA = { // mood: pitch, how far it moves, speed, breath, loudness, where the end goes, a sigh before
    biasa: [1, .09, 1, 0, 1, -.12, 0], lembut: [.95, .06, .78, .22, .8, -.1, .16], hangat: [1.06, .13, .9, .1, .95, -.04, 0],
  };
  const suku = t => { const L = []; for (const m of t.toLowerCase().split(/[.!?]/)[0].matchAll(/([bcdghjklmnprstwy])?([aiueo])/g)) { L.push([m[1] || '', m[2]]); if (L.length > 2) break; } return L; };
  function gema(L, T, R) { // syllables to sound: a pulse and some breath through four rooms of the throat
    const [p, luas, laju, napas, kuat, akhir, desah] = R, P = []; let t = 0; const taruh = (d, F, a, n, x = 0) => { P.push([t, F, a, n, x]); t += d; };
    if (desah) taruh(desah, VOKAL[L[0][1]], 0, .5);
    L.forEach(([c, v], i) => { const d = 1 / T.v / laju * (i === L.length - 1 ? 1.75 : 1), K = KONS[c]; if (K) taruh(c === 's' ? .09 : .055, K[0] ? K : VOKAL[v], K[3], K[4], K[5]); taruh(d - (K ? .055 : 0), VOKAL[v], 1, 0, 0); });
    const len = t; taruh(.14, VOKAL[L[L.length - 1][1]], 0, .12);
    const N = t * LAJU | 0, y = new Float32Array(N), F = [500, 1500, 2500], z = new Float64Array(8), B = [80, 105, 160, 260], q = [[], [], [], []]; let ph = 0, a = 0, n = 0, k = 0, let_ = 0, goyang = 0;
    for (let i = 0; i < N; i++) {
      const s = i / LAJU; while (k + 1 < P.length && P[k + 1][0] <= s) { k++; if (P[k - 1][4]) let_ = P[k - 1][4]; }
      const [t0, G, ta, tn] = P[k];
      if (i % 48 === 0) { for (let j = 0; j < 3; j++) F[j] += (G[j] * T.b - F[j]) * .085; [...F, 3500].forEach((f, j) => { const r = Math.exp(-Math.PI * B[j] / LAJU), c = -r * r, b = 2 * r * Math.cos(6.283185 * f / LAJU); q[j] = [1 - b - c, b, c]; }); goyang += (vr() - .5) * .01 - goyang * .06; }
      const u = Math.min(1, s / len), f0 = T.f * p * (1 + luas * Math.sin(u * 3.6 + .3) + akhir * u * u + goyang + .008 * Math.sin(s * 33) * u); ph += f0 / LAJU; ph -= ph | 0;
      a += (ta * (1 - .72 * u * u) - a) * .006; n += (tn + (T.n + napas) * a - n) * .006;
      const e = ph < .4 ? .5 * Math.sin(ph * 7.854) : ph < .6 ? -Math.sin((ph - .4) * 7.854) : 0; let x = e * a + (vr() * 2 - 1) * (n * .4 + let_ * .7); let_ *= .985;
      for (let j = 0; j < 4; j++) { const [g, b, c] = q[j], o = g * x + b * z[j * 2] + c * z[j * 2 + 1]; z[j * 2 + 1] = z[j * 2]; z[j * 2] = o; x = o; } y[i] = x;
    }
    rapat(y); for (let i = 0; i < 500; i++) y[N - 1 - i] *= i / 500; for (let i = 0; i < N; i++) y[i] *= kuat; return y;
  }
  // A small creature: glides of a clear tone, each [from, by way of, to, seconds, rest after]
  const KICAU = { takut: [[1240, 1300, 1020, .3, .05]], tanya: [[1320, 1420, 1260, .1, .07], [1380, 1560, 2150, .27, 0]], senang: [[1650, 2100, 2350, .1, .05], [1850, 2400, 2600, .11, .05], [2050, 2750, 2100, .24, 0]], rindu: [[1450, 1820, 1500, .24, 0]] };
  function kicau(k) {
    const L = KICAU[k], y = new Float32Array(L.reduce((s, q) => s + q[3] + q[4], .02) * LAJU | 0); let at = 0;
    for (const [a, b, c, d, j] of L) { const n = d * LAJU | 0; let p = 0; for (let i = 0; i < n; i++) { const u = i / n, f = u < .45 ? a + (b - a) * Math.sin(u / .9 * Math.PI) : b + (c - b) * (1 - Math.cos((u - .45) / .55 * Math.PI)) / 2, g = Math.min(1, i / 260, (n - i) / 700) * (1 - (k === 'takut' ? .45 : .14) * (.5 + .5 * Math.sin(i / LAJU * (k === 'takut' ? 88 : 190)))); p += 6.283185 * f / LAJU; y[at + i] = g * (Math.sin(p) + .3 * Math.sin(2 * p) + .1 * Math.sin(3 * p) + (vr() - .5) * .16); } at += (d + j) * LAJU | 0; }
    return rapat(y);
  }
  let kini = null, sampai = 0, huruf = 0; const siap = () => audio && audio.bus && !audio.dead && !muted && audio.ac.state === 'running';
  function putar(y, vol, ke = audio.bus.efek) { const ac = audio.ac, b = ac.createBuffer(1, y.length, LAJU), s = ac.createBufferSource(), g = ac.createGain(); b.getChannelData(0).set(y); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(ke); s.start(ac.currentTime + .01); return { s, g, d: b.duration }; }
  function diam() { if (kini && audio) { const t = audio.ac.currentTime; kini.g.gain.setTargetAtTime(0, t, .02); try { kini.s.stop(t + .15); } catch (e) { /* over already */ } } kini = null; }
  function cicit(k, at, tutup) { // tutup: heard through a shell
    if (!siap()) return; let o = at ? tempatkan(at, audio.bus.efek) : audio.bus.efek; if (tutup) { const f = audio.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(o); o = f; } putar(kicau(k), tutup ? .4 : .15, o);
  }
  function mulai(w, t, rasa = 'biasa') { // a new line is on the page
    diam(); huruf = 0; if (!siap()) return; if (w === KIRU_) return cicit(KICAU[rasa] ? rasa : 'rindu'); const T = TOKOH[w], L = T && suku(t); if (!T || !L.length) { mulaiUcap(w); return; }
    kini = putar(gema(L, T, RASA[rasa] || RASA.biasa), T.vol); sampai = audio.ac.currentTime + kini.d;
  }
  function lanjut(w, n, t, rasa = 'biasa') { // n letters are on the page
    const T = TOKOH[w]; if (!T) return w === KIRU_ ? 0 : ucap(w, n, t[n - 1]); if (!siap() || audio.ac.currentTime < sampai || n < huruf + 7) return; huruf = n; const c = (t.slice(0, n).toLowerCase().match(/[aiueo](?=[^aiueo]*$)/) || ['a'])[0]; putar(gema([['', c]], { ...T, v: 11 }, RASA[rasa] || RASA.biasa), T.vol * .3);
  }
  return { mulai, lanjut, diam, cicit, gema, kicau, suku, TOKOH, RASA };
})();

// PROTOTYPE - NOT FOR PRODUCTION
// Speaking: the first words of a line are really said, each by the voice of the one who speaks (ElevenLabs spoke them, tools/suara11.py cut them, assets/suara1.js to suara3.js hold them, one per chapter). The rest is read in silence. Kiru chirps. The teller of the opening says every word (assets/suara0.js).
'use strict';
const SUARA_ = {}; // "who|first words": the sound
const lisan = (() => {
  const RUANG = { '': .3, 'Penjaga Bara': .3, 'Pohon Tua': .5, 'Raja Gerhana': .7, 'Tungku Tua': .6, Baraya: .45, Suara: .8, 'Musim Terakhir': .75, Tala: .1, 'Suara di balik gerbang': .3, Paladin: .06 }; // how much of the hall answers
  const KUAT = { biasa: 1, lembut: .8, hangat: .95, tegang: 1.05, sedih: .8, seru: 1.2, tanya: 1, lirih: .65 };
  // The mood is read from the line: its marks first, then the face that goes with it (1 worried, 2 sad, 3 glad)
  const rasaDari = (t, m) => /^["(]?\.\.\./.test(t) ? 'lirih' : /!["']?$/.test(t) ? 'seru' : /\?["']?$/.test(t) ? 'tanya' : ['biasa', 'tegang', 'sedih', 'hangat'][m || 0], kicauDari = t => /!/.test(t) ? 'senang' : /\?/.test(t) ? 'tanya' : /\.\.\./.test(t) ? 'takut' : 'rindu';
  function pembuka(t) { // the words that are said: whole phrases, about six words (the same rule as in tools/paket11.py)
    let o = ''; const n = q => q.trim().split(/\s+/).length; for (const p of t.match(/[^.!?,;:]+[.!?,;:]*["']?/g) || []) { if (o && (n(o + p) > 6 || '.!?"'.includes(o.trimEnd().slice(-1)) && n(o) >= 2)) break; o += p; } return o.trim();
  }
  // A small creature: glides of a clear tone, each [from, by way of, to, seconds, rest after]
  const KICAU = { takut: [[1240, 1300, 1020, .3, .05]], tanya: [[1320, 1420, 1260, .1, .07], [1380, 1560, 2150, .27, 0]], senang: [[1650, 2100, 2350, .1, .05], [1850, 2400, 2600, .11, .05], [2050, 2750, 2100, .24, 0]], rindu: [[1450, 1820, 1500, .24, 0]] };
  function kicau(k, besar = 1) { // besar: a grown Kiru chirps lower
    const L = KICAU[k], y = new Float32Array(L.reduce((s, q) => s + q[3] + q[4], .02) * LAJU | 0); let at = 0;
    for (const [a_, b_, c_, d, j] of L) { const a = a_ * besar, b = b_ * besar, c = c_ * besar; const n = d * LAJU | 0; let p = 0; for (let i = 0; i < n; i++) { const u = i / n, f = u < .45 ? a + (b - a) * Math.sin(u / .9 * Math.PI) : b + (c - b) * (1 - Math.cos((u - .45) / .55 * Math.PI)) / 2, g = Math.min(1, i / 260, (n - i) / 700) * (1 - (k === 'takut' ? .45 : .14) * (.5 + .5 * Math.sin(i / LAJU * (k === 'takut' ? 88 : 190)))); p += 6.283185 * f / LAJU; y[at + i] = g * (Math.sin(p) + .3 * Math.sin(2 * p) + .1 * Math.sin(3 * p) + (vr() - .5) * .16); } at += (d + j) * LAJU | 0; }
    return rapat(y);
  }
  const minta = {}, hilang = new Set(), buka = new Map(); // packs asked for, lines without a voice, sounds ready to play
  const muat = b => minta[b] || (minta[b] = new Promise(ok => { if (SUARA_['bab' + b]) return ok(1); const s = document.createElement('script'); s.src = `assets/suara${b}.js`; s.onload = () => ok(1); s.onerror = () => { delete minta[b]; s.remove(); ok(0); }; document.head.append(s); }));
  const siapkan = a => muat(a === 'pembuka' ? 0 : ['kawah', 'kota', 'dasar', 'telaga'].includes(a) ? 2 : ['lembah', 'senja', 'pucuk', ...LANTAI].includes(a) ? 3 : 1); // the voices of the chapter we are in
  async function ambil(w, t) { // the sound of a line, or null
    const k = w + '|' + pembuka(t); if (buka.has(k)) return buka.get(k); if (!SUARA_[k]) for (const b of w ? [1, 2, 3] : [0]) { await muat(b); if (SUARA_[k]) break; } if (!SUARA_[k]) { hilang.add(k); return null; }
    const s = atob(SUARA_[k]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const b = await new Promise((ok, no) => { const p = audio.ac.decodeAudioData(u.buffer, ok, no); if (p && p.catch) p.catch(no); }); buka.set(k, b); if (buka.size > 24) buka.delete(buka.keys().next().value); return b;
  }
  let kini = null, giliran = 0; const siap = () => audio && audio.bus && !audio.dead && !muted && audio.ac.state === 'running';
  function putar(y, vol, ke = audio.bus.efek, ruang = 0) { // y: numbers, or a sound that was unpacked
    const ac = audio.ac, s = ac.createBufferSource(), g = ac.createGain(); let b = y; if (y.length && !y.getChannelData) { b = ac.createBuffer(1, y.length, LAJU); b.getChannelData(0).set(y); } s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(ke); if (ruang) { const r = ac.createGain(); r.gain.value = ruang; g.connect(r); r.connect(audio.bus.aula); } s.start(ac.currentTime + .01); return { s, g, d: b.duration };
  }
  function diam() { giliran++; if (kini && audio) { const t = audio.ac.currentTime; kini.g.gain.setTargetAtTime(0, t, .02); try { kini.s.stop(t + .15); } catch (e) { /* over already */ } } kini = null; }
  function cicit(k, at, tutup) { // tutup: heard through a shell
    if (!siap()) return; let o = at ? tempatkan(at, audio.bus.efek) : audio.bus.efek; if (tutup) { const f = audio.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(o); o = f; } putar(kicau(k, [1, .74, .5][stage()]), tutup ? .4 : .15, o);
  }
  function mulai(w, t, rasa, m) { // a new line is on the page; m: the face beside it
    diam(); if (!w && !(FILM && FILM.narasi) || !siap()) return; if (w === KIRU_) return cicit(KICAU[rasa] ? rasa : kicauDari(t)); if (w === RUNE) return mulaiUcap(w); const g = giliran, at = performance.now();
    ambil(w, t).then(b => { if (b && g === giliran && siap() && performance.now() - at < 1500) kini = putar(b, tune.suara_tokoh * KUAT[rasa || rasaDari(t, m)], audio.bus.efek, RUANG[w] || 0); }).catch(() => { /* a line without a voice is still a line */ });
  }
  const lanjut = (w, n, t) => { if (w === RUNE) ucap(w, n, t[n - 1]); }; // only the old stones murmur on
  return { mulai, lanjut, diam, cicit, kicau, pembuka, siapkan, ambil, rasaDari, hilang };
})();

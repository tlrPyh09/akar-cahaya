// PROTOTYPE - NOT FOR PRODUCTION
// The recorded music: every tune is a small pack in assets/lagu/, asked for when its place comes near. Until it is here, or when it cannot come, nada.js plays the same moment from code.
'use strict';
const REKAM_ = {}; // tune: [where the round begins, where it ends, the sound, how loud]; an end of 0 is played once
const rekaman = (() => {
  const minta = {}, buka = new Map(), gagal = new Set(); let ingin = '', sejak = 0, periksa = 0; // asked for, ready to play, given up; the tune that is wished for and since when
  const paket = k => minta[k] || (minta[k] = new Promise(ok => { if (REKAM_[k]) return ok(1); const s = document.createElement('script'); s.src = `assets/lagu/${k}.js`; s.onload = () => ok(REKAM_[k] ? 1 : 0); s.onerror = () => { s.remove(); ok(0); }; document.head.append(s); }));
  const proses = {};
  function ambil(k) { // from the pack to a sound that can be played
    if (buka.has(k)) { const b = buka.get(k); buka.delete(k); buka.set(k, b); return; } if (gagal.has(k) || proses[k]) return; proses[k] = 1;
    paket(k).then(async ada => { if (!ada) throw 0; const s = atob(REKAM_[k][2]), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); const b = await new Promise((ok, no) => { const p = audio.ac.decodeAudioData(u.buffer, ok, no); if (p && p.catch) p.catch(no); }); buka.set(k, b); }).catch(() => { gagal.add(k); delete minta[k]; setTimeout(() => gagal.delete(k), 45000); }).finally(() => { delete proses[k]; }); // the road may be better later
  }
  function dekati(k, now) { // the tune of this moment, and those that may follow it
    if (k !== ingin) { ingin = k; sejak = now; periksa = 0; } if (now < periksa) return; periksa = now + 1; const L = [k]; if (scene !== 'title' && state) { const a = dekatnya(), f = FOES.find(o => !o.dead && KIND[o.k].boss && (o.on || Math.hypot(o.x - H.x, o.z - H.z) < tune.genting_dekat * 2.4)); if (f || TUA) L.push(TUA ? 'tua' : laguBos(f), 'genting', 'menang'); else L.push(['kawah', 'kota', 'dasar', 'telaga'].includes(a) ? 'bara' : 'tarung'); }
    const mau = L.filter(Boolean); for (const q of mau.reverse()) ambil(q); let d = 0; for (const b of buka.values()) d += b.duration; const batas = mutu.rendah ? tune.rekam_simpan * .6 : tune.rekam_simpan; for (const q of [...buka.keys()]) { if (d <= batas) break; if (mau.includes(q) || DEK.some(D => D.k === q)) continue; d -= buka.get(q).duration; buka.delete(q); } // an open tune weighs far more than its pack
  }
  const siap = k => buka.has(k), tunggu = (k, now) => !!k && !buka.has(k) && !gagal.has(k) && now - sejak < (LAGU[k].q > 2 || LAGU[k].sekali || LAGU[k].cepat ? tune.rekam_tunggu * .25 : tune.rekam_tunggu); // how long the old tune may fill the gap
  const letak = D => { const n = audio.ac.currentTime - D.dari, [a, b] = REKAM_[D.k]; return a + (D.mulai - a + Math.max(0, n)) % (b - a); };
  function putar(k, g, t, dari) { // start it on a deck
    const [a, b] = REKAM_[k], s = audio.ac.createBufferSource(); s.buffer = buka.get(k); const m = b && dari > a && dari < b ? dari : a; if (b) { s.loop = true; s.loopStart = a; s.loopEnd = b; } s.connect(g); s.start(t, m); return { src: s, mulai: m, dari: t };
  }
  return { ambil, dekati, siap, tunggu, letak, putar, buka, gagal, minta };
})();

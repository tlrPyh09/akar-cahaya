// PROTOTYPE - NOT FOR PRODUCTION
// How rich the picture is: normal, or light for weak phones. Only the picture changes, never the play.
'use strict';
const mutu = (() => {
  const KEEP = 'akar-cahaya-grafik', TANYA_ = 'akar-cahaya-grafik-tawar', touch = matchMedia('(pointer:coarse)').matches, baca_ = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, tulis_ = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* no storage */ } };
  let low = baca_(KEEP) === 'rendah', cap = 0, slow = 0, seen = 0, berat = 0, tawar = !baca_(KEEP) && !baca_(TANYA_);
  if (/[?&]ringan/.test(location.search)) { low = true; tawar = false; tulis_(KEEP, 'rendah'); } // the app asks for this when the page ran out of memory twice
  const penuh = () => low ? tune.mutu_piksel : touch ? 1.1e6 : 1.7e6, lantai_ = () => low ? tune.mutu_piksel * .5 : 4.2e5;
  function tata(G) { // grass and drifting specks: the same places, only fewer of them
    G.traverse(o => { const u = o.userData; if (u.rumput) o.count = low ? Math.ceil(u.rumput * tune.mutu_rumput) : u.rumput; else if (o.isPoints && o !== PTS) { const n = o.geometry.attributes.position.count; o.geometry.setDrawRange(0, low ? Math.ceil(n * tune.mutu_butir) : n); } });
  }
  function pasang() { // shadows, lamps of the skills, grass and specks
    const S = SUNL.shadow, n = low ? tune.mutu_bayang : touch ? 1536 : 2048; if (S.mapSize.x !== n) { S.mapSize.set(n, n); if (S.map) { S.map.dispose(); S.map = null; } }
    R3.shadowMap.autoUpdate = !low; R3.shadowMap.needsUpdate = true; BULB.forEach((b, i) => { b.visible = !low || !i; }); tata(SC);
  }
  function pilihan(v) { low = !!v; tawar = false; tulis_(KEEP, low ? 'rendah' : 'normal'); cap = slow = seen = berat = 0; pasang(); resize(); }
  const tenang = () => scene === 'play' && !state.fight && !state.bossOn && !SERBU && !UJI && !ING && !SAY && !TANYA && !BURU && !FOES.some(f => f.on && !f.dead);
  function ajak() { // asked once, in a quiet moment, when the phone cannot keep up
    tawar = false; tulis_(TANYA_, '1'); pilih('Gambarnya tersendat di perangkat ini. Pakai grafik yang lebih ringan?', [['Pakai grafik Rendah', 'Permainan lebih lancar, gambar sedikit lebih sederhana', () => pilihan(1)], ['Tetap Normal', 'Bisa diganti kapan saja di Menu, Pengaturan', () => {}]]);
  }
  function ukur(dt) { // after every picture: how long it took. Too long: fewer pixels first, then the question
    if (++seen <= 40) return; slow = slow * .95 + dt * .05; if (tawar && berat > 1 && tenang()) return ajak(); if (seen % 60) return; const batas = low ? 1 / tune.mutu_gambar + .009 : .024; if (slow <= batas) { berat = 0; return; }
    if (mutu.piksel > lantai_()) { cap = Math.max(lantai_(), mutu.piksel * .72); resize(); if (slow > .045) berat++; } else berat++;
  }
  return { pasang, tata, ukur, pilih: pilihan, tukar() { pilihan(!low); sfx('ui'); }, lewati: dt => low && dt < 1 / tune.mutu_gambar - .004, get rendah() { return low; }, get piksel() { return cap || penuh(); }, get hud() { return low ? 1.5 : 2; } };
})();

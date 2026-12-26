// PROTOTYPE - NOT FOR PRODUCTION
// Inside the Android app: a second home for the saves, the back button, the clipboard, and a way in with a save code.
'use strict';
window.aplikasi = (() => {
  const A_ = window.AkarApp; if (!A_) return null; const di = (f, d) => { try { return f(); } catch (e) { return d; } };
  // What was written last wins, wherever it stands
  const simpan_ = (k, t) => di(() => A_.simpan(k, t), false), baca = k => di(() => A_.baca(k), '');
  function kembali() { // 1: the game itself had something to close
    if (bab.on) { bab.tutup(); return 1; } if (scene === 'title') return 0; if (kendali.on) { kendali.close(); return 1; }
    if (scene === 'menu') menu.tab === 'menu' || kedai.PAGE[menu.tab] ? menu.close() : menu.go('menu'); else if (scene === 'map') { bigMap = 0; scene = 'play'; } else if (scene === 'play') menu.open('menu'); return 1;
  }
  return { simpan: simpan_, baca, kembali, jeda() { if (simpan.siap && scene !== 'title') simpan.tulis(); }, tepi: () => di(() => A_.tepi().split(',').map(Number), [0, 0, 0, 0]), salin: t => di(() => { A_.salin(t); return true; }, false), tempel: () => di(() => A_.tempel(), ''), versi: di(() => A_.versi(), '') };
})();

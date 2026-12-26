// PROTOTYPE - NOT FOR PRODUCTION
// The screen: how large the page really is, how much of it can be seen, and filling the whole display.
'use strict';
const LAYAR = { w: innerWidth, h: innerHeight, l: 0, r: 0, t: 0, b: 0, miring: false }; // size of the page and how far to stay away from each edge
const layar = (() => {
  const css = document.documentElement.style, touch = matchMedia('(pointer:coarse)'), probe = document.createElement('i'); probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)'; document.body.append(probe);
  let cut = [0, 0, 0, 0], was = '', eye = null;
  function measure() { // true when something has changed; the canvas knows its size even while the phone is still turning
    const c = $('c'), w = c.clientWidth || innerWidth, h = c.clientHeight || innerHeight, p = getComputedStyle(probe), app = window.aplikasi ? aplikasi.tepi() : [0, 0, 0, 0], q = ['Top', 'Right', 'Bottom', 'Left'].map((k, i) => Math.round(Math.max(parseFloat(p['padding' + k]) || 0, cut[i], app[i]))), key = [w, h, ...q].join(); if (key === was) return false; was = key; Object.assign(LAYAR, { w, h, t: q[0], r: q[1], b: q[2], l: q[3], miring: touch.matches && w > h }); $('mr').hidden = !LAYAR.miring; for (const [k, v] of [['t', q[0]], ['r', q[1]], ['b', q[2]], ['l', q[3]]]) css.setProperty('--s' + k, v + 'px'); if (eye) watch(); return true;
  }
  function watch() { // a frame around the game may be larger than the display: then a part of the page lies outside of it
    if (!window.IntersectionObserver) return; if (eye) eye.disconnect(); eye = new IntersectionObserver(L => { const e = L[L.length - 1], a = e.boundingClientRect, b = e.intersectionRect; if (e.intersectionRatio < .6) return; const now = [b.top - a.top, a.right - b.right, a.bottom - b.bottom, b.left - a.left].map(v => v > 2 ? Math.ceil(v) : 0); if (now.join() !== cut.join()) { cut = now; resize(); } }, { threshold: [...Array(41)].map((_, i) => .6 + i / 100) }); eye.observe($('c'));
  }
  const D = document, can = () => !window.AkarApp && !!(D.fullscreenEnabled || D.webkitFullscreenEnabled), on = () => !!(D.fullscreenElement || D.webkitFullscreenElement); let no = 0;
  function full(want = !on()) { // only from a touch or a click; where the browser refuses, the game goes on as it is
    try { const e = D.documentElement, p = want ? (e.requestFullscreen || e.webkitRequestFullscreen).call(e, { navigationUI: 'hide' }) : (D.exitFullscreen || D.webkitExitFullscreen).call(D); if (p && p.then) p.then(want ? tegak : () => {}, () => {}); } catch (e) { /* not here */ }
  }
  const tegak = () => { try { const p = screen.orientation.lock('portrait'); if (p) p.catch(() => {}); } catch (e) { /* the card asking to turn the phone does it instead */ } }; // phones play upright only
  const begin = () => { if (touch.matches && can() && !on() && !no) full(true); }; for (const n of ['fullscreenchange', 'webkitfullscreenchange']) D.addEventListener(n, () => { no = on() ? 0 : 1; resize(); if (scene === 'menu') menu.show(); }); // whoever leaves the full screen is not pulled back into it
  function start() { watch(); for (const n of ['resize', 'orientationchange']) addEventListener(n, resize); if (window.visualViewport) visualViewport.addEventListener('resize', resize); }
  // The camera: normal, or far to see more of the land. The choice outlives the journey
  const KEEP = 'akar-cahaya-kamera'; let far = false, now = 0; try { far = localStorage.getItem(KEEP) === 'jauh'; } catch (e) { /* no storage */ }
  const sign = () => { $('km').classList.toggle('jauh', far); $('km').lastChild.textContent = far ? 'Jauh' : 'Normal'; $('km').setAttribute('aria-label', `Kamera ${far ? 'jauh' : 'normal'}, sentuh untuk mengganti`); };
  function kamera() { far = !far; try { localStorage.setItem(KEEP, far ? 'jauh' : 'normal'); } catch (e) { /* no storage */ } sign(); sfx('ui'); }
  const jarak = dt => { const to = far ? tune.kamera_jauh : 1; now = now && dt ? now + (to - now) * (1 - Math.exp(-dt * 6)) : to; return now; }; $('km').onclick = kamera; sign();
  return { kamera, jarak, get jauh() { return far; }, measure, start, can, on, full, begin };
})();

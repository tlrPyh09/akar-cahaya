// PROTOTYPE - NOT FOR PRODUCTION
// Painted pages: the opening told in four pictures, four turning points of the chapter, the closing ones, and the map of the whole country.
'use strict';
const OPENING = [
  [0, 'Dahulu, Jantung Akar berdenyut di dada Pohon Tua. Selama ia menyala, padang tetap emas dan tidak ada yang takut pada malam.'],
  [1, 'Dua penjaganya mulai takut kehilangan cahaya itu. Masing-masing menariknya ke arahnya sendiri, sampai jantung itu terbelah.'],
  [2, 'Cahaya yang terbelah mengubah siapa pun yang menggenggamnya. Yang satu menjadi Ibu Spora. Yang satu lagi menjadi Raja Bara.'],
  [3, 'Lama sesudah itu, seorang Paladin terbangun di bawah akar yang sama. Tidak jauh darinya, sebutir telur mulai retak.'],
], CLOSING = [
  [0, 'Cahaya turun lewat batang, mengalir ke akar, lalu ke seluruh negeri. Malam itu tidak ada yang takut.'],
  [4, 'Tapi di balik longsoran timur, abu turun seperti salju.'],
  [9, 'Menara-menara tua menyala satu per satu, padahal tidak ada yang tinggal di sana. Dan di menara tertinggi, seseorang balas menatap.'],
  [9, 'Bab 2: Tebing Abu', 2],
], BEATS = {
  tungku: [[5, 'Cangkang itu meletup. Api biru, lalu jingga, lalu seluruh kampung terasa hangat.']],
  lonceng: [[6, 'Tiga nada bertemu di atas rawa. Untuk pertama kali dalam bertahun-tahun, kabut bernapas pelan.']],
  serbuan: [[7, 'Di rumput tinggi, puluhan pasang mata menyala. Di antara mereka dan kampung hanya ada satu orang.']],
  pamit: [[8, 'Satu kampung mengantar sampai ke bawah pohon. Lentera dinyalakan, dan tidak ada yang berani mengucapkan selamat tinggal.'], [8, 'Di antara dahan tertinggi, matahari hitam menunggu.']],
};
let TALE = null; // the pages being shown
const gambar = n => `assets/adegan${n}${(n === 16 || n === 19 || n === 20) && state.u < 2 ? 'b' : ''}.webp`; // three scenes have a grown Kiru in them: while it is small, the same scene without it
function tale(pages, then) { TALE = { pages, i: -1, then }; scene = 'cerita'; for (const [n] of pages) new Image().src = gambar(n); $('ad').hidden = false; document.body.classList.add('tale'); page(); }
const beat_ = (k, then) => tale(BEATS[k], () => { scene = 'play'; then(); }); // a turning point: then the game goes on
const turn = () => { if (performance.now() - TALE.at > 450) page(); }; // a hasty tap from the talk before does not skip a picture
function page() { if (!TALE) return; TALE.at = performance.now(); if (++TALE.i >= TALE.pages.length) return endTale(); const [n, t, soon] = TALE.pages[TALE.i], a = $('ai'), b = a.cloneNode(); b.src = gambar(n); a.replaceWith(b); $('at').textContent = t; $('ab').hidden = soon !== 1; $('ad').classList.toggle('segera', !!soon); $('ad').classList.toggle('tebing', n === 9); $('ad').classList.toggle('atas', n === 20); $('an').textContent = `${TALE.i + 1} / ${TALE.pages.length}`; $('an').hidden = TALE.pages.length < 2; $('as').hidden = TALE.i === TALE.pages.length - 1; if (TALE.i) sfx('ui'); }
function endTale() { const f = TALE && TALE.then; TALE = null; $('ad').hidden = true; document.body.classList.remove('tale'); if (f) f(); }
const newStory = coba => { layar.begin(); startAudio(); $('m').hidden = true; tale(OPENING, () => afresh(coba)); };
$('ad').onclick = e => { if (e.target.id === 'as') endTale(); else turn(); };
// ---- the country: every place already visited can be returned to -----------------------------------------
const PLACES = [['padang', 'Padang Akar', 50, 83], ['puncak', 'Puncak Pohon Tua', 50, 50], ['hutan', 'Hutan Kabut', 25, 59], ['rawa', 'Rawa Spora', 21, 27], ['tebing', 'Tebing Abu', 74, 48], ['kawah', 'Bibir Kawah', 86, 26], ['kota', 'Kota Penempa', 93, 15], ['dasar', 'Dasar Kawah', 78, 11], ['telaga', 'Telaga Bara', 64, 7]];
function openWorld() {
  if (scene !== 'play' && scene !== 'map') return; bigMap = 0; scene = 'negeri'; joy.x = joy.y = joy.far = 0; sfx('ui'); const busy = state.fight || state.bossOn, g = goal(), to = g && g[1].at; let here = null;
  $('wp').replaceChildren(...PLACES.map(([id, n, x, y]) => { const b = document.createElement('button'), been = id && (state.seen[id] || id === state.area), at = id === state.area; b.className = at ? 'di' : been ? '' : 'tutup'; b.style.left = x + '%'; b.style.top = y + '%'; b.disabled = at || !been || !!busy; b.append(n); const s = document.createElement('small'); s.textContent = at ? 'Kamu di sini' : !been ? 'Belum terbuka' : id === to ? 'Tujuan cerita' : 'Pergi ke sini'; b.append(s); b.onclick = () => { shutWorld(); travel(id, ...LANDS[id].start); }; if (at) here = b; return b; }));
  $('wt').textContent = busy ? 'Tidak bisa bepergian saat bertarung' : A.sela ? `Kamu di ${A.name}, antara ${LANDS[A.sela.dari].name} dan ${LANDS[A.sela.ke].name}` : 'Sentuh tempat yang pernah dikunjungi untuk pergi ke sana'; $('wm').hidden = false; document.body.classList.add('map'); const v = $('wv'); if (here) v.scrollLeft = here.offsetLeft - v.clientWidth / 2; $('wx').focus({ preventScroll: true });
}
function shutWorld() { $('wm').hidden = true; document.body.classList.remove('map'); drawHud.big = 0; if (scene === 'negeri') scene = 'play'; sfx('ui'); }
$('wx').onclick = shutWorld; $('pw').onclick = openWorld;
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (TALE) { if (k === 'escape') endTale(); else if (!e.repeat && (k === ' ' || k === 'enter' || k === 'e' || k === 'j')) turn(); } else if (scene === 'negeri') { if (k === 'escape' || k === 'p') shutWorld(); else if (k === 'enter' || k === ' ' || k === 'tab') { e.stopImmediatePropagation(); return; } } else if (bigMap && k === 'p' && !e.repeat) openWorld(); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);

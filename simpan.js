// PROTOTYPE - NOT FOR PRODUCTION
// Keeping the journey: on this device, in the player's own private corner of the page's database when there is one,
// and as a code that can be copied. Every few calm seconds the game also notes where the Paladin stands.
'use strict';
const SAVE = 'akar-cahaya-1', LAMA = SAVE + '-lama', COBA = SAVE + '-coba'; // the main journey, its spare, and the chapter chosen last
const simpan = (() => {
  let siap = 0, lokal = 1, st = 'cari', ref = null, lama = null, awan = null, refC = null, awanC = null, panas = null, dasar = 0, temu = null, cadangan = null;
  let kotor = 0, sibuk = 0, kali = 0, terakhir = 0, isi = '', sejak = 0, catat = 0, kuat = 0, note = '', yakin = '', kode = '', beri = 0;
  // Only plain values come in from outside: numbers, short words without markup, lists and objects of them
  const bersih = (v, d = 0) => { if (v === null || typeof v === 'boolean' || typeof v === 'number') return v; if (d > 8) return null; if (typeof v === 'string') return /^[^<>&"'`]{0,80}$/.test(v) ? v : ''; if (Array.isArray(v)) return v.slice(0, 4000).map(q => bersih(q, d + 1)); const o = {}; for (const k of Object.keys(v)) if (/^[\w-]{1,40}$/.test(k) && k !== '__proto__') o[k] = bersih(v[k], d + 1); return o; };
  const sah = s => s && typeof s === 'object' && s.f && typeof s.f === 'object' && LANDS[s.area] ? { hp: 0, dmg: 0, ...bersih(s) } : null, baca = t => { try { return sah(JSON.parse(t)); } catch (e) { return null; } };
  const at = s => (s && s.sim && s.sim.at) || 0, id = s => (s && s.sim && s.sim.id) || '', berarti = s => !!s && ((s.lv || 1) > 1 || !!(s.f && s.f.kiru));
  const app = window.aplikasi, taruh = (k, t) => { if (app) app.simpan(k, t); localStorage.setItem(k, t); }; // the app keeps every journey a second time, in a file of its own
  const ambil = k => { let a = null; try { a = baca(localStorage.getItem(k)); } catch (e) { lokal = 0; } return app ? baru([a, baca(app.baca(k))]) : a; };
  const usiaKe = s => { const m = (Date.now() - at(s)) / 60000; return !at(s) ? 'waktu tidak tercatat' : m < 1.5 ? 'baru saja' : m < 60 ? `${Math.round(m)} menit lalu` : m < 1440 ? `${Math.round(m / 60)} jam lalu` : `${Math.round(m / 1440)} hari lalu`; };
  const sebut = s => `Level ${s.lv | 0 || 1}, ${LANDS[s.area].name}`;
  // The newest journey known so far
  const baru = L => L.reduce((b, s) => s && (!b || at(s) > at(b)) ? s : b, null), utama = () => baru([ambil(SAVE), awan, panas && !panas.coba ? panas : null]), percobaan = () => baru([ambil(COBA), awanC, panas && panas.coba ? panas : null]), best = () => baru([utama(), percobaan()]);
  function tulis() { // everything that counts goes through here
    if (!siap) return; const kini = state.sim && state.sim.id || Date.now().toString(36); state.babn = bab.catat(state); state.sim = { id: kini, at: 0 }; const t = JSON.stringify(state); if (t !== isi) { isi = t; kotor = 1; } state.sim.at = Date.now();
    try { if (state.coba) { taruh(COBA, JSON.stringify(state)); lokal = 1; return; } if (tulis.id !== kini) { const old = ambil(SAVE); if (berarti(old) && id(old) !== kini) { taruh(LAMA, JSON.stringify(old)); cadangan = old; } tulis.id = kini; } taruh(SAVE, JSON.stringify(state)); lokal = 1; } catch (e) { lokal = 0; }
  }
  // ---- the player's own document; a refusal only means that this place is not available here
  const batas = (p, n) => Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: 'lama' }), n))]);
  async function sambung(kabar) {
    cadangan = ambil(LAMA); const c = window.claude; if (!c || typeof c.use !== 'function') { st = 'tidak'; return kabar(); }
    try {
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]), me = db && user && await user.id(); if (!me) { st = 'tidak'; return kabar(); }
      const r = db.doc(`data/users/${me}/perjalanan`), l = db.doc(`data/users/${me}/cadangan`); let s = null; for (let i = 0; i < 4; i++) { try { s = await batas(r.get(), 12000); } catch (e) { if (e && /revoked|not_granted|capability|invalid/.test(e.code)) throw e; s = null; } if (s && !(s.metadata && s.metadata.fromCache)) break; s = null; await new Promise(f => setTimeout(f, 1500 * (i + 1))); }
      if (!s) { st = 'tidak'; return kabar(); } ref = r; lama = l; awan = s.exists ? baca(s.data().isi) : null; refC = db.doc(`data/users/${me}/bab`); st = 'ada';
      if (siap && !state.coba && awan && berarti(awan) && (id(awan) !== id(state) || at(awan) > dasar)) { temu = awan; later(2, () => { if (scene === 'play' && !state.fight) banner('Simpanan lain ditemukan', 'Buka Menu, lalu Simpanan'); }); }
      kabar(); refC.get().then(q => { awanC = q.exists ? baca(q.data().isi) : null; kabar(); }).catch(() => 0); l.get().then(q => { const b = q.exists ? baca(q.data().isi) : null; if (b && at(b) > at(cadangan)) cadangan = b; }).catch(() => 0);
    } catch (e) { st = 'tidak'; kabar(); }
  }
  async function kirim() {
    if (st !== 'ada' || sibuk || !kotor || !siap) return; sibuk = 1; kotor = 0; const s = JSON.stringify(state), kini = baca(s), coba = state.coba;
    try { if (!coba && awan && berarti(awan) && (id(awan) !== id(state) || temu === awan)) { const b = JSON.stringify(awan); await lama.set({ isi: b }); cadangan = baca(b) || cadangan; if (temu === awan) temu = cadangan; } await (coba ? refC : ref).set({ isi: s }); if (coba) awanC = kini; else awan = kini; terakhir = Date.now(); kali = 0; } catch (e) { kotor = 1; if (++kali > 4 || e && /revoked|not_granted|capability|invalid/.test(e.code)) st = 'tidak'; }
    sibuk = 0;
  }
  // ---- while playing
  const tenang = () => scene === 'play' && !state.fight && !state.bossOn && !SERBU && !UJI && !PALU && !KAWAN && !BURU && !zirahSibuk() && !H.act && !H.air && !H.y && !PET.masuk && free3(H.x, H.z) && !FOES.some(f => !f.dead && (f.elite || KIND[f.k].boss) && Math.hypot(f.x - H.x, f.z - H.z) < tune.titik_jarak);
  function langkah(dt) {
    if ((catat += dt) > 1) { catat = 0; if (tenang()) state.titik = [state.area, +H.x.toFixed(2), +H.z.toFixed(2), Math.max(.5, H.hp / maxHp())]; }
    const k = FOES.some(f => f.on && !f.dead && (f.elite || KIND[f.k].boss)); if (k && !kuat && scene === 'play') { tulis(); tanda('Titik simpan'); } kuat = k;
    if ((sejak += dt) > tune.simpan_tiap && scene === 'play') { sejak = 0; tulis(); }
  }
  const denyut = () => { if (siap && kotor && Date.now() - terakhir > tune.simpan_akun * 1000) kirim(); }, lepas = () => { if (siap && state && scene !== 'title') tulis(); kirim(); };
  function tanda(t) { const e = $('sv'); e.textContent = t; e.style.top = state && state.area === 'telaga' ? '60%' : ''; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
  function mulai(s) { siap = 1; if (s) { dasar = at(s); if (!id(s)) s.sim = { id: tulis.id = Date.now().toString(36), at: 0 }; } if (!beri && st === 'tidak' && !lokal) { beri = 1; later(6, () => { if (scene === 'play' && !state.fight) banner('Simpanan otomatis ditolak', 'Salin kode simpanan lewat Menu'); }); } }
  // Packs whose lair is right where he wakes stay away this once
  const sepi = () => { FOES = FOES.filter(f => { if (f.elite || KIND[f.k].boss || Math.hypot(f.x - H.x, f.z - H.z) > tune.titik_jarak) return true; f.fig.hide(); f.fig.busy = 0; return false; }); };
  async function muat(s) { menu.close(); tulis(); temu = null; s = JSON.parse(JSON.stringify(s)); mulai(s); fresh(s); const t = state.titik && LANDS[state.titik[0]] ? state.titik : state.rest || ['padang', ...LANDS.padang.start]; await travel(t[0], t[1], t[2]); scene = 'play'; H.hp = Math.round(maxHp() * Math.min(1, t[3] || 1)); sepi(); tulis(); kirim(); tanda('Perjalanan dimuat'); }
  // ---- the page in the menu
  const buat = (s = state) => 'AC1.' + btoa(unescape(encodeURIComponent(JSON.stringify(s)))), buka = t => { try { t = t.replace(/\s+/g, ''); return t.startsWith('AC1.') ? baca(decodeURIComponent(escape(atob(t.slice(4))))) : null; } catch (e) { return null; } };
  function page() {
    const baris = (ok, a, b) => `<li class="${ok}"><b>${a}</b><span>${b}</span></li>`, lain = state.coba ? utama() : temu || cadangan;
    return `<div class="sm"><section><p class="sk">${sebut(state)}${state.coba ? ' (bab pilihan)' : ''} · ${lokal || st === 'ada' ? 'tersimpan ' + usiaKe(state) : 'belum tersimpan'}</p><button class="go big" data-simpan="kini">Simpan sekarang</button>${note ? `<p class="ok" role="status">${note}</p>` : ''}<ul>${baris(lokal ? 'ya' : 'no', 'Perangkat ini', lokal ? 'Tersimpan otomatis' : 'Ditolak oleh peramban')}${app || !window.claude ? '' : baris(st === 'ada' ? 'ya' : st === 'cari' ? '' : 'no', 'Akun Claude', st === 'ada' ? kotor ? 'Menunggu dikirim' : 'Tersimpan otomatis' : st === 'cari' ? 'Sedang dihubungi' : 'Tidak tersedia di sini')}</ul>${lokal || st !== 'tidak' ? '<p class="dim">Game menyimpan sendiri setiap beberapa detik dan sebelum lawan kuat.</p>' : '<p class="warn">Simpanan otomatis tidak jalan di sini. Salin kode simpanan sebelum menutup game.</p>'}</section>${lain ? `<section><h3>${state.coba ? 'Perjalanan utama' : temu ? 'Simpanan lain ditemukan' : 'Cadangan'}</h3><p>${sebut(lain)} · ${usiaKe(lain)}</p><button class="go" data-simpan="lain">${yakin === 'lain' ? 'Yakin? Ganti perjalanan ini' : state.coba ? 'Kembali ke perjalanan utama' : 'Muat simpanan ini'}</button></section>` : ''}<section><h3>Kode simpanan</h3><p class="dim">${app ? 'Untuk pindah dari atau ke versi peramban, atau berjaga-jaga.' : 'Untuk pindah perangkat, atau berjaga-jaga.'} Simpan kodenya di catatanmu.</p><textarea id="kd" rows="3" spellcheck="false" autocomplete="off" aria-label="Kode simpanan" placeholder="Tempel kode di sini untuk memuatnya">${kode}</textarea><div class="sb"><button class="go" data-simpan="salin">Salin kode</button><button class="go" data-simpan="kode">${yakin === 'kode' ? 'Yakin? Ganti perjalanan ini' : 'Muat kode'}</button></div></section></div>`;
  }
  function act(d) {
    if (!d.simpan) { note = yakin = kode = ''; return 0; } const k = d.simpan, el = $('kd'), t = el ? el.value.trim() : ''; note = '';
    if (k === 'kini') { tulis(); kirim(); note = lokal ? 'Tersimpan.' : st === 'ada' ? 'Dikirim ke akunmu.' : 'Tidak bisa disimpan otomatis di sini. Pakai kode simpanan.'; yakin = kode = ''; sfx(lokal || st === 'ada' ? 'fuse' : 'ui'); }
    else if (k === 'salin') { tulis(); yakin = ''; kode = buat(); note = 'Kode siap di kotak bawah. Tekan lama untuk menyalin.'; sfx('ui'); if (app && app.salin(kode)) { note = 'Kode tersalin.'; return 1; } try { navigator.clipboard.writeText(kode).then(() => { note = 'Kode tersalin.'; if (scene === 'menu' && menu.tab === 'simpan') menu.show(); }).catch(() => 0); } catch (e) { /* the code stands in the box */ } }
    else { const s = k === 'lain' ? state.coba ? utama() : temu || cadangan : buka(t); if (k === 'lain' && state.coba) yakin = k; // the chosen chapter is kept too, so nothing is lost
       if (k === 'kode') kode = s ? t : ''; if (!s) { note = 'Kode itu tidak dikenali. Pastikan tersalin utuh.'; yakin = ''; } else if (yakin !== k) yakin = k; else { yakin = kode = ''; muat(s); } sfx('ui'); }
    return 1;
  }
  return { tulis, buat, best, utama, percobaan, muat, sambung, kirim, langkah, denyut, lepas, tanda, mulai, sepi, page, act, sebut, buka, set panas(s) { panas = sah(s); }, get siap() { return siap; }, get st() { return st; }, get lokal() { return lokal; }, get cadangan() { return cadangan; }, get temu() { return temu; } };
})();
const save = () => simpan.tulis(), saved = () => simpan.best();
addEventListener('visibilitychange', () => { if (document.hidden) simpan.lepas(); }); addEventListener('pagehide', () => simpan.lepas());

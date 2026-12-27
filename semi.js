// PROTOTYPE - NOT FOR PRODUCTION
// After Musim Terakhir has flown: Lembah Putih thaws. The same land is built again in the colours of a first spring,
// with flowers wherever the snow used to lie deepest.
'use strict';
const semi_ = () => !!(state && state.f.musimusai && A === LANDS.lembah), MEKAR_ = {
  sub: 'Musim semi yang pertama', tandus: .01, gold: ['#2c4a34', '#3b6240', '#4f7a48', '#68924e', '#86a858', '#a6bd68', '#c4cf80', '#dfe0a0'], dirt: ['#4c3c30', '#604c3a', '#766048', '#8c7558', '#a28b6a', '#b8a27e'],
  sun: ['#fff0cc', 3.3], sky: ['#b4d8f0', '#6f9068', 1.8], back: '#7fa6b4', haze: [.4, .48, .4], shaft: [1, .94, .7], fog: .05, mote: [1.8, 1.8, 1], leafy: '#ffd0e0', wild: 9.2 }, BEKU_ = {};
for (const k in MEKAR_) BEKU_[k] = LANDS.lembah[k];
function gantiLembah() { // called before the land is shown: throws the old picture away when the season is no longer the right one
  const L = LANDS.lembah, mau = !!(state && state.f.musimusai); if (!!L.semi === mau) return; if (L.g) { SC.remove(L.g); L.g = L.out = L.solid = L.map = null; L.drawn = 0; } for (const k in MEKAR_) L[k] = mau ? MEKAR_[k] : BEKU_[k]; L.semi = mau; TO_.lembah = mau ? 'tempat_lembahsemi' : 'tempat_lembah'; }
const BUNGA_S = [['#a83a6a', '#d8608c', '#f49ab8', '#ffd0de'], ['#b07a1a', '#e0a82a', '#f8d050', '#fff0a0'], ['#4a4aa8', '#6f74d8', '#9aa4f4', '#d0d8ff'], ['#b8b0a0', '#dcd6c4', '#f4f0e0', '#ffffff']];
function tanamSemi(S) { const P = BUNGA_S.map(pal); for (let i = 0; i < 74; i++) { const x = (dr() * 2 - 1) * (A.w - 2), z = A.z0 + 1.4 + dr() * (A.z1 - A.z0 - 2.6); if (pathD(x, z) < .7 || waterD(x, z) < .9) continue; const D = [], n = 2 + (dr() * 3 | 0); for (let k = 0; k < n; k++) D.push([x + (dr() - .5) * 1.3, .2 + dr() * .08, z + (dr() - .5) * .9, .2 + dr() * .14, .1, .16]); foliage(S, D, P[dr() * P.length | 0], 26, .24); } }
const airSemi = dt => { if (dt && !CALM && vr() < dt * 7) FX.push({ x: look.x + (vr() - .5) * 15, y: 3.6 + vr(), z: look.z + (vr() - .5) * 11, vx: .8, vy: -.8, vz: .2, t: 0, l: 4.4, g: 0, s: 5, c: lin(vr() < .6 ? '#ffd0de' : '#fff4c0') }); };

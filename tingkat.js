// PROTOTYPE - NOT FOR PRODUCTION
// How strong the world is. Every place and every boss has a level of its own, higher the further from home;
// foes then grow with the Paladin, though never quite as fast, so a level gained is still worth having.
'use strict';
const TINGKAT = { padang: 1, hutan: 5, rawa: 11, puncak: 15, tebing: 16, kawah: 19, kota: 20, dasar: 21, telaga: 22 };
const TINGKAT_BOS = { mother: 13, king: 14, gerhana: 15, laras: 16, ngengat: 18, perak: 19, kembar: 21, tua: 22, b_ibu: 22, b_raja: 22, b_laras: 22, b_ngengat: 22 };
const dasarTingkat = (k, id = state.area) => TINGKAT_BOS[k] || (id === 'padang' && k && SERBU ? 14 : TINGKAT[id]) || 1; // the raid on the village comes late in the story, so it is no beginner's fight
// The further a pack lives from where the land is entered, the higher: 0 at the gate, tune.jauh_level at the far end
const jauhnya = p => { const s = A.start || [0, 0]; return Math.round(Math.min(1, Math.hypot(p.x - s[0], p.z - s[1]) / (A.w * 1.6)) * tune.jauh_level); };
function tingkat(k, p, id) {
  const t = dasarTingkat(k, id) + (p && !TINGKAT_BOS[k] ? jauhnya(p) : 0), d = state.lv - t; return Math.max(1, (d > 0 ? t + Math.round(d * tune.ikut_level) : Math.max(t - tune.longgar_level, state.lv)) - (state.lunak || 0)); // each fall in a row makes the next try a little easier; progress takes that back
}
const mengalah = () => { state.lunak = Math.min(tune.lunak_maks, (state.lunak || 0) + 1); };
const kuatnya = (k, l) => Math.pow(tune.level_kuat, l - dasarTingkat(k)); // times the strength it has at its own level
const warnaTingkat = l => l > state.lv + 1 ? '#ff8f70' : l < state.lv - 3 ? '#b9c4b4' : '#f6e7c4';

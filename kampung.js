// PROTOTYPE - NOT FOR PRODUCTION
// Places people live in: the village stalls in Padang Akar, and the land Rawa Spora with its three bells.
'use strict';
// What stops a body where a building stands: plain boxes nobody sees, so that no one is caught between two pots
const blocks = (S, L) => { const G = new D3.Group(); G.visible = false; S.add(G); for (const [x, z, w, d, h = 1.6, ry = 0] of L) box(G, x, h / 2, z, w, h, d, M_.wood, { ry }); };
// The three stalls stand cold until their keeper comes home
function buildKampung(S) {
  const V = { asap: [] }, awal = S.children.length;
  { const [x, z] = KAMPUNG.bram; V.tempa = tempaBram(S, x, z - .95); V.bramLamp = lampLight(S, x - .4, 1.5, z + .4, '#ff8a35', 0, 7); blocks(S, [[x, z - 1.05, 4.5, 1.5], [x + .27, z - .25, .7, .3, .9], [x - 1.5, z - .35, .8, .3, .9]]); }
  { const [x, z] = KAMPUNG.nira; V.kedai = kedaiNira(S, x, z - .95); V.niraLamp = lampLight(S, x + 1.95, 1.3, z + .5, '#ffa050', 0, 6); blocks(S, [[x - .3, z - .95, 3.6, 1.3], [x - .5, z - .25, 1.9, .3, .9], [x + 1.95, z - .35, .7, .5, .9]]); }
  { const [x, z] = KAMPUNG.sura; V.tenda = tendaSura(S, x, z - .95); V.suraLamp = lampLight(S, x, 1.7, z + 1.1, '#ffb45a', 0, 5); blocks(S, [[x, z - .95, 4, 1.4], [x - .3, z - .25, 1.6, .3, .9], [x - 1.75, z - .4, .7, .3]]); }
  for (const [f, x, z, ry] of [[rumahSirap, -10.6, 6.4, .42], [rumahJerami, 8.2, 6.5, .34]]) { const G = f(S, x, z, ry), a = new D3.Vector3(...G.userData.asap); G.updateMatrixWorld(); V.asap.push(a.applyMatrix4(G.matrixWorld)); blocks(S, [[x, z, 3.2, 2.75, 1.6, ry]]); }
  sumur(S, -13.3, 8.45, .35); blocks(S, [[-13.3, 8.45, 1.6, .9]]);
  V.rumah = S.children.slice(awal).filter(o => o.visible && !o.isLight); // what people built here; the opening tells of a time before them
  // the cage that held the smith, and the nail that broke the king's door
  V.cage = kurungan(S, CAGE[0], CAGE[1]);
  V.nail = put(S, new D3.ConeGeometry(.16, 1.3, 6), glowM('#9fe8ff', 1.6), 0); V.nail.position.set(23.5, 1.25, 5.3); V.nail.rotation.z = 1.9; V.nail.userData.live = 1;
  return V;
}
const BARA_ = [lin('#1d1112'), lin('#ff8a2e').multiplyScalar(1.9)], KUAH_ = [lin('#1a2b27'), lin('#3fae74').multiplyScalar(.5)];
function kampungDraw(V, t) {
  const f = state.f; V.tempa.api.visible = !!f.tungku; V.tempa.bara.material.color.copy(BARA_[f.tungku ? 1 : 0]); V.kedai.api.visible = !!f.half1; V.kedai.kuah.material.color.copy(KUAH_[f.half1 ? 1 : 0]); V.cage.G.visible = !f.half1; V.cage.pintu.rotation.y = f.bram ? -1.9 : 0;
  V.bramLamp.intensity = f.tungku ? 11 + Math.sin(t * 13) * 1.4 : 0; V.niraLamp.intensity = f.half1 ? 7 + Math.sin(t * 9) : 0; V.suraLamp.intensity = f.half1 ? 7 : 0; V.nail.visible = !!f.tancap && !f.jalanabu; /* it melts when the way opens; left behind it looked like a spear shard nobody could take */
  if (f.tungku && Math.abs(H.x - V.tempa.asap[0]) < 12 && vr() < .09) burst(...V.tempa.asap, 1, '#b9b3a6', .35, { g: -1.1, l: 1.9, s: 8 }); if (V.rumah[0].visible) for (const a of V.asap) if (Math.abs(H.x - a.x) < 12 && vr() < .035) burst(a.x, a.y, a.z, 1, '#cfc8ba', .3, { g: -.9, l: 2, s: 7 });
}
const KAMPUNG = { bram: [-4.7, 6.5], nira: [2.35, 7.5], sura: [-7.7, 10.1] };
// ---- Rawa Spora -----------------------------------------------------------------------------------
LANDS.rawa = {
  name: 'Rawa Spora', sub: 'Tempat lagu tidur dilupakan', seed: 633, bio: 'kabut', w: 25, z0: -8, z1: 16, build: S => buildRawa(S),
  gold: ['#0c221f', '#133630', '#1b4c40', '#28654f', '#3f7f5a', '#639a68', '#90b87c', '#c3d89e'], dirt: ['#1c1815', '#312821', '#4a3d2e', '#675640', '#837055', '#a5906f'],
  sun: ['#a2ecd2', 2.5], sky: ['#63a4b4', '#1e3d33', 1.75], back: '#0e2426', haze: [.1, .25, .23], shaft: [.4, .92, .76], fog: .85, mote: [.5, 1.9, 1.4], leafy: '#5fae86',
  ponds: [{ x: 11.4, z: 11.6, rx: 3.8, rz: 2 }, { x: -6.4, z: -1.8, rx: 3.3, rz: 1.8 }, { x: -14.4, z: 11, rx: 3.6, rz: 2 }, { x: 9.2, z: -3.2, rx: 2.5, rz: 1.5 }], stream: { x: 2, w: 1.4, b: 5 },
  paths: [[[34, 4.6], [22, 4.8], [12, 5], [3, 5], [-6, 5.2], [-13, 4.6], [-19, 4]], [[13, 5], [14.4, 1], [17, -3.4]], [[-6, 5.2], [-6.6, 9.4], [-4.6, 12.8]], [[-13, 4.6], [-13.4, 0], [-12.8, -4]]],
  exits: [{ s: 1, z: 4.6, to: 'hutan', at: [-28.4, 13.4] }], start: [20.4, 5.4], bells: [[17, -4.6, .72], [-4.6, 13.6, 1], [-12.8, -5.2, 1.35]],
  bare: [[17, -4.2, 1.4], [-4.6, 13.2, 1.4], [-12.8, -4.6, 1.7], [18.8, 8.2, 1.2], [-19.4, 4, 4.4], [7.6, 2.4, 1.2]],
  keep: [[17, -4, 3.4], [-4.6, 13, 3.4], [-12.8, -4.4, 3.8], [18.8, 8, 3.2], [-19.4, 4, 6.8], [7.6, 2.4, 2.6], [2, 5, 3.2], [17.6, 13.2, 2], [-20.4, 12.6, 2], [-20.6, -4.2, 2], [14.6, 7.4, 1.8], [-4.4, 8.4, 1.8], [-9.6, 2, 1.8]],
  packs: [{ x: 16.2, z: -1.6, of: ['prowler', 'spitter'] }, { x: 8.2, z: 3, of: ['prowler', 'beetle', 'prowler'], when: () => !state.f.sura, once: 'penculik' }, { x: 16, z: 12.6, of: ['beetle', 'spitter', 'beetle'] }, { x: -5.4, z: 10.6, of: ['spitter', 'spitter', 'prowler'] }, { x: -12.6, z: -1.6, of: ['golem', 'spitter'] }, { x: -19.4, z: 4, of: ['golem'], when: () => state.f.sura && !state.f.lidah, elite: 'rawa' }, { x: -17.6, z: 12.4, of: ['golem', 'beetle'] }],
  wild: 3.3, chests: [[17.6, 13.4], [-20.4, 12.8], [-16.4, -5.6]], lore: [[14.6, 7.4], [-4.4, 8.4], [-9.6, 2]],
};
function bell(S, x, z, k) { const g = lonceng(S, x, z + .1, k); blocks(S, [[x - .95 * k, z + .1, .36, .5], [x + .95 * k, z + .1, .36, .5]]); return { x, z, k, g, l: lampLight(S, x, 1.9 * k, z + .9, '#7fffd8', 0, 7), t: 9 }; }
function buildRawa(S) {
  caps(); terrain(S); const B = A.stream, bx = streamX(B.b);
  for (let i = 0; i < 13; i++) { const u = i / 12 * 2 - 1; box(S, bx + u * 2.3, .1 + (1 - u * u) * .2, B.b, .36, .12, 2.1 + (i % 3) * .1, M_.wood, { rz: -u * .17, v: 1 }); } for (const s of [-1, 1]) for (const u of [-1, 0, 1]) { box(S, bx + u * 2.2, .55 + (1 - u * u) * .2, B.b + s * 1.12, .2, 1.2, .2, M_.wood, { v: 1 }); }
  // sunken planks where the ground is soft
  for (const [x, z, n, a] of [[20.6, 4.7, 5, 0], [9.4, 5, 5, 0], [-3, 5.1, 4, 0], [-9.4, 5, 4, 0], [14, 2, 4, 1.35], [-6.4, 8, 4, 1.5], [-13.2, 1.6, 4, 1.5]]) for (let i = 0; i < n; i++) { const k = (i - (n - 1) / 2) * .46; box(S, x + Math.cos(a) * k, .06, z + Math.sin(a) * k, .38, .07, 1.5 + (i % 2) * .22, M_.wood, { v: 1, ry: -a + (dr() - .5) * .1 }); }
  const bells = A.bells.map(b => bell(S, ...b));
  { const x = 18.8, z = 8.4; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; boulder(S, x + Math.cos(a) * .5, -.03, z + Math.sin(a) * .4, .14, i + 3); } const f = flame(); f.position.set(x, .68, z + .05); f.rotation.x = -.25; S.add(f); S.userData.fire = lampLight(S, x, .9, z + .3, '#ff8a35', 7, 6); put(S, tube([[x + 1.2, .2, z + .5], [x + 1.6, .24, z], [x + 1.9, .2, z - .5]], [.24, .25, .22], 9, { rough: .15 }), M_.bark); SOLID.push([x, z, .8, .6]); }
  // the hollow of the marsh golem: a ring of drowned stones, one great dead tree over the last bell
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; if (Math.cos(a) > .8) continue; const x = -19.4 + Math.cos(a) * 5.2, z = 4 + Math.sin(a) * 4.4; stoneAt(S, x, z, .55 + dr() * .5, i); if (i % 3 === 0) shroom(S, x + .6, z + .5, .5 + dr() * .5, i % 2 ? 0 : 1); }
  put(S, tube([[-15.6, -.3, -6.6], [-15.2, 2.2, -6.7], [-13.6, 4.6, -6.6], [-10.8, 5.6, -6.2], [-8.6, 5, -5.8]], [1.1, .8, .55, .32, .1], 12, { flute: .08, rough: .25, n: 24 }), M_.bark); put(S, tube([[-14.8, 3, -6.7], [-16.6, 5, -6.9], [-18.6, 5.8, -6.6]], [.5, .3, .08], 9, { rough: .3 }), M_.bark); SOLID.push([-15.5, -6.6, 1.3, 1.1]);
  const jerat = new D3.Group(); for (let i = 0; i < 4; i++) { const m = new D3.Mesh(new D3.TorusGeometry(.42 - i * .04, .06, 5, 14), M_.bark); m.rotation.x = Math.PI / 2 + (i % 2 ? .3 : -.25); m.position.set(0, .3 + i * .38, .02); jerat.add(m); } jerat.position.set(7.6, 0, 2.42);
  // tall mushrooms like towers, light under their hats
  for (const [x, z, h, c] of [[21.6, -4.8, 4.2, 0], [13, -5.4, 3.1, 1], [5.6, -4.8, 4.8, 0], [-2.6, -5.4, 3.6, 1], [-9.8, -5.2, 3, 0], [-21.8, -.8, 3.7, 0], [22.4, 11.4, 3, 1], [7, 9, 2.4, 0], [-9.8, 13.6, 2.6, 2], [-22.4, 9.6, 2.9, 1], [3.4, 12.6, 2, 2]]) { shroom(S, x, z, h, c); shroom(S, x + .9, z + .5, h * .4, c); if (h > 3.4) lampLight(S, x, h * .7, z + 1, '#5fffe0', 5, 6); }
  for (const [x, z, r] of [[17.6, -6.6, 1], [-18.6, -6.4, .9], [10.6, 1, .75], [-1.8, 1.4, .8]]) giant(S, x, z, r, 10); for (const x of [-23, -13.4, -4, 8.4, 24]) giant(S, x + dr(), A.z0 - 2.4 - dr() * .8, .8 + dr() * .4, 11);
  const DROWN = pal(['#0b211f', '#123a36', '#1c5449', '#2f735a', '#549470', '#8fbf8c']); rimWood(S, [DROWN, LEAFK, DROWN, LEAFV]); for (const [i, [x, z]] of scatter(20, 3).entries()) tree(S, x, z, 2.6 + dr() * 1.3, [DROWN, LEAFK, LEAFV][i % 3]); for (const [x, z] of scatter(16, 1.7)) stoneAt(S, x, z, .3 + dr() * .5, x * 5 | 0); for (const [i, [x, z]] of scatter(26, 1.5).entries()) for (let k = 0; k < 3; k++) shroom(S, x + (k - 1) * .42, z + (k % 2) * .34, [.55, 1.05, .42][k] * (.8 + dr() * .5), i % 3);
  for (const [x, z] of scatter(16, 1.7)) { const q = .5 + dr() * .35; foliage(S, [[x, q * .5, z, q * 1.2, q * .75, q * .8]], dr() < .6 ? DROWN : LEAFV, 46, .5); SOLID.push([x, z, q, q * .6]); }
  for (const [x, z, a] of [[6.6, -.4, .3], [-9.4, 8.2, -.5], [20.4, 1.4, .8]]) { const c = Math.cos(a) * 1.4, s = Math.sin(a); if (waterD(x, z) < 1.7) continue; put(S, tube([[x - c, .3, z - s], [x, .36, z], [x + c, .28, z + s]], [.36, .38, .32], 10, { rough: .2 }), M_.bark); shroom(S, x + c * .2, z + .45, .5, 1); for (const k of [-.7, 0, .7]) SOLID.push([x + c * k, z + s * k, .6, .5]); }
  // lily pads and their lights on the water
  const pad = new D3.MeshLambertMaterial({ color: '#4f8f56', emissive: '#12352a' }), bud = glowM('#8dffe0', 1.3); for (const p of A.ponds) for (let i = 0; i < 9; i++) { const a = dr() * 6.283, r = Math.sqrt(dr()) * .78, x = p.x + Math.cos(a) * r * p.rx, z = p.z + Math.sin(a) * r * p.rz, q = put(S, new D3.CircleGeometry(.2 + dr() * .16, 9, .3, 5.7), pad, 0); q.rotation.x = -Math.PI / 2; q.position.set(x, -.52, z); if (i % 3 === 0) { const b = put(S, new D3.OctahedronGeometry(.08), bud, 0); b.position.set(x, -.42, z); } }
  flowers(S, [...Array(24)].map(() => [(dr() * 2 - 1) * A.w, A.z0 + dr() * (A.z1 - A.z0), 1.1 + dr(), 20]), ['#a8ffe4', '#d9b8ff']); foliage(S, [...Array(30)].map(() => hid((dr() * 2 - 1) * A.w, A.z0 + dr() * (A.z1 - A.z0), 1.1 + dr() * .9)), LEAFK, 13, .8, { hid: 1 });
  const f = finds(S); flush(S); return Object.assign(f, { bells, jerat });
}

// PROTOTYPE - NOT FOR PRODUCTION
'use strict';
// The second armour of both jobs, the Ksatria Bara with a helm that opens while he strolls and closes when danger comes, the Paladin with his always closed:
// the Paladin's spear and tower shield (assets/zirah3.js), and the heavy armour of the Ksatria Bara, which glows with his embers (assets/bara3.js).
// It is won in chapter 3 (zirahmisi.js), and its pictures are fetched then (benteng.js). coba.html?zirah3 puts it on right away.
const zirah3 = () => !!SH[ksatria() ? 'bara3' : 'zirah3'] && !!(state.f.zirah3 && !state.f.zlepas || Q.has('zirah3')), tank3 = () => ksatria() && zirah3(), leher = () => ksatria() ? LEHER_BARA : LEHER;
const wajah3 = n => ksatria() ? 'bwajah' + n : 'zwajah1'; // the Paladin's helm stays closed
const HELM = { v: 0, aman: 99, ke: 0, fig: null, api: null, a: 0, kaki: 0 }, GENTING = new Set(['strike', 'skill', 'cast', 'hurt', 'dodge', 'plunge', 'berat', 'tepis']); // v: 0 open to 3 closed; a: how far the embers have come out, 0 to 3
function helmStep(dt) {
  if (!zirah3()) return; if (!ksatria()) { HELM.v = HELM.ke = 3; HELM.aman = 0; return; } const bahaya = scene === 'play' && (state.fight || state.bossOn || SERBU || H.gt > 0 || GENTING.has(H.act)); HELM.aman = bahaya ? 0 : HELM.aman + dt;
  const ke = scene === 'talk' || HELM.aman > tune.helm_buka ? 0 : 3; if (ke !== HELM.ke) { HELM.ke = ke; sfx(ke ? 'helm_tutup' : 'helm_buka'); burst(H.x, 2.35 + H.y, H.z + .1, ke ? 5 : 9, '#d8e2e6', .7, { g: -.6, l: .7, s: 5 }); } // steam from the collar
  const d = dt * 3 / tune.helm_laju; HELM.v = ke > HELM.v ? Math.min(ke, HELM.v + d) : Math.max(ke, HELM.v - d); if (tank3()) tankStep(dt);
}
function tankStep(dt) { // the great armour: steam when cold, glowing gaps when warm, a fire around him when hot
  const to = H.bara > 0 ? 1 + baraT() : 0, was = Math.floor(HELM.a + .01); HELM.a += Math.sign(to - HELM.a) * Math.min(Math.abs(to - HELM.a), dt * 2.4);
  if (Math.floor(HELM.a + .01) > was && was > 0) { sfx('helm_buka'); for (const s of [-1, 1]) burst(H.x + s * .5, 1.75 + H.y, H.z + .1, 7, '#ffd9b0', 1.5, { g: -.8, l: .6, s: 6 }); } // the plates move apart
  if (HELM.a < .5 && vr() < dt * 1.1) burst(H.x + (vr() < .5 ? -.45 : .45), 1.9 + H.y, H.z + .1, 3, '#c9d2d6', .45, { g: -.7, l: .9, s: 5 });
  const k = Math.floor((H.ph || 0) * 3 / 6); if (H.ph && k !== HELM.kaki && !H.act) { pukulKaki(); } HELM.kaki = k;
}
function pukulKaki() { sfx('kaki_berat'); shake = Math.max(shake, tune.tank_getar * (H.run ? 1.7 : 1)); burst(H.x + H.right * .15, .06 + H.y, H.z + .12, H.run ? 5 : 3, '#a89878', .9, { up: .9, l: .4, s: 5 }); }
const besar3 = n => ksatria() || !zirah3() ? 1 : n.includes('_jalan') ? tune.jalan3 : n.includes('_lari') ? tune.lari3 : /diam|jurus|kegiatan(0|1|3|8|9|10|12)$/.test(n) ? tune.diam3 : 1; // his pictures come from sheets of different size: this brings them to one height, that of the people around him
const besarKepala = n => ksatria() ? 1 : tune.kepala3 / (leher()[n][2] || 1) / besar3(n); // his head is as large as the heads of the people around him, in every pose: where it was drawn on the body, a larger one (kb_) lies over it
const naikHelm = (n, k, K) => SHEETS[badan()]['kb_' + n] ? 0 : (k[3] - k[5]) * (K - 1); // a larger head grows upward, so that the neck guard stays in sight
const helmKe = (n, v = ksatria() ? Math.round(HELM.v) : 3) => SHEETS[badan()]['kb_' + n] || SHEETS[badan()]['helm_' + (n.startsWith('b') ? 'belakang' : 'depan') + (n.includes('lari') ? '_lari' : '_jalan') + v];
function helmDraw(n, y, ground) { // his head is a picture of its own on every quiet pose
  const at = zirah3() && leher()[n]; apiDraw(n, at, y); let G = HELM.fig; if (!at) { if (G) G.hide(); return; } if (!G) { G = HELM.fig = new Figure(SC, SH[badan()]); G.mx = HERO.mx; G.u = HERO.u; G.naik.value = .08; } // the head lies before the neck, however tall the spear makes his picture
  if (G.m.map !== HERO.m.map) { G.m.map = G.m.emissiveMap = G.c.material.map = HERO.m.map; G.m.needsUpdate = G.c.material.needsUpdate = true; } G.w = HERO.w; G.h = HERO.h; G.m.emissive.copy(HERO.m.emissive); G.m.emissiveIntensity = HERO.m.emissiveIntensity;
  const k = helmKe(n), [a, b, w, h, px, py] = k, K = besarKepala(n); G.big = HERO.big * K; G.b = { k: [a, b, w, h, px - at[0] / K, py - (at[1] - naikHelm(n, k, K)) / K] }; G.show('k', H.x, y, H.z + .012, H.right < 0 !== !!kidal(n), ground); G.o.visible = false;
}
// ---- the embers of the great armour: light in the gaps of the plates, flames around his outline, and Kiru's shape behind him ---------------
const API_V = 'varying vec2 p;varying float t;void main(){p=uv;vec3 f=modelMatrix[3].xyz;vec4 m=viewMatrix*vec4(f,1.);m.xy+=position.xy;t=position.y;gl_Position=projectionMatrix*m;vec4 s=projectionMatrix*viewMatrix*vec4(f+vec3(0.,position.y,.12),1.);gl_Position.z=s.z/s.w*gl_Position.w;}';
const API_F = `uniform sampler2D m;uniform vec2 ms;uniform vec4 b,c;uniform vec2 o;uniform float T,k,j;varying vec2 p;varying float t;
float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.9,78.2)),dot(i+vec2(1.,0.),vec2(12.9,78.2)),dot(i+vec2(0.,1.),vec2(12.9,78.2)),dot(i+1.,vec2(12.9,78.2))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
float kena(vec4 r,vec2 q){return q.x<0.||q.y<0.||q.x>=r.z||q.y>=r.w?0.:step(.5,texture2D(m,vec2(r.x+q.x+.5,ms.y-r.y-q.y-.5)/ms).a);}
float ada(vec2 q){return c.z>0.?max(kena(b,q),kena(c,q-o)):kena(b,q);}
void main(){vec2 q=floor(p/2.)*2.;
if(j>.5){float a=ada(q);if(a<.5)discard;float e=1.-min(min(ada(q+vec2(3.,0.)),ada(q-vec2(3.,0.))),min(ada(q+vec2(0.,3.)),ada(q-vec2(0.,3.))));float w=.6+.4*n(vec2(q.x*.05,q.y*.05+T*2.));gl_FragColor=vec4(mix(vec3(1.,.2,.03),vec3(1.7,.8,.2),e),min(.9,(.3+.6*e)*w*k*smoothstep(.1,.6,1.-q.y/b.w)));return;}
float a=0.,g=5.+7.*k;for(int i=0;i<10;i++){float f=float(i)/9.,s=(n(vec2(q.x*.08+float(i)*.6,q.y*.05+T*(3.+f)))-.5)*(5.+16.*f);float h=ada(floor(q+vec2(s,g*f*2.3)));h=max(h,(1.-f)*max(ada(q+vec2(g*f*.6,s*.3)),ada(q-vec2(g*f*.6,s*.3))));a=max(a,h*(1.15-f*.75-f*1.1*n(vec2(q.x*.13,q.y*.045+T*5.))));}
a*=k>1.5?1.:mix(smoothstep(.72,1.02,q.y/b.w),1.,clamp(k-.6,0.,1.));float z=floor(min(a,1.)*5.)/5.;if(z<.2)discard;
gl_FragColor=vec4(mix(vec3(.95,.13,.02),vec3(2.1,1.25,.35),z*z),z*(.4+.17*k));}`;
const QUAD_ = 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
class Nyala { // one flat figure of light in the shape of a picture of a sheet; j: 0 flames around it, 1 a ghost of it
  constructor(S, j) { const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.BufferAttribute(new Float32Array(12), 3)); g.setAttribute('uv', new D3.BufferAttribute(new Float32Array(8), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); const v = () => new D3.Vector4(); this.v = { m: { value: null }, ms: { value: new D3.Vector2() }, b: { value: v() }, c: { value: v() }, o: { value: new D3.Vector2() }, T: { value: 0 }, k: { value: 0 }, j: { value: j } }; this.a = new D3.Mesh(g, new D3.ShaderMaterial({ vertexShader: API_V, fragmentShader: API_F, uniforms: this.v, transparent: true, depthWrite: false, side: D3.DoubleSide })); this.a.frustumCulled = false; this.a.visible = false; S.add(this.a); }
  show(map, W_, H_, b, c, x, y, z, flip, k, mx, size = 1) { const u = this.v, M = 26, [bx, by, w, h, px, py] = b, s = flip ? -1 : 1, D = PPU / size, P = [[-M, h + 4], [w + M, h + 4], [w + M, -M * 1.6], [-M, -M * 1.6]], q = this.a.geometry.attributes; u.m.value = map; u.ms.value.set(W_, H_); u.b.value.set(bx, by, w, h); if (c) { u.c.value.set(c[0], c[1], c[2], c[3]); u.o.value.set(c[4], c[5]); } else u.c.value.set(0, 0, 0, 0); u.T.value = clock % 600; u.k.value = k; P.forEach(([i, j], n) => { const up = (py - j) / D * (1 + (mx ? mx.q : 0)); q.position.setXYZ(n, (i - px) / D * s * (1 - (mx ? mx.q * .6 : 0)) + up * (mx ? mx.l : 0), up, 0); q.uv.setXY(n, i, j); }); q.position.needsUpdate = q.uv.needsUpdate = true; this.a.position.set(x, y, z); this.a.visible = true; }
}
function apiDraw(n, at, y) {
  let A_ = HELM.api; const a = HELM.a; if (!tank3() || a < .02) { if (A_) { A_.api.a.visible = A_.roh.a.visible = A_.tanah.visible = false; A_.celah.hide(); } return; }
  if (!A_) { A_ = HELM.api = { api: new Nyala(SC, 0), roh: new Nyala(SC, 1), celah: new Figure(SC, SH.bara3) }; const G = A_.celah; G.mx = HERO.mx; G.u = HERO.u; G.m.color.set('#000000');
    const T = A_.tanah = new D3.Mesh(new D3.PlaneGeometry(1, 1), new D3.ShaderMaterial({ vertexShader: QUAD_, fragmentShader: 'varying vec2 v;uniform float k;void main(){float d=length(floor(v*44.+.5)/44.-.5)*2.;gl_FragColor=vec4(vec3(1.,.42,.1)*k*pow(max(0.,1.-d),1.6),1.);}', uniforms: { k: { value: 0 } }, transparent: true, depthWrite: false, blending: D3.AdditiveBlending })); T.rotation.x = -Math.PI / 2; T.scale.set(4.2, 3, 1); SC.add(T); } // the lit ground
  { const T = A_.tanah; T.visible = a > 1; T.material.uniforms.k.value = Math.min(2, a - 1) * .3 * (.85 + .15 * Math.sin(clock * 7)); T.position.set(H.x, .05 + y - H.y, H.z); }
  const S = SHEETS.bara3, b = S[n], k = at && helmKe(n), flip = H.right < 0, map = HERO.m.map; A_.api.show(map, HERO.w, HERO.h, b, k && [k[0], k[1], k[2], k[3], b[4] + at[0] - k[4], b[5] + at[1] - k[5]], H.x, y, H.z - .1, flip, a, HERO.mx);
  const r = Math.max(0, a - 2); if (r > 0) { const K = SHEETS.kiru.kiru_gigit10; A_.roh.show(SH.kiru.map, SH.kiru.w, SH.kiru.h, K, null, H.x - H.right * .35, y + .3 + .05 * Math.sin(clock * 1.7), H.z - .3, flip, r * tune.tank_roh, null, 1.45); } else A_.roh.a.visible = false;
  const G = A_.celah, own = at && /^depan_(diam|jalan)/.test(n); if (!own) { G.hide(); return; } if (G.m.map !== map) { G.m.map = G.m.emissiveMap = map; G.m.needsUpdate = true; } G.w = HERO.w; G.h = HERO.h; const q = S.nyala_depan; G.b = { k: [q[0], q[1], q[2], q[3], q[4] - at[0], q[5] - at[1]] }; G.show('k', H.x, y, H.z + .016, flip, 0); G.o.visible = G.c.visible = false; G.m.emissive.set('#ffffff'); G.m.emissiveIntensity = Math.min(1.5, .35 + a * .42) * (.86 + .14 * Math.sin(clock * 5)); G.a.visible = a > .3;
}
// On flat drawings of the sheet the head has to be put on as well
const KEPALA_ = {}; function kepala(q, x, y, X, Y, k) { const s = badan(), L = leher(), N = KEPALA_[s] || (KEPALA_[s] = new Map(Object.keys(L).map(n => [SHEETS[s][n].slice(0, 2).join(), n]))), n = N.get(x + ',' + y); if (!n) return; const B = SHEETS[s][n], f = helmKe(n, ksatria() && scene === 'menu' ? 0 : 3), [a, b, w, h, px, py] = f, [dx, dy] = L[n], K = besarKepala(n); q.drawImage(SH[s].im, a, b, w, h, X + (B[4] + dx - px * K) * k, Y + (B[5] + dy - naikHelm(n, f, K) - py * K) * k, w * k * K, h * k * K); }

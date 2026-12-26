// PROTOTYPE - NOT FOR PRODUCTION
// The stage: pixel figures standing in the lit world, and the lens (soft depth, glow, light shafts, grade).
'use strict';
const SUNV = { value: SUN.clone() };
function sheetTex(img) { const t = new D3.Texture(img); t.magFilter = t.minFilter = D3.LinearFilter; t.generateMipmaps = false; t.colorSpace = D3.SRGBColorSpace; t.needsUpdate = true; return t; }
const RIM = { value: new D3.Vector3() }; // the bright edge on the side of the light
// Six shafts of light, each with a life of its own: one swells slowly, leans a little, fades, and comes back in another place.
function sinarMasuk(L, t, as) {
  const lebar = Math.atan2(as * .92, .72); L.forEach((s, i) => { const lama = 13 + i * 2.7, p = t / lama + i * .61, n = Math.floor(p), f = p - n, r = k => { const v = Math.sin(n * 12.9 + i * 78.2 + k * 37.7) * 43758.5; return v - Math.floor(v); }; s.x = (i + r(1)) / 6 * lebar + (f - .5) * .07 * (r(2) - .5) * 2 + Math.sin(t * .11 + i * 2) * .012; s.y = .025 + r(3) * .06; s.z = Math.sin(Math.PI * f) ** 2 * (.55 + r(4) * .55); });
}
class Figure { // one drawn figure: faces the lens, takes sun and lamp light, throws its own shadow
  constructor(S, sheet) {
    this.mx = { l: 0, lv: 0, q: 0, qv: 0 }; this.b = sheet.b; this.w = sheet.w; this.h = sheet.h; const map = sheet.map, geo = () => { const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.BufferAttribute(new Float32Array(12), 3)); g.setAttribute('uv', new D3.BufferAttribute(new Float32Array(8), 2)); const n = new D3.Vector3(-.42, .72, .3).normalize(); g.setAttribute('normal', new D3.BufferAttribute(new Float32Array([...Array(4)].flatMap(() => [n.x, n.y, n.z])), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };
    this.u = { value: 0 }; this.naik = { value: 0 }; const m = this.m = new D3.MeshLambertMaterial({ map, alphaTest: .5, side: D3.DoubleSide, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: .3, color: '#c9d2dc' });
    m.onBeforeCompile = s => { s.uniforms.uSun = SUNV; s.vertexShader = 'uniform vec3 uSun;uniform float uL;\n' + s.vertexShader.replace('#include <project_vertex>', 'vec3 foot=modelMatrix[3].xyz; vec4 mvPosition=viewMatrix*vec4(foot,1.); mvPosition.xy+=position.xy; gl_Position=projectionMatrix*mvPosition; vec4 st=projectionMatrix*viewMatrix*vec4(foot+vec3(0.,max(position.y,0.),.12+uL),1.); gl_Position.z=st.z/st.w*gl_Position.w;').replace('#include <worldpos_vertex>', 'vec4 worldPosition=vec4(foot+vec3(0.,1.1,0.)+uSun*1.3,1.);'); s.uniforms.uD = this.u; s.uniforms.uL = this.naik; s.uniforms.uRim = RIM; s.fragmentShader = 'uniform float uD;uniform vec3 uRim;\n' + s.fragmentShader.replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\nif(uD>0.&&fract(sin(dot(floor(vMapUv*vec2(1024.,440.)),vec2(12.9,78.2)))*43758.5)<uD)discard;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*smoothstep(.2,.5,min(diffuseColor.g,diffuseColor.b)-diffuseColor.r*1.3)*1.5;\n{vec2 e=1./vec2(textureSize(map,0)),q=vec2(-sign(dFdx(vMapUv.x)),sign(dFdy(vMapUv.y)))*e;float r=1.-step(.5,texture2D(map,vMapUv+q*vec2(1.6,1.6)).a);r=max(r,.45*(1.-step(.5,texture2D(map,vMapUv+q*vec2(3.2,2.6)).a)));totalEmissiveRadiance+=(diffuseColor.rgb*1.6+.12)*uRim*r;}').replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;'); };
    this.a = new D3.Mesh(geo(), m); this.a.receiveShadow = true; this.a.frustumCulled = false; this.c = new D3.Mesh(geo(), new D3.MeshBasicMaterial({ map, alphaTest: .5, side: D3.DoubleSide, colorWrite: false, depthWrite: false })); this.c.castShadow = true; this.c.frustumCulled = false; this.c.rotation.y = Math.atan2(SUN.x, SUN.z);
    this.o = new D3.Mesh(new D3.CircleGeometry(1, 20), new D3.MeshBasicMaterial({ color: '#0a1210', transparent: true, opacity: .42, depthWrite: false })); this.o.rotation.x = -Math.PI / 2; this.o.scale.set(.72, .36, 1); S.add(this.a, this.c, this.o); this.all = [this.a, this.c, this.o];
  }
  // Body language on springs: lean (world x per height) and stretch (+) or squash (-), feet planted
  move(lean, sq, dt) { const m = this.mx; if (!dt) { m.l = lean; m.q = sq; m.lv = m.qv = 0; return; } const h = Math.min(dt, .05) / 4; for (let i = 0; i < 4; i++) { m.lv += ((lean - m.l) * 270 - m.lv * 19) * h; m.l += m.lv * h; m.qv += ((sq - m.q) * 340 - m.qv * 16) * h; m.q += m.qv * h; } }
  kick(l, q) { this.mx.lv += l; this.mx.qv += q; }
  hide() { for (const q of this.all) q.visible = false; }
  glow(k, c = '#ffffff') { this.m.emissive.set(c); this.m.emissiveIntensity = .3 + k; }
  show(name, x, y, z, flip, ground = 0, wide = .72) {
    this.o.scale.set(wide, wide * .5, 1);
    const [bx, by, w, h, px, py] = this.b[name], s = flip ? -1 : 1, D = PPU / (this.big || 1), l = -px / D * s, r = (w - px) / D * s, t = py / D, b = (py - h) / D, P = [l, b, 0, r, b, 0, r, t, 0, l, t, 0], u0 = bx / this.w, u1 = (bx + w) / this.w, v1 = 1 - by / this.h, v0 = 1 - (by + h) / this.h, U = [u0, v0, u1, v0, u1, v1, u0, v1];
    for (let i = 0, { l: L, q: K } = this.mx; i < 12; i += 3) { const up = P[i + 1] * (1 + K); P[i] = P[i] * (1 - K * .6) + up * L; P[i + 1] = up; }
    for (const q of [this.a, this.c]) { q.geometry.attributes.position.array.set(P); q.geometry.attributes.uv.array.set(U); q.geometry.attributes.position.needsUpdate = q.geometry.attributes.uv.needsUpdate = true; q.position.set(x, y, z); } this.o.position.set(x + .05, ground + .03, z - .02); for (const q of this.all) q.visible = true;
  }
}
const QUAD = 'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
class Lens {
  constructor(R) { this.R = R; this.q = new D3.Mesh(new D3.PlaneGeometry(2, 2)); this.q.frustumCulled = false; this.s = new D3.Scene(); this.s.add(this.q); this.c = new D3.Camera(); const M = (f, u) => new D3.ShaderMaterial({ vertexShader: QUAD, fragmentShader: 'varying vec2 v;\n' + f, uniforms: u, depthTest: false, depthWrite: false }), V = v => ({ value: v });
    this.copy = M('uniform sampler2D t;uniform vec2 p;uniform float k;void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,mod(float(i),2.)<1.?-1.:1.);c+=min(max(texture2D(t,v+o*p),vec4(0.)),vec4(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=k>0.?vec4(c.rgb*smoothstep(k,k+.9,l),1.):c;}', { t: V(null), p: V(new D3.Vector2()), k: V(0) });
    const RATA = `uniform float n,f,fo,tj;uniform mat4 iv;float jauh(float r){float d=r*2.-1.;return 2.*n*f/(f+n-d*(f-n))-fo;}
float lantai(vec2 u){vec4 a=iv*vec4(u*2.-1.,-1.,1.),b=iv*vec4(u*2.-1.,1.,1.);float p=a.y/a.w,q=b.y/b.w;return q>=p-.001?f:min(f,n+(f-n)*-p/(q-p))-fo;}
float satu(float k){return max(smoothstep(3.4,13.,k),smoothstep(3.1,8.,-k));}
float buram(vec2 u,float r){return clamp(max(min(satu(lantai(u)),satu(jauh(r))),smoothstep(.30,.0,u.y)*.55+smoothstep(.80,1.05,u.y)*.5),0.,1.)*tj;}
`; // how blurred: by the ground at that height on the screen, so a thing and what stands around it always match; what is as near as the hero stays sharp
    // what is blurred is gathered by how blurred it is, so a sharp figure leaves no smear beside itself
    this.pilih = M('uniform sampler2D t,z;uniform vec2 p;' + RATA + 'void main(){vec4 c=vec4(0.);for(int i=0;i<4;i++){vec2 o=v+vec2(i<2?-1.:1.,mod(float(i),2.)<1.?-1.:1.)*p;float w=buram(o,texture2D(z,o).r)+.004;c+=vec4(min(max(texture2D(t,o).rgb,vec3(0.)),vec3(6.))*w,w);}gl_FragColor=c*.25;}', { t: V(null), z: V(null), p: V(new D3.Vector2()), n: V(1), f: V(1), fo: V(20), tj: V(1), iv: V(new D3.Matrix4()) });
    this.blur = M('uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,v)*.2;float w=.2;for(int i=1;i<7;i++){float f=float(i),g=.2*exp(-f*f/14.);c+=(texture2D(t,v+d*f)+texture2D(t,v-d*f))*g;w+=2.*g;}gl_FragColor=c/w;}', { t: V(null), d: V(new D3.Vector2()) });
    this.mix = M(RATA + `uniform sampler2D t,b1,b2,g1,g2,z;uniform float tm,as;uniform vec2 pan;uniform vec3 hz,sf;uniform vec3 sn[6];uniform float kt,fg,dk,fl,ck,cw;uniform vec4 sh;uniform vec3 sp;
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float dist(vec2 u){float d=texture2D(z,u).r*2.-1.;return 2.*n*f/(f+n-d*(f-n));}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);} float ns(float x){float i=floor(x),r=fract(x);r=r*r*(3.-2.*r);return mix(h(vec2(i,1.)),h(vec2(i+1.,1.)),r);}
vec2 bend(){if(sh.w<=0.)return v;vec2 q=(v-sh.xy)*vec2(as,1.);float l=length(q)+.0001,b=(l-sh.z)*17.;return v-q/l*vec2(1./as,1.)*sh.w*exp(-b*b);}
vec2 vv;
#define v vv
void main(){vv=bend();float d=dist(v),k=d-fo;vec3 c=max(texture2D(t,v).rgb,vec3(0.));
#ifndef RINGAN
float coc=buram(v,texture2D(z,v).r);vec4 q1=texture2D(b1,v),q2=texture2D(b2,v);vec3 s1=q1.rgb/max(q1.a,.001),s2=q2.rgb/max(q2.a,.001);c=mix(c,s1,smoothstep(.0,.45,coc));c=mix(c,s2,smoothstep(.4,1.,coc));
#endif
c=mix(c,hz,smoothstep(7.,24.,k)*(.5+fg*.3));
vec4 w=iv*vec4(v*2.-1.,texture2D(z,v).r*2.-1.,1.);vec3 p=w.xyz/w.w;if(ck>0.){vec2 m=(p.xz+vec2(p.y*.7,p.y*.3))*.085+vec2(cw*.045,cw*.017);
#ifdef RINGAN
float q=nz(m);
#else
float q=nz(m)*.68+nz(m*2.7+3.)*.32;
#endif
c*=mix(vec3(1.),mix(vec3(.4,.5,.74),vec3(1.22,1.14,1.),smoothstep(.36,.62,q)),ck*(1.-dk));}
{float r=length((p.xz-sp.xy)*vec2(.8,1.));c*=mix(vec3(1.),vec3(.62,.68,.86),ck*.8*smoothstep(4.,13.,r));if(dk>0.)c*=mix(vec3(1.),vec3(.3,.36,.62),dk*smoothstep(sp.z*.7,sp.z*2.6,r));}
if(fg>0.){vec2 m=p.xz*.17+vec2(tm*.045,tm*.02);
#ifdef RINGAN
float q=nz(m)*.65+nz(m*2.3-tm*.03)*.35;
#else
float q=nz(m)*.55+nz(m*2.3-tm*.03)*.3+nz(m*5.1+tm*.04)*.15;
#endif
float b=exp(-max(p.y,0.)*.75)*mix(kt,1.,smoothstep(.34,.74,q))*(.45+.55*smoothstep(2.,9.,length(p.xz-pan)));c=mix(c,hz*1.7+vec3(.01,.03,.03),clamp(b*fg*.72,0.,.8));}
#ifdef RINGAN
c+=texture2D(g1,v).rgb*(.72+fl*1.3+dk*.25);
#else
c+=texture2D(g1,v).rgb*(.36+fl*.4)+texture2D(g2,v).rgb*(.46+fl*1.1+dk*.3);
#endif
vec2 q=(v-vec2(-.05,1.25))*vec2(as,1.);float a=atan(q.x,-q.y);float ry=0.;for(int i=0;i<6;i++){float d=(a-sn[i].x)/sn[i].y;ry+=exp(-d*d)*sn[i].z;}ry=min(ry,1.1)*(.8+.2*ns(a*46.+tm*.22))*smoothstep(2.3,.3,length(q));c+=sf*ry*.23*(1.-dk*.55);
c*=.98;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.06);c+=vec3(-.01,.014,.03)*(1.-smoothstep(0.,.4,l));c*=mix(vec3(1.),vec3(1.05,1.,.9),smoothstep(.25,.8,l));
vec2 e=(v-.5)*vec2(1.05,1.);c*=1.-smoothstep(.34,.86,length(e))*(.66+dk*.2);c=pow(max(c,0.),vec3(1./2.2));c+=(h(v*913.+mod(tm,60.))-.5)*.012;gl_FragColor=vec4(c,1.);}`, { t: V(null), b1: V(null), b2: V(null), g1: V(null), g2: V(null), z: V(null), n: V(1), f: V(1), fo: V(20), tj: V(1), tm: V(0), as: V(1.78), pan: V(new D3.Vector2()), hz: V(new D3.Vector3(.31, .275, .17)), sf: V(new D3.Vector3(1, .74, .42)), sn: V([...Array(6)].map(() => new D3.Vector3(0, .1, 0))), kt: V(0), fg: V(0), dk: V(0), fl: V(0), ck: V(0), cw: V(0), sh: V(new D3.Vector4(.5, .5, 0, 0)), sp: V(new D3.Vector3()), iv: V(new D3.Matrix4()) });
    this.ringan = this.mix.clone(); this.ringan.uniforms = this.mix.uniforms; this.ringan.defines = { RINGAN: 1 }; } // the light version: no lens blur, simpler clouds, mist and glow
  size(w, h) { for (const k in this.r || {}) this.r[k].dispose(); const T = (d, o = {}) => new D3.WebGLRenderTarget(Math.max(2, w / d | 0), Math.max(2, h / d | 0), Object.assign({ type: D3.HalfFloatType, minFilter: D3.LinearFilter, magFilter: D3.LinearFilter, depthBuffer: false }, o)); const z = new D3.DepthTexture(w, h); this.r = { main: T(1, { depthBuffer: true, depthTexture: z }), a: T(2), a2: T(2), b: T(4), b2: T(4), g: T(4), g2: T(4), e: T(8), e2: T(8) }; this.w = w; this.h = h; }
  go(m, to) { this.q.material = m; this.R.setRenderTarget(to); this.R.render(this.s, this.c); }
  soft(src, a, b, sp, k = 0) { const c = this.copy.uniforms; c.t.value = src.texture; c.p.value.set(.5 / src.width, .5 / src.height).multiplyScalar(a.width < src.width ? src.width / a.width * .5 : 1); c.k.value = k; this.go(this.copy, a); this.haluskan(a, b, sp); }
  haluskan(a, b, sp) { const u = this.blur.uniforms; u.t.value = a.texture; u.d.value.set(sp / a.width, 0); this.go(this.blur, b); u.t.value = b.texture; u.d.value.set(0, sp / a.height); this.go(this.blur, a); }
  pungut(m, C, focus, a, b, sp) { const r = this.r, u = m.uniforms; u.iv.value.multiplyMatrices(C.matrixWorld, C.projectionMatrixInverse); u.t.value = r.main.texture; u.z.value = r.main.depthTexture; u.n.value = C.near; u.f.value = C.far; u.fo.value = focus; u.p.value.set(.25 / a.width, .25 / a.height); this.go(m, a); this.haluskan(a, b, sp); }
  render(S, C, focus, t) { const r = this.r, R = this.R, low = mutu.rendah; if (low) R.shadowMap.needsUpdate = !!((this.ke = (this.ke || 0) + 1) & 1); R.setRenderTarget(r.main); R.render(S, C); const q = this.h / 1080; if (!low) { this.pungut(this.pilih, C, focus, r.a, r.a2, .62 * q); this.soft(r.a, r.b, r.b2, 1.05 * q); } this.soft(r.main, r.g, r.g2, (low ? 1.7 : 1.1) * q, .95); if (!low) this.soft(r.g, r.e, r.e2, 1.6 * q); const u = this.mix.uniforms; u.t.value = r.main.texture; u.b1.value = r.a.texture; u.b2.value = r.b.texture; u.g1.value = r.g.texture; u.g2.value = r.e.texture; u.z.value = r.main.depthTexture; u.n.value = C.near; u.f.value = C.far; u.fo.value = focus; u.tm.value = t; sinarMasuk(u.sn.value, t, this.w / this.h); u.as.value = this.w / this.h; u.iv.value.multiplyMatrices(C.matrixWorld, C.projectionMatrixInverse); u.pan.value.set(this.at ? this.at.x : 0, this.at ? this.at.z : 0); this.go(low ? this.ringan : this.mix, null); }
}
function motes(S, n = 90) { // seeds and pollen that catch the sun
  const P = [], K = []; for (let i = 0; i < n; i++) { P.push(dr() * 26 - 13, dr() * 6, dr() * 16 - 10); K.push(dr() * 6.283, 1 + (dr() * 2 | 0), dr()); } const g = new D3.BufferGeometry(); g.setAttribute('position', new D3.Float32BufferAttribute(P, 3)); g.setAttribute('k', new D3.Float32BufferAttribute(K, 3)); const q = new D3.Points(g, new D3.ShaderMaterial({ uniforms: { uW: WIND, px: { value: 1 }, uC: { value: new D3.Vector2() }, uK: { value: new D3.Vector3(1.5, 1.2, .75) } }, transparent: true, depthWrite: false, vertexShader: 'attribute vec3 k;uniform float uW,px;uniform vec2 uC;varying float a;void main(){vec3 p=position;p.xz=uC+mod(p.xz-uC+vec2(13.,8.),vec2(26.,16.))-vec2(13.,8.);p.x+=sin(uW*k.y+k.x)*.7;p.y+=sin(uW+k.x*2.)*.5;p.z+=cos(uW*k.y+k.x)*.4;a=.35+.65*(.5+.5*sin(uW*2.+k.x*3.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=px*(2.+k.z*3.);}', fragmentShader: 'varying float a;uniform vec3 uK;void main(){vec2 u=abs(gl_PointCoord-.5);if(u.x+u.y>.55)discard;gl_FragColor=vec4(uK,a);}' })); q.frustumCulled = false; S.add(q); return q;
}

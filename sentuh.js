// PROTOTYPE - NOT FOR PRODUCTION
// Touch: grass and leaves make way for whoever walks through them and spring back, and everything
// hard stops the body where it really stands, read from the shape itself.
'use strict';
const CELL = .1, REACH = 14, TOUCH = { value: Array.from({ length: REACH }, () => new D3.Vector4(0, 0, 0, 0)) }, STIR = { value: 0 };
let MARK = [], rustled = 0, bumped = 0;
// ---- soft things: the cards of grass, flowers and leaves ---------------------------------------------
// Grass bows away from the feet; leaves are carried out of the body and shiver while it moves
const PART = leaf => `vec3 part=vec3(0.);if(ip.y>-.5&&ip.y<${leaf ? '2.7' : '.5'})for(int i=0;i<${REACH};i++){vec4 u=uT[i];if(u.w<=0.)continue;vec2 d=ip.xz-u.xy;float l=length(d)+.001;` + (leaf
  ? `float r=u.z*1.12,k=clamp((r-l)/r,0.,1.)*u.w*(1.-smoothstep(1.9,2.7,ip.y));part.xz+=d/l*k*r;part.y-=k*.12;float s=u.w*uS*(1.-smoothstep(r,r*1.9,l));part.x+=s*.05*sin(uW*22.+ip.x*9.+ip.y*7.);part.y+=s*.03*sin(uW*27.+ip.z*11.);}`
  : `float k=(1.-smoothstep(u.z*.3,u.z,l))*u.w;part.xz+=d/l*k*.52*uv.y;part.y-=k*.27*uv.y;}`);
function parting(s, leaf) {
  s.uniforms.uT = TOUCH; s.uniforms.uS = STIR;
  s.vertexShader = `uniform vec4 uT[${REACH}];uniform float uS;\n` + s.vertexShader.replace('#include <project_vertex>', PART(leaf) + '\nvec4 mvPosition=instanceMatrix*vec4(transformed,1.);mvPosition.xyz+=part;mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;');
}
const mark = (x, z, r, w = 1, l = .9) => { MARK.push({ x, z, r, w, l, t: 0 }); if (MARK.length > 6) MARK.shift(); };
function touching(dt) { // who is pressing on the green right now, and where it is still springing back
  const T = TOUCH.value, R = tune.sibak; let n = 0; const add = (x, z, r, w) => { if (n < REACH) T[n++].set(x, z, r, w); };
  add(H.x, H.z + .06, R, Math.max(0, 1 - H.y * 1.4)); if (state.f.kiru) add(PET.x, PET.z + .05, R * [.55, .7, 1][stage()] * (KIRU.big || 1), 1);
  for (const f of FOES) if (!f.dead && !(f.in > 0) && Math.abs(f.x - look.x) < 11 && n < REACH - MARK.length) add(f.x, f.z + .05, R * KIND[f.k].wide * 1.15, Math.max(0, 1 - (f.y || 0)));
  for (const m of MARK) { m.t += dt; const p = m.t / m.l; add(m.x, m.z, m.r, m.w * Math.exp(-p * 3) * (.72 + .28 * Math.cos(p * 15))); } MARK = MARK.filter(m => m.t < m.l);
  while (n < REACH) T[n++].w = 0; const v = Math.min(1, Math.hypot(H.vx, H.vz) / 3 + (H.act === 'strike' || H.act === 'dodge' ? .6 : 0)); STIR.value += (v - STIR.value) * Math.min(1, dt * 7);
}
// ---- hard things ----------------------------------------------------------------------------------
const cellAt = (B, x, z) => { const i = Math.round((x - B.x) / CELL), j = Math.round((z - B.z) / CELL); return i < 0 || j < 0 || i >= B.w || j >= B.h ? -1 : j * B.w + i; };
function shapes(G) { // where trunks, stones, walls and leaves stand at the height of a body
  const B = { x: -A.w - 2, z: A.z0 - 1, w: Math.ceil((A.w + 2) * 2 / CELL) + 1, h: Math.ceil((A.z1 - A.z0 + 2) / CELL) + 1 }, raw = new Uint8Array(B.w * B.h); B.leaf = new Uint8Array(B.w * B.h); B.stop = new Uint8Array(B.w * B.h); const high = new Uint8Array(B.w * B.h);
  const skip = new Set([A.out.egg, A.out.gate, A.out.relic, A.out.heart].filter(Boolean)), a = new D3.Vector3(), b = new D3.Vector3(), c = new D3.Vector3(), M = new D3.Matrix4();
  const walk = o => { if (skip.has(o) || o.userData.flat) return; for (const q of o.children) walk(q); if (!o.isMesh || Array.isArray(o.material) || o.material.isShaderMaterial) return; o.updateWorldMatrix(true, false);
    if (o.isInstancedMesh) { if (!o.material.leafy) return; for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); const y = M.elements[13]; if (y < .1 || y > 1.7) continue; for (let u = -2; u < 3; u++) for (let v = -2; v < 3; v++) { const k = cellAt(B, M.elements[12] + u * CELL, M.elements[14] + v * CELL); if (k >= 0 && B.leaf[k] < 9) B.leaf[k]++; } } return; }
    const P = o.geometry.attributes.position, I = o.geometry.index, n = I ? I.count : P.count, at = (v, i) => v.fromBufferAttribute(P, I ? I.getX(i) : i).applyMatrix4(o.matrixWorld);
    for (let i = 0; i < n; i += 3) { at(a, i); at(b, i + 1); at(c, i + 2); if (Math.max(a.y, b.y, c.y) < .3 || Math.min(a.y, b.y, c.y) > 1.75) continue; const s = Math.min(160, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), c.distanceTo(a)) / (CELL * .8)) || 1);
      for (let u = 0; u <= s; u++) for (let v = 0; v <= s - u; v++) { const p = u / s, q = v / s, r = 1 - p - q, y = a.y * r + b.y * p + c.y * q; if (y < .3 || y > 1.75) continue; const x = a.x * r + b.x * p + c.x * q, z = a.z * r + b.z * p + c.z * q; if (y < .5 && onBridge(x, z)) continue; const k = cellAt(B, x, z); if (k >= 0) { raw[k] = 1; if (y > 1.1) high[k] = 1; } } } };
  walk(G); const W = B.w, inside = (u, v) => u >= 0 && v >= 0 && u < W && v < B.h, disc = r => { const R = [], n = Math.ceil(r / CELL); for (let u = -n; u <= n; u++) for (let v = -n; v <= n; v++) { const d = Math.hypot(u, v) * CELL; if (d <= r) R.push([u, v, d]); } return R; };
  { // fill small hollows first, so nobody walks into a notch and stays there
    const R = disc(tune.badan + tune.celah), far = new Uint8Array(raw.length); for (let k = 0; k < raw.length; k++) if (raw[k]) for (const [u, v] of R) { const p = k % W + u, q = (k / W | 0) + v; if (inside(p, q)) far[q * W + p] = 1; }
    for (let k = 0; k < raw.length; k++) if (far[k] && !raw[k] && R.every(([u, v]) => { const p = k % W + u, q = (k / W | 0) + v; return !inside(p, q) || far[q * W + p]; })) raw[k] = 2;
  }
  // how far every spot is from the nearest hard thing, in body widths (a body is flatter than it is wide): smooth, so one glides along it
  const X = tune.badan, S = 1.5, nx = Math.ceil(X * S / CELL), nz = Math.ceil(X * S * .7 / CELL), D = [], F = B.room = new Float32Array(raw.length).fill(S); for (let u = -nx; u <= nx; u++) for (let v = -nz; v <= nz; v++) { const d = Math.hypot(u * CELL / X, v * CELL / X / .7); if (d < S) D.push([u, v, d]); }
  for (let k = 0; k < raw.length; k++) if (raw[k]) for (const [u, v, d] of D) { const p = k % W + u, q = (k / W | 0) + v; if (inside(p, q) && F[q * W + p] > d) F[q * W + p] = d; }
  B.tall = new Uint8Array(raw.length); { const R = disc(tune.badan * .8); for (let k = 0; k < raw.length; k++) if (high[k]) for (const [u, v] of R) { const p = k % W + u, q = (k / W | 0) + v; if (inside(p, q)) B.tall[q * W + p] = 1; } } // too high to jump over
  for (let k = 0; k < raw.length; k++) B.stop[k] = F[k] < 1 ? 1 : 0; B.raw = raw; return B;
}
const hardAt = (x, z) => { const B = A.shape; if (!B) return false; const a = (x - B.x) / CELL, b = (z - B.z) / CELL, i = Math.floor(a), j = Math.floor(b); if (i < 0 || j < 0 || i >= B.w - 1 || j >= B.h - 1) return false; const u = a - i, v = b - j, k = j * B.w + i, F = B.room; return (F[k] * (1 - u) + F[k + 1] * u) * (1 - v) + (F[k + B.w] * (1 - u) + F[k + B.w + 1] * u) * v < 1; };
const leafAt = (x, z) => { const B = A.shape, k = B ? cellAt(B, x, z) : -1; return k >= 0 ? B.leaf[k] : 0; };
// Whoever ends up inside something is set down on the nearest open spot
function unstick(o, most = 4) { if (free3(o.x, o.z)) return 1; for (let r = CELL; r < most; r += CELL) for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, x = o.x + Math.cos(a) * r, z = o.z + Math.sin(a) * r; if (free3(x, z)) { o.x = x; o.z = z; return 1; } } return 0; }
// ---- what the Paladin feels when he touches something ----------------------------------------------
function feel(dt, went) {
  const v = Math.hypot(H.vx, H.vz), n = leafAt(H.x, H.z); rustled -= dt; bumped -= dt;
  if (v > .5) { const l = MARK[MARK.length - 1]; if (!l || l.t > .16) mark(H.x, H.z, tune.sibak * .95, .9); }
  if (n > 1 && (v > .7 || H.act === 'dodge') && rustled <= 0) { rustled = H.run ? .16 : .26; sfx('rustle'); burst(H.x, .7, H.z, tune.daun * (H.run ? 2 : 1), A.leafy || '#a9a04a', 1.5, { g: 2.2, l: 1.1, up: 1.1, s: 5 }); }
  if (!went && H.run && v > 2 && bumped <= 0 && hardAt(H.x + H.vx * .06, H.z + H.vz * .06)) { bumped = .8; sfx('block'); HERO.kick(-Math.sign(H.vx) * 1.5, -.8); burst(H.x + Math.sign(H.vx) * .4, .6, H.z + .1, 5, '#cfc4a6', 1.6, { g: 6 }); }
}
function sweep() { // a cut goes through the green as well
  const x = H.x + H.right * .9, z = H.z + (H.back ? -.3 : .2); mark(x, z, 1.35, 1, .8); let n = 0; for (const [u, v] of [[0, 0], [.5, .2], [-.4, -.2], [.4, -.4], [0, .5]]) n = Math.max(n, leafAt(x + u, z + v)); if (n > 1) { sfx('rustle'); burst(x, .9, z, tune.daun * 4, A.leafy || '#a9a04a', 2.6, { g: 3, l: 1.1 }); }
}

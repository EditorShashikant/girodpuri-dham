// Devotees, children and Panthi dancers: jointed figures posed with two-bone IK.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { groundHeight, J, GADDI, TREE } from './world.js';
import { lit } from './air.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), C = new THREE.Color(), UP = V(0, -1, 0);
const pick = a => a[Math.random() * a.length | 0];
export function paint(g, c, f) {                               // solid or per-vertex colour
  g = g.index ? g.toNonIndexed() : g; for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
  const p = g.attributes.position, o = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { C.set(f ? f(p.getX(i), p.getY(i), p.getZ(i)) ?? c : c); o.set([C.r, C.g, C.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(o, 3)); return g;
}
export const ball = (c, x, y, z, a, b, d, s = 18) => { const g = new THREE.SphereGeometry(1, s, Math.round(s * .7)); g.scale(a, b, d); g.translate(x, y, z); return paint(g, c); };
export const turned = (pts, c, sz = .66, f, pleat = 0, seg = 56) => { const g = new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(...q)), seg), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + pleat * Math.sin(a * 18) * Math.min(1, Math.max(0, .1 - p.getY(i)) * 1.6); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k * sz); } g.computeVertexNormals(); return paint(g, c, f); };
function ribbon(pts, w, c, edge) {                      // draped cloth strip
  const cu = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2]))), n = 26, pos = [], idx = []; for (let i = 0; i <= n; i++) { const q = cu.getPointAt(i / n), t = cu.getTangentAt(i / n), r = V(q.x, Math.max(0, q.y - .3) * 1.5, q.z).normalize(), s = V().crossVectors(t, r).normalize(); for (let k = 0; k <= 6; k++) { const u = (k / 6 - .5) * w, b = .016 + .005 * Math.sin(k * 2.6); pos.push(q.x + s.x * u + r.x * b, q.y + s.y * u, q.z + s.z * u + r.z * b); } }
  for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const a = i * 7 + k; idx.push(a, a + 1, a + 7, a + 1, a + 8, a + 7); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const f = g.toNonIndexed(); f.computeVertexNormals(); const o = paint(f, c); if (edge) { const col = o.attributes.color, map = []; for (const v of idx) map.push(v % 7); C.set(edge); map.forEach((k, i) => (k === 0 || k === 6) && col.setXYZ(i, C.r, C.g, C.b)); } return o;
}
export const cloth = lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78, side: THREE.DoubleSide, envMapIntensity: 1 }));

const G2 = (a, b) => Math.exp(-(a * a + b * b) * .5), HA = .079, HB = .112, HC = .094;
function relief(x, y) {                                 // nose, lips, brow, sockets, cheeks, chin
  const X = Math.abs(x); return .017 * G2(x / .0085, (y + .004) / .02) + .009 * G2(x / .0125, (y + .024) / .0085) + .003 * G2((X - .0115) / .005, (y + .026) / .006) - .0075 * G2((X - .031) / .0145, (y - .013) / .0115) + .0045 * G2(x / .02, (y + .0475) / .006) + .005 * G2(x / .017, (y + .0585) / .006) - .003 * G2(x / .012, (y + .0532) / .0024) + .007 * G2(x / .02, (y + .089) / .013) + .0045 * G2((X - .04) / .018, (y + .018) / .018) + .0035 * G2((X - .03) / .018, (y - .031) / .007);
}
const depth = (x, y) => HC * Math.sqrt(Math.max(.02, 1 - (x / HA) ** 2 - (y / HB) ** 2)) + relief(x, y);
function skull(skin, lip, stubble) {
  const nu = 60, nv = 56, pos = [], idx = [], col = [], sk = new THREE.Color(skin), lp = new THREE.Color(lip), sh = new THREE.Color(skin).multiplyScalar(.72), bl = new THREE.Color(skin).lerp(new THREE.Color('#b5482e'), .22);
  for (let j = 0; j <= nv; j++) { const th = j / nv * Math.PI; for (let i = 0; i <= nu; i++) {
    const q = (i / nu * 2 - 1) * Math.PI, a = q - .62 * Math.sin(q), sx = Math.sin(a) * Math.sin(th), sy = Math.cos(th), sz = Math.cos(a) * Math.sin(th); let x = sx * HA, y = sy * HB, z = sz * HC; const f = Math.min(1, Math.max(0, sz * 3)); z += relief(x, y) * f; if (sy < 0) { x *= 1 - .24 * Math.pow(-sy, 1.6); if (sz < 0) z *= 1 + .12 * sy; } if (sz < 0) z *= 1.06; pos.push(x, y, z);
    C.copy(sk); if (f > .5) { C.lerp(bl, .5 * G2((Math.abs(x) - .042) / .02, (y + .02) / .018)); C.lerp(sh, .5 * G2((Math.abs(x) - .031) / .017, (y - .014) / .012)); const w = Math.max(0, 1 - (x / .0225) ** 2), l = w > 0 && Math.abs(y + .0532) < .0105 * Math.sqrt(w) ? 1 : 0; if (l) C.lerp(lp, .85); if (Math.abs(y + .0532) < .0016 && Math.abs(x) < .021) C.multiplyScalar(.6); if (stubble && y < -.04 && !l) C.lerp(new THREE.Color('#1c1310'), .16); } col.push(C.r, C.g, C.b);
  } }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i; idx.push(a, a + nu + 1, a + 1, a + 1, a + nu + 1, a + nu + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g.toNonIndexed();
}
function headGeo(o) {
  const { skin, hair, kind } = o, fem = kind === 'woman' || kind === 'girl', man = kind === 'man' || kind === 'panthi'; C.set(skin); const lip = '#' + C.clone().lerp(new THREE.Color(fem ? '#b02a34' : '#8a4038'), fem ? .6 : .4).getHexString(), lidc = '#' + new THREE.Color(skin).multiplyScalar(.8).getHexString(), g = [skull(skin, lip, man && !o.beard)];
  for (const s of [-1, 1]) {
    g.push(ball(skin, s * .08, -.006, -.006, .009, .025, .016, 12)); const ex = s * .031, ey = .0125, ez = depth(.031, .0125) - .0085;
    g.push(ball('#ece6dc', ex, ey, ez, .0148, .0098, .0118, 16), ball('#2a160c', ex, ey - .0002, ez + .0085, .0062, .0064, .0042, 14), ball('#050302', ex, ey - .0002, ez + .0112, .003, .003, .002, 10), ball('#ffffff', ex + .002, ey + .0024, ez + .0124, .0011, .0011, .0008, 6));
    const lid = new THREE.SphereGeometry(1, 18, 8, 0, 6.3, 0, 1.3); lid.scale(.0162, .0112, .0134); lid.rotateX(.28); lid.translate(ex, ey + .0004, ez); g.push(paint(lid, lidc)); const lash = new THREE.TorusGeometry(.0148, .00085, 4, 14, 2.5); lash.rotateZ(.32); lash.scale(1, .42, 1); lash.translate(ex, ey + .0008, ez + .0115); g.push(paint(lash, '#0c0706'));
    const b = new THREE.TorusGeometry(.02, .0021, 5, 14, 1.75); b.rotateZ(.7); b.scale(1, .5, .7); b.rotateY(s * .42); b.translate(s * .032, .0225, depth(.032, .032) - .0005); g.push(paint(b, o.grey ? '#9a938b' : '#17100d'));
    if (fem) g.push(ball('#e0a838', s * .083, -.036, .002, .006, .009, .006, 8));
  }
  const cap = new THREE.SphereGeometry(1, 28, 18, 0, 6.3, 0, 2.05), p = cap.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); if (z > .25 && y < .62) p.setXYZ(i, p.getX(i) * .8, Math.max(y, .5 + .2 * Math.max(0, 1 - Math.abs(p.getX(i)) * 1.5)), z * .82); } cap.scale(.0925, .108, .104); cap.rotateX(-.16); cap.translate(0, .026, -.006); cap.computeVertexNormals();
  if (kind === 'pujari') { g.push(ball('#2b221e', 0, .075, -.075, .024, .022, .03, 10)); } else g.push(paint(cap, hair));
  if (fem) g.push(ball('#b5121b', 0, .037, depth(0, .037) - .0005, .0052, .0052, .002, 10), kind === 'girl' ? ball(hair, -.085, .02, -.05, .03, .055, .03) : ball(hair, 0, -.01, -.112, .045, .042, .034)); if (kind === 'girl') g.push(ball(hair, .085, .02, -.05, .03, .055, .03), ball(o.c2, -.078, .062, -.045, .022, .013, .022), ball(o.c2, .078, .062, -.045, .022, .013, .022));
  if (man) { const bc = o.grey ? '#d3ccc3' : '#1c1310'; if (o.beard) { const bd = new THREE.SphereGeometry(1, 72, 44, 0, 6.3, 1.35, 1.8), p = bd.attributes.position; bd.scale(.07, .072, .078); for (let i = 0; i < p.count; i++) { const z = p.getZ(i); if (z < -.02) p.setZ(i, -.02); } bd.translate(0, -.05, .016); const f = bd.toNonIndexed(), A = f.attributes.position.array, out = []; for (let i = 0; i < A.length; i += 9) { const x = (A[i] + A[i + 3] + A[i + 6]) / 3, y = (A[i + 1] + A[i + 4] + A[i + 7]) / 3; if (y < -.062 || Math.abs(x) > .034) out.push(...A.slice(i, i + 9)); } const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); h.computeVertexNormals(); g.push(paint(h, bc)); }
    for (const s of [-1, 1]) { const m = new THREE.SphereGeometry(1, 12, 6); m.scale(.0135, .0036, .004); m.rotateZ(-s * .2); m.rotateY(s * .3); m.translate(s * .0125, -.0385, depth(.0125, -.0385) - .0005); g.push(paint(m, bc)); } }
  if (kind === 'pujari') { for (const y of [.05, .062, .074]) { const b = new THREE.SphereGeometry(1, 14, 6); b.scale(.032, .0024, .006); b.translate(0, y - .006, depth(.012, y - .006) - .0045); g.push(paint(b, '#f0d9a0')); } g.push(ball('#c4201c', 0, .054, depth(0, .054) - .001, .0045, .014, .003, 10)); } 
  if (kind === 'panthi') { const b = new THREE.TorusGeometry(.094, .012, 8, 36); b.rotateX(Math.PI / 2 - .12); b.scale(1, 1.5, 1.08); b.translate(0, .058, -.006); g.push(paint(b, '#fbf7ee')); }
  if (o.turban) { const b = new THREE.SphereGeometry(1, 30, 16, 0, 6.3, 0, 1.75), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .035 * Math.sin(p.getY(i) * 26 + p.getX(i) * 5); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } b.scale(.108, .086, .12); b.rotateX(-.14); b.translate(0, .068, -.008); b.computeVertexNormals(); g.push(paint(b, '#f8f4ea')); }
  if (o.veil) { const v = new THREE.SphereGeometry(1, 60, 36, 0, 6.3, 0, 2.3), q = v.attributes.position; for (let i = 0; i < q.count; i++) { let z = q.getZ(i), y = q.getY(i), x = q.getX(i); if (z > .22) { z = .22 + (z - .22) * .1; x *= 1.12; if (y < .8) y = Math.max(y, -.5); } if (y < -.1) { x *= 1 - y * .12; z -= .1; } q.setXYZ(i, x, y, z); } v.scale(.106, .136, .134); v.translate(0, .022, -.012); v.computeVertexNormals(); const keep = v.toNonIndexed(), a = keep.attributes.position.array, out = []; for (let i = 0; i < a.length; i += 9) { const z = (a[i + 2] + a[i + 5] + a[i + 8]) / 3, y = (a[i + 1] + a[i + 4] + a[i + 7]) / 3; if (!(z > .012 && y < .1)) out.push(...a.slice(i, i + 9)); } const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute(out, 3)); h.computeVertexNormals(); g.push(paint(h, o.c1)); }
  return mergeGeometries(g);
}
function bodyGeos(o) {                                  // [torso around the hip, skirt or kurta below the hip]
  const { kind, skin, c1, c2 } = o, t = [turned([[.05, .44], [.046, .5], [.05, .56]], skin, 1)]; let s;
  const chest = [[.15, -.03], [.145, .08], [.163, .22], [.186, .32], [.188, .365], [.17, .405], [.12, .44], [.054, .468]];
  if (kind === 'pujari') {
    t.push(turned([[.16, -.02], [.165, .08], [.165, .22], [.186, .32], [.188, .365], [.17, .405], [.115, .44], [.05, .475]], skin)); const j = new THREE.TorusGeometry(.2, .0035, 5, 50); j.scale(.82, 1.02, .62); j.rotateZ(.5); j.translate(0, .22, .012); t.push(paint(j, '#fff6e0'));
    t.push(ribbon([[.15, .0, -.13], [.165, .3, -.12], [.13, .46, .0], [.13, .3, .128], [.12, .02, .135], [.13, -.22, .15]], .13, '#e8650f', '#f3c14a')); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; t.push(ball('#6a2c14', Math.sin(a) * .088, .33 + Math.cos(a) * .115, .1 + Math.cos(a) * -.045, .0085, .0085, .0085, 6)); }
    s = [turned([[.172, .04], [.174, -.002], [.1745, -.012], [.182, -.1], [.19, -.35], [.2, -.6], [.204, -.77], [.2045, -.785], [.205, -.82]], '#f4ead6', .74, (x, y) => y < -.78 || y > -.004 ? '#c4301c' : null, .05)];
  } else if (kind === 'panthi') {
    t.push(turned([[.15, -.02], [.15, .08], [.163, .22], [.186, .32], [.188, .365], [.17, .405], [.115, .44], [.05, .475]], skin)); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; t.push(ball('#5a2c16', Math.sin(a) * .085, .35 + Math.cos(a) * .1, .1 + Math.cos(a) * -.05, .008, .008, .008, 6)); }
    t.push(turned([[.166, -.03], [.172, .0], [.172, .05], [.162, .07]], c2, .72)); s = [turned([[.16, .03], [.178, -.1], [.19, -.24], [.196, -.36], [.19, -.44], [.196, -.45]], '#fbf7ee', .78, null, .06)];
  } else if (kind === 'woman' || kind === 'girl') {
    t.push(turned([[.125, -.03], [.12, .1], [.15, .24], [.16, .32], [.163, .365], [.148, .4], [.105, .435], [.05, .465]], kind === 'girl' ? c1 : c2, .7)); t.push(ball(kind === 'girl' ? c1 : c2, 0, .275, .055, .125, .06, .068)); { const n = new THREE.TorusGeometry(.07, .006, 6, 28); n.rotateX(1.15); n.translate(0, .42, .025); t.push(paint(n, '#e0a838')); }
    if (kind === 'woman') t.push(ribbon([[-.13, .0, .08], [-.07, .14, .125], [.03, .3, .14], [.125, .455, .03], [.13, .36, -.1], [.1, .05, -.135], [.09, -.35, -.17]], .2, c1, '#e0b04a'));
    else t.push(ribbon([[-.12, .02, .09], [0, .25, .135], [.12, .445, .02], [.1, .1, -.11]], .09, c2, '#e0b04a'));
    s = [turned([[.134, .04], [.139, .021], [.142, .012], [.17, -.06], [.178, -.3], [.19, -.6], [.206, -.752], [.2065, -.765], [.2095, -.795], [.21, -.805], [.215, -.86]], c1, .8, (x, y) => y < -.76 ? (y < -.8 ? c2 : '#e0b04a') : y > .02 ? c2 : null, .045)];
  } else {
    t.push(turned(chest, c1, .66, (x, y, z) => z > .06 && Math.abs(x) < .012 && y > .18 ? c2 : y > .435 ? c2 : null)); if (o.shawl) t.push(ribbon([[.14, -.15, .12], [.13, .25, .13], [.1, .46, .0], [0, .45, -.09], [-.1, .46, .0], [-.13, .25, .13], [-.14, -.12, .12]], .1, '#e8650f', '#f3c14a'));
    s = [turned([[.15, .0], [.17, -.14], [.188, -.3], [.198, -.4], [.1985, -.415], [.2, -.44]], c1, .72, (x, y) => y < -.41 ? c2 : null, .015)];
  }
  return [mergeGeometries(t), mergeGeometries(s)];
}
const limb = (l, a, b, seg = 10) => { const g = new THREE.CylinderGeometry(a, b, l, seg, 3); g.translate(0, -l / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 + .12 * Math.sin(Math.min(1, -p.getY(i) / l) * Math.PI); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } return [paint(g, '#fff'), ball('#fff', 0, 0, 0, a, a, a, 10), ball('#fff', 0, -l, 0, b, b, b, 10)]; };
const UA = .27, FA = .235, TH = .44, SH = .42;

class Limbs {
  constructor(scene, n) {
    const hand = [], F0 = 0; hand.push(ball('#fff', 0, -F0 - .035, 0, .03, .045, .014, 12)); for (let i = -1.5; i < 2; i++) { const f = new THREE.CapsuleGeometry(.0072, .055, 3, 6); f.translate(i * .0145, -F0 - .1 + Math.abs(i) * .004, 0); hand.push(paint(f, '#fff')); } { const f = new THREE.CapsuleGeometry(.0085, .035, 3, 6); f.rotateZ(.6); f.translate(.036, -F0 - .045, .006); hand.push(paint(f, '#fff')); }
    const geo = { ua: mergeGeometries(limb(UA, .05, .037)), fa: mergeGeometries(limb(FA, .036, .024)), ha: mergeGeometries(hand), th: mergeGeometries(limb(TH, .064, .052)), sh: mergeGeometries(limb(SH, .056, .04)), ft: mergeGeometries([ball('#fff', 0, .0, .05, .042, .034, .115, 12), ball('#fff', 0, .035, -.01, .034, .05, .038, 10)]) };
    this.m = {}; for (const k in geo) { const m = this.m[k] = new THREE.InstancedMesh(geo[k], cloth, n * 2); m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < n * 2; i++) m.setColorAt(i, C.set('#fff')); scene.add(m); }
  }
}
const q = new THREE.Quaternion(), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), m4 = new THREE.Matrix4(), S0 = V(0, 0, 0), e = V(), d = V(), pl = V(), one = V(1, 1, 1), zero = V(1e-4, 1e-4, 1e-4), X = V(), Y = V(), Z = V();
function solve(a, t, la, lb, pole) {                     // elbow or knee position; clamps the target
  d.subVectors(t, a); let L = d.length(); const mx = (la + lb) * .998; if (L > mx) { d.multiplyScalar(mx / L); t.copy(a).add(d); L = mx; } if (L < 1e-3) L = 1e-3; d.divideScalar(L);
  const c = Math.min(la, Math.max(-la, (la * la - lb * lb + L * L) / (2 * L))), h = Math.sqrt(Math.max(0, la * la - c * c)); pl.copy(pole).addScaledVector(d, -pole.dot(d)).normalize(); return e.copy(a).addScaledVector(d, c).addScaledVector(pl, h);
}

const GRIP = { namaste: [V(0, 1, .22), V(-1, 0, 0)], bow: [V(0, 1, .22), V(-1, 0, 0)], clap: [V(0, .75, .66), V(-1, 0, 0)], cymbal: [V(0, .5, .86), V(-1, 0, 0)], wave: [V(0, 1, .1), V(0, 0, 1), 'R'], reach: [V(0, 1, .1), V(0, 0, 1), 'R'], bless: [V(0, 1, .25), V(0, 0, 1), 'R'], offer: [V(0, 0, 1), V(0, 1, 0)], lookup: [V(0, .1, 1), V(-1, 0, 0)] };
let uid = 0;
class Person {
  constructor(w, o) {
    Object.assign(this, { pose: 'stand', speed: 0, y: 0, ph: Math.random() * 6, drop: 0, bend: 0, turn: 0, nod: 0, lift: 0, yaw: 0, wait: 0, i: 0 }, o); this.id = uid++; this.w = w; const kid = o.kind === 'boy' || o.kind === 'girl'; this.kid = kid; this.s = o.scale ?? (kid ? .66 : o.kind === 'woman' ? .95 : 1.02);
    this.robe = o.kind === 'woman' || o.kind === 'girl' || o.kind === 'pujari'; const [t, s] = bodyGeos(o);
    this.root = new THREE.Group(); this.root.scale.setScalar(this.s); this.hip = new THREE.Group(); this.torso = new THREE.Mesh(t, cloth); this.skirt = new THREE.Mesh(s, cloth); this.head = new THREE.Mesh(headGeo(o), cloth); this.head.position.set(0, .635, .012); this.head.scale.setScalar(kid ? 1.34 : 1.06); if (kid) this.head.position.y = .665; this.torso.add(this.head); this.hip.add(this.torso, this.skirt); this.root.add(this.hip); w.scene.add(this.root);
    this.hL = V(.24, .86, .04); this.hR = V(-.24, .86, .04); this.tL = this.hL.clone(); this.tR = this.hR.clone(); this.hands = [V(0, -1, 0), V(0, -1, 0)]; this.fL = V(.09, .06, 0); this.fR = V(-.09, .06, 0);
    const M = w.limbs.m, i = this.id * 2, sleeve = o.kind === 'pujari' || o.kind === 'panthi' ? o.skin : o.kind === 'woman' ? o.c2 : o.c1, leg = this.robe ? (o.kind === 'pujari' ? '#f4ead6' : o.c1) : o.leg || '#f1e8da'; for (const k of [0, 1]) { M.ua.setColorAt(i + k, C.set(sleeve)); M.fa.setColorAt(i + k, C.set(o.skin)); M.ha.setColorAt(i + k, C.set(o.skin)); M.th.setColorAt(i + k, C.set(leg)); M.sh.setColorAt(i + k, C.set(o.kind === 'panthi' ? o.skin : leg)); M.ft.setColorAt(i + k, C.set(o.skin)); }
    this.y = groundHeight(this.x, this.z, this.at || 0); this.base = this.pose; this.home = { x: this.x, z: this.z, yaw: this.yaw };
  }
  face(x, z) { this.wantYaw = Math.atan2(x - this.x, z - this.z); }
  hold(pose, sec) { this.temp = pose; this.tempT = sec; }
  headPos(v) { return this.head.getWorldPosition(v).add(V(0, .2 * this.s, 0)); }
  // someone walking stops and turns to you when you stand before them, and walks on when you leave or look away
  notice(dt, me) {
    if (!this.path || this.goal || this.wait > 0) return; const mx = me.x - this.x, mz = me.z - this.z, d = Math.hypot(mx, mz), seen = d < (this.run ? 4.6 : this.heed ? 4 : 3.4) && Math.abs(me.y - this.y) < 1.6 && me.roam && (mx * Math.sin(me.yaw) + mz * Math.cos(me.yaw)) / d > (this.heed ? .5 : .8);
    if (seen) { if (!this.heed) this.look = 1; this.heed = .9; } else if (this.heed) { this.heed = Math.max(0, this.heed - dt); if (!this.heed && !(this.tempT > 0)) this.look = 0; }
  }
  walkStep(dt, me) {
    if (this.own) return;   // the visitor moves this one
    let v = 0; if (this.goal || this.path) {
      const g = this.goal || this.path[this.i], dx = g[0] - this.x, dz = g[1] - this.z, D = Math.hypot(dx, dz); const mx = me.x - this.x, mz = me.z - this.z, md = Math.hypot(mx, mz);
      if (this.wait > 0) { this.wait -= dt; if (g[3] !== undefined && this.arrived) this.wantYaw = g[3]; } else if (this.tempT > 0) { /* greeting */ } else if (this.heed) { this.wantYaw = Math.atan2(mx, mz); } else if (this.w.held.some(q => { const hx = q.x - this.x, hz = q.z - this.z; return q !== this && hx * hx + hz * hz < 1 && hx * dx + hz * dz > 0; })) { v = 0; } else if (md < 1.15 && (mx * dx + mz * dz) > 0 && !this.run) { v = 0; } else {
        v = this.pace || 1; if (D < .2) { if (this.goal) { this.goal = null; this.onGoal?.(); this.onGoal = null; } else { if (g[2]) { this.wait = g[2]; this.arrived = 1; this.waitPose = g[4]; } this.i = (this.i + 1) % this.path.length; this.lastG = g; } v = 0; } else { this.wantYaw = Math.atan2(dx, dz); const s = Math.min(D, v * dt); this.x += dx / D * s; this.z += dz / D * s; this.arrived = 0; }
        if (this.wait > 0 && this.lastG?.[3] !== undefined) this.wantYaw = this.lastG[3];
      }
    } if (this.dance) v = this.dance; this.speed += (v - this.speed) * Math.min(1, dt * 7);
  }
  update(dt, t, me) {
    this.walkStep(dt, me); if (this.tempT > 0) this.tempT -= dt; if (this.wantYaw !== undefined) { const a = Math.atan2(Math.sin(this.wantYaw - this.yaw), Math.cos(this.wantYaw - this.yaw)); this.yaw += a * Math.min(1, dt * 5); }
    if (!this.own) this.y += (groundHeight(this.x, this.z, this.at || 0) - this.y) * Math.min(1, dt * 11);
    const moving = this.speed > .12, sit = this.base === 'sit' || this.base === 'drum' || this.base === 'cymbal' || this.base === 'medit', pose = this.dance ? 'panthi' : this.tempT > 0 ? this.temp : moving ? (this.run ? 'run' : 'walk') : this.wait > 0 && this.waitPose ? this.waitPose : this.base, k = Math.min(1, dt * 9), T = t + this.id * 1.7, L = this.tL, R = this.tR;
    this.ph += this.speed * dt * Math.PI / (.56 * this.s * (this.run ? 1.5 : 1)); const sw = Math.sin(this.ph), amp = Math.min(1, this.speed);
    L.set(.235, .85, .05); R.set(-.235, .85, .05); let bend = 0, nod = 0, turn = Math.sin(T * .37) * Math.sin(T * .23) * .35;
    switch (pose) {
      case 'walk': L.z += sw * .19 * amp; R.z -= sw * .19 * amp; L.y += .03; R.y += .03; turn *= .5; break;
      // both arms swing like a pendulum: low by the knees on the drum beat, then up to one side, down again and up to the other, the body bending with them
      case 'panthi': { const a = Math.sin(this.beat * Math.PI / 2) * 2.05, low = (1 + Math.cos(a)) / 2, c = Math.cos(a), q = Math.sin(a), y = 1.27 - .13 * low - c * .5, x = q * .46; L.set(x + .15 * Math.max(.45, c), y + .13 * q, .3 + .16 * low); R.set(x - .15 * Math.max(.45, c), y - .13 * q, .3 + .16 * low); bend = .1 + .62 * low; nod = -.12 - .32 * low; turn = q * .35; break; }
      case 'run': L.set(.2, 1.08, .12 + sw * .26); R.set(-.2, 1.08, .12 - sw * .26); bend = .14; break;
      case 'namaste': L.set(.014, 1.155, .2); R.set(-.014, 1.155, .2); nod = .22 + Math.sin(T * .5) * .05; turn = 0; break;
      case 'clap': { const c = .016 + .085 * Math.abs(Math.sin(t * 4.4)); L.set(c, 1.17, .26); R.set(-c, 1.17, .26); turn *= .3; break; }
      case 'wave': R.set(-.3 + Math.sin(t * 9) * .09, 1.62, .13); break;
      case 'reach': R.set(-.08, 1.93, .12); nod = -.55; turn = 0; break;
      case 'lookup': nod = -.6; turn = 0; L.set(.05, .93, .16); R.set(-.05, .93, .16); break;
      case 'bow': bend = 1.05; L.set(.014, 1.08, .24); R.set(-.014, 1.08, .24); nod = .3; break;
      case 'bell': L.set(.18, 1.28 + Math.abs(Math.sin(t * 9)) * .03, .3); R.set(-.05, 1.2, .24); turn = 0; break;
      case 'offer': R.set(-.045, 1.12, .34); L.set(.045, 1.12, .34); nod = .12; turn = 0; bend = .08; break;
      case 'bless': R.set(-.16, 1.48, .34); L.set(.2, .92, .1); nod = .1; turn = 0; break;
      case 'light': R.set(-.02 + Math.sin(T * 1.3) * .05, 1.13 + Math.sin(T * .9) * .03, .42); L.set(.1, 1.0, .25); nod = .25; turn = 0; bend = .1; break;
      case 'sit': L.set(.2, .98, .26); R.set(-.2, .98, .26); break;
      case 'medit': L.set(.25, .93, .3); R.set(-.25, .93, .3); turn = 0; nod = .1; break;
      case 'drum': { const a = Math.max(0, Math.sin(t * 8.8)), b = Math.max(0, Math.sin(t * 8.8 + 2.4)); L.set(.25 + a * .06, 1.05 + a * .05, .24); R.set(-.25 - b * .06, 1.05 + b * .05, .24); nod = Math.sin(t * 4.4) * .1; break; }
      case 'cymbal': { const c = .018 + .05 * Math.abs(Math.sin(t * 4.4)); L.set(c, 1.16, .25); R.set(-c, 1.16, .25); nod = Math.sin(t * 4.4) * .07; break; }
    }
    if (this.look) { const a = Math.atan2(me.x - this.x, me.z - this.z) - this.yaw; turn = Math.max(-1.1, Math.min(1.1, Math.atan2(Math.sin(a), Math.cos(a)))); if (this.kid) nod = -.32; }
    this.grip = GRIP[pose]; this.hL.lerp(L, moving ? Math.min(1, k * 1.8) : k); this.hR.lerp(R, moving || pose === 'wave' ? Math.min(1, k * 1.8) : k); this.bend += (bend - this.bend) * (pose === 'panthi' ? Math.min(1, k * 1.6) : k * .6); this.nod += (nod - this.nod) * k * .5; this.turn += (turn - this.turn) * k * .4; this.drop += ((sit ? .78 : 0) - this.drop) * k;
    const bob = moving ? Math.abs(Math.cos(this.ph)) * .025 * amp : 0, br = Math.sin(T * 1.6) * .004;
    this.root.position.set(this.x, this.y + this.lift + (this.run && moving ? Math.abs(sw) * .05 : 0), this.z); this.root.rotation.y = this.yaw; this.hip.position.y = .92 - this.drop + bob - .02; this.torso.rotation.set(this.bend, moving ? sw * .07 * amp : 0, 0); this.torso.position.y = br; this.head.rotation.set(this.nod, this.turn, 0);
    this.skirt.scale.set(1 + this.drop * (this.robe ? .5 : .12), 1 - this.drop * 1.12, 1 + this.drop * (this.robe ? .5 : .3)); this.skirt.rotation.x = moving ? -.05 : this.bend * .12; this.skirt.rotation.y = moving ? -sw * .09 : 0; this.root.updateMatrixWorld();
    // feet
    if (sit) { this.fL.set(-.13, .06, .3); this.fR.set(.13, .06, .24); } else if (moving) { const c = Math.cos(this.ph), s = Math.sin(this.ph), l = this.run ? .3 : .22; this.fL.set(.085, .06 + Math.max(0, c) * (this.run ? .24 : .09) * amp, -s * l * amp); this.fR.set(-.085, .06 + Math.max(0, -c) * (this.run ? .24 : .09) * amp, s * l * amp); } else { this.fL.lerp(X.set(.09, .05, .02), k); this.fR.lerp(X.set(-.09, .05, 0), k); }
    const W = this.root.matrixWorld, M = this.w.limbs.m, ix = this.id * 2, hy = this.hip.position.y; const put = (m, i, a, b, vis, tw) => { qa.setFromUnitVectors(UP, d.subVectors(b, a).normalize()); if (tw) qa.multiply(qb.setFromAxisAngle(UP, tw)); m4.compose(a, qa, vis ? one : zero).premultiply(W); m.setMatrixAt(i, m4); };
    for (const [k, sd, hand, foot] of [[0, 1, this.hL, this.fL], [1, -1, this.hR, this.fR]]) {
      X.set(sd * (this.w1 ??= this.robe && this.kind !== 'pujari' ? .142 : .163), .36, 0).applyEuler(this.torso.rotation); X.y += hy + br; Y.copy(hand); Y.y -= this.drop; if (this.bend > .3) { Y.y -= hy; Y.applyAxisAngle(Z.set(1, 0, 0), this.bend * .75); Y.y += hy; } const up = hand.y > 1.45; Z.set(sd * (up ? 1 : .55), up ? -.2 : -.6, up ? 0 : -.6).normalize(); const el = solve(X, Y, UA, FA, Z).clone(); put(M.ua, ix + k, X, el, 1); put(M.fa, ix + k, el, Y, 1);
      const w = this.grip, hd = w && (w[2] !== 'R' || k) ? d.copy(w[0]) : d.subVectors(Y, el); if (w && this.bend > .3) hd.applyAxisAngle(Z.set(1, 0, 0), this.bend * .75); const h0 = this.hands[k]; h0.lerp(hd.normalize(), .25).normalize(); const Yb = h0.clone().negate(), Zb = Z.copy(w && (w[2] !== 'R' || k) ? w[1] : pl.set(1, 0, 0)); Zb.addScaledVector(Yb, -Zb.dot(Yb)); if (Zb.lengthSq() < .01) Zb.set(0, 0, 1).addScaledVector(Yb, -Yb.z); Zb.normalize(); const Xb = V().crossVectors(Yb, Zb); m4.makeBasis(Xb, Yb, Zb).setPosition(Y).premultiply(W); M.ha.setMatrixAt(ix + k, m4);
      const show = !this.robe || sit; X.set(sd * .085, hy + (sit ? -.02 : .03), 0); Y.copy(foot); Y.y += .02; Z.set(sit ? sd : sd * .08, sit ? .1 : 0, sit ? .5 : 1).normalize(); const kn = solve(X, Y, TH, SH, Z).clone(); put(M.th, ix + k, X, kn, show); put(M.sh, ix + k, kn, Y, show); m4.compose(foot, qa.setFromEuler(new THREE.Euler(sit ? .3 : 0, sit ? -sd * 1.2 : sd * .12, 0)), one).premultiply(W); M.ft.setMatrixAt(ix + k, m4);
    }
    m4.compose(X.set(this.x, this.y + .025, this.z), q.identity(), Y.setScalar(this.s * (sit ? 1.35 : 1))); this.w.blob.setMatrixAt(this.id, m4);
  }
}

const SKIN = ['#b07a54', '#a06f4c', '#c08a63', '#8f6040', '#b98660'], HAIR = ['#120c0a', '#1b1210', '#0e0a09'];
const SAREE = [['#f4efe4', '#c9364a'], ['#0f6b62', '#f0e6d0'], ['#f6f1e6', '#1f6a4e'], ['#c9365e', '#f3e6c8'], ['#f3eee2', '#d9781a'], ['#e3b62c', '#a5162d'], ['#f5f0e6', '#2b4f8a']], KURTA = [['#f6f2e8', '#d9d2c2'], ['#efe9dc', '#cfc6b2'], ['#f8f5ee', '#dcd6c8'], ['#f1ebdf', '#b9c6d2']];
export function buildPeople(scene, W, low) {
  const w = { scene, all: [], held: [], W }, N = 48; w.limbs = new Limbs(scene, N);
  const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), rg = g.createRadialGradient(32, 32, 3, 32, 32, 32); rg.addColorStop(0, 'rgba(20,14,10,.6)'); rg.addColorStop(1, 'rgba(20,14,10,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); const bg = new THREE.PlaneGeometry(.95, .95); bg.rotateX(-Math.PI / 2); w.blob = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }), N); w.blob.frustumCulled = false; w.blob.renderOrder = 1; scene.add(w.blob);
  let si = 0, ki = 0, sk = 0; const PI = Math.PI, add = (kind, x, z, yaw, o = {}) => { const fem = kind === 'woman' || kind === 'girl', [c1, c2] = fem ? SAREE[si++ % 7] : KURTA[ki++ % 4]; const p = new Person(w, { kind, x, z, yaw, skin: SKIN[sk++ % 5], hair: o.grey ? '#b9b2aa' : pick(HAIR), c1, c2, ...o }); w.all.push(p); return p; };
  // the Panthi circle around the old Jaitkham
  w.dancers = Array.from({ length: low ? 6 : 8 }, (_, i, n = low ? 6 : 8) => { const a = i / n * PI * 2; return add('panthi', J.x + Math.sin(a) * 4.7, J.z + Math.cos(a) * 4.7, a, { c2: i % 2 ? '#c9364a' : '#e0a02a', a }); });
  w.band = [['man', -7.2, 1.7, 'drum', { grey: true, beard: true, turban: true }], ['man', -7.5, .1, 'cymbal', { turban: true }], ['woman', -7.3, -1.5, 'clap', { veil: true }], ['man', -8.4, .9, 'clap', {}]].map(([k, x, z, p, o]) => { const q = add(k, J.x + x, J.z + z, PI / 2, { pose: p === 'clap' ? 'sit' : p, ...o }); if (p === 'clap') q.sing = 1; return q; });
  { const d = new THREE.Group(), m = new THREE.Mesh(new THREE.CylinderGeometry(.1, .15, .56, 24), new THREE.MeshStandardMaterial({ color: 0x8a4522, roughness: .6 })); m.rotation.x = PI / 2; d.add(m); for (const s of [-1, 1]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(s > 0 ? .1 : .15, s > 0 ? .1 : .15, .02, 24), new THREE.MeshStandardMaterial({ color: 0xe9dcc0, roughness: .8 })); f.rotation.x = PI / 2; f.position.z = s * .285; d.add(f); } d.position.set(J.x - 6.88, .3, J.z + 1.7); scene.add(d); }
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 5), new THREE.MeshStandardMaterial({ color: 0xf0ebdf, roughness: 1 })); mat.rotation.x = -PI / 2; mat.position.set(J.x - 7.7, .06, J.z + .2); scene.add(mat);
  // the caretaker and devotees at the guru gaddi
  w.bhandari = add('man', GADDI.x + 1.6, GADDI.z - 2.4, .9, { grey: true, beard: true, turban: true, name: 'bhandari', scale: 1.03 });
  w.devotees = [add('woman', GADDI.x + 4.2, GADDI.z + 3.6, -PI / 2, { pose: 'namaste', veil: true }), add('man', GADDI.x + 5.2, GADDI.z + 3.9, -PI / 2, { pose: 'namaste' }), add('girl', GADDI.x + 3.6, GADDI.z + 3, -PI / 2, { pose: 'namaste' })];
  add('man', TREE.x + 1.6, TREE.z + 2.6, .5, { pose: 'medit', beard: true, grey: true });
  add('woman', 66.4, 38, 1.9, { pose: 'namaste', veil: true }); add('man', 67, 33, 1.4, { pose: 'namaste' });
  add('woman', 87.4, 7, 1.9, { pose: 'stand' }); add('boy', 87, 5.4, 1.6, { pose: 'lookup' });
  add('man', 34.6, 86.4, PI / 2, { pose: 'lookup' }); add('girl', 35.2, 87.8, PI / 2, { pose: 'lookup' });
  add('man', 8.4, -5, 2.2, { pose: 'medit' }); add('woman', -8.6, 6, -.9, { pose: 'medit', veil: true });
  // families walking between the gate, the tower and the gaddi
  const run = [[13, 100], [14, 60], [5, 43], [3, 30], [2, 24, 5, PI, 'lookup'], [-3, 30], [-5, 43], [-14, 60], [-13, 100], [-11, 108.5], [11, 108.5]], gd = [[-13, 104], [-15, 50], [-30, 33], [-58, 30.6], [-65.4, 30.6, 6, -PI / 2, 'namaste'], [-58, 29], [-30, 31], [-16, 50]], go = (k, p, i, o = {}, d = 0) => { const q = p.map(v => [v[0] + d, v[1] + d * .6, ...v.slice(2)]); return add(k, q[i][0], q[i][1] + .1, 0, { path: q, i: (i + 1) % q.length, pace: 1.05, ...o }); };
  go('man', run, 0, {}, -.5); go('woman', run, 0, { veil: true }, .5); go('boy', run, 0, {}, 0); go('woman', run, 6, {}, .3); go('man', gd, 0, { turban: true }, 0); go('woman', gd, 0, {}, .8);
  if (!low) { go('man', run, 3, { beard: true }, 0); go('girl', gd, 3, {}, .2); go('woman', gd, 3, { veil: true }, .9); go('boy', gd, 6, { pace: 1.2 }, 0); }
  w.kids = [add('boy', 21, 70, 0, { run: true, pace: 2.6, path: [[22, 96], [27, 92], [27, 64], [22, 60]] }), add('girl', 22, 74, 0, { run: true, pace: 2.45, path: [[22, 96], [27, 92], [27, 64], [22, 60]], i: 0 })];
  // visitors on the first floor and the top gallery
  add('man', 4.6, 12.4, .35, { at: 10.8, pose: 'lookup' }); add('woman', -9.4, 9.2, -.8, { at: 10.8, pose: 'stand' }); add('girl', -8.6, 9.8, -.8, { at: 10.8, pose: 'lookup' }); add('woman', 8.6, -1.6, 1.8, { at: 65, veil: true }); add('boy', 8.7, -.6, 1.6, { at: 65, pose: 'wave' }); add('man', -8, -3, -1.9, { at: 65, pose: 'namaste', turban: true });
  // the visitor, seen from behind in the second view. Not in w.all: nobody greets or walks around them twice
  w.selves = { man: new Person(w, { kind: 'man', x: 0, z: 117, yaw: PI, skin: '#a06f4c', hair: '#120c0a', c1: '#f8f5ee', c2: '#14706a', own: 1 }), woman: new Person(w, { kind: 'woman', x: 0, z: 117, yaw: PI, skin: '#b07a54', hair: '#120c0a', c1: '#f6f1e6', c2: '#14706a', own: 1 }) };
  const gone = new THREE.Matrix4().makeScale(0, 0, 0), hide = p => { p.root.visible = false; for (const k in w.limbs.m) for (const i of [0, 1]) w.limbs.m[k].setMatrixAt(p.id * 2 + i, gone); w.blob.setMatrixAt(p.id, gone); p.shown = 0; }; for (const k in w.selves) hide(w.selves[k]);
  w.self = (kind, dt, t, s) => { for (const k in w.selves) if (k !== kind && w.selves[k].shown) hide(w.selves[k]); const p = w.selves[kind]; if (!p) return; if (!p.shown) { p.yaw = s.yaw; p.root.visible = true; p.shown = 1; }
    p.x = s.x; p.z = s.z; p.y = s.y; p.lift = s.lift; p.speed += (s.speed - p.speed) * Math.min(1, dt * 9); p.run = s.speed > 5; p.base = s.sit ? 'medit' : 'stand'; p.wantYaw = s.yaw; p.dance = s.dance; p.beat = w.beat; if (s.dance) p.yaw = s.yaw; p.update(dt, t, s); };
  const count = w.all.length + 2; for (const k in w.limbs.m) { w.limbs.m[k].count = count * 2; w.limbs.m[k].instanceColor.needsUpdate = true; } w.blob.count = count;
  w.ring = 0; w.beat = 0; w.clock = null; w.tempo = 1; w.slot = 0;   // clock: beats of the song that is playing, or null
  w.eyeY = 0; w.update = (dt, t, me) => { w.eyeY = me.y;
    if (w.clock == null) w.beat += dt * 1.9 * w.tempo; else w.beat = w.clock; w.ring += dt * .22 * w.tempo; const n = w.dancers.length + w.slot; w.dancers.forEach((p, i) => { p.a = w.ring + (i + w.slot) / n * PI * 2; p.x = J.x + Math.sin(p.a) * 4.7; p.z = J.z + Math.cos(p.a) * 4.7; p.wantYaw = undefined; p.yaw = p.a + PI / 2 + .5; p.dance = 1.05 * w.tempo; p.beat = w.beat; p.lift = Math.abs(Math.sin(w.beat * PI)) * .06 * w.tempo; });
    for (const p of w.all) p.notice(dt, me); w.held = w.all.filter(p => p.heed);
    for (const p of w.all) { if (p.sing && !(p.tempT > 0)) p.hold('clap', 3 + Math.random() * 3); const far = Math.hypot(p.x - me.x, p.z - me.z) > 95 || Math.abs(p.y - me.y) > 15; if (far && p.seen && (w.tk = (w.tk || 0) + 1) % 5) continue; p.seen = 1; p.update(dt, t, me); }
    for (const k in w.limbs.m) w.limbs.m[k].instanceMatrix.needsUpdate = true; w.blob.instanceMatrix.needsUpdate = true;
  };
  w.near = (x, z, r, not = []) => { let b = null, m = r; for (const p of w.all) { const D = Math.hypot(p.x - x, p.z - z); if (D < m && Math.abs(p.y - w.eyeY) < 1.6 && !p.dance && !not.includes(p)) { m = D; b = p; } } return b; };
  return w;
}

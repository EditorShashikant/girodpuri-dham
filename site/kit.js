// Shared drawing kit: textures from height maps, geometry helpers, flames.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- textures: paint a height map, derive colour + normals ---------- */
export function cv(n, f) { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d', { willReadFrequently: true }), n); return c; }
export function tex(c, srgb) {
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t;
}
export function noise(g, n, amt) {
  const d = g.getImageData(0, 0, n, n);
  for (let i = 0; i < d.data.length; i += 4) { const k = (rnd() - .5) * amt; d.data[i] += k; d.data[i + 1] += k; d.data[i + 2] += k; }
  g.putImageData(d, 0, 0);
}
export function normalFrom(c, k) {
  const n = c.width, s = c.getContext('2d').getImageData(0, 0, n, n).data;
  return cv(n, g => {
    const o = g.createImageData(n, n), h = (x, y) => s[(((y + n) % n) * n + (x + n) % n) * 4] / 255;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = (h(x - 1, y) - h(x + 1, y)) * k, dy = (h(x, y + 1) - h(x, y - 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * n + x) * 4;
      o.data[i] = (dx / l * .5 + .5) * 255; o.data[i + 1] = (dy / l * .5 + .5) * 255; o.data[i + 2] = (1 / l * .5 + .5) * 255; o.data[i + 3] = 255;
    }
    g.putImageData(o, 0, 0);
  });
}
// colour = stone tone, darkened in the hollows
export function tint(c, lo, hi, grain) {
  const n = c.width, s = c.getContext('2d').getImageData(0, 0, n, n).data;
  return cv(n, g => {
    const o = g.createImageData(n, n);
    const blot = Array.from({ length: 14 }, () => [rnd() * n, rnd() * n, 30 + rnd() * 90, (rnd() - .5) * .16]);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = (y * n + x) * 4; let t = s[i] / 255;
      let b = 0; for (const [bx, by, r, a] of blot) { const dx = Math.min(Math.abs(x - bx), n - Math.abs(x - bx)), dy = Math.min(Math.abs(y - by), n - Math.abs(y - by)); b += a * Math.exp(-(dx * dx + dy * dy) / (r * r)); }
      t = Math.min(1, Math.max(0, t + b + (rnd() - .5) * grain));
      for (let k = 0; k < 3; k++) o.data[i + k] = lo[k] + (hi[k] - lo[k]) * t; o.data[i + 3] = 255;
    }
    g.putImageData(o, 0, 0);
  });
}
export const grey = v => `rgb(${v},${v},${v})`;
export function ashlar(rows, cols, joint) {
  return cv(512, (g, n) => {
    const h = n / rows, w = n / cols;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
      g.fillStyle = grey(175 + rnd() * 45); g.fillRect(c * w + (r % 2) * w / 2, r * h, w, h);
    }
    g.strokeStyle = grey(joint); g.lineWidth = 2.5;
    for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) g.strokeRect(c * w + (r % 2) * w / 2, r * h, w, h);
    noise(g, n, 24);
  });
}
/* ---------- geometry helpers ---------- */
export function box(w, h, d, x, y, z, s = 2) {
  const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; u.setXY(k, u.getX(k) * dims[f][0] / s, u.getY(k) * dims[f][1] / s); }
  g.translate(x, y, z); return g;
}
export const lathe = (pts, seg = 24, ru = 4, rv = 2) => { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * ru, u.getY(i) * rv); return g; };
export function budGeo() { const g = mergeVertices(new THREE.IcosahedronGeometry(1, 2).deleteAttribute('uv').deleteAttribute('normal')), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = .84 + .3 * ((i * 7919 % 13) / 13); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } const f = g.toNonIndexed(); f.computeVertexNormals(); return f; }
export const kalash = (s, x, y, z) => { const g = lathe([[0, 0], [.35, 0], [.3, .1], [.2, .16], [.5, .4], [.55, .6], [.42, .82], [.16, .92], [.26, 1.02], [.12, 1.12], [.16, 1.3], [.05, 1.6], [0, 1.95]], 20); g.scale(s, s, s); g.translate(x, y, z); return g; };

/* ---------- flames: one draw call for every lamp in the scene ---------- */
export class Flames {
  constructor(max) {
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.pos = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); this.dat = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2);
    this.pos.setUsage(THREE.DynamicDrawUsage); this.dat.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('ip', this.pos); g.setAttribute('id', this.dat); g.instanceCount = 0; this.g = g; this.n = 0;
    this.mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } },
      vertexShader: `attribute vec3 ip;attribute vec2 id;varying vec2 q;varying float ph;varying float far;void main(){q=position.xy;ph=id.y;vec4 m=viewMatrix*vec4(ip,1.);far=smoothstep(6.,45.,-m.z);m.xy+=(position.xy+vec2(0.,.18))*id.x*(1.+far*.9);m.z+=id.x*.25;gl_Position=projectionMatrix*m;}`,
      fragmentShader: `uniform float t;varying vec2 q;varying float ph;varying float far;void main(){
        float w=sin(t*9.+ph*20.)*.5+sin(t*15.7+ph*41.)*.3;vec2 p=q*4.6;p.y+=.75;float h=clamp(p.y/2.3,0.,1.);p.x+=w*.16*h*h;p.y/=1.+.09*w;
        float r=.42*sqrt(max(p.y+.25,0.))*pow(max(1.-p.y/2.15,0.),.8);float f=smoothstep(0.,.3,r-abs(p.x))*step(-.25,p.y);
        vec3 c=mix(vec3(1.,.42,.07),vec3(1.,.86,.5),smoothstep(.1,.5,r-abs(p.x)))*f*2.2;c+=vec3(.05,.12,.5)*smoothstep(.35,0.,abs(p.y))*smoothstep(.3,0.,abs(p.x))*.8;
        float d=length(q);float g=pow(max(1.-d,0.),3.);c+=vec3(1.,.45,.13)*g*(.34+.05*w)*(1.+far*2.);gl_FragColor=vec4(c,1.);}` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5;
  }
  add(x, y, z, s) { const i = this.n++; this.pos.setXYZ(i, x, y, z); this.dat.setXY(i, s, rnd()); this.g.instanceCount = this.n; this.touch(); return i; }
  move(i, v) { this.pos.setXYZ(i, v.x, v.y, v.z); this.pos.needsUpdate = true; }
  size(i, s) { this.dat.setX(i, s); this.dat.needsUpdate = true; }
  touch() { this.pos.needsUpdate = this.dat.needsUpdate = true; }
}


export { V, rnd, mergeGeometries };

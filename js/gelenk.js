/* gelenk.js - moves a figure. Poses are written as targets for hands and feet (metres, figure space, looks along +z, left = +x); the
   joints follow (two-bone IK). Arms and legs may stretch a little: that gives the drawn "in-between" pictures of fast blows.
   A pose: { h: hip offset, hr: hip turn, br: chest turn, kr: head turn, hL hR: hand, eL eR: elbow direction, wL wR: hand roll,
             fL fR: ankle, kL kR: knee direction, sL sR: foot [pitch, yaw], zu: 0..1 crouch help, haar: hair swing }  angles in degrees */
import * as T from '../lib/three.module.js';
const G = Math.PI / 180, V = (x, y, z) => new T.Vector3(x, y, z);
export const GRUND = { h: [0, 0, 0], hr: [0, 0, 0], br: [0, 0, 0], kr: [0, 0, 0], hL: [0.55, 0.955, 0], hR: [-0.55, 0.955, 0], eL: [0.3, -0.3, -1], eR: [-0.3, -0.3, -1], wL: [0, 0, 0], wR: [0, 0, 0], fL: [0.15, 0.10, -0.01], fR: [-0.15, 0.10, -0.01], kL: [0.15, 0, 1], kR: [-0.15, 0, 1], sL: [0, 8, 0], sR: [0, -8, 0], haar: [0, 0, 0] };
const FELD = Object.keys(GRUND);
export function voll(p) { const o = {}; for (const k of FELD) { o[k] = (p[k] || GRUND[k]).slice(); } return o; }
export function misch(a, b, t, o = {}) { for (const k of FELD) { const x = a[k], y = b[k], z = o[k] || (o[k] = [0, 0, 0]); for (let i = 0; i < 3; i++) { z[i] = x[i] + (y[i] - x[i]) * t; } } return o; }
// the same pose seen in a mirror
export function gespiegelt(p) { const q = voll(p), o = {}, m = v => [-v[0], v[1], v[2]], d = v => [v[0], -v[1], -v[2]]; o.h = m(q.h); o.hr = d(q.hr); o.br = d(q.br); o.kr = d(q.kr); o.haar = d(q.haar); for (const [a, b] of [['h', 'h'], ['e', 'e'], ['f', 'f'], ['k', 'k']]) { o[a + 'L'] = m(q[b + 'R']); o[a + 'R'] = m(q[b + 'L']); } o.wL = d(q.wR); o.wR = d(q.wL); o.sL = d(q.sR); o.sR = d(q.sL); return o; }

const e = new T.Euler(0, 0, 0, 'YXZ'), q1 = new T.Quaternion(), m1 = new T.Matrix4(), m2 = new T.Matrix4(), v1 = V(), v2 = V(), v3 = V(), v4 = V(), EINS = V(1, 1, 1);
function basis(m, d, pol) { v3.copy(pol).addScaledVector(d, -pol.dot(d)); if (v3.lengthSq() < 1e-6) { v3.set(0.1, 0, 1).addScaledVector(d, -d.z); } v3.normalize(); v4.crossVectors(d, v3); return m.makeBasis(d, v3, v4); }
export class Gelenk {
    constructor(F) {
        this.F = F; const r = F.ruhe; this.m = {}; this.schwung = 1; this.dehnen = 1.45;
        for (const n of Object.keys(F.b)) { this.m[n] = new T.Matrix4(); const b = F.b[n]; b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; }
        const glied = (a, b, c, pol) => { const d1 = r[b].clone().sub(r[a]), d2 = r[c].clone().sub(r[b]), l1 = d1.length(), l2 = d2.length(); d1.normalize(); d2.normalize(); return { a, b, c, l1, l2, d1, d2, i1: basis(new T.Matrix4(), d1, pol).clone().invert(), i2: basis(new T.Matrix4(), d2, pol).clone().invert() }; };
        this.arm = { L: glied('oberarmL', 'unterarmL', 'handL', V(0, 0, -1)), R: glied('oberarmR', 'unterarmR', 'handR', V(0, 0, -1)) };
        this.bein = { L: glied('beinL', 'knieL', 'fussL', V(0, 0, 1)), R: glied('beinR', 'knieR', 'fussR', V(0, 0, 1)) };
        // poses are written for the ninja body; small or stout figures get them translated: arms around their shoulder, legs around their hip
        const ka = (this.arm.L.l1 + this.arm.L.l2) / 0.502, kb = (this.bein.L.l1 + this.bein.L.l2) / 0.762; this.um = Math.abs(ka - 1) > 0.16 || Math.abs(kb - 1) > 0.16 ? { ka, kb } : null;
        this.p = voll({}); this.setze(this.p);
    }
    kind(n, eltern, rx, ry, rz) {         // turn a bone in the space of its parent
        const r = this.F.ruhe, b = r[n], a = eltern ? r[eltern] : null; e.set(rx * G, ry * G, rz * G); q1.setFromEuler(e); v1.copy(b); if (a) { v1.sub(a); }
        this.m[n].compose(v1, q1, EINS); if (eltern) { this.m[n].premultiply(this.m[eltern]); } return this.m[n];
    }
    glied(g, eltern, ziel, pol, hand) {
        const r = this.F.ruhe, A = v1.copy(r[g.a]).sub(r[eltern]).applyMatrix4(this.m[eltern]).clone(), z = V(...ziel).sub(A); let D = z.length(); const d = z.normalize(), max = g.l1 + g.l2;
        let s = 1; if (D > max * 0.999) { s = Math.min(this.dehnen, D / (max * 0.999)); D = Math.min(D, max * 0.999 * s); }
        const L1 = g.l1 * s, L2 = g.l2 * s; D = Math.max(D, Math.abs(L1 - L2) + 0.03);
        const ca = Math.min(1, Math.max(-1, (L1 * L1 + D * D - L2 * L2) / (2 * L1 * D))), sa = Math.sqrt(1 - ca * ca), P = V(...pol); P.addScaledVector(d, -P.dot(d)); if (P.lengthSq() < 1e-6) { P.set(0, 0, 1); } P.normalize();
        const o = d.clone().multiplyScalar(ca).addScaledVector(P, sa), E = A.clone().addScaledVector(o, L1), H = A.clone().addScaledVector(d, D), u = H.clone().sub(E).normalize();
        const setze = (n, ort, richtung, inv, rd) => { basis(m1, richtung, P); m1.multiply(inv); if (s !== 1) { const k = s - 1, dn = 1 / Math.sqrt(s) - 1; const [x, y, w] = rd.toArray(); m2.set(1 + k * x * x + dn * (1 - x * x), (k - dn) * x * y, (k - dn) * x * w, 0, (k - dn) * x * y, 1 + k * y * y + dn * (1 - y * y), (k - dn) * y * w, 0, (k - dn) * x * w, (k - dn) * y * w, 1 + k * w * w + dn * (1 - w * w), 0, 0, 0, 0, 1); m1.multiply(m2); } this.m[n].copy(m1).setPosition(ort); };
        setze(g.a, A, o, g.i1, g.d1); setze(g.b, E, u, g.i2, g.d2);
        if (hand) { basis(m1, u, P); m1.multiply(g.i2); e.set(hand[0] * G, hand[1] * G, hand[2] * G); m2.makeRotationFromEuler(e); this.m[g.c].copy(m1).multiply(m2).setPosition(H); }
        return H;
    }
    setze(p, atem = 0) {
        const m = this.m, h = this.F.ruhe.huefte; this.p = p;
        e.set(p.hr[0] * G, p.hr[1] * G, p.hr[2] * G); q1.setFromEuler(e); { const k = this.um ? this.um.kb : 1; m.huefte.compose(v1.set(h.x + p.h[0] * k, h.y + p.h[1] * k + atem * 0.006, h.z + p.h[2] * k), q1, EINS); }
        this.kind('bauch', 'huefte', p.br[0] * 0.42, p.br[1] * 0.42, p.br[2] * 0.42); this.kind('brust', 'bauch', p.br[0] * 0.58 - atem * 1.3, p.br[1] * 0.58, p.br[2] * 0.58);
        this.kind('hals', 'brust', p.kr[0] * 0.35 + atem * 0.6, p.kr[1] * 0.35, p.kr[2] * 0.35); this.kind('kopf', 'hals', p.kr[0] * 0.65, p.kr[1] * 0.65, p.kr[2] * 0.65);
        if (m.haar1) { this.kind('haar1', 'kopf', p.haar[0], p.haar[1], p.haar[2]); this.kind('haar2', 'haar1', p.haar[0] * 1.4, p.haar[1] * 1.4, p.haar[2] * 1.4); }
        const U = this.um, r = this.F.ruhe, at = (v, s) => { if (!U) { return [v[0], v[1] + atem * 0.010, v[2]]; } const a = r['oberarm' + s], q = s === 'L' ? 1 : -1; return [a.x + (v[0] - 0.195 * q) * U.ka, a.y + (v[1] - 1.31) * U.ka + atem * 0.006, v[2] * U.ka]; }, fu = (v, s) => { if (!U) { return v; } const a = r['bein' + s], q = s === 'L' ? 1 : -1; return [a.x + (v[0] - 0.095 * q) * Math.max(U.kb, 0.35), r['fuss' + s].y + (v[1] - 0.10) * U.kb, v[2] * Math.max(U.kb, 0.35)]; };
        this.glied(this.arm.L, 'brust', at(p.hL, 'L'), p.eL, p.wL); this.glied(this.arm.R, 'brust', at(p.hR, 'R'), p.eR, p.wR);
        for (const s of ['L', 'R']) { const f = fu(p['f' + s], s), H = this.glied(this.bein[s], 'huefte', f, p['k' + s]), w = p['s' + s]; e.set(w[0] * G, w[1] * G, w[2] * G); q1.setFromEuler(e); m['fuss' + s].compose(H, q1, EINS); }
        this.lege();
    }
    lege() { const W = this.F.g.matrixWorld, b = this.F.b; for (const n in this.m) { b[n].matrixWorld.multiplyMatrices(W, this.m[n]); } }      // after every movement of the group
    ort(n, x = 0, y = 0, z = 0, aus = V()) { return aus.set(x, y, z).applyMatrix4(this.F.b[n].matrixWorld); }
}
// a cloth band that flies behind a figure (scarf ends, belt ends)
export class Fahne {
    constructor(mat, o = {}) {
        const n = this.n = o.n || 11; this.l = (o.lang || 0.9) / (n - 1); this.b = o.breit || 0.10; this.p = []; this.a = []; for (let i = 0; i < n; i++) { this.p.push(V(0, 1.3, -i * this.l)); this.a.push(this.p[i].clone()); }
        const g = new T.BufferGeometry(), k = n * 2; this.pos = new Float32Array(k * 3); this.nor = new Float32Array(k * 3); g.setAttribute('position', new T.BufferAttribute(this.pos, 3)); g.setAttribute('normal', new T.BufferAttribute(this.nor, 3));
        const mk = new Uint8Array(k * 4), ix = []; for (let i = 0; i < k; i++) { mk.set([o.zone || 90, o.farbe ?? 7, 0, 255], i * 4); } for (let i = 0; i < n - 1; i++) { const q = i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } g.setAttribute('merk', new T.BufferAttribute(mk, 4)); g.setIndex(ix);
        this.netz = new T.Mesh(g, mat); this.netz.frustumCulled = false; this.phase = o.phase || 0; this.wind = V(0, 0, 0); this.quer = V(1, 0, 0); this.t = 0;
    }
    ruck(ort) { const d = v1.copy(ort).sub(this.p[0]).clone(); if (d.length() > 1.2) { this.p.forEach((p, i) => { p.add(d); this.a[i].add(d); }); } }
    schritt(dt, ort, wind) {
        dt = Math.min(dt, 1 / 30); this.t += dt; this.ruck(ort); const n = this.n, t = this.t; this.p[0].copy(ort);
        for (let i = 1; i < n; i++) { const p = this.p[i], a = this.a[i]; v2.copy(p).sub(a).multiplyScalar(0.94); a.copy(p); p.add(v2); const f = i / n, w = Math.sin(t * 6.5 - i * 1.15 + this.phase); p.x += (wind.x + wind.z * 0.5 * w) * dt * dt * 16; p.z += (wind.z + wind.x * 0.5 * w) * dt * dt * 16; p.y += (-3.6 + wind.y + (1.2 + wind.length()) * (1.5 * w + 0.42) * (0.4 + f)) * dt * dt * 13; if (p.y < 0.03) { p.y = 0.03; } }
        for (let r = 0; r < 4; r++) { for (let i = 1; i < n; i++) { const a = this.p[i - 1], b = this.p[i]; v2.copy(b).sub(a); const l = v2.length() || 1e-6, k = (l - this.l) / l; if (i === 1) { b.addScaledVector(v2, -k); } else { a.addScaledVector(v2, k * 0.5); b.addScaledVector(v2, -k * 0.5); } } this.p[0].copy(ort); }
        for (let i = 0; i < n; i++) {
            const a = this.p[Math.max(0, i - 1)], b = this.p[Math.min(n - 1, i + 1)], f = i / (n - 1); v2.copy(b).sub(a).normalize(); v3.set(0.25 * Math.sin(t * 5 + i * 0.7 + this.phase), 1, 0.2).cross(v2); v3.cross(v2).negate(); if (v3.lengthSq() < 1e-5) { v3.set(0, 1, 0); } v3.normalize();
            const w = this.b * (0.40 + 0.62 * Math.sqrt(f)) * (f > 0.9 ? 0.75 : 1) * (1 + 0.16 * Math.sin(i * 1.7 + t * 4)) * 0.5; v4.crossVectors(v3, v2).normalize();
            for (const s of [0, 1]) { const j = (i * 2 + s) * 3, k = (s ? 1 : -1) * w, sp = i === n - 1 ? (s ? 0.6 : -0.1) * this.l : 0; this.pos[j] = this.p[i].x + v3.x * k + v2.x * sp; this.pos[j + 1] = this.p[i].y + v3.y * k + v2.y * sp; this.pos[j + 2] = this.p[i].z + v3.z * k + v2.z * sp; this.nor[j] = v4.x; this.nor[j + 1] = v4.y; this.nor[j + 2] = v4.z; }
        }
        this.netz.geometry.attributes.position.needsUpdate = true; this.netz.geometry.attributes.normal.needsUpdate = true;
    }
}

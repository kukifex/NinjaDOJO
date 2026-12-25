/* drache.js - a long dragon that swims through the air. Its bones are laid along a curve every picture (12 per second like all bodies).
   stufe 0..4: from the chubby little one to the grown dragon with full horns. */
import * as T from '../lib/three.module.js';
import { hole, figur } from './modell.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), m = new T.Matrix4(), h = new T.Matrix4(), N = 16, L = 4.2, Z0 = 1.5;
export const DRACHEN = {   // 0 scales 1 belly 2 dark 3 horn 4 ink 5 teeth 6 mane 7 fin 8 glow 9 eye
    rokan: { name: 'Glutschweif', element: 'feuer', farben: ['#d92a1c', '#ffc46a', '#8f1a1c', '#f2c65a', '#1b1220', '#fff6e0', '#ff8a1e', '#ffb02e', '#ffd23e', '#ffe36a'] },
    zefi: { name: 'Wirbelwind', element: 'sturm', farben: ['#7b3fd0', '#d8c4ff', '#45208a', '#e3e8f7', '#191230', '#fffdf6', '#36c6d3', '#a48bf0', '#a5f3ff', '#a5f3ff'] },
    nilo: { name: 'Frostzahn', element: 'eis', farben: ['#3f9fe0', '#e6f7ff', '#1f5a9c', '#e8f1f7', '#121a2e', '#ffffff', '#c9f0ff', '#f4fbff', '#c4f6ff', '#dffcff'] },
    bramo: { name: 'Moosbrocken', element: 'erde', farben: ['#4f9a3a', '#e8dca0', '#2c5e2b', '#b59a72', '#191a16', '#fff6dc', '#a7977c', '#8a8068', '#d8f05a', '#ffd84a'] },
    lumi: { name: 'Sonnenblitz', element: 'licht', farben: ['#f6b81c', '#fff6dc', '#c07a10', '#fff6dc', '#241a30', '#fffdf6', '#ef4f8a', '#ffe36a', '#fffbd0', '#ffffff'] }
};
export class Drache {
    static async neu(id, o = {}) { const d = new Drache(); d.d = DRACHEN[id]; d.id = id; d.F = figur(await hole('drache-' + id), (o.farben || d.d.farben), { schatten: o.schatten }); d.g = d.F.g; for (const n in d.F.b) { d.F.b[n].matrixAutoUpdate = d.F.b[n].matrixWorldAutoUpdate = false; } d.setzeStufe(o.stufe ?? 4); d.t = Math.random() * 9; d.takt = 1; d.maul = 0.1; d.tempo = 1; d.fps = 12; d.w = Array.from({ length: N }, () => new T.Matrix4()); return d; }
    setzeStufe(s) { this.stufe = s; const k = Math.min(1, s / 4); this.gr = 0.42 + 0.58 * k; this.lang = 0.55 + 0.80 * k; this.kopfG = 1.80 - 0.52 * k; this.hornG = 0.25 + 0.75 * k; this.dickG = 1.28 - 0.36 * k; }
    // weg(s, t) => point of the body at s (0 = neck, 1 = tail end)
    schritt(dt, weg) { this.t += dt * this.tempo; this.takt += dt * this.fps; if (this.takt >= 1) { this.takt = 0; this.lege(weg); } }
    lege(weg) {
        const b = this.F.b, r = this.F.ruhe, p = [], t = this.t; for (let i = 0; i < N; i++) { p.push(weg(i / (N - 1), t)); } const o = V(0, 1, 0), k = V(), x = V(), y = V();
        for (let i = 0; i < N; i++) { k.copy(p[Math.max(0, i - 1)]).sub(p[Math.min(N - 1, i + 1)]).normalize(); x.crossVectors(o, k); if (x.lengthSq() < 1e-3) { x.set(1, 0, 0); } x.normalize(); y.crossVectors(k, x); const g = this.gr * this.dickG, sch = p[i].distanceTo(p[Math.min(N - 1, i + 1)] || p[i]) / (L / (N - 1)) || this.gr; this.w[i].makeBasis(x.clone().multiplyScalar(g), y.clone().multiplyScalar(g), k.clone().multiplyScalar(i < N - 1 ? Math.max(0.2, sch) : this.gr)).setPosition(p[i]); b['w' + i].matrixWorld.multiplyMatrices(this.g.matrixWorld, this.w[i]); }
        const kk = this.w[0].clone(), an = (n, eltern, rx, ry, rz, s) => { const a = r[n].clone().sub(r[eltern === 'w0' ? 'w0' : eltern]); h.makeRotationFromEuler(new T.Euler(rx, ry, rz)).scale(V(s, s, s)).setPosition(a); return h.clone(); };
        x.setFromMatrixColumn(kk, 0).normalize(); y.setFromMatrixColumn(kk, 1).normalize(); k.setFromMatrixColumn(kk, 2).normalize(); m.makeBasis(x.multiplyScalar(this.gr), y.multiplyScalar(this.gr), k.multiplyScalar(this.gr)).setPosition(p[0]);
        const bl = this.blick || [0, 0], K = m.clone().multiply(an('kopf', 'w0', bl[0] + Math.sin(t * 1.7) * 0.06, bl[1] + Math.sin(t * 1.1) * 0.12, 0, this.kopfG)), W = this.g.matrixWorld; b.kopf.matrixWorld.multiplyMatrices(W, K); this.kopfM = b.kopf.matrixWorld;
        b.kiefer.matrixWorld.multiplyMatrices(W, K.clone().multiply(an('kiefer', 'kopf', this.maul + 0.05 * Math.sin(t * 3), 0, 0, 1))); b.horn.matrixWorld.multiplyMatrices(W, K.clone().multiply(an('horn', 'kopf', 0, 0, 0, this.hornG)));
        for (const [n, i] of [['bvL', 3], ['bvR', 3], ['bhL', 9], ['bhR', 9]]) { const s = n.endsWith('L') ? 1 : -1; m.copy(this.w[i]); x.setFromMatrixColumn(m, 0).normalize().multiplyScalar(this.gr * this.dickG); y.setFromMatrixColumn(m, 1).normalize().multiplyScalar(this.gr * this.dickG); k.setFromMatrixColumn(m, 2).normalize().multiplyScalar(this.gr * this.dickG); m.makeBasis(x, y, k).setPosition(p[i]); b[n].matrixWorld.multiplyMatrices(W, m.clone().multiply(an(n, 'w' + i, 0.45 + 0.35 * Math.sin(t * 2.4 + s + i), 0, 0, 1))); }
    }
    ort(x = 0, y = 0.02, z = 0.62) { return V(x, y, z).applyMatrix4(this.kopfM || this.g.matrixWorld); }
    szene(s) { s.add(this.g); this.s = s; this.g.updateMatrixWorld(true); return this; }
    weg() { this.s && this.s.remove(this.g); this.F.mat.dispose(); this.F.schatten && this.F.schatten.material.dispose(); this.F.netz.skeleton.dispose(); }
}
// ready-made ways through the air
export const WEGE = {
    // hovering S beside someone; ort = neck, blick = heading in degrees
    schwebe: (ort, blick, gr) => (s, t) => { const w = blick * Math.PI / 180, l = s * L * gr.gr * gr.lang, q = Math.sin(s * 7.5 - t * 2.2) * 0.30 * gr.gr * Math.min(1, s * 3), a = -l * (0.55 + 0.1 * Math.sin(t)) + 0.0, hoch = Math.sin(s * 5.6 - t * 1.6) * 0.42 * gr.gr * Math.min(1, s * 2.5) + s * 0.55 * gr.gr; return V(ort.x + Math.sin(w) * a + Math.cos(w) * q, ort.y + hoch + Math.sin(t * 1.3) * 0.08, ort.z + Math.cos(w) * a - Math.sin(w) * q); },
    // circles upwards around a point
    spirale: (ort, r, hoch, gr, tempo = 2.4) => (s, t) => { const w = t * tempo - s * L * gr.gr * gr.lang / r; return V(ort.x + Math.cos(w) * r, ort.y + hoch * (0.5 + 0.5 * Math.sin(t * 0.7)) - s * 0.9 * gr.gr + Math.sin(w * 2) * 0.12, ort.z + Math.sin(w) * r); },
    // along a curve; k(t) = position of the head on it
    kurve: (kurve, kopf, gr) => { const Ln = kurve.getLength(); return (s, t) => { const u = kopf() - s * L * gr.gr * gr.lang / Ln; const p = kurve.getPointAt(Math.min(1, Math.max(0, u))); if (u < 0) { p.addScaledVector(kurve.getTangentAt(0), u * Ln); } if (u > 1) { p.addScaledVector(kurve.getTangentAt(1), (u - 1) * Ln); } p.y += Math.sin(s * 8 - t * 5) * 0.14 * gr.gr; return p; }; }
};

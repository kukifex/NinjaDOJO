/* darsteller.js - an actor: figure + joints + face + scarf + the player for movement sequences. Bodies move with 12 pictures a second,
   camera and effects with the full rate - like in a drawn film. */
import * as T from '../lib/three.module.js';
import { hole, figur } from './modell.js'; import { Gelenk, Fahne, misch, voll } from './gelenk.js'; import { gesicht } from './gesicht.js'; import { P } from './posen.js'; import { TEAM } from './team.js'; import { fratze } from './fratze.js'; import { schattenMat } from './tusche.js';
const V = (x, y, z) => new T.Vector3(x, y, z);
const KURVE = { weich: t => t * t * (3 - 2 * t), zack: t => 1 - Math.pow(1 - t, 4), hol: t => t * t, gerade: t => t, feder: t => 1 + Math.pow(2, -9 * t) * Math.sin((t * 8 - 0.75) * 2.094) * -1 };
export class Darsteller {
    constructor(F, o) { this.F = F; this.g = F.g; this.o = o; this.G = new Gelenk(F); this.jetzt = voll(P[(o.grund || 'kampf') + (o.spiegel ? 'R' : '')]); this.von = voll(this.jetzt); this.ziel = voll(this.jetzt); this.t = 0; this.dauer = 0; this.kurve = KURVE.weich; this.plan = []; this.takt = 0; this.uhr = Math.random() * 9; this.fahnen = []; this.wind = V(-0.9, 0.2, -0.3); this.atmet = 1; this.fps = 12; this.lauf = null; this.gr = o.groesse || 1; this.g.scale.setScalar(this.gr); this.laune = ''; this.setzeLaune(o.laune || 'fest'); this.v0 = V(0, 0, 0); this.anhang = {}; }
    static async neu(id, o = {}) {
        const t = TEAM[id] || {}, d = { ...t, ...o }, F = figur(await hole(o.modell || t.modell || id), o.farben || t.farben || [], d.figur), a = new Darsteller(F, { ...d, id });
        if (d.schal !== 0 && t.element) { a.F.mat.side = T.DoubleSide; for (const k of [0, 1]) { const f = new Fahne(F.mat, { zone: 90 + k, lang: (d.schalLang || 0.72) + k * 0.16, breit: d.schalBreit || 0.11, phase: k * 2.1, farbe: 7 }); a.fahnen.push([f, (k - 0.5) * 0.07]); } }
        if (d.waffe) { a.haenge(d.waffe, d.waffeHand || 'handR', d.waffeFarben || d.farben); await a.anhang[d.waffe]?.da; }
        return a;
    }
    haenge(modell, knochen, farben) { const o = { netz: null, gruppe: new T.Group() }; this.anhang[modell] = o; o.da = hole(modell).then(t => { const f = figur(t, farben || [], { schattenFarbe: undefined }); const r = this.F.ruhe[knochen]; f.g.position.set(0, 0, 0); o.f = f; o.gruppe.add(f.g); o.knochen = knochen; f.b.ort.matrixAutoUpdate = true; f.b.ort.position.set(0, 0, 0); }); this.F.b[knochen].add(o.gruppe); return o; }
    szene(s) { s.add(this.g); for (const [f] of this.fahnen) { s.add(f.netz); } this.s = s; return this; }
    weg() { if (this.s) { this.s.remove(this.g); for (const [f] of this.fahnen) { this.s.remove(f.netz); f.netz.geometry.dispose(); } } this.F.mat.dispose(); this.F.schatten && this.F.schatten.material.dispose(); this.F.netz.skeleton.dispose(); }
    sichtbar(v) { this.g.visible = v; for (const [f] of this.fahnen) { f.netz.visible = v; } }
    setzeLaune(l) { if (l === this.laune) { return; } this.laune = l; const u = this.F.mat.uniforms; if (this.o.gesicht) { u.uGesicht.value = gesicht(this.o.id, this.o.gesicht, l); } else if (this.o.fratze) { u.uGesicht.value = fratze(this.o.fratze, l); } }
    // steps: [pose or { ...pose }, seconds, curve?, function?]
    spiele(plan, danach) { this.plan = plan.slice(); this.danach = danach || null; this.naechste(); return this; }
    naechste() { if (!this.plan.length) { this.dauer = 0; const d = this.danach; this.danach = null; d && d(); return; } const [p, s, k, fn] = this.plan.shift(); misch(this.jetzt, this.jetzt, 0, this.von); this.ziel = typeof p === 'string' ? P[this.o.spiegel ? (p.endsWith('R') ? p.slice(0, -1) : p + 'R') : p] : p.kampfVoll || (p.kampfVoll = voll(p)); this.t = 0; this.dauer = Math.max(0.001, s); this.kurve = KURVE[k || 'weich']; fn && fn(); }
    pose(p, s = 0.25, k) { return this.spiele([[p, s, k]]); }
    // move the whole figure: along an arc of the height hoch
    geh(ziel, s, hoch = 0, k = 'weich', fn) { this.lauf = { a: this.g.position.clone(), b: ziel.clone(), t: 0, d: s, hoch, k: KURVE[k], fn }; return this; }
    schritt(dt, dtEcht = dt) {
        this.uhr += dt; if (this.lauf) { const l = this.lauf; l.t += dt; const t = Math.min(1, l.t / l.d), k = l.k(t); this.g.position.lerpVectors(l.a, l.b, k); this.g.position.y += l.hoch * 4 * k * (1 - k); if (t >= 1) { this.lauf = null; l.fn && l.fn(); } }
        if (this.dauer) { this.t += dt; if (this.t >= this.dauer) { misch(this.von, this.ziel, 1, this.jetzt); const rest = this.t - this.dauer; this.naechste(); this.t = this.dauer ? Math.min(rest, this.dauer) : 0; this.takt = 9; } }
        this.takt += dt * this.fps; if (this.takt >= 1) { this.takt = this.takt > 2 ? 0 : this.takt - 1; if (this.dauer) { misch(this.von, this.ziel, this.kurve(Math.min(1, this.t / this.dauer)), this.jetzt); } this.G.setze(this.jetzt, Math.sin(this.uhr * 2.4) * this.atmet); this.blinzeln(); }
        this.g.updateMatrixWorld(true); this.G.lege(); for (const k in this.anhang) { this.anhang[k].gruppe.updateMatrixWorld(true); }
        if (this.fahnen.length) { for (const [f, x] of this.fahnen) { f.schritt(dtEcht, this.G.ort('hals', x, 0.035, -0.10, V()), this.wind); } }
    }
    blinzeln() { if (this.dauer || !this.o.gesicht) { return; } const z = this.uhr % 4.3; if (z < 0.12 && this.laune === 'fest') { this.setzeLaune('zu'); this.zuruck = 1; } else if (z >= 0.12 && this.laune === 'zu' && this.zuruck) { this.zuruck = 0; this.setzeLaune('fest'); } }
    ort(n, x, y, z) { return this.G.ort(n, x, y, z, V()); }
}
export { P, V, KURVE };

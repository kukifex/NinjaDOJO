/* buehne.js - the stage: one renderer, the camera with cuts, shakes and slow motion, the ink wipe between scenes, automatic quality. */
import * as T from '../lib/three.module.js'; import { NJ, melde } from './kern.js'; import { Druck, ALLG } from './tusche.js'; import { Effekte } from './effekt.js'; import { baueWelt } from './welten.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const B = { d: null, e: null, s: null, k: null, welt: null, stufe: 1 };
const STUFEN = [[2.0, 4, 1], [1.6, 4, 1], [1.35, 4, 0.8], [1.1, 2, 0.6], [0.9, 0, 0.45], [0.72, 0, 0.35]];
export function anfang(cv) {
    B.d = new Druck(cv, { behalten: NJ.q.has('test') || NJ.q.has('behalten') }); B.cv = cv; B.k = new T.PerspectiveCamera(30, 1.4, 0.1, 90); B.kam = new Kamera(B.k); const g = NJ.einst.guete; B.stufe = g === 'hoch' ? 0 : g === 'spar' ? 3 : 1; if (NJ.q.has('stufe')) { B.stufe = +NJ.q.get('stufe'); } groesse(); window.addEventListener('resize', groesse);
    NJ.an('bild', (dt, echt) => { ALLG.uZeit.value += dt; ALLG.uTakt.value = Math.floor(ALLG.uZeit.value * 8); B.kam.schritt(dt, echt); wischSchritt(echt); messe(); if (B.d.u.uSchlag.value && NJ.echt >= schlagBis) { B.d.u.uSchlag.value = 0; } });
}
export function groesse() { const w = window.innerWidth, h = window.innerHeight; B.b = w; B.h = h; const st = STUFEN[B.stufe], dichte = Math.min(window.devicePixelRatio || 1, st[0]) * (NJ.q.has('dpr') ? +NJ.q.get('dpr') : 1); if (B.d.ziel.samples !== st[1]) { B.d.ziel.dispose(); B.d.ziel.samples = st[1]; } B.d.groesse(w, h, Math.min(dichte, 2600 / Math.max(w, h))); if (B.e) { B.e.menge = st[2]; } const e = Math.min(h, w * 0.76) / 1000; document.documentElement.style.setProperty('--e', e + 'px'); NJ.e = e; document.documentElement.style.fontSize = e * 10 + 'px'; NJ.ruf('groesse'); }
// frame time decides about resolution, particles and edge smoothing; only downwards, one step at a time
let mess = [], ruheBis = 0; function messe() { if (NJ.einst.guete !== 'auto' || NJ.vonHand || document.hidden || NJ.echt < ruheBis || NJ.wechselt()) { mess = []; return; } if (NJ.roh > 4 && NJ.roh < 200) { mess.push(NJ.roh); } if (mess.length >= 70) { const s = mess.slice().sort((a, b) => a - b), m = s[35], q = s[59]; mess = []; if ((m > 19 || q > 27) && B.stufe < STUFEN.length - 1 && !NJ.q.has('stufe')) { B.stufe++; ruheBis = NJ.echt + 3; groesse(); } } }

class Kamera {
    constructor(k) { this.k = k; this.p = V(0, 1.5, 7); this.b = V(0, 1.2, 0); this.zp = this.p.clone(); this.zb = this.b.clone(); this.f = this.zf = 30; this.r = this.zr = 0; this.zack = 0; this.weich = 5; this.lebt = 1; this.v = V(); }
    // o: weich (speed), f (angle of view), r (roll in degrees), sofort
    zu(p, b, o = {}) { this.zp.copy(p); this.zb.copy(b); this.zf = o.f || 30; this.zr = (o.r || 0) * Math.PI / 180; this.weich = o.weich || 5; if (o.sofort) { this.p.copy(p); this.b.copy(b); this.f = this.zf; this.r = this.zr; } return this; }
    ruettel(s) { this.zack = Math.max(this.zack, s); }
    schritt(dt, echt) { const a = 1 - Math.exp(-this.weich * echt * (NJ.pause ? 0 : 1)); this.p.lerp(this.zp, a); this.b.lerp(this.zb, a); this.f += (this.zf - this.f) * a; this.r += (this.zr - this.r) * a; this.zack *= Math.exp(-7 * echt); const t = NJ.echt, z = this.zack, w = 0.012 * this.lebt; this.k.position.set(this.p.x + Math.sin(t * 0.7) * w + Math.sin(t * 61) * z * 0.09, this.p.y + Math.sin(t * 0.9 + 1) * w + Math.sin(t * 53 + 2) * z * 0.09, this.p.z); this.k.fov = this.f * Math.max(1, 1.36 / (B.b / B.h)); this.k.lookAt(this.b.x + Math.sin(t * 47) * z * 0.05, this.b.y + Math.sin(t * 59 + 1) * z * 0.05, this.b.z); this.k.rotateZ(this.r + Math.sin(t * 41) * z * 0.012); this.k.updateMatrixWorld(); }
}
// a fresh scene with a world; the worlds of the last two scenes stay in memory
const welten = new Map();
export async function szeneMit(nr) {
    if (B.e) { B.e.leeren(); if (B.s) { B.s.remove(B.e.t.netz); if (B.welt) { B.s.remove(B.welt.g); } } } B.s = new T.Scene(); if (!B.e) { B.e = new Effekte(B.s); } else { B.e.s = B.s; B.s.add(B.e.t.netz); } B.e.menge = STUFEN[B.stufe][2]; B.welt = null; tempo(0); B.d.u.uSchlag.value = 0; B.d.u.uBlass.value = 0; B.k.up.set(0, 1, 0);
    if (nr != null) { if (!welten.has(nr)) { if (welten.size >= 2) { const [a, w] = welten.entries().next().value; w.weg(); welten.delete(a); } welten.set(nr, await baueWelt(nr)); } const w = welten.get(nr); welten.delete(nr); welten.set(nr, w); B.welt = w; B.s.add(w.g); w.licht(); } return B.s;
}
export function weltZeit() { if (B.welt) { B.welt.zeit(ALLG.uZeit.value); } }
export function zeichne(kam = B.k, poly = null) { if (!poly) { B.d.r.info.reset(); } B.d.zeichne(B.s, kam, poly); }
export function tempo(v, x = 0.5, y = 0.5) { B.d.u.uTempo.value = v; B.d.u.uMitte.value.set(x, y); }
export function tempoAuf(ort) { const p = ort.clone().project(B.k); return [p.x * 0.5 + 0.5, p.y * 0.5 + 0.5]; }
// black-and-white impact picture, at most two in a second
let schlagZeit = -9, schlagBis = 0; export function schlagbild(s = 0.07, art = 1) { if (NJ.echt - schlagZeit < 0.5) { return; } schlagZeit = NJ.echt; B.d.u.uSchlag.value = art; schlagBis = NJ.echt + s; }
export async function zeitlupe(k, s) { NJ.zeitlupe = k; const t = NJ.echt + s, l = NJ.lauf(); await NJ.bis(() => NJ.echt >= t); if (l === NJ.lauf()) { NJ.zeitlupe = 1; } }

// ink wipe
let w = { von: 0, t: 0, d: 0, an: false, ok: null }; NJ.wische = (zu, farbe) => new Promise(ok => { if (w.ok) { w.ok(); } B.d.u.uWischF.value.set(farbe || '#150e1b'); w = { zu, t: 0, d: zu ? 0.42 : 0.5, an: true, ok }; document.body.classList.toggle('wisch', zu); if (NJ.vonHand) { B.d.u.uWisch.value = zu ? 1 : 0; w.an = false; ok(); } });
function wischSchritt(dt) { if (!w.an) { return; } w.t += dt; const k = Math.min(1, w.t / w.d); B.d.u.uWisch.value = w.zu ? Math.max(0.001, k) : k >= 1 ? 0 : 1 + k; if (NJ.szene === null && w.zu) { try { B.s && zeichne(); } catch (e) { melde(e); } } if (k >= 1) { w.an = false; const o = w.ok; w.ok = null; o && o(); } }
export { V, T };

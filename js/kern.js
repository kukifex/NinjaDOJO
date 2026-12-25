/* kern.js - the heart: version, settings, saved game, clock, scenes. Everything waits on the game's own clock (NJ.warte), so slow motion,
   pause and fast tests work everywhere. window.NJ is the only global. */
export const NJ = window.NJ = {
    VERSION: '1.0.0', q: new URLSearchParams(location.search), jetzt: 0, zeitlupe: 1, pause: false, szene: null, szenen: {}, fehler: [], horcher: {}, einst: { ton: true, musik: true, stimme: true, guete: 'auto', tempo: false }, stand: null
};
const KEY = 'ninjadojo-stand', EKEY = 'ninjadojo-einst';
export const LEER = () => ({ v: 1, lern: null, welten: [0, 0, 0, 0, 0], finale: [0, 0, 0, 0, 0], drachen: { rokan: 0, zefi: 0, nilo: 0, bramo: 0, lumi: 0 }, steine: 0, besitz: [], trage: {}, dojo: {}, bilder: {}, mandala: {}, held: 'rokan', gezeigt: {}, runden: 0 });
export function lade() { try { const t = JSON.parse(localStorage.getItem(KEY) || 'null'); NJ.stand = Object.assign(LEER(), t || {}); } catch (e) { NJ.stand = LEER(); } try { Object.assign(NJ.einst, JSON.parse(localStorage.getItem(EKEY) || '{}')); } catch (e) { /* defaults */ } }
export function sichere() { try { localStorage.setItem(KEY, JSON.stringify(NJ.stand)); } catch (e) { /* full or private mode: play on */ } }
export function sichereEinst() { try { localStorage.setItem(EKEY, JSON.stringify(NJ.einst)); } catch (e) { /* ignore */ } }
NJ.sichere = sichere;
NJ.an = (n, f) => { (NJ.horcher[n] || (NJ.horcher[n] = [])).push(f); }; NJ.ruf = (n, ...a) => { (NJ.horcher[n] || []).forEach(f => { try { f(...a); } catch (e) { melde(e); } }); };
export function melde(e) { const t = (e && e.message || e) + ' ' + ((e && e.stack || '').split('\n').slice(1, 4).join(' | ')); if (NJ.fehler.length < 40) { NJ.fehler.push(t); } if (NJ.q.has('zeig')) { let d = document.getElementById('fehler'); if (!d) { d = document.createElement('pre'); d.id = 'fehler'; d.style.cssText = 'position:fixed;z-index:9999;left:0;bottom:0;max-width:90vw;background:#a00;color:#fff;font:12px monospace;margin:0;padding:6px;white-space:pre-wrap'; document.body.appendChild(d); } d.textContent += t + '\n'; } console.error(e); }
window.addEventListener('error', e => melde(e.error || e.message)); window.addEventListener('unhandledrejection', e => melde(e.reason));

// ---------- waiting on the game clock ----------
let warten = [], lauf = 1; NJ.lauf = () => lauf;
/* resolves after s seconds of game time; belongs to the current scene: after leaving it never continues */
NJ.warte = s => new Promise(ok => { warten.push({ t: NJ.jetzt + s, ok, lauf }); });
NJ.bis = fn => new Promise(ok => { warten.push({ fn, ok, lauf }); });       // until fn() is true
NJ.takt = (s, fn, l = lauf) => { let t = 0; const w = { fn: () => { if (l !== lauf) { return true; } t += NJ.dt; const k = Math.min(1, t / s); fn(k); return k >= 1; }, ok: null, lauf: l }; const p = new Promise(ok => { w.ok = ok; }); warten.push(w); return p; };       // fn(0..1) every picture
export const VERWORFEN = Symbol('scene left');
export const aufLauf = fn => { const l = lauf; return (...a) => { if (l === lauf) { return fn(...a); } }; };
function warteSchritt() { if (!warten.length) { return; } const alt = warten; warten = []; for (const w of alt) { if (w.lauf !== lauf) { continue; } let fertig = false; try { fertig = w.fn ? w.fn() : NJ.jetzt >= w.t; } catch (e) { melde(e); fertig = true; } if (fertig) { w.ok(); } else { warten.push(w); } } }

// ---------- scenes: { start(o), schritt(dt, dtEcht), zeichne(), ende(), ruhig } ----------
let wechsel = null;
NJ.geh = (name, o = {}) => { if (wechsel) { return wechsel; } return (wechsel = (async () => { const s = NJ.szenen[name]; try { await NJ.wische(true, o.farbe); if (NJ.szene) { lauf++; warten = warten.filter(w => w.lauf === lauf); NJ.ruf('ende', NJ.szene.name); try { NJ.szene.ende && NJ.szene.ende(); } catch (e) { melde(e); } } NJ.zeitlupe = 1; NJ.pause = false; NJ.szene = null; document.body.dataset.szene = name; const neu = Object.assign(Object.create(s), { name }); NJ.ruf('szene', name, o); await neu.start(o); NJ.szene = neu; } catch (e) { melde(e); if (name !== 'start') { wechsel = null; return NJ.geh('start'); } } wechsel = null; NJ.wische(false); neuAn(name, o); })()); };
function neuAn(name, o) { if (NJ.szene && NJ.szene.los) { Promise.resolve().then(() => NJ.szene.los(o)).catch(e => { if (e !== VERWORFEN) { melde(e); } }); } }
NJ.wechselt = () => !!wechsel;

// ---------- loop ----------
let vorher = 0; NJ.dt = 0; NJ.bilder = 0; NJ.echt = 0;
export function schritt(dtEcht) { NJ.echt += dtEcht; if (NJ.pause) { NJ.dt = 0; NJ.ruf('bild', 0, dtEcht); return; } const dt = dtEcht * NJ.zeitlupe; NJ.dt = dt; NJ.jetzt += dt; warteSchritt(); if (NJ.szene) { try { NJ.szene.schritt && NJ.szene.schritt(dt, dtEcht); } catch (e) { melde(e); } } NJ.ruf('bild', dt, dtEcht); }
function bild(t) { requestAnimationFrame(bild); if (NJ.vonHand) { return; } const dt = Math.min(0.05, (t - vorher) / 1000 || 0.016); NJ.roh = t - vorher; vorher = t; if (document.hidden) { return; } schritt(dt); try { if (NJ.szene && NJ.szene.zeichne) { NJ.szene.zeichne(); } } catch (e) { melde(e); } NJ.bilder++; NJ.ruf('nachbild', dt); }
export function los() { requestAnimationFrame(bild); }

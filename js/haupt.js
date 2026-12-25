/* haupt.js - start of the app */
import { NJ, lade, los, melde } from './kern.js'; import { anfang, B } from './buehne.js'; import { an as tonAn } from './ton.js'; import { ui } from './ui.js';
import './kampf.js'; import './finale.js';
const q = NJ.q;
// figures and pictures for playing without internet: small portions in quiet moments, never while a new version is on its way
function daten() { const sw = navigator.serviceWorker, spaeter = ms => setTimeout(hole, ms), hole = () => { const c = sw.controller, F = window.FRISCH; if (!c || !F || F.zustand === 'laedt' || F.zustand === 'pruefe' || document.hidden) { spaeter(4000); return; } const k = new MessageChannel(); k.port1.onmessage = e => { if (e.data > 0) { spaeter(NJ.szene && NJ.szene.name === 'start' ? 500 : 1500); } }; c.postMessage('daten', [k.port2]); }; if (sw && (window.FRISCH || {}).zustand !== 'aus') { spaeter(3000); } }
(async () => {
    lade(); window.addEventListener('pointerdown', tonAn, true); window.addEventListener('keydown', tonAn, true); for (const e of ['gesturestart', 'contextmenu', 'dblclick']) { document.addEventListener(e, x => x.preventDefault()); } document.addEventListener('touchmove', x => { if (!x.target.closest || !x.target.closest('.rollbar')) { x.preventDefault(); } }, { passive: false });
    anfang(document.getElementById('feld')); if (q.has('bildrate')) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;right:6px;bottom:4px;z-index:90;font:12px monospace;color:#fff;background:#000a;padding:3px 6px;pointer-events:none'; document.body.appendChild(d); let n = 0, t = performance.now(), m = 0; NJ.an('nachbild', () => { n++; m = Math.max(m, NJ.roh || 0); const j = performance.now(); if (j - t > 1000) { d.textContent = (n * 1000 / (j - t)).toFixed(0) + ' B/s  max ' + m.toFixed(0) + ' ms  Stufe ' + B.stufe + '  ' + B.d.w + 'x' + B.d.h + '  ' + B.d.r.info.render.calls + ' Aufrufe ' + (B.d.r.info.render.triangles / 1000).toFixed(0) + 'k'; n = 0; m = 0; t = j; } }); }
    const extra = await Promise.all(['./start.js', './karte.js', './malen.js', './dojo.js', './eltern.js', './nutzung-app.js'].map(p => import(p).catch(e => { melde(e); }))); void extra; los(); const d = q.get('demo'); document.getElementById('lade').classList.add('weg');
    if (q.has('test')) { const m = await import('../tests/t-' + (q.get('testname') || 'app') + '.js'); await m.default(); return; }
    // first the question for a new version, then the loading of the title picture
    if (!d && window.FRISCH) { window.FRISCH.start({ version: NJ.VERSION, ruhig: () => (document.body.dataset.szene || 'start') === 'start', zeigen: () => document.body.dataset.szene === 'start' }); }
    if (d) { const m = await import('./demo.js'); await m.demo(d); } else { await NJ.geh('start'); daten(); }
})().catch(melde); void ui;

/* haupt.js - start of the app */
import { NJ, lade, los, melde } from './kern.js'; import { anfang, B } from './buehne.js'; import { an as tonAn } from './ton.js'; import { ui } from './ui.js';
import './kampf.js'; import './finale.js';
const q = NJ.q;
(async () => {
    lade(); window.addEventListener('pointerdown', tonAn, true); window.addEventListener('keydown', tonAn, true); for (const e of ['gesturestart', 'contextmenu', 'dblclick']) { document.addEventListener(e, x => x.preventDefault()); } document.addEventListener('touchmove', x => { if (!x.target.closest || !x.target.closest('.rollbar')) { x.preventDefault(); } }, { passive: false });
    anfang(document.getElementById('feld')); if (q.has('bildrate')) { const d = document.createElement('div'); d.style.cssText = 'position:fixed;right:6px;bottom:4px;z-index:90;font:12px monospace;color:#fff;background:#000a;padding:3px 6px;pointer-events:none'; document.body.appendChild(d); let n = 0, t = performance.now(), m = 0; NJ.an('nachbild', () => { n++; m = Math.max(m, NJ.roh || 0); const j = performance.now(); if (j - t > 1000) { d.textContent = (n * 1000 / (j - t)).toFixed(0) + ' B/s  max ' + m.toFixed(0) + ' ms  Stufe ' + B.stufe + '  ' + B.d.w + 'x' + B.d.h + '  ' + B.d.r.info.render.calls + ' Aufrufe ' + (B.d.r.info.render.triangles / 1000).toFixed(0) + 'k'; n = 0; m = 0; t = j; } }); }
    const extra = await Promise.all(['./start.js', './karte.js', './malen.js', './dojo.js', './eltern.js', './nutzung-app.js'].map(p => import(p).catch(e => { melde(e); }))); void extra; los(); const d = q.get('demo'); document.getElementById('lade').classList.add('weg');
    if (q.has('test')) { const m = await import('../tests/t-' + (q.get('testname') || 'app') + '.js'); await m.default(); return; }
    if (d) { const m = await import('./demo.js'); await m.demo(d); } else { await NJ.geh('start'); }
    if (window.FRISCH) { window.FRISCH.start({ version: NJ.VERSION, ruhig: () => NJ.szene && NJ.szene.name === 'start', zeigen: () => document.body.dataset.szene === 'start' }); }
})().catch(melde); void ui;

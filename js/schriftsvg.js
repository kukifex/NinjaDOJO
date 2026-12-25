/* schriftsvg.js - brush lettering as SVG strokes (tasks inside the fields, numbers on paint pots) */
import { ZEICHEN } from './pinsel.js';
export function schriftSvg(t, x, y, h, f = '#150e1b') { let w = 0; const l = [...String(t)]; for (const c of l) { w += (ZEICHEN[c] || ZEICHEN['?'])[0] * h + h * 0.06; } let X = x - (w - h * 0.06) / 2, s = ''; for (const c of l) { const g = ZEICHEN[c] || ZEICHEN['?']; for (const p of g.slice(1)) { s += 'M' + p.map(q => (X + q[0] * h).toFixed(1) + ' ' + (y - h / 2 + q[1] * h).toFixed(1)).join('L'); } X += g[0] * h + h * 0.06; } return `<path d="${s}" fill="none" stroke="${f}" stroke-width="${(h * 0.13).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`; }
export const aufgText = f => f.frage.filter(x => x !== null && x !== '=').join('');
export const textHoehe = (t, r) => { let w = 0; for (const c of t) { w += (ZEICHEN[c] || ZEICHEN['?'])[0] + 0.06; } return Math.min(58, 2 * r * 0.92 / w, r * 1.25); };

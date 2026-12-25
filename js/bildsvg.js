/* bildsvg.js - a colouring picture as SVG markup (screen, small preview, paper) */
import { MALFARBEN } from './malfarben.js';
export const pf = (d, f, x = '') => `<path d="${d}" fill="${f}" fill-rule="evenodd"${x}/>`;
const rand = (m, d) => m.linien ? `<path d="${d}" fill="none" stroke="#150e1b" stroke-width="7" stroke-linejoin="round"/>` : '';
/* o: bunt = filled; zusatz(field, i) = markup on top of a field (tasks) */
export function bildSvg(m, o = {}) { return `<rect width="${m.b}" height="${m.h}" fill="${o.grund || '#fffdf6'}"/>` + m.f.map((f, i) => `<g class="fg" data-i="${i}">` + pf(f.d, o.bunt ? MALFARBEN[f.c] : o.grund || '#fffdf6', ` class="feldf" data-i="${i}"`) + '<g class="farbe"></g>' + rand(m, f.d) + '</g>').join('') + `<g class="fest">${m.z.map(f => pf(f.d, o.bunt || o.augen ? f.c : '#fffdf6')).join('')}</g>` + (m.t ? pf(m.t, '#150e1b', ' class="linie"') : '') + (o.zusatz ? m.f.map(o.zusatz).join('') : ''); }

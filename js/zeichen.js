/* zeichen.js - the five element signs in brush strokes (chest, seals, power meter) */
import * as T from '../lib/three.module.js'; import { leinwand, strich, TINTE } from './pinsel.js';
const Z = {
    feuer: [[[50, 90], [22, 74], [24, 46], [44, 30], [50, 8]], [[50, 8], [62, 34], [80, 50], [74, 78], [50, 90]], [[50, 76], [42, 62], [54, 46]]], sturm: [[[84, 40], [74, 16], [40, 12], [18, 38], [28, 72], [58, 84], [76, 64], [62, 42], [44, 50], [50, 62]]],
    eis: [[[50, 8], [50, 50], [50, 92]], [[14, 28], [50, 50], [86, 72]], [[14, 72], [50, 50], [86, 28]], [[38, 16], [50, 28], [62, 16]], [[38, 84], [50, 72], [62, 84]]], erde: [[[8, 82], [30, 40], [40, 22], [52, 48]], [[44, 60], [64, 34], [92, 82]], [[8, 86], [50, 82], [92, 87]]], licht: [[[50, 30], [32, 36], [30, 60], [50, 70], [70, 60], [68, 38], [50, 30]], [[50, 6], [50, 18]], [[50, 82], [50, 94]], [[6, 50], [18, 50]], [[82, 50], [94, 50]], [[18, 18], [27, 27]], [[82, 18], [73, 27]], [[18, 82], [27, 73]], [[82, 82], [73, 73]]]
};
export function maleZeichen(c, el, x, y, g, farbe = TINTE, dick = 0.13) { Z[el].forEach((p, i) => strich(c, p.map(q => [x + q[0] / 100 * g, y + q[1] / 100 * g]), { farbe, breit: g * dick, saat: i + 3, trocken: 0.25, schritt: Math.max(2, g / 50) })); }
const t = {}; export function zeichenTextur(el, farbe) { const k = el + farbe; if (!t[k]) { const [cv, c] = leinwand(128, 128); maleZeichen(c, el, 10, 10, 108, farbe, 0.15); t[k] = new T.CanvasTexture(cv); } return t[k]; }

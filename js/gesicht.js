/* gesicht.js - drawn faces: eyes, brows and small marks as pictures that are projected onto the head. One picture per mood. */
import * as T from '../lib/three.module.js';
export const LAUNEN = ['fest', 'wild', 'froh', 'staun', 'kneif', 'zwinker', 'ruhig', 'zu'];
const S = 512; let x0 = -0.13, y1 = 1.44, br = 0.26; const X = m => (m - x0) / br * S, Y = m => S - (m - y1) / br * S;       // metres of the head -> picture
function pinsel(c, p, b0, b1, farbe) {        // brush line through points, thick in the middle
    c.fillStyle = farbe; const n = 24, o = [], w = [];
    const q = t => { const k = t * (p.length - 1), i = Math.min(p.length - 2, k | 0), f = k - i, a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; return [0, 1].map(j => 0.5 * (2 * b[j] + (d[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * f * f + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * f * f * f)); };
    for (let i = 0; i <= n; i++) { const t = i / n, a = q(t), b = q(Math.min(1, t + 0.02)), z = q(Math.max(0, t - 0.02)), dx = b[0] - z[0], dy = b[1] - z[1], l = Math.hypot(dx, dy) || 1, r = (b0 + (b1 - b0) * t) * (0.35 + 0.65 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.86 + 0.14)), 0.7)) / 2; o.push([a[0] - dy / l * r, a[1] + dx / l * r]); w.push([a[0] + dy / l * r, a[1] - dx / l * r]); }
    c.beginPath(); o.concat(w.reverse()).forEach((a, i) => i ? c.lineTo(a[0], a[1]) : c.moveTo(a[0], a[1])); c.closePath(); c.fill();
}
/* o: iris, braue (colour), brauen (thickness), schraeg (tilt of the eyes), hoch (eye height), wimpern, sprossen, narbe, streif (war paint), abstand */
export function male(o, laune) {
    [x0, y1, br] = o.ort || [-0.13, 1.44, 0.26]; const cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d'); c.lineJoin = c.lineCap = 'round';
    const ink = '#150e1b', ab = o.abstand || 0.052, y0 = 1.566 + (o.dy || 0);
    if (o.streif) { c.fillStyle = o.streif; c.beginPath(); c.moveTo(X(-0.13), Y(y0 + 0.004)); c.lineTo(X(0.13), Y(y0 + 0.004)); c.lineTo(X(0.13), Y(y0 - 0.026)); c.lineTo(X(-0.13), Y(y0 - 0.026)); c.fill(); }
    for (const s of [-1, 1]) {
        const M = (x, y) => [X(s * (ab + x)), Y(y0 + y)], w = o.breit || 0.039, h = (o.hoch || 0.034), sch = o.schraeg ?? 0.006;
        const L = laune === 'zwinker' && s === 1 ? 'froh' : laune === 'zwinker' ? 'fest' : laune, auf = { fest: 0.82, wild: 0.70, staun: 1.22, ruhig: 0.62 }[L] || 1, zorn = { fest: 0.55, wild: 1.15, ruhig: 0, staun: -0.4 }[L] || 0;
        if (L === 'froh') { pinsel(c, [M(-w, -0.010), M(-w * 0.35, h * 0.52), M(w * 0.5, h * 0.50), M(w * 1.12, -0.008)], 17, 15, ink); }
        else if (L === 'zu') { pinsel(c, [M(-w, -0.002), M(0, -0.013), M(w * 1.1, 0.000)], 14, 14, ink); }
        else if (L === 'kneif') { pinsel(c, [M(-w * 0.9, 0.0), M(0, 0.003), M(w, h * 0.62)], 16, 10, ink); pinsel(c, [M(-w * 0.9, 0.0), M(0, -0.004), M(w, -h * 0.60)], 16, 10, ink); }
        else {
            const oben = [M(-w, -0.006 - zorn * 0.003), M(-w * 0.55, h * auf * (0.62 - zorn * 0.30)), M(w * 0.30, h * auf * 0.92), M(w * 1.05, h * 0.30 + sch)], unten = [M(w * 1.05, h * 0.30 + sch), M(w * 0.72, -h * 0.52 * Math.min(1, auf + 0.1)), M(-w * 0.35, -h * 0.72 * Math.min(1, auf + 0.1)), M(-w, -0.006 - zorn * 0.003)];
            const form = () => { c.beginPath(); c.moveTo(...oben[0]); c.bezierCurveTo(...oben[1], ...oben[2], ...oben[3]); c.bezierCurveTo(...unten[1], ...unten[2], ...unten[3]); c.closePath(); };
            form(); c.fillStyle = '#fffdf6'; c.fill(); c.save(); form(); c.clip();
            const ix = M(-0.001 + (o.blick || 0) * s, 0.002 + (L === 'staun' ? 0.001 : 0)), r = (o.irisR || 0.0225) / 0.26 * S * (L === 'staun' ? 0.82 : 1);
            c.fillStyle = ink; c.beginPath(); c.ellipse(ix[0], ix[1], r * 1.02, r * 1.16, 0, 0, 7); c.fill();
            const g = c.createLinearGradient(0, ix[1] - r, 0, ix[1] + r); g.addColorStop(0, o.iris[1]); g.addColorStop(0.45, o.iris[1]); g.addColorStop(0.46, o.iris[0]); g.addColorStop(1, o.iris[0]); c.fillStyle = g; c.beginPath(); c.ellipse(ix[0], ix[1] + 1, r * 0.82, r * 0.97, 0, 0, 7); c.fill();
            c.fillStyle = ink; c.beginPath(); c.ellipse(ix[0], ix[1], r * 0.40, r * 0.52, 0, 0, 7); c.fill();
            c.fillStyle = 'rgba(21,14,27,.30)'; c.beginPath(); c.moveTo(...M(-w * 1.3, h * 1.6)); c.lineTo(...M(w * 1.5, h * 1.6)); c.lineTo(...M(w * 1.3, h * auf * 0.42)); c.lineTo(...M(-w * 1.3, h * auf * (0.30 - zorn * 0.2))); c.fill();
            c.fillStyle = '#fff'; c.beginPath(); c.ellipse(ix[0] - r * 0.34, ix[1] - r * 0.42, r * 0.30, r * 0.24, -0.5, 0, 7); c.fill(); c.beginPath(); c.arc(ix[0] + r * 0.36, ix[1] + r * 0.48, r * 0.12, 0, 7); c.fill(); c.restore();
            pinsel(c, [oben[0], [(oben[1][0] + oben[0][0]) / 2 * 0.4 + oben[1][0] * 0.6, oben[1][1] * 0.75 + oben[0][1] * 0.25], [oben[2][0], oben[2][1] * 0.78 + oben[3][1] * 0.22], M(w * 1.22, h * 0.36 + sch)], 13, 22, ink);
            pinsel(c, [M(w * 1.0, h * 0.14 + sch), M(w * 0.5, -h * 0.46 * Math.min(1, auf + 0.1)), M(-w * 0.3, -h * 0.55 * Math.min(1, auf + 0.1))], 8, 4, ink);
            if (o.wimpern) { for (const k of [0, 1]) { pinsel(c, [M(w * (1.02 - k * 0.2), h * (0.34 + k * 0.22) + sch), M(w * (1.45 - k * 0.16), h * (0.62 + k * 0.36) + sch)], 12, 4, ink); } }
        }
        const zo = { fest: 0.7, wild: 1.25, staun: -0.55, froh: -0.35, kneif: 0.8, ruhig: 0.1, zu: 0, zwinker: 0 }[L] ?? 0, hb = 0.036 + (o.brauenHoch || 0) + { staun: 0.012, froh: 0.007, wild: -0.007, fest: -0.003 }[L] * 1 || 0.036 + (o.brauenHoch || 0);
        const bw = (o.brauen || 1) * 23; pinsel(c, [M(-w * 0.98, hb - 0.0085 * zo), M(-w * 0.1, hb + 0.004), M(w * 0.75, hb + 0.0075 + 0.005 * zo), M(w * 1.38, hb - 0.001 + 0.007 * zo)], bw * 1.15, bw * 0.6, o.braue);
        if (o.sprossen) { c.fillStyle = o.sprossen; for (const [x, y, r] of [[-0.018, -0.033, 4], [-0.004, -0.038, 5], [0.010, -0.033, 4], [0.002, -0.029, 3]]) { const p = M(x, y); c.beginPath(); c.arc(p[0], p[1], r, 0, 7); c.fill(); } }
        if (o.narbe && s === o.narbe) { pinsel(c, [M(0.012, 0.052), M(0.020, 0.010), M(0.024, -0.040)], 9, 6, '#8d3b2c'); }
    }
    if (o.mund) { mund(c, o, laune); }
    const t = new T.CanvasTexture(cv); t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}
// faces without a mask: mouth, wrinkles, cheeks
function mund(c, o, l) {
    const y = o.mund, b = o.mundbreit || 0.030, ink = '#150e1b';
    if (l === 'staun') { c.fillStyle = '#5a1f2a'; c.beginPath(); c.ellipse(X(0), Y(y - 0.004), 16, 22, 0, 0, 7); c.fill(); }
    else if (l === 'froh' || l === 'zwinker') { c.fillStyle = '#5a1f2a'; c.beginPath(); c.moveTo(X(-b), Y(y + 0.006)); c.quadraticCurveTo(X(0), Y(y - 0.040), X(b), Y(y + 0.006)); c.quadraticCurveTo(X(0), Y(y - 0.006), X(-b), Y(y + 0.006)); c.fill(); pinsel(c, [[X(-b * 1.15), Y(y + 0.008)], [X(0), Y(y - 0.005)], [X(b * 1.15), Y(y + 0.008)]], 7, 7, ink); }
    else if (l === 'wild') { pinsel(c, [[X(-b * 1.2), Y(y - 0.006)], [X(-b * 0.2), Y(y + 0.003)], [X(b * 1.3), Y(y + 0.012)]], 8, 8, ink); }
    else if (l === 'kneif') { pinsel(c, [[X(-b), Y(y - 0.006)], [X(-b * 0.3), Y(y + 0.004)], [X(b * 0.3), Y(y - 0.005)], [X(b), Y(y + 0.004)]], 9, 8, ink); }
    else { pinsel(c, [[X(-b), Y(y + 0.004)], [X(0), Y(y - 0.004)], [X(b), Y(y + 0.005)]], 8, 7, ink); }
    if (o.falten) { for (const s of [-1, 1]) { pinsel(c, [[X(s * 0.036), Y(y + 0.030)], [X(s * 0.047), Y(y + 0.012)], [X(s * 0.044), Y(y - 0.006)]], 5, 3, o.falten); pinsel(c, [[X(s * 0.088), Y(1.560)], [X(s * 0.104), Y(1.568)]], 5, 3, o.falten); pinsel(c, [[X(s * 0.086), Y(1.548)], [X(s * 0.102), Y(1.545)]], 5, 3, o.falten); } }
    if (o.wangen) { c.fillStyle = o.wangen; for (const s of [-1, 1]) { c.beginPath(); c.ellipse(X(s * 0.078), Y(y + 0.026), 24, 15, 0, 0, 7); c.fill(); } }
    if (o.strich) { for (const s of [-1, 1]) { pinsel(c, [[X(s * 0.052), Y(1.540)], [X(s * 0.050), Y(1.500)], [X(s * 0.036), Y(1.462)]], 11, 4, o.strich); } }
}
const lager = new Map();
export function gesicht(id, o, laune) { const k = id + ':' + laune; if (!lager.has(k)) { lager.set(k, male(o, laune)); } return lager.get(k); }

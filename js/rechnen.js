/* rechnen.js - the learning brain. No graphics, no sound, no storage: everything goes in and out as plain objects, so it can be tested alone.
   An item is one fact ("+:3:4"). Every item remembers how it went and when it is due again; every kind of exercise has a skill value.
   The next task is chosen so that about four of five succeed: known facts mostly, a few new or shaky ones. */
export const ARTEN = ['menge', 'plus', 'nachbar', 'vergleich', 'minus', 'zerlegen', 'verliebt', 'tausch', 'umkehr', 'doppelt', 'halb', 'zehner'];
export const NAMEN = { menge: 'Mengen auf einen Blick', plus: 'Plus', minus: 'Minus', nachbar: 'Nachbarzahlen', vergleich: 'Größer, kleiner, gleich', zerlegen: 'Zahlen zerlegen', verliebt: 'Verliebte Zahlen (zusammen 10)', tausch: 'Tauschaufgaben', umkehr: 'Umkehraufgaben', doppelt: 'Verdoppeln', halb: 'Halbieren', zehner: 'Über den Zehner' };
const NUR20 = ['doppelt', 'halb', 'zehner'], ABSTAND = [2, 5, 14, 40, 110, 300];
const cross = (a, b) => (a % 10) + b > 10 && a < 10, auf = (a, b) => a > 10 && a % 10 < b && a % 10 !== 0;       // over the ten: 8 + 5, 13 - 5

// ---------- all facts of a number range ----------
export function fakten(zr) {
    const l = [], neu = (art, a, b, loesung, d) => l.push({ id: art + ':' + a + ':' + b, art, a, b, loesung, d });
    for (let n = 1; n <= zr; n++) { neu('menge', n, 0, n, n <= 3 ? -3 : n <= 5 ? -2.2 : n <= 10 ? -1.3 + (n - 5) * 0.12 : 0.2 + (n - 10) * 0.08); }
    for (let a = 0; a <= zr; a++) { for (let b = 0; a + b <= zr; b++) {
        const s = a + b; if (s < 2 || (b === 0 && a > 10)) { continue; } const leicht = (a === 1 || b === 1 ? -0.8 : 0) + (a === 0 || b === 0 ? -1 : 0) + (a === b ? -0.6 : 0) + (s === 10 ? -0.2 : 0), ue = a < 10 && b < 10 && s > 10;
        if (ue) { neu('zehner', a, b, s, 1.2 + (Math.min(a, b)) * 0.14 + (a === b ? -0.7 : 0) + (a === 9 || b === 9 ? -0.4 : 0)); } else { neu('plus', a, b, s, (s <= 10 ? -2 + 0.28 * s : 0.7 + 0.05 * (s % 10)) + leicht); }
        if (a && b && a !== b && !ue) { neu('tausch', a, b, s, (s <= 10 ? -1.7 + 0.2 * s : 0.5) + (a === 1 || b === 1 ? -0.4 : 0)); }
    } }
    for (let a = 1; a <= zr; a++) { for (let b = a > 10 ? 1 : 0; b <= a; b++) { const r = a - b; if (a > 10 && b > 10 && r > 5) { continue; } if (auf(a, b) || (a > 10 && r < 10 && a % 10 !== 0 && b < 10)) { neu('zehner', -a, b, r, 1.7 + b * 0.1); continue; } neu('minus', a, b, r, (a <= 10 ? -1.5 + 0.27 * a : 0.9 + b * 0.05) + (b === 1 ? -0.8 : 0) + (b === 0 || r === 0 ? -0.9 : 0) + (r === 1 ? -0.3 : 0) + (a === 2 * b ? -0.4 : 0)); if (b && r && a !== 2 * b && b < 10) { neu('umkehr', a, b, r, (a <= 10 ? -1.1 + 0.22 * a : 0.9)); } } }
    for (let n = 3; n <= Math.min(zr, 10); n++) { for (let a = 1; a < n; a++) { neu('zerlegen', n, a, n - a, -1.0 + 0.26 * n + (n - a === 1 || a === 1 ? -0.7 : 0) + (n === 2 * a ? -0.6 : 0)); } }
    if (zr > 10) { for (let n = 11; n <= zr; n++) { for (const a of [10, n - 1, n - 2]) { if (a >= 10 && a < n) { l.some(f => f.id === 'zerlegen:' + n + ':' + a) || neu('zerlegen', n, a, n - a, a === 10 ? 0.6 : 1.0); } } } }
    for (let a = 1; a <= 9; a++) { neu('verliebt', a, 10, 10 - a, 0.7 + (a === 5 || a === 9 || a === 1 ? -0.9 : 0) + (a === 8 || a === 2 ? -0.3 : 0)); }
    for (let n = 0; n < zr; n++) { neu('nachbar', n, 1, n + 1, -1.8 + 0.11 * n + (n === 10 || n === 19 ? 0.3 : 0)); } for (let n = 1; n <= zr; n++) { neu('nachbar', n, -1, n - 1, -1.1 + 0.11 * n + (n === 10 || n === 20 || n === 11 ? 0.4 : 0)); }
    for (let a = 0; a <= zr; a++) { for (let b = 0; b <= zr; b++) { const q = Math.abs(a - b); if (q > (zr > 10 ? 6 : 7) || (q === 0 && a < 2) || (zr > 10 && Math.max(a, b) <= 10 && (a + b) % 3)) { continue; } neu('vergleich', a, b, a > b ? '>' : a < b ? '<' : '=', -1.7 + 0.10 * Math.max(a, b) + (q === 1 ? 0.45 : 0) + (q === 0 ? 0.2 : 0) + (a > 10 && b > 10 ? 0.3 : 0)); } }
    if (zr > 10) { for (let n = 1; n <= 10; n++) { neu('doppelt', n, n, n * 2, -0.9 + 0.22 * n + (n === 5 || n === 10 ? -0.7 : 0)); neu('halb', n * 2, 2, n, -0.2 + 0.20 * n + (n === 5 || n === 10 ? -0.7 : 0)); } }
    return l;
}
const lager = {}; export function alle(zr) { return lager[zr] || (lager[zr] = fakten(zr)); }

// ---------- one task as it is shown ----------
/* frage: list of numbers, signs and null (= the empty box); vor: a solved line above (exchange and reverse tasks) */
export function frage(f) {
    const { art, a, b } = f; switch (art) {
        case 'menge': return { frage: [null], menge: a }; case 'plus': return { frage: [a, '+', b, '=', null] }; case 'minus': return { frage: [a, '−', b, '=', null] };
        case 'zehner': return { frage: a < 0 ? [-a, '−', b, '=', null] : [a, '+', b, '=', null] }; case 'tausch': return { vor: [b, '+', a, '=', a + b], frage: [a, '+', b, '=', null] }; case 'umkehr': return { vor: [f.loesung, '+', b, '=', a], frage: [a, '−', b, '=', null] };
        case 'zerlegen': return { frage: [a, '=', b, '+', null] }; case 'verliebt': return { frage: [a, '+', null, '=', 10] }; case 'nachbar': return { frage: b > 0 ? [a, null] : [null, a], reihe: true }; case 'vergleich': return { frage: [a, null, b] };
        case 'doppelt': return { frage: [a, '+', a, '=', null] }; case 'halb': return { frage: [a, '=', null, '+', null] };
    }
}
export function auswahl(f, zr, z = Math.random, n = 4) {
    if (f.art === 'vergleich') { return ['<', '=', '>']; } const L = f.loesung, A = Math.abs(f.a), top = zr, pool = [L + 1, L - 1, L + 1, L - 1, L + 2, L - 2, f.b > 0 ? f.b : L + 3, f.art === 'minus' || f.art === 'umkehr' ? A : L - 3, f.art === 'plus' ? Math.abs(f.a - f.b) : L + 2].filter(v => v >= 0 && v <= top && v !== L), s = new Set([L]);
    let i = 0; while (s.size < n && i++ < 60) { s.add(pool[Math.floor(z() * pool.length)] ?? 0); } for (let v = 0; s.size < n && v <= top; v++) { s.add(v); } return [...s].sort((x, y) => x - y);
}
// what a wrong answer needs: dots in the ten field, fingers, number line
export function hilfe(f) { const A = Math.abs(f.a); switch (f.art) { case 'plus': case 'tausch': case 'doppelt': return { bild: 'feld', rot: A, blau: f.b }; case 'zehner': return f.a > 0 ? { bild: 'feld', rot: A, blau: f.b } : { bild: 'feld', rot: A, weg: f.b }; case 'minus': case 'umkehr': return { bild: A <= 10 && f.b ? 'finger' : 'feld', rot: A, weg: f.b }; case 'zerlegen': return { bild: 'feld', rot: f.b, leer: f.loesung, ganz: A }; case 'verliebt': return { bild: 'feld', rot: A, leer: f.loesung, ganz: 10 }; case 'halb': return { bild: 'teilen', ganz: A }; case 'menge': return { bild: 'feld', rot: A, blau: 0 }; case 'nachbar': return { bild: 'strahl', a: A, schritt: f.b }; case 'vergleich': return { bild: 'vergleich', a: f.a, b: f.b }; } }

// ---------- the learner ----------
export function neuerStand() { return { v: 1, zr: 10, modus: 'auto', schritt: 0, k: {}, i: {}, letzte: [], n: 0 }; }      // k: skill per kind {t, n, r, h}; i: items {b box, d due, s seen, r right, f wrong, o offset}
const sig = x => 1 / (1 + Math.exp(-x));
export class Lerner {
    constructor(stand, z = Math.random) { this.s = Object.assign(neuerStand(), stand || {}); this.z = z; }
    art(a) { return this.s.k[a] || (this.s.k[a] = { t: 0.5, n: 0, r: 0, h: 0, l: [] }); }
    get zr() { return this.s.modus === 'auto' ? this.s.zr : +this.s.modus; }
    chance(f) { const i = this.s.i[f.id]; return sig(1.15 * (this.art(f.art).t - f.d + (i ? i.o : 0))); }
    offen(arten) { const zr = this.zr, l = (arten || ARTEN).filter(a => zr > 10 || !NUR20.includes(a)); return l.length ? l : ['plus']; }
    quote() { const l = this.s.letzte; return l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0.8; }
    // arten: allowed kinds; o.hoechst: largest result etc.
    naechste(arten, filter) {
        const s = this.s, zr = this.zr, of = this.offen(arten); let l = alle(zr).filter(f => of.includes(f.art) && (!filter || filter(f))); if (!l.length) { l = alle(zr).filter(f => f.art === 'plus'); }
        const q = this.quote(), ziel = s.letzte.length < 5 ? 0.88 : Math.min(0.94, Math.max(0.74, 0.82 + (0.80 - q) * 0.85)), jetzt = s.schritt; const proArt = {}; l.forEach(f => { proArt[f.art] = (proArt[f.art] || 0) + 1; });
        let summe = 0; const w = l.map(f => {
            const i = s.i[f.id], p = this.chance(f); let g = Math.exp(-(((p - ziel) / 0.11) ** 2)) + 0.004; g /= Math.sqrt(proArt[f.art]);
            if (i) { const seit = jetzt - i.s; if (seit < 4) { return 0; } if (i.d <= jetzt && i.w) { g = (g + 0.12) * 9; } else if (i.d <= jetzt) { g *= 1.6; } else { g *= i.b >= 2 ? 0.10 : 0.35; } }
            const lz = this.vorher; if (lz && lz === f.art) { g *= 0.55; } summe += g; return g;
        });
        let r = this.z() * summe, k = 0; if (summe <= 0) { return this.fertige(l[Math.floor(this.z() * l.length)]); } while (k < l.length - 1 && (r -= w[k]) > 0) { k++; } while (w[k] === 0 && k > 0) { k--; } return this.fertige(l[k]);
    }
    fertige(f) { this.vorher = f.art; return { ...f, ...frage(f), wahl: auswahl(f, this.zr, this.z), hilfe: hilfe(f), p: this.chance(f) }; }
    /* the end of a task. versuche: how many wrong answers came before the right one; mitHilfe; ms: time until the first answer; geraten: first answer came at once */
    melde(f, { versuche = 0, mitHilfe = false, ms = 5000, geraten = false } = {}) {
        const s = this.s, k = this.art(f.art), i = s.i[f.id] || (s.i[f.id] = { b: 0, d: 0, s: 0, r: 0, f: 0, o: 0, w: 0 }), p = this.chance(f), gut = versuche === 0 && !mitHilfe, zart = geraten ? 0.35 : ms < 700 ? 0.3 : 1;
        s.schritt++; s.n++; k.n++; k.l = (k.l || []).concat(gut ? 1 : 0).slice(-20); s.letzte = s.letzte.concat(gut ? 1 : 0).slice(-12);
        k.t += 0.34 * zart * ((gut ? 1 : 0) - p) * (k.n < 12 ? 1.5 : 1); k.t = Math.max(-2.5, Math.min(6, k.t));
        if (gut) { k.r++; i.r++; i.o = Math.min(2.5, i.o + 0.35 * zart); if (zart === 1) { i.b = Math.min(5, i.b + (ms > 12000 ? 0 : 1)); } i.w = i.b < 2 && i.w ? 1 : 0; } else { k.h++; i.f++; i.o = Math.max(-2, i.o - 0.45); i.b = 0; i.w = 1; }
        i.s = s.schritt; i.d = s.schritt + (gut ? ABSTAND[i.b] : 4); return this.stufe();
    }
    // range 20 comes by itself when 10 is secure
    stufe() { const s = this.s; if (s.modus !== 'auto' || s.zr >= 20) { return null; } const kern = ['plus', 'minus', 'zerlegen'], ok = kern.every(a => { const k = s.k[a]; return k && k.n >= 18 && k.t > 1.9 && k.l.reduce((x, y) => x + y, 0) / k.l.length >= 0.85; }); if (ok && s.n >= 90) { s.zr = 20; return 20; } return null; }
    // for the parents
    bericht() {
        const s = this.s, l = []; for (const a of ARTEN) { const k = s.k[a]; if (!k || !k.n) { l.push({ art: a, name: NAMEN[a], n: 0, stand: 'neu' }); continue; } const q = k.l.reduce((x, y) => x + y, 0) / (k.l.length || 1); l.push({ art: a, name: NAMEN[a], n: k.n, quote: q, stand: k.n < 6 ? 'neu' : q >= 0.85 && k.t > 0.9 ? 'sicher' : q >= 0.65 ? 'auf dem Weg' : 'wackelt' }); }
        const wackel = Object.entries(s.i).filter(([, i]) => i.w && i.f >= 1).sort((x, y) => y[1].f - x[1].f || y[1].s - x[1].s).slice(0, 8).map(([id]) => id), f = l.filter(x => x.stand === 'wackelt').concat(l.filter(x => x.stand === 'auf dem Weg'))[0];
        return { zr: this.zr, aufgaben: s.n, quote: this.quote(), arten: l, wackelt: wackel, vorschlag: f ? f.art : l.find(x => x.stand === 'neu' && (this.zr > 10 || !NUR20.includes(x.art)))?.art || null };
    }
}
export function text(id) { const [art, a, b] = id.split(':'), f = { art, a: +a, b: +b }; f.loesung = (alle(20).find(x => x.id === id) || {}).loesung; const q = frage(f); if (art === 'menge') { return a + ' Sterne'; } return q.frage.map(x => x === null ? '☐' : x).join(' '); }

// ---------- tasks for a colouring picture: every colour gets one result, every field a task with that result ----------
export function malAufgaben(farbfelder, zr, z = Math.random, lerner = null) {      // farbfelder: colour index per field
    const farben = [...new Set(farbfelder)], pro = farben.map(c => farbfelder.filter(x => x === c).length), F = alle(zr).filter(f => ['plus', 'minus'].concat(zr > 10 ? ['zehner'] : []).includes(f.art) && !(f.a === 0 && f.b === 0) && f.b !== 0 && f.a !== 0), je = {}; F.forEach(f => (je[f.loesung] || (je[f.loesung] = [])).push(f));
    const th = lerner ? lerner.art('plus').t : 0.5, moeglich = Object.keys(je).map(Number).filter(n => n >= 1).map(n => { const g = je[n].filter(f => f.d < th + 0.9); return [n, g.length >= 3 ? g : je[n].slice().sort((a, b) => a.d - b.d).slice(0, 5)]; });
    const nach = farben.map((c, i) => i).sort((x, y) => pro[y] - pro[x]), frei = moeglich.slice().sort(() => z() - 0.5).sort((x, y) => Math.min(6, y[1].length) - Math.min(6, x[1].length)), zahl = {}; const kand = frei.slice(0, Math.max(farben.length, Math.min(frei.length, farben.length + 3))).sort(() => z() - 0.5);
    nach.forEach(i => { let k = kand.findIndex(e => e[1].length >= Math.min(pro[i], 5)); if (k < 0) { k = 0; } zahl[farben[i]] = kand.splice(k, 1)[0]; });
    const vorrat = {}; const aufg = farbfelder.map(c => { const v = vorrat[c] && vorrat[c].length ? vorrat[c] : (vorrat[c] = zahl[c][1].slice().sort(() => z() - 0.5)); const f = v.pop(); return { ...f, ...frage(f), hilfe: hilfe(f) }; }); const key = {}; farben.forEach(c => { key[c] = zahl[c][0]; }); return { aufgaben: aufg, schluessel: key };
}

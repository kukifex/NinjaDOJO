/* texte.js - every sentence the game can say, as whole sentences. tools/stimme reads them from here (alleSaetze), a test proves that each has a clip.
   Speakers: e = teller (same voice as in the sister apps), s = master Sumi, f = pale prince, and the five ninjas. */
export const ZAHL = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn', 'zwanzig'];
const gr = t => t.charAt(0).toUpperCase() + t.slice(1), Z = n => gr(ZAHL[n]), z = n => ZAHL[n];
export function frageText(f) { const A = Math.abs(f.a); switch (f.art) { case 'menge': return 'Wie viele Wurfsterne sind es?'; case 'plus': case 'tausch': return `${Z(A)} plus ${z(f.b)}.`; case 'minus': case 'umkehr': return `${Z(A)} minus ${z(f.b)}.`; case 'zehner': return f.a > 0 ? `${Z(A)} plus ${z(f.b)}.` : `${Z(A)} minus ${z(f.b)}.`; case 'zerlegen': return `${Z(A)} ist ${z(f.b)} plus wie viel?`; case 'verliebt': return `${Z(A)} und wie viel sind zehn?`; case 'nachbar': return f.b > 0 ? `Welche Zahl kommt nach ${z(A)}?` : `Welche Zahl kommt vor ${z(A)}?`; case 'vergleich': return 'Größer, kleiner oder gleich?'; case 'doppelt': return `Das Doppelte von ${z(A)}.`; case 'halb': return `Die Hälfte von ${z(A)}.`; } }
export function zahlText(n) { return n === '<' ? 'Kleiner!' : n === '>' ? 'Größer!' : n === '=' ? 'Gleich!' : Z(n) + '!'; }
export const FARBNAME = ['rot', 'orange', 'gelb', 'grün', 'hellblau', 'blau', 'lila', 'rosa', 'braun', 'grau', 'schwarz', 'weiß', 'türkis', 'dunkelrot'];
export function farbText(zahl, farbe) { return `${Z(zahl)} wird ${FARBNAME[farbe]}.`; }

export const T = {
    start: ['Willkommen im Ninja-Dojo!', 'Tippe auf das Tor, dann geht es los.'],
    menue: { welt: 'Auf in den Kampf!', malen: 'Die Farben zurückholen!', dojo: 'Dein Dojo!' },
    lob: ['Volltreffer!', 'Stark!', 'Genau!', 'Wahnsinn!', 'Super gerechnet!', 'Das saß!', 'Richtig!', 'Klasse!', 'Mächtig!', 'Bravo!'],
    fast: ['Knapp daneben. Versuch es noch einmal.', 'Fast! Schau noch mal genau hin.', 'Das war nur ein Wackler. Noch einmal!'],
    ruhe: ['Ganz ruhig. Erst schauen, dann tippen.', 'Ein Ninja schaut erst genau hin.'],
    hilfe: { feld: 'Schau, die Punkte zeigen dir den Weg.', finger: 'Schau auf die Finger. Welche bleiben oben?', strahl: 'Schau auf die Zahlenreihe.', vergleich: 'Der offene Mund schnappt nach der größeren Zahl.', teilen: 'Verteile gerecht auf zwei Seiten.', leer: 'Wie viele Plätze sind noch frei?', weg: 'Einige Punkte verschwinden. Wie viele bleiben?', menge: 'Fünf erkennst du auf einen Blick. Zähle von dort weiter.' },
    eingabe: { wahl: 'Tippe auf die richtige Zahl.', ziehen: 'Wirf so viele Sterne, wie du brauchst.', balken: 'Schlag den Bambus an der richtigen Stelle durch.', schreiben: 'Schreibe die Zahl mit dem Finger.', vergleich: 'Welches Zeichen passt?', fertig: 'Und jetzt auf den Haken tippen.' },
    kampf: { voll: 'Deine Kraft ist voll! Tippe auf das Zeichen!', wandel: 'Farbkraft, erwache!', wirbel: 'Jetzt der große Wirbel!', welle: 'Da kommen noch mehr!', chef: 'Achtung, jetzt kommt der Anführer!', geschafft: 'Geschafft! Die Farben kehren zurück.', drache: 'Dein Drache ist gewachsen!', stern: 'Du hast einen Dojo-Stein verdient.', neu20: 'Du bist so stark geworden. Ab jetzt rechnen wir bis zwanzig!', pause: 'Das war eine tolle Runde. Zeit für eine kleine Pause?' },
    finale: { ruf: 'Drachen, vereinigt euch!', teil: ['Die Beine sitzen!', 'Der Körper steht!', 'Der linke Arm rastet ein!', 'Der rechte Arm rastet ein!', 'Kopf und Flügel! Der Drachenriese ist bereit!'], sieg: 'Der Drachenriese hat gewonnen!', welt: 'Eine neue Welt ist offen!', alles: 'Du hast alle Farben gerettet. Du bist ein echter Farbheld!' },
    malen: { start: 'Tippe auf ein Feld. Rechne. Dann tippe auf den richtigen Farbtopf.', feld: 'Welcher Farbtopf passt?', fertig: 'Das Bild lebt wieder!', wahl: 'Welches Bild willst du retten?', druck: 'Das Blatt geht zum Drucker.' },
    dojo: { start: 'Hier gehört alles dir. Tippe an, was dir gefällt.', neu: 'Das gehört jetzt dir!', wenig: 'Dafür brauchst du noch mehr Dojo-Steine.', drache: 'Dein Drache freut sich!' },
    held: 'Wer kämpft heute?', welt: 'Wohin geht die Reise?', gesperrt: 'Dieser Weg öffnet sich bald.',
    ninja: {
        rokan: { ich: 'Ich bin Rokan! Mir ist nie zu heiß!', los: ['Feuer frei!', 'Jetzt wird es heiß!'], treffer: ['Heiß, heiß, heiß!', 'Funkenfaust!'], kraft: 'Glutsturm!', sieg: 'Puh! Habe ich gerade meine Haare angezündet?' },
        zefi: { ich: 'Ich bin Zefi, schneller als der Wind!', los: ['Fang mich doch!', 'Ab in den Sturm!'], treffer: ['Zu langsam für mich!', 'Weggepustet!'], kraft: 'Himmelswirbel!', sieg: 'Fertig. Und das, ohne außer Atem zu sein.' },
        nilo: { ich: 'Ich bin Nilo. Ich bleibe immer cool.', los: ['Ganz ruhig bleiben.', 'Zeit für eine Abkühlung.'], treffer: ['Eiskalt erwischt.', 'Schön kühl, oder?'], kraft: 'Frostkrone!', sieg: 'Darauf ein Eis. Mit Streuseln.' },
        bramo: { ich: 'Ich bin Bramo. Gibt es hier etwas zu essen?', los: ['Bramo macht Rumms!', 'Der Berg kommt!'], treffer: ['Rumms!', 'Der war aus Stein!'], kraft: 'Bergbeben!', sieg: 'Gewonnen! Und wann gibt es Mittagessen?' },
        lumi: { ich: 'Ich bin Lumi, klein, aber blitzgescheit!', los: ['Licht an!', 'Pass auf, es wird hell!'], treffer: ['Geblendet!', 'Kuckuck, hier bin ich!'], kraft: 'Sonnenring!', sieg: 'Hi hi, der hat mich gar nicht kommen sehen!' }
    },
    fahl: { start: ['Ich bin Fürst Fahl. Ich mache eure Welt grau!', 'Farben sind mir viel zu laut.'], wut: ['Nein! Nicht schon wieder bunt!', 'Das zahle ich euch heim!'], ende: 'Hm. So ein bisschen Farbe steht mir eigentlich ganz gut.' },
    sumi: { geschichte: ['Fürst Fahl hat die Farben unserer Welt gestohlen.', 'Nur wer rechnen kann, holt sie zurück.', 'Bist du bereit, junger Ninja?'], welt: { wolken: 'Das Dojo in den Wolken. Hier beginnt dein Weg.', vulkan: 'Die Vulkanschmiede. Vorsicht, heiß!', eis: 'Die Eisklamm. Hier friert sogar der Schatten.', dschungel: 'Der Dschungeltempel. Alte Steine schauen dich an.', schatten: 'Die Schattenfestung. Hier wohnt Fürst Fahl.' }, uebung: { plus: 'Zusammenzählen gibt dir Schlagkraft.', minus: 'Wer wegnehmen kann, weicht jedem Angriff aus.', zerlegen: 'Zerlege die Zahl, dann zerbricht der Schild.', verliebt: 'Zwei Zahlen, die zusammen zehn sind, halten fest zusammen.' } },
    klecks: ['Quietsch! Ich helfe dir!', 'Ich habe eine Banane im Rucksack.', 'Psst, kitzel mich!'], tempo: 'Tempo-Runde! So viele, wie du magst.'
};
// speaker of every sentence that is not told by the teller
export function sprecher() { const m = new Map(), dazu = (w, v) => { if (typeof v === 'string') { m.set(v, w); } else { Object.values(v).forEach(x => dazu(w, x)); } }; for (const n in T.ninja) { dazu(n, T.ninja[n]); } dazu('f', T.fahl); dazu('s', T.sumi); dazu('k', T.klecks); return m; }
export function alleSaetze(alle) {
    const l = new Set(), dazu = v => { if (typeof v === 'string') { l.add(v); } else { Object.values(v).forEach(dazu); } }; dazu(T); for (const f of alle) { l.add(frageText(f)); } for (let n = 0; n <= 20; n++) { l.add(zahlText(n)); } ['<', '>', '='].forEach(s => l.add(zahlText(s))); for (let n = 1; n <= 20; n++) { for (let c = 0; c < FARBNAME.length; c++) { l.add(farbText(n, c)); } } return [...l];
}
// drawn sound words (not spoken)
export const WOERTER = { schlag: ['ZACK!', 'WUMM!', 'BÄMM!', 'KRACK!', 'PENG!'], block: ['KLONK!', 'KLIRR!', 'TSCHAK!'], sprung: ['WUSCH!', 'HUIII!', 'BOING!'], wurf: ['SWISCH!', 'TSCHING!', 'ZISCH!'], feuer: ['FAUCH!', 'LODER!'], sturm: ['WUUUSCH!', 'HUUUI!'], eis: ['KNIRSCH!', 'KLIRR!'], erde: ['RUMMS!', 'GRUMMEL!'], licht: ['BLITZ!', 'STRAHL!'] };

/* spieler.js - drives the game by hand: exact clock, no waiting for pictures. Used by all tests. */
import { NJ, schritt } from '../js/kern.js'; import { aktuelle } from '../js/aufgabe.js';
const k = new MessageChannel(); let ok = null; k.port1.onmessage = () => { const o = ok; ok = null; o && o(); }; export const luft = () => new Promise(r => { ok = r; k.port2.postMessage(0); });
export const NJS = { zeit: 0 };
// advance by s seconds; je(dt) after every step
export async function lauf(s, je, dt = 1 / 30) { NJ.vonHand = true; const n = Math.round(s / dt); for (let i = 0; i < n; i++) { NJ.roh = 16; schritt(dt); NJS.zeit += dt; await luft(); if (je && (await je()) === true) { return true; } } return false; }
export const bis = (fn, max = 60) => lauf(max, fn);
let seit = 0; // answers every task after a moment; quote = share of right first answers
export function antworte(quote = 1, warte = 0.5) { const a = aktuelle(); if (!a || a.zu) { seit = 0; return; } seit += NJ.dt || 1 / 30; if (seit < warte || a.sperre) { return; } seit = 0; if (Math.random() < quote || a.falsch) { a.antwort(a.f.loesung, a.knoepfe && a.knoepfe.find(b => b.dataset.wert === String(a.f.loesung)) || a.a.firstElementChild); } else { const w = (a.f.wahl || [0]).filter(v => v !== a.f.loesung); a.antwort(w[Math.floor(Math.random() * w.length)], a.a.firstElementChild); } }
export async function bericht(o) { await fetch('/_bericht', { method: 'POST', body: JSON.stringify({ fertig: true, ...o }) }); }

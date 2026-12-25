/* lernen.js - the one learner of the app, tied to the saved game */
import { NJ } from './kern.js'; import { Lerner, neuerStand } from './rechnen.js';
let L = null; export function lerner() { if (!L || L.s !== NJ.stand.lern) { NJ.stand.lern = Object.assign(neuerStand(), NJ.stand.lern || {}); L = new Lerner(null); L.s = NJ.stand.lern; } return L; }

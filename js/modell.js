/* modell.js - reads the ready-made figure files (modelle/*.bin, written by tools/bau) and makes them into nets with a skeleton. */
import * as T from '../lib/three.module.js';
import { toon, schattenMat } from './tusche.js';
const da = new Map();
export function lies(buf) {
    const kl = new Uint32Array(buf, 0, 1)[0], k = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, kl))), n = k.n; let o = 4 + kl;
    const nimm = (A, zahl) => { const a = new A(buf, o, zahl); o += a.byteLength; return a; };
    const P = nimm(Int16Array, n * 3 + n % 2), M = nimm(Uint8Array, n * 4), N = nimm(Int8Array, n * 4), K = nimm(Uint8Array, n * 4), W = nimm(Uint8Array, n * 4), I = nimm(k.gross ? Uint32Array : Uint16Array, k.i);
    const p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) { p[i] = P[i] * k.q; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 4, true)); g.setAttribute('merk', new T.BufferAttribute(M, 4, false));
    g.setAttribute('skinIndex', new T.BufferAttribute(K, 4, false)); g.setAttribute('skinWeight', new T.BufferAttribute(W, 4, true)); g.setIndex(new T.BufferAttribute(I, 1));
    return { kopf: k, geo: g };
}
export async function hole(name) {
    if (!da.has(name)) { da.set(name, fetch(new URL('../modelle/' + name + '.bin', import.meta.url)).then(r => { if (!r.ok) { throw new Error('Modell ' + name + ' ' + r.status); } return r.arrayBuffer(); }).then(async b => new Uint8Array(b, 0, 2)[0] === 0x1f ? new Response(new Response(b).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : b).then(lies)); da.get(name).catch(() => da.delete(name)); }
    return da.get(name);
}
// a figure in the scene: group + bones by name; schatten = flat ink shadow
export function figur(teil, farben, o = {}) {
    const { kopf, geo } = teil, g = new T.Group(), b = {}, liste = [], ruhe = {};
    kopf.knochen.forEach(([n, eltern, x, y, z]) => {
        const k = new T.Bone(); k.name = n; const e = eltern >= 0 ? kopf.knochen[eltern] : null; k.position.set(x - (e ? e[2] : 0), y - (e ? e[3] : 0), z - (e ? e[4] : 0));
        (eltern >= 0 ? liste[eltern] : g).add(k); liste.push(k); b[n] = k; ruhe[n] = new T.Vector3(x, y, z); k.userData.ruhe = k.position.clone();
    });
    g.updateMatrixWorld(true);
    const mat = toon(farben, o), netz = new T.SkinnedMesh(geo, mat), sk = new T.Skeleton(liste); netz.bind(sk, new T.Matrix4()); netz.frustumCulled = false; g.add(netz);
    if (kopf.gesicht) { mat.uniforms.uGesichtOrt.value.set(...kopf.gesicht); } if (kopf.zeichen) { mat.uniforms.uZeichenOrt.value.set(...kopf.zeichen); }
    let schatten = null; if (o.schatten !== false) { schatten = new T.SkinnedMesh(geo, schattenMat(o.schattenFarbe)); schatten.bind(sk, new T.Matrix4()); schatten.frustumCulled = false; schatten.renderOrder = -1; g.add(schatten); }
    return { g, b, ruhe, netz, mat, schatten, kopf, liste };
}

/* NinjaDOJO - sw.js: offline. The app files are stored at installation; a new version replaces them.
   VERSION, STAND and the list are written by tools\Update-Dateilisten.ps1 - do not edit by hand. */
var VERSION = '1.0.1';
var STAND = 'bcafabf57d';
var KERN = 'ninjadojo-' + VERSION + '-' + STAND;
var STIMME = 'ninjadojo-stimme';      // the voice files survive app updates: their names carry a checksum
var STIMMEN = ['stimme/s0-0d9080c1.bin', 'stimme/s1-0d0d1e2f.bin', 'stimme/s2-4faebd3e.bin'];
// figures and pictures (15 MB) with their checksum: they come after the start, and an update only fetches what has changed
var DATENK = 'ninjadojo-daten';
var DATEN = {
    'modelle/bramo.bin': '0997dab3',
    'modelle/ding-baum.bin': '373e5791',
    'modelle/ding-drachenstatue.bin': '39ccec93',
    'modelle/ding-gong.bin': '4f5a2e0c',
    'modelle/ding-laterne.bin': '94158f52',
    'modelle/ding-puppe.bin': '6ace6c96',
    'modelle/ding-teich.bin': 'd410cc6e',
    'modelle/ding-trommel.bin': 'bc5236a5',
    'modelle/ding-waffen.bin': '7f5983d2',
    'modelle/dojo-raum.bin': '7157cb65',
    'modelle/drache-bramo.bin': '332eaaec',
    'modelle/drache-lumi.bin': 'f5d3d6a6',
    'modelle/drache-nilo.bin': 'd6faa414',
    'modelle/drache-rokan.bin': '293af6fa',
    'modelle/drache-zefi.bin': '3b11ad96',
    'modelle/fahl.bin': '458912fa',
    'modelle/held-bramo.bin': '925dbf74',
    'modelle/held-lumi.bin': 'fc42fc1a',
    'modelle/held-nilo.bin': 'c7759f3b',
    'modelle/held-rokan.bin': 'c10556ee',
    'modelle/held-zefi.bin': '92b29421',
    'modelle/klecks.bin': 'dd9a8d20',
    'modelle/krieger.bin': '6683b02f',
    'modelle/lumi.bin': '3d06385f',
    'modelle/maschine.bin': '16731c41',
    'modelle/nilo.bin': '6fb85080',
    'modelle/puppe.bin': '945459a4',
    'modelle/riese-dschungel.bin': 'f070c04b',
    'modelle/riese-eis.bin': 'ef9a6e28',
    'modelle/riese-schatten.bin': 'dc6958ae',
    'modelle/riese-vulkan.bin': '226fe5fc',
    'modelle/riese-wolken.bin': 'f62d4f28',
    'modelle/robo-bramo.bin': '9791b346',
    'modelle/robo-lumi.bin': '33d05629',
    'modelle/robo-nilo.bin': 'f86c9c03',
    'modelle/robo-rokan.bin': 'd03c5e19',
    'modelle/robo-zefi.bin': '22135ffc',
    'modelle/rokan.bin': '0d767581',
    'modelle/schmier1.bin': 'd0724bdc',
    'modelle/schmier2.bin': 'a4164376',
    'modelle/schmier3.bin': '7f8800c2',
    'modelle/sumi.bin': '2f17f219',
    'modelle/tier-affe.bin': 'd3910eeb',
    'modelle/tier-eule.bin': 'f599cb7a',
    'modelle/tier-frosch.bin': '6d869fc3',
    'modelle/tier-fuchs.bin': '26cdf6de',
    'modelle/tier-panda.bin': '8d119ac8',
    'modelle/tier-tiger.bin': 'deddef0b',
    'modelle/waffe-felsschild.bin': '7ecf7ab0',
    'modelle/waffe-frostbogen.bin': 'ffcded37',
    'modelle/waffe-lichtring.bin': '1a577010',
    'modelle/waffe-sturmstab.bin': '657418c0',
    'modelle/welt-dschungel.bin': '9ac4bef3',
    'modelle/welt-eis.bin': 'e2f3ddd4',
    'modelle/welt-schatten.bin': '91aa7489',
    'modelle/welt-vulkan.bin': 'bd37c7a0',
    'modelle/welt-wolken.bin': '15356af2',
    'modelle/zefi.bin': 'd339c597',
    'bilder/ding-baum.webp': 'a499dd2e',
    'bilder/ding-drachenstatue.webp': '91db4ee1',
    'bilder/ding-gong.webp': '821491ff',
    'bilder/ding-laterne.webp': '37d9caad',
    'bilder/ding-puppe.webp': '9c5a01f1',
    'bilder/ding-teich.webp': '98b14baa',
    'bilder/ding-trommel.webp': 'd5910566',
    'bilder/ding-waffen.webp': 'c039e4d7',
    'bilder/mal-bramo-kampf.json': 'b6b08dd0',
    'bilder/mal-bramo-kopf.json': '626f843e',
    'bilder/mal-bramo-sieg.json': '367b5c1f',
    'bilder/mal-bramo-sprung.json': '2a9ef918',
    'bilder/mal-drache-bramo-klein.json': '50f199fb',
    'bilder/mal-drache-bramo-kopf.json': 'ff75971f',
    'bilder/mal-drache-bramo.json': '5676cbfc',
    'bilder/mal-drache-lumi-klein.json': '0b6a99f6',
    'bilder/mal-drache-lumi-kopf.json': '5cf512d6',
    'bilder/mal-drache-lumi.json': '955afe6a',
    'bilder/mal-drache-nilo-klein.json': '5a8cb538',
    'bilder/mal-drache-nilo-kopf.json': 'b9d23a22',
    'bilder/mal-drache-nilo.json': '901399e1',
    'bilder/mal-drache-rokan-klein.json': '658ae319',
    'bilder/mal-drache-rokan-kopf.json': '06985ca1',
    'bilder/mal-drache-rokan.json': '9acd62b0',
    'bilder/mal-drache-zefi-klein.json': '2d7a13cc',
    'bilder/mal-drache-zefi-kopf.json': 'b1f087fe',
    'bilder/mal-drache-zefi.json': '544a48d3',
    'bilder/mal-fahl.json': '6e3cd5e0',
    'bilder/mal-held-bramo-kopf.json': '50bb908d',
    'bilder/mal-held-bramo-tat.json': '07f9e614',
    'bilder/mal-held-bramo.json': '64446c43',
    'bilder/mal-held-lumi-kopf.json': 'ab36b65d',
    'bilder/mal-held-lumi-tat.json': '5f452a4e',
    'bilder/mal-held-lumi.json': '68a1bdec',
    'bilder/mal-held-nilo-kopf.json': '3e4af27f',
    'bilder/mal-held-nilo-tat.json': 'a05485bb',
    'bilder/mal-held-nilo.json': 'fc5c0045',
    'bilder/mal-held-rokan-kopf.json': '58577f9d',
    'bilder/mal-held-rokan-tat.json': '3e7c21a6',
    'bilder/mal-held-rokan.json': '3dd4533a',
    'bilder/mal-held-zefi-kopf.json': '256a72db',
    'bilder/mal-held-zefi-tat.json': '8685c0b9',
    'bilder/mal-held-zefi.json': '7b7af12a',
    'bilder/mal-klecks.json': '9686977e',
    'bilder/mal-krieger.json': '7b920779',
    'bilder/mal-lumi-kampf.json': '0e86cbb7',
    'bilder/mal-lumi-kopf.json': '6b79e20c',
    'bilder/mal-lumi-sieg.json': '8d6deefd',
    'bilder/mal-lumi-sprung.json': 'cfd30eb6',
    'bilder/mal-maschine.json': '587d95a1',
    'bilder/mal-nilo-kampf.json': '5c300066',
    'bilder/mal-nilo-kopf.json': 'c2c6445d',
    'bilder/mal-nilo-sieg.json': '510798a2',
    'bilder/mal-nilo-sprung.json': 'c6c83bdc',
    'bilder/mal-puppe.json': '8d5f0ab0',
    'bilder/mal-riese-dschungel.json': '69f53993',
    'bilder/mal-riese-eis.json': '4c65977c',
    'bilder/mal-riese-schatten.json': 'e4fdee37',
    'bilder/mal-riese-vulkan.json': '30e22d98',
    'bilder/mal-riese-wolken.json': '1cc618ff',
    'bilder/mal-robo-1.json': 'ded01a21',
    'bilder/mal-robo-2.json': 'ed7eb6be',
    'bilder/mal-robo-3.json': '0fc69d9f',
    'bilder/mal-robo-4.json': '98385bcc',
    'bilder/mal-rokan-kampf.json': '97bb818b',
    'bilder/mal-rokan-kopf.json': '286fcb5f',
    'bilder/mal-rokan-sieg.json': '9d411dec',
    'bilder/mal-rokan-sprung.json': '89c6ca54',
    'bilder/mal-schmier1.json': '7bb60a24',
    'bilder/mal-schmier2.json': 'f85783a9',
    'bilder/mal-sumi.json': 'd940ba2a',
    'bilder/mal-tier-affe.json': '753c8e0e',
    'bilder/mal-tier-eule.json': '420c24d7',
    'bilder/mal-tier-frosch.json': '8c024730',
    'bilder/mal-tier-fuchs.json': '14d65ee2',
    'bilder/mal-tier-panda.json': '87424730',
    'bilder/mal-tier-tiger.json': '7c0dfd43',
    'bilder/mal-zefi-kampf.json': 'd41b6916',
    'bilder/mal-zefi-kopf.json': '77f422df',
    'bilder/mal-zefi-sieg.json': '24132e29',
    'bilder/mal-zefi-sprung.json': '89d14765',
    'bilder/ninja-bramo.webp': '879da97a',
    'bilder/ninja-lumi.webp': '617f9154',
    'bilder/ninja-nilo.webp': '63053c46',
    'bilder/ninja-rokan.webp': 'ba3e6f87',
    'bilder/ninja-zefi.webp': '8b95bd4b',
    'bilder/welt-0.webp': 'd62347ca',
    'bilder/welt-1.webp': 'f94ca030',
    'bilder/welt-2.webp': '21bcf5db',
    'bilder/welt-3.webp': 'dc31ab61',
    'bilder/welt-4.webp': '8e576e34'
};
var LISTE = [
    /* LISTE-ANFANG */
    './',
    'css/app.css',
    'img/app-120.png',
    'img/app-152.png',
    'img/app-167.png',
    'img/app-180.png',
    'img/app-192.png',
    'img/app-512.png',
    'img/app-maske-512.png',
    'js/aufgabe.js',
    'js/bildsvg.js',
    'js/buehne.js',
    'js/darsteller.js',
    'js/demo.js',
    'js/dojo-daten.js',
    'js/dojo.js',
    'js/drache.js',
    'js/druckseite.js',
    'js/effekt.js',
    'js/eltern.js',
    'js/finale.js',
    'js/fratze.js',
    'js/frisch.js',
    'js/gelenk.js',
    'js/geschichte.js',
    'js/gesicht.js',
    'js/haupt.js',
    'js/hilfe.js',
    'js/kampf.js',
    'js/karte.js',
    'js/kern.js',
    'js/lernen.js',
    'js/malen.js',
    'js/malfarben.js',
    'js/mandala.js',
    'js/modell.js',
    'js/motivliste.js',
    'js/nutzung-app.js',
    'js/nutzung.js',
    'js/pinsel.js',
    'js/posen.js',
    'js/rechnen.js',
    'js/schriftsvg.js',
    'js/start.js',
    'js/stimme.js',
    'js/team.js',
    'js/texte.js',
    'js/ton.js',
    'js/tusche.js',
    'js/ui.js',
    'js/wandel.js',
    'js/welten.js',
    'js/zeichen.js',
    'js/ziffern.js',
    'kukifex.json',
    'lib/three-LICENSE.txt',
    'lib/three.core.js',
    'lib/three.module.js',
    'manifest.webmanifest',
    'stimme/index.js'
    /* LISTE-ENDE */
];

self.addEventListener('install', function (ev) {
    ev.waitUntil(caches.open(KERN).then(function (c) { return c.addAll(LISTE.map(function (u) { return new Request(u, { cache: 'reload' }); }));   // past the browser cache: never mix files of two versions
    }).then(function () { return self.skipWaiting(); }));
});
// the voice (2 MB) comes after the start, so that it does not hold up a new version (js/frisch.js sends the message)
self.addEventListener('message', function (ev) { if (ev.data === 'nachladen') { ev.waitUntil(stimmeHolen()); }
    // small portions with pauses between them: a new version can only take over while the old worker has nothing to do (js/haupt.js asks again)
    if (ev.data === 'daten' && ev.ports[0]) { ev.waitUntil(datenHolen(8).then(function (rest) { ev.ports[0].postMessage(rest); })); } });
// fetch missing voice files, drop old ones; if one fails it comes with its first use
function stimmeHolen() {
    return caches.open(STIMME).then(function (c) {
        return c.keys().then(function (da) {
            var hat = da.map(function (r) { return new URL(r.url).pathname.replace(/^.*\/(stimme\/)/, '$1'); });
            return Promise.all(da.filter(function (r, i) { return STIMMEN.indexOf(hat[i]) < 0; }).map(function (r) { return c.delete(r); }).concat(
                STIMMEN.filter(function (s) { return hat.indexOf(s) < 0; }).map(function (s) { return c.add(s).catch(function () { /* later */ }); })));
        });
    }).catch(function () { /* works without */ });
}
function datenHolen(zahl) {
    return caches.open(DATENK).then(function (c) {
        return c.keys().then(function (da) {
            var hat = {}, soll = {}, offen = []; Object.keys(DATEN).forEach(function (p) { soll[new URL(p + '?h=' + DATEN[p], self.registration.scope).href] = 1; });
            da.forEach(function (r) { if (soll[r.url]) { hat[r.url] = 1; } else { c.delete(r); } }); offen = Object.keys(soll).filter(function (u) { return !hat[u]; });
            var rest = Math.max(0, offen.length - zahl); offen = offen.slice(0, zahl);
            function weiter() { var u = offen.shift(); return u ? c.add(u).catch(function () { /* comes with its first use */ }).then(weiter) : null; }
            return Promise.all([weiter(), weiter(), weiter(), weiter()]).then(function () { return rest; });
        });
    }).catch(function () { return 0; });
}
self.addEventListener('activate', function (ev) {
    var gabAlte = false;
    ev.waitUntil(caches.keys().then(function (namen) {
        return Promise.all(namen.map(function (n) {
            if (n !== KERN && n !== STIMME && n !== DATENK && n.indexOf('ninjadojo-') === 0) { gabAlte = true; return caches.delete(n); }
        }));
    }).then(function () { return self.clients.claim(); }).then(function () { return gabAlte ? alteSeiten() : null; }));
});
// Pages of versions before frisch.js do not know how to renew themselves: whoever does not answer is loaded again, once.
function alteSeiten() {
    return self.clients.matchAll({ type: 'window' }).then(function (l) {
        return Promise.all(l.map(function (s) {
            return new Promise(function (ok) {
                var k = new MessageChannel(), uhr = setTimeout(function () { try { if (s.navigate) { s.navigate(s.url).catch(function () { /* next start */ }); } } catch (e) { /* next start */ } ok(); }, 1500);
                k.port1.onmessage = function () { clearTimeout(uhr); ok(); };
                s.postMessage({ frisch: 'neu' }, [k.port2]);
            });
        }));
    });
}
self.addEventListener('fetch', function (ev) {
    var anfrage = ev.request;
    if (anfrage.method !== 'GET') { return; }
    var url = new URL(anfrage.url);
    if (url.origin !== self.location.origin || /\/sw\.js$/.test(url.pathname)) { return; }      // sw.js = the question for a new version
    var weg = url.href.split('?')[0].slice(self.registration.scope.length);
    if (DATEN[weg]) {
        var u = weg + '?h=' + DATEN[weg];
        ev.respondWith(caches.open(DATENK).then(function (c) { return c.match(u).then(function (t) { return t || fetch(u).then(function (a) { if (a.ok) { c.put(u, a.clone()); } return a; }); }); }));
        return;
    }
    ev.respondWith(caches.match(anfrage, { ignoreSearch: true }).then(function (treffer) {
        if (treffer) { return treffer; }
        return fetch(anfrage).then(function (antwort) {
            if (antwort && antwort.status === 200 && antwort.type === 'basic') {
                var kopie = antwort.clone();
                caches.open(/\/stimme\/[^/]+\.bin$/.test(url.pathname) ? STIMME : KERN).then(function (c) { c.put(anfrage, kopie); });
            }
            return antwort;
        });
    }));
});

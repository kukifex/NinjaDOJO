/* tusche.js - the drawn look. Everything 3D goes through two steps:
   1. TOON  flat colour in two steps, hatching towards the dark, solid ink in the deepest folds. The alpha channel carries a number per
            body part (not transparency).
   2. DRUCK the finished picture: ink lines wherever that number changes, thick and thin like a brush, plus paper, dots, speed lines,
            impact pictures and the ink wipe. It can draw into any polygon: that is how comic panels are made. */
import * as T from '../lib/three.module.js';
T.ColorManagement.enabled = false;

export const LICHT = { value: new T.Vector3(0.45, 0.75, 0.5).normalize() };       // shared by all materials
export const ALLG = { uLicht: LICHT, uZeit: { value: 0 }, uTakt: { value: 0 }, uFein: { value: 1 }, uDunkel: { value: new T.Color(0x140d1c) }, uTon: { value: new T.Color(0x6a4f9c) }, uKante: { value: new T.Color(0xffffff) } };

export const GLSL_RAUSCH = `
float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float rausch(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
`;
const VERT = `
#include <common>
#include <skinning_pars_vertex>
attribute vec4 merk; varying vec3 vN; varying vec3 vR; varying vec3 vW; flat varying vec3 vM; varying float vAo;
uniform float uDehn; uniform vec3 uWuchs;
void main(){
    vR=position; vM=merk.xyz; vAo=merk.w/255.;
    #include <beginnormal_vertex>
    #include <begin_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <skinning_vertex>
    transformed+=objectNormal*uDehn;
    vec4 w=modelMatrix*vec4(transformed,1.); vW=w.xyz; vN=mat3(modelMatrix)*objectNormal;
    gl_Position=projectionMatrix*viewMatrix*w;
}`;
const FRAG = `
precision highp float;
uniform vec3 uFarbe[24]; uniform vec3 uLicht,uDunkel,uTon,uKante; uniform float uFig,uZeit,uTakt,uFein,uWeg,uBlitz,uGlut,uHell,uMuster;
uniform sampler2D uGesicht,uZeichen; uniform vec4 uGesichtOrt,uZeichenOrt;
varying vec3 vN; varying vec3 vR; varying vec3 vW; flat varying vec3 vM; varying float vAo;
${GLSL_RAUSCH}
void main(){
    int zone=int(vM.x+.5), fi=int(vM.y+.5), st=int(vM.z+.5);
    float rn=rausch(vR*26.);
    if(uWeg>0.){ float w=rausch(vR*9.)*.7+rausch(vR*31.)*.3; if(w<uWeg) discard; }
    vec3 n=normalize(vN), a=normalize(cameraPosition-vW), base=uFarbe[fi];
    if(!gl_FrontFacing) n=-n;
    float licht=dot(n,uLicht), rand=1.-max(dot(n,a),0.);
    float ao=vAo;
    // material drawings
    float tinte=0.;
    if(st==4||st==5){
        vec4 o=st==4?uGesichtOrt:uZeichenOrt; vec2 q=(vR.xy-o.xy)/o.zw;
        if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&(st==4?vR.z>o.x*0.-.02:true)){ vec4 d=st==4?texture2D(uGesicht,q):texture2D(uZeichen,q); if(st==4||vR.z>0.) base=mix(base,d.rgb/max(d.a,.01),d.a); if(st==4&&d.a>.5) ao=mix(ao,1.,.8); }
    } else if(st==6){ float f=vR.y*21.+vR.x*5.*sign(vR.x)+vR.z*3.; float e=abs(fract(f)-.5); tinte=smoothstep(.40,.47,e+.05*rn); base*=.94+.1*step(.5,fract(f*.5)); }
    else if(st==7){ vec2 q=vec2(atan(vR.x,vR.y)*3.2,vR.z*13.); q.x+=.5*mod(floor(q.y),2.); vec2 g=fract(q)-vec2(.5,.0); float d=length(g*vec2(1.,.9)); tinte=smoothstep(.07,.03,abs(d-.52))*step(.0,vR.y+.4)*.8; base*=.9+.18*step(d,.5); }
    else if(st==8){ float f=rausch(vec3(vR.x*52.,vR.y*9.,vR.z*52.)); tinte=smoothstep(.70,.80,f)*.85; }
    else if(st==9){ vec3 h=vR*uMuster; float f=h.x*34.+rausch(vec3(h.x*9.,h.y*3.,h.z*9.))*5.; if(uMuster<.9) f=h.z*52.+rausch(vec3(h.x*4.,h.y*9.,h.z*14.))*4.; tinte=smoothstep(.40,.47,abs(fract(f)-.5))*.7*step(uMuster<.9?.62:.35,rausch(h*vec3(uMuster<.9?3.:20.,4.,20.))); }
    else if(st==10){ float f=abs(rausch(vR*4.3)-.5); tinte=smoothstep(.022,.008,f)*step(.45,rausch(vR*2.1+7.)); base*=.92+.16*step(.5,rausch(vR*3.)); }
    float v=(licht*.5+.5)*(.30+.70*ao)+(rn-.5)*.10+uHell;
    vec3 c;
    if(st==3){ // glowing
        c=mix(base*1.12+.10,vec3(1.),smoothstep(.55,.15,rand+.15*sin(uZeit*5.+vR.y*20.))*.75);
    } else {
        vec3 dunkel=mix(base*uTon*1.35,base*.5,.45);
        c=v>.52?base:dunkel;
        if(st==2||st==11){ vec3 h=normalize(uLicht+a); float s=dot(n,h); if(s>(st==2?.955:.97)) c=mix(base,vec3(1.),.9); else if(st==2&&abs(n.y+.12+.06*rn)<.09) c=dunkel*.75; else if(st==2&&n.y>.55) c=mix(base,vec3(1.),.35); }
        // hatching: lines that swell until everything is ink
        float per=mix(6.5,9.,step(1.,uFein))*uFein; vec2 fc=gl_FragCoord.xy; float s=abs(fract((fc.x*.77+fc.y*.64)/per+.35*rausch(vec3(fc/per*.16,uTakt)))-.5)*2.;
        float k=(v-.13)/.21; if(st!=4) tinte=max(tinte,step(k,s*1.05-.03)*step(v,.34)); if(st==4) tinte=0.;
        c=mix(c,uDunkel,tinte);
        // light from behind along the dark side
        if(rand>.62&&licht<.12&&n.y>-.35&&st!=4) c=mix(c,mix(base*1.35+.08,uKante,.35),step(.66,rand+.10*rn)*.85);
    }
    c=mix(c,vec3(1.),uGlut*.5*rand);
    if(uBlitz>0.) c=mix(c,vec3(1.),uBlitz);
    gl_FragColor=vec4(c,(40.+mod(uFig*37.+float(zone)*2.,166.))/255.);
}`;
let figNr = 1; const leerBild = new T.DataTexture(new Uint8Array(4), 1, 1); leerBild.needsUpdate = true;
export function toon(farben, extra = {}) {
    const f = []; for (let i = 0; i < 24; i++) { f.push(new T.Color(farben[i] ?? 0x888888)); }
    const m = new T.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: {
        ...ALLG, uFarbe: { value: f }, uFig: { value: extra.fig ?? figNr++ }, uWeg: { value: 0 }, uBlitz: { value: 0 }, uGlut: { value: 0 }, uDehn: { value: 0 }, uHell: { value: extra.hell || 0 }, uMuster: { value: extra.muster || 1 }, uWuchs: { value: new T.Vector3(1, 1, 1) },
        uGesicht: { value: leerBild }, uZeichen: { value: leerBild }, uGesichtOrt: { value: new T.Vector4(-1, -1, 0.01, 0.01) }, uZeichenOrt: { value: new T.Vector4(-1, -1, 0.01, 0.01) } } });
    m.side = extra.zweiseitig ? T.DoubleSide : T.FrontSide; return m;
}
// flat ink shadow on the ground: the same net, pressed flat
export function schattenMat(farbe = 0x2a1c33, hoehe = 0) {
    return new T.ShaderMaterial({ uniforms: { uLicht: LICHT, uF: { value: new T.Color(farbe) }, uH: { value: hoehe }, uId: { value: 6 / 255 } }, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
        vertexShader: `#include <common>
#include <skinning_pars_vertex>
uniform vec3 uLicht; uniform float uH; varying vec3 vP;
void main(){
    #include <begin_vertex>
    #include <skinbase_vertex>
    #include <skinning_vertex>
    vec4 w=modelMatrix*vec4(transformed,1.); float h=max(w.y-uH,0.); w.x-=uLicht.x/uLicht.y*h*1.15; w.z-=uLicht.z/uLicht.y*h*.55; w.y=uH+.004; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `precision highp float; uniform vec3 uF; uniform float uId; varying vec3 vP; ${GLSL_RAUSCH}
void main(){ gl_FragColor=vec4(uF,uId); }` });
}

// ---------- the finished picture ----------
const DRUCK = `
precision highp float; varying vec2 vUv; varying vec2 vS;
uniform sampler2D uB,uPapier; uniform vec2 uPix; uniform float uLinie,uZeit,uTakt,uTempo,uSchlag,uWisch,uBlass,uPunkte,uSeite,uHoch; uniform vec2 uMitte; uniform vec3 uTinte,uWischF,uBlassF; uniform vec4 uTeil;
${GLSL_RAUSCH}
vec4 hol(vec2 u){ return texture2D(uB,u); }
void main(){
    vec4 m=hol(vUv); vec2 S=vS*vec2(uSeite,1.);
    float dick=rausch(vec3(S*7.,uTakt*.37)); 
    float vorn=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?float(i*2-1):0.,i<2?0.:float(i*2-5)); vorn=max(vorn,hol(vUv+o*uPix*uLinie*1.4).a); }
    float mx=max(vorn,m.a); float gross=mx>.81?.62:mix(.42,1.,smoothstep(.10,.17,mx));
    float r=uLinie*gross*(.50+1.55*dick*dick);
    float e=0.; vec2 q=vUv+uPix*vec2(-.35,.45)*r;           // shifted: lines get heavier on the side away from the light
    for(int i=0;i<12;i++){ float w=float(i)*.5235988; float t=hol(q+vec2(cos(w),sin(w))*uPix*r).a; e+=step(.0058,abs(t-m.a)); }
    float li=smoothstep(.10,.34,e/12.);
    // dry brush: the line breaks up a little
    li*=1.-.55*smoothstep(.70,.86,rausch(vec3(S*90.,3.)))*smoothstep(.75,.3,dick);
    vec3 c=mix(m.rgb,uTinte,li);
    if(uTempo>0.){ // speed lines towards a point
        vec2 d=S-uMitte*vec2(uSeite,1.); float w=atan(d.y,d.x), l=length(d); float k=floor(w*26.); float z=h31(vec3(k,uTakt,1.)); float f=abs(fract(w*26.)-.5)*2.;
        float an=step(.46,z)*smoothstep(.35+.40*z,.95,l*1.25)*uTempo; c=mix(c,mix(uTinte,vec3(1.),step(.8,z)),step(f,an*.9));
    }
    if(uSchlag>0.){ float g=dot(c,vec3(.3,.55,.15)); g=step(.42,g); vec3 hart=uSchlag>1.5?mix(vec3(.99,.96,.9),uTinte,g):mix(uTinte,vec3(.99,.96,.9),g); c=hart; }
    vec3 p=texture2D(uPapier,S*1.9).rgb;
    if(uBlass>0.){ float g=dot(c,vec3(.32,.52,.16)); c=mix(c,uBlassF*(.30+.85*g),uBlass*(m.a<.155?1.:.0)*(1.-li)); }
    c*=mix(vec3(1.),p,.9); c+=(p.r-.92)*.10*step(dot(c,vec3(.33)),.25);
    float v=length((vS-.5)*vec2(1.05,1.12)); c*=1.-.32*smoothstep(.52,.80,v+.05*rausch(vec3(S*9.,2.)));
    if(uWisch>0.){ float w=S.x/uSeite*.62+.19*rausch(vec3(S*vec2(2.,26.),1.))+.19*rausch(vec3(S*vec2(5.,60.),4.)); float t=uWisch<1.?step(w,uWisch*1.02):step(uWisch-1.,w*.98+.02); c=mix(c,uWischF,t); }
    gl_FragColor=vec4(c,1.);
}`;
export function papier(n = 512) {
    const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), d = x.createImageData(n, n), z = zufall(7);
    const f = new Float32Array(n * n).fill(0);
    for (let o = 0; o < 5; o++) { const g = 4 << o, w = new Float32Array(g * g); for (let i = 0; i < w.length; i++) { w[i] = z(); }
        for (let j = 0; j < n; j++) { for (let i = 0; i < n; i++) { const X = i / n * g, Y = j / n * g, a = X | 0, b = Y | 0, s = X - a, t = Y - b, q = (p, r) => w[(p % g) + g * (r % g)], S = s * s * (3 - 2 * s), U = t * t * (3 - 2 * t); f[i + n * j] += ((q(a, b) * (1 - S) + q(a + 1, b) * S) * (1 - U) + (q(a, b + 1) * (1 - S) + q(a + 1, b + 1) * S) * U - 0.5) * [0.5, 0.4, 0.35, 0.3, 0.25][o]; } } }
    for (let i = 0; i < n * n; i++) { const v = 243 + f[i] * 17 + (z() - 0.5) * 11; d.data[i * 4] = v; d.data[i * 4 + 1] = v - 2.5; d.data[i * 4 + 2] = v - 9; d.data[i * 4 + 3] = 255; }
    x.putImageData(d, 0, 0); x.globalAlpha = 0.10; x.lineWidth = 1;
    for (let i = 0; i < 90; i++) { x.strokeStyle = z() > 0.5 ? '#b89c74' : '#fffdf4'; const a = z() * n, b = z() * n, w = z() * 6.3, l = 8 + z() * 26; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + Math.cos(w) * l * 0.5 + z() * 6, b + Math.sin(w) * l * 0.5, a + Math.cos(w) * l, b + Math.sin(w) * l); x.stroke(); }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}
export function zufall(s) { let a = s | 0; return () => { a = a + 0x6d2b79f5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

export class Druck {
    constructor(canvas, o = {}) {
        this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.behalten });
        this.r.autoClear = false; this.r.outputColorSpace = T.LinearSRGBColorSpace; this.r.toneMapping = T.NoToneMapping; this.r.info.autoReset = false;
        this.ziel = new T.WebGLRenderTarget(4, 4, { samples: o.glatt ?? 4, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: true, stencilBuffer: false, generateMipmaps: false });
        this.u = { uB: { value: this.ziel.texture }, uPapier: { value: papier() }, uPix: { value: new T.Vector2() }, uLinie: { value: 3 }, uZeit: ALLG.uZeit, uTakt: ALLG.uTakt, uTempo: { value: 0 }, uSchlag: { value: 0 }, uWisch: { value: 0 }, uBlass: { value: 0 }, uPunkte: { value: 0 }, uSeite: { value: 1.4 }, uHoch: { value: 834 },
            uMitte: { value: new T.Vector2(0.5, 0.5) }, uTinte: { value: new T.Color(0x140d1c) }, uWischF: { value: new T.Color(0x140d1c) }, uBlassF: { value: new T.Color(0xcfc9c0) }, uTeil: { value: new T.Vector4(0, 0, 1, 1) } };
        this.mat = new T.ShaderMaterial({ uniforms: this.u, fragmentShader: DRUCK, vertexShader: 'varying vec2 vUv; varying vec2 vS; uniform vec4 uTeil; void main(){ vS=position.xy; vUv=uv*uTeil.zw+uTeil.xy; gl_Position=vec4(position.xy*2.-1.,0.,1.); }', depthTest: false, depthWrite: false });
        this.flaeche = new T.Mesh(new T.BufferGeometry(), this.mat); this.flaeche.frustumCulled = false; this.s = new T.Scene(); this.s.add(this.flaeche); this.k = new T.Camera();
        this.netze = new Map(); this.strich = 2.7;
    }
    groesse(w, h, dichte) {
        this.w = Math.round(w * dichte); this.h = Math.round(h * dichte); this.r.setPixelRatio(1); this.r.setSize(this.w, this.h, false); this.ziel.setSize(this.w, this.h);
        this.u.uSeite.value = w / h; this.u.uLinie.value = this.strich * this.h / 1000; ALLG.uFein.value = this.h / 1000;
    }
    // polygon in picture units (0..1, y up); null = the whole picture
    netz(poly) {
        const p = poly || [[0, 0], [1, 0], [1, 1], [0, 1]], key = p.flat().map(v => v.toFixed(4)).join();
        if (!this.netze.has(key)) {
            if (this.netze.size > 60) { for (const g of this.netze.values()) { g.dispose(); } this.netze.clear(); }
            const g = new T.BufferGeometry(), xs = p.map(q => q[0]), ys = p.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
            g.setAttribute('position', new T.Float32BufferAttribute(p.flatMap(q => [q[0], q[1], 0]), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(p.flatMap(q => [(q[0] - x0) / w, (q[1] - y0) / h]), 2));
            g.setIndex(p.slice(2).flatMap((_, i) => [0, i + 1, i + 2])); g.rahmen = { x0, y0, w, h }; this.netze.set(key, g);
        }
        return this.netze.get(key);
    }
    leeren(farbe = 0x140d1c) { this.r.setRenderTarget(null); this.r.setClearColor(farbe, 1); this.r.clear(); this.r.info.reset(); }
    zeichne(szene, kamera, poly) {
        const g = this.netz(poly), f = g.rahmen, w = Math.max(2, Math.round(f.w * this.w)), h = Math.max(2, Math.round(f.h * this.h));
        kamera.aspect = w / h; kamera.updateProjectionMatrix();
        this.ziel.viewport.set(0, 0, w, h); this.ziel.scissor.set(0, 0, w, h); this.ziel.scissorTest = true;
        this.r.setRenderTarget(this.ziel); this.r.setClearColor(0x140d1c, 2 / 255); this.r.clear(); this.r.render(szene, kamera);
        this.r.setRenderTarget(null); this.u.uTeil.value.set(0, 0, w / this.w, h / this.h); this.u.uPix.value.set(1 / this.w, 1 / this.h); this.flaeche.geometry = g; this.r.render(this.s, this.k);
    }
}
// blending for see-through things: colour is mixed, the body numbers in the alpha channel stay as they are
export function weich(m) { m.transparent = true; m.blending = T.CustomBlending; m.blendEquation = T.AddEquation; m.blendSrc = T.SrcAlphaFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.blendSrcAlpha = T.ZeroFactor; m.blendDstAlpha = T.OneFactor; m.depthWrite = false; return m; }

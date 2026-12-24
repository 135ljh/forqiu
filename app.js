import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createShape } from './shapes.js';
import { createDog } from './christmas-companions.js';
import { GALAXY, fillNebula, createGalaxyDust } from './nebula.js';
import { createPortrait, createSnow } from './portrait.js?v=full-sky-1';
import { ORBIT_FRACTION, samplePortraitOrbit, portraitOrbitGLSL } from './portrait-orbit.js';
import { BUTTERFLY_START, sampleButterflyFlight, charmMotionGLSL } from './charm-motion.js';
import { createPortraitSparkles } from './portrait-sparkles.js?v=full-sky-1';
import { createCoupleStardust } from './ending-atmosphere.js?v=full-sky-1';
import { createWinterStage } from './scene-stage.js';
import { createTreeCards } from './tree-cards.js';
import { CHAPTERS } from './story-chapters.js';
import { getAmbient } from './ambient.js';
import { deerSurface } from './story-data.js';
import { prepareRest } from './story-loader.js';

export async function startScene(sources, report) {
 const errorBox = document.querySelector('#error');
 function showError(error) {
  console.error(error);
  errorBox.hidden = false;
  errorBox.replaceChildren(document.createTextNode('The stars need a little more time. '));
  const retry = document.createElement('button');
  retry.textContent = 'Retry';
  retry.onclick = () => location.reload();
  errorBox.appendChild(retry);
  document.querySelector('#loading').classList.add('ready');
 }
 window.addEventListener('error', e => showError(e.error || e));
 window.addEventListener('unhandledrejection', e => showError(e.reason));

 const sceneElement = document.querySelector('#scene');
 const framingElement = document.querySelector('#scene-framing');
 const mobile = sources.mobile, count = mobile ? 23000 : 34000;

 // Build Chapter 1 (Christmas Tree, 0 bytes network!) immediately for blazing-fast startup.
 // Chapters 2-8 stream silently in the background via prepareRest() right after first paint!
 const shapes = [createShape(0, count, {}), null, null, null, createShape(4, count, {})];
 let maleUmbrella = { positions: new Float32Array(count * 3), colors: new Float32Array(count * 3), accent: new Float32Array(count) };
 let embraceHim = { positions: new Float32Array(count * 3), colors: new Float32Array(count * 3), accent: new Float32Array(count) };
 let restLoaded = false;
 let restInitPromise = null;
 report(95);

 const params = new URLSearchParams(location.search);
 const requested = params.get('chapter') || params.get('shape') || 'tree';
 const initialChapter = Math.max(0, CHAPTERS.findIndex(c => c.id === requested));

 const scene = new T.Scene();
 const camera = new T.PerspectiveCamera(36, innerWidth / innerHeight, 0.1, 110);
 const renderer = new T.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
 renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.45 : 1.75));
 renderer.toneMapping = T.ACESFilmicToneMapping;
 renderer.toneMappingExposure = 1.14;
 renderer.setClearColor(0x07050c, 0);
 renderer.domElement.setAttribute('aria-label', 'Interactive 3D Christmas starlight story for Qiu');
 sceneElement.appendChild(renderer.domElement);

 const composer = new EffectComposer(renderer);
 composer.addPass(new RenderPass(scene, camera));
 const bloom = new UnrealBloomPass(new T.Vector2(innerWidth, innerHeight), 0.52, 0.62, 0.78);
 composer.addPass(bloom);
 composer.addPass(new OutputPass());

 const controls = new OrbitControls(camera, renderer.domElement);
 controls.enableDamping = true;
 controls.dampingFactor = 0.045;
 controls.enablePan = false;
 controls.enableZoom = true;
 controls.minDistance = 8.4;
 controls.maxDistance = 17.5;
 controls.minPolarAngle = Math.PI * 0.28;
 controls.maxPolarAngle = Math.PI * 0.64;
 controls.minAzimuthAngle = -0.68;
 controls.maxAzimuthAngle = 0.68;

 const root = new T.Group();
 scene.add(root);
 const stage = createWinterStage(scene, renderer, mobile);
 const treeCards = createTreeCards(root, renderer, open => { controls.enabled = !open; });
 const portrait = createPortrait(scene, renderer, sources.portrait, sources.embraceHer);
 sources = null;
 report(98);

 function ensureRest() {
  if (restLoaded) return Promise.resolve();
  if (!restInitPromise) {
   restInitPromise = prepareRest().then(async rest => {
    const deer = deerSurface(count);
    shapes[1] = createShape(1, count, rest);
    await new Promise(r => setTimeout(r, 0));
    shapes[2] = createShape(2, count, rest);
    await new Promise(r => setTimeout(r, 0));
    shapes[3] = createShape(3, count, { ...rest, deer });
    const builtMale = createDog(count, rest.male);
    for (let i = 0; i < builtMale.positions.length; i += 3) builtMale.positions[i] -= 0.18;
    maleUmbrella = builtMale;
    embraceHim = createDog(count, rest.embraceHim);
    portrait.setEmbraceData(rest.embraceHer);
    data.attributes.aMaleDetail.array.set(maleUmbrella.accent);
    data.attributes.aMaleDetail.needsUpdate = true;
    data.attributes.aEmbraceDetail.array.set(embraceHim.accent);
    data.attributes.aEmbraceDetail.needsUpdate = true;
    restLoaded = true;
   }).catch(err => {
    restInitPromise = null;
    throw err;
   });
  }
  return restInitPromise;
 }

 // If deep-linked directly into Chapters 2-9, await rest before initial geometry setup
 if (initialChapter > 0) await ensureRest();

 const snow = createSnow(scene, renderer);
 const maleAuraGroup = new T.Group();
 maleAuraGroup.position.set(-0.28, 0.13, 0.20);
 maleAuraGroup.scale.set(1, 1.07, 1);
 scene.add(maleAuraGroup);
 const maleAura = createPortraitSparkles(maleAuraGroup, renderer, false);
 maleAura.setOpacity(0);
 const coupleDust = createCoupleStardust(scene, renderer);
 let maleAuraOpacity = 0;
 const { wishes, shootingStars } = getAmbient();
 document.body.dataset.portraitParticles = String(portrait.count);

 // Primary morphing particle geometry
 const startChap = CHAPTERS[initialChapter];
 const startData = startChap.mode === 'embrace' ? embraceHim : startChap.mode === 'couple' ? maleUmbrella : shapes[startChap.shape];
 const data = new T.BufferGeometry();
 const from = startData.positions.slice(), to = startData.positions.slice(), c1 = from.slice(), c2 = from.slice();
 const colorFrom = startData.colors.slice(), colorTo = startData.colors.slice(), seeds = new Float32Array(count * 4);
 for (let i = 0; i < count; i++) {
  seeds[i * 4] = Math.random();
  seeds[i * 4 + 1] = Math.random() * 0.23;
  seeds[i * 4 + 2] = Math.random();
  seeds[i * 4 + 3] = Math.random();
 }
 const parts = Float32Array.from({ length: count }, (_, i) => i >= Math.ceil(count * BUTTERFLY_START) ? 1 : 0);
 data.setAttribute('aPart', new T.BufferAttribute(parts, 1));
 data.setAttribute('aMaleDetail', new T.BufferAttribute(maleUmbrella.accent, 1));
 data.setAttribute('aEmbraceDetail', new T.BufferAttribute(embraceHim.accent, 1));
 data.setAttribute('position', new T.BufferAttribute(from, 3));
 data.setAttribute('aFrom', new T.BufferAttribute(from, 3));
 data.setAttribute('aTo', new T.BufferAttribute(to, 3));
 data.setAttribute('aC1', new T.BufferAttribute(c1, 3));
 data.setAttribute('aC2', new T.BufferAttribute(c2, 3));
 data.setAttribute('aColorFrom', new T.BufferAttribute(colorFrom, 3));
 data.setAttribute('aColorTo', new T.BufferAttribute(colorTo, 3));
 data.setAttribute('aSeed', new T.BufferAttribute(seeds, 4));

 const startHuman = startChap.mode === 'couple' || startChap.mode === 'embrace';
 const initialScale = startHuman ? 0.78 : (startChap.shape === 1 || startChap.shape === 2) ? 0.82 : 1;
 const uniforms = {
  uProgress: { value: 1.4 },
  uTime: { value: 0 },
  uDepartureTime: { value: 0 },
  uPixel: { value: renderer.getPixelRatio() },
  uViewport: { value: new T.Vector2(innerWidth, innerHeight) },
  uStyleFrom: { value: new T.Vector3(0, 0, Number(startHuman)) },
  uStyleTo: { value: new T.Vector3(0, 0, Number(startHuman)) },
  uEmbraceFrom: { value: Number(startChap.mode === 'embrace') },
  uEmbraceTo: { value: Number(startChap.mode === 'embrace') },
  uFlutterTarget: { value: startChap.mode === 'sculpture' && startChap.shape === 2 ? 1 : 0 },
  uPortraitFrame: { value: new T.Matrix4() },
  uTargetFrame: { value: new T.Matrix4() },
  uScaleFrom: { value: initialScale },
  uScaleTo: { value: initialScale },
  uGalaxyReveal: { value: 0 },
  uOrbitLight: { value: new T.Vector2(1, 1) },
  uBufferSize: { value: new T.Vector2() },
 };

 const motionGLSL = `
  attribute vec3 aFrom,aTo,aC1,aC2,aColorFrom,aColorTo;
  attribute vec4 aSeed;attribute float aPart;
  uniform float uProgress,uTime,uPixel,uFlutterTarget,uScaleFrom,uScaleTo,uDepartureTime;
  uniform float uGalaxyReveal;
  uniform vec2 uOrbitLight;
  uniform vec3 uStyleFrom,uStyleTo;
  uniform mat4 uPortraitFrame,uTargetFrame;
  ${portraitOrbitGLSL}
  ${charmMotionGLSL}
  float orbitMember(){return 1.0-step(.14,aSeed.w);}
  vec3 destinationAt(float time){
   if(uFlutterTarget*aPart>.5)return (uPortraitFrame*vec4(butterflyFlight(time,aTo),1.0)).xyz;
   if(uStyleTo.y*orbitMember()>.5)return (uPortraitFrame*vec4(portraitOrbit(time,aSeed),1.0)).xyz;
   if(uStyleTo.x>.5){
    float a=sin(time*.09)*.045;
    vec3 p=aTo;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
    return p+vec3(sin(time*.38+aSeed.x*17.0),cos(time*.31+aSeed.z*12.0),sin(time*.29+aSeed.x*11.0))*.026;
   }
   return (uTargetFrame*vec4(aTo,1.0)).xyz;
  }
  vec3 path(float p,float time){
   float s=1.0-p;
   return s*s*s*aFrom+3.0*s*s*p*aC1+3.0*s*p*p*aC2+p*p*p*destinationAt(time);
  }
  float progress(float lag){return clamp((uProgress-aSeed.y-lag),0.0,1.0);}
  float easeFlight(float t){return t*t*t*(10.0+t*(-15.0+6.0*t));}
 `;

 const particleMaterial = new T.ShaderMaterial({
  uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  vertexShader: motionGLSL + `
   attribute float aMaleDetail,aEmbraceDetail;uniform float uEmbraceFrom,uEmbraceTo;uniform vec3 uFocus;uniform vec2 uBufferSize;varying float vMan,vSigma,vGlint;varying vec2 vCenter;varying vec3 vColor;varying float vAlpha,vSpark;
   void main(){
    float t=progress(0.0),p=easeFlight(t);
    vec3 pos=path(p,uTime);
    vec3 style=mix(uStyleFrom,uStyleTo,p);
    float emb=mix(uEmbraceFrom,uEmbraceTo,p);
    float rawDetail=mix(aMaleDetail,aEmbraceDetail,emb);
    float detail=style.z*rawDetail,orbiting=style.y*orbitMember();
    float nebula=style.x*(1.0-orbiting);
    float flicker=.80+.20*sin(uTime*(1.2+aSeed.x)+aSeed.z*120.0);
    vSpark=max(step(.983,aSeed.w),orbiting*step(.90,aSeed.z));
    float twinkle=pow(max(0.0,sin(uTime*1.9+aSeed.z*100.0)),18.0)*vSpark;
    vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.79),aColorTo*(1.0-uStyleTo.z*.79),p),vec3(.62,.38,.18),orbiting*.75)*(1.82+twinkle*1.35)*mix(1.0,.84,detail);
    float orbitOpacity=mix(orbitFade(uDepartureTime,aSeed),orbitFade(uTime,aSeed),p);
    float orbitLight=mix(uOrbitLight.x,uOrbitLight.y,p);
    vAlpha=mix(.90,.64,nebula)*flicker*mix(1.0,orbitOpacity*orbitLight,orbiting);
    vMan=style.z;
    vGlint=0.0;

    // Ethereal living stardust wisp on ~4.5% of outer character particles
    float isWisp=step(.955,aSeed.x)*(1.0-detail)*vMan;
    float wispPhase=fract(uTime*(.16+aSeed.z*.11)+aSeed.w*9.31);
    float wispFade=sin(wispPhase*3.14159);
    if(isWisp>.5){
     float ang=aSeed.z*6.28318+uTime*.32;
     pos+=vec3(cos(ang)*.13*wispPhase,.22*wispPhase,sin(ang)*.13*wispPhase);
    }

    vec4 mv=modelViewMatrix*vec4(pos,1.0);
    gl_PointSize=clamp((1.75+aSeed.x*1.85+vSpark*2.9+twinkle*3.2)*uPixel*(11.2/-mv.z)*(1.0+nebula*.16)*mix(uScaleFrom,uScaleTo,p)*mix(1.0,.52,detail),.68,14.5);
    gl_Position=projectionMatrix*mv;
    vCenter=(gl_Position.xy/gl_Position.w*.5+.5)*uBufferSize;
    if(style.x>0.0 && uFocus.z>0.0){
     float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uBufferSize.x/uBufferSize.y,1.0));
     vAlpha*=mix(1.0,.018+.982*smoothstep(.46,1.52,d/uFocus.z),style.x);
    }
    vSigma=1.0;
    if(vMan>0.0){
     // During embrace (emb=1), match portrait.js's exact scale (0.00315), sigma & grain for 100% seamless unification!
     float unitScale=mix(.00352,.00315,emb);
     float scale=unitScale*projectionMatrix[1][1]*uBufferSize.y/(-2.0*mv.z);
     float sigmaUmbrella=mix(clamp(scale*(.58+.64*aSeed.x),.28,.86),clamp(scale*1.08,.36,.88),detail);
     float sigmaEmbrace=mix(clamp(scale*(.56+.66*pow(aSeed.x,1.15)),.27,.80),clamp(scale*.98,.35,.74),detail);
     vSigma=mix(sigmaUmbrella,sigmaEmbrace,emb);
     float energy=scale*scale/(6.28318*vSigma*vSigma);
     float grainUmbrella=mix(.36+4.45*pow(aSeed.z,3.25),.72+.74*aSeed.z,detail)*1.16;
     float grainEmbrace=mix(.29+3.35*pow(aSeed.z,3.5),.45+1.38*pow(aSeed.z,1.95),detail);
     float grain=mix(grainUmbrella,grainEmbrace,emb);
     vec3 gold=mix(aColorFrom,aColorTo,p)*energy*grain;
     gold=mix(gold,gold*vec3(1.05,.95,1.04),step(.74,aSeed.x)*(1.0-detail)*.40);
     float glintThresh=mix(.964,.976,emb);
     float glint=step(glintThresh,aSeed.w)*(1.0-mix(.65,.88,emb)*detail);
     float manTwinkle=pow(max(0.0,sin(uTime*1.85+aSeed.z*95.0)),16.0);
     gold+=glint*vec3(1.0,.82,.56)*(mix(.28,.20,emb)+mix(.85,.58,emb)*manTwinkle);
     gold+=vec3(1.0,.86,.62)*isWisp*wispFade*.42;
     vGlint=glint*vMan;
     vSigma+=glint*(.09+.30*manTwinkle);
     vColor=mix(vColor,gold,vMan);
     vAlpha=mix(vAlpha,.94*mix(1.0,wispFade*.72,isWisp),vMan);
     gl_PointSize=mix(gl_PointSize,6.4*vSigma+2.2,vMan);
    }
   }`,
  fragmentShader: `varying float vMan,vSigma,vGlint;varying vec2 vCenter;varying vec3 vColor;varying float vAlpha,vSpark;
   void main(){
    float kernel=0.0;
    if(vMan>0.0){
     vec2 offset=(gl_FragCoord.xy-vCenter)/vSigma;
     float core=exp(-.58*dot(offset,offset));
     float cross=(exp(-abs(offset.x)*6.5-abs(offset.y)*1.2)+exp(-abs(offset.y)*6.5-abs(offset.x)*1.2))*.32*vGlint;
     kernel=core+cross;
    }
    if(vMan<1.0){
     vec2 uv=gl_PointCoord-.5;
     float d2=dot(uv,uv)*4.0;
     float core=exp(-d2*12.5),halo=exp(-d2*4.4)*.32;
     float cross=(exp(-abs(uv.x)*62.0-abs(uv.y)*9.5)+exp(-abs(uv.y)*62.0-abs(uv.x)*9.5))*.26*vSpark;
     kernel=mix((1.0+core*.58)*(core+halo+cross),kernel,vMan);
    }
    gl_FragColor=vec4(vColor,vAlpha*kernel);}`
 });
 const particles = new T.Points(data, particleMaterial);
 particles.frustumCulled = false;
 scene.add(particles);

 // Comet trails during chapter transitions and orbiting galaxies
 const meteorCount = mobile ? 180 : 280, segments = mobile ? 20 : 28, trailGeo = new T.BufferGeometry(), trailVertices = meteorCount * segments * 6;
 const trailArrays = {};
 function allocateTrails() {
  if (trailGeo.hasAttribute('position')) return;
  for (const [key, size] of [['position', 3], ['aFrom', 3], ['aTo', 3], ['aC1', 3], ['aC2', 3], ['aColorFrom', 3], ['aColorTo', 3], ['aSeed', 4], ['aPart', 1], ['aLag', 1], ['aEdge', 1]]) {
   trailArrays[key] = new Float32Array(trailVertices * size);
   trailGeo.setAttribute(key, new T.BufferAttribute(trailArrays[key], size));
  }
 }
 const meteorIds = Array.from({ length: meteorCount }, (_, i) => Math.floor((i + 0.5) * count / meteorCount));
 const trailMaterial = new T.ShaderMaterial({
  uniforms, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
  vertexShader: motionGLSL + `attribute float aLag,aEdge;uniform vec2 uViewport;varying vec3 vColor;varying float vAlpha,vEdge;
   void main(){
    float orbiting=uStyleTo.y*orbitMember(),t=progress(aLag*.24),p=easeFlight(t),head=progress(0.0);
    vec3 pos=path(p,uTime-aLag*.95);
    float flight=smoothstep(.02,.12,t)*(1.0-smoothstep(.93,1.0,head));
    float circling=orbiting*smoothstep(.62,1.0,head)*.48*uGalaxyReveal*uOrbitLight.y;
    vColor=mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*mix(3.2,1.4,aLag);
    vColor=mix(vColor,vec3(1.42,.98,.54)*mix(1.0,.5,aLag),orbiting*smoothstep(.6,1.0,head));
    vAlpha=pow(1.0-aLag,1.8)*max(flight*.76,circling);
    vAlpha*=mix(1.0,orbitFade(uTime,aSeed)*step(aLag*.95*.060,orbitTravel(uTime,aSeed)),orbiting*smoothstep(.62,1.0,head));vEdge=aEdge;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
    vec4 ahead=projectionMatrix*modelViewMatrix*vec4(path(min(1.0,p+.004),uTime-aLag*.95+.012),1.0);
    vec2 direction=(ahead.xy/ahead.w-clip.xy/clip.w)*uViewport;float len=length(direction);
    vec2 normal=len>.0001?vec2(-direction.y,direction.x)/len:vec2(0.0,1.0);
    float width=(.58+pow(1.0-aLag,.8)*mix(2.2,1.5,orbiting));
    clip.xy+=normal*aEdge*width/uViewport*clip.w;gl_Position=clip;
   }`,
  fragmentShader: `varying vec3 vColor;varying float vAlpha,vEdge;void main(){float soft=exp(-vEdge*vEdge*3.8);gl_FragColor=vec4(vColor,vAlpha*soft);}`
 });
 const trails = new T.Mesh(trailGeo, trailMaterial);
 trails.frustumCulled = false;
 trails.visible = false;
 scene.add(trails);

 const headGeo = new T.BufferGeometry();
 for (const [key, size] of [['position', 3], ['aFrom', 3], ['aTo', 3], ['aC1', 3], ['aC2', 3], ['aColorFrom', 3], ['aColorTo', 3], ['aSeed', 4], ['aPart', 1]]) {
  headGeo.setAttribute(key, new T.BufferAttribute(new Float32Array(meteorCount * size), size));
 }
 const headMaterial = new T.ShaderMaterial({
  uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  vertexShader: motionGLSL + `varying vec3 vColor;varying float vAlpha;void main(){
   float t=progress(0.0),p=easeFlight(t),orbiting=uStyleTo.y*orbitMember();
   vec4 mv=modelViewMatrix*vec4(path(p,uTime),1.0);
   float settled=smoothstep(.62,1.0,t)*orbiting*uGalaxyReveal*uOrbitLight.y;
   vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*2.9,vec3(1.72,1.24,.70),settled);
   vAlpha=max(smoothstep(.02,.10,t)*(1.0-smoothstep(.90,1.0,t))*.84,settled*.50)*mix(1.0,orbitFade(uTime,aSeed),settled);
   gl_PointSize=clamp(mix(8.2+aSeed.x*5.2,5.2+aSeed.x*3.0,settled)*uPixel*(11.0/-mv.z),2.0,21.0);
   gl_Position=projectionMatrix*mv;
  }`,
  fragmentShader: `varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;float core=exp(-d*d*32.0);float halo=exp(-d*d*5.0)*.26;gl_FragColor=vec4(vColor*(1.0+core),vAlpha*(core+halo));}`
 });
 const heads = new T.Points(headGeo, headMaterial);
 heads.frustumCulled = false;
 heads.visible = false;
 scene.add(heads);

 function refreshTrails() {
  allocateTrails();
  let v = 0;
  const endpoints = [0, 0, 1, 0, 1, 1], edges = [-1, 1, -1, 1, 1, -1];
  const vectorNames = ['aFrom', 'aTo', 'aC1', 'aC2', 'aColorFrom', 'aColorTo'];
  for (const id of meteorIds) {
   const vectors = vectorNames.map(name => data.attributes[name].array.subarray(id * 3, id * 3 + 3));
   const seed = seeds.subarray(id * 4, id * 4 + 4);
   for (let j = 0; j < segments; j++) for (let vertex = 0; vertex < 6; vertex++, v++) {
    for (let k = 0; k < vectorNames.length; k++) trailArrays[vectorNames[k]].set(vectors[k], v * 3);
    trailArrays.aPart[v] = parts[id];
    trailArrays.aSeed.set(seed, v * 4);
    trailArrays.aLag[v] = (j + endpoints[vertex]) / segments;
    trailArrays.aEdge[v] = edges[vertex];
   }
  }
  for (const key of Object.keys(trailArrays)) trailGeo.attributes[key].needsUpdate = true;
  for (let m = 0; m < meteorCount; m++) {
   const id = meteorIds[m];
   for (const key of ['aFrom', 'aTo', 'aC1', 'aC2', 'aColorFrom', 'aColorTo']) {
    headGeo.attributes[key].array.set(data.attributes[key].array.subarray(id * 3, id * 3 + 3), m * 3);
   }
   headGeo.attributes.aPart.array[m] = parts[id];
   headGeo.attributes.aSeed.array.set(seeds.subarray(id * 4, id * 4 + 4), m * 4);
  }
  for (const key of Object.keys(headGeo.attributes)) headGeo.attributes[key].needsUpdate = true;
 }

 const nebulaPositions = new Float32Array(count * 3), nebulaColors = new Float32Array(count * 3);
 const headFocus = { value: new T.Vector3() };
 uniforms.uFocus = headFocus;
 const galaxyDust = createGalaxyDust(scene, renderer, headFocus);

 // Deep cosmic starfield
 const skyGeo = new T.BufferGeometry(), skyCount = 1350, skyP = new Float32Array(skyCount * 3), skyC = new Float32Array(skyCount * 3);
 for (let i = 0; i < skyCount; i++) {
  skyP.set([(Math.random() - 0.5) * 32, (Math.random() - 0.5) * 22, -4 - Math.random() * 16], i * 3);
  const c = new T.Color(i % 5 === 0 ? '#e3a598' : i % 7 === 0 ? '#a9c7df' : '#f4dfb8').multiplyScalar(0.24 + Math.random() * 0.44);
  skyC.set([c.r, c.g, c.b], i * 3);
 }
 skyGeo.setAttribute('position', new T.BufferAttribute(skyP, 3));
 skyGeo.setAttribute('color', new T.BufferAttribute(skyC, 3));
 const sky = new T.Points(skyGeo, new T.PointsMaterial({ vertexColors: true, size: 0.019, transparent: true, opacity: 0.68, blending: T.AdditiveBlending, depthWrite: false }));
 scene.add(sky);

 // Storyline state
 let chapterIndex = initialChapter;
 let scattered = false;
 let transitionStart = -100, transitionDuration = 2.75, transitioning = false, turn = 0;
 let userOrbit = false, lastUserOrbit = -100;

 const currentChapter = () => CHAPTERS[chapterIndex];
 const isGalaxyView = () => scattered || currentChapter().mode === 'heart' || currentChapter().mode === 'finale';
 const isCoupleView = () => !scattered && currentChapter().mode === 'couple';
 const isEmbraceView = () => !scattered && currentChapter().mode === 'embrace';
 const isIntimateView = () => isCoupleView() || isEmbraceView();
 const isFinaleView = () => !scattered && currentChapter().mode === 'finale';

 // UI elements
 const action = document.querySelector('#action');
 const form = document.querySelector('#form');
 const number = document.querySelector('#number');
 const storyLine = document.querySelector('#story-line');
 const prevButton = document.querySelector('#prev-chapter');
 const advanceButton = document.querySelector('#interact');
 const scatterButton = document.querySelector('#scatter-toggle');
 const scatterLabel = document.querySelector('#scatter-label');
 const rail = document.querySelector('#chapter-rail');

 // Build interactive 8-chapter progress rail
 const railDots = CHAPTERS.map((ch, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'rail-dot';
  btn.title = ch.label;
  btn.setAttribute('aria-label', ch.label);
  btn.addEventListener('click', e => { e.stopPropagation(); goToChapter(idx, false); });
  rail.appendChild(btn);
  return btn;
 });

 function updateHUD() {
  const ch = currentChapter();
  const isSculpture = ch.mode === 'sculpture';
  number.textContent = `0${chapterIndex + 1} / 0${CHAPTERS.length}`;
  form.textContent = scattered ? (ch.galaxy === GALAXY.RIBBON ? 'A Milky Way of wishes' : ch.galaxy === GALAXY.HEART ? 'A heart made of stars' : 'An endless sea of starlight') : ch.title;
  action.textContent = scattered ? '下一幕' : ch.action;
  if (prevButton) prevButton.disabled = chapterIndex === 0 && !scattered;
  scatterButton.hidden = !isSculpture;
  if (isSculpture) {
   scatterLabel.textContent = scattered ? '凝聚' : '星海';
   scatterButton.setAttribute('aria-pressed', String(scattered));
  }
  if (storyLine) {
   const text = scattered ? '星河漫卷，万千微光皆为你闪烁' : ch.story;
   if (storyLine.textContent !== text) {
    storyLine.classList.remove('visible');
    requestAnimationFrame(() => {
     storyLine.textContent = text;
     storyLine.classList.add('visible');
    });
   }
  }
  railDots.forEach((dot, i) => {
   dot.classList.toggle('active', i === chapterIndex);
   dot.classList.toggle('passed', i < chapterIndex);
  });
  document.body.dataset.ending = isEmbraceView() ? 'embrace' : isCoupleView() ? 'couple' : isFinaleView() ? 'finale' : 'none';
  document.body.dataset.shape = String(ch.shape);
  document.body.dataset.chapter = ch.id;
  document.body.dataset.phase = isFinaleView() ? '4' : isIntimateView() ? '3' : isGalaxyView() ? '1' : '0';
 }

 let frameRect = framingElement.getBoundingClientRect();
 function sceneFraming() {
  const { width, height } = frameRect, aspect = width / Math.max(1, height), small = innerWidth <= 600;
  const ch = currentChapter();
  const couple = isCoupleView(), embrace = isEmbraceView();
  const deerNeedsRoom = (small || aspect < 1.25) && !scattered && ch.id === 'reindeer';
  const span = embrace ? 3.85 : couple ? 4.62 : deerNeedsRoom ? 9.4 : 7.85;
  const baseDist = small ? ch.camera.distMobile : ch.camera.distDesktop;
  return {
   x: (couple || embrace) ? -0.96 : deerNeedsRoom ? 0.60 : ch.camera.x,
   y: embrace ? (small ? 0.24 : 0.14) : couple ? (small ? 0.64 : 0.44) : ch.camera.y,
   azimuth: small ? ch.camera.azimuth * 0.45 : ch.camera.azimuth,
   distance: Math.max(baseDist, span / (2 * Math.tan(T.MathUtils.degToRad(18)) * aspect)),
  };
 }

 function nebulaExtent(style) {
  const frame = framingElement.getBoundingClientRect();
  const halfHeight = sceneFraming().distance * Math.tan(T.MathUtils.degToRad(18));
  const worldPerPixel = halfHeight / Math.max(1, frame.height);
  const phone = frame.width <= 600;
  return {
   x: worldPerPixel * frame.width * 1.12,
   y: worldPerPixel * (isFinaleView() ? innerHeight : frame.height) * 1.08,
   mobile: phone,
   portraitX: !isFinaleView() && (phone || style === GALAXY.HEART) ? portrait.group.position.x : undefined,
  };
 }

 function makeNebula(style) {
  const extent = nebulaExtent(style);
  const title = fillNebula(nebulaPositions, nebulaColors, style, extent);
  galaxyDust.refresh(style, extent);
  return title;
 }

 const sampledPoint = new Float32Array(3), worldPoint = new T.Vector3();
 function destinationAt(index, time, out) {
  const k = index * 3, seed = index * 4;
  if (uniforms.uFlutterTarget.value && parts[index]) {
   sampleButterflyFlight(time, to[k], to[k + 1], to[k + 2], sampledPoint);
   return out.fromArray(sampledPoint).applyMatrix4(uniforms.uPortraitFrame.value);
  }
  const style = uniforms.uStyleTo.value;
  if (style.y && seeds[seed + 3] < ORBIT_FRACTION) {
   samplePortraitOrbit(time, seeds[seed], seeds[seed + 2], seeds[seed + 3], sampledPoint);
   return out.fromArray(sampledPoint).applyMatrix4(uniforms.uPortraitFrame.value);
  }
  if (style.x) {
   const a = Math.sin(time * 0.09) * 0.045, c = Math.cos(a), s = Math.sin(a), seedX = seeds[seed], seedZ = seeds[seed + 2];
   return out.set(
    c * to[k] + s * to[k + 2] + Math.sin(time * 0.38 + seedX * 17) * 0.026,
    to[k + 1] + Math.cos(time * 0.31 + seedZ * 12) * 0.026,
    -s * to[k] + c * to[k + 2] + Math.sin(time * 0.29 + seedX * 11) * 0.026
   );
  }
  return out.fromArray(to, k).applyMatrix4(uniforms.uTargetFrame.value);
 }

 function setTargetFrame() {
  const ch = currentChapter();
  const layout = isIntimateView() ? { x: 0, y: 0, scale: 1, width: 1 } : ch.stage;
  root.position.set(layout.x, layout.y, 0);
  root.scale.set(layout.scale * (layout.width || 1), layout.scale, layout.scale);
  root.rotation.set(0, 0, 0);
  updateTargetFrame();
 }
 function updateTargetFrame() {
  root.updateMatrixWorld(true);
  uniforms.uTargetFrame.value.copy(root.matrixWorld);
 }

 function beginTransition(destination, isScatter, galaxyStyleForOrbit) {
  const departureTime = uniforms.uTime.value;
  uniforms.uDepartureTime.value = departureTime;
  const finale = isFinaleView();
  const intimate = isIntimateView();
  const embrace = isEmbraceView();
  portrait.setGalaxyMode(isScatter && !finale);
  for (let i = 0; i < count; i++) destinationAt(i, departureTime, worldPoint).toArray(from, i * 3);
  colorFrom.set(colorTo);
  uniforms.uStyleFrom.value.copy(uniforms.uStyleTo.value);
  uniforms.uEmbraceFrom.value = uniforms.uEmbraceTo.value;
  uniforms.uScaleFrom.value = uniforms.uScaleTo.value;
  const keepOrbitSubtle = isScatter && !finale && (galaxyStyleForOrbit === GALAXY.HEART || (innerWidth <= 600 && galaxyStyleForOrbit === GALAXY.SPIRAL));
  uniforms.uOrbitLight.value.set(uniforms.uOrbitLight.value.y, keepOrbitSubtle ? 0.62 : 1);
  uniforms.uGalaxyReveal.value = 0;
  to.set(destination.positions);
  colorTo.set(destination.colors);
  uniforms.uStyleTo.value.set(Number(isScatter), Number(isScatter && !finale), Number(intimate));
  uniforms.uEmbraceTo.value = Number(embrace);
  uniforms.uFlutterTarget.value = Number(!isScatter && !intimate && currentChapter().shape === 2);
  uniforms.uScaleTo.value = intimate ? 0.78 : (!isScatter && (currentChapter().shape === 1 || currentChapter().shape === 2)) ? 0.82 : 1;
  turn = 0;
  setTargetFrame();
  // Dramatic 3D swirling stardust vortex arcs between chapters!
  for (let i = 0; i < count; i++) {
   const k = i * 3, ax = from[k], ay = from[k + 1], az = from[k + 2];
   const arrivalTime = departureTime + transitionDuration * (1 + seeds[i * 4 + 1]) / 1.24;
   const { x: bx, y: by, z: bz } = destinationAt(i, arrivalTime, worldPoint);
   const side = i % 2 ? 1 : -1;
   const bend = (isScatter ? 1.48 : 1.15) * (0.55 + seeds[i * 4] * 1.75);
   const dx = bx - ax, dz = bz - az;
   const angle = seeds[i * 4 + 2] * Math.PI * 2, swirlX = Math.cos(angle) * bend, swirlZ = Math.sin(angle) * bend;
   c1[k] = ax + dx * 0.14 + swirlX - dz * 0.24 * side;
   c1[k + 1] = ay + (by - ay) * 0.14 + Math.sin(angle) * 1.5;
   c1[k + 2] = az + dz * 0.14 + swirlZ + dx * 0.24 * side;
   c2[k] = ax + dx * 0.78 - swirlZ * 0.62;
   c2[k + 1] = ay + (by - ay) * 0.83 + Math.cos(angle) * 0.85;
   c2[k + 2] = az + dz * 0.78 + swirlX * 0.62;
  }
  for (const name of ['aFrom', 'aTo', 'aC1', 'aC2', 'aColorFrom', 'aColorTo']) data.attributes[name].needsUpdate = true;
  uniforms.uProgress.value = 0;
  transitioning = true;
  trails.visible = true;
  heads.visible = true;
  refreshTrails();
  transitionStart = performance.now() / 1000;
  document.body.dataset.transition = 'moving';
 }

 let loadingNext = false;
 async function goToChapter(index, forceScatter = false) {
  if (transitioning || loadingNext || advanceButton.disabled) return;
  const targetIdx = ((index % CHAPTERS.length) + CHAPTERS.length) % CHAPTERS.length;
  const targetCh = CHAPTERS[targetIdx];
  const needsRest = targetCh.mode === 'couple' || targetCh.mode === 'embrace' || (targetCh.mode === 'sculpture' && targetCh.shape >= 1 && targetCh.shape <= 3);
  if (needsRest && !restLoaded) {
   loadingNext = true;
   const prevText = action.textContent;
   action.textContent = '…';
   try { await ensureRest(); }
   catch (err) { console.warn('Retry loading next act', err); action.textContent = prevText; loadingNext = false; return; }
   loadingNext = false;
  }
  const prevFinale = isFinaleView();
  chapterIndex = targetIdx;
  const ch = currentChapter();
  scattered = forceScatter && ch.mode === 'sculpture';
  stage.setMood(ch.aurora);

  if (ch.mode === 'finale') {
   makeNebula(GALAXY.SPIRAL);
   portrait.setFinale(true, nebulaExtent(GALAXY.SPIRAL));
   wishes.setFinale(true);
   beginTransition({ positions: nebulaPositions, colors: nebulaColors }, true, GALAXY.SPIRAL);
  } else {
   portrait.setEmbrace(ch.mode === 'embrace');
   if (prevFinale) {
    wishes.setFinale(false, ch.wishIndex);
    portrait.setFinale(false);
   } else {
    wishes.next(ch.wishIndex);
   }
   if (ch.mode === 'embrace') {
    beginTransition(embraceHim, false, GALAXY.HEART);
   } else if (ch.mode === 'couple') {
    beginTransition(maleUmbrella, false, GALAXY.SPIRAL);
   } else if (ch.mode === 'heart' || scattered) {
    const gStyle = ch.mode === 'heart' ? GALAXY.HEART : ch.galaxy;
    makeNebula(gStyle);
    beginTransition({ positions: nebulaPositions, colors: nebulaColors }, true, gStyle);
   } else {
    beginTransition(shapes[ch.shape], false, ch.galaxy);
   }
  }
  updateHUD();
 }

 function advance() {
  if (transitioning || advanceButton.disabled) return;
  goToChapter(chapterIndex + 1, false);
 }

 function retreat() {
  if (transitioning || advanceButton.disabled) return;
  if (scattered) { goToChapter(chapterIndex, false); return; }
  if (chapterIndex > 0) goToChapter(chapterIndex - 1, false);
 }

 function toggleScatter() {
  if (transitioning || advanceButton.disabled) return;
  if (currentChapter().mode !== 'sculpture') return;
  goToChapter(chapterIndex, !scattered);
 }

 prevButton?.addEventListener('click', retreat);
 advanceButton.addEventListener('click', advance);
 scatterButton.addEventListener('click', toggleScatter);
 window.addEventListener('keydown', e => {
  if (treeCards.isOpen) return;
  if (e.target !== document.body) return;
  if (e.code === 'KeyP') {
   if (isIntimateView() || isFinaleView()) advance();
   else { portrait.celebrate(); wishes.next(); }
   return;
  }
  if (e.code === 'ArrowRight' || e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); advance(); }
  else if (e.code === 'ArrowLeft') { e.preventDefault(); retreat(); }
  else if (e.code === 'KeyG') { toggleScatter(); }
 });

 let down = null, moved = false, lastSparkTime = 0;
 renderer.domElement.addEventListener('pointerdown', e => { if (treeCards.isOpen) return; down = [e.clientX, e.clientY]; moved = false; stage.spawnPointerSpark(e.clientX, e.clientY, camera, renderer.domElement, 4); });
 renderer.domElement.addEventListener('pointermove', e => {
  if (treeCards.isOpen) return;
  const jitter = e.pointerType === 'touch' ? 14 : 6;
  if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > jitter) moved = true;
  if (!down) treeCards.handleMove(e.clientX, e.clientY, camera, renderer.domElement);
  const now = performance.now();
  if (now - lastSparkTime > 32) {
   lastSparkTime = now;
   stage.spawnPointerSpark(e.clientX, e.clientY, camera, renderer.domElement, moved ? 2 : 1);
  }
 });
 renderer.domElement.addEventListener('pointerup', e => {
  if (down && !moved && !treeCards.isOpen) {
   if (treeCards.handleTap(e.clientX, e.clientY, camera, renderer.domElement)) {
    stage.spawnPointerSpark(e.clientX, e.clientY, camera, renderer.domElement, 14);
   } else if (isIntimateView() || isFinaleView()) advance();
   else if (portrait.hitTest(e.clientX, e.clientY, camera, renderer.domElement)) {
    portrait.celebrate();
    wishes.next();
    stage.spawnPointerSpark(e.clientX, e.clientY, camera, renderer.domElement, 12);
   } else advance();
  }
  down = null;
 });
 renderer.domElement.addEventListener('pointercancel', () => { down = null; });
 controls.addEventListener('start', () => { userOrbit = true; });
 controls.addEventListener('end', () => { userOrbit = false; lastUserOrbit = performance.now() / 1000; });

 // Initialize first chapter state
 stage.setMood(startChap.aurora);
 const framing0 = sceneFraming();
 camera.position.set(
  framing0.x + Math.sin(framing0.azimuth) * framing0.distance,
  framing0.y + 0.25,
  Math.cos(framing0.azimuth) * framing0.distance
 );
 controls.target.set(framing0.x, framing0.y, 0);
 controls.update();
 setTargetFrame();
 portrait.group.position.set(-1.95, -0.33, 0.15);
 portrait.group.scale.setScalar(0.95);

 let framingRatio = 1;
 function resize() {
  const viewport = sceneElement.getBoundingClientRect(), frame = framingElement.getBoundingClientRect();
  frameRect = frame;
  const w = Math.max(1, viewport.width), h = Math.max(1, viewport.height), frameHeight = Math.max(1, frame.height);
  camera.setViewOffset(w, frameHeight, 0, viewport.top - frame.top, w, h);
  framingRatio = Math.min(1, frameHeight / h);
  renderer.setSize(w, h);
  const size = renderer.getDrawingBufferSize(uniforms.uBufferSize.value);
  composer.setSize(size.x / renderer.getPixelRatio(), size.y / renderer.getPixelRatio());
  uniforms.uPixel.value = renderer.getPixelRatio() * framingRatio;
  uniforms.uViewport.value.set(w, h);
  if (mobile) {
   const bloomScale = renderer.getPixelRatio() * 0.70;
   bloom.setSize(Math.round(w * bloomScale), Math.round(h * bloomScale));
  }
  if (isGalaxyView() && !transitioning) {
   const gStyle = isFinaleView() ? GALAXY.SPIRAL : currentChapter().mode === 'heart' ? GALAXY.HEART : currentChapter().galaxy;
   makeNebula(gStyle);
   if (isFinaleView()) portrait.refreshFinale(nebulaExtent(GALAXY.SPIRAL));
   to.set(nebulaPositions);
   colorTo.set(nebulaColors);
   data.attributes.aTo.needsUpdate = true;
   data.attributes.aColorTo.needsUpdate = true;
  }
 }
 resize();
 window.addEventListener('resize', resize);

 // Handle direct deep-link into embrace, heart, or finale chapters cleanly after resize
 if (startChap.mode === 'embrace') {
  portrait.setEmbrace(true, true);
  wishes.next(startChap.wishIndex);
 } else if (startChap.mode === 'heart') {
  makeNebula(GALAXY.HEART);
  to.set(nebulaPositions); colorTo.set(nebulaColors); from.set(nebulaPositions); colorFrom.set(nebulaColors);
  uniforms.uStyleFrom.value.set(1, 1, 0); uniforms.uStyleTo.value.set(1, 1, 0); uniforms.uGalaxyReveal.value = 1;
  portrait.setGalaxyMode(true);
  for (const name of ['aFrom', 'aTo', 'aColorFrom', 'aColorTo']) data.attributes[name].needsUpdate = true;
 } else if (startChap.mode === 'finale') {
  makeNebula(GALAXY.SPIRAL);
  to.set(nebulaPositions); colorTo.set(nebulaColors); from.set(nebulaPositions); colorFrom.set(nebulaColors);
  uniforms.uStyleFrom.value.set(1, 0, 0); uniforms.uStyleTo.value.set(1, 0, 0); uniforms.uGalaxyReveal.value = 1;
  portrait.setFinale(true, nebulaExtent(GALAXY.SPIRAL));
  wishes.setFinale(true);
  for (const name of ['aFrom', 'aTo', 'aColorFrom', 'aColorTo']) data.attributes[name].needsUpdate = true;
 } else if (startChap.wishIndex) {
  wishes.next(startChap.wishIndex);
 }

 let previous = performance.now() / 1000;
 function sceneObstacles() {
  if (isFinaleView()) return [];
  const rect = renderer.domElement.getBoundingClientRect(), boxes = [];
  function project(box, matrix) {
   let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
   const point = new T.Vector3();
   for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    point.set(x, y, z).applyMatrix4(matrix).project(camera);
    const sx = rect.left + (point.x * 0.5 + 0.5) * rect.width;
    const sy = rect.top + (-point.y * 0.5 + 0.5) * rect.height;
    left = Math.min(left, sx); right = Math.max(right, sx); top = Math.min(top, sy); bottom = Math.max(bottom, sy);
   }
   boxes.push({ left: left - 8, right: right + 8, top: top - 10, bottom: bottom + 8 });
  }
  const woman = portrait.group.children[0].geometry;
  if (!woman.boundingBox) woman.computeBoundingBox();
  project(woman.boundingBox, portrait.group.matrixWorld);
  if (isGalaxyView()) return boxes;
  const object = isEmbraceView() ? embraceHim : isCoupleView() ? maleUmbrella : shapes[currentChapter().shape];
  if (!object.bounds) object.bounds = new T.Box3().setFromBufferAttribute(new T.BufferAttribute(object.positions, 3));
  project(object.bounds, root.matrixWorld);
  return boxes;
 }

 let obstacleRefresh = -100;
 const offsetVec = new T.Vector3();
 function animate() {
  requestAnimationFrame(animate);
  const now = performance.now() / 1000, dt = Math.min(0.05, now - previous);
  previous = now;
  uniforms.uTime.value = now;

  if (transitioning) {
   const p = (now - transitionStart) / transitionDuration * 1.24;
   uniforms.uProgress.value = p;
   if (p >= 1.24) {
    uniforms.uProgress.value = 1.4;
    transitioning = false;
    const keepOrbitTrails = isGalaxyView() && !isFinaleView();
    trails.visible = keepOrbitTrails;
    heads.visible = keepOrbitTrails;
    document.body.dataset.transition = 'settled';
   }
  }

  const galaxyVisible = isGalaxyView();
  const couple = isCoupleView();
  const embrace = isEmbraceView();
  const intimate = couple || embrace;
  const finale = isFinaleView();
  if (!transitioning && !userOrbit && !galaxyVisible && !intimate) {
   turn += dt;
   const idle = T.MathUtils.smoothstep(turn, 0, 1.4);
   const sIdx = currentChapter().shape;
   root.rotation.y = Math.sin(turn * (sIdx === 0 ? 0.14 : 0.18)) * (sIdx === 0 ? 0.28 : 0.20) * idle;
   root.rotation.z = Math.sin(now * 0.18) * 0.008 * idle;
   updateTargetFrame();
  }

  // Smooth cinematic 3D camera choreography (yields politely when user drags/zooms)
  const framing = sceneFraming();
  const cameraDt = transitioning ? dt * T.MathUtils.smoothstep(now - transitionStart, 0.25, 1.05) : dt;
  const lookX = T.MathUtils.damp(controls.target.x, framing.x, 2.4, cameraDt);
  const lookY = T.MathUtils.damp(controls.target.y, framing.y, 2.4, cameraDt);
  camera.position.x += lookX - controls.target.x;
  camera.position.y += lookY - controls.target.y;
  controls.target.set(lookX, lookY, 0);

  if (!userOrbit && (now - lastUserOrbit > 5.5 || transitioning)) {
   offsetVec.copy(camera.position).sub(controls.target);
   const curDist = offsetVec.length();
   const nextDist = T.MathUtils.damp(curDist, framing.distance, 2.2, cameraDt);
   const curAz = Math.atan2(offsetVec.x, Math.max(0.001, offsetVec.z));
   const targetAz = framing.azimuth + Math.sin(now * 0.14) * 0.035;
   const nextAz = T.MathUtils.damp(curAz, targetAz, 1.35, cameraDt);
   const horiz = Math.hypot(offsetVec.x, offsetVec.z);
   const elev = Math.atan2(offsetVec.y, Math.max(0.001, horiz));
   const targetElev = 0.018 + Math.sin(now * 0.11) * 0.008;
   const nextElev = T.MathUtils.damp(elev, targetElev, 1.5, cameraDt);
   camera.position.set(
    controls.target.x + Math.sin(nextAz) * Math.cos(nextElev) * nextDist,
    controls.target.y + Math.sin(nextElev) * nextDist,
    controls.target.z + Math.cos(nextAz) * Math.cos(nextElev) * nextDist
   );
  }

  sky.rotation.z = Math.sin(now * 0.035) * 0.015;
  controls.update();
  portrait.update(now, dt, camera, framingRatio);
  uniforms.uPortraitFrame.value.copy(portrait.group.matrixWorld);

  if (!intimate && !finale) {
   headFocus.value.set(0.08, 1.95, 0.13).applyMatrix4(portrait.group.matrixWorld).project(camera);
   headFocus.value.z = 0.82 * camera.projectionMatrix.elements[5] / Math.max(1, camera.position.distanceTo(controls.target));
  } else headFocus.value.z = 0;

  const reveal = transitioning ? 0 : T.MathUtils.smoothstep(now - transitionStart - transitionDuration, 0, 0.55);
  uniforms.uGalaxyReveal.value = galaxyVisible ? (transitionStart < 0 ? 1 : reveal) : 0;
  galaxyDust.update(now, dt, uniforms.uGalaxyReveal.value);

  maleAuraOpacity = T.MathUtils.damp(maleAuraOpacity, intimate ? (innerWidth <= 600 ? 0.72 : 0.88) : 0, 3, dt);
  maleAuraGroup.position.x = T.MathUtils.damp(maleAuraGroup.position.x, embrace ? -0.96 : -0.28, 3, dt);
  maleAura.setOpacity(maleAuraOpacity);
  maleAuraGroup.quaternion.copy(camera.quaternion);
  maleAura.update(now, framingRatio);
  coupleDust.update(now, dt, intimate && !transitioning, framingRatio);

  stage.update(now, dt, {
   showFloor: !galaxyVisible && !finale,
   isCouple: couple && !transitioning,
   isEmbrace: embrace && !transitioning,
   framingRatio,
  });
  treeCards.update(now, dt, currentChapter().id === 'tree' && !scattered && !transitioning, framingRatio);

  snow.update(now);
  sky.visible = innerWidth > 600;
  composer.render();

  if (now - obstacleRefresh > 0.5) {
   shootingStars.setSceneExclusions(sceneObstacles());
   obstacleRefresh = now;
  }
 }

 updateHUD();
 document.body.dataset.maleParticles = String(count);
 document.body.dataset.shapeCount = String(CHAPTERS.length);
 document.body.dataset.transition = 'settled';
 document.body.dataset.particles = String(count);
 animate();
 report(100);
 document.body.dataset.sceneReady = 'true';
 advanceButton.disabled = false;
 document.body.dataset.openingMs = String(Math.round(performance.now()));
 // Silently preload Chapters 2-8 after first paint + thumbnails settle,
 // politely deferring if she is actively reading a handwritten letter!
 if (!restLoaded) {
  const startRest = () => {
   if (restLoaded) return;
   if (treeCards.isOpen) { setTimeout(startRest, 1200); return; }
   ensureRest().catch(() => {});
  };
  setTimeout(startRest, 2000);
 }
}

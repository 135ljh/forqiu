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
import { nextSceneState } from './story-flow.js';
import { getAmbient } from './ambient.js';
import { loadParticles } from './particle-data.js';

export async function startScene(){
const errorBox=document.querySelector('#error');
function showError(error){console.error(error);errorBox.hidden=false;errorBox.replaceChildren(document.createTextNode('The stars need a little more time. '));const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>location.reload();errorBox.appendChild(retry);document.querySelector('#loading').classList.add('ready');}
window.addEventListener('error',e=>showError(e.error||e));
window.addEventListener('unhandledrejection',e=>showError(e.reason));

const sceneElement=document.querySelector('#scene');
const framingElement=document.querySelector('#scene-framing');
const mobile=innerWidth<=600,count=mobile?23000:34000;
const shapes=Array(5),companionSources={},pendingShapes=new Map();
const maleUmbrella={positions:new Float32Array(count*3),colors:new Float32Array(count*3),accent:new Float32Array(count)};
let malePromise;
const sourceNames={dog:'dog-particles',deer:'deer-surface',corgi:'corgi-charm-particles',butterfly:'butterfly-charm-particles'};
async function ensureShape(index){
 if(shapes[index])return shapes[index];
 if(!pendingShapes.has(index)){
  const job=(async()=>{
   const names=index===1?['dog']:index===2?['corgi','butterfly']:index===3?['deer']:[];
   await Promise.all(names.map(async name=>{companionSources[name]=await loadParticles(sourceNames[name]);}));
   return shapes[index]=createShape(index,count,companionSources);
  })();
  pendingShapes.set(index,job);job.catch(()=>pendingShapes.delete(index));
 }
 return pendingShapes.get(index);
}
function ensureMale(){
 if(!malePromise){malePromise=loadParticles('umbrella-v5').then(raw=>{
  const male=createDog(count,raw);for(let i=0;i<male.positions.length;i+=3)male.positions[i]-=.18;
  maleUmbrella.positions.set(male.positions);maleUmbrella.colors.set(male.colors);maleUmbrella.accent.set(male.accent);
  data.attributes.aMaleDetail.needsUpdate=true;
 }).catch(error=>{malePromise=null;throw error;});}
 return malePromise;
}
const initialShape=Math.max(0,['tree','dog','corgi','reindeer','gifts'].indexOf(new URLSearchParams(location.search).get('shape')||'tree'));
await ensureShape(initialShape);
const scene=new T.Scene();
const camera=new T.PerspectiveCamera(36,innerWidth/innerHeight,.1,90);
const renderer=new T.WebGLRenderer({alpha:true,antialias:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.4:1.65));
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;
renderer.setClearColor(0x08060c,0);
renderer.domElement.setAttribute('aria-label','Click to scatter, restore, then transform the Christmas particles');
document.querySelector('#scene').appendChild(renderer.domElement);
const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));
const bloom=new UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.46,.58,.82);composer.addPass(bloom);composer.addPass(new OutputPass());
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;controls.dampingFactor=.045;controls.enablePan=false;controls.enableZoom=false;controls.minPolarAngle=Math.PI*.30;controls.maxPolarAngle=Math.PI*.65;
const root=new T.Group();scene.add(root);
const portrait=await createPortrait(scene,renderer);
const snow=createSnow(scene,renderer);
const maleAuraGroup=new T.Group();maleAuraGroup.position.set(-.28,.13,.20);maleAuraGroup.scale.set(1,1.07,1);scene.add(maleAuraGroup);
const maleAura=createPortraitSparkles(maleAuraGroup,renderer,false);maleAura.setOpacity(0);
const coupleDust=createCoupleStardust(scene,renderer);let maleAuraOpacity=0;
const {wishes,shootingStars}=getAmbient();
document.body.dataset.portraitParticles=String(portrait.count);
controls.minAzimuthAngle=-.28;controls.maxAzimuthAngle=.28;

const data=new T.BufferGeometry();
const from=shapes[initialShape].positions.slice(),to=shapes[initialShape].positions.slice(),c1=from.slice(),c2=from.slice();
const colorFrom=shapes[initialShape].colors.slice(),colorTo=shapes[initialShape].colors.slice(),seeds=new Float32Array(count*4);
for(let i=0;i<count;i++){seeds[i*4]=Math.random();seeds[i*4+1]=Math.random()*.23;seeds[i*4+2]=Math.random();seeds[i*4+3]=Math.random();}
const parts=Float32Array.from({length:count},(_,i)=>i>=Math.ceil(count*BUTTERFLY_START)?1:0);
data.setAttribute('aPart',new T.BufferAttribute(parts,1));
data.setAttribute('aMaleDetail',new T.BufferAttribute(maleUmbrella.accent,1));
data.setAttribute('position',new T.BufferAttribute(from,3));data.setAttribute('aFrom',new T.BufferAttribute(from,3));data.setAttribute('aTo',new T.BufferAttribute(to,3));data.setAttribute('aC1',new T.BufferAttribute(c1,3));data.setAttribute('aC2',new T.BufferAttribute(c2,3));data.setAttribute('aColorFrom',new T.BufferAttribute(colorFrom,3));data.setAttribute('aColorTo',new T.BufferAttribute(colorTo,3));data.setAttribute('aSeed',new T.BufferAttribute(seeds,4));

const initialScale=(initialShape===1||initialShape===2)?.80:1;
const uniforms={uProgress:{value:1.4},uTime:{value:0},uDepartureTime:{value:0},uPixel:{value:renderer.getPixelRatio()},uViewport:{value:new T.Vector2(innerWidth,innerHeight)},uStyleFrom:{value:new T.Vector3()},uStyleTo:{value:new T.Vector3()},uFlutterTarget:{value:initialShape===2?1:0},uPortraitFrame:{value:new T.Matrix4()},uTargetFrame:{value:new T.Matrix4()},uScaleFrom:{value:initialScale},uScaleTo:{value:initialScale}};
uniforms.uGalaxyReveal={value:0};
uniforms.uOrbitLight={value:new T.Vector2(1,1)};
uniforms.uBufferSize={value:new T.Vector2()};
const motionGLSL=`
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
    float a=sin(time*.09)*.035;
    vec3 p=aTo;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
    return p+vec3(sin(time*.38+aSeed.x*17.0),cos(time*.31+aSeed.z*12.0),sin(time*.29+aSeed.x*11.0))*.022;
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
const particleMaterial=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:motionGLSL+`
  attribute float aMaleDetail;uniform vec3 uFocus;uniform vec2 uBufferSize;varying float vMan,vSigma;varying vec2 vCenter;varying vec3 vColor;varying float vAlpha,vSpark;
  void main(){
    float t=progress(0.0),p=easeFlight(t);
    vec3 pos=path(p,uTime);
    vec3 style=mix(uStyleFrom,uStyleTo,p);
    float detail=style.z*aMaleDetail,orbiting=style.y*orbitMember();
    float nebula=style.x*(1.0-orbiting);
    float flicker=.80+.20*sin(uTime*(1.1+aSeed.x)+aSeed.z*120.0);
    vSpark=max(step(.987,aSeed.w),orbiting*step(.91,aSeed.z));float twinkle=pow(max(0.0,sin(uTime*1.8+aSeed.z*100.0)),22.0)*vSpark;
    vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.79),aColorTo*(1.0-uStyleTo.z*.79),p),vec3(.56,.34,.15),orbiting*.75)*(1.78+twinkle*1.25)*mix(1.0,.84,detail);
    float orbitOpacity=mix(orbitFade(uDepartureTime,aSeed),orbitFade(uTime,aSeed),p);
    float orbitLight=mix(uOrbitLight.x,uOrbitLight.y,p);
    vAlpha=mix(.88,.62,nebula)*flicker*mix(1.0,orbitOpacity*orbitLight,orbiting);
    vec4 mv=modelViewMatrix*vec4(pos,1.0);
    gl_PointSize=clamp((1.7+aSeed.x*1.8+vSpark*2.7+twinkle*3.0)*uPixel*(11.2/-mv.z)*(1.0+nebula*.14)*mix(uScaleFrom,uScaleTo,p)*mix(1.0,.50,detail),.65,14.0);
    gl_Position=projectionMatrix*mv;
    vMan=style.z;
    vCenter=(gl_Position.xy/gl_Position.w*.5+.5)*uBufferSize;
    if(style.x>0.0 && uFocus.z>0.0){
     float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uBufferSize.x/uBufferSize.y,1.0));
     vAlpha*=mix(1.0,.014+.986*smoothstep(.46,1.52,d/uFocus.z),style.x);
    }
    vSigma=1.0;
    if(vMan>0.0){
     float scale=.003572*projectionMatrix[1][1]*uBufferSize.y/(-2.0*mv.z);
     vSigma=mix(clamp(scale*(.70+.60*aSeed.x),.30,.93),clamp(scale*1.20,.38,.94),detail);
     float energy=scale*scale/(6.28318*vSigma*vSigma);
     float grain=mix(.38+3.6*pow(aSeed.z,4.0),.69+.59*aSeed.z,detail);
     vec3 gold=mix(aColorFrom,aColorTo,p)*energy*grain;
     float glint=step(.972,aSeed.w)*(1.0-detail);
     gold+=glint*vec3(.92,.64,.34)*(.22+twinkle);
     vSigma+=glint*(.085+.31*twinkle);
     vColor=mix(vColor,gold,vMan);
     vAlpha=mix(vAlpha,.96,vMan);
     gl_PointSize=mix(gl_PointSize,6.0*vSigma+2.0,vMan);
    }
  }`,
 fragmentShader:`varying float vMan,vSigma;varying vec2 vCenter;varying vec3 vColor;varying float vAlpha,vSpark;
  void main(){
   float kernel=0.0;
   if(vMan>0.0){
    vec2 offset=(gl_FragCoord.xy-vCenter)/vSigma;
    kernel=exp(-.5*dot(offset,offset));
   }
   if(vMan<1.0){
    vec2 uv=gl_PointCoord-.5;
    float d2=dot(uv,uv)*4.0;
    float core=exp(-d2*12.0),halo=exp(-d2*4.5)*.30;
    float cross=(exp(-abs(uv.x)*65.0-abs(uv.y)*10.0)+exp(-abs(uv.y)*65.0-abs(uv.x)*10.0))*.22*vSpark;
    kernel=mix((1.0+core*.55)*(core+halo+cross),kernel,vMan);
   }
   gl_FragColor=vec4(vColor,vAlpha*kernel);}`
});
const particles=new T.Points(data,particleMaterial);particles.frustumCulled=false;scene.add(particles);

// Trails reuse the same particle and cubic path. No screen-space accumulation or unrelated endpoints.
const meteorCount=mobile?170:260,segments=mobile?20:28,trailGeo=new T.BufferGeometry(),trailVertices=meteorCount*segments*6;
const trailArrays={};
function allocateTrails(){
 if(trailGeo.hasAttribute('position'))return;
 for(const [key,size] of [['position',3],['aFrom',3],['aTo',3],['aC1',3],['aC2',3],['aColorFrom',3],['aColorTo',3],['aSeed',4],['aPart',1],['aLag',1],['aEdge',1]]){
  trailArrays[key]=new Float32Array(trailVertices*size);
  trailGeo.setAttribute(key,new T.BufferAttribute(trailArrays[key],size));
 }
}
const meteorIds=Array.from({length:meteorCount},(_,i)=>Math.floor((i+.5)*count/meteorCount));
const trailMaterial=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
 vertexShader:motionGLSL+`attribute float aLag,aEdge;uniform vec2 uViewport;varying vec3 vColor;varying float vAlpha,vEdge;
 void main(){
  float orbiting=uStyleTo.y*orbitMember(),t=progress(aLag*.24),p=easeFlight(t),head=progress(0.0);
  vec3 pos=path(p,uTime-aLag*.95);
  float flight=smoothstep(.02,.12,t)*(1.0-smoothstep(.93,1.0,head));
  float circling=orbiting*smoothstep(.62,1.0,head)*.46*uGalaxyReveal*uOrbitLight.y;
  vColor=mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*mix(3.1,1.4,aLag);
  vColor=mix(vColor,vec3(1.35,.92,.48)*mix(1.0,.5,aLag),orbiting*smoothstep(.6,1.0,head));
  vAlpha=pow(1.0-aLag,1.8)*max(flight*.72,circling);
  vAlpha*=mix(1.0,orbitFade(uTime,aSeed)*step(aLag*.95*.060,orbitTravel(uTime,aSeed)),orbiting*smoothstep(.62,1.0,head));vEdge=aEdge;
  vec4 clip=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
  vec4 ahead=projectionMatrix*modelViewMatrix*vec4(path(min(1.0,p+.004),uTime-aLag*.95+.012),1.0);
  vec2 direction=(ahead.xy/ahead.w-clip.xy/clip.w)*uViewport;float len=length(direction);
  vec2 normal=len>.0001?vec2(-direction.y,direction.x)/len:vec2(0.0,1.0);
  float width=(.55+pow(1.0-aLag,.8)*mix(2.1,1.45,orbiting));
  clip.xy+=normal*aEdge*width/uViewport*clip.w;gl_Position=clip;
 }`,
 fragmentShader:`varying vec3 vColor;varying float vAlpha,vEdge;void main(){float soft=exp(-vEdge*vEdge*3.8);gl_FragColor=vec4(vColor,vAlpha*soft);}`
});
const trails=new T.Mesh(trailGeo,trailMaterial);trails.frustumCulled=false;trails.visible=false;scene.add(trails);
const headGeo=new T.BufferGeometry();
for(const [key,size] of [['position',3],['aFrom',3],['aTo',3],['aC1',3],['aC2',3],['aColorFrom',3],['aColorTo',3],['aSeed',4],['aPart',1]])headGeo.setAttribute(key,new T.BufferAttribute(new Float32Array(meteorCount*size),size));
const headMaterial=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:motionGLSL+`varying vec3 vColor;varying float vAlpha;void main(){
  float t=progress(0.0),p=easeFlight(t),orbiting=uStyleTo.y*orbitMember();
  vec4 mv=modelViewMatrix*vec4(path(p,uTime),1.0);
  float settled=smoothstep(.62,1.0,t)*orbiting*uGalaxyReveal*uOrbitLight.y;
  vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*2.8,vec3(1.65,1.18,.65),settled);
  vAlpha=max(smoothstep(.02,.10,t)*(1.0-smoothstep(.90,1.0,t))*.80,settled*.48)*mix(1.0,orbitFade(uTime,aSeed),settled);
  gl_PointSize=clamp(mix(8.0+aSeed.x*5.0,5.0+aSeed.x*3.0,settled)*uPixel*(11.0/-mv.z),2.0,20.0);
  gl_Position=projectionMatrix*mv;
 }`,
 fragmentShader:`varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;float core=exp(-d*d*32.0);float halo=exp(-d*d*5.0)*.24;gl_FragColor=vec4(vColor*(1.0+core),vAlpha*(core+halo));}`
});
const heads=new T.Points(headGeo,headMaterial);heads.frustumCulled=false;heads.visible=false;scene.add(heads);
function refreshTrails(){
 allocateTrails();
 let v=0;
 const endpoints=[0,0,1,0,1,1],edges=[-1,1,-1,1,1,-1];
 const vectorNames=['aFrom','aTo','aC1','aC2','aColorFrom','aColorTo'];
 for(const id of meteorIds){
  const vectors=vectorNames.map(name=>data.attributes[name].array.subarray(id*3,id*3+3));
  const seed=seeds.subarray(id*4,id*4+4);
  for(let j=0;j<segments;j++)for(let vertex=0;vertex<6;vertex++,v++){
   for(let k=0;k<vectorNames.length;k++)trailArrays[vectorNames[k]].set(vectors[k],v*3);
   trailArrays.aPart[v]=parts[id];trailArrays.aSeed.set(seed,v*4);
   trailArrays.aLag[v]=(j+endpoints[vertex])/segments;trailArrays.aEdge[v]=edges[vertex];
  }
 }
 for(const key of Object.keys(trailArrays))trailGeo.attributes[key].needsUpdate=true;
 for(let m=0;m<meteorCount;m++){const id=meteorIds[m];for(const key of ['aFrom','aTo','aC1','aC2','aColorFrom','aColorTo'])headGeo.attributes[key].array.set(data.attributes[key].array.subarray(id*3,id*3+3),m*3);headGeo.attributes.aPart.array[m]=parts[id];headGeo.attributes.aSeed.array.set(seeds.subarray(id*4,id*4+4),m*4);}
 for(const key of Object.keys(headGeo.attributes))headGeo.attributes[key].needsUpdate=true;
}

const nebulaPositions=new Float32Array(count*3),nebulaColors=new Float32Array(count*3);
// The same projected falloff applies to both the distant dust and the flying grains.
const headFocus={value:new T.Vector3()};
uniforms.uFocus=headFocus;
const galaxyDust=createGalaxyDust(scene,renderer,headFocus);
const sceneGalaxies=[GALAXY.RIBBON,GALAXY.SPIRAL,GALAXY.RIBBON,GALAXY.SPIRAL,GALAXY.HEART];
const galaxyStyle=()=>phase===4?GALAXY.SPIRAL:sceneGalaxies[shapeIndex];
function nebulaExtent(style=galaxyStyle()){
 const frame=framingElement.getBoundingClientRect(),halfHeight=sceneFraming().distance*Math.tan(T.MathUtils.degToRad(18));
 const worldPerPixel=halfHeight/Math.max(1,frame.height);
 const phone=frame.width<=600;
 return {
  x:worldPerPixel*frame.width*1.12,
  y:worldPerPixel*(phase===4?innerHeight:frame.height)*1.08,
  mobile:phone,
  portraitX:phase===1&&(phone||style===GALAXY.HEART)?portrait.group.position.x:undefined,
 };
}
function makeNebula(){
 const style=galaxyStyle(),extent=nebulaExtent(style);
 const title=fillNebula(nebulaPositions,nebulaColors,style,extent);
 galaxyDust.refresh(style,extent);
 return title;
}

// Quiet background stars and two elliptical dust orbits around the sculpture.
const skyGeo=new T.BufferGeometry(),skyCount=1000,skyP=new Float32Array(skyCount*3),skyC=new Float32Array(skyCount*3);
for(let i=0;i<skyCount;i++){skyP.set([(Math.random()-.5)*26,(Math.random()-.5)*18,-4-Math.random()*12],i*3);const c=new T.Color(i%4===0?'#d49d8d':'#ecd6af').multiplyScalar(.2+Math.random()*.38);skyC.set([c.r,c.g,c.b],i*3);}
skyGeo.setAttribute('position',new T.BufferAttribute(skyP,3));skyGeo.setAttribute('color',new T.BufferAttribute(skyC,3));
const sky=new T.Points(skyGeo,new T.PointsMaterial({vertexColors:true,size:.017,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));scene.add(sky);
const orbitGeo=new T.BufferGeometry(),orbitP=new Float32Array(1700*3),orbitC=new Float32Array(1700*3);
for(let i=0;i<1700;i++){const a=Math.random()*Math.PI*2,r=2.8+Math.random()*.75;orbitP.set([Math.cos(a)*r,-2.7+(Math.random()-.5)*.12,Math.sin(a)*r*.65],i*3);const c=new T.Color('#dc9569').multiplyScalar(.25+Math.random()*.4);orbitC.set([c.r,c.g,c.b],i*3);}
orbitGeo.setAttribute('position',new T.BufferAttribute(orbitP,3));orbitGeo.setAttribute('color',new T.BufferAttribute(orbitC,3));
const orbit=new T.Points(orbitGeo,new T.PointsMaterial({vertexColors:true,size:.012,transparent:true,opacity:.7,blending:T.AdditiveBlending,depthWrite:false}));
const groundFrame=new T.Group();groundFrame.matrixAutoUpdate=false;groundFrame.add(orbit);scene.add(groundFrame);

let shapeIndex=initialShape,phase=0,transitionStart=-100,transitionDuration=3.0,transitioning=false,turn=0,userOrbit=false;
const titles=['The wishing tree','Your faithful starlight','Little paws & butterfly wishes','Reindeer on a midnight journey','Gifts from the heart'];
const action=document.querySelector('#action'),form=document.querySelector('#form'),number=document.querySelector('#number');
const scatterPrompt='轻触，让星光散开';
const sampledPoint=new Float32Array(3),worldPoint=new T.Vector3();
function destinationAt(index,time,out){
 const k=index*3,seed=index*4;
 if(uniforms.uFlutterTarget.value&&parts[index]){
  sampleButterflyFlight(time,to[k],to[k+1],to[k+2],sampledPoint);
  return out.fromArray(sampledPoint).applyMatrix4(uniforms.uPortraitFrame.value);
 }
 const style=uniforms.uStyleTo.value;
 if(style.y&&seeds[seed+3]<ORBIT_FRACTION){
  samplePortraitOrbit(time,seeds[seed],seeds[seed+2],seeds[seed+3],sampledPoint);
  return out.fromArray(sampledPoint).applyMatrix4(uniforms.uPortraitFrame.value);
 }
 if(style.x){
  const a=Math.sin(time*.09)*.035,c=Math.cos(a),s=Math.sin(a),seedX=seeds[seed],seedZ=seeds[seed+2];
  return out.set(c*to[k]+s*to[k+2]+Math.sin(time*.38+seedX*17)*.022,
   to[k+1]+Math.cos(time*.31+seedZ*12)*.022,-s*to[k]+c*to[k+2]+Math.sin(time*.29+seedX*11)*.022);
 }
 return out.fromArray(to,k).applyMatrix4(uniforms.uTargetFrame.value);
}
function setTargetFrame(){
 const layout=sculptureLayout();
 root.position.set(layout.x,layout.y,0);
 root.scale.set(layout.scale*(layout.width||1),layout.scale,layout.scale);
 root.rotation.set(0,0,0);
 updateTargetFrame();
}
function updateTargetFrame(){
 root.updateMatrixWorld(true);
 uniforms.uTargetFrame.value.copy(root.matrixWorld);
}
function beginTransition(destination,isScatter){
 const departureTime=uniforms.uTime.value;
 uniforms.uDepartureTime.value=departureTime;
 portrait.setGalaxyMode(isScatter&&phase!==4);
 // Snapshot the rendered world positions before moving the destination frame.
 for(let i=0;i<count;i++)destinationAt(i,departureTime,worldPoint).toArray(from,i*3);
 colorFrom.set(colorTo);
 uniforms.uStyleFrom.value.copy(uniforms.uStyleTo.value);
 uniforms.uScaleFrom.value=uniforms.uScaleTo.value;
 const keepOrbitSubtle=phase===1&&(galaxyStyle()===GALAXY.HEART||(innerWidth<=600&&galaxyStyle()===GALAXY.SPIRAL));
 uniforms.uOrbitLight.value.set(uniforms.uOrbitLight.value.y,keepOrbitSubtle?.60:1);
 uniforms.uGalaxyReveal.value=0;
 to.set(destination.positions);colorTo.set(destination.colors);
 uniforms.uStyleTo.value.set(Number(isScatter),Number(isScatter&&phase!==4),Number(phase===3));
 uniforms.uFlutterTarget.value=Number(!isScatter&&shapeIndex===2);
 uniforms.uScaleTo.value=phase===3?.78:(shapeIndex===1||shapeIndex===2)&&!isScatter?.80:1;
 turn=0;
 setTargetFrame();
 for(let i=0;i<count;i++){
  const k=i*3,ax=from[k],ay=from[k+1],az=from[k+2];
  const arrivalTime=departureTime+transitionDuration*(1+seeds[i*4+1])/1.24;
  const {x:bx,y:by,z:bz}=destinationAt(i,arrivalTime,worldPoint);
  const side=i%2?1:-1,bend=(isScatter?1.35:1.0)*(.55+seeds[i*4]*1.7),dx=bx-ax,dz=bz-az;
  const angle=seeds[i*4+2]*Math.PI*2,swirlX=Math.cos(angle)*bend,swirlZ=Math.sin(angle)*bend;
  c1[k]=ax+dx*.12+swirlX-dz*.22*side;c1[k+1]=ay+(by-ay)*.12+Math.sin(angle)*1.4;c1[k+2]=az+dz*.12+swirlZ+dx*.22*side;
  c2[k]=ax+dx*.78-swirlZ*.6;c2[k+1]=ay+(by-ay)*.83+Math.cos(angle)*.8;c2[k+2]=az+dz*.78+swirlX*.6;
 }
 for(const name of ['aFrom','aTo','aC1','aC2','aColorFrom','aColorTo'])data.attributes[name].needsUpdate=true;
 uniforms.uProgress.value=0;transitioning=true;trails.visible=true;heads.visible=true;refreshTrails();
 transitionStart=performance.now()/1000;
 document.body.dataset.transition='moving';
}
let preparing=false;
const advanceButton=document.querySelector('#interact');
function preloadUpcoming(){
 if(shapeIndex===shapes.length-1){void ensureMale().catch(()=>{});return;}
 void ensureShape(shapeIndex+1).catch(()=>{});
}
async function advance(){
 if(transitioning||preparing)return;
 const next=nextSceneState(shapeIndex,phase,shapes.length);
 if(next.kind==='next'||next.kind==='couple'||next.kind==='restart'){
  preparing=true;advanceButton.disabled=true;advanceButton.setAttribute('aria-busy','true');
  action.textContent='星光正在赶来…';
  try{if(next.kind==='couple')await ensureMale();else await ensureShape(next.shape);errorBox.hidden=true;}
  catch(error){console.warn('Scene asset request failed',error);action.textContent='加载未完成，轻触重试';return;}
  finally{preparing=false;advanceButton.disabled=false;advanceButton.removeAttribute('aria-busy');}
 }
 shapeIndex=next.shape;phase=next.phase;
 document.body.dataset.ending=phase===3?'couple':phase===4?'finale':'none';
 if(next.kind==='restart'){
  wishes.setFinale(false,0);portrait.setFinale(false);
  beginTransition(shapes[0],false);action.textContent=scatterPrompt;form.textContent=titles[0];
 }else if(next.kind==='finale'){
  makeNebula();portrait.setFinale(true,nebulaExtent());wishes.setFinale(true);
  beginTransition({positions:nebulaPositions,colors:nebulaColors},true);
  action.textContent='轻触，重回圣诞夜';form.textContent='A sky full of happiness';
 }else if(next.kind==='couple'){
  wishes.next(20);beginTransition(maleUmbrella,false);
  action.textContent='轻触，把心愿送给星空';form.textContent='The wish behind the gift';
 }else{
  wishes.next(next.kind==='next'&&shapeIndex===2?12:undefined);
  if(next.kind==='scatter'){
   form.textContent=makeNebula();
   beginTransition({positions:nebulaPositions,colors:nebulaColors},true);
   action.textContent='轻触，唤回星光';
  }else{
   beginTransition(shapes[shapeIndex],false);form.textContent=titles[shapeIndex];
   action.textContent=next.kind==='restore'?'轻触，邂逅下一幕':scatterPrompt;
  }
 }
 number.textContent=`0${shapeIndex+1} / 0${shapes.length}`;
 document.body.dataset.shape=String(shapeIndex);document.body.dataset.phase=String(phase);
 if(next.kind==='next'||next.kind==='restart'||next.kind==='scatter')preloadUpcoming();
}

advanceButton.addEventListener('click',advance);
window.addEventListener('keydown',e=>{if(e.target!==document.body)return;if(e.code==='KeyP'&&phase>=3){advance();return;}if(e.code==='KeyP'){portrait.celebrate();wishes.next();return;}if(e.code==='Space'||e.code==='Enter'){e.preventDefault();advance();}});
let down=null,moved=false;
renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];moved=false;});
renderer.domElement.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)moved=true;});
renderer.domElement.addEventListener('pointerup',e=>{if(down&&!moved){if(phase>=3){advance();}else if(portrait.hitTest(e.clientX,e.clientY,camera,renderer.domElement)){portrait.celebrate();wishes.next();}else advance();}down=null;});
renderer.domElement.addEventListener('pointercancel',()=>{down=null;});
controls.addEventListener('start',()=>userOrbit=true);controls.addEventListener('end',()=>userOrbit=false);

function sculptureLayout(){
 if(phase===3)return {x:0,y:0,scale:1};
 if(shapeIndex===1)return {x:1.60,y:-1.43,scale:.60};
 if(shapeIndex===2)return {x:1.75,y:-.98,scale:.80};
 if(shapeIndex===3)return {x:1.85,y:-.78,scale:1.55,width:.82};
 if(shapeIndex===4)return {x:1.75,y:-1.19,scale:.94};
 return {x:1.75,y:-.20,scale:.96};
}
let frameRect=framingElement.getBoundingClientRect();
function sceneFraming(){
 const {width,height}=frameRect,aspect=width/Math.max(1,height),small=innerWidth<=600,couple=phase===3;
 const deerNeedsRoom=(small||aspect<1.25)&&shapeIndex===3;
 const span=couple?4.64:deerNeedsRoom?9.4:7.9;
 return {x:couple?-.985:deerNeedsRoom?.65:0,y:couple?(small?.68:.48):0,
  distance:Math.max(small?(couple?11.24:10.0):(couple?14.2:13.4),span/(2*Math.tan(T.MathUtils.degToRad(18))*aspect))};
}

const framing=sceneFraming();
camera.position.set(framing.x,framing.y+.25,framing.distance);
controls.target.set(framing.x,framing.y,0);controls.update();
setTargetFrame();
portrait.group.position.set(-1.95,-.33,.15);portrait.group.scale.setScalar(.95);
let framingRatio=1;
function resize(){
 const viewport=sceneElement.getBoundingClientRect(),frame=framingElement.getBoundingClientRect();
 frameRect=frame;
 const w=Math.max(1,viewport.width),h=Math.max(1,viewport.height),frameHeight=Math.max(1,frame.height);
 // Extend the projection around the reserved composition into the entire canvas.
 camera.setViewOffset(w,frameHeight,0,viewport.top-frame.top,w,h);
 framingRatio=Math.min(1,frameHeight/h);
 renderer.setSize(w,h);
 const size=renderer.getDrawingBufferSize(uniforms.uBufferSize.value);
 composer.setSize(size.x/renderer.getPixelRatio(),size.y/renderer.getPixelRatio());uniforms.uPixel.value=renderer.getPixelRatio()*framingRatio;uniforms.uViewport.value.set(w,h);
 if(mobile){const bloomScale=renderer.getPixelRatio()*.68;bloom.setSize(Math.round(w*bloomScale),Math.round(h*bloomScale));}
 if((phase===1||phase===4)&&!transitioning){
  makeNebula();if(phase===4)portrait.refreshFinale(nebulaExtent());
  to.set(nebulaPositions);colorTo.set(nebulaColors);data.attributes.aTo.needsUpdate=true;data.attributes.aColorTo.needsUpdate=true;
 }
}
resize();window.addEventListener('resize',resize);
let previous=performance.now()/1000;
function sceneObstacles(){
 if(phase===4)return [];
 const rect=renderer.domElement.getBoundingClientRect(),boxes=[];
 function project(box,matrix){
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;const point=new T.Vector3();
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
   point.set(x,y,z).applyMatrix4(matrix).project(camera);const sx=rect.left+(point.x*.5+.5)*rect.width,sy=rect.top+(-point.y*.5+.5)*rect.height;
   left=Math.min(left,sx);right=Math.max(right,sx);top=Math.min(top,sy);bottom=Math.max(bottom,sy);
  }
  boxes.push({left:left-8,right:right+8,top:top-10,bottom:bottom+8});
 }
 const woman=portrait.group.children[0].geometry;if(!woman.boundingBox)woman.computeBoundingBox();project(woman.boundingBox,portrait.group.matrixWorld);
 if(phase===1)return boxes;
 const object=phase===3?maleUmbrella:shapes[shapeIndex];
 if(!object.bounds)object.bounds=new T.Box3().setFromBufferAttribute(new T.BufferAttribute(object.positions,3));
 project(object.bounds,root.matrixWorld);
 return boxes;
}
let obstacleRefresh=-100;
function animate(){
 requestAnimationFrame(animate);const now=performance.now()/1000,dt=Math.min(.05,now-previous);previous=now;uniforms.uTime.value=now;
 if(transitioning){const p=(now-transitionStart)/transitionDuration*1.24;uniforms.uProgress.value=p;if(p>=1.24){uniforms.uProgress.value=1.4;transitioning=false;trails.visible=phase===1;heads.visible=phase===1;document.body.dataset.transition='settled';}}
 if(!transitioning&&!userOrbit&&phase!==1&&phase<3){
  turn+=dt;const idle=T.MathUtils.smoothstep(turn,0,1.4);
  root.rotation.y=Math.sin(turn*(shapeIndex===0?.13:.17))*(shapeIndex===0?.22:.16)*idle;
  root.rotation.z=Math.sin(now*.18)*.008*idle;
  updateTargetFrame();
 }
 const framing=sceneFraming();
 const cameraDt=transitioning?dt*T.MathUtils.smoothstep(now-transitionStart,.30,1.15):dt;
 const distance=T.MathUtils.damp(camera.position.distanceTo(controls.target),framing.distance,2.4,cameraDt);
 const lookX=T.MathUtils.damp(controls.target.x,framing.x,2.4,cameraDt),lookY=T.MathUtils.damp(controls.target.y,framing.y,2.4,cameraDt);
 camera.position.x+=lookX-controls.target.x;camera.position.y+=lookY-controls.target.y;controls.target.set(lookX,lookY,0);
 camera.position.sub(controls.target).setLength(distance).add(controls.target);
 const showGround=phase!==1&&phase<3&&!transitioning;
 orbit.material.opacity=T.MathUtils.damp(orbit.material.opacity,showGround?.7:0,4,dt);
 orbit.visible=orbit.material.opacity>.01;
 if(showGround){groundFrame.matrix.copy(root.matrixWorld);groundFrame.matrixWorldNeedsUpdate=true;orbit.position.y=(-2.98-root.position.y)/root.scale.y+2.7;orbit.rotation.y+=dt*.035;}
 sky.rotation.z=Math.sin(now*.035)*.014;controls.update();portrait.update(now,dt,camera,framingRatio);
 uniforms.uPortraitFrame.value.copy(portrait.group.matrixWorld);
 const galaxyVisible=phase===1||phase===4;
 if(phase<3){
  headFocus.value.set(.08,1.95,.13).applyMatrix4(portrait.group.matrixWorld).project(camera);
  headFocus.value.z=.82*camera.projectionMatrix.elements[5]/distance;
 }else headFocus.value.z=0;
 const reveal=T.MathUtils.smoothstep(now-transitionStart-transitionDuration,0,.60);
 uniforms.uGalaxyReveal.value=galaxyVisible?reveal:0;
 galaxyDust.update(now,dt,uniforms.uGalaxyReveal.value);
 maleAuraOpacity=T.MathUtils.damp(maleAuraOpacity,phase===3?(innerWidth<=600?.68:.84):0,3,dt);
 maleAura.setOpacity(maleAuraOpacity);maleAuraGroup.quaternion.copy(camera.quaternion);maleAura.update(now,framingRatio);
 coupleDust.update(now,dt,phase===3&&!transitioning,framingRatio);snow.update(now);sky.visible=innerWidth>600;composer.render();
 if(now-obstacleRefresh>.5){shootingStars.setSceneExclusions(sceneObstacles());obstacleRefresh=now;}
}
form.textContent=titles[shapeIndex];number.textContent=`0${shapeIndex+1} / 0${shapes.length}`;
if(initialShape===2)wishes.next(12);
document.body.dataset.ending='none';document.body.dataset.maleParticles=String(count);
document.body.dataset.shapeCount=String(shapes.length);
document.body.dataset.shape=String(shapeIndex);document.body.dataset.phase='0';document.body.dataset.transition='settled';document.body.dataset.particles=String(count);
animate();document.querySelector('#loading').classList.add('ready');
document.body.dataset.sceneReady='true';advanceButton.disabled=false;
document.body.dataset.openingMs=String(Math.round(performance.now()));
setTimeout(preloadUpcoming,1200);
}

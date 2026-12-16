import * as T from 'three';
import { GALAXY, fillNebula } from './nebula.js';
import { createPortraitSparkles } from './portrait-sparkles.js?v=full-sky-1';
import { loadParticles, PORTRAIT } from './particle-data.js';

// A sculpture of discrete gold points. The photograph is never rendered as a texture.
export async function createPortrait(scene,renderer){
 const raw=await loadParticles(PORTRAIT),count=raw.length/8,pos=new Float32Array(count*3),col=new Float32Array(count*3),seed=new Float32Array(count*2),detail=new Float32Array(count);
 for(let i=0;i<count;i++){
  const k=i*8;
  pos.set(raw.subarray(k,k+3),i*3);col.set(raw.subarray(k+3,k+6),i*3);
  seed[i*2]=raw[k+7];seed[i*2+1]=(raw[k+7]+.519+i*.137)%1;
  detail[i]=raw[k+6];
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(pos,3));geometry.setAttribute('aColor',new T.BufferAttribute(col,3));geometry.setAttribute('aSeed',new T.BufferAttribute(seed,2));geometry.setAttribute('aDetail',new T.BufferAttribute(detail,1));
 const galaxyPos=new Float32Array(count*3),galaxyCol=new Float32Array(count*3);
 geometry.setAttribute('aGalaxy',new T.BufferAttribute(galaxyPos,3));geometry.setAttribute('aGalaxyColor',new T.BufferAttribute(galaxyCol,3));
 const uniforms={uStageLight:{value:1},uCompact:{value:0},uFinale:{value:0},uGalaxyToPortrait:{value:new T.Matrix4()},uTime:{value:0},uPixel:{value:renderer.getPixelRatio()},uEnergy:{value:0},uBufferSize:{value:new T.Vector2()}};
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 aColor,aGalaxy,aGalaxyColor;attribute vec2 aSeed;attribute float aDetail;uniform float uTime,uPixel,uEnergy,uFinale,uStageLight,uCompact;uniform mat4 uGalaxyToPortrait;uniform vec2 uBufferSize;varying vec3 vColor;varying float vAlpha,vSpark,vDetail,vHead,vDiameter;varying vec2 vPointCenter;
   void main(){
    float t=clamp((uFinale-aSeed.y*.10)/.90,0.0,1.0),blend=t*t*(3.0-2.0*t);
    vec3 destination=(uGalaxyToPortrait*vec4(aGalaxy,1.0)).xyz;
    vec3 delta=destination-position;
    vec3 swirl=vec3(sin(aSeed.y*48.0)*1.4,cos(aSeed.x*23.0)*1.2,sin(aSeed.x*31.0)*1.1);
    vec3 c1=position+delta*.24+swirl,c2=position+delta*.78-swirl*.50;
    float s=1.0-blend;vec3 p=s*s*s*position+3.0*s*s*blend*c1+3.0*s*blend*blend*c2+blend*blend*blend*destination;
    p.z+=sin(uTime*.7+aSeed.y*13.0)*.004;
    float ripple=sin(uTime*1.6-position.y*2.0),twinkle=pow(max(0.0,sin(uTime*1.4+aSeed.y*107.0)),22.0);
    vDetail=aDetail*(1.0-blend);
    vHead=smoothstep(1.37,1.70,position.y)*(1.0-blend);
    float hair=vHead*(1.0-aDetail);
    float face=vHead*aDetail;
    // Hair and shoulders share the warmer, more varied grains used on the rest of the portrait.
    float grainLight=mix(.42,1.53,pow(aSeed.x,.86));
    vec3 portraitColor=aColor*mix(vec3(1.0),vec3(1.04,.77,.56)*grainLight,hair);
    vSpark=step(.973,aSeed.y)*(1.0-.85*face);
    vColor=mix(portraitColor,aGalaxyColor*1.35,blend)*(1.30+vSpark*twinkle*2.2+uEnergy*.16);
    vAlpha=mix(.60+aSeed.y*.22,.42+aSeed.x*.14,blend)*(1.0+uEnergy*max(0.0,ripple)*.12)*mix(uStageLight,1.0,blend)*(1.0+.16*vDetail*uCompact)*mix(1.0,.71,face);
    vec4 mv=modelViewMatrix*vec4(p,1.0);
    float point=(1.15+aSeed.y*1.15+aSeed.x*.45+vSpark*twinkle*2.0)*mix(1.0,.77,vDetail);
    vDiameter=clamp(point*uPixel*(12.0/-mv.z),.65,7.5);
    gl_Position=projectionMatrix*mv;
    vPointCenter=(gl_Position.xy/gl_Position.w*.5+.5)*uBufferSize;
    gl_PointSize=mix(vDiameter,max(4.0,vDiameter+2.0),step(.001,vHead));
   }`,
  fragmentShader:`varying vec3 vColor;varying float vAlpha,vSpark,vDetail,vHead,vDiameter;varying vec2 vPointCenter;
   void main(){
    vec2 uv=gl_PointCoord-.5;
    // Evaluate head grains around their unsnapped screen position to keep contrast stable while dragging.
    float face=min(vHead,vDetail);
    float minDiameter=mix(1.54,2.0,vHead>.001?face/vHead:0.0);
    if(vHead>.001)uv=(gl_FragCoord.xy-vPointCenter)/mix(vDiameter,max(minDiameter,vDiameter),vHead);
    float d=length(uv)*2.0;if(d>1.0)discard;
    float core=exp(-d*d*mix(15.0,8.5,face));
    float halo=exp(-d*d*5.0)*mix(.20,.075,max(.7*face,vDetail));
    float cross=(exp(-abs(uv.x)*65.0)*exp(-abs(uv.y)*12.0)+exp(-abs(uv.y)*65.0)*exp(-abs(uv.x)*12.0))*.16*vSpark;
    gl_FragColor=vec4(vColor*(1.0+core*.3),vAlpha*(core+halo+cross));
   }`
 });
 const group=new T.Group(),points=new T.Points(geometry,material);points.frustumCulled=false;group.add(points);scene.add(group);
 const sparkles=createPortraitSparkles(group,renderer);

 let burstTime=-100,bursts=0,energy=0,galaxyMode=false,finaleTarget=0,finaleFrom=0,finaleStart=-100;
 const corner=new T.Vector3();
 return {group,count,
  setFinale(active,extent){
   finaleFrom=uniforms.uFinale.value;finaleTarget=active?1:0;finaleStart=performance.now()/1000;
   if(active){fillNebula(galaxyPos,galaxyCol,GALAXY.SPIRAL,extent);geometry.attributes.aGalaxy.needsUpdate=true;geometry.attributes.aGalaxyColor.needsUpdate=true;}
   document.body.dataset.portraitFinale=String(active);
  },
  refreshFinale(extent){if(finaleTarget){fillNebula(galaxyPos,galaxyCol,GALAXY.SPIRAL,extent);geometry.attributes.aGalaxy.needsUpdate=true;geometry.attributes.aGalaxyColor.needsUpdate=true;}},
  setGalaxyMode(value){galaxyMode=value;document.body.dataset.portraitGalaxy=String(value);},
  celebrate(){burstTime=performance.now()/1000;bursts++;document.body.dataset.portraitBurst=String(bursts);document.body.dataset.portraitAura='active';},
  hitTest(clientX,clientY,camera,canvas){
   if(finaleTarget)return false;group.updateMatrixWorld(true);const rect=canvas.getBoundingClientRect();let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
   for(const x of [-1.07,1.07])for(const y of [-2.85,3.20]){corner.set(x,y,0).applyMatrix4(group.matrixWorld).project(camera);const sx=(corner.x*.5+.5)*rect.width+rect.left,sy=(-corner.y*.5+.5)*rect.height+rect.top;minX=Math.min(minX,sx);maxX=Math.max(maxX,sx);minY=Math.min(minY,sy);maxY=Math.max(maxY,sy);}
   return clientX>=minX-12&&clientX<=maxX+12&&clientY>=minY&&clientY<=maxY;
  },
  update(time,dt,camera,framingRatio){const age=time-burstTime,target=age<7.8?Math.sin(Math.min(1,age/.45)*Math.PI/2)*Math.min(1,(7.8-age)/2):0;energy=T.MathUtils.damp(energy,target*.35,4,dt);uniforms.uEnergy.value=energy;uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*framingRatio;const progress=T.MathUtils.clamp((time-finaleStart)/3.0,0,1);
   uniforms.uFinale.value=finaleFrom+(finaleTarget-finaleFrom)*progress;
   uniforms.uCompact.value=Number(framingRatio<1);
   uniforms.uStageLight.value=T.MathUtils.clamp(framingRatio*1.4,.58,1);
   uniforms.uBufferSize.value.set(renderer.domElement.width,renderer.domElement.height);
   sparkles.setOpacity(1-uniforms.uFinale.value);sparkles.update(time,framingRatio);group.quaternion.copy(camera.quaternion);
   group.updateMatrixWorld(true);uniforms.uGalaxyToPortrait.value.copy(group.matrixWorld).invert();if(age>=7.8)document.body.dataset.portraitAura=galaxyMode?'galaxy':'idle';},
  dispose(){sparkles.dispose();geometry.dispose();material.dispose();scene.remove(group);}
 };
}

export function createSnow(scene,renderer){
 const count=innerWidth<600?900:1700,pos=new Float32Array(count*3),seeds=new Float32Array(count*4);
 for(let i=0;i<count;i++){pos.set([(Math.random()-.5)*24,(Math.random()-.5)*18,-6+Math.random()*14],i*3);seeds.set([Math.random(),Math.random(),Math.random(),Math.random()],i*4);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('aSeed',new T.BufferAttribute(seeds,4));
 const uniforms={uTime:{value:0},uPixel:{value:renderer.getPixelRatio()}};
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.NormalBlending,
 vertexShader:`attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha,vCrystal,vRotation;void main(){vec3 p=position;p.y=9.0-mod(9.0-position.y+uTime*(.22+aSeed.x*.40),18.0);p.x+=sin(uTime*.25+aSeed.y*6.283)*(.16+aSeed.z*.4);p.z+=sin(uTime*.15+aSeed.w*6.283)*.18;vec4 mv=modelViewMatrix*vec4(p,1.0);float nearFlake=step(.89,aSeed.z);gl_PointSize=clamp((2.0+aSeed.z*4.5+nearFlake*7.0)*uPixel*(14.0/-mv.z),1.4,23.0);vCrystal=nearFlake;vRotation=uTime*(.12+aSeed.x*.13)+aSeed.y*6.28;vAlpha=(.24+aSeed.w*.43)*smoothstep(0.0,2.5,9.0-abs(p.y));gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`varying float vAlpha,vCrystal,vRotation;void main(){vec2 p=(gl_PointCoord-.5)*2.0;float r=length(p);if(r>1.0)discard;float a=atan(p.y,p.x)+vRotation;float arms=pow(abs(cos(a*3.0)),28.0);float branch=pow(abs(cos(a*3.0+sin(r*16.0)*.32)),20.0)*smoothstep(.22,.36,r)*(1.0-smoothstep(.65,.9,r));float crystal=(arms*.80+branch*.45)*(1.0-smoothstep(.73,1.0,r))+exp(-r*r*18.0)*.4;float round=exp(-r*r*5.2);float alpha=mix(round,crystal,vCrystal)*vAlpha;gl_FragColor=vec4(.91,.93,1.0,alpha);}`
 });const snow=new T.Points(geo,mat);snow.frustumCulled=false;scene.add(snow);
 return {update(time){snow.visible=innerWidth>600;uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*Math.min(1,renderer.domElement.clientHeight/innerHeight);}};
}

import * as T from 'three';
import { GALAXY, fillNebula } from './nebula.js';
import { createPortraitSparkles } from './portrait-sparkles.js?v=full-sky-1';

// A living 3D sculpture of crystalline champagne-gold stardust grains.
// Seamlessly morphs between standing Qiu, the left half of the tight embrace,
// and the infinite spiral galaxy finale.
export function createPortrait(scene,renderer,raw,embraceRaw){
 const count=raw.length/8,pos=new Float32Array(count*3),col=new Float32Array(count*3),seed=new Float32Array(count*2),detail=new Float32Array(count);
 const embPos=new Float32Array(count*3),embCol=new Float32Array(count*3),embDetail=new Float32Array(count);
 const embTotal=embraceRaw?embraceRaw.length/8:0;
 for(let i=0;i<count;i++){
  const k=i*8;
  pos.set(raw.subarray(k,k+3),i*3);col.set(raw.subarray(k+3,k+6),i*3);
  seed[i*2]=raw[k+7];seed[i*2+1]=(raw[k+7]+.519+i*.137)%1;
  detail[i]=raw[k+6];
  if(embTotal){
   const ek=Math.min(embTotal-1,Math.floor((i+.5)*embTotal/count))*8;
   embPos.set(embraceRaw.subarray(ek,ek+3),i*3);embCol.set(embraceRaw.subarray(ek+3,ek+6),i*3);
   embDetail[i]=embraceRaw[ek+6];
  }else{
   embPos.set(raw.subarray(k,k+3),i*3);embCol.set(raw.subarray(k+3,k+6),i*3);embDetail[i]=raw[k+6];
  }
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.BufferAttribute(pos,3));
 geometry.setAttribute('aColor',new T.BufferAttribute(col,3));
 geometry.setAttribute('aSeed',new T.BufferAttribute(seed,2));
 geometry.setAttribute('aDetail',new T.BufferAttribute(detail,1));
 geometry.setAttribute('aEmbrace',new T.BufferAttribute(embPos,3));
 geometry.setAttribute('aEmbraceColor',new T.BufferAttribute(embCol,3));
 geometry.setAttribute('aEmbraceDetail',new T.BufferAttribute(embDetail,1));
 const galaxyPos=new Float32Array(count*3),galaxyCol=new Float32Array(count*3);
 geometry.setAttribute('aGalaxy',new T.BufferAttribute(galaxyPos,3));
 geometry.setAttribute('aGalaxyColor',new T.BufferAttribute(galaxyCol,3));

 const uniforms={
  uFinale:{value:0},uEmbrace:{value:0},uGalaxyToPortrait:{value:new T.Matrix4()},
  uTime:{value:0},uPixel:{value:renderer.getPixelRatio()},uEnergy:{value:0},
  uBufferSize:{value:new T.Vector2()}
 };
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 aColor,aEmbrace,aEmbraceColor,aGalaxy,aGalaxyColor;attribute vec2 aSeed;attribute float aDetail,aEmbraceDetail;
   uniform float uTime,uPixel,uEnergy,uFinale,uEmbrace;uniform mat4 uGalaxyToPortrait;uniform vec2 uBufferSize;
   varying vec3 vColor;varying float vAlpha,vSpark,vDetail,vDiameter;varying vec2 vPointCenter;
   void main(){
    // Stage 1: cubic-bezier stardust glide between standing Qiu and the tight embrace
    float et=clamp((uEmbrace-aSeed.y*.14)/.86,0.0,1.0);
    float eb=et*et*et*(10.0+et*(-15.0+6.0*et));
    vec3 embraceLocal=(uGalaxyToPortrait*vec4(aEmbrace,1.0)).xyz;
    vec3 ed=embraceLocal-position;
    vec3 eswirl=vec3(sin(aSeed.y*39.0)*.75,cos(aSeed.x*27.0)*.65,sin(aSeed.x*33.0)*.75);
    vec3 ec1=position+ed*.25+eswirl,ec2=position+ed*.76-eswirl*.45;
    float es=1.0-eb;
    vec3 figPos=es*es*es*position+3.0*es*es*eb*ec1+3.0*es*eb*eb*ec2+eb*eb*eb*embraceLocal;
    vec3 figCol=mix(aColor,aEmbraceColor,eb);
    float figDet=mix(aDetail,aEmbraceDetail,eb);

    // Stage 2: cubic-bezier spiral galaxy explosion for the finale (from whichever pose is active)
    float t=clamp((uFinale-aSeed.y*.10)/.90,0.0,1.0),blend=t*t*(3.0-2.0*t);
    vec3 destination=(uGalaxyToPortrait*vec4(aGalaxy,1.0)).xyz;
    vec3 delta=destination-figPos;
    vec3 swirl=vec3(sin(aSeed.y*48.0)*1.5,cos(aSeed.x*23.0)*1.3,sin(aSeed.x*31.0)*1.2);
    vec3 c1=figPos+delta*.24+swirl,c2=figPos+delta*.78-swirl*.50;
    float s=1.0-blend;
    vec3 p=s*s*s*figPos+3.0*s*s*blend*c1+3.0*s*blend*blend*c2+blend*blend*blend*destination;

    // Ethereal living stardust wisps on ~5% of non-face outer grains
    float isWisp=step(.95,aSeed.x)*(1.0-smoothstep(.25,.75,figDet))*(1.0-blend);
    float wispPhase=fract(uTime*(.16+aSeed.y*.12)+aSeed.x*7.13);
    float wispFade=sin(wispPhase*3.14159);
    if(isWisp>.5){
     float ang=aSeed.y*6.28318+uTime*.35;
     p+=vec3(cos(ang)*.13*wispPhase-.04*wispPhase, .22*wispPhase, sin(ang)*.13*wispPhase);
    }
    p.z+=sin(uTime*.85+aSeed.y*13.0+figPos.y*1.4)*.007*(1.0-figDet*.65);
    float ripple=sin(uTime*2.1-figPos.y*2.4);
    float twinkle=pow(max(0.0,sin(uTime*(1.6+aSeed.x*.9)+aSeed.y*107.0)),16.0);
    vDetail=figDet*(1.0-blend);
    vec4 mv=modelViewMatrix*vec4(p,1.0);

    // Match exact shared reference scale (0.00315) during embrace so both halves are 100% seamless!
    float unitScale=mix(.00278,.00315,eb);
    float scale=unitScale*projectionMatrix[1][1]*uBufferSize.y/(-2.0*mv.z);
    float sigma=clamp(scale*(.56+.66*pow(aSeed.y,1.15)),.27,.80);
    sigma=mix(sigma,clamp(scale*.98,.35,.74),vDetail);
    float energy=scale*scale/(6.28318*sigma*sigma);
    float legacySize=clamp((1.20+aSeed.y*1.25+aSeed.x*.55)*uPixel*(12.0/-mv.z),1.55,8.2);

    float grain=mix(.29+3.35*pow(aSeed.x,3.5),.45+1.38*pow(aSeed.x,1.95),vDetail);
    vec3 portraitColor=figCol*energy*grain;
    portraitColor=mix(portraitColor,portraitColor*vec3(1.06,.94,1.04),step(.72,aSeed.y)*(1.0-vDetail)*.45);
    vSpark=step(.976,aSeed.y)*(1.0-.88*vDetail);
    portraitColor+=vec3(1.0,.82,.56)*vSpark*(.20+.58*twinkle);
    portraitColor+=vec3(1.0,.85,.60)*isWisp*wispFade*.40;

    vColor=mix(portraitColor,aGalaxyColor*1.85,blend)*(1.0+vSpark*twinkle*2.4+uEnergy*(.22+max(0.0,ripple)*.28));
    vAlpha=mix(.93,.46+aSeed.x*.16,blend)*mix(1.0,wispFade*.72,isWisp)*(1.0+uEnergy*max(0.0,ripple)*.16);
    vDiameter=mix(sigma*9.2,legacySize,blend)+vSpark*(.85+twinkle*2.8)+isWisp*1.1;
    gl_Position=projectionMatrix*mv;
    vPointCenter=(gl_Position.xy/gl_Position.w*.5+.5)*uBufferSize;
    gl_PointSize=vDiameter+2.2;
   }`,
  fragmentShader:`varying vec3 vColor;varying float vAlpha,vSpark,vDetail,vDiameter;varying vec2 vPointCenter;
   void main(){
    vec2 uv=(gl_FragCoord.xy-vPointCenter)/vDiameter;
    float d=length(uv)*2.0;if(d>1.0)discard;
    float core=exp(-d*d*13.5);
    float halo=exp(-d*d*4.6)*mix(.11,.038,vDetail);
    float cross=(exp(-abs(uv.x)*58.0)*exp(-abs(uv.y)*10.5)+exp(-abs(uv.y)*58.0)*exp(-abs(uv.x)*10.5))*.24*vSpark;
    gl_FragColor=vec4(vColor*(1.0+core*.42),vAlpha*(core+halo+cross));
   }`
 });
 const group=new T.Group(),points=new T.Points(geometry,material);points.frustumCulled=false;group.add(points);scene.add(group);
 const sparkles=createPortraitSparkles(group,renderer);

 let burstTime=-100,bursts=0,energy=0,galaxyMode=false;
 let finaleTarget=0,finaleFrom=0,finaleStart=-100;
 let embraceTarget=0,embraceFrom=0,embraceStart=-100;
 const corner=new T.Vector3();
 return {group,count,
  setEmbraceData(nextRaw){
   if(!nextRaw)return;
   const total=nextRaw.length/8;
   for(let i=0;i<count;i++){
    const ek=Math.min(total-1,Math.floor((i+.5)*total/count))*8;
    embPos.set(nextRaw.subarray(ek,ek+3),i*3);embCol.set(nextRaw.subarray(ek+3,ek+6),i*3);
    embDetail[i]=nextRaw[ek+6];
   }
   geometry.attributes.aEmbrace.needsUpdate=true;
   geometry.attributes.aEmbraceColor.needsUpdate=true;
   geometry.attributes.aEmbraceDetail.needsUpdate=true;
  },
  setEmbrace(active,immediate=false){
   const next=active?1:0;
   if(immediate){embraceFrom=next;embraceTarget=next;embraceStart=-100;uniforms.uEmbrace.value=next;}
   else if(next!==embraceTarget){embraceFrom=uniforms.uEmbrace.value;embraceTarget=next;embraceStart=performance.now()/1000;}
   document.body.dataset.portraitEmbrace=String(active);
  },
  setFinale(active,extent){
   finaleFrom=uniforms.uFinale.value;finaleTarget=active?1:0;finaleStart=performance.now()/1000;
   if(active){fillNebula(galaxyPos,galaxyCol,GALAXY.SPIRAL,extent);geometry.attributes.aGalaxy.needsUpdate=true;geometry.attributes.aGalaxyColor.needsUpdate=true;}
   document.body.dataset.portraitFinale=String(active);
  },
  refreshFinale(extent){if(finaleTarget){fillNebula(galaxyPos,galaxyCol,GALAXY.SPIRAL,extent);geometry.attributes.aGalaxy.needsUpdate=true;geometry.attributes.aGalaxyColor.needsUpdate=true;}},
  setGalaxyMode(value){galaxyMode=value;document.body.dataset.portraitGalaxy=String(value);},
  celebrate(){burstTime=performance.now()/1000;bursts++;document.body.dataset.portraitBurst=String(bursts);document.body.dataset.portraitAura='active';},
  hitTest(clientX,clientY,camera,canvas){
   if(finaleTarget||embraceTarget)return false;
   group.updateMatrixWorld(true);const rect=canvas.getBoundingClientRect();let minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;
   for(const x of [-1.07,1.07])for(const y of [-2.85,3.20]){corner.set(x,y,0).applyMatrix4(group.matrixWorld).project(camera);const sx=(corner.x*.5+.5)*rect.width+rect.left,sy=(-corner.y*.5+.5)*rect.height+rect.top;minX=Math.min(minX,sx);maxX=Math.max(maxX,sx);minY=Math.min(minY,sy);maxY=Math.max(maxY,sy);}
   return clientX>=minX-12&&clientX<=maxX+12&&clientY>=minY&&clientY<=maxY;
  },
  update(time,dt,camera,framingRatio){
   const age=time-burstTime,target=age<7.8?Math.sin(Math.min(1,age/.45)*Math.PI/2)*Math.min(1,(7.8-age)/2):0;
   energy=T.MathUtils.damp(energy,target*.45,4,dt);
   uniforms.uEnergy.value=energy;uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*framingRatio;
   const fProg=T.MathUtils.clamp((time-finaleStart)/3.0,0,1);
   uniforms.uFinale.value=finaleFrom+(finaleTarget-finaleFrom)*fProg;
   const eProg=T.MathUtils.clamp((time-embraceStart)/2.75,0,1);
   uniforms.uEmbrace.value=embraceFrom+(embraceTarget-embraceFrom)*eProg;
   uniforms.uBufferSize.value.set(renderer.domElement.width,renderer.domElement.height);
   sparkles.setOpacity(Math.max(0,1-Math.max(uniforms.uFinale.value,uniforms.uEmbrace.value)));
   sparkles.update(time,framingRatio);
   // Partial 3D camera yaw follow (~36%) when standing; settle cleanly when embracing in world space
   const camYaw=Math.atan2(camera.position.x-group.position.x,Math.max(.5,camera.position.z-group.position.z));
   group.rotation.set(0,camYaw*.36*(1-uniforms.uEmbrace.value),0);
   group.updateMatrixWorld(true);
   uniforms.uGalaxyToPortrait.value.copy(group.matrixWorld).invert();
   if(age>=7.8)document.body.dataset.portraitAura=galaxyMode?'galaxy':'idle';
  },
  dispose(){sparkles.dispose();geometry.dispose();material.dispose();scene.remove(group);}
 };
}

export function createSnow(scene,renderer){
 const count=innerWidth<600?950:1900,pos=new Float32Array(count*3),seeds=new Float32Array(count*4);
 for(let i=0;i<count;i++){pos.set([(Math.random()-.5)*26,(Math.random()-.5)*19,-7+Math.random()*15],i*3);seeds.set([Math.random(),Math.random(),Math.random(),Math.random()],i*4);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('aSeed',new T.BufferAttribute(seeds,4));
 const uniforms={uTime:{value:0},uPixel:{value:renderer.getPixelRatio()}};
 const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.NormalBlending,
 vertexShader:`attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha,vCrystal,vRotation;void main(){vec3 p=position;p.y=9.5-mod(9.5-position.y+uTime*(.24+aSeed.x*.42),19.0);p.x+=sin(uTime*.26+aSeed.y*6.283)*(.18+aSeed.z*.45);p.z+=sin(uTime*.16+aSeed.w*6.283)*.22;vec4 mv=modelViewMatrix*vec4(p,1.0);float nearFlake=step(.88,aSeed.z);gl_PointSize=clamp((2.0+aSeed.z*4.8+nearFlake*7.2)*uPixel*(14.0/-mv.z),1.4,24.0);vCrystal=nearFlake;vRotation=uTime*(.12+aSeed.x*.13)+aSeed.y*6.28;vAlpha=(.26+aSeed.w*.44)*smoothstep(0.0,2.5,9.5-abs(p.y));gl_Position=projectionMatrix*mv;}`,
 fragmentShader:`varying float vAlpha,vCrystal,vRotation;void main(){vec2 p=(gl_PointCoord-.5)*2.0;float r=length(p);if(r>1.0)discard;float a=atan(p.y,p.x)+vRotation;float arms=pow(abs(cos(a*3.0)),28.0);float branch=pow(abs(cos(a*3.0+sin(r*16.0)*.32)),20.0)*smoothstep(.22,.36,r)*(1.0-smoothstep(.65,.9,r));float crystal=(arms*.80+branch*.45)*(1.0-smoothstep(.73,1.0,r))+exp(-r*r*18.0)*.4;float round=exp(-r*r*5.2);float alpha=mix(round,crystal,vCrystal)*vAlpha;gl_FragColor=vec4(.93,.95,1.0,alpha);}`
 });const snow=new T.Points(geo,mat);snow.frustumCulled=false;scene.add(snow);
 return {update(time){snow.visible=innerWidth>600;uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*Math.min(1,renderer.domElement.clientHeight/innerHeight);}};
}

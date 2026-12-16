import * as T from 'three';
function normal(){return Math.sqrt(-2*Math.log(Math.max(.00001,Math.random())))*Math.cos(Math.random()*Math.PI*2);}
const ember=new T.Color('#bd785b'),rose=new T.Color('#e9b2a7'),gold=new T.Color('#efd29b'),ivory=new T.Color('#fff0d4');
export const GALAXY={RIBBON:'ribbon',SPIRAL:'spiral',HEART:'heart'};
const titles={
 [GALAXY.RIBBON]:'A Milky Way of wishes',
 [GALAXY.SPIRAL]:'An endless sea of starlight',
 [GALAXY.HEART]:'A heart made of stars',
};

function fillHeart(positions,colors,extent){
 const count=positions.length/3;
 const radius=Math.min(extent.x*(extent.mobile?.51:.54),extent.y*(extent.mobile?.97:.71));
 const centerX=extent.x*(extent.mobile?.28:.32);
 const tilt=-.12,cosTilt=Math.cos(tilt),sinTilt=Math.sin(tilt);
 const color=new T.Color();
 for(let i=0;i<count;i++){
  const share=i/count;
  const angle=Math.random()*Math.PI*2;
  const sinAngle=Math.sin(angle),cosAngle=Math.cos(angle);
  const outlineX=sinAngle**3;
  const outlineY=(13*cosAngle-5*Math.cos(2*angle)-2*Math.cos(3*angle)-Math.cos(4*angle)+2.5)/16;
  const front=share<.43,interior=share>=.78;
  const width=front?.052:interior?.11:.135;
  // A bright near strand, a broader far strand and wisps that curl toward the center.
  const band=interior?.30+Math.random()*.55:front?1:.88;
  const x=outlineX*band+normal()*width;
  const y=outlineY*band*.92+normal()*width;
  const zWave=.30*Math.sin(angle+.45)+.15*Math.cos(2*angle);
  let z=(zWave+(front?.12:-.38)+normal()*(front?.105:.24))*radius;
  let worldX=centerX+radius*(x*cosTilt-y*sinTilt+.18*zWave);
  let worldY=radius*(x*sinTilt+y*cosTilt+.06)-.14;
  let strength=(front?.64:interior?.21:.40)+Math.random()*(front?.48:.34);
  if(share>=.94){
   // Faint points extend the star field beyond the heart to both sides of the view.
   worldX=(Math.random()*2-1)*extent.x*1.16;
   worldY=(Math.random()*2-1)*extent.y*1.24;
   z=-radius*(.6+Math.random()*.55);
   strength*=.50;
  }
  const distanceFromPortrait=extent.portraitX===undefined?Infinity:Math.hypot((worldX-extent.portraitX)/1.12,(worldY+.22)/3.1);
  const portraitClearance=T.MathUtils.smoothstep(distanceFromPortrait,.38,1.40);
  positions.set([worldX,worldY,z-(1-portraitClearance)*radius*.34],i*3);
  color.copy(ember).lerp(rose,front?.29:.62).lerp(gold,front?.72:.35);
  if(i%37===0)color.lerp(ivory,.82);
  color.multiplyScalar(strength*T.MathUtils.lerp(.12,1,portraitClearance));
  colors.set([color.r,color.g,color.b],i*3);
 }
}

export function fillNebula(positions,colors,style,extent={x:8,y:5}){
 if(style===GALAXY.HEART){
  fillHeart(positions,colors,extent);
  return titles[style];
 }
 const count=positions.length/3;
 const portraitX=style===GALAXY.SPIRAL?extent.portraitX:undefined;
 for(let i=0;i<count;i++){
  const slot=i/count;let x,y,z,intensity;
  if(slot<.10){
   // A soft, offset stellar nursery, spread widely enough to avoid a white point nucleus.
   x=.20+normal()*.12;y=.12+normal()*.09;z=-.8+normal()*.60;intensity=.55+Math.random()*.40;
  }else if(slot<.86){
   if(style===GALAXY.RIBBON){
    // Thick Milky Way ribbon sweeps from below her left shoulder to the opposite sky.
    const rightCloud=Math.random()<.32;
    const t=rightCloud?.12+Math.pow(Math.random(),.85)*1.02:Math.random()*2.5-1.25,spine=!rightCloud&&Math.random()<.58;
    const right=T.MathUtils.smoothstep(t,0,.90);
    const spread=spine?.026+right*.025:.10+right*.17;
    // One filled cloud, with all its layers sharing a center; no detached returning branch.
    const center=.31*t+.19*Math.sin(t*2.6)-right*.10;
    x=t+normal()*.035;y=center+normal()*spread;
    z=-.7+Math.sin(t*3.2)*.9+normal()*.48;
   }else{
    // Open spiral cloud: three wide, overlapping arms with feathered edges.
    const r=.09+Math.pow(Math.random(),.72)*1.16,a=(i%3)*Math.PI*2/3+Math.log(1+r*4)*2.5;
    const feather=Math.random()<.72?.026+r*.032:.065+r*.065,w=normal()*feather;
    x=.10+Math.cos(a)*r-Math.sin(a)*w;y=Math.sin(a)*r*.68+Math.cos(a)*w*.68+normal()*.045;
    z=-.7+Math.sin(a)*r*.65+normal()*.38;
   }
   const glow=Math.exp(-((x-.24)**2+(y-.09)**2)*1.3);
   intensity=.44+glow*.36+Math.random()*.37;
  }else if(slot<.96){
   // Wide halo fills the frame with star islands while keeping the central composition legible.
   const rightCloud=i%2===0;
   x=rightCloud?.61+normal()*.27:normal()*.72;y=rightCloud?-.08+normal()*.32:normal()*.53;z=-1.8+normal()*.8;intensity=.12+Math.random()*.18;
  }else{
   x=(Math.random()-.5)*2.6;y=(Math.random()-.5)*2.2;z=-2.8+Math.random()*3.4;intensity=.30+Math.random()*.30;
  }
  if(portraitX!==undefined){
   if(slot<.86){
    // Offset the bright core and tilt the arms without narrowing their span.
    x+=slot<.10?.18:.16+y*.15;
    y=y*1.22+.12*x+.06;
    const behindPortrait=1-T.MathUtils.smoothstep(x,-.65,.18);
    z-=.45+behindPortrait*1.25;
   }
   // Feather the spiral beside the silhouette and leave a few dim stars in that space.
   const horizontal=(x*extent.x-portraitX)/1.28;
   const vertical=(y*extent.y+.20)/3.15;
   intensity*=T.MathUtils.lerp(.07,1,T.MathUtils.smoothstep(Math.hypot(horizontal,vertical),.45,1.35));
  }
  x=T.MathUtils.clamp(x,-1.45,1.45);y=T.MathUtils.clamp(y,-1.28,1.28);
  positions.set([x*extent.x,y*extent.y,z],i*3);
  const c=ember.clone().lerp(rose,.22+Math.random()*.30).lerp(gold,.32+Math.random()*.30);
  if(i%43===0)c.lerp(ivory,.88);else if(slot<.86)c.lerp(ivory,.25);
  c.multiplyScalar(intensity);colors.set([c.r,c.g,c.b],i*3);
 }
 return titles[style];
}

export function createGalaxyDust(root,renderer,focus={value:new T.Vector3()}){
 const count=innerWidth<600?15000:28000,positions=new Float32Array(count*3),colors=new Float32Array(count*3),haze=new Float32Array(count),geometry=new T.BufferGeometry();
 for(let i=0;i<count;i++)haze[i]=i%17===0?1:0;
 geometry.setAttribute('position',new T.BufferAttribute(positions,3));geometry.setAttribute('color',new T.BufferAttribute(colors,3));
 geometry.setAttribute('aHaze',new T.BufferAttribute(haze,1));
 const uniforms={uFocus:focus,uAspect:{value:1},uTime:{value:0},uOpacity:{value:0},uPixel:{value:renderer.getPixelRatio()}};
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,
  vertexShader:`attribute float aHaze;uniform vec3 uFocus;uniform float uAspect;uniform float uTime,uOpacity,uPixel;varying vec3 vColor;varying float vAlpha;void main(){vec3 p=position;p+=vec3(sin(uTime*.12+p.y),cos(uTime*.09+p.x),0.0)*.035;vec4 mv=modelViewMatrix*vec4(p,1.0);vColor=color*1.8;vAlpha=uOpacity*mix(.20+.08*sin(uTime*.7+p.x*3.0),.043,aHaze);gl_PointSize=clamp(mix(1.65,24.0,aHaze)*uPixel*(14.0/-mv.z),.75,mix(3.5,42.0,aHaze));gl_Position=projectionMatrix*mv;
   if(uFocus.z>0.0){
    float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uAspect,1.0));
    vAlpha*=smoothstep(.62,1.74,d/uFocus.z);
   }
  }`,
  fragmentShader:`varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*6.0));}`
 });const points=new T.Points(geometry,material);points.frustumCulled=false;root.add(points);let opacity=0;
 return {
  refresh(style,extent){
   fillNebula(positions,colors,style,extent);
   for(let i=2;i<positions.length;i+=3)positions[i]-=1.5;
   geometry.attributes.position.needsUpdate=true;geometry.attributes.color.needsUpdate=true;
   opacity=0;uniforms.uOpacity.value=0;points.visible=false;
  },
  update(time,dt,visibility){
   opacity=T.MathUtils.damp(opacity,.92*visibility,visibility>0?3.4:5,dt);
   points.visible=opacity>.002;
   uniforms.uOpacity.value=opacity;uniforms.uTime.value=time;
   uniforms.uPixel.value=renderer.getPixelRatio();uniforms.uAspect.value=renderer.domElement.width/renderer.domElement.height;
  }
 };
}

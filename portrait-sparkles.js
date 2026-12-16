import * as T from 'three';

// Comets rise from her feet in three helical lanes, then fade above her head.
// There is no fixed ring and no path crawling over the photographed surface.
export function createPortraitSparkles(group,renderer,report=true){
 const count=innerWidth<600?6:8,segments=52;
 const uniforms={uTime:{value:0},uOpacity:{value:1},uPixel:{value:renderer.getPixelRatio()},uViewport:{value:new T.Vector2(innerWidth,innerHeight)}};
 const motion=`
  float cometTravel(float time,vec4 seed){return fract(time*(.105+seed.w*.012)+seed.x);}
  float clearance(vec3 p){
   vec2 d=(p.xy-vec2(.08,2.04))/vec2(.68,.87);
   return mix(.06,1.0,smoothstep(.68,1.35,length(d)));
  }
  float cometFade(float time,vec4 seed){float s=cometTravel(time,seed);return smoothstep(0.0,.12,s)*(1.0-smoothstep(.87,1.0,s));}
  vec3 comet(float time,vec4 seed,float lag){
   float s=cometTravel(time-lag*1.10,seed);
   float a=s*12.566370614+seed.z+time*.24;
   float radius=seed.y*(.90+.10*sin(s*3.141592654));
   return vec3(cos(a)*radius,-2.94+s*6.45,sin(a)*radius*.62);
  }
 `;
 const seeds=Array.from({length:count},(_,i)=>[i*2.399963,1.22+(i%4)*.16,(i%3)*2.0943951,i/count]);
 const corners=[0,0,1,0,1,1],edges=[-1,1,-1,1,1,-1];
 const vertices=count*segments*6,seed=new Float32Array(vertices*4),lag=new Float32Array(vertices),edge=new Float32Array(vertices);
 let vertex=0;
 for(let i=0;i<count;i++)for(let j=0;j<segments;j++)for(let c=0;c<6;c++,vertex++){
  seed.set(seeds[i],vertex*4);lag[vertex]=(j+corners[c])/segments;edge[vertex]=edges[c];
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(vertices*3),3));
 geometry.setAttribute('aSeed',new T.BufferAttribute(seed,4));geometry.setAttribute('aLag',new T.BufferAttribute(lag,1));geometry.setAttribute('aEdge',new T.BufferAttribute(edge,1));
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  vertexShader:`attribute vec4 aSeed;attribute float aLag,aEdge;uniform float uTime;uniform vec2 uViewport;varying float vAlpha,vEdge;varying vec3 vColor;${motion}
   void main(){
    vec3 p=comet(uTime,aSeed,aLag),next=comet(uTime+.012,aSeed,aLag);
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.0),ahead=projectionMatrix*modelViewMatrix*vec4(next,1.0);
    vec2 delta=(ahead.xy/ahead.w-clip.xy/clip.w)*uViewport;
    vec2 normal=length(delta)>.00001?normalize(vec2(-delta.y,delta.x)):vec2(0.0,1.0);
    float taper=pow(1.0-aLag,1.7),width=.18+1.55*taper;
    clip.xy+=normal*aEdge*width/uViewport*clip.w;
    float shimmer=.74+.26*sin(uTime*.75+aSeed.x);
    vAlpha=clearance(p)*taper*.47*shimmer*cometFade(uTime,aSeed)*step(aLag*1.10*(.105+aSeed.w*.012),cometTravel(uTime,aSeed));vEdge=aEdge;
    vColor=mix(vec3(1.90,1.48,.85),vec3(.65,.29,.10),aLag);
    gl_Position=clip;
   }`,
  fragmentShader:`uniform float uOpacity;varying float vAlpha,vEdge;varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,uOpacity*vAlpha*exp(-vEdge*vEdge*4.2));}`
 });
 const ribbons=new T.Mesh(geometry,material);ribbons.frustumCulled=false;group.add(ribbons);
 const headGeometry=new T.BufferGeometry();headGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(count*3),3));headGeometry.setAttribute('aSeed',new T.BufferAttribute(new Float32Array(seeds.flat()),4));
 const headMaterial=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha;${motion}
   void main(){vec3 p=comet(uTime,aSeed,0.0);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp((6.8+aSeed.w*2.0)*uPixel*(12.0/-mv.z),2.0,15.0);vAlpha=clearance(p)*.52*(.74+.26*sin(uTime*.75+aSeed.x))*cometFade(uTime,aSeed);gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(2.1,1.65,.98,uOpacity*vAlpha*(exp(-d*d*25.0)+exp(-d*d*4.0)*.15));}`
 });
 const heads=new T.Points(headGeometry,headMaterial);heads.frustumCulled=false;group.add(heads);
 // A few detached grains trail behind each comet, rather than bright beads on skin.
 const dustCount=count*30,dustSeed=new Float32Array(dustCount*4),dustLag=new Float32Array(dustCount);
 for(let i=0;i<dustCount;i++){dustSeed.set(seeds[Math.floor(i/30)],i*4);dustLag[i]=(i%30+.5)/30;}
 const dustGeometry=new T.BufferGeometry();dustGeometry.setAttribute('position',new T.BufferAttribute(new Float32Array(dustCount*3),3));dustGeometry.setAttribute('aSeed',new T.BufferAttribute(dustSeed,4));dustGeometry.setAttribute('aLag',new T.BufferAttribute(dustLag,1));
 const dustMaterial=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec4 aSeed;attribute float aLag;uniform float uTime,uPixel;varying float vAlpha;${motion}
   void main(){vec3 p=comet(uTime,aSeed,aLag);p+=vec3(sin(aLag*193.0+aSeed.x),cos(aLag*257.0),sin(aLag*179.0))*(.025+aLag*.07);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(1.8*uPixel*(12.0/-mv.z),.7,3.5);vAlpha=clearance(p)*pow(1.0-aLag,1.8)*.38*cometFade(uTime,aSeed)*step(aLag*1.10*(.105+aSeed.w*.012),cometTravel(uTime,aSeed));gl_Position=projectionMatrix*mv;}`,
  fragmentShader:`uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(1.1,.68,.29,uOpacity*vAlpha*exp(-d*d*9.0));}`
 });
 const dust=new T.Points(dustGeometry,dustMaterial);dust.frustumCulled=false;group.add(dust);
 if(report){document.body.dataset.portraitAccents=String(count);document.body.dataset.portraitAccentStyle='rising-helix';}
 return {setOpacity(value){uniforms.uOpacity.value=value;},update(time,framingRatio=1){uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*framingRatio;uniforms.uViewport.value.set(renderer.domElement.clientWidth,renderer.domElement.clientHeight);},dispose(){for(const [object,g,m] of [[ribbons,geometry,material],[heads,headGeometry,headMaterial],[dust,dustGeometry,dustMaterial]]){group.remove(object);g.dispose();m.dispose();}}};
}

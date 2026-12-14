import * as T from 'three';

export function createCoupleStardust(scene,renderer){
 const count=innerWidth<600?6000:10000,positions=new Float32Array(count*3),seeds=new Float32Array(count*2);
 const normal=()=>Math.sqrt(-2*Math.log(Math.max(.00001,Math.random())))*Math.cos(Math.random()*Math.PI*2);
 for(let i=0;i<count;i++){
  let x,y,z;
  if(i<count*.7){
   const t=Math.random(),a=t*Math.PI*4.1+(i%2)*Math.PI,r=2.25+normal()*.25;
   x=-.80+Math.cos(a)*r+normal()*.26;y=-2.9+t*7.0+normal()*.17;z=-1.3+Math.sin(a)*.70+normal()*.20;
  }else{
   x=-.5+normal()*2.9;y=.55+normal()*2.6;z=-2.0-Math.random()*2.0;
  }
  positions.set([x,y,z],i*3);seeds.set([Math.random(),i%17===0?1:0],i*2);
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));geometry.setAttribute('aSeed',new T.BufferAttribute(seeds,2));
 const uniforms={uTime:{value:0},uOpacity:{value:0},uPixel:{value:renderer.getPixelRatio()}};
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec2 aSeed;uniform float uTime,uOpacity,uPixel;varying float vAlpha;varying vec3 vColor;
   void main(){vec3 p=position;p.x+=sin(uTime*.13+p.y)*.05;p.y+=cos(uTime*.11+p.x)*.04;vec4 mv=modelViewMatrix*vec4(p,1.0);
    float nearFace=step(1.3,p.y)*(1.0-step(3.2,p.y))*max(1.0-smoothstep(.30,.85,abs(p.x+1.65)),1.0-smoothstep(.30,.75,abs(p.x)));
    vColor=mix(vec3(.78,.37,.18),vec3(1.0,.82,.55),aSeed.x)*1.25;
    vAlpha=uOpacity*mix(.12+aSeed.x*.16,.027,aSeed.y)*mix(1.0,.20,nearFace);
    gl_PointSize=clamp(mix(1.2+aSeed.x*1.4,21.0,aSeed.y)*uPixel*(14.0/-mv.z),.7,28.0);gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`varying float vAlpha;varying vec3 vColor;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*7.0));}`
 });
 const points=new T.Points(geometry,material);points.frustumCulled=false;scene.add(points);let opacity=0;
 return {update(time,dt,active){opacity=T.MathUtils.damp(opacity,active?1:0,2.2,dt);uniforms.uOpacity.value=opacity;uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*Math.min(1,renderer.domElement.clientHeight/innerHeight);}};
}

import * as T from 'three';

export function createCoupleStardust(scene,renderer){
 const mobile=innerWidth<=600,count=mobile?950:2300;
 const positions=new Float32Array(count*3),seeds=new Float32Array(count*2);
 const normal=()=>Math.sqrt(-2*Math.log(Math.max(.00001,Math.random())))*Math.cos(Math.random()*Math.PI*2);
 for(let i=0;i<count;i++){
  const side=i%2===0?-1:1,t=Math.random();
  const x=-.8+side*(2.28+.55*Math.sin(t*Math.PI))+normal()*.30;
  const y=-2.8+t*6.5+normal()*.30;
  const z=-2.5-Math.random()*1.8;
  positions.set([x,y,z],i*3);seeds.set([Math.random(),i%53===0?1:0],i*2);
 }
 const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.BufferAttribute(positions,3));geometry.setAttribute('aSeed',new T.BufferAttribute(seeds,2));
 const uniforms={uTime:{value:0},uOpacity:{value:0},uPixel:{value:renderer.getPixelRatio()}};
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec2 aSeed;uniform float uTime,uOpacity,uPixel;varying float vAlpha;varying vec3 vColor;
   void main(){vec3 p=position;p.x+=sin(uTime*.13+p.y)*.05;p.y+=cos(uTime*.11+p.x)*.04;vec4 mv=modelViewMatrix*vec4(p,1.0);
    vColor=mix(vec3(.78,.37,.18),vec3(1.0,.82,.55),aSeed.x)*1.25;
    vAlpha=uOpacity*mix(.09+aSeed.x*.10,.024,aSeed.y)*smoothstep(1.55,2.35,abs(p.x+.8));
    gl_PointSize=clamp(mix(1.1+aSeed.x*1.2,9.0,aSeed.y)*uPixel*(14.0/-mv.z),.7,12.0);gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`varying float vAlpha;varying vec3 vColor;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*7.0));}`
 });
 const points=new T.Points(geometry,material);points.frustumCulled=false;scene.add(points);let opacity=0;
 return {update(time,dt,active,framingRatio){opacity=T.MathUtils.damp(opacity,active?(mobile?.60:.80):0,2.2,dt);points.visible=opacity>.002;uniforms.uOpacity.value=opacity;uniforms.uTime.value=time;uniforms.uPixel.value=renderer.getPixelRatio()*framingRatio;}};
}

import * as T from 'three';

export async function loadCompanionSources(){
 const fetchBinary=async path=>{const r=await fetch(path);if(!r.ok)throw Error(`Could not load ${path}`);return new Float32Array(await r.arrayBuffer());};
 const [dog,deer,corgi,butterfly,male]=await Promise.all([fetchBinary('./assets/dog-particles.bin'),fetchBinary('./assets/deer-surface.bin'),fetchBinary('./assets/corgi-charm-particles.bin'),fetchBinary('./assets/butterfly-charm-particles.bin'),fetchBinary('./assets/male-umbrella-particles.bin')]);return {dog,deer,corgi,butterfly,male};
}
export function createDog(count,raw){
 const positions=new Float32Array(count*3),colors=new Float32Array(count*3),accent=new Float32Array(count),total=raw.length/8;
 for(let i=0;i<count;i++){
  const k=Math.floor((i+.5)*total/count)*8;positions.set(raw.subarray(k,k+3),i*3);colors.set(raw.subarray(k+3,k+6),i*3);accent[i]=raw[k+6];
 }
 return {positions,colors,accent};
}

export function createCorgiButterfly(count,sources){
 const positions=new Float32Array(count*3),colors=new Float32Array(count*3),accent=new Float32Array(count);
 const bodyCount=Math.ceil(count*.74);
 for(let i=0;i<count;i++){
  const wing=i>=bodyCount,raw=wing?sources.butterfly:sources.corgi;
  const n=wing?count-bodyCount:bodyCount,j=wing?i-bodyCount:i,k=Math.floor((j+.5)*(raw.length/8)/n)*8;
  const scale=wing?.76:1;
  positions.set([raw[k]*scale*(wing?1:-1)+(wing?.22:0),raw[k+1]*scale+(wing?2.0:-.60),raw[k+2]*scale],i*3);
  const light=Math.max(raw[k+3],raw[k+4],raw[k+5]);
  const gain=light<.07?1.04:wing?1.38:1.24;
  colors.set([raw[k+3]*gain,raw[k+4]*gain,raw[k+5]*gain],i*3);accent[i]=raw[k+6];
 }
 return {positions,colors,accent};
}

// Full-body Quaternius deer surface (CC0), paired with the existing original 3D sleigh.
export function createReindeerCaravan(count,deerRaw,sleigh){
 const positions=new Float32Array(count*3),colors=new Float32Array(count*3),accent=new Float32Array(count);
 const light=new T.Vector3(-.3,.75,1).normalize(),color=new T.Color(),rotation=new T.Matrix4().makeRotationY(-.12),p=new T.Vector3(),n=new T.Vector3();
 const amber=new T.Color('#cf925d'),ivory=new T.Color('#fff0ca');
 const segments=[];
 const deerScale=.52,deerX=1.05,deerY=-1.15;
 const deerPoint=(x,y,z)=>[x*deerScale+deerX,y*deerScale+deerY,z*deerScale];
 // Both antlers have a swept beam and individually branching tines.
 for(const side of [-1,1]){
  const z=side*.23;
  const joints=[[1.73,4.07,z],[1.56,4.48,z*1.3],[1.31,4.85,z*1.6],[1.08,5.15,z*1.85],[.88,5.45,z*2.0]];
  for(let j=0;j<joints.length-1;j++)segments.push({a:deerPoint(...joints[j]),b:deerPoint(...joints[j+1]),radius:.020});
  for(const [a,b] of [[[1.56,4.48,z*1.3],[1.89,4.94,z*1.2]],[[1.31,4.85,z*1.6],[1.54,5.30,z*1.9]],[[1.08,5.15,z*1.85],[1.23,5.60,z*2.1]]])segments.push({a:deerPoint(...a),b:deerPoint(...b),radius:.014});
 }
 // Two bowed reins connect the carriage to the shoulder harness, in real depth.
 const reins=[];
 for(const side of [-1,1]){
  const curve=new T.CatmullRomCurve3([new T.Vector3(-.35,-.38,side*.27),new T.Vector3(.20,-.20,side*.29),new T.Vector3(.72,-.02,side*.26),new T.Vector3(1.59,.15,side*.19)]);reins.push(curve);
 }
 for(let i=0;i<count;i++){
  const slot=i/count;let kind=0;
  if(slot<.45){
   const idx=Math.floor(Math.random()*(deerRaw.length/7))*7;
   const legSeparation=deerRaw[idx+2]<-.04&&deerRaw[idx+1]<1.65 ? (deerRaw[idx]>.2?.30:-.28)*(1-deerRaw[idx+1]/1.65) : 0;
   p.set((deerRaw[idx]+legSeparation)*deerScale+deerX,deerRaw[idx+1]*deerScale+deerY,deerRaw[idx+2]*deerScale);
   n.set(deerRaw[idx+3],deerRaw[idx+4],deerRaw[idx+5]);const mat=deerRaw[idx+6];
   color.copy(amber).lerp(ivory,T.MathUtils.clamp((p.y+1.3)/3.5,0,1));
   color.multiplyScalar(.32+.65*Math.max(0,n.dot(light)));
   if(mat===1)color.multiplyScalar(.39);if(mat===5)color.multiplyScalar(.015);if(mat===6)color.copy(ivory).multiplyScalar(.8);if(mat===2)color.multiplyScalar(1.12);
  }else if(slot<.88){
   const idx=Math.floor(Math.random()*(sleigh.positions.length/3))*3;
   p.set(sleigh.positions[idx]*.55-1.26,sleigh.positions[idx+1]*.55-.60,sleigh.positions[idx+2]*.55);
   color.setRGB(sleigh.colors[idx],sleigh.colors[idx+1],sleigh.colors[idx+2]);color.multiplyScalar(.83);
  }else if(slot<.955){
   const s=segments[Math.floor(Math.random()*segments.length)],t=Math.random();p.set(...s.a).lerp(new T.Vector3(...s.b),t);p.x+=(Math.random()-.5)*s.radius;p.y+=(Math.random()-.5)*s.radius;p.z+=(Math.random()-.5)*s.radius;
   color.copy(ivory).multiplyScalar(.66+Math.random()*.35);kind=1;
  }else if(slot<.985){
   p.copy(reins[i%2].getPoint(Math.random()));p.z+=(Math.random()-.5)*.014;color.copy(ivory).multiplyScalar(.58);kind=1;
  }else{
   // Curved collar strap and tiny harness lights.
   const a=Math.random()*Math.PI*2;
   p.set(1.62+Math.cos(a)*.13,.16+Math.sin(a)*.20,Math.cos(a)*.27);color.copy(ivory).multiplyScalar(.75);kind=1;
  }
  p.applyMatrix4(rotation);positions.set([p.x,p.y,p.z],i*3);colors.set([color.r,color.g,color.b],i*3);accent[i]=kind;
 }
 return {positions,colors,accent};
}

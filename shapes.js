import * as T from 'three';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { createDog, createCorgiButterfly, createReindeerCaravan } from './christmas-companions.js';

const TAU = Math.PI * 2;
const rnd = Math.random;
function sphere(center, radius, material) {
 const z=rnd()*2-1,a=rnd()*TAU,ring=Math.sqrt(1-z*z);
 return [center[0]+Math.cos(a)*ring*radius[0],center[1]+z*radius[1],center[2]+Math.sin(a)*ring*radius[2],material];
}

const ramp = ['#b04e2d','#e49a55','#edb587','#f4d6b1','#fff0ce'].map(c=>new T.Color(c));
const rose = new T.Color('#ed9d99');
function goldColor(x,y,z,normal,kind) {
  const h = T.MathUtils.clamp(.46 + y*.13 + x*.065,0,.999);
  const v = h*(ramp.length-1), i=Math.floor(v);
  const c=ramp[i].clone().lerp(ramp[Math.min(i+1,4)],v-i);
  c.lerp(rose,Math.max(0,Math.sin(x*.8-z*.7))*.40);
  const shade = normal ? .38 + .62*Math.max(0,normal.dot(new T.Vector3(-.35,.7,1).normalize())) : .68 + rnd()*.32;
  c.multiplyScalar(shade * (kind===1 ? 1.35 : kind===2 ? 1.12 : .9));
  return c;
}
function makeShape(count,sample) {
  const positions=new Float32Array(count*3),colors=new Float32Array(count*3),accent=new Float32Array(count);
  for(let i=0;i<count;i++) {
    const p=sample(i);positions.set(p.slice(0,3),i*3);
    const color=p[5] || goldColor(p[0],p[1],p[2],p[4],p[3]); colors.set([color.r,color.g,color.b],i*3);accent[i]=p[3]===1?1:0;
  }
  return {positions,colors,accent};
}
function starShape() {
  const s=new T.Shape(); for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,r=i%2?.115:.27;const x=Math.cos(a)*r,y=Math.sin(a)*r;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();return s;
}
function sampler(geo,position=[0,0,0],rotation=[0,0,0],scale=[1,1,1]) {
  const m=new T.Mesh(geo);m.position.set(...position);m.rotation.set(...rotation);m.scale.set(...scale);m.updateMatrix();geo.applyMatrix4(m.matrix);return new MeshSurfaceSampler(m).build();
}
function meshShape(count,parts,rotY=0) {
  const total=parts.reduce((a,p)=>a+p.weight,0); const p=new T.Vector3(),n=new T.Vector3(),rotation=new T.Matrix4().makeRotationY(rotY);
  const result=makeShape(count,()=>{let choice=rnd()*total,part=parts[0];for(const candidate of parts){choice-=candidate.weight;if(choice<=0){part=candidate;break;}}part.sampler.sample(p,n);p.applyMatrix4(rotation);n.transformDirection(rotation);return [p.x,p.y,p.z,part.kind||0,n];});
  parts.forEach(p=>p.sampler.geometry.dispose());return result;
}
function tube(points,radius=.04) {return new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),80,radius,7,false);}

function tree(count) {
  const starSampler=sampler(new T.ExtrudeGeometry(starShape(),{depth:.08,bevelEnabled:true,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),[0,2.65,-.04]);
  const p=new T.Vector3(),n=new T.Vector3();
  const ornamentCenters=Array.from({length:55},(_,i)=>{const t=(i+.5)/55,a=t*31.5+.4,r=(1-t)*1.82;return [Math.cos(a)*r,-2.15+t*4.45,Math.sin(a)*r,.035+rnd()*.045];});
  const result=makeShape(count,i=>{
    const part=i/count;
    if(part>.982){starSampler.sample(p,n);return [p.x,p.y,p.z,1,n];}
    if(part>.948){const o=ornamentCenters[i%55],v=sphere(o,[o[3],o[3],o[3]],1);return [v[0],v[1],v[2],1];}
    if(part>.813){const t=rnd(),a=t*TAU*4.4,r=(1-t)*1.78+.035;return [Math.cos(a)*r,-2.11+t*4.46,Math.sin(a)*r,1];}
    if(part>.799){return [(rnd()-.5)*.14,-2.5+rnd()*.53,(rnd()-.5)*.14,0];}
    const level=Math.floor(rnd()*27),h=level/27,y=-2.12+h*4.48;
    const whorl=Math.floor(rnd()*11),a=whorl*TAU/11+level*.52;
    const length=(1-h)*1.83,along=Math.pow(rnd(),.56),branchAngle=a+(rnd()-.5)*.13;
    const needle=(rnd()-.5)*.20*(1-h*.65),r=length*along;
    const x=Math.cos(branchAngle)*r+Math.sin(branchAngle)*needle;
    const z=Math.sin(branchAngle)*r-Math.cos(branchAngle)*needle;
    return [x,y-.20*along+.11*along*along+(rnd()-.5)*.08,z,0,new T.Vector3(Math.cos(a)*.45,.5,Math.sin(a)*.45).normalize()];
  });starSampler.geometry.dispose();return result;
}
function giftParts(cx,cy,cz,size,angle=0) {
  const parts=[],group=new T.Matrix4().compose(new T.Vector3(cx,cy,cz),new T.Quaternion().setFromEuler(new T.Euler(0,angle,0)),new T.Vector3(size,size,size));
  function add(geo,pos,weight,kind=0){geo.translate(...pos);geo.applyMatrix4(group);parts.push({sampler:sampler(geo),weight:weight*size*size,kind});}
  add(new T.BoxGeometry(1.5,1.35,1.5,8,8,8),[0,0,0],36);
  add(new T.BoxGeometry(1.61,.16,1.61,6,1,6),[0,.68,0],8,2);
  add(new T.BoxGeometry(.17,1.4,1.52),[0,0,0],8,1);
  add(new T.BoxGeometry(1.52,1.4,.17),[0,0,0],8,1);
  add(new T.BoxGeometry(1.63,.025,.17),[0,.775,0],3,1);
  add(new T.BoxGeometry(.17,.025,1.63),[0,.775,0],3,1);
  for(const side of [-1,1]){
    const pts=[];for(let i=0;i<=32;i++){const a=i/32*TAU;pts.push([side*(.28-.29*Math.cos(a)),.82+.25*Math.sin(a),.23*Math.sin(a)*Math.sin(a*.5)]);}
    add(tube(pts,.035),[0,0,0],7,1);
  }
  add(new T.SphereGeometry(.11,12,8),[0,.84,0],2,1);return parts;
}
function gifts(count) {
  return meshShape(count,[...giftParts(.25,-.35,.15,1.65,-.15),...giftParts(-1.45,-1.15,-.25,.75,.15),...giftParts(1.52,-1.22,-.48,.65,-.3)],.40);
}
function sleigh(count) {
  const parts=[];
  function add(geo,weight,kind=0,pos=[0,0,0]){parts.push({sampler:sampler(geo,pos),weight,kind});}
  // A curved, extruded side panel, repeated on both sides of a hollow 3D carriage.
  const s=new T.Shape();s.moveTo(-1.9,.94);s.bezierCurveTo(-1.52,.90,-1.68,.00,-.95,-.18);s.bezierCurveTo(.12,-.5,1.3,-.02,1.52,.54);s.bezierCurveTo(1.66,.87,1.55,1.05,1.79,1.09);s.bezierCurveTo(2.08,1.13,2.04,.50,1.84,.06);s.bezierCurveTo(1.32,-1.02,-.28,-1.12,-1.28,-.71);s.bezierCurveTo(-1.94,-.44,-2.11,.95,-1.9,.94);s.closePath();
  for(const z of [-.65,.65]){
    add(new T.ExtrudeGeometry(s,{depth:.10,bevelEnabled:true,bevelSize:.045,bevelThickness:.035,bevelSegments:3,curveSegments:30}),25,0,[0,.25,z]);
    add(tube([[-2.2,-1.24,z],[-1.58,-1.38,z],[.4,-1.38,z],[1.80,-1.12,z],[2.30,-.60,z],[2.35,-.25,z],[2.14,-.18,z],[2.12,-.41,z]],.052),12,1);
    add(tube([[-1.94,1.18,z],[-1.58,.65,z],[-.95,.08,z],[.35,-.02,z],[1.42,.58,z],[1.78,1.30,z]],.027),6,1);
    for(const x of [-1.15,.15,1.25])add(tube([[x,-.55,z],[x+.07,-.9,z],[x-.15,-1.34,z]],.035),2,1);
  }
  add(new T.BoxGeometry(2.38,.18,1.38),13,0,[-.22,-.35,0]);
  add(new T.BoxGeometry(.19,1.26,1.34),10,2,[-1.27,.26,0]);
  add(new T.BoxGeometry(1.0,.24,1.32),9,2,[-.62,.05,0]);
  parts.push(...giftParts(.61,.30,-.02,.46,.05).map(p=>({...p,weight:p.weight*.6})),...giftParts(.97,.33,-.32,.35,.15).map(p=>({...p,weight:p.weight*.6})));
  return meshShape(count,parts,-.48);
}
export function createShapes(count,sources) { return [tree(count),createDog(count,sources.dog),createCorgiButterfly(count,sources),createReindeerCaravan(count,sources.deer,sleigh(count)),gifts(count)]; }
export function createShape(index,count,sources={}){
 if(index===0)return tree(count);
 if(index===1)return createDog(count,sources.dog);
 if(index===2)return createCorgiButterfly(count,sources);
 if(index===3)return createReindeerCaravan(count,sources.deer,sleigh(count));
 return gifts(count);
}

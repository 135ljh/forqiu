import { gunzipSync } from 'fflate';
import deer from './assets/story-deer.qp';
// Quaternius CC0 deer. Keep the original triangles and material IDs;
// sampling by surface area is much smaller than shipping all 23,000 points.
export function deerSurface(count){
 const bytes=gunzipSync(deer),v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const vertices=v.getUint16(0,true),faces=v.getUint16(2,true);
 const indexStart=4+vertices*6,labels=indexStart+faces*6;
 const xyz=new Float32Array(faces*9),normals=new Float32Array(faces*3),cdf=new Float64Array(faces);
 let area=0;
 for(let f=0;f<faces;f++){
  const j=f*9;
  for(let c=0;c<3;c++){
   const vertex=4+v.getUint16(indexStart+f*6+c*2,true)*6;
   for(let a=0;a<3;a++)xyz[j+c*3+a]=v.getInt16(vertex+a*2,true)/2048;
  }
  const ax=xyz[j+3]-xyz[j],ay=xyz[j+4]-xyz[j+1],az=xyz[j+5]-xyz[j+2];
  const bx=xyz[j+6]-xyz[j],by=xyz[j+7]-xyz[j+1],bz=xyz[j+8]-xyz[j+2];
  const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx,len=Math.hypot(x,y,z);
  cdf[f]=area+=len;
  if(!len)continue;
  normals[3*f]=x/len;normals[3*f+1]=y/len;normals[3*f+2]=z/len;
 }
 const out=new Float32Array(count*7);
 let f=0;
 for(let i=0;i<count;i++){
  const target=(i+Math.random())*area/count;
  while(f<faces-1&&cdf[f]<=target)f++;
  const u=Math.sqrt(Math.random()),w=Math.random()*u;
  for(let a=0;a<3;a++){
   const j=f*9+a;
   out[i*7+a]=(1-u)*xyz[j]+(u-w)*xyz[j+3]+w*xyz[j+6];
   out[i*7+a+3]=normals[3*f+a];
  }
  out[i*7+6]=bytes[labels+f];
 }
 return out;
}

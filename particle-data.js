import { gunzipSync } from 'fflate';

const inflight=new Map();
export const PORTRAIT='portrait-profile-v2';

function decodeProfile(view,count){
 const start=12+7*8;
 if(view.getUint32(8,true)!==8||view.byteLength!==start+count*10)throw Error('Incomplete portrait data');
 const points=new Float32Array(count*8);
 for(let axis=0;axis<3;axis++){
  const min=view.getFloat32(12+axis*4,true),step=view.getFloat32(40+axis*4,true);
  let previous=0;
  for(let i=0;i<count;i++){
   const offset=axis*count+i;
   previous=(previous+view.getUint8(start+offset)+(view.getUint8(start+3*count+offset)<<8))&65535;
   points[i*8+axis]=min+previous*step;
  }
 }
 for(let column=3;column<7;column++){
  const min=view.getFloat32(12+column*4,true),step=view.getFloat32(40+column*4,true);
  for(let i=0;i<count;i++)points[i*8+column]=min+view.getUint8(start+(column+3)*count+i)*step;
 }
 for(let i=0;i<count;i++)points[i*8+7]=(Math.imul(i+1,0x9e3779b1)>>>0)/4294967296;
 return points;
}
export function decodeParticles(compressed){
 const bytes=gunzipSync(new Uint8Array(compressed)),view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const format=view.getUint32(0,true),count=view.getUint32(4,true);
 if(format===0x32554951&&count)return decodeProfile(view,count);
 if(format!==0x31554951)throw Error('Invalid particle data');
 const stride=view.getUint32(8,true),start=12+stride*8;
 if(!count||stride<7||stride>8||bytes.byteLength!==start+count*stride*2)throw Error('Incomplete particle data');
 const out=new Float32Array(count*stride);
 for(let column=0;column<stride;column++){
  const min=view.getFloat32(12+column*4,true),step=view.getFloat32(12+stride*4+column*4,true);
  for(let i=0;i<count;i++)out[i*stride+column]=min+view.getUint16(start+(column*count+i)*2,true)*step;
 }
 // Deer material IDs must remain exact integers; portrait seeds stay continuous.
 if(stride===7)for(let i=6;i<out.length;i+=stride)out[i]=Math.round(out[i]);
 return out;
}
export function loadParticles(name){
 const variant=innerWidth<=600?'.mobile':'';
 const url=`./assets/${name}${variant}.qp`;
 if(!inflight.has(url)){
  const request=(async()=>{
   for(let attempt=0;attempt<2;attempt++){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),14000);
    try{
     const response=await fetch(url,{signal:controller.signal});
     if(!response.ok)throw Error(`Particle data: ${response.status}`);
     return decodeParticles(await response.arrayBuffer());
    }catch(error){if(attempt===1)throw error;}finally{clearTimeout(timer);}
   }
  })();
  inflight.set(url,request);request.catch(()=>inflight.delete(url));
 }
 return inflight.get(url);
}

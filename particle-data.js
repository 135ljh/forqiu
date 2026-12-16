import { gunzipSync } from 'fflate';

const inflight=new Map();
export function decodeParticles(compressed){
 const bytes=gunzipSync(new Uint8Array(compressed)),view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 if(view.getUint32(0,true)!==0x31554951)throw Error('Invalid particle data');
 const count=view.getUint32(4,true),stride=view.getUint32(8,true),start=12+stride*8;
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
 const variant=innerWidth<600?'.mobile':name==='portrait-particles'?'-desktop':'';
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

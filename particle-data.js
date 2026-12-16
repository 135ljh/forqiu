import { gunzipSync } from 'fflate';

const inflight=new Map();
export const PORTRAIT='portrait-profile-v5';

// QIU3 stores the integrated light and depth of each grain, not source pixels.
function decodeGold(view,count){
 if(view.byteLength!==8+count*7)throw Error('Incomplete gold particles');
 const data=new Float32Array(count*8);
 let x=0,y=0;
 for(let i=0;i<count;i++){
  const j=8+i,k=i*8;
  x+=view.getUint8(j)+256*view.getInt8(j+2*count);
  y+=view.getUint8(j+count)+256*view.getInt8(j+3*count);
  const tone=view.getUint8(j+5*count)/255,light=32*tone*tone;
  const t=Math.min(1,Math.max(0,(y/1024+2.95)/5.4));
  data[k]=x/1024;data[k+1]=y/1024;data[k+2]=view.getUint8(j+4*count)*.26/255;
  data[k+3]=light;data[k+4]=light*(.26+.42*t);data[k+5]=light*(.074+.31*t*t);
  data[k+6]=view.getUint8(j+6*count)/15;
  data[k+7]=(Math.imul(i+1,0x9e3779b1)>>>0)/4294967296;
 }
 return data;
}

function decodeProfile(view,count){
 const start=12+7*8;
 const stride=view.getUint32(8,true);
 if((stride!==7&&stride!==8)||view.byteLength!==start+count*10)throw Error('Incomplete particle data');
 const points=new Float32Array(count*stride);
 for(let axis=0;axis<3;axis++){
  const min=view.getFloat32(12+axis*4,true),step=view.getFloat32(40+axis*4,true);
  let previous=0;
  for(let i=0;i<count;i++){
   const offset=axis*count+i;
   previous=(previous+view.getUint8(start+offset)+(view.getUint8(start+3*count+offset)<<8))&65535;
   points[i*stride+axis]=min+previous*step;
  }
 }
 for(let column=3;column<7;column++){
  const min=view.getFloat32(12+column*4,true),step=view.getFloat32(40+column*4,true);
  for(let i=0;i<count;i++)points[i*stride+column]=min+view.getUint8(start+(column+3)*count+i)*step;
 }
 if(stride===8){for(let i=0;i<count;i++)points[i*8+7]=(Math.imul(i+1,0x9e3779b1)>>>0)/4294967296;}
 else{for(let i=6;i<points.length;i+=7)points[i]=Math.round(points[i]);}
 return points;
}
export function decodeParticles(compressed){
 const bytes=gunzipSync(new Uint8Array(compressed)),view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const format=view.getUint32(0,true),count=view.getUint32(4,true);
 if(format===0x33554951&&count)return decodeGold(view,count);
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
const compactCompanions=new Set(['dog-particles','deer-surface','corgi-charm-particles','butterfly-charm-particles','male-umbrella-particles']);

async function fetchParticles(url,retry){
 const controller=new AbortController();
 let timer;
 function allowMoreTime(){
  clearTimeout(timer);
  timer=setTimeout(()=>controller.abort(),retry?14000:9500);
 }
 allowMoreTime();
 try{
  const options={signal:controller.signal};
  if(retry)options.cache='reload';
  const response=await fetch(url,options);
  if(!response.ok)throw Error(`Particle data: ${response.status}`);
  if(!response.body?.getReader)return decodeParticles(await response.arrayBuffer());
  const reader=response.body.getReader(),chunks=[];
  let size=0;
  allowMoreTime();
  for(;;){
   const {done,value}=await reader.read();
   if(done)break;
   chunks.push(value);size+=value.byteLength;allowMoreTime();
  }
  const bytes=new Uint8Array(size);
  let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  return decodeParticles(bytes.buffer);
 }finally{clearTimeout(timer);controller.abort();}
}

export function loadParticles(name){
 const variant=innerWidth<=600?'.mobile':'';
 const stem=variant&&compactCompanions.has(name)?`${name}-compact`:name;
 const url=`./assets/${stem}${variant}.qp`;
 if(!inflight.has(url)){
  const request=(async()=>{
   for(let attempt=0;attempt<2;attempt++){
    try{return await fetchParticles(url,attempt>0);}
    catch(error){if(attempt===1)throw error;}
   }
  })();
  inflight.set(url,request);request.catch(()=>inflight.delete(url));
 }
 return inflight.get(url);
}

import {decodeParticles} from './particle-data.js';

// Both editions are made from the unmodified compressed particle files.
// Retain each verified section in memory across reconnects.
const {url,files,mobile}=STORY_PACKS[innerWidth<=600?1:0];
const total=files.reduce((sum,file)=>sum+file.size,0);
const ready={mobile};
let attempted=false;

function accept(file,bytes){
 let checksum=0;
 for(let i=0;i<bytes.length;i++)checksum=(Math.imul(checksum,31)+bytes[i])>>>0;
 if(bytes.length!==file.size||checksum!==file.checksum)throw Error('Invalid '+file.key);
 ready[file.key]=decodeParticles(bytes);
}

async function transfer(path,size,onChunk,reload=false){
 const controller=new AbortController();
 let idle,deadline,expire,closed=false;
 // Enforce both timers even on WebViews that fail to reject a stalled read.
 const timeout=new Promise((_,reject)=>{
  expire=()=>reject(Error('Story request timed out'));
  deadline=setTimeout(expire, mobile?14000:20000);
  idle=setTimeout(expire,4200);
 });
 async function read(){
  const response=await fetch(path,{signal:controller.signal,cache:reload?'reload':'default'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const bytes=new Uint8Array(size);
  let offset=0;
  function append(value){
   if(closed)return;
   bytes.set(value,offset);offset+=value.length;
   clearTimeout(idle);idle=setTimeout(expire,3500);
   onChunk(bytes,offset);
  }
  if(response.body?.getReader){
   const reader=response.body.getReader();
   while(!closed&&offset<size){
    const {done,value}=await reader.read();
    if(done)break;
    append(value);
   }
  }else append(new Uint8Array(await response.arrayBuffer()));
  if(offset!==size)throw Error('Incomplete data');
 }
 try{await Promise.race([read(),timeout]);}
 finally{closed=true;clearTimeout(idle);clearTimeout(deadline);controller.abort();}
}

export async function prepareStory(progress,recover){
 if(!attempted){
  attempted=true;
  let index=0,start=0;
  try{
   await transfer(url,total,(bytes,n)=>{
    while(index<files.length&&start+files[index].size<=n){
     const file=files[index++];
     accept(file,bytes.subarray(start,start+file.size));
     start+=file.size;
    }
    progress(n/total);
   });
  }catch(error){console.warn('Switching to individual files',error);}
 }
 const missing=files.filter(file=>!ready[file.key]);
 if(missing.length){
  recover();
  const received=files.map(f=>ready[f.key]?f.size:0);
  const results=await Promise.allSettled(missing.map(async file=>{
   const i=files.indexOf(file);
   for(let attempt=0;attempt<2;attempt++){
    try{
     await transfer(file.url,file.size,(bytes,n)=>{
      if(n===file.size)accept(file,bytes);
      received[i]=n;
      progress(received.reduce((a,b)=>a+b,0)/total);
     },attempt>0);
     return;
    }catch(error){if(attempt||navigator.onLine===false)throw error;}
   }
  }));
  const failure=results.find(r=>r.status==='rejected');
  if(failure)throw failure.reason;
 }
 progress(1);
 const result={...ready};
 for(const file of files)delete ready[file.key];
 return result;
}

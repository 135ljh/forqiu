import {decodeParticles} from './particle-data.js';

// Two-stage loader:
// Stage 1 (prepareOpening): ONLY ~90 KB mobile portrait -> instant Chapter 1 Christmas Tree!
// Stage 2 (prepareRest): remaining chapters streamed silently in background with per-file recovery.
const edition=STORY_PACKS[innerWidth<=600?1:0];
const {mobile,opening,rest}=edition;

async function transfer(path,size,onChunk,reload=false){
 const controller=new AbortController();
 let idle,deadline,expire,closed=false;
 const timeout=new Promise((_,reject)=>{
  expire=()=>reject(Error('Story request timed out'));
  deadline=setTimeout(expire, mobile?15000:22000);
  idle=setTimeout(expire,5200);
 });
 async function read(){
  const response=await fetch(path,{signal:controller.signal,cache:reload?'reload':'default'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const bytes=new Uint8Array(size);
  let offset=0;
  function append(value){
   if(closed)return;
   bytes.set(value,offset);offset+=value.length;
   clearTimeout(idle);idle=setTimeout(expire,4500);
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

async function loadGroup(group,cache,progress,recover){
 const total=group.files.reduce((sum,f)=>sum+f.size,0);
 function accept(file,bytes){
  let checksum=0;
  for(let i=0;i<bytes.length;i++)checksum=(Math.imul(checksum,31)+bytes[i])>>>0;
  if(bytes.length!==file.size||checksum!==file.checksum)throw Error('Invalid '+file.key);
  cache[file.key]=decodeParticles(bytes);
 }
 if(!cache.__attempted){
  cache.__attempted=true;
  let index=0,start=0;
  try{
   await transfer(group.url,total,(bytes,n)=>{
    while(index<group.files.length&&start+group.files[index].size<=n){
     const file=group.files[index++];
     accept(file,bytes.subarray(start,start+file.size));
     start+=file.size;
    }
    progress?.(n/total);
   });
  }catch(error){console.warn('Switching to individual files',error);}
 }
 const missing=group.files.filter(f=>!cache[f.key]);
 if(missing.length){
  recover?.();
  const received=group.files.map(f=>cache[f.key]?f.size:0);
  const results=await Promise.allSettled(missing.map(async file=>{
   const i=group.files.indexOf(file);
   for(let attempt=0;attempt<2;attempt++){
    try{
     await transfer(file.url,file.size,(bytes,n)=>{
      if(n===file.size)accept(file,bytes);
      received[i]=n;
      progress?.(received.reduce((a,b)=>a+b,0)/total);
     },attempt>0);
     return;
    }catch(error){if(attempt||navigator.onLine===false)throw error;}
   }
  }));
  const failure=results.find(r=>r.status==='rejected');
  if(failure)throw failure.reason;
 }
 progress?.(1);
 const out={};
 for(const f of group.files)out[f.key]=cache[f.key];
 return out;
}

const openingCache={};
export async function prepareStory(progress,recover){
 const data=await loadGroup(opening,openingCache,progress,recover);
 return {mobile,portrait:data.portrait};
}

const restCache={};
let restPromise=null;
export function prepareRest(){
 if(!restPromise){
  restPromise=loadGroup(rest,restCache).catch(err=>{
   restPromise=null;
   throw err;
  });
 }
 return restPromise;
}

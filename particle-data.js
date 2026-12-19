import { gunzipSync } from 'fflate';

// QIU3 stores the integrated light and depth of each grain, not source pixels.
// Upgraded champagne-gold / warm ivory / subtle rose-gold ramp so dark suede boots
// and tailored coats glow like sculpted 24K stardust instead of muddy brown.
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
  // Richer 3D sculptural relief depth (0..0.38) so orbiting reveals real volume
  data[k]=x/1024;data[k+1]=y/1024;data[k+2]=view.getUint8(j+4*count)*.38/255;
  // Luxury champagne-gold gradient: antique gold at boots -> luminous champagne -> pearl ivory near face
  data[k+3]=light*(.96+.08*t);
  data[k+4]=light*(.50+.34*t);
  data[k+5]=light*(.20+.43*t*t);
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

// The mobile sky belongs to the viewport, independently of the sculpture framing.
export function createMobileSky(){
 const canvas=document.querySelector('#sky-background'),ctx=canvas.getContext('2d');
 let width=0,height=0,active=false,stars=[],flakes=[],shelters=[];
 const random=(a,b)=>a+Math.random()*(b-a);
 const crystal=document.createElement('canvas');crystal.width=crystal.height=64;
 const brush=crystal.getContext('2d');brush.translate(32,32);brush.strokeStyle='#e6edf7';brush.lineWidth=1.5;brush.lineCap='round';
 for(let i=0;i<6;i++){
  brush.save();brush.rotate(i*Math.PI/3);brush.beginPath();brush.moveTo(0,0);brush.lineTo(0,-25);
  for(const y of [-11,-18]){brush.moveTo(0,y);brush.lineTo(-5,y-5);brush.moveTo(0,y);brush.lineTo(5,y-5);}
  brush.stroke();brush.restore();
 }
 const softFlake=document.createElement('canvas');softFlake.width=softFlake.height=32;
 const glowBrush=softFlake.getContext('2d');
 const glow=glowBrush.createRadialGradient(16,16,0,16,16,16);
 glow.addColorStop(0,'#f1f2fa');glow.addColorStop(.22,'#d9e0ee');glow.addColorStop(1,'#d9e0ee00');
 glowBrush.fillStyle=glow;glowBrush.fillRect(0,0,32,32);
 function resize(){
  width=innerWidth;height=innerHeight;active=width<=600;
  if(!active){ctx.clearRect(0,0,canvas.width,canvas.height);return;}
  const dpr=Math.min(devicePixelRatio,1.65);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const density=Math.min(1.7,width*height/(390*844));
  stars=Array.from({length:Math.round(235*density)},()=>({x:Math.random()*width,y:Math.random()*height,r:random(.35,1.05),a:random(.22,.65),seed:random(0,Math.PI*2)}));
  flakes=Array.from({length:Math.round(100*density)},()=>({x:Math.random()*width,y:Math.random()*height,size:random(1.5,4.5),speed:random(7,19),seed:random(0,Math.PI*2),crystal:Math.random()>.83,a:random(.28,.68)}));
  shelters=Array.from(document.querySelectorAll('.wordmark,.season,h1,.wish,#particle-wish,footer')).map(el=>el.getBoundingClientRect());
 }
 resize();window.addEventListener('resize',resize);
 return {update(time){
  if(!active)return;
  ctx.clearRect(0,0,width,height);
  const quiet=(x,y)=>shelters.some(r=>x>r.left-3&&x<r.right+3&&y>r.top-3&&y<r.bottom+3)?.43:1;
  ctx.fillStyle='#e9d7bf';
  for(const s of stars){ctx.globalAlpha=s.a*(.68+.32*Math.sin(time*.42+s.seed))*quiet(s.x,s.y);ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}
  for(const f of flakes){
   const y=(f.y+time*f.speed)%(height+28)-14,x=f.x+Math.sin(time*.24+f.seed)*9;
   ctx.globalAlpha=f.a*quiet(x,y);
   if(f.crystal){const size=f.size*3.1;ctx.save();ctx.translate(x,y);ctx.rotate(time*.09+f.seed);ctx.drawImage(crystal,-size/2,-size/2,size,size);ctx.restore();}
   else{const radius=f.size*.64;ctx.drawImage(softFlake,x-radius,y-radius,radius*2,radius*2);}
  }
  ctx.globalAlpha=1;
 }};
}

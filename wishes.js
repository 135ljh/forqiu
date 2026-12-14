const messages=[
 ['May your wishes','find their wings.'],
 ['Let a little magic','find you tonight.'],
 ['May every star','light your way.'],
 ['You are someone’s','brightest wish.'],
 ['Wherever you wander,','may love follow.'],
 ['May joy arrive','on a winter breeze.'],
 ['A thousand lights.','One wish for you.'],
 ['May the little things','make your heart glow.'],
 ['Here’s to warm hearts','and wonderful nights.'],
 ['May your dreams','outshine the stars.'],
 ['For you, Qiu —','a sky full of wonder.'],
 ['Keep a little stardust','in your heart.'],
 ['May little paws','bring endless joy.'],
 ['May butterfly wings','carry your wishes.'],
 ['Soft wings. Warm paws.','A world of wonder.'],
 ['May love find you','in the little things.'],
 ['Let your dreams rise','on golden wings.'],
 ['May kindness follow','every step you take.'],
 ['A little joy for Qiu,','a little magic too.'],
 ['May every tomorrow','bring a new delight.'],
 ['May love shelter','your every day.']
];

export function createParticleWishes(){
 const holder=document.querySelector('#particle-wish'),canvas=holder.querySelector('canvas'),ctx=canvas.getContext('2d'),accessible=holder.querySelector('p');
 let width=0,height=0,dpr=1,index=0,finale=false,points=[],start=performance.now()/1000,duration=1.65;
 const palette=['#ffedcf','#f3cc99','#dc9c68','#f5d2b8'];
 const linesForScene=()=>finale?['Merry Christmas','Be happy every day.']:messages[index];
 function targets(){
  const off=document.createElement('canvas');off.width=Math.round(width*2);off.height=Math.round(height*2);const c=off.getContext('2d');
  const small=innerWidth<600,lines=linesForScene(),font=finale?Math.max(27,Math.min(68,width/10.8)):small?Math.max(16,Math.min(20,width/16)):Math.max(13,Math.min(29,width/11.4));
  c.font=`italic ${font*2}px Georgia`;c.textAlign=finale||small?'center':'left';c.textBaseline='middle';c.fillStyle='white';
  let fit=1;for(const line of lines)fit=Math.min(fit,(width-6)*2/c.measureText(line).width);c.font=`italic ${font*fit*2}px Georgia`;
  const spacing=font*fit*1.44,base=height*(finale||small?.50:.44)-(lines.length-1)*spacing*.5;
  lines.forEach((line,i)=>c.fillText(line,finale||small?off.width*.5:4,(base+i*spacing)*2));
  const pixels=c.getImageData(0,0,off.width,off.height).data,out=[];
  for(let y=0;y<off.height;y+=2)for(let x=0;x<off.width;x+=2){const a=pixels[(y*off.width+x)*4+3];if(a>90)out.push({x:x/2+(Math.random()-.5)*.22,y:y/2+(Math.random()-.5)*.22});}
  return out;
 }
 function rebuild(animate){
  const dest=targets(),old=points;points=dest.map((p,i)=>{const o=old[i%Math.max(1,old.length)];return {x:p.x,y:p.y,fromX:animate&&o?o.drawX:p.x,fromY:animate&&o?o.drawY:p.y,drawX:p.x,drawY:p.y,bendX:(Math.random()-.5)*width*.80,bendY:(Math.random()-.5)*height*(innerWidth<600?.40:1.05),delay:Math.random()*.22,seed:Math.random(),color:palette[Math.floor(Math.random()*palette.length)]};});
  start=performance.now()/1000-(animate?0:3);accessible.textContent=linesForScene().join(' ');document.body.dataset.wish=String(index);document.body.dataset.wishText=accessible.textContent;
 }
 function resize(){const r=holder.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);rebuild(false);}
 resize();window.addEventListener('resize',resize);
 document.body.dataset.wishCount=String(messages.length);
 return {setFinale(active){
  finale=active;holder.classList.toggle('finale',active);duration=active?2.5:1.65;
  const r=holder.getBoundingClientRect();width=r.width;height=r.height;dpr=Math.min(devicePixelRatio,2);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);rebuild(true);
 },next(preferred){index=Number.isInteger(preferred)?preferred%messages.length:(index+1)%messages.length;rebuild(true);},update(time){
  ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';const elapsed=(time-start)/duration;
  for(const p of points){const t=Math.max(0,Math.min(1,(elapsed-p.delay)/.78)),ease=t*t*(3-2*t),arc=Math.sin(t*Math.PI);const x=p.fromX+(p.x-p.fromX)*ease+p.bendX*arc,y=p.fromY+(p.y-p.fromY)*ease+p.bendY*arc;
   const a=.60+p.seed*.33;ctx.fillStyle=p.color;ctx.globalAlpha=a*(.72+.28*Math.sin(time*.6+p.seed*20));
   if(t>0&&t<1&&p.seed>.80){ctx.strokeStyle=p.color;ctx.globalAlpha=.22*(1-t);ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(p.drawX,p.drawY);ctx.lineTo(x,y);ctx.stroke();}
   ctx.globalAlpha=a;ctx.beginPath();ctx.arc(x,y,.43+p.seed*.24,0,Math.PI*2);ctx.fill();
   if(p.seed>.994){ctx.globalAlpha=.12+.40*Math.pow(Math.max(0,Math.sin(time*1.4+p.seed*90)),14);ctx.shadowColor=p.color;ctx.shadowBlur=7;ctx.fillRect(x-1.6,y-.3,3.2,.6);ctx.fillRect(x-.3,y-1.6,.6,3.2);ctx.shadowBlur=0;}
   p.drawX=x;p.drawY=y;
  }
  ctx.globalAlpha=1;
 }};
}

export function createShootingStars(){
 const canvas=document.querySelector('#shooting-stars'),ctx=canvas.getContext('2d');let width,height,dpr,meteors=[],next=performance.now()/1000+.65,total=0,exclusions=[],sceneExclusions=[];
 function resize(){width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);exclusions=Array.from(document.querySelectorAll('.wordmark,.season,h1,.wish,#particle-wish,#music-toggle,footer')).map(el=>{const r=el.getBoundingClientRect();return {left:r.left-10,right:r.right+10,top:r.top-8,bottom:r.bottom+8};});}
 resize();window.addEventListener('resize',resize);
 function spawn(time){
  const small=width<600,expanded=document.body.dataset.phase==='1';
  for(let attempt=0;attempt<55;attempt++){
   const rightMargin=Math.random()<(expanded?.18:.35);let x,y,dx;
   if(small){
    // Longer diagonals also enter through the side sky below the heading.
    const side=Math.random()<.72,leftSide=Math.random()<.40;
    x=width*(side?(leftSide?.055+Math.random()*.13:1.04+Math.random()*.30):.76+Math.random()*.28);
    y=height*(side?.27+Math.random()*.38:.015+Math.random()*.17);
    dx=-width*(side?(leftSide?.25+Math.random()*.18:.34+Math.random()*.28):.40+Math.random()*.32);
   }else{
    x=width*(rightMargin?1.04+Math.random()*.08:.70+Math.random()*.20);
    y=height*(rightMargin?.18+Math.random()*.13:.015+Math.random()*.05);
    dx=-width*(rightMargin?.18+Math.random()*.06:.18+Math.random()*.07);
   }
   const dy=-dx*(small?.65:.50);
   // All sky meteors share one diagonal. Reserve the lower frame and reject text crossings.
   if(y+dy>height*(small?.81:.47))continue;
   let blocked=false;
   for(let j=0;j<=16&&!blocked;j++){
    const t=j/16,px=x+dx*t,py=y+dy*t;
    blocked=exclusions.concat(sceneExclusions).some(r=>px>r.left&&px<r.right&&py>r.top&&py<r.bottom);
   }
   if(blocked)continue;
   meteors.push({born:time,duration:(small?1.55:1.15)+Math.random()*.80,x,y,dx,dy,length:Math.min(210,width*((small?.20:.12)+Math.random()*.09)),seed:Math.random()});
   total++;document.body.dataset.meteors=String(total);return;
  }
 }
 return {setSceneExclusions(boxes){sceneExclusions=boxes;},update(time){
  if(time>=next){spawn(time);if(Math.random()<.32)spawn(time+.22+Math.random()*.30);next=time+(width<600?.55:.70)+Math.random()*(width<600?.85:1.20);}
  ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';meteors=meteors.filter(m=>time-m.born<m.duration);
  for(const m of meteors){if(time<m.born)continue;const t=(time-m.born)/m.duration,fade=Math.sin(Math.PI*t),x=m.x+m.dx*t,y=m.y+m.dy*t,mag=Math.hypot(m.dx,m.dy),vx=m.dx/mag,vy=m.dy/mag;
   const tail=m.length*(.65+.35*fade),tx=x-vx*tail,ty=y-vy*tail,g=ctx.createLinearGradient(tx,ty,x,y);g.addColorStop(0,'rgba(224,167,113,0)');g.addColorStop(.65,`rgba(244,211,167,${fade*.28})`);g.addColorStop(1,`rgba(255,245,222,${fade*.95})`);
   ctx.strokeStyle=g;ctx.lineWidth=1.7;ctx.shadowBlur=11;ctx.shadowColor='#efc795';ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo((tx+x)/2,(ty+y)/2-3,x,y);ctx.stroke();ctx.shadowBlur=0;
   const halo=ctx.createRadialGradient(x,y,0,x,y,8);halo.addColorStop(0,`rgba(255,250,232,${fade})`);halo.addColorStop(.15,`rgba(255,234,191,${fade*.7})`);halo.addColorStop(1,'rgba(245,203,145,0)');ctx.fillStyle=halo;ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fill();
  }
 }};
}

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
 ['May love shelter','your every day.'],
 ['Held close tonight,','forever in your arms.']
];

export function createParticleWishes(){
 const holder=document.querySelector('#particle-wish');
 const canvas=document.querySelector('#wish-particles'),ctx=canvas.getContext('2d');
 const accessible=holder.querySelector('p');
 const palette=['#ffedcf','#f3cc99','#dc9c68','#f5d2b8'];
 let index=0,finale=false,points=[],departing=[],start=0,duration=1.65;
 let width=0,height=0,lastFrame=-1;
 const clamp=value=>Math.max(0,Math.min(1,value));
 const linesForScene=()=>finale?['Merry Christmas','Be happy every day.']:messages[index];

 function targets(rect){
  const off=document.createElement('canvas');
  off.width=Math.max(1,Math.round(rect.width*2));off.height=Math.max(1,Math.round(rect.height*2));
  const c=off.getContext('2d'),small=innerWidth<=600,lines=linesForScene();
  const font=finale?Math.max(27,Math.min(68,rect.width/10.8)):small?Math.max(16,Math.min(20,rect.width/16)):Math.max(13,Math.min(29,rect.width/11.4));
  c.font=`italic ${font*2}px Georgia`;c.textAlign=finale||small?'center':'left';c.textBaseline='middle';c.fillStyle='white';
  let fit=1;
  for(const line of lines)fit=Math.min(fit,(rect.width-6)*2/c.measureText(line).width);
  c.font=`italic ${font*fit*2}px Georgia`;
  const spacing=font*fit*1.44,base=rect.height*(finale||small?.50:.44)-(lines.length-1)*spacing*.5;
  lines.forEach((line,i)=>c.fillText(line,finale||small?off.width*.5:4,(base+i*spacing)*2));
  const pixels=c.getImageData(0,0,off.width,off.height).data,out=[];
  for(let y=0;y<off.height;y+=2)for(let x=0;x<off.width;x+=2){
   const sx=x+(Math.random()<.5?0:1),sy=y+(Math.random()<.5?0:1);
   if(sx>=off.width||sy>=off.height||pixels[(sy*off.width+sx)*4+3]<80)continue;
   out.push({x:rect.left+sx/2,y:rect.top+sy/2});
  }
  return out;
 }

 function rebuild(animate){
  const rect=holder.getBoundingClientRect();
  const spread=finale?Math.min(130,width*.23):Math.min(54,width*.14);
  departing=animate?points.filter((p,i)=>i%3===0&&p.visible>.28).map(p=>({
   x:p.drawX,y:p.drawY,dx:(Math.random()-.36)*spread,dy:(Math.random()-.58)*spread*.77,
   color:p.color,alpha:p.visible*.78,
  })):[];
  points=targets(rect).map(({x,y})=>{
   const angle=Math.random()*Math.PI*2;
   const distance=spread*(.18+.88*Math.pow(Math.random(),1.6));
   const dx=Math.cos(angle)*distance,dy=Math.sin(angle)*distance*.78;
   const sweep=(x-rect.left)/Math.max(1,rect.width);
   return {x,y,dx,dy,bend:Math.random()*.58+.24,delay:.10*sweep+Math.random()*.30,
    seed:Math.random(),color:palette[Math.floor(Math.random()*palette.length)],
    drawX:x,drawY:y,visible:animate?0:1};
  });
  start=performance.now()/1000-(animate?0:3);
  lastFrame=-1;
  accessible.textContent=linesForScene().join(' ');
  document.body.dataset.wish=String(index);
  document.body.dataset.wishText=accessible.textContent;
 }

 function resize(){
  width=innerWidth;height=innerHeight;
  const dpr=Math.min(devicePixelRatio,1.5);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  rebuild(false);
 }
 resize();window.addEventListener('resize',resize);
 document.body.dataset.wishCount=String(messages.length);
 return {
  setFinale(active,preferred){
   finale=active;holder.classList.toggle('finale',active);duration=active?2.5:1.65;
   if(Number.isInteger(preferred))index=preferred;
   rebuild(true);
  },
  next(preferred){
   index=Number.isInteger(preferred)?preferred%messages.length:(index+1)%messages.length;
   rebuild(true);
  },
  update(time){
   if(time-lastFrame<1/40)return;
   lastFrame=time;
   ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';
   const elapsed=(time-start)/duration;
   const retreat=clamp(elapsed/.58);
   if(retreat>=1)departing=[];
   for(const p of departing){
    const drift=retreat*(2-retreat);
    ctx.fillStyle=p.color;ctx.globalAlpha=p.alpha*(1-retreat)**2;
    ctx.beginPath();ctx.arc(p.x+p.dx*drift,p.y+p.dy*drift,.53,0,Math.PI*2);ctx.fill();
   }
   for(const p of points){
    const t=clamp((elapsed-p.delay)/.70);
    if(t===0)continue;
    const rest=1-t,approach=rest*rest,arc=p.bend*Math.sin(t*Math.PI)*rest;
    const x=p.x+p.dx*approach-p.dy*arc,y=p.y+p.dy*approach+p.dx*arc;
    const alpha=(.63+p.seed*.29)*Math.min(1,t*5);
    if(t<1&&p.seed>.84&&p.visible>0){
     ctx.strokeStyle=p.color;ctx.globalAlpha=alpha*.35*rest;ctx.lineWidth=.62;
     ctx.beginPath();ctx.moveTo(p.drawX,p.drawY);ctx.lineTo(x,y);ctx.stroke();
    }
    ctx.fillStyle=p.color;ctx.globalAlpha=alpha;
    ctx.beginPath();ctx.arc(x,y,.43+p.seed*.24,0,Math.PI*2);ctx.fill();
    if(t>.72&&p.seed>.994){
     ctx.globalAlpha=alpha*(.12+.40*Math.pow(Math.max(0,Math.sin(time*1.4+p.seed*90)),14));
     ctx.shadowColor=p.color;ctx.shadowBlur=7;ctx.fillRect(x-1.6,y-.3,3.2,.6);
     ctx.fillRect(x-.3,y-1.6,.6,3.2);ctx.shadowBlur=0;
    }
    p.drawX=x;p.drawY=y;p.visible=alpha;
   }
   ctx.globalAlpha=1;
  },
 };
}

export function createShootingStars(){
 const canvas=document.querySelector('#shooting-stars'),ctx=canvas.getContext('2d');let width,height,dpr,meteors=[],next=performance.now()/1000+.65,total=0,exclusions=[],sceneExclusions=[];
 function resize(){width=innerWidth;height=innerHeight;dpr=Math.min(devicePixelRatio,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);exclusions=Array.from(document.querySelectorAll('.wordmark,.season,h1,.wish,#particle-wish,#music-toggle,footer')).map(el=>{const r=el.getBoundingClientRect();return {left:r.left-10,right:r.right+10,top:r.top-8,bottom:r.bottom+8};});}
 resize();window.addEventListener('resize',resize);
 function spawn(time){
  const small=width<=600,expanded=document.body.dataset.phase==='1';
  const obstacles=small?sceneExclusions:exclusions.concat(sceneExclusions);
  for(let attempt=0;attempt<55;attempt++){
   const rightMargin=Math.random()<(expanded?.18:.35);let x,y,dx;
   if(small){
    const side=Math.random()<.32;
    x=width*(side?1.03+Math.random()*.18:.50+Math.random()*.55);
    y=height*(side?.14+Math.random()*.40:-.08+Math.random()*.43);
    dx=-width*(.48+Math.random()*.42);
   }else{
    x=width*(rightMargin?1.04+Math.random()*.08:.70+Math.random()*.20);
    y=height*(rightMargin?.18+Math.random()*.13:.015+Math.random()*.05);
    dx=-width*(rightMargin?.18+Math.random()*.06:.18+Math.random()*.07);
   }
   const dy=-dx*(small?.65:.50);
   // All sky meteors share one diagonal. Reserve the lower frame and reject text crossings.
   if(y+dy>height*(small?.81:.47))continue;
   // Mobile meteors may pass behind the heading. The static stars and snow remain full-screen.
   let blocked=false;
   for(let j=0;j<=16&&obstacles.length&&!blocked;j++){
    const t=j/16,px=x+dx*t,py=y+dy*t;
    blocked=obstacles.some(r=>px>r.left&&px<r.right&&py>r.top&&py<r.bottom);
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

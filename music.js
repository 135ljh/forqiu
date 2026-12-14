const audio=document.querySelector('#bgm'),button=document.querySelector('#music-toggle'),label=button.querySelector('.music-label');
const invite=document.querySelector('#music-invite'),inviteButton=document.querySelector('#music-enable');
const level=.32;
let desired=false,frame=0,revision=0,status='ready',autoArmed=true;
try{autoArmed=localStorage.getItem('qiu-music')!=='off';}catch{}
audio.volume=0;

function show(next){
 status=next;button.dataset.state=next;document.body.dataset.music=next;
 invite.hidden=!['blocked','error'].includes(next);
 inviteButton.textContent=next==='error'?'Retry music':'Enable music';
 const playing=next==='playing';button.setAttribute('aria-pressed',String(playing));
 label.textContent=playing?'Music on':next==='loading'?'Starting…':next==='error'?'Retry music':next==='blocked'?'Enable music':'Music off';
 button.setAttribute('aria-label',playing?'Pause Mistletoe background music':'Play Mistletoe background music');
 button.title='Mistletoe · Justin Bieber';
}
function fade(target,duration,done){
 cancelAnimationFrame(frame);const start=performance.now(),from=audio.volume;
 function step(now){const t=Math.min(1,(now-start)/duration),ease=t*t*(3-2*t);audio.volume=from+(target-from)*ease;if(t<1)frame=requestAnimationFrame(step);else done?.();}
 frame=requestAnimationFrame(step);
}
function remember(){try{localStorage.setItem('qiu-music',desired?'on':'off');}catch{}}
async function play(){
 const token=++revision;cancelAnimationFrame(frame);show('loading');
 // Keep the automatic request audible so browsers can enforce their normal policy.
 if(audio.paused)audio.volume=.025;
 try{
  await audio.play();
  if(token!==revision)return;
  if(!desired||document.hidden){audio.pause();audio.volume=0;return;}
  show('playing');fade(level,1600);
 }catch(error){
  if(token!==revision)return;
  audio.volume=0;show(error.name==='NotAllowedError'?'blocked':'error');
  autoArmed=desired;
 }
}
function enable(){autoArmed=false;desired=true;remember();void play();}
function disable(){autoArmed=false;desired=false;remember();revision++;show('paused');fade(0,450,()=>{if(!desired)audio.pause();});}
button.addEventListener('click',()=>{if(desired&&(status==='playing'||status==='loading'))disable();else enable();});
inviteButton.addEventListener('click',enable);
function firstInteraction(event){
 if(!autoArmed||event.target.closest?.('#music-toggle,#music-invite')||document.hidden)return;
 if(event.type==='keydown'&&!['Space','Enter','KeyP'].includes(event.code))return;
 enable();
}
// Invoke play directly inside the trusted gesture, before scene handlers run.
document.addEventListener('pointerdown',event=>{if(event.pointerType!=='touch')firstInteraction(event);},{capture:true,passive:true});
document.addEventListener('pointerup',firstInteraction,{capture:true,passive:true});
document.addEventListener('touchend',firstInteraction,{capture:true,passive:true});
document.addEventListener('click',firstInteraction,{capture:true});
document.addEventListener('keydown',firstInteraction,{capture:true});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){revision++;cancelAnimationFrame(frame);audio.pause();audio.volume=0;if(desired)show('suspended');}
 else if(desired)void play();
});
audio.addEventListener('error',()=>{revision++;cancelAnimationFrame(frame);show('error');});
show('ready');
if(autoArmed){desired=true;if(!document.hidden)void play();}

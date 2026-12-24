const audio=document.querySelector('#bgm'),button=document.querySelector('#music-toggle'),label=button.querySelector('.music-label');
const invite=document.querySelector('#music-invite'),inviteButton=document.querySelector('#music-enable');
const level=.32;
let desired=true,frame=0,revision=0,status='ready',autoArmed=true,userPaused=false,loadWatch=0;
audio.volume=0;

function show(next){
 status=next;button.dataset.state=next;document.body.dataset.music=next;
 // Always show the gentle invite banner when autoplay is blocked, failed, or waiting on a slow network
 invite.hidden=!['blocked','error'].includes(next);
 inviteButton.textContent=next==='error'?'重试':'开启';
 const playing=next==='playing';button.setAttribute('aria-pressed',String(playing));
 label.textContent=playing?'':'♪';
 button.setAttribute('aria-label',playing?'暂停背景音乐':'播放背景音乐');
 button.title='Mistletoe · Justin Bieber';
}
function fade(target,duration,done){
 cancelAnimationFrame(frame);const start=performance.now(),from=audio.volume;
 function step(now){const t=Math.min(1,(now-start)/duration),ease=t*t*(3-2*t);audio.volume=from+(target-from)*ease;if(t<1)frame=requestAnimationFrame(step);else done?.();}
 frame=requestAnimationFrame(step);
}
async function play(fromGesture=false){
 if(userPaused&&!fromGesture)return;
 const token=++revision;cancelAnimationFrame(frame);clearTimeout(loadWatch);
 if(fromGesture)show('loading');
 // If autoplay hangs in buffering on slow mobile / WeChat, reveal the tap-to-play prompt quickly.
 loadWatch=setTimeout(()=>{
  if(token===revision&&desired&&audio.paused&&status!=='playing'){show('blocked');autoArmed=true;}
 },fromGesture?3200:1200);
 if(audio.paused)audio.volume=.025;
 try{
  await audio.play();
  if(token!==revision)return;
  clearTimeout(loadWatch);
  if(!desired||document.hidden){audio.pause();audio.volume=0;return;}
  autoArmed=false;
  show('playing');fade(level,1500);
 }catch(error){
  if(token!==revision)return;
  clearTimeout(loadWatch);
  audio.volume=0;
  show(error.name==='NotAllowedError'?'blocked':'error');
  autoArmed=desired;
 }
}
function enable(){userPaused=false;desired=true;void play(true);}
function disable(){userPaused=true;autoArmed=false;desired=false;revision++;clearTimeout(loadWatch);show('paused');fade(0,450,()=>{if(!desired)audio.pause();});}

button.addEventListener('click',()=>{if(desired&&(status==='playing'||status==='loading'))disable();else enable();});
inviteButton.addEventListener('click',e=>{e.stopPropagation();enable();});

function firstInteraction(event){
 if(!autoArmed||userPaused||event.target.closest?.('#music-toggle,#music-invite')||document.hidden)return;
 if(event.type==='keydown'&&!['Space','Enter','KeyP'].includes(event.code))return;
 enable();
}
// Capture trusted user gestures across iOS Safari, Android, and WeChat WebView.
document.addEventListener('touchstart',firstInteraction,{capture:true,passive:true});
document.addEventListener('pointerdown',event=>{if(event.pointerType!=='touch')firstInteraction(event);},{capture:true,passive:true});
document.addEventListener('click',firstInteraction,{capture:true});
document.addEventListener('keydown',firstInteraction,{capture:true});

// Official WeChat WebView bridge hook: unlocks true automatic music playback on iOS/Android WeChat!
function tryWeChatAutoPlay(){
 if(userPaused||!desired||!audio.paused||document.hidden)return;
 if(window.WeixinJSBridge?.invoke){
  window.WeixinJSBridge.invoke('getNetworkType',{},()=>{if(desired&&!userPaused&&audio.paused)void play(false);});
 }else{
  void play(false);
 }
}
document.addEventListener('WeixinJSBridgeReady',tryWeChatAutoPlay,false);

audio.addEventListener('playing',()=>{clearTimeout(loadWatch);autoArmed=false;if(desired){show('playing');if(audio.volume<level)fade(level,1200);}});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){revision++;clearTimeout(loadWatch);cancelAnimationFrame(frame);audio.pause();audio.volume=0;if(desired)show('suspended');}
 else if(desired&&!userPaused)void play(false);
});
audio.addEventListener('error',()=>{revision++;clearTimeout(loadWatch);cancelAnimationFrame(frame);show('error');autoArmed=true;});

show('blocked');
if(!document.hidden)tryWeChatAutoPlay();

import './music.js';
import { getAmbient } from './ambient.js';
import { prepareStory } from './story-loader.js';

const cover=document.querySelector('#loading'),caption=document.querySelector('#load-note');
const meter=document.querySelector('#load-meter'),percent=document.querySelector('#load-percent');
const retry=document.querySelector('#load-retry');
let progress=0,running=false,moduleReady=false,ratio=0;
function report(value){
 if(Math.floor(value)<=progress)return;
 progress=Math.floor(value);
 meter.style.setProperty('--level',progress+'%');
 meter.setAttribute('aria-valuenow',String(progress));
 percent.textContent=progress+'%';
 if(progress>=90)caption.textContent='即将点亮圣诞夜';
 else if(progress>=36)caption.textContent='正在收集冬夜的星光';
}
function update(){report(3+ratio*71+(moduleReady?16:0));}
async function start(){
 if(running)return;
 running=true;retry.hidden=true;
 caption.textContent='正在为你准备圣诞惊喜';
 update();
 let canRetry=true;
 try{
  const [module,sources]=await Promise.all([
   import('./app.js').then(app=>{moduleReady=true;update();return app;}),
   prepareStory(value=>{ratio=value;update();},()=>{caption.textContent='正在重新连接星空';})
  ]);
  canRetry=false;
  getAmbient();
  document.body.dataset.firstSkyMs=String(Math.round(performance.now()));
  await module.startScene(sources,report);
  cover.classList.add('ready');
  setTimeout(()=>cover.remove(),550);
  document.body.removeAttribute('aria-busy');
  window.clearTimeout(window.openingWatch);
 }catch(error){
  console.warn(error);
  running=false;
  caption.textContent='连接暂时中断，轻触继续';
  retry.hidden=false;
  retry.onclick=canRetry&&moduleReady?start:()=>location.reload();
 }
}
window.addEventListener('online',()=>{if(!retry.hidden&&!running&&retry.isConnected)retry.click();});
start();

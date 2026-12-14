import './music.js';
import { getAmbient } from './ambient.js';
import { loadParticles } from './particle-data.js';
getAmbient();
document.body.dataset.firstSkyMs=String(Math.round(performance.now()));
void loadParticles('portrait-particles').catch(()=>{});
function failed(error){
 console.error(error);document.querySelector('#loading').classList.add('ready');
 const box=document.querySelector('#error');box.hidden=false;
 box.replaceChildren(document.createTextNode('The stars need a little more time. '));
 const retry=document.createElement('button');retry.textContent='Retry';retry.onclick=()=>location.reload();box.appendChild(retry);
}
window.addEventListener('unhandledrejection',event=>{if(document.body.dataset.sceneReady!=='true')failed(event.reason);});
import('./app.js').then(module=>module.startScene()).catch(failed);

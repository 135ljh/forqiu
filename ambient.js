import { createMobileSky } from './sky-background.js';
import { createParticleWishes, createShootingStars } from './wishes.js';
let instance;
export function getAmbient(){
 if(instance)return instance;
 const sky=createMobileSky(),wishes=createParticleWishes(),shootingStars=createShootingStars();
 function frame(){const now=performance.now()/1000;sky.update(now);wishes.update(now);shootingStars.update(now);requestAnimationFrame(frame);}
 frame();instance={wishes,shootingStars};return instance;
}

// Shared CPU/GPU rising helix. A fade at either end hides the reset above her head.
export const ORBIT_FRACTION=.14;
export const ORBIT_RISE_SPEED=.060;
export function orbitTravel(time,seedX){return ((seedX+time*ORBIT_RISE_SPEED)%1+1)%1;}
export function samplePortraitOrbit(time,seedX,seedZ,seedW,out){
 const s=orbitTravel(time,seedX),lane=Math.floor(seedW/ORBIT_FRACTION*3)*2.0943951;
 const a=s*Math.PI*4.2+lane+time*.18,radius=1.19+seedZ*.53+Math.sin(s*Math.PI)*.12;
 out[0]=Math.cos(a)*radius;out[1]=-2.92+s*6.40;out[2]=Math.sin(a)*radius*.62;
 return out;
}
export const portraitOrbitGLSL=`
 float orbitTravel(float time,vec4 seed){return fract(seed.x+time*.060);}
 float orbitFade(float time,vec4 seed){float s=orbitTravel(time,seed);return smoothstep(0.0,.11,s)*(1.0-smoothstep(.89,1.0,s));}
 vec3 portraitOrbit(float time,vec4 seed){
  float s=orbitTravel(time,seed),lane=floor(seed.w/.14*3.0)*2.0943951;
  float a=s*13.194689145+lane+time*.18,radius=1.19+seed.z*.53+sin(s*3.141592654)*.12;
  return vec3(cos(a)*radius,-2.92+s*6.40,sin(a)*radius*.62);
 }
`;

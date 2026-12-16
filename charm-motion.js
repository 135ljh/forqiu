export const BUTTERFLY_START=.74;
export function sampleCharmWing(time,x,y,z,out){
 const a=Math.sin(time*8.4)*.72,dx=x-.22;
 out[0]=.22+dx*Math.cos(a);out[1]=y+Math.sin(time*1.5)*.045;out[2]=z+Math.abs(dx)*Math.sin(a)*.50;
 return out;
}
// Body-sized flight loop in the portrait's local frame; a full circuit takes ~35 s.
export function sampleButterflyFlight(time,x,y,z,out){
 sampleCharmWing(time,x,y,z,out);
 const a=time*.18+.40,bank=Math.sin(a+.5)*.16,c=Math.cos(bank),s=Math.sin(bank);
 const dx=(out[0]-.22)*.62,dy=(out[1]-2.0)*.62;
 out[0]=.17+Math.cos(a)*1.32+dx*c-dy*s;
 out[1]=.55+Math.sin(a)*3.0+dx*s+dy*c;
 out[2]=.25-Math.sin(a)*.70+out[2]*.62;
 return out;
}
export const charmMotionGLSL=`
 vec3 charmWing(float time,vec3 p){
  float a=sin(time*8.4)*.72,dx=p.x-.22;
  return vec3(.22+dx*cos(a),p.y+sin(time*1.5)*.045,p.z+abs(dx)*sin(a)*.50);
 }
 vec3 butterflyFlight(float time,vec3 p){
  vec3 wing=charmWing(time,p);float a=time*.18+.40,bank=sin(a+.5)*.16;
  vec2 q=(wing.xy-vec2(.22,2.0))*.62;
  q=vec2(q.x*cos(bank)-q.y*sin(bank),q.x*sin(bank)+q.y*cos(bank));
  return vec3(.17+cos(a)*1.32+q.x,.55+sin(a)*3.0+q.y,.25-sin(a)*.70+wing.z*.62);
 }
`;

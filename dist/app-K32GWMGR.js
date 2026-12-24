import{a as ll,b as dt,c as cl,d as hl,f as ul}from"./chunk-N3XXERHH.js";var Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gh=0,dl=1,Hh=2;var Wc=1,Wh=2,On=3,ii=0,jt=1,Ot=2;var Rn=0,ei=1,ut=2,fl=3,pl=4,Xh=5,vi=100,qh=101,Yh=102,ml=103,gl=104,Zh=200,Jh=201,$h=202,Kh=203,io=204,so=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,au=214,ou=0,lu=1,cu=2,Ar=3,hu=4,uu=5,du=6,fu=7,Xc=0,pu=1,mu=2,ti=0,Wo=1,Xo=2,qo=3,Bs=4,gu=5,Yo=6;var qc=300,Qi=301,es=302,ro=303,ao=304,aa=306,oo=1e3,Mn=1001,lo=1002,Bt=1003,vl=1004;var Ta=1005;var dn=1006,vu=1007;var Ss=1008;var ni=1009,xu=1010,_u=1011,Zo=1012,Yc=1013,Kn=1014,jn=1015,Sn=1016,Zc=1017,Jc=1018,_i=1020,yu=1021,bn=1023,Mu=1024,bu=1025,yi=1026,ts=1027,Su=1028,$c=1029,Tu=1030,Kc=1031,jc=1033,wa=33776,Aa=33777,Ea=33778,Ca=33779,xl=35840,_l=35841,yl=35842,Ml=35843,Qc=36196,bl=37492,Sl=37496,Tl=37808,wl=37809,Al=37810,El=37811,Cl=37812,Rl=37813,Pl=37814,Ll=37815,Il=37816,Ul=37817,Dl=37818,Nl=37819,Fl=37820,Ol=37821,Ra=36492,Bl=36494,zl=36495,wu=36283,kl=36284,Vl=36285,Gl=36286;var Er=2300,Cr=2301,Pa=2302,Hl=2400,Wl=2401,Xl=2402;var eh=3e3,Mi=3001,Au=3200,Eu=3201,Cu=0,Ru=1,fn="",Lt="srgb",zn="srgb-linear",Jo="display-p3",oa="display-p3-linear",Rr="linear",mt="srgb",Pr="rec709",Lr="p3";var Li=7680;var ql=519,Pu=512,Lu=513,Iu=514,th=515,Uu=516,Du=517,Nu=518,Fu=519,Yl=35044;var Zl="300 es",co=1035,Bn=2e3,Ir=2001,Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jl=1234567,gs=Math.PI/180,Ts=180/Math.PI;function Pi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function $o(i,e){return(i%e+e)%e}function Ou(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bu(i,e,t){return i!==e?(t-i)/(e-i):0}function vs(i,e,t){return(1-t)*i+t*e}function zu(i,e,t,n){return vs(i,e,1-Math.exp(-t*n))}function ku(i,e=1){return e-Math.abs($o(i,e*2)-e)}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wu(i,e){return i+Math.random()*(e-i)}function Xu(i){return i*(.5-Math.random())}function qu(i){i!==void 0&&(Jl=i);let e=Jl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yu(i){return i*gs}function Zu(i){return i*Ts}function ho(i){return(i&i-1)===0&&i!==0}function Ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ur(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $u(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ke={DEG2RAD:gs,RAD2DEG:Ts,generateUUID:Pi,clamp:Ft,euclideanModulo:$o,mapLinear:Ou,inverseLerp:Bu,lerp:vs,damp:zu,pingpong:ku,smoothstep:Vu,smootherstep:Gu,randInt:Hu,randFloat:Wu,randFloatSpread:Xu,seededRandom:qu,degToRad:Yu,radToDeg:Zu,isPowerOfTwo:ho,ceilPowerOfTwo:Ju,floorPowerOfTwo:Ur,setQuaternionFromProperEuler:$u,normalize:Xt,denormalize:Yi},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],v=s[4],S=s[7],E=s[2],w=s[5],C=s[8];return r[0]=o*x+a*b+l*E,r[3]=o*m+a*v+l*w,r[6]=o*f+a*S+l*C,r[1]=c*x+h*b+u*E,r[4]=c*m+h*v+u*w,r[7]=c*f+h*S+u*C,r[2]=d*x+p*b+g*E,r[5]=d*m+p*v+g*w,r[8]=d*f+p*S+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(La.makeScale(e,t)),this}rotate(e){return this.premultiply(La.makeRotation(-e)),this}translate(e,t){return this.premultiply(La.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},La=new st;function nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=ws("canvas");return i.style.display="block",i}var $l={};function xs(i){i in $l||($l[i]=!0,console.warn(i))}var Kl=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),jl=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ks={[zn]:{transfer:Rr,primaries:Pr,toReference:i=>i,fromReference:i=>i},[Lt]:{transfer:mt,primaries:Pr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[oa]:{transfer:Rr,primaries:Lr,toReference:i=>i.applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Kl)},[Jo]:{transfer:mt,primaries:Lr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(jl),fromReference:i=>i.applyMatrix3(Kl).convertLinearToSRGB()}},ju=new Set([zn,oa]),ct={enabled:!0,_workingColorSpace:zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ju.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ks[e].toReference,s=Ks[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ks[i].primaries},getTransfer:function(i){return i===fn?Rr:Ks[i].transfer}};function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ia(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Dr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ii===void 0&&(Ii=ws("canvas")),Ii.width=e.width,Ii.height=e.height;let n=Ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qu=0,Nr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Pi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ua(s[o].image)):r.push(Ua(s[o]))}else r=Ua(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ed=0,sn=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mn,s=Mn,r=dn,o=Ss,a=bn,l=ni,c=i.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Pi(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(xs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Mi?Lt:fn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return xs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Lt?Mi:eh}set encoding(e){xs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Mi?Lt:fn}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=qc;sn.DEFAULT_ANISOTROPY=1;var zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,S=(p+1)/2,E=(f+1)/2,w=(h+d)/4,C=(u+x)/4,H=(g+m)/4;return v>S&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=C/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=H/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=C/r,s=H/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uo=class extends Pn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(xs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Mi?Lt:fn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Nr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fo=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,b=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,f*b);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let S=a*b;if(l=l*m+d*S,c=c*m+p*S,h=h*m+g*S,u=u*m+x*S,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Da.copy(this).projectOnVector(e),this.sub(Da)}reflect(e){return this.sub(Da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new P,Ql=new rn,kn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(e.matrixWorld),this.union(js)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ds),Qs.subVectors(this.max,ds),Ui.subVectors(e.a,ds),Di.subVectors(e.b,ds),Ni.subVectors(e.c,ds),qn.subVectors(Di,Ui),Yn.subVectors(Ni,Di),di.subVectors(Ui,Ni);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-di.z,di.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,di.z,0,-di.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-di.y,di.x,0];return!Na(t,Ui,Di,Ni,Qs)||(t=[1,0,0,0,1,0,0,0,1],!Na(t,Ui,Di,Ni,Qs))?!1:(er.crossVectors(qn,Yn),t=[er.x,er.y,er.z],Na(t,Ui,Di,Ni,Qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,js=new kn,Ui=new P,Di=new P,Ni=new P,qn=new P,Yn=new P,di=new P,ds=new P,Qs=new P,er=new P,fi=new P;function Na(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fi.fromArray(i,r);let a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var td=new kn,fs=new P,Fa=new P,bi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(fs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Fa)),this.expandByPoint(fs.copy(e.center).sub(Fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new P,Oa=new P,tr=new P,Zn=new P,Ba=new P,nr=new P,za=new P,Si=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oa.copy(e).add(t).multiplyScalar(.5),tr.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Oa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tr),a=Zn.dot(this.direction),l=-Zn.dot(tr),c=Zn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oa).addScaledVector(tr,d),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ba.subVectors(t,e),nr.subVectors(n,e),za.crossVectors(Ba,nr);let o=this.direction.dot(za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,e);let l=a*this.direction.dot(nr.crossVectors(Zn,nr));if(l<0)return null;let c=a*this.direction.dot(Ba.cross(Zn));if(c<0||l+c>o)return null;let h=-a*Zn.dot(za);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fi.setFromMatrixColumn(e,0).length(),r=1/Fi.setFromMatrixColumn(e,1).length(),o=1/Fi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Jn.crossVectors(n,tn),Jn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Jn.crossVectors(n,tn)),Jn.normalize(),ir.crossVectors(tn,Jn),s[0]=Jn.x,s[4]=ir.x,s[8]=tn.x,s[1]=Jn.y,s[5]=ir.y,s[9]=tn.y,s[2]=Jn.z,s[6]=ir.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],v=n[7],S=n[11],E=n[15],w=s[0],C=s[4],H=s[8],M=s[12],A=s[1],F=s[5],K=s[9],oe=s[13],D=s[2],V=s[6],O=s[10],j=s[14],G=s[3],Z=s[7],q=s[11],ne=s[15];return r[0]=o*w+a*A+l*D+c*G,r[4]=o*C+a*F+l*V+c*Z,r[8]=o*H+a*K+l*O+c*q,r[12]=o*M+a*oe+l*j+c*ne,r[1]=h*w+u*A+d*D+p*G,r[5]=h*C+u*F+d*V+p*Z,r[9]=h*H+u*K+d*O+p*q,r[13]=h*M+u*oe+d*j+p*ne,r[2]=g*w+x*A+m*D+f*G,r[6]=g*C+x*F+m*V+f*Z,r[10]=g*H+x*K+m*O+f*q,r[14]=g*M+x*oe+m*j+f*ne,r[3]=b*w+v*A+S*D+E*G,r[7]=b*C+v*F+S*V+E*Z,r[11]=b*H+v*K+S*O+E*q,r[15]=b*M+v*oe+S*j+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],b=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,v=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,S=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,E=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,w=t*b+n*v+s*S+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=b*C,e[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*C,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*C,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*C,e[4]=v*C,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*C,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*f-t*l*f)*C,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*p+t*l*p)*C,e[8]=S*C,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*C,e[12]=E*C,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,b=l*c,v=l*h,S=l*u,E=n.x,w=n.y,C=n.z;return s[0]=(1-(x+f))*E,s[1]=(p+S)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(d+f))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+v)*C,s[9]=(m-b)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),a=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],xn.copy(this);let c=1/r,h=1/o,u=1/a;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,t.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(a===Bn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ir)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,p=(n+s)*h,g,x;if(a===Bn)g=(o+r)*u,x=-2*u;else if(a===Ir)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fi=new P,xn=new ht,nd=new P(0,0,0),id=new P(1,1,1),Jn=new P,ir=new P,tn=new P,ec=new ht,tc=new rn,ns=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tc.setFromEuler(this),this.setFromQuaternion(tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sd=0,nc=new P,Oi=new rn,Dn=new ht,sr=new P,ps=new P,rd=new P,ad=new rn,ic=new P(1,0,0),sc=new P(0,1,0),rc=new P(0,0,1),od={type:"added"},ld={type:"removed"},an=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ns,n=new rn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new st}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(ic,e)}rotateY(e){return this.rotateOnAxis(sc,e)}rotateZ(e){return this.rotateOnAxis(rc,e)}translateOnAxis(e,t){return nc.copy(e).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ic,e)}translateY(e){return this.translateOnAxis(sc,e)}translateZ(e){return this.translateOnAxis(rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?sr.copy(e):sr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ps,sr,this.up):Dn.lookAt(sr,ps,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(od)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ld)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new P(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new P,Nn=new P,ka=new P,Fn=new P,Bi=new P,zi=new P,ac=new P,Va=new P,Ga=new P,Ha=new P,rr=!1,Qn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),Nn.subVectors(n,t),ka.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(Nn),l=_n.dot(ka),c=Nn.dot(Nn),h=Nn.dot(ka),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getUV(e,t,n,s,r,o,a,l){return rr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rr=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Nn.subVectors(e,t),_n.cross(Nn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),_n.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return rr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),rr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Bi.subVectors(s,n),zi.subVectors(r,n),Va.subVectors(e,n);let l=Bi.dot(Va),c=zi.dot(Va);if(l<=0&&c<=0)return t.copy(n);Ga.subVectors(e,s);let h=Bi.dot(Ga),u=zi.dot(Ga);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Bi,o);Ha.subVectors(e,r);let p=Bi.dot(Ha),g=zi.dot(Ha);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(zi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ac.subVectors(r,s),a=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(ac,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Bi,o).addScaledVector(zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Wa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=$o(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wa(o,r,e+1/3),this.g=Wa(o,r,e),this.b=Wa(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.fromWorkingColorSpace(Wt.copy(this),e),Math.round(Ft(Wt.r*255,0,255))*65536+Math.round(Ft(Wt.g*255,0,255))*256+Math.round(Ft(Wt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Lt){ct.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(ar);let n=vs($n.h,ar.h,t),s=vs($n.s,ar.s,t),r=vs($n.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Fe;Fe.NAMES=ih;var cd=0,si=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=ei,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=so,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==io&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new P,or=new ce,Ce=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXY(t,or.x,or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Xt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),n=Xt(n,this.array),s=Xt(s,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yl&&(e.usage=this.usage),e}};var Br=class extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends Ce{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Ce{constructor(e,t,n){super(new Float32Array(e),t,n)}};var hd=0,un=new ht,Xa=new an,ki=new P,nn=new kn,ms=new kn,Nt=new P,tt=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?zr:Br)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ms.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(nn.min,ms.min),nn.expandByPoint(Nt),Nt.addVectors(nn.max,ms.max),nn.expandByPoint(Nt)):(nn.expandByPoint(ms.min),nn.expandByPoint(ms.max))}nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Nt.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(e,c),Nt.add(ki)),s=Math.max(s,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new P,h[A]=new P;let u=new P,d=new P,p=new P,g=new ce,x=new ce,m=new ce,f=new P,b=new P;function v(A,F,K){u.fromArray(s,A*3),d.fromArray(s,F*3),p.fromArray(s,K*3),g.fromArray(o,A*2),x.fromArray(o,F*2),m.fromArray(o,K*2),d.sub(u),p.sub(u),x.sub(g),m.sub(g);let oe=1/(x.x*m.y-m.x*x.y);isFinite(oe)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-x.y).multiplyScalar(oe),b.copy(p).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(oe),c[A].add(f),c[F].add(f),c[K].add(f),h[A].add(b),h[F].add(b),h[K].add(b))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let A=0,F=S.length;A<F;++A){let K=S[A],oe=K.start,D=K.count;for(let V=oe,O=oe+D;V<O;V+=3)v(n[V+0],n[V+1],n[V+2])}let E=new P,w=new P,C=new P,H=new P;function M(A){C.fromArray(r,A*3),H.copy(C);let F=c[A];E.copy(F),E.sub(C.multiplyScalar(C.dot(F))).normalize(),w.crossVectors(H,F);let oe=w.dot(h[A])<0?-1:1;l[A*4]=E.x,l[A*4+1]=E.y,l[A*4+2]=E.z,l[A*4+3]=oe}for(let A=0,F=S.length;A<F;++A){let K=S[A],oe=K.start,D=K.count;for(let V=oe,O=oe+D;V<O;V+=3)M(n[V+0]),M(n[V+1]),M(n[V+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oc=new ht,pi=new Si,lr=new bi,lc=new P,Vi=new P,Gi=new P,Hi=new P,qa=new P,cr=new P,hr=new ce,ur=new ce,dr=new ce,cc=new P,hc=new P,uc=new P,fr=new P,pr=new P,St=class extends an{constructor(e=new tt,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(qa.fromBufferAttribute(u,e),o?cr.addScaledVector(qa,h):cr.addScaledVector(qa.sub(t),h))}t.add(cr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(lr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(lr,lc)===null||pi.origin.distanceToSquared(lc)>(e.far-e.near)**2))&&(oc.copy(r).invert(),pi.copy(e.ray).applyMatrix4(oc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,E=v;S<E;S+=3){let w=a.getX(S),C=a.getX(S+1),H=a.getX(S+2);s=mr(this,f,e,n,c,h,u,w,C,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=a.getX(m),v=a.getX(m+1),S=a.getX(m+2);s=mr(this,o,e,n,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,E=v;S<E;S+=3){let w=S,C=S+1,H=S+2;s=mr(this,f,e,n,c,h,u,w,C,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let b=m,v=m+1,S=m+2;s=mr(this,o,e,n,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ud(i,e,t,n,s,r,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ii,a),l===null)return null;pr.copy(a),pr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pr);return c<t.near||c>t.far?null:{distance:c,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Vi),i.getVertexPosition(l,Gi),i.getVertexPosition(c,Hi);let h=ud(i,e,t,n,Vi,Gi,Hi,fr);if(h){s&&(hr.fromBufferAttribute(s,a),ur.fromBufferAttribute(s,l),dr.fromBufferAttribute(s,c),h.uv=Qn.getInterpolation(fr,Vi,Gi,Hi,hr,ur,dr,new ce)),r&&(hr.fromBufferAttribute(r,a),ur.fromBufferAttribute(r,l),dr.fromBufferAttribute(r,c),h.uv1=Qn.getInterpolation(fr,Vi,Gi,Hi,hr,ur,dr,new ce),h.uv2=h.uv1),o&&(cc.fromBufferAttribute(o,a),hc.fromBufferAttribute(o,l),uc.fromBufferAttribute(o,c),h.normal=Qn.getInterpolation(fr,Vi,Gi,Hi,cc,hc,uc,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Qn.getNormal(Vi,Gi,Hi,u.normal),h.face=u}return h}var Jt=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(x,m,f,b,v,S,E,w,C,H,M){let A=S/C,F=E/H,K=S/2,oe=E/2,D=w/2,V=C+1,O=H+1,j=0,G=0,Z=new P;for(let q=0;q<O;q++){let ne=q*F-oe;for(let fe=0;fe<V;fe++){let Y=fe*A-K;Z[x]=Y*b,Z[m]=ne*v,Z[f]=D,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[f]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(fe/C),u.push(1-q/H),j+=1}}for(let q=0;q<H;q++)for(let ne=0;ne<C;ne++){let fe=d+ne+V*q,Y=d+ne+V*(q+1),ee=d+(ne+1)+V*(q+1),me=d+(ne+1)+V*q;l.push(fe,Y,me),l.push(Y,ee,me),G+=6}a.addGroup(p,G,M),p+=G,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=is(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){return i.getRenderTarget()===null?i.outputColorSpace:ct.workingColorSpace}var ai={clone:is,merge:qt},fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=dd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yt=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wi=-90,Xi=1,po=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Yt(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let o=new Yt(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let l=new Yt(Wi,Xi,e,t);l.layers=this.layers,this.add(l);let c=new Yt(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vr=class extends sn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qi,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mo=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(xs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Mi?Lt:fn),this.texture=new Vr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jt(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Rn});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===Ss&&(t.minFilter=dn),new po(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ya=new P,md=new P,gd=new st,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ya.subVectors(n,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ya),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gd.getNormalMatrix(e),s=this.coplanarPoint(Ya).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new bi,gr=new P,Gr=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],v=s[14],S=s[15];if(n[0].setComponents(l-r,d-c,m-p,S-f).normalize(),n[1].setComponents(l+r,d+c,m+p,S+f).normalize(),n[2].setComponents(l+o,d+h,m+g,S+b).normalize(),n[3].setComponents(l-o,d-h,m-g,S-b).normalize(),n[4].setComponents(l-a,d-u,m-x,S-v).normalize(),t===Bn)n[5].setComponents(l+a,d+u,m+x,S+v).normalize();else if(t===Ir)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gr.x=s.normal.x>0?e.max.x:e.min.x,gr.y=s.normal.y>0?e.max.y:e.min.y,gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vd(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),p.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let f=g[x];t?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(t?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Vn=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let b=f*d-o;for(let v=0;v<c;v++){let S=v*u-r;g.push(S,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let v=b+c*f,S=b+c*(f+1),E=b+1+c*(f+1),w=b+1+c*f;p.push(v,S,w),p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,wd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Id=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Hd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$d=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,of=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,df=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_f=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,wf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Rf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Df=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Of=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ip=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,wp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Ap=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ip=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Np=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Op=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Hp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Yp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Zp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$p=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:xd,alphahash_pars_fragment:_d,alphamap_fragment:yd,alphamap_pars_fragment:Md,alphatest_fragment:bd,alphatest_pars_fragment:Sd,aomap_fragment:Td,aomap_pars_fragment:wd,batching_pars_vertex:Ad,batching_vertex:Ed,begin_vertex:Cd,beginnormal_vertex:Rd,bsdfs:Pd,iridescence_fragment:Ld,bumpmap_pars_fragment:Id,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Fd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:zd,color_vertex:kd,common:Vd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Yd,colorspace_fragment:Zd,colorspace_pars_fragment:Jd,envmap_fragment:$d,envmap_common_pars_fragment:Kd,envmap_pars_fragment:jd,envmap_pars_vertex:Qd,envmap_physical_pars_fragment:df,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:af,lightmap_fragment:of,lightmap_pars_fragment:lf,lights_lambert_fragment:cf,lights_lambert_pars_fragment:hf,lights_pars_begin:uf,lights_toon_fragment:ff,lights_toon_pars_fragment:pf,lights_phong_fragment:mf,lights_phong_pars_fragment:gf,lights_physical_fragment:vf,lights_physical_pars_fragment:xf,lights_fragment_begin:_f,lights_fragment_maps:yf,lights_fragment_end:Mf,logdepthbuf_fragment:bf,logdepthbuf_pars_fragment:Sf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:wf,map_fragment:Af,map_pars_fragment:Ef,map_particle_fragment:Cf,map_particle_pars_fragment:Rf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:Lf,morphcolor_vertex:If,morphnormal_vertex:Uf,morphtarget_pars_vertex:Df,morphtarget_vertex:Nf,normal_fragment_begin:Ff,normal_fragment_maps:Of,normal_pars_fragment:Bf,normal_pars_vertex:zf,normal_vertex:kf,normalmap_pars_fragment:Vf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Hf,clearcoat_pars_fragment:Wf,iridescence_pars_fragment:Xf,opaque_fragment:qf,packing:Yf,premultiplied_alpha_fragment:Zf,project_vertex:Jf,dithering_fragment:$f,dithering_pars_fragment:Kf,roughnessmap_fragment:jf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:ep,shadowmap_pars_vertex:tp,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:ap,skinnormal_vertex:op,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:dp,transmission_pars_fragment:fp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:vp,background_vert:xp,background_frag:_p,backgroundCube_vert:yp,backgroundCube_frag:Mp,cube_vert:bp,cube_frag:Sp,depth_vert:Tp,depth_frag:wp,distanceRGBA_vert:Ap,distanceRGBA_frag:Ep,equirect_vert:Cp,equirect_frag:Rp,linedashed_vert:Pp,linedashed_frag:Lp,meshbasic_vert:Ip,meshbasic_frag:Up,meshlambert_vert:Dp,meshlambert_frag:Np,meshmatcap_vert:Fp,meshmatcap_frag:Op,meshnormal_vert:Bp,meshnormal_frag:zp,meshphong_vert:kp,meshphong_frag:Vp,meshphysical_vert:Gp,meshphysical_frag:Hp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:qp,points_frag:Yp,shadow_vert:Zp,shadow_frag:Jp,sprite_vert:$p,sprite_frag:Kp},Ae={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Cn={basic:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:qt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:qt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:qt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Fe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:qt([Ae.points,Ae.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:qt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:qt([Ae.common,Ae.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:qt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:qt([Ae.sprite,Ae.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:qt([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:qt([Ae.lights,Ae.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Cn.physical={uniforms:qt([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var vr={r:0,b:0,g:0};function jp(i,e,t,n,s,r,o){let a=new Fe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(m,f){let b=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===aa)?(h===void 0&&(h=new St(new Jt(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:is(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new St(new Vn(2,2),new je({name:"BackgroundMaterial",uniforms:is(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,f){m.getRGB(vr,sh(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),l=f,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function Qp(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(D,V,O,j,G){let Z=!1;if(o){let q=x(j,O,V);c!==q&&(c=q,p(c.object)),Z=f(D,j,O,G),Z&&b(D,j,O,G)}else{let q=V.wireframe===!0;(c.geometry!==j.id||c.program!==O.id||c.wireframe!==q)&&(c.geometry=j.id,c.program=O.id,c.wireframe=q,Z=!0)}G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,H(D,V,O,j),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function x(D,V,O){let j=O.wireframe===!0,G=a[D.id];G===void 0&&(G={},a[D.id]=G);let Z=G[V.id];Z===void 0&&(Z={},G[V.id]=Z);let q=Z[j];return q===void 0&&(q=m(d()),Z[j]=q),q}function m(D){let V=[],O=[],j=[];for(let G=0;G<s;G++)V[G]=0,O[G]=0,j[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:j,object:D,attributes:{},index:null}}function f(D,V,O,j){let G=c.attributes,Z=V.attributes,q=0,ne=O.getAttributes();for(let fe in ne)if(ne[fe].location>=0){let ee=G[fe],me=Z[fe];if(me===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(me=D.instanceColor)),ee===void 0||ee.attribute!==me||me&&ee.data!==me.data)return!0;q++}return c.attributesNum!==q||c.index!==j}function b(D,V,O,j){let G={},Z=V.attributes,q=0,ne=O.getAttributes();for(let fe in ne)if(ne[fe].location>=0){let ee=Z[fe];ee===void 0&&(fe==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),fe==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));let me={};me.attribute=ee,ee&&ee.data&&(me.data=ee.data),G[fe]=me,q++}c.attributes=G,c.attributesNum=q,c.index=j}function v(){let D=c.newAttributes;for(let V=0,O=D.length;V<O;V++)D[V]=0}function S(D){E(D,0)}function E(D,V){let O=c.newAttributes,j=c.enabledAttributes,G=c.attributeDivisors;O[D]=1,j[D]===0&&(i.enableVertexAttribArray(D),j[D]=1),G[D]!==V&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,V),G[D]=V)}function w(){let D=c.newAttributes,V=c.enabledAttributes;for(let O=0,j=V.length;O<j;O++)V[O]!==D[O]&&(i.disableVertexAttribArray(O),V[O]=0)}function C(D,V,O,j,G,Z,q){q===!0?i.vertexAttribIPointer(D,V,O,G,Z):i.vertexAttribPointer(D,V,O,j,G,Z)}function H(D,V,O,j){if(n.isWebGL2===!1&&(D.isInstancedMesh||j.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let G=j.attributes,Z=O.getAttributes(),q=V.defaultAttributeValues;for(let ne in Z){let fe=Z[ne];if(fe.location>=0){let Y=G[ne];if(Y===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let ee=Y.normalized,me=Y.itemSize,we=t.get(Y);if(we===void 0)continue;let ge=we.buffer,Ue=we.type,ze=we.bytesPerElement,Ie=n.isWebGL2===!0&&(Ue===i.INT||Ue===i.UNSIGNED_INT||Y.gpuType===Yc);if(Y.isInterleavedBufferAttribute){let ve=Y.data,L=ve.stride,_e=Y.offset;if(ve.isInstancedInterleavedBuffer){for(let te=0;te<fe.locationSize;te++)E(fe.location+te,ve.meshPerAttribute);D.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let te=0;te<fe.locationSize;te++)S(fe.location+te);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let te=0;te<fe.locationSize;te++)C(fe.location+te,me/fe.locationSize,Ue,ee,L*ze,(_e+me/fe.locationSize*te)*ze,Ie)}else{if(Y.isInstancedBufferAttribute){for(let ve=0;ve<fe.locationSize;ve++)E(fe.location+ve,Y.meshPerAttribute);D.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ve=0;ve<fe.locationSize;ve++)S(fe.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ve=0;ve<fe.locationSize;ve++)C(fe.location+ve,me/fe.locationSize,Ue,ee,me*ze,me/fe.locationSize*ve*ze,Ie)}}else if(q!==void 0){let ee=q[ne];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(fe.location,ee);break;case 3:i.vertexAttrib3fv(fe.location,ee);break;case 4:i.vertexAttrib4fv(fe.location,ee);break;default:i.vertexAttrib1fv(fe.location,ee)}}}}w()}function M(){K();for(let D in a){let V=a[D];for(let O in V){let j=V[O];for(let G in j)g(j[G].object),delete j[G];delete V[O]}delete a[D]}}function A(D){if(a[D.id]===void 0)return;let V=a[D.id];for(let O in V){let j=V[O];for(let G in j)g(j[G].object),delete j[G];delete V[O]}delete a[D.id]}function F(D){for(let V in a){let O=a[V];if(O[D.id]===void 0)continue;let j=O[D.id];for(let G in j)g(j[G].object),delete j[G];delete O[D.id]}}function K(){oe(),h=!0,c!==l&&(c=l,p(c.object))}function oe(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:K,resetDefaultState:oe,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:S,disableUnusedAttributes:w}}function em(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,g;if(s)p=i,g="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function tm(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,S=o||e.has("OES_texture_float"),E=v&&S,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:E,maxSamples:w}}function nm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,v=b*4,S=f.clippingState||null;l.value=S,S=h(g,d,v,p);for(let E=0;E!==v;++E)S[E]=t[E];f.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,S=p;v!==x;++v,S+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function im(i){let e=new WeakMap;function t(o,a){return a===ro?o.mapping=Qi:a===ao&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ro||a===ao)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new mo(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var As=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zi=4,dc=[.125,.215,.35,.446,.526,.582],xi=20,Za=new As,fc=new Fe,Ja=null,$a=0,Ka=0,gi=(1+Math.sqrt(5))/2,qi=1/gi,pc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,gi,qi),new P(0,gi,-qi),new P(qi,0,gi),new P(-qi,0,gi),new P(gi,qi,0),new P(-gi,qi,0)],Hr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ja,$a,Ka),e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ja=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Sn,format:bn,colorSpace:zn,depthBuffer:!1},s=mc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sm(r)),this._blurMaterial=rm(r,e,t)}return s}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,Za)}_sceneToCubeUV(e,t,n,s){let a=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(fc),h.toneMapping=ti,h.autoClear=!1;let p=new ri({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new St(new Jt,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(fc),x=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):b===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let v=this._cubeSize;xr(s,b*v,f>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Qi||e.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Za)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=pc[(s-1)%pc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new St(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):xi;m>xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xi}`);let f=[],b=0;for(let C=0;C<xi;++C){let H=C/x,M=Math.exp(-H*H/2);f.push(M),C===0?b+=M:C<m&&(b+=2*M)}for(let C=0;C<f.length;C++)f[C]=f[C]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let S=this._sizeLods[s],E=3*S*(s>v-Zi?s-v+Zi:0),w=4*(this._cubeSize-S);xr(t,E,w,3*S,2*S),l.setRenderTarget(t),l.render(u,Za)}};function sm(i){let e=[],t=[],n=[],s=i,r=i-Zi+1+dc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Zi?l=dc[o-i+Zi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),v=new Float32Array(m*g*p),S=new Float32Array(f*g*p);for(let w=0;w<p;w++){let C=w%3*2/3-1,H=w>2?0:-1,M=[C,H,0,C+2/3,H,0,C+2/3,H+1,0,C,H,0,C+2/3,H+1,0,C,H+1,0];b.set(M,x*g*w),v.set(d,m*g*w);let A=[w,w,w,w,w,w];S.set(A,f*g*w)}let E=new tt;E.setAttribute("position",new Ce(b,x)),E.setAttribute("uv",new Ce(v,m)),E.setAttribute("faceIndex",new Ce(S,f)),e.push(E),s>Zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function mc(i,e,t){let n=new Zt(i,e,t);return n.texture.mapping=aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function rm(i,e,t){let n=new Float32Array(xi),s=new P(0,1,0);return new je({name:"SphericalGaussianBlur",defines:{n:xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function gc(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function vc(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Rn,depthTest:!1,depthWrite:!1})}function Ko(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function am(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ro||l===ao,h=l===Qi||l===es;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Hr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Hr(i));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function om(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lm(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let v=0,S=b.length;v<S;v+=3){let E=b[v+0],w=b[v+1],C=b[v+2];d.push(E,w,w,C,C,E)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,S=b.length/3-1;v<S;v+=3){let E=v+0,w=v+1,C=v+2;d.push(E,w,w,C,C,E)}}else return;let m=new(nh(d)?zr:Br)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function cm(i,e,t,n){let s=n.isWebGL2,r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,g){i.drawElements(r,g,a,p*l),t.update(g,r,1)}function u(p,g,x){if(x===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,g,a,p*l,x),t.update(g,r,x)}function d(p,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<x;f++)this.render(p[f]/l,g[f]);else{m.multiDrawElementsWEBGL(r,g,0,a,p,0,x);let f=0;for(let b=0;b<x;b++)f+=g[b];t.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function hm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function um(i,e){return i[0]-e[0]}function dm(i,e){return Math.abs(e[1])-Math.abs(i[1])}function fm(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new zt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,x=r.get(h);if(x===void 0||x.count!==g){let D=function(){K.dispose(),r.delete(h),h.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let b=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],H=0;b===!0&&(H=1),v===!0&&(H=2),S===!0&&(H=3);let M=h.attributes.position.count*H,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let F=new Float32Array(M*A*4*g),K=new Fr(F,M,A,g);K.type=jn,K.needsUpdate=!0;let oe=H*4;for(let V=0;V<g;V++){let O=E[V],j=w[V],G=C[V],Z=M*A*4*V;for(let q=0;q<O.count;q++){let ne=q*oe;b===!0&&(o.fromBufferAttribute(O,q),F[Z+ne+0]=o.x,F[Z+ne+1]=o.y,F[Z+ne+2]=o.z,F[Z+ne+3]=0),v===!0&&(o.fromBufferAttribute(j,q),F[Z+ne+4]=o.x,F[Z+ne+5]=o.y,F[Z+ne+6]=o.z,F[Z+ne+7]=0),S===!0&&(o.fromBufferAttribute(G,q),F[Z+ne+8]=o.x,F[Z+ne+9]=o.y,F[Z+ne+10]=o.z,F[Z+ne+11]=G.itemSize===4?o.w:1)}}x={count:g,texture:K,size:new ce(M,A)},r.set(h,x),h.addEventListener("dispose",D)}let m=0;for(let b=0;b<d.length;b++)m+=d[b];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let p=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==p){g=[];for(let v=0;v<p;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<p;v++){let S=g[v];S[0]=v,S[1]=d[v]}g.sort(dm);for(let v=0;v<8;v++)v<p&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(um);let x=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let S=a[v],E=S[0],w=S[1];E!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+v)!==x[E]&&h.setAttribute("morphTarget"+v,x[E]),m&&h.getAttribute("morphNormal"+v)!==m[E]&&h.setAttribute("morphNormal"+v,m[E]),s[v]=w,f+=w):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let b=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",b),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function pm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Wr=class extends sn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:yi,h!==yi&&h!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===yi&&(n=Kn),n===void 0&&h===ts&&(n=_i),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ah=new sn,oh=new Wr(1,1);oh.compareFunction=th;var lh=new Fr,ch=new fo,hh=new Vr,xc=[],_c=[],yc=new Float32Array(16),Mc=new Float32Array(9),bc=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xc[s];if(r===void 0&&(r=new Float32Array(s),xc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function la(i,e){let t=_c[e];t===void 0&&(t=new Int32Array(e),_c[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function _m(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Ut(t,n))return;bc.set(n),i.uniformMatrix2fv(this.addr,!1,bc),Dt(t,n)}}function ym(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Ut(t,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Dt(t,n)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Ut(t,n))return;yc.set(n),i.uniformMatrix4fv(this.addr,!1,yc),Dt(t,n)}}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?oh:ah;t.setTexture2D(e||r,s)}function Lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ch,s)}function Im(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hh,s)}function Um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lh,s)}function Dm(i){switch(i){case 5126:return mm;case 35664:return gm;case 35665:return vm;case 35666:return xm;case 35674:return _m;case 35675:return ym;case 35676:return Mm;case 5124:case 35670:return bm;case 35667:case 35671:return Sm;case 35668:case 35672:return Tm;case 35669:case 35673:return wm;case 5125:return Am;case 36294:return Em;case 36295:return Cm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Um}}function Nm(i,e){i.uniform1fv(this.addr,e)}function Fm(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function Om(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Bm(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function zm(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function km(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Vm(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gm(i,e){i.uniform1iv(this.addr,e)}function Hm(i,e){i.uniform2iv(this.addr,e)}function Wm(i,e){i.uniform3iv(this.addr,e)}function Xm(i,e){i.uniform4iv(this.addr,e)}function qm(i,e){i.uniform1uiv(this.addr,e)}function Ym(i,e){i.uniform2uiv(this.addr,e)}function Zm(i,e){i.uniform3uiv(this.addr,e)}function Jm(i,e){i.uniform4uiv(this.addr,e)}function $m(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ah,r[o])}function Km(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ch,r[o])}function jm(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hh,r[o])}function Qm(i,e,t){let n=this.cache,s=e.length,r=la(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||lh,r[o])}function eg(i){switch(i){case 5126:return Nm;case 35664:return Fm;case 35665:return Om;case 35666:return Bm;case 35674:return zm;case 35675:return km;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Hm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return qm;case 36294:return Ym;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Qm}}var go=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dm(t.type)}},vo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=eg(t.type)}},xo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ja=/(\w+)(\])?(\[|\.)?/g;function Sc(i,e){i.seq.push(e),i.map[e.id]=e}function tg(i,e,t){let n=i.name,s=n.length;for(ja.lastIndex=0;;){let r=ja.exec(n),o=ja.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sc(t,c===void 0?new go(a,i,e):new vo(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new xo(a),Sc(t,u)),t=u}}}var ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);tg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ng=37297,ig=0;function sg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function rg(i){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(i),n;switch(e===t?n="":e===Lr&&t===Pr?n="LinearDisplayP3ToLinearSRGB":e===Pr&&t===Lr&&(n="LinearSRGBToLinearDisplayP3"),i){case zn:case oa:return[n,"LinearTransferOETF"];case Lt:case Jo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function wc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+sg(i.getShaderSource(e),o)}else return s}function ag(i,e){let t=rg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function og(i,e){let t;switch(e){case Wo:t="Linear";break;case Xo:t="Reinhard";break;case qo:t="OptimizedCineon";break;case Bs:t="ACESFilmic";break;case Yo:t="AgX";break;case gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function lg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ji).join(`
`)}function cg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ji).join(`
`)}function hg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ug(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ji(i){return i!==""}function Ac(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _o(i){return i.replace(dg,pg)}var fg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function pg(i,e){let t=et[e];if(t===void 0){let n=fg.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _o(t)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(i){return i.replace(mg,gg)}function gg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function xg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case es:e="ENVMAP_TYPE_CUBE";break;case aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _g(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case es:e="ENVMAP_MODE_REFRACTION";break}return e}function yg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case pu:e="ENVMAP_BLENDING_MIX";break;case mu:e="ENVMAP_BLENDING_ADD";break}return e}function Mg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=vg(t),c=xg(t),h=_g(t),u=yg(t),d=Mg(t),p=t.isWebGL2?"":lg(t),g=cg(t),x=hg(r),m=s.createProgram(),f,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ji).join(`
`),f.length>0&&(f+=`
`),b=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ji).join(`
`),b.length>0&&(b+=`
`)):(f=[Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),b=[p,Rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?et.tonemapping_pars_fragment:"",t.toneMapping!==ti?og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,ag("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),o=_o(o),o=Ac(o,t),o=Ec(o,t),a=_o(a),a=Ac(a,t),a=Ec(a,t),o=Cc(o),a=Cc(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let S=v+f+o,E=v+b+a,w=Tc(s,s.VERTEX_SHADER,S),C=Tc(s,s.FRAGMENT_SHADER,E);s.attachShader(m,w),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function H(K){if(i.debug.checkShaderErrors){let oe=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(w).trim(),V=s.getShaderInfoLog(C).trim(),O=!0,j=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,C);else{let G=wc(s,w,"vertex"),Z=wc(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+oe+`
`+G+`
`+Z)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(D===""||V==="")&&(j=!1);j&&(K.diagnostics={runnable:O,programLog:oe,vertexShader:{log:D,prefix:f},fragmentShader:{log:V,prefix:b}})}s.deleteShader(w),s.deleteShader(C),M=new ji(s,m),A=ug(s,m)}let M;this.getUniforms=function(){return M===void 0&&H(this),M};let A;this.getAttributes=function(){return A===void 0&&H(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,ng)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ig++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=C,this}var Sg=0,yo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mo(e),t.set(e,n)),n}},Mo=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Tg(i,e,t,n,s,r,o){let a=new Or,l=new yo,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function m(M,A,F,K,oe){let D=K.fog,V=oe.geometry,O=M.isMeshStandardMaterial?K.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),G=j&&j.mapping===aa?j.image.height:null,Z=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let q=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=q!==void 0?q.length:0,fe=0;V.morphAttributes.position!==void 0&&(fe=1),V.morphAttributes.normal!==void 0&&(fe=2),V.morphAttributes.color!==void 0&&(fe=3);let Y,ee,me,we;if(Z){let Et=Cn[Z];Y=Et.vertexShader,ee=Et.fragmentShader}else Y=M.vertexShader,ee=M.fragmentShader,l.update(M),me=l.getVertexShaderID(M),we=l.getFragmentShaderID(M);let ge=i.getRenderTarget(),Ue=oe.isInstancedMesh===!0,ze=oe.isBatchedMesh===!0,Ie=!!M.map,ve=!!M.matcap,L=!!j,_e=!!M.aoMap,te=!!M.lightMap,ae=!!M.bumpMap,W=!!M.normalMap,ye=!!M.displacementMap,ue=!!M.emissiveMap,y=!!M.metalnessMap,_=!!M.roughnessMap,B=M.anisotropy>0,U=M.clearcoat>0,z=M.iridescence>0,N=M.sheen>0,pe=M.transmission>0,se=B&&!!M.anisotropyMap,de=U&&!!M.clearcoatMap,he=U&&!!M.clearcoatNormalMap,Re=U&&!!M.clearcoatRoughnessMap,ie=z&&!!M.iridescenceMap,Oe=z&&!!M.iridescenceThicknessMap,R=N&&!!M.sheenColorMap,re=N&&!!M.sheenRoughnessMap,xe=!!M.specularMap,le=!!M.specularColorMap,Pe=!!M.specularIntensityMap,ke=pe&&!!M.transmissionMap,He=pe&&!!M.thicknessMap,Je=!!M.gradientMap,Se=!!M.alphaMap,I=M.alphaTest>0,Me=!!M.alphaHash,be=!!M.extensions,Ve=!!V.attributes.uv1,Ee=!!V.attributes.uv2,nt=!!V.attributes.uv3,rt=ti;return M.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(rt=i.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:Y,fragmentShader:ee,defines:M.defines,customVertexShaderID:me,customFragmentShaderID:we,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ze,instancing:Ue,instancingColor:Ue&&oe.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:zn,map:Ie,matcap:ve,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:G,aoMap:_e,lightMap:te,bumpMap:ae,normalMap:W,displacementMap:d&&ye,emissiveMap:ue,normalMapObjectSpace:W&&M.normalMapType===Ru,normalMapTangentSpace:W&&M.normalMapType===Cu,metalnessMap:y,roughnessMap:_,anisotropy:B,anisotropyMap:se,clearcoat:U,clearcoatMap:de,clearcoatNormalMap:he,clearcoatRoughnessMap:Re,iridescence:z,iridescenceMap:ie,iridescenceThicknessMap:Oe,sheen:N,sheenColorMap:R,sheenRoughnessMap:re,specularMap:xe,specularColorMap:le,specularIntensityMap:Pe,transmission:pe,transmissionMap:ke,thicknessMap:He,gradientMap:Je,opaque:M.transparent===!1&&M.blending===ei,alphaMap:Se,alphaTest:I,alphaHash:Me,combine:M.combine,mapUv:Ie&&x(M.map.channel),aoMapUv:_e&&x(M.aoMap.channel),lightMapUv:te&&x(M.lightMap.channel),bumpMapUv:ae&&x(M.bumpMap.channel),normalMapUv:W&&x(M.normalMap.channel),displacementMapUv:ye&&x(M.displacementMap.channel),emissiveMapUv:ue&&x(M.emissiveMap.channel),metalnessMapUv:y&&x(M.metalnessMap.channel),roughnessMapUv:_&&x(M.roughnessMap.channel),anisotropyMapUv:se&&x(M.anisotropyMap.channel),clearcoatMapUv:de&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:R&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:re&&x(M.sheenRoughnessMap.channel),specularMapUv:xe&&x(M.specularMap.channel),specularColorMapUv:le&&x(M.specularColorMap.channel),specularIntensityMapUv:Pe&&x(M.specularIntensityMap.channel),transmissionMapUv:ke&&x(M.transmissionMap.channel),thicknessMapUv:He&&x(M.thicknessMap.channel),alphaMapUv:Se&&x(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(W||B),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,vertexUv1s:Ve,vertexUv2s:Ee,vertexUv3s:nt,pointsUvs:oe.isPoints===!0&&!!V.attributes.uv&&(Ie||Se),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:oe.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:fe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ot,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:be&&M.extensions.derivatives===!0,extensionFragDepth:be&&M.extensions.fragDepth===!0,extensionDrawBuffers:be&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:be&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:be&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)A.push(F),A.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(b(A,M),v(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function b(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function v(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function S(M){let A=g[M.type],F;if(A){let K=Cn[A];F=ai.clone(K.uniforms)}else F=M.uniforms;return F}function E(M,A){let F;for(let K=0,oe=c.length;K<oe;K++){let D=c[K];if(D.cacheKey===A){F=D,++F.usedTimes;break}}return F===void 0&&(F=new bg(i,A,M,r),c.push(F)),F}function w(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),M.destroy()}}function C(M){l.remove(M)}function H(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:S,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:H}}function wg(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Pc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Ag),n.length>1&&n.sort(d||Pc),s.length>1&&s.sort(d||Pc)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Eg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Lc,i.set(n,[o])):s>=r.length?(o=new Lc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Fe};break;case"SpotLight":t={position:new P,direction:new P,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Pg=0;function Lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ig(i,e){let t=new Cg,n=Rg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,o=new ht,a=new ht;function l(h,u){let d=0,p=0,g=0;for(let K=0;K<9;K++)s.probe[K].set(0,0,0);let x=0,m=0,f=0,b=0,v=0,S=0,E=0,w=0,C=0,H=0,M=0;h.sort(Lg);let A=u===!0?Math.PI:1;for(let K=0,oe=h.length;K<oe;K++){let D=h[K],V=D.color,O=D.intensity,j=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=V.r*O*A,p+=V.g*O*A,g+=V.b*O*A;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(D.sh.coefficients[Z],O);M++}else if(D.isDirectionalLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity*A),D.castShadow){let q=D.shadow,ne=n.get(D);ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,s.directionalShadow[x]=ne,s.directionalShadowMap[x]=G,s.directionalShadowMatrix[x]=D.shadow.matrix,S++}s.directional[x]=Z,x++}else if(D.isSpotLight){let Z=t.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(V).multiplyScalar(O*A),Z.distance=j,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,s.spot[f]=Z;let q=D.shadow;if(D.map&&(s.spotLightMap[C]=D.map,C++,q.updateMatrices(D),D.castShadow&&H++),s.spotLightMatrix[f]=q.matrix,D.castShadow){let ne=n.get(D);ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,s.spotShadow[f]=ne,s.spotShadowMap[f]=G,w++}f++}else if(D.isRectAreaLight){let Z=t.get(D);Z.color.copy(V).multiplyScalar(O),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),s.rectArea[b]=Z,b++}else if(D.isPointLight){let Z=t.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity*A),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let q=D.shadow,ne=n.get(D);ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,s.pointShadow[m]=ne,s.pointShadowMap[m]=G,s.pointShadowMatrix[m]=D.shadow.matrix,E++}s.point[m]=Z,m++}else if(D.isHemisphereLight){let Z=t.get(D);Z.skyColor.copy(D.color).multiplyScalar(O*A),Z.groundColor.copy(D.groundColor).multiplyScalar(O*A),s.hemi[v]=Z,v++}}b>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=g;let F=s.hash;(F.directionalLength!==x||F.pointLength!==m||F.spotLength!==f||F.rectAreaLength!==b||F.hemiLength!==v||F.numDirectionalShadows!==S||F.numPointShadows!==E||F.numSpotShadows!==w||F.numSpotMaps!==C||F.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=b,s.point.length=m,s.hemi.length=v,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=E,s.pointShadowMap.length=E,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=E,s.spotLightMatrix.length=w+C-H,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=H,s.numLightProbes=M,F.directionalLength=x,F.pointLength=m,F.spotLength=f,F.rectAreaLength=b,F.hemiLength=v,F.numDirectionalShadows=S,F.numPointShadows=E,F.numSpotShadows=w,F.numSpotMaps=C,F.numLightProbes=M,s.version=Pg++)}function c(h,u){let d=0,p=0,g=0,x=0,m=0,f=u.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let S=h[b];if(S.isDirectionalLight){let E=s.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(S.isSpotLight){let E=s.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let E=s.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),a.identity(),o.copy(S.matrixWorld),o.premultiply(f),a.extractRotation(o),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=s.point[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let E=s.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:l,setupView:c,state:s}}function Ic(i,e){let t=new Ig(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ug(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Ic(i,e),t.set(r,[l])):o>=a.length?(l=new Ic(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var bo=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fg(i,e,t){let n=new Gr,s=new ce,r=new ce,o=new zt,a=new bo({depthPacking:Eu}),l=new So,c={},h=t.maxTextureSize,u={[ii]:jt,[jt]:ii,[Ot]:Ot},d=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Dg,fragmentShader:Ng}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let f=this.type;this.render=function(w,C,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Rn),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let oe=f!==On&&this.type===On,D=f===On&&this.type!==On;for(let V=0,O=w.length;V<O;V++){let j=w[V],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();if(s.multiply(Z),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y)),G.map===null||oe===!0||D===!0){let ne=this.type!==On?{minFilter:Bt,magFilter:Bt}:{};G.map!==null&&G.map.dispose(),G.map=new Zt(s.x,s.y,ne),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let q=G.getViewportCount();for(let ne=0;ne<q;ne++){let fe=G.getViewport(ne);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),K.viewport(o),G.updateMatrices(j,ne),n=G.getFrustum(),S(C,H,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===On&&b(G,H),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,A,F)};function b(w,C){let H=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Zt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(C,null,H,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(C,null,H,p,x,null)}function v(w,C,H,M){let A=null,F=H.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)A=F;else if(A=H.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let K=A.uuid,oe=C.uuid,D=c[K];D===void 0&&(D={},c[K]=D);let V=D[oe];V===void 0&&(V=A.clone(),D[oe]=V,C.addEventListener("dispose",E)),A=V}if(A.visible=C.visible,A.wireframe=C.wireframe,M===On?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:u[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,H.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let K=i.properties.get(A);K.light=H}return A}function S(w,C,H,M,A){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===On)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld);let oe=e.update(w),D=w.material;if(Array.isArray(D)){let V=oe.groups;for(let O=0,j=V.length;O<j;O++){let G=V[O],Z=D[G.materialIndex];if(Z&&Z.visible){let q=v(w,Z,M,A);w.onBeforeShadow(i,w,C,H,oe,q,G),i.renderBufferDirect(H,null,oe,q,w,G),w.onAfterShadow(i,w,C,H,oe,q,G)}}}else if(D.visible){let V=v(w,D,M,A);w.onBeforeShadow(i,w,C,H,oe,V,null),i.renderBufferDirect(H,null,oe,V,w,null),w.onAfterShadow(i,w,C,H,oe,V,null)}}let K=w.children;for(let oe=0,D=K.length;oe<D;oe++)S(K[oe],C,H,M,A)}function E(w){w.target.removeEventListener("dispose",E);for(let H in c){let M=c[H],A=w.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function Og(i,e,t){let n=t.isWebGL2;function s(){let I=!1,Me=new zt,be=null,Ve=new zt(0,0,0,0);return{setMask:function(Ee){be!==Ee&&!I&&(i.colorMask(Ee,Ee,Ee,Ee),be=Ee)},setLocked:function(Ee){I=Ee},setClear:function(Ee,nt,rt,xt,Et){Et===!0&&(Ee*=xt,nt*=xt,rt*=xt),Me.set(Ee,nt,rt,xt),Ve.equals(Me)===!1&&(i.clearColor(Ee,nt,rt,xt),Ve.copy(Me))},reset:function(){I=!1,be=null,Ve.set(-1,0,0,0)}}}function r(){let I=!1,Me=null,be=null,Ve=null;return{setTest:function(Ee){Ee?ze(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Ee){Me!==Ee&&!I&&(i.depthMask(Ee),Me=Ee)},setFunc:function(Ee){if(be!==Ee){switch(Ee){case ou:i.depthFunc(i.NEVER);break;case lu:i.depthFunc(i.ALWAYS);break;case cu:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case hu:i.depthFunc(i.EQUAL);break;case uu:i.depthFunc(i.GEQUAL);break;case du:i.depthFunc(i.GREATER);break;case fu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ee}},setLocked:function(Ee){I=Ee},setClear:function(Ee){Ve!==Ee&&(i.clearDepth(Ee),Ve=Ee)},reset:function(){I=!1,Me=null,be=null,Ve=null}}}function o(){let I=!1,Me=null,be=null,Ve=null,Ee=null,nt=null,rt=null,xt=null,Et=null;return{setTest:function(Qe){I||(Qe?ze(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Qe){Me!==Qe&&!I&&(i.stencilMask(Qe),Me=Qe)},setFunc:function(Qe,Rt,cn){(be!==Qe||Ve!==Rt||Ee!==cn)&&(i.stencilFunc(Qe,Rt,cn),be=Qe,Ve=Rt,Ee=cn)},setOp:function(Qe,Rt,cn){(nt!==Qe||rt!==Rt||xt!==cn)&&(i.stencilOp(Qe,Rt,cn),nt=Qe,rt=Rt,xt=cn)},setLocked:function(Qe){I=Qe},setClear:function(Qe){Et!==Qe&&(i.clearStencil(Qe),Et=Qe)},reset:function(){I=!1,Me=null,be=null,Ve=null,Ee=null,nt=null,rt=null,xt=null,Et=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},p={},g=new WeakMap,x=[],m=null,f=!1,b=null,v=null,S=null,E=null,w=null,C=null,H=null,M=new Fe(0,0,0),A=0,F=!1,K=null,oe=null,D=null,V=null,O=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=Z>=2);let ne=null,fe={},Y=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),me=new zt().fromArray(Y),we=new zt().fromArray(ee);function ge(I,Me,be,Ve){let Ee=new Uint8Array(4),nt=i.createTexture();i.bindTexture(I,nt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<be;rt++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(Me,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Me+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return nt}let Ue={};Ue[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ue[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ze(i.DEPTH_TEST),l.setFunc(Ar),ue(!1),y(dl),ze(i.CULL_FACE),W(Rn);function ze(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Ie(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function ve(I,Me){return p[I]!==Me?(i.bindFramebuffer(I,Me),p[I]=Me,n&&(I===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Me),I===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Me)),!0):!1}function L(I,Me){let be=x,Ve=!1;if(I)if(be=g.get(Me),be===void 0&&(be=[],g.set(Me,be)),I.isWebGLMultipleRenderTargets){let Ee=I.texture;if(be.length!==Ee.length||be[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,rt=Ee.length;nt<rt;nt++)be[nt]=i.COLOR_ATTACHMENT0+nt;be.length=Ee.length,Ve=!0}}else be[0]!==i.COLOR_ATTACHMENT0&&(be[0]=i.COLOR_ATTACHMENT0,Ve=!0);else be[0]!==i.BACK&&(be[0]=i.BACK,Ve=!0);Ve&&(t.isWebGL2?i.drawBuffers(be):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(be))}function _e(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let te={[vi]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};if(n)te[ml]=i.MIN,te[gl]=i.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(te[ml]=I.MIN_EXT,te[gl]=I.MAX_EXT)}let ae={[Zh]:i.ZERO,[Jh]:i.ONE,[$h]:i.SRC_COLOR,[io]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function W(I,Me,be,Ve,Ee,nt,rt,xt,Et,Qe){if(I===Rn){f===!0&&(Ie(i.BLEND),f=!1);return}if(f===!1&&(ze(i.BLEND),f=!0),I!==Xh){if(I!==b||Qe!==F){if((v!==vi||w!==vi)&&(i.blendEquation(i.FUNC_ADD),v=vi,w=vi),Qe)switch(I){case ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ut:i.blendFunc(i.ONE,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ut:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,E=null,C=null,H=null,M.set(0,0,0),A=0,b=I,F=Qe}return}Ee=Ee||Me,nt=nt||be,rt=rt||Ve,(Me!==v||Ee!==w)&&(i.blendEquationSeparate(te[Me],te[Ee]),v=Me,w=Ee),(be!==S||Ve!==E||nt!==C||rt!==H)&&(i.blendFuncSeparate(ae[be],ae[Ve],ae[nt],ae[rt]),S=be,E=Ve,C=nt,H=rt),(xt.equals(M)===!1||Et!==A)&&(i.blendColor(xt.r,xt.g,xt.b,Et),M.copy(xt),A=Et),b=I,F=!1}function ye(I,Me){I.side===Ot?Ie(i.CULL_FACE):ze(i.CULL_FACE);let be=I.side===jt;Me&&(be=!be),ue(be),I.blending===ei&&I.transparent===!1?W(Rn):W(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let Ve=I.stencilWrite;c.setTest(Ve),Ve&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),B(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ze(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(I){K!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),K=I)}function y(I){I!==Gh?(ze(i.CULL_FACE),I!==oe&&(I===dl?i.cullFace(i.BACK):I===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),oe=I}function _(I){I!==D&&(G&&i.lineWidth(I),D=I)}function B(I,Me,be){I?(ze(i.POLYGON_OFFSET_FILL),(V!==Me||O!==be)&&(i.polygonOffset(Me,be),V=Me,O=be)):Ie(i.POLYGON_OFFSET_FILL)}function U(I){I?ze(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function z(I){I===void 0&&(I=i.TEXTURE0+j-1),ne!==I&&(i.activeTexture(I),ne=I)}function N(I,Me,be){be===void 0&&(ne===null?be=i.TEXTURE0+j-1:be=ne);let Ve=fe[be];Ve===void 0&&(Ve={type:void 0,texture:void 0},fe[be]=Ve),(Ve.type!==I||Ve.texture!==Me)&&(ne!==be&&(i.activeTexture(be),ne=be),i.bindTexture(I,Me||Ue[I]),Ve.type=I,Ve.texture=Me)}function pe(){let I=fe[ne];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Oe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function R(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function le(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(I){me.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),me.copy(I))}function ke(I){we.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),we.copy(I))}function He(I,Me){let be=u.get(Me);be===void 0&&(be=new WeakMap,u.set(Me,be));let Ve=be.get(I);Ve===void 0&&(Ve=i.getUniformBlockIndex(Me,I.name),be.set(I,Ve))}function Je(I,Me){let Ve=u.get(Me).get(I);h.get(Me)!==Ve&&(i.uniformBlockBinding(Me,Ve,I.__bindingPointIndex),h.set(Me,Ve))}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ne=null,fe={},p={},g=new WeakMap,x=[],m=null,f=!1,b=null,v=null,S=null,E=null,w=null,C=null,H=null,M=new Fe(0,0,0),A=0,F=!1,K=null,oe=null,D=null,V=null,O=null,me.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ze,disable:Ie,bindFramebuffer:ve,drawBuffers:L,useProgram:_e,setBlending:W,setMaterial:ye,setFlipSided:ue,setCullFace:y,setLineWidth:_,setPolygonOffset:B,setScissorTest:U,activeTexture:z,bindTexture:N,unbindTexture:pe,compressedTexImage2D:se,compressedTexImage3D:de,texImage2D:xe,texImage3D:le,updateUBOMapping:He,uniformBlockBinding:Je,texStorage2D:R,texStorage3D:re,texSubImage2D:he,texSubImage3D:Re,compressedTexSubImage2D:ie,compressedTexSubImage3D:Oe,scissor:Pe,viewport:ke,reset:Se}}function Bg(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return p?new OffscreenCanvas(y,_):ws("canvas")}function x(y,_,B,U){let z=1;if((y.width>U||y.height>U)&&(z=U/Math.max(y.width,y.height)),z<1||_===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){let N=_?Ur:Math.floor,pe=N(z*y.width),se=N(z*y.height);u===void 0&&(u=g(pe,se));let de=B?g(pe,se):u;return de.width=pe,de.height=se,de.getContext("2d").drawImage(y,0,0,pe,se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+pe+"x"+se+")."),de}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function m(y){return ho(y.width)&&ho(y.height)}function f(y){return a?!1:y.wrapS!==Mn||y.wrapT!==Mn||y.minFilter!==Bt&&y.minFilter!==dn}function b(y,_){return y.generateMipmaps&&_&&y.minFilter!==Bt&&y.minFilter!==dn}function v(y){i.generateMipmap(y)}function S(y,_,B,U,z=!1){if(a===!1)return _;if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let N=_;if(_===i.RED&&(B===i.FLOAT&&(N=i.R32F),B===i.HALF_FLOAT&&(N=i.R16F),B===i.UNSIGNED_BYTE&&(N=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(N=i.R8UI),B===i.UNSIGNED_SHORT&&(N=i.R16UI),B===i.UNSIGNED_INT&&(N=i.R32UI),B===i.BYTE&&(N=i.R8I),B===i.SHORT&&(N=i.R16I),B===i.INT&&(N=i.R32I)),_===i.RG&&(B===i.FLOAT&&(N=i.RG32F),B===i.HALF_FLOAT&&(N=i.RG16F),B===i.UNSIGNED_BYTE&&(N=i.RG8)),_===i.RGBA){let pe=z?Rr:ct.getTransfer(U);B===i.FLOAT&&(N=i.RGBA32F),B===i.HALF_FLOAT&&(N=i.RGBA16F),B===i.UNSIGNED_BYTE&&(N=pe===mt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function E(y,_,B){return b(y,B)===!0||y.isFramebufferTexture&&y.minFilter!==Bt&&y.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function w(y){return y===Bt||y===vl||y===Ta?i.NEAREST:i.LINEAR}function C(y){let _=y.target;_.removeEventListener("dispose",C),M(_),_.isVideoTexture&&h.delete(_)}function H(y){let _=y.target;_.removeEventListener("dispose",H),F(_)}function M(y){let _=n.get(y);if(_.__webglInit===void 0)return;let B=y.source,U=d.get(B);if(U){let z=U[_.__cacheKey];z.usedTimes--,z.usedTimes===0&&A(y),Object.keys(U).length===0&&d.delete(B)}n.remove(y)}function A(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let B=y.source,U=d.get(B);delete U[_.__cacheKey],o.memory.textures--}function F(y){let _=y.texture,B=n.get(y),U=n.get(_);if(U.__webglTexture!==void 0&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(B.__webglFramebuffer[z]))for(let N=0;N<B.__webglFramebuffer[z].length;N++)i.deleteFramebuffer(B.__webglFramebuffer[z][N]);else i.deleteFramebuffer(B.__webglFramebuffer[z]);B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer[z])}else{if(Array.isArray(B.__webglFramebuffer))for(let z=0;z<B.__webglFramebuffer.length;z++)i.deleteFramebuffer(B.__webglFramebuffer[z]);else i.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&i.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&i.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let z=0;z<B.__webglColorRenderbuffer.length;z++)B.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(B.__webglColorRenderbuffer[z]);B.__webglDepthRenderbuffer&&i.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let z=0,N=_.length;z<N;z++){let pe=n.get(_[z]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(_[z])}n.remove(_),n.remove(y)}let K=0;function oe(){K=0}function D(){let y=K;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),K+=1,y}function V(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function O(y,_){let B=n.get(y);if(y.isVideoTexture&&ye(y),y.isRenderTargetTexture===!1&&y.version>0&&B.__version!==y.version){let U=y.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(B,y,_);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function j(y,_){let B=n.get(y);if(y.version>0&&B.__version!==y.version){me(B,y,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function G(y,_){let B=n.get(y);if(y.version>0&&B.__version!==y.version){me(B,y,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function Z(y,_){let B=n.get(y);if(y.version>0&&B.__version!==y.version){we(B,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let q={[oo]:i.REPEAT,[Mn]:i.CLAMP_TO_EDGE,[lo]:i.MIRRORED_REPEAT},ne={[Bt]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[Ta]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[vu]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},fe={[Pu]:i.NEVER,[Fu]:i.ALWAYS,[Lu]:i.LESS,[th]:i.LEQUAL,[Iu]:i.EQUAL,[Nu]:i.GEQUAL,[Uu]:i.GREATER,[Du]:i.NOTEQUAL};function Y(y,_,B){if(B?(i.texParameteri(y,i.TEXTURE_WRAP_S,q[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,q[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,q[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ne[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ne[_.minFilter])):(i.texParameteri(y,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(y,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==Mn||_.wrapT!==Mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(y,i.TEXTURE_MAG_FILTER,w(_.magFilter)),i.texParameteri(y,i.TEXTURE_MIN_FILTER,w(_.minFilter)),_.minFilter!==Bt&&_.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,fe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Bt||_.minFilter!==Ta&&_.minFilter!==Ss||_.type===jn&&e.has("OES_texture_float_linear")===!1||a===!1&&_.type===Sn&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(y,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function ee(y,_){let B=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",C));let U=_.source,z=d.get(U);z===void 0&&(z={},d.set(U,z));let N=V(_);if(N!==y.__cacheKey){z[N]===void 0&&(z[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),z[N].usedTimes++;let pe=z[y.__cacheKey];pe!==void 0&&(z[y.__cacheKey].usedTimes--,pe.usedTimes===0&&A(_)),y.__cacheKey=N,y.__webglTexture=z[N].texture}return B}function me(y,_,B){let U=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(U=i.TEXTURE_3D);let z=ee(y,_),N=_.source;t.bindTexture(U,y.__webglTexture,i.TEXTURE0+B);let pe=n.get(N);if(N.version!==pe.__version||z===!0){t.activeTexture(i.TEXTURE0+B);let se=ct.getPrimaries(ct.workingColorSpace),de=_.colorSpace===fn?null:ct.getPrimaries(_.colorSpace),he=_.colorSpace===fn||se===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Re=f(_)&&m(_.image)===!1,ie=x(_.image,Re,!1,s.maxTextureSize);ie=ue(_,ie);let Oe=m(ie)||a,R=r.convert(_.format,_.colorSpace),re=r.convert(_.type),xe=S(_.internalFormat,R,re,_.colorSpace,_.isVideoTexture);Y(U,_,Oe);let le,Pe=_.mipmaps,ke=a&&_.isVideoTexture!==!0&&xe!==Qc,He=pe.__version===void 0||z===!0,Je=E(_,ie,Oe);if(_.isDepthTexture)xe=i.DEPTH_COMPONENT,a?_.type===jn?xe=i.DEPTH_COMPONENT32F:_.type===Kn?xe=i.DEPTH_COMPONENT24:_.type===_i?xe=i.DEPTH24_STENCIL8:xe=i.DEPTH_COMPONENT16:_.type===jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===yi&&xe===i.DEPTH_COMPONENT&&_.type!==Zo&&_.type!==Kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=Kn,re=r.convert(_.type)),_.format===ts&&xe===i.DEPTH_COMPONENT&&(xe=i.DEPTH_STENCIL,_.type!==_i&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=_i,re=r.convert(_.type))),He&&(ke?t.texStorage2D(i.TEXTURE_2D,1,xe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,xe,ie.width,ie.height,0,R,re,null));else if(_.isDataTexture)if(Pe.length>0&&Oe){ke&&He&&t.texStorage2D(i.TEXTURE_2D,Je,xe,Pe[0].width,Pe[0].height);for(let Se=0,I=Pe.length;Se<I;Se++)le=Pe[Se],ke?t.texSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,R,re,le.data):t.texImage2D(i.TEXTURE_2D,Se,xe,le.width,le.height,0,R,re,le.data);_.generateMipmaps=!1}else ke?(He&&t.texStorage2D(i.TEXTURE_2D,Je,xe,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,R,re,ie.data)):t.texImage2D(i.TEXTURE_2D,0,xe,ie.width,ie.height,0,R,re,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,xe,Pe[0].width,Pe[0].height,ie.depth);for(let Se=0,I=Pe.length;Se<I;Se++)le=Pe[Se],_.format!==bn?R!==null?ke?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,ie.depth,R,le.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,xe,le.width,le.height,ie.depth,0,le.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,le.width,le.height,ie.depth,R,re,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,xe,le.width,le.height,ie.depth,0,R,re,le.data)}else{ke&&He&&t.texStorage2D(i.TEXTURE_2D,Je,xe,Pe[0].width,Pe[0].height);for(let Se=0,I=Pe.length;Se<I;Se++)le=Pe[Se],_.format!==bn?R!==null?ke?t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,R,le.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,xe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?t.texSubImage2D(i.TEXTURE_2D,Se,0,0,le.width,le.height,R,re,le.data):t.texImage2D(i.TEXTURE_2D,Se,xe,le.width,le.height,0,R,re,le.data)}else if(_.isDataArrayTexture)ke?(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,xe,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,R,re,ie.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ie.width,ie.height,ie.depth,0,R,re,ie.data);else if(_.isData3DTexture)ke?(He&&t.texStorage3D(i.TEXTURE_3D,Je,xe,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,R,re,ie.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ie.width,ie.height,ie.depth,0,R,re,ie.data);else if(_.isFramebufferTexture){if(He)if(ke)t.texStorage2D(i.TEXTURE_2D,Je,xe,ie.width,ie.height);else{let Se=ie.width,I=ie.height;for(let Me=0;Me<Je;Me++)t.texImage2D(i.TEXTURE_2D,Me,xe,Se,I,0,R,re,null),Se>>=1,I>>=1}}else if(Pe.length>0&&Oe){ke&&He&&t.texStorage2D(i.TEXTURE_2D,Je,xe,Pe[0].width,Pe[0].height);for(let Se=0,I=Pe.length;Se<I;Se++)le=Pe[Se],ke?t.texSubImage2D(i.TEXTURE_2D,Se,0,0,R,re,le):t.texImage2D(i.TEXTURE_2D,Se,xe,R,re,le);_.generateMipmaps=!1}else ke?(He&&t.texStorage2D(i.TEXTURE_2D,Je,xe,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,R,re,ie)):t.texImage2D(i.TEXTURE_2D,0,xe,R,re,ie);b(_,Oe)&&v(U),pe.__version=N.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function we(y,_,B){if(_.image.length!==6)return;let U=ee(y,_),z=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+B);let N=n.get(z);if(z.version!==N.__version||U===!0){t.activeTexture(i.TEXTURE0+B);let pe=ct.getPrimaries(ct.workingColorSpace),se=_.colorSpace===fn?null:ct.getPrimaries(_.colorSpace),de=_.colorSpace===fn||pe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let he=_.isCompressedTexture||_.image[0].isCompressedTexture,Re=_.image[0]&&_.image[0].isDataTexture,ie=[];for(let Se=0;Se<6;Se++)!he&&!Re?ie[Se]=x(_.image[Se],!1,!0,s.maxCubemapSize):ie[Se]=Re?_.image[Se].image:_.image[Se],ie[Se]=ue(_,ie[Se]);let Oe=ie[0],R=m(Oe)||a,re=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),le=S(_.internalFormat,re,xe,_.colorSpace),Pe=a&&_.isVideoTexture!==!0,ke=N.__version===void 0||U===!0,He=E(_,Oe,R);Y(i.TEXTURE_CUBE_MAP,_,R);let Je;if(he){Pe&&ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,le,Oe.width,Oe.height);for(let Se=0;Se<6;Se++){Je=ie[Se].mipmaps;for(let I=0;I<Je.length;I++){let Me=Je[I];_.format!==bn?re!==null?Pe?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I,0,0,Me.width,Me.height,re,Me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I,le,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I,0,0,Me.width,Me.height,re,xe,Me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I,le,Me.width,Me.height,0,re,xe,Me.data)}}}else{Je=_.mipmaps,Pe&&ke&&(Je.length>0&&He++,t.texStorage2D(i.TEXTURE_CUBE_MAP,He,le,ie[0].width,ie[0].height));for(let Se=0;Se<6;Se++)if(Re){Pe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ie[Se].width,ie[Se].height,re,xe,ie[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,le,ie[Se].width,ie[Se].height,0,re,xe,ie[Se].data);for(let I=0;I<Je.length;I++){let be=Je[I].image[Se].image;Pe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I+1,0,0,be.width,be.height,re,xe,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I+1,le,be.width,be.height,0,re,xe,be.data)}}else{Pe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,re,xe,ie[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,le,re,xe,ie[Se]);for(let I=0;I<Je.length;I++){let Me=Je[I];Pe?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I+1,0,0,re,xe,Me.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,I+1,le,re,xe,Me.image[Se])}}}b(_,R)&&v(i.TEXTURE_CUBE_MAP),N.__version=z.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function ge(y,_,B,U,z,N){let pe=r.convert(B.format,B.colorSpace),se=r.convert(B.type),de=S(B.internalFormat,pe,se,B.colorSpace);if(!n.get(_).__hasExternalTextures){let Re=Math.max(1,_.width>>N),ie=Math.max(1,_.height>>N);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,N,de,Re,ie,_.depth,0,pe,se,null):t.texImage2D(z,N,de,Re,ie,0,pe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),W(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,z,n.get(B).__webglTexture,0,ae(_)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,z,n.get(B).__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(y,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer&&!_.stencilBuffer){let U=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(B||W(_)){let z=_.depthTexture;z&&z.isDepthTexture&&(z.type===jn?U=i.DEPTH_COMPONENT32F:z.type===Kn&&(U=i.DEPTH_COMPONENT24));let N=ae(_);W(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,U,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,N,U,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,U,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,y)}else if(_.depthBuffer&&_.stencilBuffer){let U=ae(_);B&&W(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,i.DEPTH24_STENCIL8,_.width,_.height):W(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,y)}else{let U=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let z=0;z<U.length;z++){let N=U[z],pe=r.convert(N.format,N.colorSpace),se=r.convert(N.type),de=S(N.internalFormat,pe,se,N.colorSpace),he=ae(_);B&&W(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,de,_.width,_.height):W(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,de,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,de,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),O(_.depthTexture,0);let U=n.get(_.depthTexture).__webglTexture,z=ae(_);if(_.depthTexture.format===yi)W(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0);else if(_.depthTexture.format===ts)W(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Ie(y){let _=n.get(y),B=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");ze(_.__webglFramebuffer,y)}else if(B){_.__webglDepthbuffer=[];for(let U=0;U<6;U++)t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[U]),_.__webglDepthbuffer[U]=i.createRenderbuffer(),Ue(_.__webglDepthbuffer[U],y,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),Ue(_.__webglDepthbuffer,y,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(y,_,B){let U=n.get(y);_!==void 0&&ge(U.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ie(y)}function L(y){let _=y.texture,B=n.get(y),U=n.get(_);y.addEventListener("dispose",H),y.isWebGLMultipleRenderTargets!==!0&&(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=_.version,o.memory.textures++);let z=y.isWebGLCubeRenderTarget===!0,N=y.isWebGLMultipleRenderTargets===!0,pe=m(y)||a;if(z){B.__webglFramebuffer=[];for(let se=0;se<6;se++)if(a&&_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[se]=[];for(let de=0;de<_.mipmaps.length;de++)B.__webglFramebuffer[se][de]=i.createFramebuffer()}else B.__webglFramebuffer[se]=i.createFramebuffer()}else{if(a&&_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)B.__webglFramebuffer[se]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(N)if(s.drawBuffers){let se=y.texture;for(let de=0,he=se.length;de<he;de++){let Re=n.get(se[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&y.samples>0&&W(y)===!1){let se=N?_:[_];B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let he=se[de];B.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[de]);let Re=r.convert(he.format,he.colorSpace),ie=r.convert(he.type),Oe=S(he.internalFormat,Re,ie,he.colorSpace,y.isXRRenderTarget===!0),R=ae(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,R,Oe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,B.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(B.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),Y(i.TEXTURE_CUBE_MAP,_,pe);for(let se=0;se<6;se++)if(a&&_.mipmaps&&_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)ge(B.__webglFramebuffer[se][de],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,de);else ge(B.__webglFramebuffer[se],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);b(_,pe)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(N){let se=y.texture;for(let de=0,he=se.length;de<he;de++){let Re=se[de],ie=n.get(Re);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Y(i.TEXTURE_2D,Re,pe),ge(B.__webglFramebuffer,y,Re,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),b(Re,pe)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(a?se=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(se,U.__webglTexture),Y(se,_,pe),a&&_.mipmaps&&_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)ge(B.__webglFramebuffer[de],y,_,i.COLOR_ATTACHMENT0,se,de);else ge(B.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,se,0);b(_,pe)&&v(se),t.unbindTexture()}y.depthBuffer&&Ie(y)}function _e(y){let _=m(y)||a,B=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let U=0,z=B.length;U<z;U++){let N=B[U];if(b(N,_)){let pe=y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,se=n.get(N).__webglTexture;t.bindTexture(pe,se),v(pe),t.unbindTexture()}}}function te(y){if(a&&y.samples>0&&W(y)===!1){let _=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],B=y.width,U=y.height,z=i.COLOR_BUFFER_BIT,N=[],pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(y),de=y.isWebGLMultipleRenderTargets===!0;if(de)for(let he=0;he<_.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let he=0;he<_.length;he++){N.push(i.COLOR_ATTACHMENT0+he),y.depthBuffer&&N.push(pe);let Re=se.__ignoreDepthValues!==void 0?se.__ignoreDepthValues:!1;if(Re===!1&&(y.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),de&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[he]),Re===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[pe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[pe])),de){let ie=n.get(_[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,B,U,0,0,B,U,z,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let he=0;he<_.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,se.__webglColorRenderbuffer[he]);let Re=n.get(_[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}}function ae(y){return Math.min(s.maxSamples,y.samples)}function W(y){let _=n.get(y);return a&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ye(y){let _=o.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function ue(y,_){let B=y.colorSpace,U=y.format,z=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===co||B!==zn&&B!==fn&&(ct.getTransfer(B)===mt?a===!1?e.has("EXT_sRGB")===!0&&U===bn?(y.format=co,y.minFilter=dn,y.generateMipmaps=!1):_=Dr.sRGBToLinear(_):(U!==bn||z!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}this.allocateTextureUnit=D,this.resetTextureUnits=oe,this.setTexture2D=O,this.setTexture2DArray=j,this.setTexture3D=G,this.setTextureCube=Z,this.rebindTextures=ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=W}function zg(i,e,t){let n=t.isWebGL2;function s(r,o=fn){let a,l=ct.getTransfer(o);if(r===ni)return i.UNSIGNED_BYTE;if(r===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===xu)return i.BYTE;if(r===_u)return i.SHORT;if(r===Zo)return i.UNSIGNED_SHORT;if(r===Yc)return i.INT;if(r===Kn)return i.UNSIGNED_INT;if(r===jn)return i.FLOAT;if(r===Sn)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===yu)return i.ALPHA;if(r===bn)return i.RGBA;if(r===Mu)return i.LUMINANCE;if(r===bu)return i.LUMINANCE_ALPHA;if(r===yi)return i.DEPTH_COMPONENT;if(r===ts)return i.DEPTH_STENCIL;if(r===co)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Su)return i.RED;if(r===$c)return i.RED_INTEGER;if(r===Tu)return i.RG;if(r===Kc)return i.RG_INTEGER;if(r===jc)return i.RGBA_INTEGER;if(r===wa||r===Aa||r===Ea||r===Ca)if(l===mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===wa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===wa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ea)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xl||r===_l||r===yl||r===Ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===xl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_l)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Qc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===bl||r===Sl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===bl)return l===mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Sl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tl||r===wl||r===Al||r===El||r===Cl||r===Rl||r===Pl||r===Ll||r===Il||r===Ul||r===Dl||r===Nl||r===Fl||r===Ol)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Tl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Al)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===El)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Cl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Pl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ll)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Il)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ul)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ol)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ra||r===Bl||r===zl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ra)return l===mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Bl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===zl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wu||r===kl||r===Vl||r===Gl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ra)return a.COMPRESSED_RED_RGTC1_EXT;if(r===kl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_i?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var To=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wo=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=t.getContextAttributes(),m=null,f=null,b=[],v=[],S=new ce,E=null,w=new Yt;w.layers.enable(1),w.viewport=new zt;let C=new Yt;C.layers.enable(2),C.viewport=new zt;let H=[w,C],M=new To;M.layers.enable(1),M.layers.enable(2);let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=b[Y];return ee===void 0&&(ee=new _s,b[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=b[Y];return ee===void 0&&(ee=new _s,b[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=b[Y];return ee===void 0&&(ee=new _s,b[Y]=ee),ee.getHandSpace()};function K(Y){let ee=v.indexOf(Y.inputSource);if(ee===-1)return;let me=b[ee];me!==void 0&&(me.update(Y.inputSource,Y.frame,c||o),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function oe(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",oe),s.removeEventListener("inputsourceschange",D);for(let Y=0;Y<b.length;Y++){let ee=v[Y];ee!==null&&(v[Y]=null,b[Y].disconnect(ee))}A=null,F=null,e.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",oe),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Zt(p.framebufferWidth,p.framebufferHeight,{format:bn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ee=null,me=null,we=null;x.depth&&(we=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=x.stencil?ts:yi,me=x.stencil?_i:Kn);let ge={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new Zt(d.textureWidth,d.textureHeight,{format:bn,type:ni,depthTexture:new Wr(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Ue=e.properties.get(f);Ue.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(Y){for(let ee=0;ee<Y.removed.length;ee++){let me=Y.removed[ee],we=v.indexOf(me);we>=0&&(v[we]=null,b[we].disconnect(me))}for(let ee=0;ee<Y.added.length;ee++){let me=Y.added[ee],we=v.indexOf(me);if(we===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=v.length){v.push(me),we=Ue;break}else if(v[Ue]===null){v[Ue]=me,we=Ue;break}if(we===-1)break}let ge=b[we];ge&&ge.connect(me)}}let V=new P,O=new P;function j(Y,ee,me){V.setFromMatrixPosition(ee.matrixWorld),O.setFromMatrixPosition(me.matrixWorld);let we=V.distanceTo(O),ge=ee.projectionMatrix.elements,Ue=me.projectionMatrix.elements,ze=ge[14]/(ge[10]-1),Ie=ge[14]/(ge[10]+1),ve=(ge[9]+1)/ge[5],L=(ge[9]-1)/ge[5],_e=(ge[8]-1)/ge[0],te=(Ue[8]+1)/Ue[0],ae=ze*_e,W=ze*te,ye=we/(-_e+te),ue=ye*-_e;ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ue),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let y=ze+ye,_=Ie+ye,B=ae-ue,U=W+(we-ue),z=ve*Ie/_*y,N=L*Ie/_*y;Y.projectionMatrix.makePerspective(B,U,z,N,y,_),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function G(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;M.near=C.near=w.near=Y.near,M.far=C.far=w.far=Y.far,(A!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,F=M.far);let ee=Y.parent,me=M.cameras;G(M,ee);for(let we=0;we<me.length;we++)G(me[we],ee);me.length===2?j(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),Z(Y,M,ee)};function Z(Y,ee,me){me===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)};let q=null;function ne(Y,ee){if(h=ee.getViewerPose(c||o),g=ee,h!==null){let me=h.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let we=!1;me.length!==M.cameras.length&&(M.cameras.length=0,we=!0);for(let ge=0;ge<me.length;ge++){let Ue=me[ge],ze=null;if(p!==null)ze=p.getViewport(Ue);else{let ve=u.getViewSubImage(d,Ue);ze=ve.viewport,ge===0&&(e.setRenderTargetTextures(f,ve.colorTexture,d.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(f))}let Ie=H[ge];Ie===void 0&&(Ie=new Yt,Ie.layers.enable(ge),Ie.viewport=new zt,H[ge]=Ie),Ie.matrix.fromArray(Ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(ze.x,ze.y,ze.width,ze.height),ge===0&&(M.matrix.copy(Ie.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),we===!0&&M.cameras.push(Ie)}}for(let me=0;me<b.length;me++){let we=v[me],ge=b[me];we!==null&&ge!==void 0&&ge.update(we,ee,c||o)}q&&q(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let fe=new rh;fe.setAnimationLoop(ne),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}};function Vg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,sh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,v,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,b,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===jt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===jt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=e.get(f).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*v,t(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),e.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jt&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let b=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,v){let S=v.program;n.uniformBlockBinding(b,S)}function c(b,v){let S=s[b.id];S===void 0&&(g(b),S=h(b),s[b.id]=S,b.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(b,E);let w=e.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function h(b){let v=u();b.__bindingPointIndex=v;let S=i.createBuffer(),E=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],S=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,C=S.length;w<C;w++){let H=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,A=H.length;M<A;M++){let F=H[M];if(p(F,w,M,E)===!0){let K=F.__offset,oe=Array.isArray(F.value)?F.value:[F.value],D=0;for(let V=0;V<oe.length;V++){let O=oe[V],j=x(O);typeof O=="number"||typeof O=="boolean"?(F.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,K+D,F.__data)):O.isMatrix3?(F.__data[0]=O.elements[0],F.__data[1]=O.elements[1],F.__data[2]=O.elements[2],F.__data[3]=0,F.__data[4]=O.elements[3],F.__data[5]=O.elements[4],F.__data[6]=O.elements[5],F.__data[7]=0,F.__data[8]=O.elements[6],F.__data[9]=O.elements[7],F.__data[10]=O.elements[8],F.__data[11]=0):(O.toArray(F.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,S,E){let w=b.value,C=v+"_"+S;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{let H=E[C];if(typeof w=="number"||typeof w=="boolean"){if(H!==w)return E[C]=w,!0}else if(H.equals(w)===!1)return H.copy(w),!0}return!1}function g(b){let v=b.uniforms,S=0,E=16;for(let C=0,H=v.length;C<H;C++){let M=Array.isArray(v[C])?v[C]:[v[C]];for(let A=0,F=M.length;A<F;A++){let K=M[A],oe=Array.isArray(K.value)?K.value:[K.value];for(let D=0,V=oe.length;D<V;D++){let O=oe[D],j=x(O),G=S%E;G!==0&&E-G<j.boundary&&(S+=E-G),K.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=S,S+=j.storage}}}let w=S%E;return w>0&&(S+=E-w),b.__size=S,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Es=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,f=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this._useLegacyLights=!1,this.toneMapping=ti,this.toneMappingExposure=1;let v=this,S=!1,E=0,w=0,C=null,H=-1,M=null,A=new zt,F=new zt,K=null,oe=new Fe(0),D=0,V=t.width,O=t.height,j=1,G=null,Z=null,q=new zt(0,0,V,O),ne=new zt(0,0,V,O),fe=!1,Y=new Gr,ee=!1,me=!1,we=null,ge=new ht,Ue=new ce,ze=new P,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ve(){return C===null?j:1}let L=n;function _e(T,k){for(let J=0;J<T.length;J++){let Q=T[J],$=t.getContext(Q,k);if($!==null)return $}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),L=_e(k,T),L===null)throw _e(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let te,ae,W,ye,ue,y,_,B,U,z,N,pe,se,de,he,Re,ie,Oe,R,re,xe,le,Pe,ke;function He(){te=new om(L),ae=new tm(L,te,e),te.init(ae),le=new zg(L,te,ae),W=new Og(L,te,ae),ye=new hm(L),ue=new wg,y=new Bg(L,te,W,ue,ae,le,ye),_=new im(v),B=new am(v),U=new vd(L,ae),Pe=new Qp(L,te,U,ae),z=new lm(L,U,ye,Pe),N=new pm(L,z,U,ye),R=new fm(L,ae,y),Re=new nm(ue),pe=new Tg(v,_,B,te,ae,Pe,Re),se=new Vg(v,ue),de=new Eg,he=new Ug(te,ae),Oe=new jp(v,_,B,W,N,d,l),ie=new Fg(v,N,ae),ke=new Gg(L,ye,ae,W),re=new em(L,te,ye,ae),xe=new cm(L,te,ye,ae),ye.programs=pe.programs,v.capabilities=ae,v.extensions=te,v.properties=ue,v.renderLists=de,v.shadowMap=ie,v.state=W,v.info=ye}He();let Je=new wo(v,L);this.xr=Je,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(V,O,!1))},this.getSize=function(T){return T.set(V,O)},this.setSize=function(T,k,J=!0){if(Je.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,O=k,t.width=Math.floor(T*j),t.height=Math.floor(k*j),J===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(V*j,O*j).floor()},this.setDrawingBufferSize=function(T,k,J){V=T,O=k,j=J,t.width=Math.floor(T*J),t.height=Math.floor(k*J),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,k,J,Q){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,k,J,Q),W.viewport(A.copy(q).multiplyScalar(j).floor())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,k,J,Q){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,k,J,Q),W.scissor(F.copy(ne).multiplyScalar(j).floor())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){W.setScissorTest(fe=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,k=!0,J=!0){let Q=0;if(T){let $=!1;if(C!==null){let Le=C.texture.format;$=Le===jc||Le===Kc||Le===$c}if($){let Le=C.texture.type,Be=Le===ni||Le===Kn||Le===Zo||Le===_i||Le===Zc||Le===Jc,We=Oe.getClearColor(),Xe=Oe.getClearAlpha(),$e=We.r,qe=We.g,Ye=We.b;Be?(p[0]=$e,p[1]=qe,p[2]=Ye,p[3]=Xe,L.clearBufferuiv(L.COLOR,0,p)):(g[0]=$e,g[1]=qe,g[2]=Ye,g[3]=Xe,L.clearBufferiv(L.COLOR,0,g))}else Q|=L.COLOR_BUFFER_BIT}k&&(Q|=L.DEPTH_BUFFER_BIT),J&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),de.dispose(),he.dispose(),ue.dispose(),_.dispose(),B.dispose(),N.dispose(),Pe.dispose(),ke.dispose(),pe.dispose(),Je.dispose(),Je.removeEventListener("sessionstart",Et),Je.removeEventListener("sessionend",Qe),we&&(we.dispose(),we=null),Rt.stop()};function Se(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=ye.autoReset,k=ie.enabled,J=ie.autoUpdate,Q=ie.needsUpdate,$=ie.type;He(),ye.autoReset=T,ie.enabled=k,ie.autoUpdate=J,ie.needsUpdate=Q,ie.type=$}function Me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function be(T){let k=T.target;k.removeEventListener("dispose",be),Ve(k)}function Ve(T){Ee(T),ue.remove(T)}function Ee(T){let k=ue.get(T).programs;k!==void 0&&(k.forEach(function(J){pe.releaseProgram(J)}),T.isShaderMaterial&&pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,J,Q,$,Le){k===null&&(k=Ie);let Be=$.isMesh&&$.matrixWorld.determinant()<0,We=Sa(T,k,J,Q,$);W.setMaterial(Q,Be);let Xe=J.index,$e=1;if(Q.wireframe===!0){if(Xe=z.getWireframeAttribute(J),Xe===void 0)return;$e=2}let qe=J.drawRange,Ye=J.attributes.position,Mt=qe.start*$e,Gt=(qe.start+qe.count)*$e;Le!==null&&(Mt=Math.max(Mt,Le.start*$e),Gt=Math.min(Gt,(Le.start+Le.count)*$e)),Xe!==null?(Mt=Math.max(Mt,0),Gt=Math.min(Gt,Xe.count)):Ye!=null&&(Mt=Math.max(Mt,0),Gt=Math.min(Gt,Ye.count));let ft=Gt-Mt;if(ft<0||ft===1/0)return;Pe.setup($,Q,We,J,Xe);let Kt,gt=re;if(Xe!==null&&(Kt=U.get(Xe),gt=xe,gt.setIndex(Kt)),$.isMesh)Q.wireframe===!0?(W.setLineWidth(Q.wireframeLinewidth*ve()),gt.setMode(L.LINES)):gt.setMode(L.TRIANGLES);else if($.isLine){let Ze=Q.linewidth;Ze===void 0&&(Ze=1),W.setLineWidth(Ze*ve()),$.isLineSegments?gt.setMode(L.LINES):$.isLineLoop?gt.setMode(L.LINE_LOOP):gt.setMode(L.LINE_STRIP)}else $.isPoints?gt.setMode(L.POINTS):$.isSprite&&gt.setMode(L.TRIANGLES);if($.isBatchedMesh)gt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)gt.renderInstances(Mt,ft,$.count);else if(J.isInstancedBufferGeometry){let Ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,mn=Math.min(J.instanceCount,Ze);gt.renderInstances(Mt,ft,mn)}else gt.render(Mt,ft)};function nt(T,k,J){T.transparent===!0&&T.side===Ot&&T.forceSinglePass===!1?(T.side=jt,T.needsUpdate=!0,Wn(T,k,J),T.side=ii,T.needsUpdate=!0,Wn(T,k,J),T.side=Ot):Wn(T,k,J)}this.compile=function(T,k,J=null){J===null&&(J=T),m=he.get(J),m.init(),b.push(m),J.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),T!==J&&T.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights(v._useLegacyLights);let Q=new Set;return T.traverse(function($){let Le=$.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){let We=Le[Be];nt(We,J,$),Q.add(We)}else nt(Le,J,$),Q.add(Le)}),b.pop(),m=null,Q},this.compileAsync=function(T,k,J=null){let Q=this.compile(T,k,J);return new Promise($=>{function Le(){if(Q.forEach(function(Be){ue.get(Be).currentProgram.isReady()&&Q.delete(Be)}),Q.size===0){$(T);return}setTimeout(Le,10)}te.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let rt=null;function xt(T){rt&&rt(T)}function Et(){Rt.stop()}function Qe(){Rt.start()}let Rt=new rh;Rt.setAnimationLoop(xt),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(T){rt=T,Je.setAnimationLoop(T),T===null?Rt.stop():Rt.start()},Je.addEventListener("sessionstart",Et),Je.addEventListener("sessionend",Qe),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(k),k=Je.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,k,C),m=he.get(T,b.length),m.init(),b.push(m),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(ge),me=this.localClippingEnabled,ee=Re.init(this.clippingPlanes,me),x=de.get(T,f.length),x.init(),f.push(x),cn(T,k,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(G,Z),this.info.render.frame++,ee===!0&&Re.beginShadows();let J=m.state.shadowsArray;if(ie.render(J,T,k),ee===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset(),Oe.render(x,T),m.setupLights(v._useLegacyLights),k.isArrayCamera){let Q=k.cameras;for(let $=0,Le=Q.length;$<Le;$++){let Be=Q[$];Gs(x,T,Be,Be.viewport)}}else Gs(x,T,k);C!==null&&(y.updateMultisampleRenderTarget(C),y.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,k),Pe.resetDefaultState(),H=-1,M=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function cn(T,k,J,Q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){Q&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);let Be=N.update(T),We=T.material;We.visible&&x.push(T,Be,We,J,ze.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let Be=N.update(T),We=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ze.copy(Be.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(We)){let Xe=Be.groups;for(let $e=0,qe=Xe.length;$e<qe;$e++){let Ye=Xe[$e],Mt=We[Ye.materialIndex];Mt&&Mt.visible&&x.push(T,Be,Mt,J,ze.z,Ye)}}else We.visible&&x.push(T,Be,We,J,ze.z,null)}}let Le=T.children;for(let Be=0,We=Le.length;Be<We;Be++)cn(Le[Be],k,J,Q)}function Gs(T,k,J,Q){let $=T.opaque,Le=T.transmissive,Be=T.transparent;m.setupLightsView(J),ee===!0&&Re.setGlobalState(v.clippingPlanes,J),Le.length>0&&li($,Le,k,J),Q&&W.viewport(A.copy(Q)),$.length>0&&Hn($,k,J),Le.length>0&&Hn(Le,k,J),Be.length>0&&Hn(Be,k,J),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function li(T,k,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Le=ae.isWebGL2;we===null&&(we=new Zt(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?Sn:ni,minFilter:Ss,samples:Le?4:0})),v.getDrawingBufferSize(Ue),Le?we.setSize(Ue.x,Ue.y):we.setSize(Ur(Ue.x),Ur(Ue.y));let Be=v.getRenderTarget();v.setRenderTarget(we),v.getClearColor(oe),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let We=v.toneMapping;v.toneMapping=ti,Hn(T,J,Q),y.updateMultisampleRenderTarget(we),y.updateRenderTargetMipmap(we);let Xe=!1;for(let $e=0,qe=k.length;$e<qe;$e++){let Ye=k[$e],Mt=Ye.object,Gt=Ye.geometry,ft=Ye.material,Kt=Ye.group;if(ft.side===Ot&&Mt.layers.test(Q.layers)){let gt=ft.side;ft.side=jt,ft.needsUpdate=!0,Ln(Mt,J,Q,Gt,ft,Kt),ft.side=gt,ft.needsUpdate=!0,Xe=!0}}Xe===!0&&(y.updateMultisampleRenderTarget(we),y.updateRenderTargetMipmap(we)),v.setRenderTarget(Be),v.setClearColor(oe,D),v.toneMapping=We}function Hn(T,k,J){let Q=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Le=T.length;$<Le;$++){let Be=T[$],We=Be.object,Xe=Be.geometry,$e=Q===null?Be.material:Q,qe=Be.group;We.layers.test(J.layers)&&Ln(We,k,J,Xe,$e,qe)}}function Ln(T,k,J,Q,$,Le){T.onBeforeRender(v,k,J,Q,$,Le),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(v,k,J,Q,T,Le),$.transparent===!0&&$.side===Ot&&$.forceSinglePass===!1?($.side=jt,$.needsUpdate=!0,v.renderBufferDirect(J,k,Q,$,T,Le),$.side=ii,$.needsUpdate=!0,v.renderBufferDirect(J,k,Q,$,T,Le),$.side=Ot):v.renderBufferDirect(J,k,Q,$,T,Le),T.onAfterRender(v,k,J,Q,$,Le)}function Wn(T,k,J){k.isScene!==!0&&(k=Ie);let Q=ue.get(T),$=m.state.lights,Le=m.state.shadowsArray,Be=$.state.version,We=pe.getParameters(T,$.state,Le,k,J),Xe=pe.getProgramCacheKey(We),$e=Q.programs;Q.environment=T.isMeshStandardMaterial?k.environment:null,Q.fog=k.fog,Q.envMap=(T.isMeshStandardMaterial?B:_).get(T.envMap||Q.environment),$e===void 0&&(T.addEventListener("dispose",be),$e=new Map,Q.programs=$e);let qe=$e.get(Xe);if(qe!==void 0){if(Q.currentProgram===qe&&Q.lightsStateVersion===Be)return Ws(T,We),qe}else We.uniforms=pe.getUniforms(T),T.onBuild(J,We,v),T.onBeforeCompile(We,v),qe=pe.acquireProgram(We,Xe),$e.set(Xe,qe),Q.uniforms=We.uniforms;let Ye=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ye.clippingPlanes=Re.uniform),Ws(T,We),Q.needsLights=qs(T),Q.lightsStateVersion=Be,Q.needsLights&&(Ye.ambientLightColor.value=$.state.ambient,Ye.lightProbe.value=$.state.probe,Ye.directionalLights.value=$.state.directional,Ye.directionalLightShadows.value=$.state.directionalShadow,Ye.spotLights.value=$.state.spot,Ye.spotLightShadows.value=$.state.spotShadow,Ye.rectAreaLights.value=$.state.rectArea,Ye.ltc_1.value=$.state.rectAreaLTC1,Ye.ltc_2.value=$.state.rectAreaLTC2,Ye.pointLights.value=$.state.point,Ye.pointLightShadows.value=$.state.pointShadow,Ye.hemisphereLights.value=$.state.hemi,Ye.directionalShadowMap.value=$.state.directionalShadowMap,Ye.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ye.spotShadowMap.value=$.state.spotShadowMap,Ye.spotLightMatrix.value=$.state.spotLightMatrix,Ye.spotLightMap.value=$.state.spotLightMap,Ye.pointShadowMap.value=$.state.pointShadowMap,Ye.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.currentProgram=qe,Q.uniformsList=null,qe}function Hs(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ji.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ws(T,k){let J=ue.get(T);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Sa(T,k,J,Q,$){k.isScene!==!0&&(k=Ie),y.resetTextureUnits();let Le=k.fog,Be=Q.isMeshStandardMaterial?k.environment:null,We=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zn,Xe=(Q.isMeshStandardMaterial?B:_).get(Q.envMap||Be),$e=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,qe=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ye=!!J.morphAttributes.position,Mt=!!J.morphAttributes.normal,Gt=!!J.morphAttributes.color,ft=ti;Q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ft=v.toneMapping);let Kt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,gt=Kt!==void 0?Kt.length:0,Ze=ue.get(Q),mn=m.state.lights;if(ee===!0&&(me===!0||T!==M)){let De=T===M&&Q.id===H;Re.setState(Q,T,De)}let _t=!1;Q.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==mn.state.version||Ze.outputColorSpace!==We||$.isBatchedMesh&&Ze.batching===!1||!$.isBatchedMesh&&Ze.batching===!0||$.isInstancedMesh&&Ze.instancing===!1||!$.isInstancedMesh&&Ze.instancing===!0||$.isSkinnedMesh&&Ze.skinning===!1||!$.isSkinnedMesh&&Ze.skinning===!0||$.isInstancedMesh&&Ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ze.instancingColor===!1&&$.instanceColor!==null||Ze.envMap!==Xe||Q.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Re.numPlanes||Ze.numIntersection!==Re.numIntersection)||Ze.vertexAlphas!==$e||Ze.vertexTangents!==qe||Ze.morphTargets!==Ye||Ze.morphNormals!==Mt||Ze.morphColors!==Gt||Ze.toneMapping!==ft||ae.isWebGL2===!0&&Ze.morphTargetsCount!==gt)&&(_t=!0):(_t=!0,Ze.__version=Q.version);let An=Ze.currentProgram;_t===!0&&(An=Wn(Q,k,$));let Ys=!1,Xn=!1,gn=!1,It=An.getUniforms(),X=Ze.uniforms;if(W.useProgram(An.program)&&(Ys=!0,Xn=!0,gn=!0),Q.id!==H&&(H=Q.id,Xn=!0),Ys||M!==T){It.setValue(L,"projectionMatrix",T.projectionMatrix),It.setValue(L,"viewMatrix",T.matrixWorldInverse);let De=It.map.cameraPosition;De!==void 0&&De.setValue(L,ze.setFromMatrixPosition(T.matrixWorld)),ae.logarithmicDepthBuffer&&It.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&It.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Xn=!0,gn=!0)}if($.isSkinnedMesh){It.setOptional(L,$,"bindMatrix"),It.setOptional(L,$,"bindMatrixInverse");let De=$.skeleton;De&&(ae.floatVertexTextures?(De.boneTexture===null&&De.computeBoneTexture(),It.setValue(L,"boneTexture",De.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(It.setOptional(L,$,"batchingTexture"),It.setValue(L,"batchingTexture",$._matricesTexture,y));let Te=J.morphAttributes;if((Te.position!==void 0||Te.normal!==void 0||Te.color!==void 0&&ae.isWebGL2===!0)&&R.update($,J,An),(Xn||Ze.receiveShadow!==$.receiveShadow)&&(Ze.receiveShadow=$.receiveShadow,It.setValue(L,"receiveShadow",$.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(X.envMap.value=Xe,X.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),Xn&&(It.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ze.needsLights&&Xs(X,gn),Le&&Q.fog===!0&&se.refreshFogUniforms(X,Le),se.refreshMaterialUniforms(X,Q,j,O,we),ji.upload(L,Hs(Ze),X,y)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ji.upload(L,Hs(Ze),X,y),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&It.setValue(L,"center",$.center),It.setValue(L,"modelViewMatrix",$.modelViewMatrix),It.setValue(L,"normalMatrix",$.normalMatrix),It.setValue(L,"modelMatrix",$.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let De=Q.uniformsGroups;for(let Ne=0,Ge=De.length;Ne<Ge;Ne++)if(ae.isWebGL2){let it=De[Ne];ke.update(it,An),ke.bind(it,An)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return An}function Xs(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function qs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,k,J){ue.get(T.texture).__webglTexture=k,ue.get(T.depthTexture).__webglTexture=J;let Q=ue.get(T);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=J===void 0,Q.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,k){let J=ue.get(T);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,J=0){C=T,E=k,w=J;let Q=!0,$=null,Le=!1,Be=!1;if(T){let Xe=ue.get(T);Xe.__useDefaultFramebuffer!==void 0?(W.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1):Xe.__webglFramebuffer===void 0?y.setupRenderTarget(T):Xe.__hasExternalTextures&&y.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);let $e=T.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Be=!0);let qe=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[k])?$=qe[k][J]:$=qe[k],Le=!0):ae.isWebGL2&&T.samples>0&&y.useMultisampledRTT(T)===!1?$=ue.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[J]:$=qe,A.copy(T.viewport),F.copy(T.scissor),K=T.scissorTest}else A.copy(q).multiplyScalar(j).floor(),F.copy(ne).multiplyScalar(j).floor(),K=fe;if(W.bindFramebuffer(L.FRAMEBUFFER,$)&&ae.drawBuffers&&Q&&W.drawBuffers(T,$),W.viewport(A),W.scissor(F),W.setScissorTest(K),Le){let Xe=ue.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Xe.__webglTexture,J)}else if(Be){let Xe=ue.get(T.texture),$e=k||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,J||0,$e)}H=-1},this.readRenderTargetPixels=function(T,k,J,Q,$,Le,Be){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(We=We[Be]),We){W.bindFramebuffer(L.FRAMEBUFFER,We);try{let Xe=T.texture,$e=Xe.format,qe=Xe.type;if($e!==bn&&le.convert($e)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=qe===Sn&&(te.has("EXT_color_buffer_half_float")||ae.isWebGL2&&te.has("EXT_color_buffer_float"));if(qe!==ni&&le.convert(qe)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===jn&&(ae.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Q&&J>=0&&J<=T.height-$&&L.readPixels(k,J,Q,$,le.convert($e),le.convert(qe),Le)}finally{let Xe=C!==null?ue.get(C).__webglFramebuffer:null;W.bindFramebuffer(L.FRAMEBUFFER,Xe)}}},this.copyFramebufferToTexture=function(T,k,J=0){let Q=Math.pow(2,-J),$=Math.floor(k.image.width*Q),Le=Math.floor(k.image.height*Q);y.setTexture2D(k,0),L.copyTexSubImage2D(L.TEXTURE_2D,J,0,0,T.x,T.y,$,Le),W.unbindTexture()},this.copyTextureToTexture=function(T,k,J,Q=0){let $=k.image.width,Le=k.image.height,Be=le.convert(J.format),We=le.convert(J.type);y.setTexture2D(J,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment),k.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Q,T.x,T.y,$,Le,Be,We,k.image.data):k.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Q,T.x,T.y,k.mipmaps[0].width,k.mipmaps[0].height,Be,k.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,Q,T.x,T.y,Be,We,k.image),Q===0&&J.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),W.unbindTexture()},this.copyTextureToTexture3D=function(T,k,J,Q,$=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=T.max.x-T.min.x+1,Be=T.max.y-T.min.y+1,We=T.max.z-T.min.z+1,Xe=le.convert(Q.format),$e=le.convert(Q.type),qe;if(Q.isData3DTexture)y.setTexture3D(Q,0),qe=L.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)y.setTexture2DArray(Q,0),qe=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ye=L.getParameter(L.UNPACK_ROW_LENGTH),Mt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gt=L.getParameter(L.UNPACK_SKIP_PIXELS),ft=L.getParameter(L.UNPACK_SKIP_ROWS),Kt=L.getParameter(L.UNPACK_SKIP_IMAGES),gt=J.isCompressedTexture?J.mipmaps[$]:J.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,gt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,T.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,T.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,T.min.z),J.isDataTexture||J.isData3DTexture?L.texSubImage3D(qe,$,k.x,k.y,k.z,Le,Be,We,Xe,$e,gt.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(qe,$,k.x,k.y,k.z,Le,Be,We,Xe,gt.data)):L.texSubImage3D(qe,$,k.x,k.y,k.z,Le,Be,We,Xe,$e,gt),L.pixelStorei(L.UNPACK_ROW_LENGTH,Ye),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ft),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt),$===0&&Q.generateMipmaps&&L.generateMipmap(qe),W.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?y.setTextureCube(T,0):T.isData3DTexture?y.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?y.setTexture2DArray(T,0):y.setTexture2D(T,0),W.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,W.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Jo?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===oa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Lt?Mi:eh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Mi?Lt:zn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ao=class extends Es{};Ao.prototype.isWebGL1Renderer=!0;var Xr=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var qr=class extends sn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Bt,h=Bt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cs=class extends si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new P,Dc=new P,Nc=new ht,Qa=new Si,_r=new bi,Yr=class extends an{constructor(e=new tt,t=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uc.fromBufferAttribute(t,s-1),Dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uc.distanceTo(Dc);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,e.ray.intersectsSphere(_r)===!1)return;Nc.copy(s).invert(),Qa.copy(e.ray).applyMatrix4(Nc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new P,h=new P,u=new P,d=new P,p=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let f=Math.max(0,o.start),b=Math.min(g.count,o.start+o.count);for(let v=f,S=b-1;v<S;v+=p){let E=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(m,E),h.fromBufferAttribute(m,w),Qa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let H=e.ray.origin.distanceTo(d);H<e.near||H>e.far||t.push({distance:H,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,o.start),b=Math.min(m.count,o.start+o.count);for(let v=f,S=b-1;v<S;v+=p){if(c.fromBufferAttribute(m,v),h.fromBufferAttribute(m,v+1),Qa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var Rs=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fc=new ht,Eo=new Si,yr=new bi,Mr=new P,Tt=class extends an{constructor(e=new tt,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),yr.radius+=r,e.ray.intersectsSphere(yr)===!1)return;Fc.copy(s).invert(),Eo.copy(e.ray).applyMatrix4(Fc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Mr.fromBufferAttribute(u,m),Oc(Mr,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Mr.fromBufferAttribute(u,g),Oc(Mr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oc(i,e,t,n,s,r,o){let a=Eo.distanceSqToPoint(i);if(a<t){let l=new P;Eo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ce:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,l=new ht;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ps=class extends pn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new ce,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Co=class extends Ps{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jo(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var br=new P,eo=new jo,to=new jo,no=new jo,Ti=class extends pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),c=br);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),eo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),to.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),no.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),to.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),no.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(eo.calc(l),to.calc(l),no.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Hg(i,e){let t=1-i;return t*t*e}function Wg(i,e){return 2*(1-i)*i*e}function Xg(i,e){return i*i*e}function ys(i,e,t,n){return Hg(i,e)+Wg(i,t)+Xg(i,n)}function qg(i,e){let t=1-i;return t*t*t*e}function Yg(i,e){let t=1-i;return 3*t*t*i*e}function Zg(i,e){return 3*(1-i)*i*i*e}function Jg(i,e){return i*i*i*e}function Ms(i,e,t,n,s){return qg(i,e)+Yg(i,t)+Zg(i,n)+Jg(i,s)}var Zr=class extends pn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(e,s.x,r.x,o.x,a.x),Ms(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends pn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ms(e,s.x,r.x,o.x,a.x),Ms(e,s.y,r.y,o.y,a.y),Ms(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jr=class extends pn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends pn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends pn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ys(e,s.x,r.x,o.x),ys(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends pn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ys(e,s.x,r.x,o.x),ys(e,s.y,r.y,o.y),ys(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bc(a,l.x,c.x,h.x,u.x),Bc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},Qr=Object.freeze({__proto__:null,ArcCurve:Co,CatmullRomCurve3:Ti,CubicBezierCurve:Zr,CubicBezierCurve3:Ro,EllipseCurve:Ps,LineCurve:Jr,LineCurve3:Po,QuadraticBezierCurve:$r,QuadraticBezierCurve3:Kr,SplineCurve:jr}),Lo=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qr[s.type]().fromJSON(s))}return this}},ea=class extends Lo{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jr(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $r(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Zr(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ps(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ss=class extends ea{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ea().fromJSON(s))}return this}},$g={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=uh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=t0(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Ls(r,o,t,a,l,p,0),o}};function uh(i,e,t,n,s){let r,o;if(s===d0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=zc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=zc(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(Us(o),o=o.next),o}function wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ca(t,t.next)||wt(t.prev,t,t.next)===0)){if(Us(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ls(i,e,t,n,s,r,o){if(!i)return;!o&&r&&a0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?jg(i,n,s,r):Kg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Us(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Qg(wi(i),e,t),Ls(i,e,t,n,s,r,2)):o===2&&e0(i,e,t,n,s,r):Ls(wi(i),e,t,n,s,r,1);break}}}function Kg(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&$i(s,a,r,l,o,c,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=Io(p,g,e,t,n),b=Io(x,m,e,t,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=f&&S&&S.z<=b;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&$i(a,h,l,u,c,d,v.x,v.y)&&wt(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&$i(a,h,l,u,c,d,S.x,S.y)&&wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&$i(a,h,l,u,c,d,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&$i(a,h,l,u,c,d,S.x,S.y)&&wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Qg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&dh(s,n,n.next,r)&&Is(s,r)&&Is(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Us(n),Us(n.next),n=i=r),n=n.next}while(n!==i);return wi(n)}function e0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&c0(o,a)){let l=fh(o,a);o=wi(o,o.next),l=wi(l,l.next),Ls(o,e,t,n,s,r,0),Ls(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function t0(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=uh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(l0(c));for(s.sort(n0),r=0;r<s.length;r++)t=i0(s[r],t);return t}function n0(i,e){return i.x-e.x}function i0(i,e){let t=s0(i,e);if(!t)return e;let n=fh(t,i);return wi(n,n.next),wi(t,t.next)}function s0(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&$i(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Is(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&r0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function r0(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function a0(i,e,t,n){let s=i;do s.z===0&&(s.z=Io(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o0(s)}function o0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Io(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function l0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function $i(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function c0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!h0(i,e)&&(Is(i,e)&&Is(e,i)&&u0(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||ca(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ca(i,e){return i.x===e.x&&i.y===e.y}function dh(i,e,t,n){let s=Tr(wt(i,e,t)),r=Tr(wt(i,e,n)),o=Tr(wt(t,n,i)),a=Tr(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Sr(i,t,e)||r===0&&Sr(i,n,e)||o===0&&Sr(t,i,n)||a===0&&Sr(t,e,n))}function Sr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Tr(i){return i>0?1:i<0?-1:0}function h0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&dh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Is(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function u0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function fh(i,e){let t=new Uo(i.i,i.x,i.y),n=new Uo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zc(i,e,t,n){let s=new Uo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Us(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];kc(e),Vc(n,e);let o=e.length;t.forEach(kc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Vc(n,t[l]);let a=$g.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Vc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ds=class i extends tt{constructor(e=new ss([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:f0,v,S=!1,E,w,C,H;f&&(v=f.getSpacedPoints(h),S=!0,d=!1,E=f.computeFrenetFrames(h,!1),w=new P,C=new P,H=new P),d||(m=0,p=0,g=0,x=0);let M=a.extractPoints(c),A=M.shape,F=M.holes;if(!bs.isClockWise(A)){A=A.reverse();for(let L=0,_e=F.length;L<_e;L++){let te=F[L];bs.isClockWise(te)&&(F[L]=te.reverse())}}let oe=bs.triangulateShape(A,F),D=A;for(let L=0,_e=F.length;L<_e;L++){let te=F[L];A=A.concat(te)}function V(L,_e,te){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(_e,te)}let O=A.length,j=oe.length;function G(L,_e,te){let ae,W,ye,ue=L.x-_e.x,y=L.y-_e.y,_=te.x-L.x,B=te.y-L.y,U=ue*ue+y*y,z=ue*B-y*_;if(Math.abs(z)>Number.EPSILON){let N=Math.sqrt(U),pe=Math.sqrt(_*_+B*B),se=_e.x-y/N,de=_e.y+ue/N,he=te.x-B/pe,Re=te.y+_/pe,ie=((he-se)*B-(Re-de)*_)/(ue*B-y*_);ae=se+ue*ie-L.x,W=de+y*ie-L.y;let Oe=ae*ae+W*W;if(Oe<=2)return new ce(ae,W);ye=Math.sqrt(Oe/2)}else{let N=!1;ue>Number.EPSILON?_>Number.EPSILON&&(N=!0):ue<-Number.EPSILON?_<-Number.EPSILON&&(N=!0):Math.sign(y)===Math.sign(B)&&(N=!0),N?(ae=-y,W=ue,ye=Math.sqrt(U)):(ae=ue,W=y,ye=Math.sqrt(U/2))}return new ce(ae/ye,W/ye)}let Z=[];for(let L=0,_e=D.length,te=_e-1,ae=L+1;L<_e;L++,te++,ae++)te===_e&&(te=0),ae===_e&&(ae=0),Z[L]=G(D[L],D[te],D[ae]);let q=[],ne,fe=Z.concat();for(let L=0,_e=F.length;L<_e;L++){let te=F[L];ne=[];for(let ae=0,W=te.length,ye=W-1,ue=ae+1;ae<W;ae++,ye++,ue++)ye===W&&(ye=0),ue===W&&(ue=0),ne[ae]=G(te[ae],te[ye],te[ue]);q.push(ne),fe=fe.concat(ne)}for(let L=0;L<m;L++){let _e=L/m,te=p*Math.cos(_e*Math.PI/2),ae=g*Math.sin(_e*Math.PI/2)+x;for(let W=0,ye=D.length;W<ye;W++){let ue=V(D[W],Z[W],ae);ge(ue.x,ue.y,-te)}for(let W=0,ye=F.length;W<ye;W++){let ue=F[W];ne=q[W];for(let y=0,_=ue.length;y<_;y++){let B=V(ue[y],ne[y],ae);ge(B.x,B.y,-te)}}}let Y=g+x;for(let L=0;L<O;L++){let _e=d?V(A[L],fe[L],Y):A[L];S?(C.copy(E.normals[0]).multiplyScalar(_e.x),w.copy(E.binormals[0]).multiplyScalar(_e.y),H.copy(v[0]).add(C).add(w),ge(H.x,H.y,H.z)):ge(_e.x,_e.y,0)}for(let L=1;L<=h;L++)for(let _e=0;_e<O;_e++){let te=d?V(A[_e],fe[_e],Y):A[_e];S?(C.copy(E.normals[L]).multiplyScalar(te.x),w.copy(E.binormals[L]).multiplyScalar(te.y),H.copy(v[L]).add(C).add(w),ge(H.x,H.y,H.z)):ge(te.x,te.y,u/h*L)}for(let L=m-1;L>=0;L--){let _e=L/m,te=p*Math.cos(_e*Math.PI/2),ae=g*Math.sin(_e*Math.PI/2)+x;for(let W=0,ye=D.length;W<ye;W++){let ue=V(D[W],Z[W],ae);ge(ue.x,ue.y,u+te)}for(let W=0,ye=F.length;W<ye;W++){let ue=F[W];ne=q[W];for(let y=0,_=ue.length;y<_;y++){let B=V(ue[y],ne[y],ae);S?ge(B.x,B.y+v[h-1].y,v[h-1].x+te):ge(B.x,B.y,u+te)}}}ee(),me();function ee(){let L=s.length/3;if(d){let _e=0,te=O*_e;for(let ae=0;ae<j;ae++){let W=oe[ae];Ue(W[2]+te,W[1]+te,W[0]+te)}_e=h+m*2,te=O*_e;for(let ae=0;ae<j;ae++){let W=oe[ae];Ue(W[0]+te,W[1]+te,W[2]+te)}}else{for(let _e=0;_e<j;_e++){let te=oe[_e];Ue(te[2],te[1],te[0])}for(let _e=0;_e<j;_e++){let te=oe[_e];Ue(te[0]+O*h,te[1]+O*h,te[2]+O*h)}}n.addGroup(L,s.length/3-L,0)}function me(){let L=s.length/3,_e=0;we(D,_e),_e+=D.length;for(let te=0,ae=F.length;te<ae;te++){let W=F[te];we(W,_e),_e+=W.length}n.addGroup(L,s.length/3-L,1)}function we(L,_e){let te=L.length;for(;--te>=0;){let ae=te,W=te-1;W<0&&(W=L.length-1);for(let ye=0,ue=h+m*2;ye<ue;ye++){let y=O*ye,_=O*(ye+1),B=_e+ae+y,U=_e+W+y,z=_e+W+_,N=_e+ae+_;ze(B,U,z,N)}}}function ge(L,_e,te){l.push(L),l.push(_e),l.push(te)}function Ue(L,_e,te){Ie(L),Ie(_e),Ie(te);let ae=s.length/3,W=b.generateTopUV(n,s,ae-3,ae-2,ae-1);ve(W[0]),ve(W[1]),ve(W[2])}function ze(L,_e,te,ae){Ie(L),Ie(_e),Ie(ae),Ie(_e),Ie(te),Ie(ae);let W=s.length/3,ye=b.generateSideWallUV(n,s,W-6,W-3,W-2,W-1);ve(ye[0]),ve(ye[1]),ve(ye[3]),ve(ye[1]),ve(ye[2]),ve(ye[3])}function Ie(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function ve(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return p0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qr[s.type]().fromJSON(s)),new i(n,e.options)}},f0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ce(r,o),new ce(a,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ce(o,1-l),new ce(c,1-u),new ce(d,1-g),new ce(x,1-f)]:[new ce(a,1-l),new ce(h,1-u),new ce(p,1-g),new ce(m,1-f)]}};function p0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ta=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let b=[],v=f/n,S=0;f===0&&o===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let w=E/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+S,1-v),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let v=h[f][b+1],S=h[f][b],E=h[f+1][b],w=h[f+1][b+1];(f!==0||o>0)&&p.push(v,S,w),(f!==n-1||l<Math.PI)&&p.push(S,E,w)}this.setIndex(p),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var na=class i extends tt{constructor(e=new Kr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ce,h=new P,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(p,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),b(),f()}function m(v){h=e.getPointAt(v/t,h);let S=o.normals[v],E=o.binormals[v];for(let w=0;w<=s;w++){let C=w/s*Math.PI*2,H=Math.sin(C),M=-Math.cos(C);l.x=M*S.x+H*E.x,l.y=M*S.y+H*E.y,l.z=M*S.z+H*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let S=1;S<=s;S++){let E=(s+1)*(v-1)+(S-1),w=(s+1)*v+(S-1),C=(s+1)*v+S,H=(s+1)*(v-1)+S;g.push(E,w,H),g.push(w,C,H)}}function b(){for(let v=0;v<=t;v++)for(let S=0;S<=s;S++)c.x=v/t,c.y=S/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ia=class extends je{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function wr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Do=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,a=2*t-n;break;case Xl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:o=e,l=2*n-t;break;case Xl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,S=p*m-p*x;for(let E=0;E!==a;++E)r[E]=f*o[h+E]+b*o[c+E]+v*o[l+E]+S*o[u+E];return r}},No=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Fo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Cr:t=this.InterpolantFactoryMethodLinear;break;case Pa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Cr;case this.InterpolantFactoryMethodSmooth:return Pa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Cr;var Ai=class extends Tn{};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Er;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Tn{};Oo.prototype.ValueTypeName="color";var Bo=class extends Tn{};Bo.prototype.ValueTypeName="number";var zo=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ns=class extends Tn{InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.DefaultInterpolation=Cr;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Tn{};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Er;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends Tn{};ko.prototype.ValueTypeName="vector";var Gc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Vo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},g0=new Vo,Fs=class{constructor(e){this.manager=e!==void 0?e:g0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Go=class extends Fs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Gc.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ws("img");function l(){h(),Gc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var sa=class extends Fs{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new Go(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ra=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Hc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Hc(){return(typeof performance>"u"?Date:performance).now()}var Qo="\\[\\]\\.:\\/",v0=new RegExp("["+Qo+"]","g"),el="[^"+Qo+"]",x0="[^"+Qo.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",el),y0=/(WCOD+)?/.source.replace("WCOD",x0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",el),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",el),S0=new RegExp("^"+_0+y0+M0+b0+"$"),T0=["material","materials","bones","map"],Ho=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v0,"")}static parseTrackName(e){let t=S0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Ho;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V0=new Float32Array(1);var Os=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var ph={type:"change"},tl={type:"start"},mh={type:"end"},ha=new Si,gh=new yn,w0=Math.cos(70*Ke.DEG2RAD),ua=class extends Pn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Ri.ROTATE,TWO:Ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",N),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",N),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(ph),n.update(),r=s.NONE},this.update=(function(){let R=new P,re=new rn().setFromUnitVectors(e.up,new P(0,1,0)),xe=re.clone().invert(),le=new P,Pe=new rn,ke=new P,He=2*Math.PI;return function(Se=null){let I=n.object.position;R.copy(I).sub(n.target),R.applyQuaternion(re),a.setFromVector3(R),n.autoRotate&&r===s.NONE&&F(M(Se)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let Me=n.minAzimuthAngle,be=n.maxAzimuthAngle;isFinite(Me)&&isFinite(be)&&(Me<-Math.PI?Me+=He:Me>Math.PI&&(Me-=He),be<-Math.PI?be+=He:be>Math.PI&&(be-=He),Me<=be?a.theta=Math.max(Me,Math.min(be,a.theta)):a.theta=a.theta>(Me+be)/2?Math.max(Me,a.theta):Math.min(be,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&w||n.object.isOrthographicCamera?a.radius=Z(a.radius):a.radius=Z(a.radius*c),R.setFromSpherical(a),R.applyQuaternion(xe),I.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Ve=!1;if(n.zoomToCursor&&w){let Ee=null;if(n.object.isPerspectiveCamera){let nt=R.length();Ee=Z(nt*c);let rt=nt-Ee;n.object.position.addScaledVector(S,rt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let nt=new P(E.x,E.y,0);nt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ve=!0;let rt=new P(E.x,E.y,0);rt.unproject(n.object),n.object.position.sub(rt).add(nt),n.object.updateMatrixWorld(),Ee=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ee!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ee).add(n.object.position):(ha.origin.copy(n.object.position),ha.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ha.direction))<w0?e.lookAt(n.target):(gh.setFromNormalAndCoplanarPoint(n.object.up,n.target),ha.intersectPlane(gh,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Ve=!0);return c=1,w=!1,Ve||le.distanceToSquared(n.object.position)>o||8*(1-Pe.dot(n.object.quaternion))>o||ke.distanceToSquared(n.target)>0?(n.dispatchEvent(ph),le.copy(n.object.position),Pe.copy(n.object.quaternion),ke.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",de),n.domElement.removeEventListener("pointerdown",ue),n.domElement.removeEventListener("pointercancel",_),n.domElement.removeEventListener("wheel",z),n.domElement.removeEventListener("pointermove",y),n.domElement.removeEventListener("pointerup",_),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",N),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Os,l=new Os,c=1,h=new P,u=new ce,d=new ce,p=new ce,g=new ce,x=new ce,m=new ce,f=new ce,b=new ce,v=new ce,S=new P,E=new ce,w=!1,C=[],H={};function M(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function A(R){let re=Math.abs(R)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*re)}function F(R){l.theta-=R}function K(R){l.phi-=R}let oe=(function(){let R=new P;return function(xe,le){R.setFromMatrixColumn(le,0),R.multiplyScalar(-xe),h.add(R)}})(),D=(function(){let R=new P;return function(xe,le){n.screenSpacePanning===!0?R.setFromMatrixColumn(le,1):(R.setFromMatrixColumn(le,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(xe),h.add(R)}})(),V=(function(){let R=new P;return function(xe,le){let Pe=n.domElement;if(n.object.isPerspectiveCamera){let ke=n.object.position;R.copy(ke).sub(n.target);let He=R.length();He*=Math.tan(n.object.fov/2*Math.PI/180),oe(2*xe*He/Pe.clientHeight,n.object.matrix),D(2*le*He/Pe.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(oe(xe*(n.object.right-n.object.left)/n.object.zoom/Pe.clientWidth,n.object.matrix),D(le*(n.object.top-n.object.bottom)/n.object.zoom/Pe.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function O(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function j(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function G(R,re){if(!n.zoomToCursor)return;w=!0;let xe=n.domElement.getBoundingClientRect(),le=R-xe.left,Pe=re-xe.top,ke=xe.width,He=xe.height;E.x=le/ke*2-1,E.y=-(Pe/He)*2+1,S.set(E.x,E.y,1).unproject(n.object).sub(n.object.position).normalize()}function Z(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function q(R){u.set(R.clientX,R.clientY)}function ne(R){G(R.clientX,R.clientX),f.set(R.clientX,R.clientY)}function fe(R){g.set(R.clientX,R.clientY)}function Y(R){d.set(R.clientX,R.clientY),p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let re=n.domElement;F(2*Math.PI*p.x/re.clientHeight),K(2*Math.PI*p.y/re.clientHeight),u.copy(d),n.update()}function ee(R){b.set(R.clientX,R.clientY),v.subVectors(b,f),v.y>0?O(A(v.y)):v.y<0&&j(A(v.y)),f.copy(b),n.update()}function me(R){x.set(R.clientX,R.clientY),m.subVectors(x,g).multiplyScalar(n.panSpeed),V(m.x,m.y),g.copy(x),n.update()}function we(R){G(R.clientX,R.clientY),R.deltaY<0?j(A(R.deltaY)):R.deltaY>0&&O(A(R.deltaY)),n.update()}function ge(R){let re=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?K(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(0,n.keyPanSpeed),re=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?K(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(0,-n.keyPanSpeed),re=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(n.keyPanSpeed,0),re=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):V(-n.keyPanSpeed,0),re=!0;break}re&&(R.preventDefault(),n.update())}function Ue(R){if(C.length===1)u.set(R.pageX,R.pageY);else{let re=Oe(R),xe=.5*(R.pageX+re.x),le=.5*(R.pageY+re.y);u.set(xe,le)}}function ze(R){if(C.length===1)g.set(R.pageX,R.pageY);else{let re=Oe(R),xe=.5*(R.pageX+re.x),le=.5*(R.pageY+re.y);g.set(xe,le)}}function Ie(R){let re=Oe(R),xe=R.pageX-re.x,le=R.pageY-re.y,Pe=Math.sqrt(xe*xe+le*le);f.set(0,Pe)}function ve(R){n.enableZoom&&Ie(R),n.enablePan&&ze(R)}function L(R){n.enableZoom&&Ie(R),n.enableRotate&&Ue(R)}function _e(R){if(C.length==1)d.set(R.pageX,R.pageY);else{let xe=Oe(R),le=.5*(R.pageX+xe.x),Pe=.5*(R.pageY+xe.y);d.set(le,Pe)}p.subVectors(d,u).multiplyScalar(n.rotateSpeed);let re=n.domElement;F(2*Math.PI*p.x/re.clientHeight),K(2*Math.PI*p.y/re.clientHeight),u.copy(d)}function te(R){if(C.length===1)x.set(R.pageX,R.pageY);else{let re=Oe(R),xe=.5*(R.pageX+re.x),le=.5*(R.pageY+re.y);x.set(xe,le)}m.subVectors(x,g).multiplyScalar(n.panSpeed),V(m.x,m.y),g.copy(x)}function ae(R){let re=Oe(R),xe=R.pageX-re.x,le=R.pageY-re.y,Pe=Math.sqrt(xe*xe+le*le);b.set(0,Pe),v.set(0,Math.pow(b.y/f.y,n.zoomSpeed)),O(v.y),f.copy(b);let ke=(R.pageX+re.x)*.5,He=(R.pageY+re.y)*.5;G(ke,He)}function W(R){n.enableZoom&&ae(R),n.enablePan&&te(R)}function ye(R){n.enableZoom&&ae(R),n.enableRotate&&_e(R)}function ue(R){n.enabled!==!1&&(C.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",y),n.domElement.addEventListener("pointerup",_)),he(R),R.pointerType==="touch"?pe(R):B(R))}function y(R){n.enabled!==!1&&(R.pointerType==="touch"?se(R):U(R))}function _(R){Re(R),C.length===0&&(n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",y),n.domElement.removeEventListener("pointerup",_)),n.dispatchEvent(mh),r=s.NONE}function B(R){let re;switch(R.button){case 0:re=n.mouseButtons.LEFT;break;case 1:re=n.mouseButtons.MIDDLE;break;case 2:re=n.mouseButtons.RIGHT;break;default:re=-1}switch(re){case Ci.DOLLY:if(n.enableZoom===!1)return;ne(R),r=s.DOLLY;break;case Ci.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;fe(R),r=s.PAN}else{if(n.enableRotate===!1)return;q(R),r=s.ROTATE}break;case Ci.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;q(R),r=s.ROTATE}else{if(n.enablePan===!1)return;fe(R),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(tl)}function U(R){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Y(R);break;case s.DOLLY:if(n.enableZoom===!1)return;ee(R);break;case s.PAN:if(n.enablePan===!1)return;me(R);break}}function z(R){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(R.preventDefault(),n.dispatchEvent(tl),we(R),n.dispatchEvent(mh))}function N(R){n.enabled===!1||n.enablePan===!1||ge(R)}function pe(R){switch(ie(R),C.length){case 1:switch(n.touches.ONE){case Ri.ROTATE:if(n.enableRotate===!1)return;Ue(R),r=s.TOUCH_ROTATE;break;case Ri.PAN:if(n.enablePan===!1)return;ze(R),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Ri.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ve(R),r=s.TOUCH_DOLLY_PAN;break;case Ri.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;L(R),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(tl)}function se(R){switch(ie(R),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;_e(R),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;te(R),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;W(R),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ye(R),n.update();break;default:r=s.NONE}}function de(R){n.enabled!==!1&&R.preventDefault()}function he(R){C.push(R.pointerId)}function Re(R){delete H[R.pointerId];for(let re=0;re<C.length;re++)if(C[re]==R.pointerId){C.splice(re,1);return}}function ie(R){let re=H[R.pointerId];re===void 0&&(re=new ce,H[R.pointerId]=re),re.set(R.pageX,R.pageY)}function Oe(R){let re=R.pointerId===C[0]?C[1]:C[0];return H[re]}n.domElement.addEventListener("contextmenu",de),n.domElement.addEventListener("pointerdown",ue),n.domElement.addEventListener("pointercancel",_),n.domElement.addEventListener("wheel",z,{passive:!1}),this.update()}};var da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var on=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},A0=new As(-1,1,1,-1,0,1),nl=class extends tt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},E0=new nl,oi=class{constructor(e){this._mesh=new St(E0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,A0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fa=class extends on{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof je?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ai.clone(e.uniforms),this.material=new je({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new oi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var zs=class extends on{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},pa=class extends on{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ma=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fa(da),this.copyPass.material.blending=Rn,this.clock=new ra}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}zs!==void 0&&(o instanceof zs?n=!0:o instanceof pa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ga=class extends on{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Fe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var vh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var os=class i extends on{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(r,o,{type:Sn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Zt(r,o,{type:Sn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Zt(r,o,{type:Sn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=vh;this.highPassUniforms=ai.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new je({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ce(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=da;this.copyUniforms=ai.clone(h.uniforms),this.blendMaterial=new je({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ut,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Fe,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new oi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new je({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new je({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};os.BlurDirectionX=new ce(1,0);os.BlurDirectionY=new ce(0,1);var xh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var va=class extends on{constructor(){super();let e=xh;this.uniforms=ai.clone(e.uniforms),this.material=new ia({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new oi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yo&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var At=new Qn,xa=new P,_h=new ce,yh=new ce,Mh=new ce,_a=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,s=e?e.count/3:t.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;e&&(h=e.getX(h),u=e.getX(u),d=e.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),At.a.fromBufferAttribute(t,h),At.b.fromBufferAttribute(t,u),At.c.fromBufferAttribute(t,d),c*=At.getArea(),r[l]=c}let o=new Float32Array(s),a=0;for(let l=0;l<s;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,s){let r=this.sampleFaceIndex();return this.sampleFace(r,e,t,n,s)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,s=t.length-1,r=-1;for(;n<=s;){let o=Math.ceil((n+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?s=o-1:n=o+1}return r}sampleFace(e,t,n,s,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),At.a.fromBufferAttribute(this.positionAttribute,c),At.b.fromBufferAttribute(this.positionAttribute,h),At.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(At.a,o).addScaledVector(At.b,a).addScaledVector(At.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(At.a.fromBufferAttribute(this.normalAttribute,c),At.b.fromBufferAttribute(this.normalAttribute,h),At.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(At.a,o).addScaledVector(At.b,a).addScaledVector(At.c,1-(o+a)).normalize()):At.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(At.a.fromBufferAttribute(this.colorAttribute,c),At.b.fromBufferAttribute(this.colorAttribute,h),At.c.fromBufferAttribute(this.colorAttribute,u),xa.set(0,0,0).addScaledVector(At.a,o).addScaledVector(At.b,a).addScaledVector(At.c,1-(o+a)),s.r=xa.x,s.g=xa.y,s.b=xa.z),r!==void 0&&this.uvAttribute!==void 0&&(_h.fromBufferAttribute(this.uvAttribute,c),yh.fromBufferAttribute(this.uvAttribute,h),Mh.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(_h,o).addScaledVector(yh,a).addScaledVector(Mh,1-(o+a))),this}};function ks(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=e.length/8;for(let o=0;o<i;o++){let a=Math.floor((o+.5)*r/i)*8;t.set(e.subarray(a,a+3),o*3),n.set(e.subarray(a+3,a+6),o*3),s[o]=e[a+6]}return{positions:t,colors:n,accent:s}}function bh(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=Math.ceil(i*.74);for(let o=0;o<i;o++){let a=o>=r,l=a?e.butterfly:e.corgi,c=a?i-r:r,h=a?o-r:o,u=Math.floor((h+.5)*(l.length/8)/c)*8,d=a?.76:1;t.set([l[u]*d*(a?1:-1)+(a?.22:0),l[u+1]*d+(a?2:-.6),l[u+2]*d],o*3);let g=Math.max(l[u+3],l[u+4],l[u+5])<.07?1.04:a?1.38:1.24;n.set([l[u+3]*g,l[u+4]*g,l[u+5]*g],o*3),s[o]=l[u+6]}return{positions:t,colors:n,accent:s}}function Sh(i,e,t){let n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i),o=new P(-.3,.75,1).normalize(),a=new Fe,l=new ht().makeRotationY(-.12),c=new P,h=new P,u=new Fe("#cf925d"),d=new Fe("#fff0ca"),p=[],g=.52,x=1.05,m=-1.15,f=(v,S,E)=>[v*g+x,S*g+m,E*g];for(let v of[-1,1]){let S=v*.23,E=[[1.73,4.07,S],[1.56,4.48,S*1.3],[1.31,4.85,S*1.6],[1.08,5.15,S*1.85],[.88,5.45,S*2]];for(let w=0;w<E.length-1;w++)p.push({a:f(...E[w]),b:f(...E[w+1]),radius:.02});for(let[w,C]of[[[1.56,4.48,S*1.3],[1.89,4.94,S*1.2]],[[1.31,4.85,S*1.6],[1.54,5.3,S*1.9]],[[1.08,5.15,S*1.85],[1.23,5.6,S*2.1]]])p.push({a:f(...w),b:f(...C),radius:.014})}let b=[];for(let v of[-1,1]){let S=new Ti([new P(-.35,-.38,v*.27),new P(.2,-.2,v*.29),new P(.72,-.02,v*.26),new P(1.59,.15,v*.19)]);b.push(S)}for(let v=0;v<i;v++){let S=v/i,E=0;if(S<.45){let w=Math.floor(Math.random()*(e.length/7))*7,C=e[w+2]<-.04&&e[w+1]<1.65?(e[w]>.2?.3:-.28)*(1-e[w+1]/1.65):0;c.set((e[w]+C)*g+x,e[w+1]*g+m,e[w+2]*g),h.set(e[w+3],e[w+4],e[w+5]);let H=e[w+6];a.copy(u).lerp(d,Ke.clamp((c.y+1.3)/3.5,0,1)),a.multiplyScalar(.32+.65*Math.max(0,h.dot(o))),H===1&&a.multiplyScalar(.39),H===5&&a.multiplyScalar(.015),H===6&&a.copy(d).multiplyScalar(.8),H===2&&a.multiplyScalar(1.12)}else if(S<.88){let w=Math.floor(Math.random()*(t.positions.length/3))*3;c.set(t.positions[w]*.55-1.26,t.positions[w+1]*.55-.6,t.positions[w+2]*.55),a.setRGB(t.colors[w],t.colors[w+1],t.colors[w+2]),a.multiplyScalar(.83)}else if(S<.955){let w=p[Math.floor(Math.random()*p.length)],C=Math.random();c.set(...w.a).lerp(new P(...w.b),C),c.x+=(Math.random()-.5)*w.radius,c.y+=(Math.random()-.5)*w.radius,c.z+=(Math.random()-.5)*w.radius,a.copy(d).multiplyScalar(.66+Math.random()*.35),E=1}else if(S<.985)c.copy(b[v%2].getPoint(Math.random())),c.z+=(Math.random()-.5)*.014,a.copy(d).multiplyScalar(.58),E=1;else{let w=Math.random()*Math.PI*2;c.set(1.62+Math.cos(w)*.13,.16+Math.sin(w)*.2,Math.cos(w)*.27),a.copy(d).multiplyScalar(.75),E=1}c.applyMatrix4(l),n.set([c.x,c.y,c.z],v*3),s.set([a.r,a.g,a.b],v*3),r[v]=E}return{positions:n,colors:s,accent:r}}var Ma=Math.PI*2,$t=Math.random;function C0(i,e,t){let n=$t()*2-1,s=$t()*Ma,r=Math.sqrt(1-n*n);return[i[0]+Math.cos(s)*r*e[0],i[1]+n*e[1],i[2]+Math.sin(s)*r*e[2],t]}var il=["#b04e2d","#e49a55","#edb587","#f4d6b1","#fff0ce"].map(i=>new Fe(i)),R0=new Fe("#ed9d99");function P0(i,e,t,n,s){let o=Ke.clamp(.46+e*.13+i*.065,0,.999)*(il.length-1),a=Math.floor(o),l=il[a].clone().lerp(il[Math.min(a+1,4)],o-a);l.lerp(R0,Math.max(0,Math.sin(i*.8-t*.7))*.4);let c=n?.38+.62*Math.max(0,n.dot(new P(-.35,.7,1).normalize())):.68+$t()*.32;return l.multiplyScalar(c*(s===1?1.35:s===2?1.12:.9)),l}function Th(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i);for(let r=0;r<i;r++){let o=e(r);t.set(o.slice(0,3),r*3);let a=o[5]||P0(o[0],o[1],o[2],o[4],o[3]);n.set([a.r,a.g,a.b],r*3),s[r]=o[3]===1?1:0}return{positions:t,colors:n,accent:s}}function L0(){let i=new ss;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.115:.27,s=Math.cos(t)*n,r=Math.sin(t)*n;e?i.lineTo(s,r):i.moveTo(s,r)}return i.closePath(),i}function sl(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){let s=new St(i);return s.position.set(...e),s.rotation.set(...t),s.scale.set(...n),s.updateMatrix(),i.applyMatrix4(s.matrix),new _a(s).build()}function wh(i,e,t=0){let n=e.reduce((l,c)=>l+c.weight,0),s=new P,r=new P,o=new ht().makeRotationY(t),a=Th(i,()=>{let l=$t()*n,c=e[0];for(let h of e)if(l-=h.weight,l<=0){c=h;break}return c.sampler.sample(s,r),s.applyMatrix4(o),r.transformDirection(o),[s.x,s.y,s.z,c.kind||0,r]});return e.forEach(l=>l.sampler.geometry.dispose()),a}function ya(i,e=.04){return new na(new Ti(i.map(t=>new P(...t))),80,e,7,!1)}function I0(i){let e=sl(new Ds(L0(),{depth:.08,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),[0,2.65,-.04]),t=new P,n=new P,s=Array.from({length:55},(o,a)=>{let l=(a+.5)/55,c=l*31.5+.4,h=(1-l)*1.82;return[Math.cos(c)*h,-2.15+l*4.45,Math.sin(c)*h,.035+$t()*.045]}),r=Th(i,o=>{let a=o/i;if(a>.982)return e.sample(t,n),[t.x,t.y,t.z,1,n];if(a>.948){let S=s[o%55],E=C0(S,[S[3],S[3],S[3]],1);return[E[0],E[1],E[2],1]}if(a>.813){let S=$t(),E=S*Ma*4.4,w=(1-S)*1.78+.035;return[Math.cos(E)*w,-2.11+S*4.46,Math.sin(E)*w,1]}if(a>.799)return[($t()-.5)*.14,-2.5+$t()*.53,($t()-.5)*.14,0];let l=Math.floor($t()*27),c=l/27,h=-2.12+c*4.48,u=Math.floor($t()*11),d=u*Ma/11+l*.52,p=(1-c)*1.83,g=Math.pow($t(),.56),x=d+($t()-.5)*.13,m=($t()-.5)*.2*(1-c*.65),f=p*g,b=Math.cos(x)*f+Math.sin(x)*m,v=Math.sin(x)*f-Math.cos(x)*m;return[b,h-.2*g+.11*g*g+($t()-.5)*.08,v,0,new P(Math.cos(d)*.45,.5,Math.sin(d)*.45).normalize()]});return e.geometry.dispose(),r}function Vs(i,e,t,n,s=0){let r=[],o=new ht().compose(new P(i,e,t),new rn().setFromEuler(new ns(0,s,0)),new P(n,n,n));function a(l,c,h,u=0){l.translate(...c),l.applyMatrix4(o),r.push({sampler:sl(l),weight:h*n*n,kind:u})}a(new Jt(1.5,1.35,1.5,8,8,8),[0,0,0],36),a(new Jt(1.61,.16,1.61,6,1,6),[0,.68,0],8,2),a(new Jt(.17,1.4,1.52),[0,0,0],8,1),a(new Jt(1.52,1.4,.17),[0,0,0],8,1),a(new Jt(1.63,.025,.17),[0,.775,0],3,1),a(new Jt(.17,.025,1.63),[0,.775,0],3,1);for(let l of[-1,1]){let c=[];for(let h=0;h<=32;h++){let u=h/32*Ma;c.push([l*(.28-.29*Math.cos(u)),.82+.25*Math.sin(u),.23*Math.sin(u)*Math.sin(u*.5)])}a(ya(c,.035),[0,0,0],7,1)}return a(new ta(.11,12,8),[0,.84,0],2,1),r}function U0(i){return wh(i,[...Vs(.25,-.35,.15,1.65,-.15),...Vs(-1.45,-1.15,-.25,.75,.15),...Vs(1.52,-1.22,-.48,.65,-.3)],.4)}function D0(i){let e=[];function t(s,r,o=0,a=[0,0,0]){e.push({sampler:sl(s,a),weight:r,kind:o})}let n=new ss;n.moveTo(-1.9,.94),n.bezierCurveTo(-1.52,.9,-1.68,0,-.95,-.18),n.bezierCurveTo(.12,-.5,1.3,-.02,1.52,.54),n.bezierCurveTo(1.66,.87,1.55,1.05,1.79,1.09),n.bezierCurveTo(2.08,1.13,2.04,.5,1.84,.06),n.bezierCurveTo(1.32,-1.02,-.28,-1.12,-1.28,-.71),n.bezierCurveTo(-1.94,-.44,-2.11,.95,-1.9,.94),n.closePath();for(let s of[-.65,.65]){t(new Ds(n,{depth:.1,bevelEnabled:!0,bevelSize:.045,bevelThickness:.035,bevelSegments:3,curveSegments:30}),25,0,[0,.25,s]),t(ya([[-2.2,-1.24,s],[-1.58,-1.38,s],[.4,-1.38,s],[1.8,-1.12,s],[2.3,-.6,s],[2.35,-.25,s],[2.14,-.18,s],[2.12,-.41,s]],.052),12,1),t(ya([[-1.94,1.18,s],[-1.58,.65,s],[-.95,.08,s],[.35,-.02,s],[1.42,.58,s],[1.78,1.3,s]],.027),6,1);for(let r of[-1.15,.15,1.25])t(ya([[r,-.55,s],[r+.07,-.9,s],[r-.15,-1.34,s]],.035),2,1)}return t(new Jt(2.38,.18,1.38),13,0,[-.22,-.35,0]),t(new Jt(.19,1.26,1.34),10,2,[-1.27,.26,0]),t(new Jt(1,.24,1.32),9,2,[-.62,.05,0]),e.push(...Vs(.61,.3,-.02,.46,.05).map(s=>({...s,weight:s.weight*.6})),...Vs(.97,.33,-.32,.35,.15).map(s=>({...s,weight:s.weight*.6}))),wh(i,e,-.48)}function ls(i,e,t={}){return i===0?I0(e):i===1?ks(e,t.dog):i===2?bh(e,t):i===3?Sh(e,t.deer,D0(e)):U0(e)}function Vt(){return Math.sqrt(-2*Math.log(Math.max(1e-5,Math.random())))*Math.cos(Math.random()*Math.PI*2)}var Eh=new Fe("#bd785b"),Ch=new Fe("#e9b2a7"),Rh=new Fe("#efd29b"),rl=new Fe("#fff0d4"),lt={RIBBON:"ribbon",SPIRAL:"spiral",HEART:"heart"},Ah={[lt.RIBBON]:"A Milky Way of wishes",[lt.SPIRAL]:"An endless sea of starlight",[lt.HEART]:"A heart made of stars"};function N0(i,e,t){let n=i.length/3,s=Math.min(t.x*(t.mobile?.51:.54),t.y*(t.mobile?.97:.71)),r=t.x*(t.mobile?.28:.32),o=-.12,a=Math.cos(o),l=Math.sin(o),c=new Fe;for(let h=0;h<n;h++){let u=h/n,d=Math.random()*Math.PI*2,p=Math.sin(d),g=Math.cos(d),x=p**3,m=(13*g-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d)+2.5)/16,f=u<.43,b=u>=.78,v=f?.052:b?.11:.135,S=b?.3+Math.random()*.55:f?1:.88,E=x*S+Vt()*v,w=m*S*.92+Vt()*v,C=.3*Math.sin(d+.45)+.15*Math.cos(2*d),H=(C+(f?.12:-.38)+Vt()*(f?.105:.24))*s,M=r+s*(E*a-w*l+.18*C),A=s*(E*l+w*a+.06)-.14,F=(f?.64:b?.21:.4)+Math.random()*(f?.48:.34);u>=.94&&(M=(Math.random()*2-1)*t.x*1.16,A=(Math.random()*2-1)*t.y*1.24,H=-s*(.6+Math.random()*.55),F*=.5);let K=t.portraitX===void 0?1/0:Math.hypot((M-t.portraitX)/1.12,(A+.22)/3.1),oe=Ke.smoothstep(K,.38,1.4);i.set([M,A,H-(1-oe)*s*.34],h*3),c.copy(Eh).lerp(Ch,f?.29:.62).lerp(Rh,f?.72:.35),h%37===0&&c.lerp(rl,.82),c.multiplyScalar(F*Ke.lerp(.12,1,oe)),e.set([c.r,c.g,c.b],h*3)}}function cs(i,e,t,n={x:8,y:5}){if(t===lt.HEART)return N0(i,e,n),Ah[t];let s=i.length/3,r=t===lt.SPIRAL?n.portraitX:void 0;for(let o=0;o<s;o++){let a=o/s,l,c,h,u;if(a<.1)l=.2+Vt()*.12,c=.12+Vt()*.09,h=-.8+Vt()*.6,u=.55+Math.random()*.4;else if(a<.86){if(t===lt.RIBBON){let g=Math.random()<.32,x=g?.12+Math.pow(Math.random(),.85)*1.02:Math.random()*2.5-1.25,m=!g&&Math.random()<.58,f=Ke.smoothstep(x,0,.9),b=m?.026+f*.025:.1+f*.17,v=.31*x+.19*Math.sin(x*2.6)-f*.1;l=x+Vt()*.035,c=v+Vt()*b,h=-.7+Math.sin(x*3.2)*.9+Vt()*.48}else{let g=.09+Math.pow(Math.random(),.72)*1.16,x=o%3*Math.PI*2/3+Math.log(1+g*4)*2.5,m=Math.random()<.72?.026+g*.032:.065+g*.065,f=Vt()*m;l=.1+Math.cos(x)*g-Math.sin(x)*f,c=Math.sin(x)*g*.68+Math.cos(x)*f*.68+Vt()*.045,h=-.7+Math.sin(x)*g*.65+Vt()*.38}u=.44+Math.exp(-((l-.24)**2+(c-.09)**2)*1.3)*.36+Math.random()*.37}else if(a<.96){let p=o%2===0;l=p?.61+Vt()*.27:Vt()*.72,c=p?-.08+Vt()*.32:Vt()*.53,h=-1.8+Vt()*.8,u=.12+Math.random()*.18}else l=(Math.random()-.5)*2.6,c=(Math.random()-.5)*2.2,h=-2.8+Math.random()*3.4,u=.3+Math.random()*.3;if(r!==void 0){if(a<.86){l+=a<.1?.18:.16+c*.15,c=c*1.22+.12*l+.06;let x=1-Ke.smoothstep(l,-.65,.18);h-=.45+x*1.25}let p=(l*n.x-r)/1.28,g=(c*n.y+.2)/3.15;u*=Ke.lerp(.07,1,Ke.smoothstep(Math.hypot(p,g),.45,1.35))}l=Ke.clamp(l,-1.45,1.45),c=Ke.clamp(c,-1.28,1.28),i.set([l*n.x,c*n.y,h],o*3);let d=Eh.clone().lerp(Ch,.22+Math.random()*.3).lerp(Rh,.32+Math.random()*.3);o%43===0?d.lerp(rl,.88):a<.86&&d.lerp(rl,.25),d.multiplyScalar(u),e.set([d.r,d.g,d.b],o*3)}return Ah[t]}function Ph(i,e,t={value:new P}){let n=innerWidth<600?15e3:28e3,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n),a=new tt;for(let d=0;d<n;d++)o[d]=d%17===0?1:0;a.setAttribute("position",new Ce(s,3)),a.setAttribute("color",new Ce(r,3)),a.setAttribute("aHaze",new Ce(o,1));let l={uFocus:t,uAspect:{value:1},uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},c=new je({uniforms:l,transparent:!0,depthWrite:!1,blending:ut,vertexColors:!0,vertexShader:`attribute float aHaze;uniform vec3 uFocus;uniform float uAspect;uniform float uTime,uOpacity,uPixel;varying vec3 vColor;varying float vAlpha;void main(){vec3 p=position;p+=vec3(sin(uTime*.12+p.y),cos(uTime*.09+p.x),0.0)*.035;vec4 mv=modelViewMatrix*vec4(p,1.0);vColor=color*1.8;vAlpha=uOpacity*mix(.20+.08*sin(uTime*.7+p.x*3.0),.043,aHaze);gl_PointSize=clamp(mix(1.65,24.0,aHaze)*uPixel*(14.0/-mv.z),.75,mix(3.5,42.0,aHaze));gl_Position=projectionMatrix*mv;
   if(uFocus.z>0.0){
    float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uAspect,1.0));
    vAlpha*=smoothstep(.62,1.74,d/uFocus.z);
   }
  }`,fragmentShader:"varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*6.0));}"}),h=new Tt(a,c);h.frustumCulled=!1,i.add(h);let u=0;return{refresh(d,p){cs(s,r,d,p);for(let g=2;g<s.length;g+=3)s[g]-=1.5;a.attributes.position.needsUpdate=!0,a.attributes.color.needsUpdate=!0,u=0,l.uOpacity.value=0,h.visible=!1},update(d,p,g){u=Ke.damp(u,.92*g,g>0?3.4:5,p),h.visible=u>.002,l.uOpacity.value=u,l.uTime.value=d,l.uPixel.value=e.getPixelRatio(),l.uAspect.value=e.domElement.width/e.domElement.height}}}function ba(i,e,t=!0){let n=innerWidth<600?6:8,s=52,r={uTime:{value:0},uOpacity:{value:1},uPixel:{value:e.getPixelRatio()},uViewport:{value:new ce(innerWidth,innerHeight)}},o=`
  float cometTravel(float time,vec4 seed){return fract(time*(.105+seed.w*.012)+seed.x);}
  float clearance(vec3 p){
   vec2 d=(p.xy-vec2(.08,2.04))/vec2(.68,.87);
   return mix(.06,1.0,smoothstep(.68,1.35,length(d)));
  }
  float cometFade(float time,vec4 seed){float s=cometTravel(time,seed);return smoothstep(0.0,.12,s)*(1.0-smoothstep(.87,1.0,s));}
  vec3 comet(float time,vec4 seed,float lag){
   float s=cometTravel(time-lag*1.10,seed);
   float a=s*12.566370614+seed.z+time*.24;
   float radius=seed.y*(.90+.10*sin(s*3.141592654));
   return vec3(cos(a)*radius,-2.94+s*6.45,sin(a)*radius*.62);
  }
 `,a=Array.from({length:n},(F,K)=>[K*2.399963,1.22+K%4*.16,K%3*2.0943951,K/n]),l=[0,0,1,0,1,1],c=[-1,1,-1,1,1,-1],h=n*s*6,u=new Float32Array(h*4),d=new Float32Array(h),p=new Float32Array(h),g=0;for(let F=0;F<n;F++)for(let K=0;K<s;K++)for(let oe=0;oe<6;oe++,g++)u.set(a[F],g*4),d[g]=(K+l[oe])/s,p[g]=c[oe];let x=new tt;x.setAttribute("position",new Ce(new Float32Array(h*3),3)),x.setAttribute("aSeed",new Ce(u,4)),x.setAttribute("aLag",new Ce(d,1)),x.setAttribute("aEdge",new Ce(p,1));let m=new je({uniforms:r,transparent:!0,depthWrite:!1,side:Ot,blending:ut,vertexShader:`attribute vec4 aSeed;attribute float aLag,aEdge;uniform float uTime;uniform vec2 uViewport;varying float vAlpha,vEdge;varying vec3 vColor;${o}
   void main(){
    vec3 p=comet(uTime,aSeed,aLag),next=comet(uTime+.012,aSeed,aLag);
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(p,1.0),ahead=projectionMatrix*modelViewMatrix*vec4(next,1.0);
    vec2 delta=(ahead.xy/ahead.w-clip.xy/clip.w)*uViewport;
    vec2 normal=length(delta)>.00001?normalize(vec2(-delta.y,delta.x)):vec2(0.0,1.0);
    float taper=pow(1.0-aLag,1.7),width=.18+1.55*taper;
    clip.xy+=normal*aEdge*width/uViewport*clip.w;
    float shimmer=.74+.26*sin(uTime*.75+aSeed.x);
    vAlpha=clearance(p)*taper*.47*shimmer*cometFade(uTime,aSeed)*step(aLag*1.10*(.105+aSeed.w*.012),cometTravel(uTime,aSeed));vEdge=aEdge;
    vColor=mix(vec3(1.90,1.48,.85),vec3(.65,.29,.10),aLag);
    gl_Position=clip;
   }`,fragmentShader:"uniform float uOpacity;varying float vAlpha,vEdge;varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,uOpacity*vAlpha*exp(-vEdge*vEdge*4.2));}"}),f=new St(x,m);f.frustumCulled=!1,i.add(f);let b=new tt;b.setAttribute("position",new Ce(new Float32Array(n*3),3)),b.setAttribute("aSeed",new Ce(new Float32Array(a.flat()),4));let v=new je({uniforms:r,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha;${o}
   void main(){vec3 p=comet(uTime,aSeed,0.0);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp((6.8+aSeed.w*2.0)*uPixel*(12.0/-mv.z),2.0,15.0);vAlpha=clearance(p)*.52*(.74+.26*sin(uTime*.75+aSeed.x))*cometFade(uTime,aSeed);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(2.1,1.65,.98,uOpacity*vAlpha*(exp(-d*d*25.0)+exp(-d*d*4.0)*.15));}"}),S=new Tt(b,v);S.frustumCulled=!1,i.add(S);let E=n*30,w=new Float32Array(E*4),C=new Float32Array(E);for(let F=0;F<E;F++)w.set(a[Math.floor(F/30)],F*4),C[F]=(F%30+.5)/30;let H=new tt;H.setAttribute("position",new Ce(new Float32Array(E*3),3)),H.setAttribute("aSeed",new Ce(w,4)),H.setAttribute("aLag",new Ce(C,1));let M=new je({uniforms:r,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`attribute vec4 aSeed;attribute float aLag;uniform float uTime,uPixel;varying float vAlpha;${o}
   void main(){vec3 p=comet(uTime,aSeed,aLag);p+=vec3(sin(aLag*193.0+aSeed.x),cos(aLag*257.0),sin(aLag*179.0))*(.025+aLag*.07);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(1.8*uPixel*(12.0/-mv.z),.7,3.5);vAlpha=clearance(p)*pow(1.0-aLag,1.8)*.38*cometFade(uTime,aSeed)*step(aLag*1.10*(.105+aSeed.w*.012),cometTravel(uTime,aSeed));gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(1.1,.68,.29,uOpacity*vAlpha*exp(-d*d*9.0));}"}),A=new Tt(H,M);return A.frustumCulled=!1,i.add(A),t&&(document.body.dataset.portraitAccents=String(n),document.body.dataset.portraitAccentStyle="rising-helix"),{setOpacity(F){r.uOpacity.value=F},update(F,K=1){r.uTime.value=F,r.uPixel.value=e.getPixelRatio()*K,r.uViewport.value.set(e.domElement.clientWidth,e.domElement.clientHeight)},dispose(){for(let[F,K,oe]of[[f,x,m],[S,b,v],[A,H,M]])i.remove(F),K.dispose(),oe.dispose()}}}function Lh(i,e,t,n){let s=t.length/8,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s*2),l=new Float32Array(s),c=new Float32Array(s*3),h=new Float32Array(s*3),u=new Float32Array(s),d=n?n.length/8:0;for(let O=0;O<s;O++){let j=O*8;if(r.set(t.subarray(j,j+3),O*3),o.set(t.subarray(j+3,j+6),O*3),a[O*2]=t[j+7],a[O*2+1]=(t[j+7]+.519+O*.137)%1,l[O]=t[j+6],d){let G=Math.min(d-1,Math.floor((O+.5)*d/s))*8;c.set(n.subarray(G,G+3),O*3),h.set(n.subarray(G+3,G+6),O*3),u[O]=n[G+6]}else c.set(t.subarray(j,j+3),O*3),h.set(t.subarray(j+3,j+6),O*3),u[O]=t[j+6]}let p=new tt;p.setAttribute("position",new Ce(r,3)),p.setAttribute("aColor",new Ce(o,3)),p.setAttribute("aSeed",new Ce(a,2)),p.setAttribute("aDetail",new Ce(l,1)),p.setAttribute("aEmbrace",new Ce(c,3)),p.setAttribute("aEmbraceColor",new Ce(h,3)),p.setAttribute("aEmbraceDetail",new Ce(u,1));let g=new Float32Array(s*3),x=new Float32Array(s*3);p.setAttribute("aGalaxy",new Ce(g,3)),p.setAttribute("aGalaxyColor",new Ce(x,3));let m={uFinale:{value:0},uEmbrace:{value:0},uGalaxyToPortrait:{value:new ht},uTime:{value:0},uPixel:{value:e.getPixelRatio()},uEnergy:{value:0},uBufferSize:{value:new ce}},f=new je({uniforms:m,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`attribute vec3 aColor,aEmbrace,aEmbraceColor,aGalaxy,aGalaxyColor;attribute vec2 aSeed;attribute float aDetail,aEmbraceDetail;
   uniform float uTime,uPixel,uEnergy,uFinale,uEmbrace;uniform mat4 uGalaxyToPortrait;uniform vec2 uBufferSize;
   varying vec3 vColor;varying float vAlpha,vSpark,vDetail,vDiameter;varying vec2 vPointCenter;
   void main(){
    // Stage 1: cubic-bezier stardust glide between standing Qiu and the tight embrace
    float et=clamp((uEmbrace-aSeed.y*.14)/.86,0.0,1.0);
    float eb=et*et*et*(10.0+et*(-15.0+6.0*et));
    vec3 embraceLocal=(uGalaxyToPortrait*vec4(aEmbrace,1.0)).xyz;
    vec3 ed=embraceLocal-position;
    vec3 eswirl=vec3(sin(aSeed.y*39.0)*.75,cos(aSeed.x*27.0)*.65,sin(aSeed.x*33.0)*.75);
    vec3 ec1=position+ed*.25+eswirl,ec2=position+ed*.76-eswirl*.45;
    float es=1.0-eb;
    vec3 figPos=es*es*es*position+3.0*es*es*eb*ec1+3.0*es*eb*eb*ec2+eb*eb*eb*embraceLocal;
    vec3 figCol=mix(aColor,aEmbraceColor,eb);
    float figDet=mix(aDetail,aEmbraceDetail,eb);

    // Stage 2: cubic-bezier spiral galaxy explosion for the finale (from whichever pose is active)
    float t=clamp((uFinale-aSeed.y*.10)/.90,0.0,1.0),blend=t*t*(3.0-2.0*t);
    vec3 destination=(uGalaxyToPortrait*vec4(aGalaxy,1.0)).xyz;
    vec3 delta=destination-figPos;
    vec3 swirl=vec3(sin(aSeed.y*48.0)*1.5,cos(aSeed.x*23.0)*1.3,sin(aSeed.x*31.0)*1.2);
    vec3 c1=figPos+delta*.24+swirl,c2=figPos+delta*.78-swirl*.50;
    float s=1.0-blend;
    vec3 p=s*s*s*figPos+3.0*s*s*blend*c1+3.0*s*blend*blend*c2+blend*blend*blend*destination;

    // Ethereal living stardust wisps on ~5% of non-face outer grains
    float isWisp=step(.95,aSeed.x)*(1.0-smoothstep(.25,.75,figDet))*(1.0-blend);
    float wispPhase=fract(uTime*(.16+aSeed.y*.12)+aSeed.x*7.13);
    float wispFade=sin(wispPhase*3.14159);
    if(isWisp>.5){
     float ang=aSeed.y*6.28318+uTime*.35;
     p+=vec3(cos(ang)*.13*wispPhase-.04*wispPhase, .22*wispPhase, sin(ang)*.13*wispPhase);
    }
    p.z+=sin(uTime*.85+aSeed.y*13.0+figPos.y*1.4)*.007*(1.0-figDet*.65);
    float ripple=sin(uTime*2.1-figPos.y*2.4);
    float twinkle=pow(max(0.0,sin(uTime*(1.6+aSeed.x*.9)+aSeed.y*107.0)),16.0);
    vDetail=figDet*(1.0-blend);
    vec4 mv=modelViewMatrix*vec4(p,1.0);

    // Match exact shared reference scale (0.00315) during embrace so both halves are 100% seamless!
    float unitScale=mix(.00278,.00315,eb);
    float scale=unitScale*projectionMatrix[1][1]*uBufferSize.y/(-2.0*mv.z);
    float sigma=clamp(scale*(.56+.66*pow(aSeed.y,1.15)),.27,.80);
    sigma=mix(sigma,clamp(scale*.98,.35,.74),vDetail);
    float energy=scale*scale/(6.28318*sigma*sigma);
    float legacySize=clamp((1.20+aSeed.y*1.25+aSeed.x*.55)*uPixel*(12.0/-mv.z),1.55,8.2);

    float grain=mix(.29+3.35*pow(aSeed.x,3.5),.45+1.38*pow(aSeed.x,1.95),vDetail);
    vec3 portraitColor=figCol*energy*grain;
    portraitColor=mix(portraitColor,portraitColor*vec3(1.06,.94,1.04),step(.72,aSeed.y)*(1.0-vDetail)*.45);
    vSpark=step(.976,aSeed.y)*(1.0-.88*vDetail);
    portraitColor+=vec3(1.0,.82,.56)*vSpark*(.20+.58*twinkle);
    portraitColor+=vec3(1.0,.85,.60)*isWisp*wispFade*.40;

    vColor=mix(portraitColor,aGalaxyColor*1.85,blend)*(1.0+vSpark*twinkle*2.4+uEnergy*(.22+max(0.0,ripple)*.28));
    vAlpha=mix(.93,.46+aSeed.x*.16,blend)*mix(1.0,wispFade*.72,isWisp)*(1.0+uEnergy*max(0.0,ripple)*.16);
    vDiameter=mix(sigma*9.2,legacySize,blend)+vSpark*(.85+twinkle*2.8)+isWisp*1.1;
    gl_Position=projectionMatrix*mv;
    vPointCenter=(gl_Position.xy/gl_Position.w*.5+.5)*uBufferSize;
    gl_PointSize=vDiameter+2.2;
   }`,fragmentShader:`varying vec3 vColor;varying float vAlpha,vSpark,vDetail,vDiameter;varying vec2 vPointCenter;
   void main(){
    vec2 uv=(gl_FragCoord.xy-vPointCenter)/vDiameter;
    float d=length(uv)*2.0;if(d>1.0)discard;
    float core=exp(-d*d*13.5);
    float halo=exp(-d*d*4.6)*mix(.11,.038,vDetail);
    float cross=(exp(-abs(uv.x)*58.0)*exp(-abs(uv.y)*10.5)+exp(-abs(uv.y)*58.0)*exp(-abs(uv.x)*10.5))*.24*vSpark;
    gl_FragColor=vec4(vColor*(1.0+core*.42),vAlpha*(core+halo+cross));
   }`}),b=new kt,v=new Tt(p,f);v.frustumCulled=!1,b.add(v),i.add(b);let S=ba(b,e),E=-100,w=0,C=0,H=!1,M=0,A=0,F=-100,K=0,oe=0,D=-100,V=new P;return{group:b,count:s,setEmbraceData(O){if(!O)return;let j=O.length/8;for(let G=0;G<s;G++){let Z=Math.min(j-1,Math.floor((G+.5)*j/s))*8;c.set(O.subarray(Z,Z+3),G*3),h.set(O.subarray(Z+3,Z+6),G*3),u[G]=O[Z+6]}p.attributes.aEmbrace.needsUpdate=!0,p.attributes.aEmbraceColor.needsUpdate=!0,p.attributes.aEmbraceDetail.needsUpdate=!0},setEmbrace(O,j=!1){let G=O?1:0;j?(oe=G,K=G,D=-100,m.uEmbrace.value=G):G!==K&&(oe=m.uEmbrace.value,K=G,D=performance.now()/1e3),document.body.dataset.portraitEmbrace=String(O)},setFinale(O,j){A=m.uFinale.value,M=O?1:0,F=performance.now()/1e3,O&&(cs(g,x,lt.SPIRAL,j),p.attributes.aGalaxy.needsUpdate=!0,p.attributes.aGalaxyColor.needsUpdate=!0),document.body.dataset.portraitFinale=String(O)},refreshFinale(O){M&&(cs(g,x,lt.SPIRAL,O),p.attributes.aGalaxy.needsUpdate=!0,p.attributes.aGalaxyColor.needsUpdate=!0)},setGalaxyMode(O){H=O,document.body.dataset.portraitGalaxy=String(O)},celebrate(){E=performance.now()/1e3,w++,document.body.dataset.portraitBurst=String(w),document.body.dataset.portraitAura="active"},hitTest(O,j,G,Z){if(M||K)return!1;b.updateMatrixWorld(!0);let q=Z.getBoundingClientRect(),ne=1/0,fe=-1/0,Y=1/0,ee=-1/0;for(let me of[-1.07,1.07])for(let we of[-2.85,3.2]){V.set(me,we,0).applyMatrix4(b.matrixWorld).project(G);let ge=(V.x*.5+.5)*q.width+q.left,Ue=(-V.y*.5+.5)*q.height+q.top;ne=Math.min(ne,ge),fe=Math.max(fe,ge),Y=Math.min(Y,Ue),ee=Math.max(ee,Ue)}return O>=ne-12&&O<=fe+12&&j>=Y&&j<=ee},update(O,j,G,Z){let q=O-E,ne=q<7.8?Math.sin(Math.min(1,q/.45)*Math.PI/2)*Math.min(1,(7.8-q)/2):0;C=Ke.damp(C,ne*.45,4,j),m.uEnergy.value=C,m.uTime.value=O,m.uPixel.value=e.getPixelRatio()*Z;let fe=Ke.clamp((O-F)/3,0,1);m.uFinale.value=A+(M-A)*fe;let Y=Ke.clamp((O-D)/2.75,0,1);m.uEmbrace.value=oe+(K-oe)*Y,m.uBufferSize.value.set(e.domElement.width,e.domElement.height),S.setOpacity(Math.max(0,1-Math.max(m.uFinale.value,m.uEmbrace.value))),S.update(O,Z);let ee=Math.atan2(G.position.x-b.position.x,Math.max(.5,G.position.z-b.position.z));b.rotation.set(0,ee*.36*(1-m.uEmbrace.value),0),b.updateMatrixWorld(!0),m.uGalaxyToPortrait.value.copy(b.matrixWorld).invert(),q>=7.8&&(document.body.dataset.portraitAura=H?"galaxy":"idle")},dispose(){S.dispose(),p.dispose(),f.dispose(),i.remove(b)}}}function Ih(i,e){let t=innerWidth<600?950:1900,n=new Float32Array(t*3),s=new Float32Array(t*4);for(let c=0;c<t;c++)n.set([(Math.random()-.5)*26,(Math.random()-.5)*19,-7+Math.random()*15],c*3),s.set([Math.random(),Math.random(),Math.random(),Math.random()],c*4);let r=new tt;r.setAttribute("position",new Ce(n,3)),r.setAttribute("aSeed",new Ce(s,4));let o={uTime:{value:0},uPixel:{value:e.getPixelRatio()}},a=new je({uniforms:o,transparent:!0,depthWrite:!1,blending:ei,vertexShader:"attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha,vCrystal,vRotation;void main(){vec3 p=position;p.y=9.5-mod(9.5-position.y+uTime*(.24+aSeed.x*.42),19.0);p.x+=sin(uTime*.26+aSeed.y*6.283)*(.18+aSeed.z*.45);p.z+=sin(uTime*.16+aSeed.w*6.283)*.22;vec4 mv=modelViewMatrix*vec4(p,1.0);float nearFlake=step(.88,aSeed.z);gl_PointSize=clamp((2.0+aSeed.z*4.8+nearFlake*7.2)*uPixel*(14.0/-mv.z),1.4,24.0);vCrystal=nearFlake;vRotation=uTime*(.12+aSeed.x*.13)+aSeed.y*6.28;vAlpha=(.26+aSeed.w*.44)*smoothstep(0.0,2.5,9.5-abs(p.y));gl_Position=projectionMatrix*mv;}",fragmentShader:"varying float vAlpha,vCrystal,vRotation;void main(){vec2 p=(gl_PointCoord-.5)*2.0;float r=length(p);if(r>1.0)discard;float a=atan(p.y,p.x)+vRotation;float arms=pow(abs(cos(a*3.0)),28.0);float branch=pow(abs(cos(a*3.0+sin(r*16.0)*.32)),20.0)*smoothstep(.22,.36,r)*(1.0-smoothstep(.65,.9,r));float crystal=(arms*.80+branch*.45)*(1.0-smoothstep(.73,1.0,r))+exp(-r*r*18.0)*.4;float round=exp(-r*r*5.2);float alpha=mix(round,crystal,vCrystal)*vAlpha;gl_FragColor=vec4(.93,.95,1.0,alpha);}"}),l=new Tt(r,a);return l.frustumCulled=!1,i.add(l),{update(c){l.visible=innerWidth>600,o.uTime.value=c,o.uPixel.value=e.getPixelRatio()*Math.min(1,e.domElement.clientHeight/innerHeight)}}}function F0(i,e){return((e+i*.06)%1+1)%1}function Uh(i,e,t,n,s){let r=F0(i,e),o=Math.floor(n/.14*3)*2.0943951,a=r*Math.PI*4.2+o+i*.18,l=1.19+t*.53+Math.sin(r*Math.PI)*.12;return s[0]=Math.cos(a)*l,s[1]=-2.92+r*6.4,s[2]=Math.sin(a)*l*.62,s}var Dh=`
 float orbitTravel(float time,vec4 seed){return fract(seed.x+time*.060);}
 float orbitFade(float time,vec4 seed){float s=orbitTravel(time,seed);return smoothstep(0.0,.11,s)*(1.0-smoothstep(.89,1.0,s));}
 vec3 portraitOrbit(float time,vec4 seed){
  float s=orbitTravel(time,seed),lane=floor(seed.w/.14*3.0)*2.0943951;
  float a=s*13.194689145+lane+time*.18,radius=1.19+seed.z*.53+sin(s*3.141592654)*.12;
  return vec3(cos(a)*radius,-2.92+s*6.40,sin(a)*radius*.62);
 }
`;function O0(i,e,t,n,s){let r=Math.sin(i*8.4)*.72,o=e-.22;return s[0]=.22+o*Math.cos(r),s[1]=t+Math.sin(i*1.5)*.045,s[2]=n+Math.abs(o)*Math.sin(r)*.5,s}function Nh(i,e,t,n,s){O0(i,e,t,n,s);let r=i*.18+.4,o=Math.sin(r+.5)*.16,a=Math.cos(o),l=Math.sin(o),c=(s[0]-.22)*.62,h=(s[1]-2)*.62;return s[0]=.17+Math.cos(r)*1.32+c*a-h*l,s[1]=.55+Math.sin(r)*3+c*l+h*a,s[2]=.25-Math.sin(r)*.7+s[2]*.62,s}var Fh=`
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
`;function Oh(i,e){let t=innerWidth<=600,n=t?950:2300,s=new Float32Array(n*3),r=new Float32Array(n*2),o=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,Math.random())))*Math.cos(Math.random()*Math.PI*2);for(let d=0;d<n;d++){let p=d%2===0?-1:1,g=Math.random(),x=-.8+p*(2.28+.55*Math.sin(g*Math.PI))+o()*.3,m=-2.8+g*6.5+o()*.3,f=-2.5-Math.random()*1.8;s.set([x,m,f],d*3),r.set([Math.random(),d%53===0?1:0],d*2)}let a=new tt;a.setAttribute("position",new Ce(s,3)),a.setAttribute("aSeed",new Ce(r,2));let l={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},c=new je({uniforms:l,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`attribute vec2 aSeed;uniform float uTime,uOpacity,uPixel;varying float vAlpha;varying vec3 vColor;
   void main(){vec3 p=position;p.x+=sin(uTime*.13+p.y)*.05;p.y+=cos(uTime*.11+p.x)*.04;vec4 mv=modelViewMatrix*vec4(p,1.0);
    vColor=mix(vec3(.78,.37,.18),vec3(1.0,.82,.55),aSeed.x)*1.25;
    vAlpha=uOpacity*mix(.09+aSeed.x*.10,.024,aSeed.y)*smoothstep(1.55,2.35,abs(p.x+.8));
    gl_PointSize=clamp(mix(1.1+aSeed.x*1.2,9.0,aSeed.y)*uPixel*(14.0/-mv.z),.7,12.0);gl_Position=projectionMatrix*mv;
   }`,fragmentShader:"varying float vAlpha;varying vec3 vColor;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*7.0));}"}),h=new Tt(a,c);h.frustumCulled=!1,i.add(h);let u=0;return{update(d,p,g,x){u=Ke.damp(u,g?t?.6:.8:0,2.2,p),h.visible=u>.002,l.uOpacity.value=u,l.uTime.value=d,l.uPixel.value=e.getPixelRatio()*x}}}function Bh(i,e,t){let n=new kt;i.add(n);let s={uTime:{value:0},uColorA:{value:new Fe("#e6a868")},uColorB:{value:new Fe("#5a213a")},uStrength:{value:.45}},r=new je({uniforms:s,transparent:!0,depthWrite:!1,side:Ot,blending:ut,vertexShader:`
   varying vec2 vUv;
   varying float vWave;
   uniform float uTime;
   void main() {
    vUv = uv;
    vec3 p = position;
    float curve = (uv.x - 0.5) * 3.14159;
    // Gently wrap around the 3D scene like a vast celestial amphitheater
    p.z += cos(curve) * 3.4 - 3.4;
    float sway = sin(uv.x * 7.0 + uTime * 0.22) * 0.65 + cos(uv.x * 13.0 - uTime * 0.16) * 0.28;
    p.z += sway * (0.3 + uv.y * 0.7);
    p.y += sin(uv.x * 5.0 - uTime * 0.18) * 0.35;
    vWave = sway;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
   }`,fragmentShader:`
   varying vec2 vUv;
   varying float vWave;
   uniform float uTime, uStrength;
   uniform vec3 uColorA, uColorB;
   float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
   float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0 - 2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
   }
   void main() {
    float x = vUv.x * 5.2;
    float t = uTime * 0.11;
    // Layered silken vertical aurora folds
    float fold1 = sin(x * 3.1 + t * 1.4 + noise(vec2(x * 1.2, t)) * 2.6);
    float fold2 = sin(x * 6.4 - t * 1.1 + noise(vec2(x * 2.1, -t * 0.8)) * 2.2);
    float ribbon = smoothstep(-0.35, 0.92, fold1 * 0.58 + fold2 * 0.42);
    float rays = pow(0.5 + 0.5 * sin(vUv.x * 42.0 + vWave * 2.4 + uTime * 0.35), 2.5);
    // Soft arched vertical envelope
    float arch = sin(vUv.x * 3.14159);
    float base = 0.24 + 0.20 * arch + 0.08 * sin(vUv.x * 6.28 + uTime * 0.2);
    float vFade = smoothstep(base - 0.14, base + 0.18, vUv.y) * pow(1.0 - smoothstep(base + 0.14, 0.98, vUv.y), 1.65);
    float hFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
    float alpha = (0.34 + 0.66 * ribbon) * (0.72 + 0.28 * rays) * vFade * hFade * uStrength * 0.26;
    vec3 col = mix(uColorB, uColorA, smoothstep(base, base + 0.45, vUv.y) * 0.72 + rays * 0.28);
    gl_FragColor = vec4(col, alpha);
   }`}),o=new St(new Vn(34,13.5,48,8),r);o.position.set(0,2.3,-13.5),n.add(o);let a=new St(new Vn(38,12,40,6),r);a.position.set(1.2,3,-16.2),a.rotation.y=.16,n.add(a);let l=t?2400:4400,c=new Float32Array(l*3),h=new Float32Array(l*4);for(let W=0;W<l;W++){let ye=W/l;if(ye<.56){let ue=W%7,y=ue<4?1.1+ue*1.15+(Math.random()-.5)*.28:.8+Math.pow(Math.random(),.7)*7.8,_=Math.random()*Math.PI*2;c.set([Math.cos(_)*y*1.18,-2.96+(Math.random()-.5)*.04,Math.sin(_)*y*.78],W*3),h.set([Math.random(),y/8.5,Math.random(),0],W*4)}else if(ye<.78){let ue=Math.random(),y=-1.95+ue*3.65,_=Math.sin(ue*Math.PI)*.52+(Math.random()-.5)*(.48+Math.sin(ue*Math.PI)*.35);c.set([y,-2.95+(Math.random()-.5)*.03,_],W*3),h.set([ue,Math.random(),Math.random(),1],W*4)}else{let ue=W%2===0,y=ue?-1.92:1.72,_=Math.random()*Math.PI*2,B=Math.pow(Math.random(),.62)*(ue?1.05:1.65);c.set([y+Math.cos(_)*B,-2.97-Math.random()*.04,Math.sin(_)*B*.65],W*3),h.set([Math.random(),ue?0:1,Math.random(),2],W*4)}}let u=new tt;u.setAttribute("position",new Ce(c,3)),u.setAttribute("aSeed",new Ce(h,4));let d={uTime:{value:0},uOpacity:{value:1},uCouple:{value:0},uPixel:{value:e.getPixelRatio()},uAccent:{value:new Fe("#f0c286")}},p=new je({uniforms:d,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
   attribute vec4 aSeed;
   uniform float uTime, uOpacity, uCouple, uPixel;
   uniform vec3 uAccent;
   varying vec3 vColor;
   varying float vAlpha;
   void main() {
    vec3 p = position;
    float role = aSeed.w;
    // In couple chapter, draw the sculpture aura and path gently into an intimate shared sanctuary around (-0.98)
    if (uCouple > 0.001) {
     if (role > 1.5 && aSeed.y > 0.5) {
      p.x = mix(p.x, -0.35 + (p.x - 1.72) * 0.65, uCouple);
     } else if (role > 0.5 && role < 1.5) {
      p.x = mix(p.x, -1.95 + aSeed.x * 1.95, uCouple);
      p.z = mix(p.z, p.z * 0.65, uCouple);
     }
    }
    float wave = sin(length(p.xz) * 1.7 - uTime * 0.85 + aSeed.x * 6.283);
    p.y += wave * 0.018;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.58 + 0.42 * sin(uTime * (1.2 + aSeed.z * 1.8) + aSeed.x * 45.0);
    float sparkle = step(0.955, aSeed.z);
    float baseAlpha = role > 1.5 ? 0.34 : role > 0.5 ? 0.28 * (0.55 + 0.45 * sin(aSeed.x * 3.14159 - uTime * 1.1)) : 0.22 * (1.0 - aSeed.y * 0.68);
    vAlpha = uOpacity * baseAlpha * twinkle * (1.0 + sparkle * 0.9);
    vColor = mix(vec3(0.76, 0.46, 0.24), uAccent, 0.45 + 0.55 * aSeed.z) * (1.15 + sparkle * 0.95);
    gl_PointSize = clamp((1.15 + aSeed.z * 1.8 + sparkle * 2.2) * uPixel * (11.5 / -mv.z), 0.7, 9.5);
    gl_Position = projectionMatrix * mv;
   }`,fragmentShader:`
   varying vec3 vColor;
   varying float vAlpha;
   void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float soft = exp(-d2 * 5.2);
    gl_FragColor = vec4(vColor, vAlpha * soft);
   }`}),g=new Tt(u,p);g.frustumCulled=!1,n.add(g);let x=t?95:190,m=new Float32Array(x*3),f=new Float32Array(x*4);for(let W=0;W<x;W++){let ye=W<x*.22,ue=(Math.random()-.5)*(ye?16:24),y=(Math.random()-.5)*14,_=ye?2.2+Math.random()*3.6:-2.5-Math.random()*9.5;m.set([ue,y,_],W*3),f.set([Math.random(),Math.random(),Math.random(),ye?1:0],W*4)}let b=new tt;b.setAttribute("position",new Ce(m,3)),b.setAttribute("aSeed",new Ce(f,4));let v={uTime:{value:0},uPixel:{value:e.getPixelRatio()},uTint:{value:new Fe("#f4c890")}},S=new je({uniforms:v,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
   attribute vec4 aSeed;
   uniform float uTime, uPixel;
   uniform vec3 uTint;
   varying vec3 vColor;
   varying float vAlpha, vRing;
   void main() {
    vec3 p = position;
    // Gentle lantern-like upward drift with slow lateral sway
    p.y = mod(p.y + 7.0 + uTime * (0.07 + aSeed.x * 0.12), 14.0) - 7.0;
    p.x += sin(uTime * (0.18 + aSeed.y * 0.14) + aSeed.z * 6.283) * 0.42;
    p.z += cos(uTime * 0.14 + aSeed.x * 6.283) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float pulse = 0.55 + 0.45 * sin(uTime * (0.65 + aSeed.y) + aSeed.z * 40.0);
    float edgeFade = smoothstep(0.0, 2.2, 7.0 - abs(p.y));
    float sizeBase = mix(9.0 + aSeed.x * 16.0, 22.0 + aSeed.x * 24.0, aSeed.w);
    gl_PointSize = clamp(sizeBase * uPixel * (10.5 / max(1.8, -mv.z)), 4.0, 56.0);
    vAlpha = mix(0.055, 0.032, aSeed.w) * pulse * edgeFade;
    vColor = mix(uTint, vec3(0.95, 0.68, 0.66), aSeed.y * 0.42);
    vRing = aSeed.w;
    gl_Position = projectionMatrix * mv;
   }`,fragmentShader:`
   varying vec3 vColor;
   varying float vAlpha, vRing;
   void main() {
    vec2 uv = (gl_PointCoord - 0.5) * 2.0;
    float r = length(uv);
    if (r > 1.0) discard;
    // Soft optical cinema lens bokeh disc with delicate glowing rim
    float disc = smoothstep(1.0, 0.62, r) * 0.62;
    float rim = exp(-pow((r - 0.78) * 5.2, 2.0)) * (0.34 + 0.26 * vRing);
    float core = exp(-r * r * 5.0) * 0.28;
    gl_FragColor = vec4(vColor, vAlpha * (disc + rim + core));
   }`}),E=new Tt(b,S);E.frustumCulled=!1,n.add(E);let w=t?300:540,C=new Float32Array(w*4);for(let W=0;W<w;W++)C.set([Math.random(),Math.random(),Math.random(),Math.random()],W*4);let H=new tt;H.setAttribute("position",new Ce(new Float32Array(w*3),3)),H.setAttribute("aSeed",new Ce(C,4));let M={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},A=new je({uniforms:M,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
   attribute vec4 aSeed;
   uniform float uTime, uOpacity, uPixel;
   varying vec3 vColor;
   varying float vAlpha, vStreak;
   float domeY(float rn) { return 4.01 - 0.77 * pow(clamp(rn, 0.0, 1.0), 1.85); }
   float domeZ(float rn) { return 0.10 + 0.24 * sqrt(max(0.0, 1.0 - rn * rn)); }
   void main() {
    float cx = -0.894;
    float rimR = 1.89;
    float cycle = fract(aSeed.x + uTime * (0.21 + aSeed.y * 0.11));
    // Concentrate droplets along left & right umbrella slopes/eaves so they form
    // a visible protective curtain outside both figures instead of cutting across faces.
    float side = aSeed.z < 0.5 ? -1.0 : 1.0;
    float localZ = (fract(aSeed.z * 2.0) - 0.5) * 1.15; // -0.575..+0.575 rad around left/right eaves
    float dirX = side * cos(localZ);
    float dirZ = sin(localZ) * 0.42;
    float landRn = 0.18 + sqrt(aSeed.w) * 0.78;
    vec3 p;
    float glow = 1.0;
    vStreak = 0.0;
    if (cycle < 0.26) {
     // Gently falling starlight snow descending onto the exact upper umbrella dome
     float u = cycle / 0.26;
     float r = landRn * rimR;
     float targetY = domeY(landRn);
     p = vec3(cx + dirX * r, mix(targetY + 2.1, targetY + 0.01, u), domeZ(landRn) + dirZ * r * 0.55);
     glow = smoothstep(0.0, 0.25, u) * 0.75;
    } else if (cycle < 0.58) {
     // Sliding smoothly down the curved 3D umbrella canopy ribs to the exact eaves (rn = 1.0, y = 3.24)
     float u = (cycle - 0.26) / 0.32;
     float rn = mix(landRn, 1.0, u * u);
     float r = rn * rimR;
     p = vec3(cx + dirX * r, domeY(rn) + 0.015, domeZ(rn) + dirZ * r * 0.55);
     glow = 0.92 + 0.65 * smoothstep(0.65, 1.0, u);
     vStreak = 0.25 * u;
    } else {
     // Cascading off the left & right umbrella eaves like a luminous golden curtain framing the couple
     float u = (cycle - 0.58) / 0.42;
     float outward = rimR + 0.04 + u * 0.24;
     float y = 3.24 - (0.35 * u + 5.75 * u * u);
     p = vec3(cx + dirX * outward, y, 0.10 + dirZ * outward * 0.55);
     glow = smoothstep(0.0, 0.08, u) * (1.0 - smoothstep(0.76, 1.0, u)) * 0.96;
     vStreak = 1.0;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    // Keep sheltered area under the canopy clean if angle ever grazes near center
    float eavesMask = smoothstep(0.62, 0.88, abs(dirX));
    vAlpha = uOpacity * glow * (0.55 + 0.45 * aSeed.y) * mix(1.0, eavesMask, step(0.58, cycle));
    vColor = mix(vec3(1.0, 0.83, 0.56), vec3(1.0, 0.96, 0.86), aSeed.y);
    gl_PointSize = clamp((2.4 + aSeed.y * 2.8 + vStreak * 2.2) * uPixel * (11.5 / -mv.z), 1.4, 15.0);
    gl_Position = projectionMatrix * mv;
   }`,fragmentShader:`
   varying vec3 vColor;
   varying float vAlpha, vStreak;
   void main() {
    vec2 uv = (gl_PointCoord - 0.5) * 2.0;
    // Sleek vertical starlight teardrop streak when cascading off the umbrella eaves
    uv.x *= mix(1.0, 2.8, vStreak);
    float d2 = dot(uv, uv);
    if (d2 > 1.0) discard;
    float core = exp(-d2 * 11.0) + exp(-d2 * 3.4) * 0.36;
    gl_FragColor = vec4(vColor, vAlpha * core);
   }`}),F=new Tt(H,A);F.frustumCulled=!1,F.visible=!1,n.add(F);let K=t?220:420,oe=new Float32Array(K*4);for(let W=0;W<K;W++)oe.set([Math.random(),Math.random(),Math.random(),Math.random()],W*4);let D=new tt;D.setAttribute("position",new Ce(new Float32Array(K*3),3)),D.setAttribute("aSeed",new Ce(oe,4));let V={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},O=new je({uniforms:V,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
   attribute vec4 aSeed;
   uniform float uTime, uOpacity, uPixel;
   varying vec3 vColor;
   varying float vAlpha, vSpark;
   void main() {
    float cycle = fract(aSeed.x + uTime * (0.095 + aSeed.y * 0.075));
    float angle = aSeed.z * 6.283185 + cycle * 4.2 + uTime * 0.16;
    // Soft luminous sanctuary framing the embracing couple at (-0.96)
    float radius = (1.15 + aSeed.w * 0.95) * (0.85 + 0.25 * sin(cycle * 3.14159));
    float y = -2.75 + cycle * 6.35;
    vec3 p = vec3(-0.96 + cos(angle) * radius, y, 0.14 + sin(angle) * radius * 0.58);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float fade = smoothstep(0.0, 0.18, cycle) * (1.0 - smoothstep(0.80, 1.0, cycle));
    float twinkle = 0.65 + 0.35 * sin(uTime * 2.4 + aSeed.z * 70.0);
    vSpark = step(0.84, aSeed.y);
    vAlpha = uOpacity * fade * twinkle * (0.42 + 0.45 * aSeed.y);
    vColor = mix(vec3(0.98, 0.66, 0.58), vec3(1.0, 0.92, 0.74), aSeed.y);
    gl_PointSize = clamp((2.0 + aSeed.y * 2.8 + vSpark * 2.8) * uPixel * (11.5 / -mv.z), 1.3, 14.0);
    gl_Position = projectionMatrix * mv;
   }`,fragmentShader:`
   varying vec3 vColor;
   varying float vAlpha, vSpark;
   void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float core = exp(-d2 * 13.0) + exp(-d2 * 4.2) * 0.34;
    float cross = (exp(-abs(uv.x) * 52.0 - abs(uv.y) * 9.0) + exp(-abs(uv.y) * 52.0 - abs(uv.x) * 9.0)) * 0.30 * vSpark;
    gl_FragColor = vec4(vColor * (1.1 + core * 0.35), vAlpha * (core + cross));
   }`}),j=new Tt(D,O);j.frustumCulled=!1,j.visible=!1,n.add(j);let G=t?90:160,Z=new Float32Array(G*3),q=new Float32Array(G*3),ne=new Float32Array(G),fe=new Float32Array(G),Y=new tt;Y.setAttribute("position",new Ce(Z,3)),Y.setAttribute("aLife",new Ce(ne,1)),Y.setAttribute("aSize",new Ce(fe,1));let ee={uPixel:{value:e.getPixelRatio()}},me=new je({uniforms:ee,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
   attribute float aLife, aSize;
   uniform float uPixel;
   varying float vLife;
   void main() {
    vLife = aLife;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * aLife * uPixel * (11.0 / max(1.0, -mv.z)), 0.0, 16.0);
    gl_Position = projectionMatrix * mv;
   }`,fragmentShader:`
   varying float vLife;
   void main() {
    if (vLife <= 0.01) discard;
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float star = exp(-d2 * 14.0) + exp(-d2 * 4.0) * 0.35;
    float cross = (exp(-abs(uv.x) * 42.0 - abs(uv.y) * 8.0) + exp(-abs(uv.y) * 42.0 - abs(uv.x) * 8.0)) * 0.35;
    vec3 col = mix(vec3(0.95, 0.62, 0.42), vec3(1.0, 0.94, 0.78), vLife);
    gl_FragColor = vec4(col * 1.45, vLife * (star + cross));
   }`}),we=new Tt(Y,me);we.frustumCulled=!1,n.add(we);let ge=0,Ue=new P,ze=new Fe("#e6a868"),Ie=new Fe("#5a213a"),ve=.45,L=1,_e=0,te=0,ae=0;return{setMood({a:W,b:ye,strength:ue}){ze.set(W),Ie.set(ye),ve=ue},spawnPointerSpark(W,ye,ue,y,_=2){let B=y.getBoundingClientRect(),U=(W-B.left)/Math.max(1,B.width)*2-1,z=-((ye-B.top)/Math.max(1,B.height))*2+1;Ue.set(U,z,.5).unproject(ue).sub(ue.position).normalize();let N=(.4-ue.position.z)/Math.min(-.001,Ue.z),pe=ue.position.x+Ue.x*N,se=ue.position.y+Ue.y*N;for(let de=0;de<_;de++){let he=ge;ge=(ge+1)%G,Z[he*3]=pe+(Math.random()-.5)*.14,Z[he*3+1]=se+(Math.random()-.5)*.14,Z[he*3+2]=.4+(Math.random()-.5)*.3,q[he*3]=(Math.random()-.5)*.38,q[he*3+1]=.18+Math.random()*.44,q[he*3+2]=(Math.random()-.5)*.25,ne[he]=.85+Math.random()*.35,fe[he]=4.2+Math.random()*4.8}},update(W,ye,{showFloor:ue,isCouple:y,isEmbrace:_=!1,framingRatio:B}){let U=e.getPixelRatio()*B;s.uTime.value=W,s.uColorA.value.lerp(ze,Math.min(1,ye*1.6)),s.uColorB.value.lerp(Ie,Math.min(1,ye*1.6)),s.uStrength.value=Ke.damp(s.uStrength.value,ve,2,ye),L=Ke.damp(L,ue?1:0,3,ye),_e=Ke.damp(_e,y||_?1:0,2.4,ye),g.visible=L>.01,d.uTime.value=W,d.uOpacity.value=L,d.uCouple.value=_e,d.uPixel.value=U,d.uAccent.value.copy(s.uColorA.value),v.uTime.value=W,v.uPixel.value=U,v.uTint.value.copy(s.uColorA.value),te=Ke.damp(te,y?.92:0,2.2,ye),F.visible=te>.01,M.uTime.value=W,M.uOpacity.value=te,M.uPixel.value=U,ae=Ke.damp(ae,_?.94:0,2.2,ye),j.visible=ae>.01,V.uTime.value=W,V.uOpacity.value=ae,V.uPixel.value=U;let z=!1;for(let N=0;N<G;N++)ne[N]>0&&(z=!0,ne[N]=Math.max(0,ne[N]-ye*.88),Z[N*3]+=q[N*3]*ye,Z[N*3+1]+=q[N*3+1]*ye,Z[N*3+2]+=q[N*3+2]*ye,q[N*3]*=.97,q[N*3+1]*=.98);we.visible=z,z&&(Y.attributes.position.needsUpdate=!0,Y.attributes.aLife.needsUpdate=!0,Y.attributes.aSize.needsUpdate=!0,ee.uPixel.value=U)}}}var ln=[{id:1,title:"\u671F\u5F85\u6709\u4F60\u7684\u51AC\u5929",subtitle:"2026.12.19 \xB7 \u51AC\u65E5\u5BC4\u8BED",src:"./assets/cards/card-01.webp",thumb:"./assets/cards/thumb-01.webp",h:.8,angle:-.34,tilt:-.05},{id:2,title:"\u5C81\u81F3\u7ACB\u51AC\uFF0C\u56F4\u7089\u76F8\u62E5",subtitle:"2026.12.19 \xB7 \u7ACB\u51AC\u624B\u672D",src:"./assets/cards/card-02.webp",thumb:"./assets/cards/thumb-02.webp",h:.75,angle:.44,tilt:.06},{id:3,title:"\u5927\u5730\u85CF\u5728\u96EA\u91CC\uFF0C\u4F60\u85CF\u5728\u6211\u5FC3\u91CC",subtitle:"2026.12.19 \xB7 \u51AC\u96EA\u60C5\u8BD7",src:"./assets/cards/card-03.webp",thumb:"./assets/cards/thumb-03.webp",h:.64,angle:-.82,tilt:-.06},{id:4,title:"\u6070\u597D\u4EC0\u4E48\u90FD\u6070\u597D",subtitle:"\u4E24\u4E2A\u771F\u8BDA\u7684\u4EBA\u4E92\u76F8\u966A\u4F34",src:"./assets/cards/card-04.webp",thumb:"./assets/cards/thumb-04.webp",h:.6,angle:-.02,tilt:.03},{id:5,title:"\u4F59\u4E0B\u6240\u6709\u6E29\u67D4\uFF0C\u5168\u90FD\u7559\u7ED9\u4F60",subtitle:"\u79CB \xB7 \u4ECA\u65E5\u98CE\u5F88\u8F6F\uFF0C\u9633\u5149\u5F88\u6696",src:"./assets/cards/card-05.webp",thumb:"./assets/cards/thumb-05.webp",h:.56,angle:.78,tilt:.05},{id:6,title:"\u5FD9\u5B8C\u4EE5\u540E\uFF0C\u7EC8\u4E8E\u53EF\u4EE5\u597D\u597D\u60F3\u4F60",subtitle:"2026.12.19 \xB7 to \u79CB \xB7 \u4F73\u9E3F",src:"./assets/cards/card-06.webp",thumb:"./assets/cards/thumb-06.webp",h:.45,angle:-.46,tilt:-.04},{id:7,title:"\u538B\u4E0D\u4F4F\u4E0A\u626C\u7684\u5634\u89D2",subtitle:"\u9694\u7740\u5C4F\u5E55\u4E5F\u60F3\u4E0E\u4F60\u8F6C\u5708",src:"./assets/cards/card-07.webp",thumb:"./assets/cards/thumb-07.webp",h:.41,angle:.4,tilt:.04},{id:8,title:"\u6EE1\u8111\u5B50\u90FD\u662F\u4F60\uFF0C\u4F60\u5F97\u8D1F\u8D23",subtitle:"\u65E9\u4E2D\u665A\u90FD\u5728\u60F3\u4F60 \xB7 @\u79CB",src:"./assets/cards/card-08.webp",thumb:"./assets/cards/thumb-08.webp",h:.37,angle:-1.08,tilt:-.07},{id:9,title:"\u89C1\u9762\u4E00\u5B9A\u8981\u72E0\u72E0\u62B1\u4F4F\u4F60",subtitle:"12.20 \xB7 \u5C0F\u72D7\u7B80\u7B14\u753B \xB7 \u674E",src:"./assets/cards/card-09.webp",thumb:"./assets/cards/thumb-09.webp",h:.28,angle:.96,tilt:.06},{id:10,title:"\u6211\u559C\u6B22\u4F60\uFF0C\u79CB \u2661",subtitle:"12.20 \xB7 \u6367\u82B1\u5C0F\u72D0\u72F8",src:"./assets/cards/card-10.webp",thumb:"./assets/cards/thumb-10.webp",h:.25,angle:-.14,tilt:-.03},{id:11,title:"\u7231\u4E00\u4E2A\u4EBA\uFF0C\u5C31\u8BE5\u59CB\u7EC8\u7231\u4E00\u4E2A\u4EBA",subtitle:"\u8BA4\u771F\u4E14\u957F\u4E45\u7684\u504F\u7231",src:"./assets/cards/card-11.webp",thumb:"./assets/cards/thumb-11.webp",h:.22,angle:-.78,tilt:-.05,tall:!0},{id:12,title:"\u6211\u7684\u9009\u62E9\u91CC\uFF0C\u53EA\u6709\u4F60",subtitle:"\u4EB2\u7231\u7684\u79CB \xB7 \u674E\u4F73\u9E3F \u2661",src:"./assets/cards/card-12.webp",thumb:"./assets/cards/thumb-12.webp",h:.14,angle:.52,tilt:.05},{id:13,title:"\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u7684\u79CB",subtitle:"26\u5E74\u51AC \xB7 I love you \xB7 \u4F73\u9E3F",src:"./assets/cards/card-13.webp",thumb:"./assets/cards/thumb-13.webp",h:.11,angle:-.34,tilt:-.04},{id:14,title:"Always, Honestly, Completely",subtitle:"No matter where you are \xB7 Love you",src:"./assets/cards/card-14.webp",thumb:"./assets/cards/thumb-14.webp",h:.08,angle:.16,tilt:.03}];function zh(i,e,t){let n=new kt;i.add(n);let s=new sa,r=new Vn(.205,.275),o=new Vn(.36,.45),a=new ri({transparent:!0,opacity:0,depthWrite:!1,side:Ot}),l=new Cs({color:16043149,transparent:!0,opacity:.44,blending:ut,depthWrite:!1}),c=[],h=[],u=new Float32Array(ln.length*3),d=new Float32Array(ln.length*2),p=new qr(new Uint8Array([240,224,198,255]),1,1);p.colorSpace=Lt,p.needsUpdate=!0;let g=new Array(ln.length).fill(null),x=new Array(ln.length).fill(null),m=new Map,f=null,b=!1,v=!1;ln.forEach((U,z)=>{let N=-2.1+U.h*4.42,pe=(1-U.h)*1.8+.095,se=Math.sin(U.angle)*pe,de=Math.cos(U.angle)*pe,he=new kt;he.position.set(se,N,de),he.rotation.y=U.angle*.72,he.rotation.z=U.tilt,n.add(he);let Re=[new P(0,.15,0),new P(0,0,0)],ie=new Yr(new tt().setFromPoints(Re),l);he.add(ie),u.set([se,N+.15,de],z*3),d.set([z*.618,z*.37%1],z*2);let Oe=new kt;Oe.position.set(0,-.14,0),he.add(Oe);let R={uTex:{value:p},uTime:{value:0},uOpacity:{value:1},uHover:{value:0},uOpened:{value:0},uSeed:{value:z*1.37+.5}},re=new je({uniforms:R,transparent:!0,depthWrite:!1,side:Ot,vertexShader:`
    varying vec2 vUv;
    void main() {
     vUv = uv;
     gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,fragmentShader:`
    uniform sampler2D uTex;
    uniform float uTime, uOpacity, uHover, uOpened, uSeed;
    varying vec2 vUv;
    void main() {
     if (uOpacity <= 0.005) discard;
     vec2 uv = vUv;
     vec2 d = min(uv, 1.0 - uv);
     float edge = min(d.x, d.y);

     // Sample miniature handwritten note & blend into luminous champagne-amber keepsake charm
     // Harmonious with the golden particle tree yet clearly noticeable as hanging letters on phones!
     vec2 innerUv = clamp((uv - 0.095) / 0.81, 0.0, 1.0);
     vec3 src = texture2D(uTex, innerUv).rgb;
     float lum = dot(src, vec3(0.299, 0.587, 0.114));
     float ink = smoothstep(0.75, 0.34, lum);
     float pulse = 0.5 + 0.5 * sin(uTime * 2.2 + uSeed * 3.1);
     float lift = uHover * 0.85 + (1.0 - uOpened) * pulse * 0.14;
     vec3 parchment = mix(vec3(0.32, 0.21, 0.12), vec3(0.74, 0.56, 0.34), lift);
     vec3 inkCol = mix(vec3(0.08, 0.04, 0.03), vec3(0.16, 0.08, 0.05), uHover);
     vec3 paper = mix(parchment, inkCol, ink * 0.76);

     // Soft warm lantern glow from card center
     float centerGlow = exp(-dot(uv - 0.5, uv - 0.5) * 2.6);
     paper += vec3(0.28, 0.18, 0.08) * centerGlow * (0.42 + 0.55 * lift);

     // Crisp double filigree gold-leaf border + 4 corner star studs + top clasp gem + tiny wax-seal heart dot
     float outerRim = smoothstep(0.062, 0.015, edge);
     float innerRule = exp(-pow((edge - 0.10) / 0.0095, 2.0));
     vec2 cd = abs(uv - 0.5) - vec2(0.402, 0.402);
     float cornerStar = exp(-dot(cd, cd) * 260.0);
     float topGem = exp(-dot(uv - vec2(0.5, 0.95), uv - vec2(0.5, 0.95)) * 220.0);
     float sealDot = exp(-dot(uv - vec2(0.5, 0.13), uv - vec2(0.5, 0.13)) * 320.0);

     float shimmer = 0.72 + 0.28 * sin(uTime * 2.1 + uSeed * 4.0 + uv.x * 5.0 + uv.y * 4.0);
     vec3 goldFrame = mix(vec3(0.88, 0.65, 0.35), vec3(1.0, 0.94, 0.74), shimmer * 0.50 + uHover * 0.50);
     if (uOpened > 0.5) goldFrame = mix(goldFrame, vec3(0.98, 0.76, 0.70), 0.32);

     vec3 col = paper;
     col = mix(col, goldFrame * (1.06 + uHover * 0.55), clamp(outerRim * 0.92 + innerRule * 0.78, 0.0, 1.0));
     col += vec3(1.0, 0.92, 0.72) * (cornerStar * 0.88 + topGem * 1.25) * (0.85 + 0.55 * uHover);
     col = mix(col, vec3(0.96, 0.52, 0.48), sealDot * 0.55 * (1.0 - uOpened * 0.5));

     vec2 rc = max(abs(uv - 0.5) - vec2(0.465, 0.465), 0.0);
     if (length(rc) > 0.035) discard;

     float baseAlpha = mix(0.60, 0.92, uHover);
     float alpha = clamp(baseAlpha + outerRim * 0.38 + innerRule * 0.24 + cornerStar * 0.28, 0.0, 0.97) * uOpacity;
     gl_FragColor = vec4(col, alpha);
    }`}),xe=new St(r,re);xe.renderOrder=4,Oe.add(xe);let le=new St(o,a);le.userData.cardIndex=z,Oe.add(le),h.push(le),c.push({card:U,anchor:he,swing:Oe,mesh:xe,mat:re,uniforms:R,hover:0,baseTilt:U.tilt,seed:z*1.7+.4})});let S=new tt;S.setAttribute("position",new Ce(u,3)),S.setAttribute("aSeed",new Ce(d,2));let E={uTime:{value:0},uOpacity:{value:1},uPixel:{value:e.getPixelRatio()}},w=new je({uniforms:E,transparent:!0,depthWrite:!1,blending:ut,vertexShader:`
   attribute vec2 aSeed;
   uniform float uTime, uOpacity, uPixel;
   varying float vAlpha;
   void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.65 + 0.35 * sin(uTime * 2.4 + aSeed.x * 18.0);
    vAlpha = uOpacity * tw;
    gl_PointSize = clamp((7.5 + 3.5 * tw) * uPixel * (11.5 / -mv.z), 3.0, 18.0);
    gl_Position = projectionMatrix * mv;
   }`,fragmentShader:`
   varying float vAlpha;
   void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d2 = dot(uv, uv) * 4.0;
    if (d2 > 1.0) discard;
    float core = exp(-d2 * 18.0) + exp(-d2 * 4.2) * 0.35;
    float cross = (exp(-abs(uv.x) * 48.0 - abs(uv.y) * 8.0) + exp(-abs(uv.y) * 48.0 - abs(uv.x) * 8.0)) * 0.55;
    gl_FragColor = vec4(1.0, 0.90, 0.68, vAlpha * (core + cross));
   }`}),C=new Tt(S,w);C.frustumCulled=!1,n.add(C);let H=document.querySelector("#card-modal"),M=document.querySelector("#card-modal-img"),A=document.querySelector("#card-modal-frame"),F=document.querySelector("#card-modal-paper"),K=document.querySelector("#card-loading-pill"),oe=document.querySelector("#card-modal-index"),D=document.querySelector("#card-modal-title"),V=document.querySelector("#card-modal-sub"),O=document.querySelector("#card-modal-dots"),j=document.querySelector("#card-prev"),G=document.querySelector("#card-next"),Z=document.querySelector("#card-close"),q=document.querySelector("#card-hover-tip"),ne=document.querySelector("#tree-cards-badge"),fe=document.querySelector("#tree-cards-count"),Y=new Set,ee=-1,me=!1,we=1,ge=-1;function Ue(U,z){g[U]=z,s.load(z,N=>{N.colorSpace=Lt,N.anisotropy=4,c[U].uniforms.uTex.value=N}),me&&ee===U&&!x[U]&&(M.src=z)}function ze(U,z){x[U]||(x[U]=z,me&&ee===U&&(M.src=z,M.classList.remove("preview"),K&&(K.hidden=!0)))}async function Ie(U,z){let N=await fetch(U.url);if(!N.ok)throw Error("HTTP "+N.status);let pe=new Uint8Array(U.total),se=0,de=0,he=0;function Re(){for(;de<U.sizes.length&&he+U.sizes[de]<=se;){let ie=U.sizes[de],Oe=pe.subarray(he,he+ie),R=URL.createObjectURL(new Blob([Oe],{type:"image/webp"}));z(de,R),he+=ie,de++}}if(N.body?.getReader){let ie=N.body.getReader();for(;se<U.total;){let{done:Oe,value:R}=await ie.read();if(Oe)break;pe.set(R,se),se+=R.length,Re()}}else pe.set(new Uint8Array(await N.arrayBuffer()),0),se=U.total,Re()}async function ve(U,z=!1){if(x[U])return x[U];if(m.has(U))return m.get(U);let N=ln[U].src,pe=(async()=>{for(let se=0;se<2;se++){let de=new AbortController;z||(f=de);let he=setTimeout(()=>de.abort(),z?7e3:12e3);try{let Re=await fetch(N,{signal:de.signal,priority:z?"high":"low",cache:se?"reload":"default"});if(!Re.ok)throw Error("HTTP "+Re.status);let ie=await Re.blob();clearTimeout(he);let Oe=URL.createObjectURL(ie);return ze(U,Oe),Oe}catch(Re){if(clearTimeout(he),!z&&de.signal.aborted)return null;se&&console.warn("Card fetch failed",U,Re)}finally{f===de&&(f=null)}}return z&&me&&ee===U&&!x[U]&&(M.onload=()=>{M.classList.remove("preview"),K&&(K.hidden=!0)},M.src=N),null})();m.set(U,pe);try{return await pe}finally{m.delete(U)}}async function L(){if(!b){b=!0;try{for(;;){if(v){await new Promise(N=>setTimeout(N,200));continue}let U=ln.length,z=-1;if(me&&ee>=0)for(let N of[1,-1,2,-2]){let pe=((ee+N)%U+U)%U;if(!x[pe]){z=pe;break}}if(z<0){for(let N=0;N<U;N++)if(!x[N]){z=N;break}}if(z<0)break;await ve(z,!1)}}finally{b=!1}}}typeof dt<"u"?Ie(dt.thumbs,Ue).catch(()=>{ln.forEach((U,z)=>Ue(z,U.thumb))}):ln.forEach((U,z)=>Ue(z,U.thumb)),setTimeout(()=>{L()},2200);let _e=ln.map((U,z)=>{let N=document.createElement("button");return N.type="button",N.className="card-dot",N.title=String(z+1).padStart(2,"0"),N.setAttribute("aria-label",`\u7B2C ${z+1} \u5C01`),N.addEventListener("click",()=>ae(z)),O?.appendChild(N),N});function te(){fe&&(fe.textContent=Y.size?`${Y.size}/${ln.length}`:"")}function ae(U){let z=ln.length;ee=(U%z+z)%z;let N=ln[ee];if(Y.add(ee),c[ee].uniforms.uOpened.value=1,te(),A.classList.toggle("is-tall",!!N.tall),M.alt=`${N.title} \u2014 \u624B\u5199\u5723\u8BDE\u4FE1`,M.onload=null,F&&(F.scrollTop=0),x[ee])v=!1,M.src=x[ee],M.classList.remove("preview"),K&&(K.hidden=!0),L();else{f&&f.abort(),v=!0,M.src=g[ee]||N.thumb,M.classList.add("preview"),K&&(K.hidden=!1);let pe=ee;ve(pe,!0).finally(()=>{ee===pe&&(v=!1),L()})}oe.textContent=`LETTER ${String(ee+1).padStart(2,"0")} / ${z}`,D.textContent=N.title,V.textContent=N.subtitle,_e.forEach((pe,se)=>{pe.classList.toggle("active",se===ee),pe.classList.toggle("read",Y.has(se))})}function W(U=0){ae(U),me||(me=!0,H.hidden=!1,requestAnimationFrame(()=>H.classList.add("open")),q&&(q.hidden=!0),t?.(!0))}function ye(){me&&(me=!1,v=!1,H.classList.remove("open"),t?.(!1),setTimeout(()=>{me||(H.hidden=!0)},320))}j?.addEventListener("click",U=>{U.stopPropagation(),ae(ee-1)}),G?.addEventListener("click",U=>{U.stopPropagation(),ae(ee+1)}),Z?.addEventListener("click",U=>{U.stopPropagation(),ye()}),H?.addEventListener("click",U=>{U.target===H&&ye()}),ne?.addEventListener("click",U=>{U.stopPropagation(),W(ee>=0?ee:0)});let ue=null;A?.addEventListener("touchstart",U=>{U.touches.length===1&&(ue=[U.touches[0].clientX,U.touches[0].clientY])},{passive:!0}),A?.addEventListener("touchend",U=>{if(!ue||U.changedTouches.length!==1)return;let z=U.changedTouches[0].clientX-ue[0],N=U.changedTouches[0].clientY-ue[1];ue=null,Math.abs(z)>48&&Math.abs(z)>Math.abs(N)*1.35&&ae(ee+(z<0?1:-1))},{passive:!0}),window.addEventListener("keydown",U=>{me&&(U.code==="Escape"?(U.preventDefault(),ye()):U.code==="ArrowRight"?(U.preventDefault(),ae(ee+1)):U.code==="ArrowLeft"&&(U.preventDefault(),ae(ee-1)))});let y=new P;function _(U,z,N,pe,se=!1){if(we<.35||me)return-1;n.updateMatrixWorld(!0);let de=pe.getBoundingClientRect(),he=innerWidth<=600,Re=se?he?56:38:he?36:26,ie=-1,Oe=1/0;for(let R=0;R<c.length;R++){if(c[R].mesh.getWorldPosition(y),y.project(N),y.z<-1||y.z>1)continue;let re=de.left+(y.x*.5+.5)*de.width,xe=de.top+(-y.y*.5+.5)*de.height,le=Math.hypot(U-re,z-xe);if(le<=Re){let Pe=le+y.z*6;Pe<Oe&&(Oe=Pe,ie=R)}}return ie}function B(U,z,N,pe){if(we<.35||me)return-1;n.updateMatrixWorld(!0);let se=pe.getBoundingClientRect(),de=1/0,he=-1/0,Re=1/0,ie=-1/0,Oe=[];for(let le=0;le<c.length;le++){c[le].mesh.getWorldPosition(y),y.project(N);let Pe=se.left+(y.x*.5+.5)*se.width,ke=se.top+(-y.y*.5+.5)*se.height;de=Math.min(de,Pe),he=Math.max(he,Pe),Re=Math.min(Re,ke),ie=Math.max(ie,ke),Oe.push({i:le,sx:Pe,sy:ke,z:y.z})}let R=innerWidth<=600?34:24;if(U<de-R||U>he+R||z<Re-R||z>ie+R)return-1;let re=-1,xe=1/0;for(let le of Oe){let Pe=Math.hypot(U-le.sx,z-le.sy);Pe<xe&&(xe=Pe,re=le.i)}return re}return{get isOpen(){return me},open:W,close:ye,getProjectedCards(U,z){n.updateMatrixWorld(!0);let N=z.getBoundingClientRect();return c.map((pe,se)=>(pe.mesh.getWorldPosition(y),y.project(U),{index:se,x:N.left+(y.x*.5+.5)*N.width,y:N.top+(-y.y*.5+.5)*N.height}))},handleMove(U,z,N,pe){let se=_(U,z,N,pe,!1);ge=se,pe.style.cursor=se>=0?"pointer":"",q&&(se>=0&&innerWidth>600?(q.textContent=`\u2726 ${String(se+1).padStart(2,"0")}`,q.style.left=`${U}px`,q.style.top=`${z-18}px`,q.hidden=!1):q.hidden=!0)},handleTap(U,z,N,pe){let se=_(U,z,N,pe,!0);return se<0&&(se=B(U,z,N,pe)),se>=0?(W(se),!0):!1},update(U,z,N,pe){if(we=Ke.damp(we,N?1:0,N?2.8:6,z),n.visible=we>.008,ne&&(ne.hidden=!N),!N&&q&&(q.hidden=!0),!n.visible)return;let se=innerWidth<=600?1.38:1.08;l.opacity=.5*we,E.uTime.value=U,E.uOpacity.value=we,E.uPixel.value=e.getPixelRatio()*pe;for(let de=0;de<c.length;de++){let he=c[de],Re=de===ge?1:0;he.hover=Ke.damp(he.hover,Re,9,z),he.uniforms.uTime.value=U,he.uniforms.uOpacity.value=we,he.uniforms.uHover.value=he.hover,he.swing.rotation.z=Math.sin(U*(.95+de%3*.18)+he.seed)*.055,he.swing.rotation.x=Math.cos(U*.72+he.seed)*.035;let ie=(.76+.24*we)*se*(1+he.hover*.24);he.swing.scale.setScalar(ie)}}}}var wn=[{id:"tree",shape:0,mode:"sculpture",galaxy:lt.RIBBON,label:"01",title:"The Wishing Tree",story:"\u96EA\u843D\u5E73\u5B89\u591C\uFF0C\u7B2C\u4E00\u675F\u661F\u5149\u4E3A\u4F60\u800C\u4EAE",action:"\u4E0B\u4E00\u5E55",wishIndex:0,camera:{x:0,y:.06,distDesktop:13.1,distMobile:10,azimuth:-.055},aurora:{a:"#e6a868",b:"#5a213a",strength:.42},stage:{x:1.78,y:-.2,scale:.97,width:1}},{id:"dog",shape:1,mode:"sculpture",galaxy:lt.SPIRAL,label:"02",title:"Your Faithful Starlight",story:"\u7A7F\u8FC7\u5C71\u91CE\u4E0E\u51AC\u591C\uFF0C\u603B\u6709\u4E00\u9053\u8EAB\u5F71\u9759\u9759\u5B88\u5019",action:"\u4E0B\u4E00\u5E55",wishIndex:3,camera:{x:.08,y:-.18,distDesktop:12.6,distMobile:9.8,azimuth:.085},aurora:{a:"#ebc07e",b:"#3d2444",strength:.38},stage:{x:1.62,y:-1.36,scale:.62,width:1}},{id:"corgi",shape:2,mode:"sculpture",galaxy:lt.RIBBON,label:"03",title:"Little Paws & Butterfly Wings",story:"\u8F6F\u7ED2\u7ED2\u7684\u6B22\u559C\u4E0E\u91D1\u8272\u8776\u7FFC\uFF0C\u628A\u661F\u613F\u843D\u6EE1\u80A9\u5934",action:"\u4E0B\u4E00\u5E55",wishIndex:12,camera:{x:.04,y:-.08,distDesktop:12.7,distMobile:9.8,azimuth:-.075},aurora:{a:"#f0a69c",b:"#4c2042",strength:.48},stage:{x:1.75,y:-.98,scale:.8,width:1}},{id:"reindeer",shape:3,mode:"sculpture",galaxy:lt.SPIRAL,label:"04",title:"Reindeer on a Midnight Journey",story:"\u8DE8\u8D8A\u6781\u5149\u4E0E\u98CE\u96EA\uFF0C\u628A\u6574\u7247\u51AC\u591C\u7684\u6D6A\u6F2B\u9001\u5230\u4F60\u773C\u524D",action:"\u4E0B\u4E00\u5E55",wishIndex:6,camera:{x:.22,y:.06,distDesktop:13.7,distMobile:10.4,azimuth:.135},aurora:{a:"#85c7d4",b:"#d88c6f",strength:.88},stage:{x:1.85,y:-.74,scale:1.55,width:.82}},{id:"gifts",shape:4,mode:"sculpture",galaxy:lt.HEART,label:"05",title:"Gifts from the Heart",story:"\u628A\u85CF\u4E86\u5F88\u4E45\u7684\u504F\u7231\uFF0C\u7CFB\u6210\u4E1D\u5E26\u653E\u8FDB\u661F\u5149\u91CC",action:"\u4E0B\u4E00\u5E55",wishIndex:9,camera:{x:.04,y:-.14,distDesktop:12.6,distMobile:9.8,azimuth:-.09},aurora:{a:"#f0b882",b:"#6b233d",strength:.52},stage:{x:1.75,y:-1.18,scale:.94,width:1}},{id:"heart",shape:4,mode:"heart",galaxy:lt.HEART,label:"06",title:"A Heart Made of Stars",story:"\u6F2B\u5929\u661F\u8FB0\u5728\u6B64\u523B\u6C47\u805A\uFF0C\u4E3A\u4F60\u8DF3\u52A8\u6210\u5FC3\u7684\u8F6E\u5ED3",action:"\u4E0B\u4E00\u5E55",wishIndex:10,camera:{x:.12,y:.04,distDesktop:13.4,distMobile:10.2,azimuth:.05},aurora:{a:"#f4a3a1",b:"#6c1f3c",strength:.68},stage:{x:1.75,y:-1.18,scale:.94,width:1}},{id:"couple",shape:4,mode:"couple",galaxy:lt.SPIRAL,label:"07",title:"Beneath One Umbrella",story:"\u98CE\u96EA\u6F2B\u8FC7\u4EBA\u6D77\uFF0C\u53EA\u60F3\u4E3A\u4F60\u6491\u8D77\u4E00\u65B9\u6674\u7A7A",action:"\u4E0B\u4E00\u5E55",wishIndex:20,camera:{x:-.96,y:.44,distDesktop:13.6,distMobile:10.9,azimuth:-.04},aurora:{a:"#f5c388",b:"#59213a",strength:.56},stage:{x:0,y:0,scale:1,width:1}},{id:"embrace",shape:4,mode:"embrace",galaxy:lt.HEART,label:"08",title:"Held Close in Starlight",story:"\u6536\u8D77\u98CE\u96EA\u4E0E\u8DDD\u79BB\uFF0C\u5728\u6F2B\u5929\u661F\u5149\u91CC\u7D27\u7D27\u76F8\u62E5",action:"\u4E0B\u4E00\u5E55",wishIndex:21,camera:{x:-.96,y:.14,distDesktop:12.1,distMobile:9.8,azimuth:.03},aurora:{a:"#f6b6a2",b:"#6c2040",strength:.72},stage:{x:0,y:0,scale:1,width:1}},{id:"finale",shape:4,mode:"finale",galaxy:lt.SPIRAL,label:"09",title:"A Sky Full of Happiness",story:"\u613F\u4F60\u5C81\u5C81\u5E38\u6B22\u6109\uFF0C\u4E07\u4E8B\u7686\u80DC\u610F",action:"\u91CD\u6E29",wishIndex:0,camera:{x:0,y:.06,distDesktop:13.5,distMobile:10.2,azimuth:0},aurora:{a:"#f2c280",b:"#6c294b",strength:.78},stage:{x:0,y:0,scale:1,width:1}}];var kh=ll("H4sIAAAAAAAC/+25ZXQV1x+/u+UkOSfJSU48gZCT4BSnSNHiVlyKFajgVtwpVqRAKW41ihWX0uIFirsVd5fiRIBk5pz77Kz78r65a/1f3LvWL2d9npn9tb1nz8yeGcjpKOW88eZzFWMbPlX34UTbcLhSqd8Gu3yGb6VOra7OWobFdVBqVXXANqykQlJHBSfZhndVdGpRNck2HKa8qXl0L9twjsqdWpj6hk9VgdQzzhe2YaQqkZpb57ENb6jaqXucsbbhf+qT1PF6um3YX3VIHaa9tuEd1Se1leplG85RA1I/U3lswxtqRGpmwG+2YUc1MnWBOmEbllajU39U6y3DZnpm6puAArbhFfVzaukoIX5P7au324Z11CbqH7cMy+gdqY2ifvcbthG7Utc7q/kM98h9qaejhdifWjckj8/whjyeutM50DKcps+mlgoeZBlO1VdSw6N2+Q1rimupzyOFuJk6Sw6zDSepW6mdAh/YhjnZLxSSxza8wf766Ml+w6HiOb0P8xtOEi9S58hI2/CFepP6IuC4ZVhGp6aWCx7sM5wifakLhNs2TFX+1N/EEtuwgwpJGxPdzG+4XuRIy8NR50yrEbXQb9hVlEj7RsTYhk9VybTN8rhtWEaVTtsj/7EMP9bl0iaIGbZhX1UuLTNGiJppO2Ka+A03itppy8Rmy7ChrpP2wK9tQ1s1gVttw3qqWdoUtdQybK9bplnBNX2Gu2TLtPLRg/yGU0XHtMLMbfe0qwHbLMO6ulfaJHHcMiyje6d9HuP3GUrZJ+1EwF7bsKrqk7bM2dwyXKcHpJ2Vqy3DT9mf6sznM7wmh6XJkLGW4Wg9hfHMtwy768Vp96OL+Q3PiSVpdlQxv+E5sSZtBSNZm5bBXG1M66F3WIa19V9p7fUa27Cl2p52z1XUZ/iv3J723tXOMlyuD6alR1XxGe6TR9Pmqp9tw6/UyTQH83YqrRtXwum0u9FF/Ibnxbm002KhZdhVX0s7Jq7bhnnVTY4uwzIM1rfSVostlmF9fSetZeQiv2EXcS/ttZxvG3ZXD9OWi722YVX1KC06cJJtOEy9S1sc88RnGCffpS2PWe4zbCcD0veE1vcZbpHO9LnqhmWYR4eld4h5ZBsmqNj0B/6hluFkHZveXr+xDMN0QrpS1y3DvDonXp9tqJQ3fUloa9twpSqYPkc1sA3/VIXTp0f85Tf8RBRN/ye4vM/wsCyaPjZCiLLpn+nGtuEm9VF6iPrENvxLVUkf6txrGVbVVdKPRBT2G14QNdJPBfe0DOfqxum2uG8ZJuqm6alio23YRLVJLyvPWobF9WfpheRR27Cc6pve0znANvxejUq/FBVnGz5Ro9NvR1e0DQ+qsekNZH3bcIuamz5PNrQNN6sF6V1D+/sMp8v16T3DvvMZDpEb0nuHjrGyqfemj48N9RumiYPpG1xHLMOP9In0cpGhtmGaupC+LVaI6+kv/Q9twxzqZnpweDfbcIG6hWWnZVhLv03/xTXCNpygKmR8HXzSMvxQf5LhCTvlMywlG2e88De1DTeonhkdg8fY2VS9MibFlrENj6sxGfk9QozPqOWZ5DccJiZnpIR+YRn+qr/LKB9X3md4WE7P6Ocp5zc8KmZkhIa29RmukDszKoQHW4YZ+mTGqJj2luFSHfh2YpwQCW+fRv2aZfiFo9jbXSHXLMN8utTbIxFrswxbOOa8XRYyzDacpKq/W+Ou6zPcJq+/SwwXIvXdsLC7WYZJjjLvq4fX9hvuEKPfjwzv6TOcK8e9rxzPUbxPiyvoM7wsV76Piq1gGR7SW9+Xi0u1DN36xvsX7inWvfdv3EN0RGZkdLcswwWONpkbPbOzDHs72mZOd3ewDZeokKyF4TdswzyqcVbrMCHWZbWir5tZR8J+9Bl2lm+zrJgfLMN+WlhuTx3LcLt2WoXivT7DO7KJ9SjqA8vwoj5k/RJ7zDIsq9Os3eHFbMNzqpF92y1ED9sTPdYyHK3n2J3CCvgMr8iz9ivm87m9Lk76DP0y054Qe9gyLK+TfNfD31iGYfojnxXV1zKcoU/411Lzoj827LltGKUu+vvHrrYMP9X3/DuiGlmGf+hU/6q4/bZhZfXOn0pfPv+B8DWWYUv9QBbjqP3yXtyftmEDFaQOUzlcFQ97YxuGKa9aEDvTMvxaV1bDo8pbhod1e7UufIVl2Fb30U2oM0LniH9qG8ao6fpi7G7LsLperTtGdbUMF+rN+gNme4sezsgNGbm+HP6PZfixznA0ic/tM7wp3zr6U9N2xMQ9tQxjdHxAg6g5lmEv3STA4blmGebTHQKmUbNDwIGwx7ZhvErH3tQy3KALB07CWylwXFiQz/C9rBo4i8rVAs/HB/gMs2SNwDFhFW3Dg2pQ4C9x6ZZhiN4VuCAyj2V4Q18LfBoebxk+1ncDvWGFLMNL+mng09D8tuFVFRb0dVhJn+FpmRw0m35LBV0KqWob7lWlg7JCu1mGC3TloBIRCZbhI902yON2+wxTZfugnfGJPsP7sm/QCsY5NOhKyHzLsLueGfQ0JNhnmCHnBaXJerbhVvVTULpcZRu2UsuDZsQdswzL6hVBF1wjbcNv1R9B1Z2jbcOxamfQHRlmG75Re4Juy5u2YW51LGijWmAbdlMng/6Va2zDlupK0Hn6MtyqruFtbBtuUg+D3gUOtA2nqRdBK10HLcOK+nVQAV3fNtyi0oLqOCN8hi9lWtBBl9k/6Hop04NK6x22YW0V5qzi3GEZ1tYRTjdjMOymYnhfbGwbblJxTivwrm2YpBKcjdQ729CpcjqbqauWYX5d2JkeeNsyTNblnc2jWlmGq3QF54f6rWXo0g2cJfRZ27C4auEcKqvYhvtUV+csudw2bKfGOw+GDLEMv9OTnPsjUizDW3qyc4EobxseVpOdv4lTtmEpNdU5yPWbZdhRz3fOl29tQ5da5FwiX1iGkXqR0+Nuaxmu0Iud1zizvzntwP2WYWW93Bniyu0zvCmXO+fHN/QZbparnWtD6vkMt8o1zrrOOZZhL72BefDbhlLtcH4jqtmGe9Qu52f6oWWYQ//t/C0u2Ta8rXY7azs/8BlelHudE8Qu27Cm2ufMCG3nM1wujzgnqNOWYUl9zDnQE2wZZugzzgf+ErbhGXXGuUzcsgxT9HnnjLCKluFBfQXvPdswl7rhbKyv2ob51TNn/bBRPsPxMt05Sby1DF06yzlCHbUNyynLeVZetAw/0A7XZO6aaNcD/37LsLJOcTXSSbbhXVXQdU3utw0rq/KuEcplG75V1fCOsA0nqJquQVGdLMOfdB1XVuBh27C8agzDbcPXqq1ruBpqG05mPzKyomV4ULdznRYHLcOKur3rmXTahu/U564Srnu2YS7VyXVMOH2G72Q312px1zJM0t3xCjubuqcrMKi7bThf9XUtF89sw2g1zHUwZL9lWFmPdKXLIbbhd2qUq2yCEJNc+0NK+QxPycmuWnwxGUaqKa4EdwOf4Z9yqquKq49tOEvNwvveMgzSs12Phcc2fKXmum7yVmmYVy1w5XTvsAxr659dydK2DLX+lbldZhl+phe7omW6bRiilmP5wGd4UW51tXD2tQ1nqIOucnKwbThFHXY9C5llG/ZRR10lwrr7DOfL464j8ck+w9vygmt92J+WYQN91TWG7yDDSeqlq457gW3YTb136YgeluE87QnOiPvONhyiCgdnhM23DburtsEW18NnwdeZny7BL/1RPsPnsjt8ZBkm6J+Dh8ZI29CvlgaPS+juM5wvjwX/EbHGMmypTwVP4K3jcvAL/yjbcLyqGnI0/q1t6FJfhaTmEKJnyKbIFNvwlvorZEuOKT7DwfJQSLWIG7ZhHmWFbOfNyh/SO1GI0NDkuF9twy9Uh9DIHMk+w9uyS+ifuYToFxqXeMxnWFaODt2TJMSG0Aoxr23DcPVP6LCUulmG2xyXQ/OkxFuGj/XN0PMpMzIN+wbcDf001xWfYQH5MHR6yqhMw/EBz0NDcm/ONGwY8DL0hJe3qdA63kWWYRf9NnR38gnLsLS2QleklMo0PBXgC52f81Of4WoZ4H6YkpxleNsR6J7gfZBlmNPhdD9J+SDT8GJAsHt40hWfYQEZ5m6WXDzL8KwjwT05pW+m4YyAZPfBlE6Zhj8F5HXH5m6Xabg8oLA7JPoHn2E/Wdhtp4zONBwbUNzdMCU90zAkoIz7r5QzWYYlHOXd7+Jt21Crxu7nKe8zDYMCmrgvpvgzDWVAU/em5D1ZhtUcLdw3vXNtw56qlbult6ttuFB97q6VfDjTsHxAF/f4ZCF6u6d5f8ky/NLR2z0w+XWmYXjAQHc9bynL8JQe4u6XMtQynKxHuG8njvYZjpUj3VWTG1qGm/V4d33vxCzD4Y5v3d/ynTjJfT8pyTK8q6e556dsyjJs7Fjk7uud4jMcLBe7/075JstwnGOl+0LSO8vQqVe5Y5Km+AwHy7Xukd5In+ELud19ILm/bThd7XYPz1HUZ/ivPOp+m9zFMlykj7mPe69bhnnZj0ru4DNcIk+4k73XLMN8+ra7ZVwvn+Ec+YSzFuMzfCrT3a+YE7+7R0qgZZipVVjBlBKW4RkdFlYh+ZFlmKDDw1Z469qG21RC2Jik67ZhXpUzLCzxc5/hYpk7rJR3kG04VRUMS0z+wGd4URYK65cU6TN8IUuH1Yn922dYQ7YOy/B+ZBseUW3CHiRW9hnul23DeiRvtwzr6A5hm5PPW4ZFdKewqd52tuFy1TesTq5In+ELOSjssfcn27CTmhAmvAdsw0pqQdgJb7ptGKIWhh3l63tZ2Mukx7ZhvFoXFpew3mfYTN4Pc+Tc6TOsJZ+Feb3/2Yaxyg5zJYX7DF/LkPCzya18hqtkaHhCCk+l8KnxOfyGD0VC+ELvM9swWhUIL5A4xWc4WNYNz+F9YBvmVC3Cv02+ZRumqGHh0TzxvwmvlqOi3/CgGB0+O8lnGyr1e3i55Bu2YR61MrxJYgGf4RW5NXxIziS/4V1xPjyUNepCeEnvBduwsLoW7khM8RveEo/DR3p32YY11cvwIjmFeB1+JFe8z/CxfBdeOSnIZ/heejxPkx7Zhgkq0lPWe942LKJiPS/ISvIE5AryGb6XyZ5e3n22YRWVz1PR+8Q2jFMlPd28V2zDAqqs54J3p21YS1XxaO8d29Cr6nkGeq/bhnlVfY/Hm2YbhqrWng3e/bZhZdXRs8x7zTbMp77yHE96ZhtGq86ekomJPsP7srNngfeGbZhH9fb09j6yDRPUAE8HzpphrBruqe59YRtGqhGeZ0kPbMOcarTHTnprG7rUfM9P3lu2YYpa4imYfM42LKZWe1Z4b9qGudlvnXzbNkxWazy3mI21nivevbZhVbXOczNnHr/hDbHe84f3kG1YQf3pmcM9dcjTM3myz3CoPOF5l5RlGwaoE56a3gzbMFhd8DxK+s82jFU3PPuTUm1Dt7rviU3y+AxfSdszO5fXZ3hH+jx2YrTP8JkMjfjG6/YZpsr4iFhvtM/wmUyMqO2N9Rn+J70RE0k1VKpoRLA30GeYKUtElEis6zPcJj8iMq/P8LqsFrHYG+YzfCObR9TwxvsMH8uWEQ9ylvYbnhAtIx4yDy0j0pJy+AwfyskRNb2lfYYn5IyIDd7GPsNN8kjEvqRWPsNV8m5EM+8Qn+F38klEKk+ogMj1SQN8ht/L8Mjd3jU+w5YyX+R/OZv6DYUw3CAKRRZJ3OQzbCyLRf5G7oeRlxO/9xkOkJUim+Ya5jOcJKtGjvFu8xnWlQMiOybN8xn2kBsi472XfYYF5dbI+lTQUYUSn/oMY2Rw1LOcI/yGQhhOEKFR2xJP+AxLy5So+FybfIaNZZGo8KRVPsNWclTUq5xj/YZCGI4Wo6PWJcX7DR+LMVEFEi2foUOOizrFs35Z1NLEqz7D/HJvVFbiIZ9hBamjz+ba7TOsLmtEN0nK4ze8IT6J/pqsftGpOev4DbeL/tFp9DUwOn9iqN8wTYyNnpl4xWdYQH4ffTLxnM+wmNwVPT3XDZ9hHhkZkyOxud9wncgX40xK8Bs+EvljUnMO9RtOFgWgEMVjkpNW+A3bilIx/ROL+Q3Psb800eM3fCU6x7RJHOQ3nCq6x7RIXOU3bCX6xdTn/WdITE7GPD1mUmJXv+FC8XNM31zSb+gXv8e8yRXhN3wp/ogZnrjEb9hB7I/pTO6DmEhy38TIpPl+w+4iPaZ9rnl+wx4iOPYz3qBKy0SZU5ZGRWUH+blsAVvIxrCxbAgbys9kV9lZ9oP95AA4QA6Cg2Qv+bEsJivACrI2rE3ex+gT2Uo2lc1hc/mp/Ep+KfvCvrIP7EONr1BnvJ9RuxVqKsfJUXIoHErVcWi4PCPzqiLqjCyirsvp2KbBaXK+rM5Ii8KishqsRg/VUVPYlErVUU1YU34EPyK2LaNpAVtwZD0Y8SA4iH7qMtoKsIKsDCsTWxfVhDWpURc1ho3Jq4tqy3/FBREEg2Qwx/wBefllXlkWlpWlyKzM9iNUApaQSTBJJku/cDGvfpGTOfaLxGxLsnwnVgi/MHwn1opS1CpIjYIyN55k8t6JJBkkv1K9VRbMki9hddVffYWGwWFqDByDfyIzNUhORAPgAOZ1IvqW2Vsms2AWs5hXjVA9YU/mcwy+fnIM6gP7cE7GoNFyofxR/gf/o6+FKAtmUWOC+p5+JqBh/PqrcXAc7RnqR3UFXlEr1ST1NT1MQuPheDUbzlY71BD2R8AR9D0EZckhqDf7vak3BE2FU4kdgsarCL2DbYSerTLVPjQbzsa/D42BYxjLK/q7Aq8ol36FPoAf6IJ6of5Rt4FtdBNdROfRZWAZXV7/jW0+nK+3sXdUH4aHiR2v9+gtcIserWdwPOM4lnFqikrVr/VdnYoe6PvqN3VG3UcZKkuHOd7qK/oS2VfQUXhUn4Qn9TX9RD/VWTBLv9W3aZ+EJ/Vp+BTrbXRNp+MLc6Qjh+OKfkT9K+gSfT2glYrSsZhaV5CxKMd7+J4RjeFsLONMLePsjeFs/Qh/xDaRM3wdXpdz4bf4J6IzfF92Vk1VCHrMfgBnPgR15k4qwva67IltLlmGAWqynCIns52CQtQ4rqjJ3G/GOoIz25nz15ms4dSei29utneKnA1nc0eO474cRTuEvqbIx9g6k9WdnO70P1P+JLfJmWiFvCqrqI/UVfmRuov1qjS8i6eK6qjqqSroI/ULsSvkL2g32ib3wX1yJXEfqU/I+0SlZntWwpVyl3zO1nCXtIm+K1NhKhkfUa0d9dqRVU+VUrVgrexWO1UBVlAF2aul8sP8tFaSc4qKp+QW8j/BmyoLqqfUXYllFzpCD7uyeUSmE50qn8KnZNRSNpZaKl3mp6fnRJTCYmqny/PYzstwdYrI98S+l+eoW0HlpofcKpG9/CochtPagv8cPZ2TO4guiPepTFTvqX1E7oV7qXYE/w64g1ZZ1p8kmMR6E8x6kQSTsAWj/DC/DGO9Cs5mmHwgKrPOlGKdKkWOi3XoDmvTHfFIfMSqlMh6lchqGcMaFApDpS3+EwHyFrwltogHVAigRoD8T+SnQm6q5yauAithQbmWdeyCsEWofAVficNk3BLD4XDxMTkxVAtAt8QN6m2BW8RKkZtMD1U89PYxkWWJLSuCyc8QL+ALcU+UwhYMg4WDbJvKt9BwsrfgWYlK0atHZsAMchxExsJYESnqsTWMFMWpO0UMhANFafJfUfkwmkKlw9mcgq8rtRzQQU5+UUcUhoVFDrFALBF74B6xUSRjywFziHjyX4iz8KzYT69lqRyMYql1D8sUNFBMFIVEbphbTBffkr8arhadyS8s8sK8Ilr0ovZGuBFff1GZjP5oIr32z+ZEeq6D/1v4LXmV6T8exhO1WmwT/8B/xB8ijFpJMEkkkjGRHvegbWR8S4+FUV4y4okohHKzl4OMeBRG33uI3IhMrV/EaXhaXGHvUzEPzqM1mD5OwpNiDrVW0+qMBtNHbqKmo1/In57NX8jPi38wHCxaE5EoKsKKRBXnjCTDZI6hNHPUC/bi2AYyYwvgAlqRzGN+mJ+o/czwErgETyyxdWAdPPNEQ9EWthWLRUfGtAguEn0Y9WlxHB4Xl0Qt+u4IO4pPGOs/WP9AJxlHLSwVUUNGVDGbDanVmtHOgXPIOE17MVxMpTnkHIVH6eEkFS7BS7QaUqEFbMEoPiGnD+xD645YJvrCvqI9T/oVtPzI3G13sDxCn4n5rJ4zeaOZyXrXlNWyI+tlR9bB2ayiV1lHr7I+PsZThZW1CuvmNGw/wZ/IeMQz4i1Pibc8NY7zfNsGt+kduiLPtNFwtK6ui+lcOhyG6/w60KF47gSiUJ5BDlrpPF9SdSiWMEcJ7dY+VQKV0hvVLJ57G9F9lYdK1XmaVudZ+pJ3g+rqJfqKZ/8MnpU/oh94Lr9SBfU+ZJ7a3/N83odeZb8jrIQrsV1gfQiS7ZmNxhx5Y1GNo2+fzWqiJGosasAaomh2y7CoKMivqPgIfiQqoKL4E7m2a8FanLEkrqzWsDWtcNbYY6yyx2QM62WiSobJSqsdrKUnWCtPyD9pf6Cq4qmqSqj1tA/J9eiAzM3aG8PqG4P/HOuzhlqdYK3dS8R5dIy9HWTsReupnpvIRGRqJalWsJXqyt59WRqWphVHH81hc1WMUSTT0iiOPo7J+4zxvkwiP0YZJpF/gh7jYJx6SG8H5GV4WZp6t6Uf+mUl5aJWWVhWRdFbK9UYNlbt1UX5ULqgS92UJajVlZ660vNleVHepMpNeZtKl7N5m1oP6aUYLEatVoy2EqxEpWLkNIQN6aE5FdrD9rRuU+EtmW8ZyU16iaKfKPWWUR6ihwPoMnsnGMUhdFFuVP/xdrYR/ahidDne0GKQS/9Hy9Clr/A+5daWCuf6jOHqjMGaS9ckNheK4b3rP/J/5NqaBWexX4y3ujZcyW2IaMPb2+/wd/11dsvwa7Iv8R51F97V53g/u5TNc/oA0YezeYCM/7imw7lbjvNu9jc6CU/yHvc3Wshdkoe3xvyoGAzXQTBIp3BXuHWG8jHqM+yV4J5wozyMM0NZVLTUM+6U/ETmQV68ebLpzT7G+3jD9TMVRK1n6gTbE+qxOqZeqEvwklpGvlcnEJugXxB7jJhn2Mz+C1o31Fr1B/xDnSLvhFoCl6jbWOeruXAunr3qoToAD6jVtFerX+GvaiGeudlcqH6mVoL2Qz99nqDuMriMSgk6Tkv6l3gXkrUNblPr4Xq1Aq4g9xQ1DH+mtZpetsFtxKbonDqKY47iWL0wDsZRKwp7AD9NK4ptHD+t36g4JJmHEHKWMY69jGAvxzGf41gCl9Bey7Gao7tN6xKjfQgfEnUX+qGfCvNprybeHO0bbJJ6IfSTgnLyNRDBWlSKN76OKoz3lBjegGJ4e+nK+0Ip0YSzW5Xrqapuxl4RvhGKoap8Dxxn/dyDtnAtNMG7EM3Xbflu7MX3Yy++G1vx5Wq+Wzvz5dqKL9sv4ZfYOvA13Av2IrYDvs6wM7YyfKXmhDllLtlRNpEtYUv5BWwvG8FG2LrJgbI/7C+7wN5yMByMraqsIyvCirI4bEBeVVRHtqbf5rC5bCY7ya/5euuEvoRdqNEJfY23GbVbo/ZyvBwmv4EjqDoeDZNn5Q1ZVJ1F+dQPcoH8Xv6AxssafE0XhUUZcQ0qNIfNsdWQtahUAzWDZWR5WB5bO46kJWzJ6HpSdzAczBHUk1UYdT1UB9Yith6qAptQox6qBeuQVw81kedFiHRCp7woipNVWBaQH8pysJzMR2ZJtuVRFZgivdCLTTCnOWFO3mWFfC9SYAq238U68V78jgRV8shCsBBV31PfC71EdVKvpAUt2Ud1UsP5ru2EqsM+aiwci20S52CwnIRGwAnM6yQ0kNnLR95Z8pezV1T1YhZ7qZFqLPPeX45FE+BozslY9LVcJF/x5FyEfoTLyVuEXsmJ9DFWTUTT2ZvI1+dw1F/NVKvUVXhV/aQmq2+pPBn1hTvVHDgH21D6HAlHZu/3YTxDUT72p1FvKOoDvyV2KJqmInUW20g9hxr7ac+Bc1QWnE7sfjRNvVbB+iq8Sv+vVSFdWL9WhXWwXqSb6rawrf5JF9UVdFlYVufVu/V2vQAuwLcI3xF4RB/T3+oxeivcqvfqmbwhjONYxnF8afqhvqfT0Bv9QL1lLX2AflOWfqfDHVfJPKKvosvwuj4FT2H7D68FLf1M39FnsN1B1+F1rHfQM52hAxzhjgyqvCPrMv1cRY/pKyObj7Mtj4m9iq5jeaMzYabWjrGcreWcqeWclbHoR/gjZ2+SnMddMgmdhWfxT0ITZKh6IpupUNVMdYFdOPOhKFDdkIFsb8heXBHz5He05kljnUpGoJrK/nfcYVOl4XdcUSOJ7sL568KZHYFlHrZ59DGeO3EOnEPseO7bH9jOkU/gE2n6a6Z6wB5kzZK/y+1yFvpZXpP3ZHl1DX2sfsZyD9s9rB+r8qo+tvrqc/Wr3EPGr8hkrpL74f7s2DTZQN1D5dUe+TeePeh3+UL6aL1Ae4jaT9R2ZPppoD4j9jOq1oe1YW31IdZCqiKsiO0zWAAWwLNKbpWnqXg6u8YzWUiloQbqb3kUz99oFT1l0PKhv4k6TdR+lCZrUyEDZuD7kFqGPsZUQHnUBXiBvNPyX5kJM7Nr51J5GEce+q8IPdBDja1yJ1FbkamdKXOpZ6gQdS/If6jxDz0fhTvhTuLKsb54oZf1JwR5oZc1KkSGsyqFoHysVw9FOAynXYXYD+GHrDMu+Ujc5cv6LutPeVbLXDAXa06s9Ak3dLMmPRVbxW3xFAXKh2wNA7Nrx+ItgEylQqyE68RFVjKfOCJew9dU2CqqihHkj8jOvo01kMqx8qZYhfUmeiry0EsEVSKoUVWEiHLklCPjtbgvXsKX4q34UATg+RBVpdIIeriNfFT5EMsqtJXeXhPplm9FhAwQUSKOnDgy6osStOqjAOqWEYPgIDGV/Kn0cAS9pmI5WiOyrd2IDYAB1C4gcooisIioKxaKTWIv3CuWihSRgCcFFSD/gDgHzzHSEHosA8tk1xuEZyq6LyaJH0QemEd8ICaILmINXEO9nCJG5IP56KE3tk1wE30MIPYD+IGoQm97aS1FAxhFEaLqot54PmAUVVAKtTaLfXCf2C7CRS7hhV5q76X9A/yB7CL00gV2IfsDRhIOw8lOgDEwhnFsosZ2uJ2cfeKqOAPPiF/5nRHz4XzRSgwRc8UpeIo+u7A13EzeD/hbwVbU3k7er/BX2vlEG6LyoS54WolKsBJjLMHYU2AKZ6YMx9Qb9mbOBsGFcCEzF4W3ACzAvB7AshQuZabjsNSFdcmZL34T7WA70Uh8Lr4WP8IfGeNVcVmcgCcYe23RAGtt1IaxnsK6Ge1jHI3wVEK1Gdl8Wq1QJaI+p0IbNITsE/RwBs2n/aM4Bo9R4xS8DC9TqRG9t4QtqdQAfg2/psZd0UH0g/3Ecu6wu9lczvP+EV+THWAHfAtY52bxZjOL1bQZ69/nrJufs2rOyV4r56An/Mz6+AQ1U98T+TOxP+N7zFPjHU+LdzwrTuidPOVOoN26kq7Bk60S+lYX1wW0B3p0kg5yuB0BjiCkeQalaUNNy80zKcBRUpfi+6EkCtObeOL9pjahWSovz9AaPEVrUPEVbyLVeSOprv6TP/HVM4Un/xSemvt5QhfS+9Fr9l/zXN6PpvMsnc52IpqpLvJW855jri6awCbMymd8PVeH1bOtxURNWBNPSb6ki8FitAvyRV0elqdVHm8xrp1KnK9cyMuvNufJi/IJj4pVx6UHXWDddKgUlSlTWGV3yr/kSdbKk6ypKaqkqoanmiqsNsiD8rDcgP6SeWjHsgrHsgb/S6QDOsi/II8TcQH9w28Dkf+gnazIKWTkQnmo1U21hq2Vl19rVQaWUQ9kvCquWqh4VFI52BqWJC8W/wMZi47LwuR5qeLFelI+IuckcnAMD+QV/FcYYxlVWQkqCnVHBqtoVU4Fo+L02kE1gU3o85K8he8SeiRL0mM3eupG7SvyDp4r6BIVy1DhAZYr9BRMhUeyOONqTYXKsDJ9FKdyI9iIGi1gB9iBSnekUO/IfEelWzBa3ULB6iC1LjHGS8ziYfgIPmL+NnFdXOX6uaqeqljezArrWPSRfoolGAbTfqtsrjSPNhEe2kn8YolJQrV479pE7k9wFpzFtVYcT1uu5LbZb3l99Uq4kre5JKL7wr60L+t/eWu7jB7yfnaQ1hF0maiVtH5CR+jPQ/XdvJud4V45wz2zm/fBY/AYtgL0UBQW5YovoHNrJ3QyPh9vgG/5sn7LmMPwVYKVdEkqPec4HqC33CnJZORFBfDaKhkm0/ZQ4Tm9PifOqZ+ok/AkecfVcnUZXlYvyX+pcpCTg4znRBzP9r+ExndTnVab4Wa1Tj1Rd9RSuJSodVjmwXlqgfpHrVEH4UH1iPYitRguxrZZ/UJrM5pHrctK6JcoByNYSv8n0XF6FVphUzpeL1Ib1Hait5O9iNzf4e/YTsNf4C/UWoNvO9xOb7kZcTTHHK0T2ctBhWQUzS9es9DoQOzRbBNpK52q4pGDGcmtQ/Xy7HEvR5fZW86IFqB1/JZylOvQTTz/cESXkdD3lNKGQj8ich4jWID+UanY7zGSRHrLjUJ1Ib4jIvWHrKX1VbgM5G0lHBWQ3XiurxJNdXNdjeuoGme7OKwAK3DO9/ItsBPu5KpYxPdCc9icuHZ8L/bm+7E335Gt+VLtArvwBdsafQm/5Eu3I77esDdfxR1RF9iF2FBHmCPeEYoiHXlFkvCIvChQ9BGLxHq4XowUx8Vi8Sf8UzwWR8UlkQbTxDP2jmO5hNJEW9FCfAG/EF+ReRTvIrQeax8qtEBfUKUt3sXoT37PyPoTPaa9ntZX6E+iRtL6An0lQhmTk7E5HYGMMkt7HIKReUSiyC2c0ClCGXG0EFBgj2bsgTCQViheRVxYNhWtMDJCYSitE/KQ/EOeQKtllCqrWqoolEM1VpVUG9hGDVANVXv1DfxGDWKvMZb26Bvll29lEAxSbjIb4i2LWqq3VMoBc6ggqvilG7qp1AbvN/Abst3EDYKDaAcR3RK2pL2YcfwhD8hjci1cKzcyvj/lYrgY+5+MdDVcTWsj3iXErc/mElrrydgIN9LK0sIRy0zFOjzMXbwjB8zhiMYmHCEwxBEDY7DFonhmNhKvEwUzwx6sYSieZ26UIwEm8OzNJ4JEBE+wCJ5kX4tRYgPcwLvGCfFE/AX/4u3jmHgu0mE6bxyX4RP4BF870Ul8Cb/kveNHsp7D58S1xDIKjqLWb1ToBDsR9xdZ6TCdqE5sDZ+T9yVbww1kuHlHcDE2F2MMd0Q4LC0ZWxDPXLdwQRfvcF4sEkreHGNgEAziGNxCZ/tdbPOgcH4aazjKJU7KNXIzz4fNPCeiVU71Kc+zT3nmNFEDVVvYlqdQIzVYjYajefJ0gAPhQHxChSkndPIkKkfWYPIGE/dOOqn0TuakVmUqhMEw4tqSNRqOJiqMreFg8pxsDT8l6zdGsobn1ya5Dq7jiXsYy2/wN57zf8E1cI15osml2f51bI+jDfyWYt2ADkpLRzjimKc4h2TOojnzUSgBWwxXRBySMAFbHIphZoOJciEzwyYuHEU4ishoGSeLoGLyY/mJrA/ry0qwEtaPUTHZQw6VQ+AQ2V22lW3wt0WfyCwhZQJMIDtLxFEpS0TLTLFDZAnDTLEb7hYz4UzxE/xJHIQHyduBssQ0sVZcgBfEv2IM3plwphgvVrCdBWeJZURPw3sQPWDvIFHT0Bg4hohpaK2YpL5To9Qk9DXcoW7BW9gidD59C97C9qEuqD/QH6IqsIquC+vqyrq2bsy2NqoCq+CvjcrpT3RN/TX8Wk+Gk/UEOEG31uf1Bb0P7tP/wH/0AXhAn9M39F39Gr7WL/QGvYnYDWgynEyNDeh3+DuxG9A/8B9qbECbdCD3qw1t/R6+18pxnop3qXyXii+o+R6+1za0tR/69Sv9BUc7Sn2B+qkIlaBmyAg0HUpVB0sdZSK+YPs16q5ey1/kbvkaPZcdVQ1VCr1mv4Z6Lkup6XK+lFCS+QUVE2AC+5HyjbgmIuU1oaWUB8UNztwN8YYz8UD8B//DkoDnDXxDnCayK7FdxS5RUJp2QeTBd0OsJG8l1TxYdsFdIoPWSmFiu4p6sJ6YjG1XNieLF6ieKA6Li6HZLcOh4iy/oaI/7C+WsFdcVIaVaS3jmvkGfiP6cn2MFzPgDGyz4Dg4Dk8d5ue1rINqMCt1lGEN1RHrfGZIql+Yo/PM+03m/yZnO4IrpTKszNUUwVX0oe5Lle700F00Zm+c6Al7Zre6i2awmajBXk/RFDbNbjX7v/+nrhlshu0TrjJzjbXm6vsE1aYnc6Zvolf6sXqnQmCIDtLb1AF1SG1Du9QNdUr9C/9VZ9VjdVtdgBeI3YZvC9yi1quH6i6xD9EBlYbvArygrqkV6k/yVqBTRG2htR6tUEeo9S/8V+0mZzeeQ2gXe//i3422kH+bXi+gs/yOUO0susDeXfUGvqF1l+1uaKpoHaDTsOpspuEN0CH6HXxHaxTX6Aw5Co1kZRmVzZGsLh+w1sTBOFaVctx9n3CtO1m3bB3s8Ou2rEBm/enOClREFpfxMJ41pyorVX1YXzaAxbFWRZV4f+pOzZ5oGO9RDfC3Q22kJeJlDphDKpjJimWheLmTlSpT7EQW/Jl1aCfaDQ/R2olVEaPkIfG9OC8uwotinRjLNTYTziTmd763Z8PZtA+Jh0QdQt/zG4v3e2Ry1xHxPRorJqu+3LuT0XfwO1asyWgnb5E72UayauXTpfXHfMeURoVgZVap0uhjXQfVhXW5durw/VIYFsbWQH/Hd0kDVAu2ZgVqgL7TF/V+VpqL6AL8l++Si2i/vqVf6jfwDV8wG4mbACewIm3k+6Uv7IttI3EH4UFsG/Htg/uwBTl82sWTWzsy2c/UPmreos5F9C91fToTZlL7Jde0H/qxfcnaMkp9ifqqSPUDV0Ekq1YC+1+qurCuUnh6sO2LvlRv5Au5R75Bv8rP1YeqJr8P1QtZE72RP5CtqKLUAvkl2QlkJNBDlHTI6yIKpXLOUsVNeJP5P8TeU/iU85NDRuHJIU2EQ/4tugkHb+vXRSEZQbsQMv7rvL2nopsiQr4Vf8O/handDdvf4jtRH9an9Va8pPUWGeswUQKWwPNSnKP1En3H3lIxAA6gNQxWgVWIWi76idFwdPa1M5u1aiwaz95oVpfZaIaoy3G/kXWRYnY+p9UDmdl6w8wo9atcIC9ydm8y/zc5D5GsVpVhZa6YSFRI9xNNRA966kHV0bAn7EntJqKmaA6bY+sBm8KmeGqK8rQqsG/YnFYDrrQ6XFF1uOoaoNb09IrzehPd4jvTyXfQExWq3/Od9rc6DA/zvXZTnVPn4Xm+5Z6o9+oivMiX1na+8bbCrcQ+Iu4wPKzuqXR1HX86es8X4Gnyfkd/Ef17Nv8i46jag+0oOkfO31gOoz38tuLfg86Tf45eL6I77F2k6jl0lN91vt+Oonv8DhN9Dx3lGzFdBfKteJ2+U5H5kkxnDIEcT6j+hjVqhvwG/cCKMoTWMPSNLMxqEg/jWXs+YlZqcY37WbF8yOVox4rTnZWnOytRQda2BJjAU7EQ11YOmIPMafp7XUJPQ6X0bX1fP4fP9VN+z3n3f4qysJzWZ+FZ/OOJ34Om6V1wF/t74CF4SB+nyvdElEAVaR0i4zg6rT/V7XRH2FG31931FD0WjtU99VK9Tq+Cq/TP+iv87WF73ZXo7njboY56th6mR8AR+ge9nK3hD/pXMpdn81eyh5HXFXYlagr1foY/04NwPNchjmkcW0lGXFJP13f0M47sDrrPHu/6jmfIWO4z0jvojP6Wb+Lp/PZyZNPRNPZOcDR70S6qVCKiJJqO9QwZJ9Ah3Up30J/Dz/VnuofupcfBcXqqXqZ/0avhar1ed9LdiOqEWhH1OVGfoR56jp6hR8KRerheoRfTWoHmkLGa1nq0As9IsoejTlQdR9WpaBmjD2H82/R8PRfO1X/o0XqLXgPX6Im6ma6qW8AWurfegf8P+If+U5fXZXRD2FDX09WJnQgn6i/I3IF3C1rD70/mdw1aSn49zk8L9BU5X3B+GqJ29NebeZ+LZlN3bjZnc2YmkrcULuVM9CbvK/gVUfMZS2/Ym9gy9PkF/IJaVRlLPViP2C/ImwKn0EM9fO1gO3r+k9rL4XJGtF1v1vPgPL1Aj9GT9Fq4Vm/VzXUf3RK21NX0Tv0XUTvRdl1B19eNYKPsf9/9kowayPyP6FqitqKd7C1jrteiv8jvxDlqiUyeOaON0Jf0N4dzMA/1oe4KWpvRPGqZMz0JrcUznOw+qCWjm8feAtScnhtRoSyqwehaUrkaqkC7B9lfokm0zZVRHzViFOvp4S+0mSt+hB4Ch+iZcCZXfVfulCFwCJ6fsYxlrz33yxA0CMsq/Rvbjroz7KwHwLFEDUImoqfuB/vh+Y1aM+Gq7O3P7PUkchQchX8sGQPgAFoz9Cw9FA7lSpzBNTmLa3EkrW6oA9fiuGz/YK7rochYlnD9DtYDdRfYBdtgPLPgLGI/x9If9ucOWIJlMVxM/Cy2v2Drr7+B3xA5Dg6EA8nsxzgG8OvMXn8sxtOfSuJ/f//7+9/f//7+9/f/8Cf/f/en/vf3/8E//X/wz/F/+C/g/8VfIH//F/CH7SwEUgAA");function Vh(i){let e=hl(kh),t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint16(0,!0),s=t.getUint16(2,!0),r=4+n*6,o=r+s*6,a=new Float32Array(s*9),l=new Float32Array(s*3),c=new Float64Array(s),h=0;for(let p=0;p<s;p++){let g=p*9;for(let M=0;M<3;M++){let A=4+t.getUint16(r+p*6+M*2,!0)*6;for(let F=0;F<3;F++)a[g+M*3+F]=t.getInt16(A+F*2,!0)/2048}let x=a[g+3]-a[g],m=a[g+4]-a[g+1],f=a[g+5]-a[g+2],b=a[g+6]-a[g],v=a[g+7]-a[g+1],S=a[g+8]-a[g+2],E=m*S-f*v,w=f*b-x*S,C=x*v-m*b,H=Math.hypot(E,w,C);c[p]=h+=H,H&&(l[3*p]=E/H,l[3*p+1]=w/H,l[3*p+2]=C/H)}let u=new Float32Array(i*7),d=0;for(let p=0;p<i;p++){let g=(p+Math.random())*h/i;for(;d<s-1&&c[d]<=g;)d++;let x=Math.sqrt(Math.random()),m=Math.random()*x;for(let f=0;f<3;f++){let b=d*9+f;u[p*7+f]=(1-x)*a[b]+(x-m)*a[b+3]+m*a[b+6],u[p*7+f+3]=l[3*d+f]}u[p*7+6]=e[o+d]}return u}async function i_(i,e){let t=document.querySelector("#error");function n(X){console.error(X),t.hidden=!1,t.replaceChildren(document.createTextNode("The stars need a little more time. "));let Te=document.createElement("button");Te.textContent="Retry",Te.onclick=()=>location.reload(),t.appendChild(Te),document.querySelector("#loading").classList.add("ready")}window.addEventListener("error",X=>n(X.error||X)),window.addEventListener("unhandledrejection",X=>n(X.reason));let s=document.querySelector("#scene"),r=document.querySelector("#scene-framing"),o=i.mobile,a=o?23e3:34e3,l=[ls(0,a,{}),null,null,null,ls(4,a,{})],c={positions:new Float32Array(a*3),colors:new Float32Array(a*3),accent:new Float32Array(a)},h={positions:new Float32Array(a*3),colors:new Float32Array(a*3),accent:new Float32Array(a)},u=!1,d=null;e(95);let p=new URLSearchParams(location.search),g=p.get("chapter")||p.get("shape")||"tree",x=Math.max(0,wn.findIndex(X=>X.id===g)),m=new Xr,f=new Yt(36,innerWidth/innerHeight,.1,110),b=new Es({alpha:!0,antialias:!1,powerPreference:"high-performance"});b.setPixelRatio(Math.min(devicePixelRatio,o?1.45:1.75)),b.toneMapping=Bs,b.toneMappingExposure=1.14,b.setClearColor(460044,0),b.domElement.setAttribute("aria-label","Interactive 3D Christmas starlight story for Qiu"),s.appendChild(b.domElement);let v=new ma(b);v.addPass(new ga(m,f));let S=new os(new ce(innerWidth,innerHeight),.52,.62,.78);v.addPass(S),v.addPass(new va);let E=new ua(f,b.domElement);E.enableDamping=!0,E.dampingFactor=.045,E.enablePan=!1,E.enableZoom=!0,E.minDistance=8.4,E.maxDistance=17.5,E.minPolarAngle=Math.PI*.28,E.maxPolarAngle=Math.PI*.64,E.minAzimuthAngle=-.68,E.maxAzimuthAngle=.68;let w=new kt;m.add(w);let C=Bh(m,b,o),H=zh(w,b,X=>{E.enabled=!X}),M=Lh(m,b,i.portrait,i.embraceHer);i=null,e(98);function A(){return u?Promise.resolve():(d||(d=ul().then(async X=>{let Te=Vh(a);l[1]=ls(1,a,X),await new Promise(Ne=>setTimeout(Ne,0)),l[2]=ls(2,a,X),await new Promise(Ne=>setTimeout(Ne,0)),l[3]=ls(3,a,{...X,deer:Te});let De=ks(a,X.male);for(let Ne=0;Ne<De.positions.length;Ne+=3)De.positions[Ne]-=.18;c=De,h=ks(a,X.embraceHim),M.setEmbraceData(X.embraceHer),q.attributes.aMaleDetail.array.set(c.accent),q.attributes.aMaleDetail.needsUpdate=!0,q.attributes.aEmbraceDetail.array.set(h.accent),q.attributes.aEmbraceDetail.needsUpdate=!0,u=!0}).catch(X=>{throw d=null,X})),d)}x>0&&await A();let F=Ih(m,b),K=new kt;K.position.set(-.28,.13,.2),K.scale.set(1,1.07,1),m.add(K);let oe=ba(K,b,!1);oe.setOpacity(0);let D=Oh(m,b),V=0,{wishes:O,shootingStars:j}=cl();document.body.dataset.portraitParticles=String(M.count);let G=wn[x],Z=G.mode==="embrace"?h:G.mode==="couple"?c:l[G.shape],q=new tt,ne=Z.positions.slice(),fe=Z.positions.slice(),Y=ne.slice(),ee=ne.slice(),me=Z.colors.slice(),we=Z.colors.slice(),ge=new Float32Array(a*4);for(let X=0;X<a;X++)ge[X*4]=Math.random(),ge[X*4+1]=Math.random()*.23,ge[X*4+2]=Math.random(),ge[X*4+3]=Math.random();let Ue=Float32Array.from({length:a},(X,Te)=>Te>=Math.ceil(a*.74)?1:0);q.setAttribute("aPart",new Ce(Ue,1)),q.setAttribute("aMaleDetail",new Ce(c.accent,1)),q.setAttribute("aEmbraceDetail",new Ce(h.accent,1)),q.setAttribute("position",new Ce(ne,3)),q.setAttribute("aFrom",new Ce(ne,3)),q.setAttribute("aTo",new Ce(fe,3)),q.setAttribute("aC1",new Ce(Y,3)),q.setAttribute("aC2",new Ce(ee,3)),q.setAttribute("aColorFrom",new Ce(me,3)),q.setAttribute("aColorTo",new Ce(we,3)),q.setAttribute("aSeed",new Ce(ge,4));let ze=G.mode==="couple"||G.mode==="embrace",Ie=ze?.78:G.shape===1||G.shape===2?.82:1,ve={uProgress:{value:1.4},uTime:{value:0},uDepartureTime:{value:0},uPixel:{value:b.getPixelRatio()},uViewport:{value:new ce(innerWidth,innerHeight)},uStyleFrom:{value:new P(0,0,Number(ze))},uStyleTo:{value:new P(0,0,Number(ze))},uEmbraceFrom:{value:+(G.mode==="embrace")},uEmbraceTo:{value:+(G.mode==="embrace")},uFlutterTarget:{value:G.mode==="sculpture"&&G.shape===2?1:0},uPortraitFrame:{value:new ht},uTargetFrame:{value:new ht},uScaleFrom:{value:Ie},uScaleTo:{value:Ie},uGalaxyReveal:{value:0},uOrbitLight:{value:new ce(1,1)},uBufferSize:{value:new ce}},L=`
  attribute vec3 aFrom,aTo,aC1,aC2,aColorFrom,aColorTo;
  attribute vec4 aSeed;attribute float aPart;
  uniform float uProgress,uTime,uPixel,uFlutterTarget,uScaleFrom,uScaleTo,uDepartureTime;
  uniform float uGalaxyReveal;
  uniform vec2 uOrbitLight;
  uniform vec3 uStyleFrom,uStyleTo;
  uniform mat4 uPortraitFrame,uTargetFrame;
  ${Dh}
  ${Fh}
  float orbitMember(){return 1.0-step(.14,aSeed.w);}
  vec3 destinationAt(float time){
   if(uFlutterTarget*aPart>.5)return (uPortraitFrame*vec4(butterflyFlight(time,aTo),1.0)).xyz;
   if(uStyleTo.y*orbitMember()>.5)return (uPortraitFrame*vec4(portraitOrbit(time,aSeed),1.0)).xyz;
   if(uStyleTo.x>.5){
    float a=sin(time*.09)*.045;
    vec3 p=aTo;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
    return p+vec3(sin(time*.38+aSeed.x*17.0),cos(time*.31+aSeed.z*12.0),sin(time*.29+aSeed.x*11.0))*.026;
   }
   return (uTargetFrame*vec4(aTo,1.0)).xyz;
  }
  vec3 path(float p,float time){
   float s=1.0-p;
   return s*s*s*aFrom+3.0*s*s*p*aC1+3.0*s*p*p*aC2+p*p*p*destinationAt(time);
  }
  float progress(float lag){return clamp((uProgress-aSeed.y-lag),0.0,1.0);}
  float easeFlight(float t){return t*t*t*(10.0+t*(-15.0+6.0*t));}
 `,_e=new je({uniforms:ve,transparent:!0,depthWrite:!1,blending:ut,vertexShader:L+`
   attribute float aMaleDetail,aEmbraceDetail;uniform float uEmbraceFrom,uEmbraceTo;uniform vec3 uFocus;uniform vec2 uBufferSize;varying float vMan,vSigma,vGlint;varying vec2 vCenter;varying vec3 vColor;varying float vAlpha,vSpark;
   void main(){
    float t=progress(0.0),p=easeFlight(t);
    vec3 pos=path(p,uTime);
    vec3 style=mix(uStyleFrom,uStyleTo,p);
    float emb=mix(uEmbraceFrom,uEmbraceTo,p);
    float rawDetail=mix(aMaleDetail,aEmbraceDetail,emb);
    float detail=style.z*rawDetail,orbiting=style.y*orbitMember();
    float nebula=style.x*(1.0-orbiting);
    float flicker=.80+.20*sin(uTime*(1.2+aSeed.x)+aSeed.z*120.0);
    vSpark=max(step(.983,aSeed.w),orbiting*step(.90,aSeed.z));
    float twinkle=pow(max(0.0,sin(uTime*1.9+aSeed.z*100.0)),18.0)*vSpark;
    vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.79),aColorTo*(1.0-uStyleTo.z*.79),p),vec3(.62,.38,.18),orbiting*.75)*(1.82+twinkle*1.35)*mix(1.0,.84,detail);
    float orbitOpacity=mix(orbitFade(uDepartureTime,aSeed),orbitFade(uTime,aSeed),p);
    float orbitLight=mix(uOrbitLight.x,uOrbitLight.y,p);
    vAlpha=mix(.90,.64,nebula)*flicker*mix(1.0,orbitOpacity*orbitLight,orbiting);
    vMan=style.z;
    vGlint=0.0;

    // Ethereal living stardust wisp on ~4.5% of outer character particles
    float isWisp=step(.955,aSeed.x)*(1.0-detail)*vMan;
    float wispPhase=fract(uTime*(.16+aSeed.z*.11)+aSeed.w*9.31);
    float wispFade=sin(wispPhase*3.14159);
    if(isWisp>.5){
     float ang=aSeed.z*6.28318+uTime*.32;
     pos+=vec3(cos(ang)*.13*wispPhase,.22*wispPhase,sin(ang)*.13*wispPhase);
    }

    vec4 mv=modelViewMatrix*vec4(pos,1.0);
    gl_PointSize=clamp((1.75+aSeed.x*1.85+vSpark*2.9+twinkle*3.2)*uPixel*(11.2/-mv.z)*(1.0+nebula*.16)*mix(uScaleFrom,uScaleTo,p)*mix(1.0,.52,detail),.68,14.5);
    gl_Position=projectionMatrix*mv;
    vCenter=(gl_Position.xy/gl_Position.w*.5+.5)*uBufferSize;
    if(style.x>0.0 && uFocus.z>0.0){
     float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uBufferSize.x/uBufferSize.y,1.0));
     vAlpha*=mix(1.0,.018+.982*smoothstep(.46,1.52,d/uFocus.z),style.x);
    }
    vSigma=1.0;
    if(vMan>0.0){
     // During embrace (emb=1), match portrait.js's exact scale (0.00315), sigma & grain for 100% seamless unification!
     float unitScale=mix(.00352,.00315,emb);
     float scale=unitScale*projectionMatrix[1][1]*uBufferSize.y/(-2.0*mv.z);
     float sigmaUmbrella=mix(clamp(scale*(.58+.64*aSeed.x),.28,.86),clamp(scale*1.08,.36,.88),detail);
     float sigmaEmbrace=mix(clamp(scale*(.56+.66*pow(aSeed.x,1.15)),.27,.80),clamp(scale*.98,.35,.74),detail);
     vSigma=mix(sigmaUmbrella,sigmaEmbrace,emb);
     float energy=scale*scale/(6.28318*vSigma*vSigma);
     float grainUmbrella=mix(.36+4.45*pow(aSeed.z,3.25),.72+.74*aSeed.z,detail)*1.16;
     float grainEmbrace=mix(.29+3.35*pow(aSeed.z,3.5),.45+1.38*pow(aSeed.z,1.95),detail);
     float grain=mix(grainUmbrella,grainEmbrace,emb);
     vec3 gold=mix(aColorFrom,aColorTo,p)*energy*grain;
     gold=mix(gold,gold*vec3(1.05,.95,1.04),step(.74,aSeed.x)*(1.0-detail)*.40);
     float glintThresh=mix(.964,.976,emb);
     float glint=step(glintThresh,aSeed.w)*(1.0-mix(.65,.88,emb)*detail);
     float manTwinkle=pow(max(0.0,sin(uTime*1.85+aSeed.z*95.0)),16.0);
     gold+=glint*vec3(1.0,.82,.56)*(mix(.28,.20,emb)+mix(.85,.58,emb)*manTwinkle);
     gold+=vec3(1.0,.86,.62)*isWisp*wispFade*.42;
     vGlint=glint*vMan;
     vSigma+=glint*(.09+.30*manTwinkle);
     vColor=mix(vColor,gold,vMan);
     vAlpha=mix(vAlpha,.94*mix(1.0,wispFade*.72,isWisp),vMan);
     gl_PointSize=mix(gl_PointSize,6.4*vSigma+2.2,vMan);
    }
   }`,fragmentShader:`varying float vMan,vSigma,vGlint;varying vec2 vCenter;varying vec3 vColor;varying float vAlpha,vSpark;
   void main(){
    float kernel=0.0;
    if(vMan>0.0){
     vec2 offset=(gl_FragCoord.xy-vCenter)/vSigma;
     float core=exp(-.58*dot(offset,offset));
     float cross=(exp(-abs(offset.x)*6.5-abs(offset.y)*1.2)+exp(-abs(offset.y)*6.5-abs(offset.x)*1.2))*.32*vGlint;
     kernel=core+cross;
    }
    if(vMan<1.0){
     vec2 uv=gl_PointCoord-.5;
     float d2=dot(uv,uv)*4.0;
     float core=exp(-d2*12.5),halo=exp(-d2*4.4)*.32;
     float cross=(exp(-abs(uv.x)*62.0-abs(uv.y)*9.5)+exp(-abs(uv.y)*62.0-abs(uv.x)*9.5))*.26*vSpark;
     kernel=mix((1.0+core*.58)*(core+halo+cross),kernel,vMan);
    }
    gl_FragColor=vec4(vColor,vAlpha*kernel);}`}),te=new Tt(q,_e);te.frustumCulled=!1,m.add(te);let ae=o?180:280,W=o?20:28,ye=new tt,ue=ae*W*6,y={};function _(){if(!ye.hasAttribute("position"))for(let[X,Te]of[["position",3],["aFrom",3],["aTo",3],["aC1",3],["aC2",3],["aColorFrom",3],["aColorTo",3],["aSeed",4],["aPart",1],["aLag",1],["aEdge",1]])y[X]=new Float32Array(ue*Te),ye.setAttribute(X,new Ce(y[X],Te))}let B=Array.from({length:ae},(X,Te)=>Math.floor((Te+.5)*a/ae)),U=new je({uniforms:ve,transparent:!0,depthWrite:!1,side:Ot,blending:ut,vertexShader:L+`attribute float aLag,aEdge;uniform vec2 uViewport;varying vec3 vColor;varying float vAlpha,vEdge;
   void main(){
    float orbiting=uStyleTo.y*orbitMember(),t=progress(aLag*.24),p=easeFlight(t),head=progress(0.0);
    vec3 pos=path(p,uTime-aLag*.95);
    float flight=smoothstep(.02,.12,t)*(1.0-smoothstep(.93,1.0,head));
    float circling=orbiting*smoothstep(.62,1.0,head)*.48*uGalaxyReveal*uOrbitLight.y;
    vColor=mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*mix(3.2,1.4,aLag);
    vColor=mix(vColor,vec3(1.42,.98,.54)*mix(1.0,.5,aLag),orbiting*smoothstep(.6,1.0,head));
    vAlpha=pow(1.0-aLag,1.8)*max(flight*.76,circling);
    vAlpha*=mix(1.0,orbitFade(uTime,aSeed)*step(aLag*.95*.060,orbitTravel(uTime,aSeed)),orbiting*smoothstep(.62,1.0,head));vEdge=aEdge;
    vec4 clip=projectionMatrix*modelViewMatrix*vec4(pos,1.0);
    vec4 ahead=projectionMatrix*modelViewMatrix*vec4(path(min(1.0,p+.004),uTime-aLag*.95+.012),1.0);
    vec2 direction=(ahead.xy/ahead.w-clip.xy/clip.w)*uViewport;float len=length(direction);
    vec2 normal=len>.0001?vec2(-direction.y,direction.x)/len:vec2(0.0,1.0);
    float width=(.58+pow(1.0-aLag,.8)*mix(2.2,1.5,orbiting));
    clip.xy+=normal*aEdge*width/uViewport*clip.w;gl_Position=clip;
   }`,fragmentShader:"varying vec3 vColor;varying float vAlpha,vEdge;void main(){float soft=exp(-vEdge*vEdge*3.8);gl_FragColor=vec4(vColor,vAlpha*soft);}"}),z=new St(ye,U);z.frustumCulled=!1,z.visible=!1,m.add(z);let N=new tt;for(let[X,Te]of[["position",3],["aFrom",3],["aTo",3],["aC1",3],["aC2",3],["aColorFrom",3],["aColorTo",3],["aSeed",4],["aPart",1]])N.setAttribute(X,new Ce(new Float32Array(ae*Te),Te));let pe=new je({uniforms:ve,transparent:!0,depthWrite:!1,blending:ut,vertexShader:L+`varying vec3 vColor;varying float vAlpha;void main(){
   float t=progress(0.0),p=easeFlight(t),orbiting=uStyleTo.y*orbitMember();
   vec4 mv=modelViewMatrix*vec4(path(p,uTime),1.0);
   float settled=smoothstep(.62,1.0,t)*orbiting*uGalaxyReveal*uOrbitLight.y;
   vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*2.9,vec3(1.72,1.24,.70),settled);
   vAlpha=max(smoothstep(.02,.10,t)*(1.0-smoothstep(.90,1.0,t))*.84,settled*.50)*mix(1.0,orbitFade(uTime,aSeed),settled);
   gl_PointSize=clamp(mix(8.2+aSeed.x*5.2,5.2+aSeed.x*3.0,settled)*uPixel*(11.0/-mv.z),2.0,21.0);
   gl_Position=projectionMatrix*mv;
  }`,fragmentShader:"varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;float core=exp(-d*d*32.0);float halo=exp(-d*d*5.0)*.26;gl_FragColor=vec4(vColor*(1.0+core),vAlpha*(core+halo));}"}),se=new Tt(N,pe);se.frustumCulled=!1,se.visible=!1,m.add(se);function de(){_();let X=0,Te=[0,0,1,0,1,1],De=[-1,1,-1,1,1,-1],Ne=["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"];for(let Ge of B){let it=Ne.map(pt=>q.attributes[pt].array.subarray(Ge*3,Ge*3+3)),at=ge.subarray(Ge*4,Ge*4+4);for(let pt=0;pt<W;pt++)for(let ot=0;ot<6;ot++,X++){for(let vt=0;vt<Ne.length;vt++)y[Ne[vt]].set(it[vt],X*3);y.aPart[X]=Ue[Ge],y.aSeed.set(at,X*4),y.aLag[X]=(pt+Te[ot])/W,y.aEdge[X]=De[ot]}}for(let Ge of Object.keys(y))ye.attributes[Ge].needsUpdate=!0;for(let Ge=0;Ge<ae;Ge++){let it=B[Ge];for(let at of["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"])N.attributes[at].array.set(q.attributes[at].array.subarray(it*3,it*3+3),Ge*3);N.attributes.aPart.array[Ge]=Ue[it],N.attributes.aSeed.array.set(ge.subarray(it*4,it*4+4),Ge*4)}for(let Ge of Object.keys(N.attributes))N.attributes[Ge].needsUpdate=!0}let he=new Float32Array(a*3),Re=new Float32Array(a*3),ie={value:new P};ve.uFocus=ie;let Oe=Ph(m,b,ie),R=new tt,re=1350,xe=new Float32Array(re*3),le=new Float32Array(re*3);for(let X=0;X<re;X++){xe.set([(Math.random()-.5)*32,(Math.random()-.5)*22,-4-Math.random()*16],X*3);let Te=new Fe(X%5===0?"#e3a598":X%7===0?"#a9c7df":"#f4dfb8").multiplyScalar(.24+Math.random()*.44);le.set([Te.r,Te.g,Te.b],X*3)}R.setAttribute("position",new Ce(xe,3)),R.setAttribute("color",new Ce(le,3));let Pe=new Tt(R,new Rs({vertexColors:!0,size:.019,transparent:!0,opacity:.68,blending:ut,depthWrite:!1}));m.add(Pe);let ke=x,He=!1,Je=-100,Se=2.75,I=!1,Me=0,be=!1,Ve=-100,Ee=()=>wn[ke],nt=()=>He||Ee().mode==="heart"||Ee().mode==="finale",rt=()=>!He&&Ee().mode==="couple",xt=()=>!He&&Ee().mode==="embrace",Et=()=>rt()||xt(),Qe=()=>!He&&Ee().mode==="finale",Rt=document.querySelector("#action"),cn=document.querySelector("#form"),Gs=document.querySelector("#number"),li=document.querySelector("#story-line"),Hn=document.querySelector("#prev-chapter"),Ln=document.querySelector("#interact"),Wn=document.querySelector("#scatter-toggle"),Hs=document.querySelector("#scatter-label"),Ws=document.querySelector("#chapter-rail"),Sa=wn.map((X,Te)=>{let De=document.createElement("button");return De.type="button",De.className="rail-dot",De.title=X.label,De.setAttribute("aria-label",X.label),De.addEventListener("click",Ne=>{Ne.stopPropagation(),qe(Te,!1)}),Ws.appendChild(De),De});function Xs(){let X=Ee(),Te=X.mode==="sculpture";if(Gs.textContent=`0${ke+1} / 0${wn.length}`,cn.textContent=He?X.galaxy===lt.RIBBON?"A Milky Way of wishes":X.galaxy===lt.HEART?"A heart made of stars":"An endless sea of starlight":X.title,Rt.textContent=He?"\u4E0B\u4E00\u5E55":X.action,Hn&&(Hn.disabled=ke===0&&!He),Wn.hidden=!Te,Te&&(Hs.textContent=He?"\u51DD\u805A":"\u661F\u6D77",Wn.setAttribute("aria-pressed",String(He))),li){let De=He?"\u661F\u6CB3\u6F2B\u5377\uFF0C\u4E07\u5343\u5FAE\u5149\u7686\u4E3A\u4F60\u95EA\u70C1":X.story;li.textContent!==De&&(li.classList.remove("visible"),requestAnimationFrame(()=>{li.textContent=De,li.classList.add("visible")}))}Sa.forEach((De,Ne)=>{De.classList.toggle("active",Ne===ke),De.classList.toggle("passed",Ne<ke)}),document.body.dataset.ending=xt()?"embrace":rt()?"couple":Qe()?"finale":"none",document.body.dataset.shape=String(X.shape),document.body.dataset.chapter=X.id,document.body.dataset.phase=Qe()?"4":Et()?"3":nt()?"1":"0"}let qs=r.getBoundingClientRect();function T(){let{width:X,height:Te}=qs,De=X/Math.max(1,Te),Ne=innerWidth<=600,Ge=Ee(),it=rt(),at=xt(),pt=(Ne||De<1.25)&&!He&&Ge.id==="reindeer",ot=at?3.85:it?4.62:pt?9.4:7.85,vt=Ne?Ge.camera.distMobile:Ge.camera.distDesktop;return{x:it||at?-.96:pt?.6:Ge.camera.x,y:at?Ne?.24:.14:it?Ne?.64:.44:Ge.camera.y,azimuth:Ne?Ge.camera.azimuth*.45:Ge.camera.azimuth,distance:Math.max(vt,ot/(2*Math.tan(Ke.degToRad(18))*De))}}function k(X){let Te=r.getBoundingClientRect(),Ne=T().distance*Math.tan(Ke.degToRad(18))/Math.max(1,Te.height),Ge=Te.width<=600;return{x:Ne*Te.width*1.12,y:Ne*(Qe()?innerHeight:Te.height)*1.08,mobile:Ge,portraitX:!Qe()&&(Ge||X===lt.HEART)?M.group.position.x:void 0}}function J(X){let Te=k(X),De=cs(he,Re,X,Te);return Oe.refresh(X,Te),De}let Q=new Float32Array(3),$=new P;function Le(X,Te,De){let Ne=X*3,Ge=X*4;if(ve.uFlutterTarget.value&&Ue[X])return Nh(Te,fe[Ne],fe[Ne+1],fe[Ne+2],Q),De.fromArray(Q).applyMatrix4(ve.uPortraitFrame.value);let it=ve.uStyleTo.value;if(it.y&&ge[Ge+3]<.14)return Uh(Te,ge[Ge],ge[Ge+2],ge[Ge+3],Q),De.fromArray(Q).applyMatrix4(ve.uPortraitFrame.value);if(it.x){let at=Math.sin(Te*.09)*.045,pt=Math.cos(at),ot=Math.sin(at),vt=ge[Ge],hn=ge[Ge+2];return De.set(pt*fe[Ne]+ot*fe[Ne+2]+Math.sin(Te*.38+vt*17)*.026,fe[Ne+1]+Math.cos(Te*.31+hn*12)*.026,-ot*fe[Ne]+pt*fe[Ne+2]+Math.sin(Te*.29+vt*11)*.026)}return De.fromArray(fe,Ne).applyMatrix4(ve.uTargetFrame.value)}function Be(){let X=Ee(),Te=Et()?{x:0,y:0,scale:1,width:1}:X.stage;w.position.set(Te.x,Te.y,0),w.scale.set(Te.scale*(Te.width||1),Te.scale,Te.scale),w.rotation.set(0,0,0),We()}function We(){w.updateMatrixWorld(!0),ve.uTargetFrame.value.copy(w.matrixWorld)}function Xe(X,Te,De){let Ne=ve.uTime.value;ve.uDepartureTime.value=Ne;let Ge=Qe(),it=Et(),at=xt();M.setGalaxyMode(Te&&!Ge);for(let ot=0;ot<a;ot++)Le(ot,Ne,$).toArray(ne,ot*3);me.set(we),ve.uStyleFrom.value.copy(ve.uStyleTo.value),ve.uEmbraceFrom.value=ve.uEmbraceTo.value,ve.uScaleFrom.value=ve.uScaleTo.value;let pt=Te&&!Ge&&(De===lt.HEART||innerWidth<=600&&De===lt.SPIRAL);ve.uOrbitLight.value.set(ve.uOrbitLight.value.y,pt?.62:1),ve.uGalaxyReveal.value=0,fe.set(X.positions),we.set(X.colors),ve.uStyleTo.value.set(Number(Te),Number(Te&&!Ge),Number(it)),ve.uEmbraceTo.value=Number(at),ve.uFlutterTarget.value=+(!Te&&!it&&Ee().shape===2),ve.uScaleTo.value=it?.78:!Te&&(Ee().shape===1||Ee().shape===2)?.82:1,Me=0,Be();for(let ot=0;ot<a;ot++){let vt=ot*3,hn=ne[vt],En=ne[vt+1],Qt=ne[vt+2],en=Ne+Se*(1+ge[ot*4+1])/1.24,{x:hs,y:ci,z:hi}=Le(ot,en,$),Zs=ot%2?1:-1,Js=(Te?1.48:1.15)*(.55+ge[ot*4]*1.75),us=hs-hn,ui=hi-Qt,$s=ge[ot*4+2]*Math.PI*2,al=Math.cos($s)*Js,ol=Math.sin($s)*Js;Y[vt]=hn+us*.14+al-ui*.24*Zs,Y[vt+1]=En+(ci-En)*.14+Math.sin($s)*1.5,Y[vt+2]=Qt+ui*.14+ol+us*.24*Zs,ee[vt]=hn+us*.78-ol*.62,ee[vt+1]=En+(ci-En)*.83+Math.cos($s)*.85,ee[vt+2]=Qt+ui*.78+al*.62}for(let ot of["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"])q.attributes[ot].needsUpdate=!0;ve.uProgress.value=0,I=!0,z.visible=!0,se.visible=!0,de(),Je=performance.now()/1e3,document.body.dataset.transition="moving"}let $e=!1;async function qe(X,Te=!1){if(I||$e||Ln.disabled)return;let De=(X%wn.length+wn.length)%wn.length,Ne=wn[De];if((Ne.mode==="couple"||Ne.mode==="embrace"||Ne.mode==="sculpture"&&Ne.shape>=1&&Ne.shape<=3)&&!u){$e=!0;let pt=Rt.textContent;Rt.textContent="\u2026";try{await A()}catch(ot){console.warn("Retry loading next act",ot),Rt.textContent=pt,$e=!1;return}$e=!1}let it=Qe();ke=De;let at=Ee();if(He=Te&&at.mode==="sculpture",C.setMood(at.aurora),at.mode==="finale")J(lt.SPIRAL),M.setFinale(!0,k(lt.SPIRAL)),O.setFinale(!0),Xe({positions:he,colors:Re},!0,lt.SPIRAL);else if(M.setEmbrace(at.mode==="embrace"),it?(O.setFinale(!1,at.wishIndex),M.setFinale(!1)):O.next(at.wishIndex),at.mode==="embrace")Xe(h,!1,lt.HEART);else if(at.mode==="couple")Xe(c,!1,lt.SPIRAL);else if(at.mode==="heart"||He){let pt=at.mode==="heart"?lt.HEART:at.galaxy;J(pt),Xe({positions:he,colors:Re},!0,pt)}else Xe(l[at.shape],!1,at.galaxy);Xs()}function Ye(){I||Ln.disabled||qe(ke+1,!1)}function Mt(){if(!(I||Ln.disabled)){if(He){qe(ke,!1);return}ke>0&&qe(ke-1,!1)}}function Gt(){I||Ln.disabled||Ee().mode==="sculpture"&&qe(ke,!He)}Hn?.addEventListener("click",Mt),Ln.addEventListener("click",Ye),Wn.addEventListener("click",Gt),window.addEventListener("keydown",X=>{if(!H.isOpen&&X.target===document.body){if(X.code==="KeyP"){Et()||Qe()?Ye():(M.celebrate(),O.next());return}X.code==="ArrowRight"||X.code==="Space"||X.code==="Enter"?(X.preventDefault(),Ye()):X.code==="ArrowLeft"?(X.preventDefault(),Mt()):X.code==="KeyG"&&Gt()}});let ft=null,Kt=!1,gt=0;b.domElement.addEventListener("pointerdown",X=>{H.isOpen||(ft=[X.clientX,X.clientY],Kt=!1,C.spawnPointerSpark(X.clientX,X.clientY,f,b.domElement,4))}),b.domElement.addEventListener("pointermove",X=>{if(H.isOpen)return;let Te=X.pointerType==="touch"?14:6;ft&&Math.hypot(X.clientX-ft[0],X.clientY-ft[1])>Te&&(Kt=!0),ft||H.handleMove(X.clientX,X.clientY,f,b.domElement);let De=performance.now();De-gt>32&&(gt=De,C.spawnPointerSpark(X.clientX,X.clientY,f,b.domElement,Kt?2:1))}),b.domElement.addEventListener("pointerup",X=>{ft&&!Kt&&!H.isOpen&&(H.handleTap(X.clientX,X.clientY,f,b.domElement)?C.spawnPointerSpark(X.clientX,X.clientY,f,b.domElement,14):Et()||Qe()?Ye():M.hitTest(X.clientX,X.clientY,f,b.domElement)?(M.celebrate(),O.next(),C.spawnPointerSpark(X.clientX,X.clientY,f,b.domElement,12)):Ye()),ft=null}),b.domElement.addEventListener("pointercancel",()=>{ft=null}),E.addEventListener("start",()=>{be=!0}),E.addEventListener("end",()=>{be=!1,Ve=performance.now()/1e3}),C.setMood(G.aurora);let Ze=T();f.position.set(Ze.x+Math.sin(Ze.azimuth)*Ze.distance,Ze.y+.25,Math.cos(Ze.azimuth)*Ze.distance),E.target.set(Ze.x,Ze.y,0),E.update(),Be(),M.group.position.set(-1.95,-.33,.15),M.group.scale.setScalar(.95);let mn=1;function _t(){let X=s.getBoundingClientRect(),Te=r.getBoundingClientRect();qs=Te;let De=Math.max(1,X.width),Ne=Math.max(1,X.height),Ge=Math.max(1,Te.height);f.setViewOffset(De,Ge,0,X.top-Te.top,De,Ne),mn=Math.min(1,Ge/Ne),b.setSize(De,Ne);let it=b.getDrawingBufferSize(ve.uBufferSize.value);if(v.setSize(it.x/b.getPixelRatio(),it.y/b.getPixelRatio()),ve.uPixel.value=b.getPixelRatio()*mn,ve.uViewport.value.set(De,Ne),o){let at=b.getPixelRatio()*.7;S.setSize(Math.round(De*at),Math.round(Ne*at))}if(nt()&&!I){let at=Qe()?lt.SPIRAL:Ee().mode==="heart"?lt.HEART:Ee().galaxy;J(at),Qe()&&M.refreshFinale(k(lt.SPIRAL)),fe.set(he),we.set(Re),q.attributes.aTo.needsUpdate=!0,q.attributes.aColorTo.needsUpdate=!0}}if(_t(),window.addEventListener("resize",_t),G.mode==="embrace")M.setEmbrace(!0,!0),O.next(G.wishIndex);else if(G.mode==="heart"){J(lt.HEART),fe.set(he),we.set(Re),ne.set(he),me.set(Re),ve.uStyleFrom.value.set(1,1,0),ve.uStyleTo.value.set(1,1,0),ve.uGalaxyReveal.value=1,M.setGalaxyMode(!0);for(let X of["aFrom","aTo","aColorFrom","aColorTo"])q.attributes[X].needsUpdate=!0}else if(G.mode==="finale"){J(lt.SPIRAL),fe.set(he),we.set(Re),ne.set(he),me.set(Re),ve.uStyleFrom.value.set(1,0,0),ve.uStyleTo.value.set(1,0,0),ve.uGalaxyReveal.value=1,M.setFinale(!0,k(lt.SPIRAL)),O.setFinale(!0);for(let X of["aFrom","aTo","aColorFrom","aColorTo"])q.attributes[X].needsUpdate=!0}else G.wishIndex&&O.next(G.wishIndex);let An=performance.now()/1e3;function Ys(){if(Qe())return[];let X=b.domElement.getBoundingClientRect(),Te=[];function De(it,at){let pt=1/0,ot=-1/0,vt=1/0,hn=-1/0,En=new P;for(let Qt of[it.min.x,it.max.x])for(let en of[it.min.y,it.max.y])for(let hs of[it.min.z,it.max.z]){En.set(Qt,en,hs).applyMatrix4(at).project(f);let ci=X.left+(En.x*.5+.5)*X.width,hi=X.top+(-En.y*.5+.5)*X.height;pt=Math.min(pt,ci),ot=Math.max(ot,ci),vt=Math.min(vt,hi),hn=Math.max(hn,hi)}Te.push({left:pt-8,right:ot+8,top:vt-10,bottom:hn+8})}let Ne=M.group.children[0].geometry;if(Ne.boundingBox||Ne.computeBoundingBox(),De(Ne.boundingBox,M.group.matrixWorld),nt())return Te;let Ge=xt()?h:rt()?c:l[Ee().shape];return Ge.bounds||(Ge.bounds=new kn().setFromBufferAttribute(new Ce(Ge.positions,3))),De(Ge.bounds,w.matrixWorld),Te}let Xn=-100,gn=new P;function It(){requestAnimationFrame(It);let X=performance.now()/1e3,Te=Math.min(.05,X-An);if(An=X,ve.uTime.value=X,I){let Qt=(X-Je)/Se*1.24;if(ve.uProgress.value=Qt,Qt>=1.24){ve.uProgress.value=1.4,I=!1;let en=nt()&&!Qe();z.visible=en,se.visible=en,document.body.dataset.transition="settled"}}let De=nt(),Ne=rt(),Ge=xt(),it=Ne||Ge,at=Qe();if(!I&&!be&&!De&&!it){Me+=Te;let Qt=Ke.smoothstep(Me,0,1.4),en=Ee().shape;w.rotation.y=Math.sin(Me*(en===0?.14:.18))*(en===0?.28:.2)*Qt,w.rotation.z=Math.sin(X*.18)*.008*Qt,We()}let pt=T(),ot=I?Te*Ke.smoothstep(X-Je,.25,1.05):Te,vt=Ke.damp(E.target.x,pt.x,2.4,ot),hn=Ke.damp(E.target.y,pt.y,2.4,ot);if(f.position.x+=vt-E.target.x,f.position.y+=hn-E.target.y,E.target.set(vt,hn,0),!be&&(X-Ve>5.5||I)){gn.copy(f.position).sub(E.target);let Qt=gn.length(),en=Ke.damp(Qt,pt.distance,2.2,ot),hs=Math.atan2(gn.x,Math.max(.001,gn.z)),ci=pt.azimuth+Math.sin(X*.14)*.035,hi=Ke.damp(hs,ci,1.35,ot),Zs=Math.hypot(gn.x,gn.z),Js=Math.atan2(gn.y,Math.max(.001,Zs)),us=.018+Math.sin(X*.11)*.008,ui=Ke.damp(Js,us,1.5,ot);f.position.set(E.target.x+Math.sin(hi)*Math.cos(ui)*en,E.target.y+Math.sin(ui)*en,E.target.z+Math.cos(hi)*Math.cos(ui)*en)}Pe.rotation.z=Math.sin(X*.035)*.015,E.update(),M.update(X,Te,f,mn),ve.uPortraitFrame.value.copy(M.group.matrixWorld),!it&&!at?(ie.value.set(.08,1.95,.13).applyMatrix4(M.group.matrixWorld).project(f),ie.value.z=.82*f.projectionMatrix.elements[5]/Math.max(1,f.position.distanceTo(E.target))):ie.value.z=0;let En=I?0:Ke.smoothstep(X-Je-Se,0,.55);ve.uGalaxyReveal.value=De?Je<0?1:En:0,Oe.update(X,Te,ve.uGalaxyReveal.value),V=Ke.damp(V,it?innerWidth<=600?.72:.88:0,3,Te),K.position.x=Ke.damp(K.position.x,Ge?-.96:-.28,3,Te),oe.setOpacity(V),K.quaternion.copy(f.quaternion),oe.update(X,mn),D.update(X,Te,it&&!I,mn),C.update(X,Te,{showFloor:!De&&!at,isCouple:Ne&&!I,isEmbrace:Ge&&!I,framingRatio:mn}),H.update(X,Te,Ee().id==="tree"&&!He&&!I,mn),F.update(X),Pe.visible=innerWidth>600,v.render(),X-Xn>.5&&(j.setSceneExclusions(Ys()),Xn=X)}if(Xs(),document.body.dataset.maleParticles=String(a),document.body.dataset.shapeCount=String(wn.length),document.body.dataset.transition="settled",document.body.dataset.particles=String(a),It(),e(100),document.body.dataset.sceneReady="true",Ln.disabled=!1,document.body.dataset.openingMs=String(Math.round(performance.now())),!u){let X=()=>{if(!u){if(H.isOpen){setTimeout(X,1200);return}A().catch(()=>{})}};setTimeout(X,2e3)}}export{i_ as startScene};
/*! For license information please see app-K32GWMGR.js.LEGAL.txt */

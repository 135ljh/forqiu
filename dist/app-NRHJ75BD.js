import{a as il,b as ut,d as sl,e as rl}from"./chunk-XRA5ODMS.js";var bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oh=0,al=1,Bh=2;var Bc=1,zh=2,Dn=3,Kn=0,Kt=1,Ft=2;var wn=0,Zn=1,ft=2,ol=3,ll=4,kh=5,ui=100,Vh=101,Gh=102,cl=103,hl=104,Hh=200,Wh=201,Xh=202,qh=203,ja=204,Qa=205,Yh=206,Zh=207,Jh=208,$h=209,Kh=210,jh=211,Qh=212,eu=213,tu=214,nu=0,iu=1,su=2,br=3,ru=4,au=5,ou=6,lu=7,zc=0,cu=1,hu=2,Jn=0,zo=1,ko=2,Vo=3,zs=4,uu=5,Go=6;var kc=300,Ki=301,ji=302,eo=303,to=304,na=306,no=1e3,xn=1001,io=1002,Bt=1003,ul=1004;var _a=1005;var hn=1006,du=1007;var Ts=1008;var $n=1009,fu=1010,pu=1011,Ho=1012,Vc=1013,Xn=1014,qn=1015,yn=1016,Gc=1017,Hc=1018,fi=1020,mu=1021,_n=1023,gu=1024,vu=1025,pi=1026,Qi=1027,xu=1028,Wc=1029,_u=1030,Xc=1031,qc=1033,ya=33776,Ma=33777,ba=33778,Sa=33779,dl=35840,fl=35841,pl=35842,ml=35843,Yc=36196,gl=37492,vl=37496,xl=37808,_l=37809,yl=37810,Ml=37811,bl=37812,Sl=37813,Tl=37814,wl=37815,Al=37816,El=37817,Cl=37818,Rl=37819,Pl=37820,Ll=37821,Ta=36492,Il=36494,Ul=36495,yu=36283,Dl=36284,Nl=36285,Fl=36286;var Sr=2300,Tr=2301,wa=2302,Ol=2400,Bl=2401,zl=2402;var Zc=3e3,mi=3001,Mu=3200,bu=3201,Su=0,Tu=1,un="",Lt="srgb",Fn="srgb-linear",Wo="display-p3",ia="display-p3-linear",wr="linear",mt="srgb",Ar="rec709",Er="p3";var Ri=7680;var kl=519,wu=512,Au=513,Eu=514,Jc=515,Cu=516,Ru=517,Pu=518,Lu=519,Vl=35044;var Gl="300 es",so=1035,Nn=2e3,Cr=2001,An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hl=1234567,vs=Math.PI/180,ws=180/Math.PI;function Ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Xo(i,e){return(i%e+e)%e}function Iu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Uu(i,e,t){return i!==e?(t-i)/(e-i):0}function xs(i,e,t){return(1-t)*i+t*e}function Du(i,e,t,n){return xs(i,e,1-Math.exp(-t*n))}function Nu(i,e=1){return e-Math.abs(Xo(i,e*2)-e)}function Fu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ou(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Bu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function zu(i,e){return i+Math.random()*(e-i)}function ku(i){return i*(.5-Math.random())}function Vu(i){i!==void 0&&(Hl=i);let e=Hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gu(i){return i*vs}function Hu(i){return i*ws}function ro(i){return(i&i-1)===0&&i!==0}function Wu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je={DEG2RAD:vs,RAD2DEG:ws,generateUUID:Ti,clamp:Nt,euclideanModulo:Xo,mapLinear:Iu,inverseLerp:Uu,lerp:xs,damp:Du,pingpong:Nu,smoothstep:Fu,smootherstep:Ou,randInt:Bu,randFloat:zu,randFloatSpread:ku,seededRandom:Vu,degToRad:Gu,radToDeg:Hu,isPowerOfTwo:ro,ceilPowerOfTwo:Wu,floorPowerOfTwo:Rr,setQuaternionFromProperEuler:Xu,normalize:Wt,denormalize:Xi},le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},it=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],p=s[3],f=s[6],S=s[1],v=s[4],b=s[7],R=s[2],w=s[5],E=s[8];return r[0]=o*x+a*S+l*R,r[3]=o*p+a*v+l*w,r[6]=o*f+a*b+l*E,r[1]=c*x+h*S+u*R,r[4]=c*p+h*v+u*w,r[7]=c*f+h*b+u*E,r[2]=d*x+m*S+g*R,r[5]=d*p+m*v+g*w,r[8]=d*f+m*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Aa=new it;function $c(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function As(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qu(){let i=As("canvas");return i.style.display="block",i}var Wl={};function _s(i){i in Wl||(Wl[i]=!0,console.warn(i))}var Xl=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ql=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ys={[Fn]:{transfer:wr,primaries:Ar,toReference:i=>i,fromReference:i=>i},[Lt]:{transfer:mt,primaries:Ar,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ia]:{transfer:wr,primaries:Er,toReference:i=>i.applyMatrix3(ql),fromReference:i=>i.applyMatrix3(Xl)},[Wo]:{transfer:mt,primaries:Er,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ql),fromReference:i=>i.applyMatrix3(Xl).convertLinearToSRGB()}},Yu=new Set([Fn,ia]),ct={enabled:!0,_workingColorSpace:Fn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ys[e].toReference,s=Ys[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ys[i].primaries},getTransfer:function(i){return i===un?wr:Ys[i].transfer}};function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pi,Pr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=As("canvas")),Pi.width=e.width,Pi.height=e.height;let n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=As("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Zu=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ti(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ca(s[o].image)):r.push(Ca(s[o]))}else r=Ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ju=0,nn=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xn,s=xn,r=hn,o=Ts,a=_n,l=$n,c=i.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=Ti(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(_s("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===mi?Lt:un),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case no:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case no:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return _s("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Lt?mi:Zc}set encoding(e){_s("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===mi?Lt:un}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=kc;nn.DEFAULT_ANISOTROPY=1;var zt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(m+1)/2,R=(f+1)/2,w=(h+d)/4,E=(u+x)/4,W=(g+p)/4;return v>b&&v>R?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=E/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=W/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=E/r,s=W/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends An{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(_s("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===mi?Lt:un),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Lr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ir=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oo=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==m||h!==g){let p=1-a,f=l*d+c*m+h*g+u*x,S=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let R=Math.sqrt(v),w=Math.atan2(R,f*S);p=Math.sin(p*w)/R,a=Math.sin(a*w)/R}let b=a*S;if(l=l*p+d*b,c=c*p+m*b,h=h*p+g*b,u=u*p+x*b,p===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-a*m,e[t+2]=c*g+h*m+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ra=new P,Yl=new sn,On=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(e.matrixWorld),this.union(Zs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fs),Js.subVectors(this.max,fs),Li.subVectors(e.a,fs),Ii.subVectors(e.b,fs),Ui.subVectors(e.c,fs),kn.subVectors(Ii,Li),Vn.subVectors(Ui,Ii),ai.subVectors(Li,Ui);let t=[0,-kn.z,kn.y,0,-Vn.z,Vn.y,0,-ai.z,ai.y,kn.z,0,-kn.x,Vn.z,0,-Vn.x,ai.z,0,-ai.x,-kn.y,kn.x,0,-Vn.y,Vn.x,0,-ai.y,ai.x,0];return!Pa(t,Li,Ii,Ui,Js)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,Li,Ii,Ui,Js))?!1:($s.crossVectors(kn,Vn),t=[$s.x,$s.y,$s.z],Pa(t,Li,Ii,Ui,Js))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Rn=[new P,new P,new P,new P,new P,new P,new P,new P],pn=new P,Zs=new On,Li=new P,Ii=new P,Ui=new P,kn=new P,Vn=new P,ai=new P,fs=new P,Js=new P,$s=new P,oi=new P;function Pa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){oi.fromArray(i,r);let a=s.x*Math.abs(oi.x)+s.y*Math.abs(oi.y)+s.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var $u=new On,ps=new P,La=new P,gi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$u.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(La.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(La)),this.expandByPoint(ps.copy(e.center).sub(La))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new P,Ia=new P,Ks=new P,Gn=new P,Ua=new P,js=new P,Da=new P,vi=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ia.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Ia);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ks),a=Gn.dot(this.direction),l=-Gn.dot(Ks),c=Gn.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ia).addScaledVector(Ks,d),m}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,s,r){Ua.subVectors(t,e),js.subVectors(n,e),Da.crossVectors(Ua,js);let o=this.direction.dot(Da),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,e);let l=a*this.direction.dot(js.crossVectors(Gn,js));if(l<0)return null;let c=a*this.direction.dot(Ua.cross(Gn));if(c<0||l+c>o)return null;let h=-a*Gn.dot(Da);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),o=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ku,e,ju)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Hn.crossVectors(n,en),Hn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Hn.crossVectors(n,en)),Hn.normalize(),Qs.crossVectors(en,Hn),s[0]=Hn.x,s[4]=Qs.x,s[8]=en.x,s[1]=Hn.y,s[5]=Qs.y,s[9]=en.y,s[2]=Hn.z,s[6]=Qs.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],S=n[3],v=n[7],b=n[11],R=n[15],w=s[0],E=s[4],W=s[8],M=s[12],A=s[1],F=s[5],te=s[9],ae=s[13],D=s[2],O=s[6],B=s[10],z=s[14],X=s[3],q=s[7],ne=s[11],j=s[15];return r[0]=o*w+a*A+l*D+c*X,r[4]=o*E+a*F+l*O+c*q,r[8]=o*W+a*te+l*B+c*ne,r[12]=o*M+a*ae+l*z+c*j,r[1]=h*w+u*A+d*D+m*X,r[5]=h*E+u*F+d*O+m*q,r[9]=h*W+u*te+d*B+m*ne,r[13]=h*M+u*ae+d*z+m*j,r[2]=g*w+x*A+p*D+f*X,r[6]=g*E+x*F+p*O+f*q,r[10]=g*W+x*te+p*B+f*ne,r[14]=g*M+x*ae+p*z+f*j,r[3]=S*w+v*A+b*D+R*X,r[7]=S*E+v*F+b*O+R*q,r[11]=S*W+v*te+b*B+R*ne,r[15]=S*M+v*ae+b*z+R*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*m-n*l*m)+x*(+t*l*m-t*c*d+r*o*d-s*o*m+s*c*h-r*l*h)+p*(+t*c*u-t*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],f=e[15],S=u*p*c-x*d*c+x*l*m-a*p*m-u*l*f+a*d*f,v=g*d*c-h*p*c-g*l*m+o*p*m+h*l*f-o*d*f,b=h*x*c-g*u*c+g*a*m-o*x*m-h*a*f+o*u*f,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*p-o*u*p,w=t*S+n*v+s*b+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=S*E,e[1]=(x*d*r-u*p*r-x*s*m+n*p*m+u*s*f-n*d*f)*E,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*f+n*l*f)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*m-n*l*m)*E,e[4]=v*E,e[5]=(h*p*r-g*d*r+g*s*m-t*p*m-h*s*f+t*d*f)*E,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*f-t*l*f)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*m+t*l*m)*E,e[8]=b*E,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*f-t*u*f)*E,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*m-t*a*m)*E,e[12]=R*E,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*p+t*u*p)*E,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,S=l*c,v=l*h,b=l*u,R=n.x,w=n.y,E=n.z;return s[0]=(1-(x+f))*R,s[1]=(m+b)*R,s[2]=(g-v)*R,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(d+f))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(p-S)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),a=Di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);let c=1/r,h=1/o,u=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,t.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Nn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(a===Nn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Cr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,m=(n+s)*h,g,x;if(a===Nn)g=(o+r)*u,x=-2*u;else if(a===Cr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Di=new P,mn=new dt,Ku=new P(0,0,0),ju=new P(1,1,1),Hn=new P,Qs=new P,en=new P,Zl=new dt,Jl=new sn,es=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qu=0,$l=new P,Ni=new sn,Ln=new dt,er=new P,ms=new P,ed=new P,td=new sn,Kl=new P(1,0,0),jl=new P(0,1,0),Ql=new P(0,0,1),nd={type:"added"},id={type:"removed"},rn=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new es,n=new sn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new it}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Ql,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Ql,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?er.copy(e):er.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(ms,er,this.up):Ln.lookAt(er,ms,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Ln),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(nd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(id)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ln.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ln),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new P(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new P,In=new P,Na=new P,Un=new P,Fi=new P,Oi=new P,ec=new P,Fa=new P,Oa=new P,Ba=new P,tr=!1,Yn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),gn.subVectors(e,t),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){gn.subVectors(s,t),In.subVectors(n,t),Na.subVectors(e,t);let o=gn.dot(gn),a=gn.dot(In),l=gn.dot(Na),c=In.dot(In),h=In.dot(Na),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getUV(e,t,n,s,r,o,a,l){return tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),tr=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static isFrontFacing(e,t,n,s){return gn.subVectors(n,t),In.subVectors(e,t),gn.cross(In).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),gn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return tr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),tr=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fi.subVectors(s,n),Oi.subVectors(r,n),Fa.subVectors(e,n);let l=Fi.dot(Fa),c=Oi.dot(Fa);if(l<=0&&c<=0)return t.copy(n);Oa.subVectors(e,s);let h=Fi.dot(Oa),u=Oi.dot(Oa);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Fi,o);Ba.subVectors(e,r);let m=Fi.dot(Ba),g=Oi.dot(Ba);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Oi,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return ec.subVectors(r,s),a=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(ec,a);let f=1/(p+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Fi,o).addScaledVector(Oi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function za(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Xo(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=za(o,r,e+1/3),this.g=za(o,r,e),this.b=za(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=Kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ea(e.r),this.g=Ea(e.g),this.b=Ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Nt(Ht.r*255,0,255))*65536+Math.round(Nt(Ht.g*255,0,255))*256+Math.round(Nt(Ht.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Lt){ct.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(nr);let n=xs(Wn.h,nr.h,t),s=xs(Wn.s,nr.s,t),r=xs(Wn.l,nr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ne;Ne.NAMES=Kc;var sd=0,jn=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=Zn,this.side=Kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==Kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qn=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new P,ir=new le,Ce=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ir.fromBufferAttribute(this,t),ir.applyMatrix3(e),this.setXY(t,ir.x,ir.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}};var Dr=class extends Ce{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends Ce{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Ce{constructor(e,t,n){super(new Float32Array(e),t,n)}};var rd=0,cn=new dt,ka=new rn,Bi=new P,tn=new On,gs=new On,Dt=new P,tt=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($c(e)?Nr:Dr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return ka.lookAt(e),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Dt.addVectors(tn.min,gs.min),tn.expandByPoint(Dt),Dt.addVectors(tn.max,gs.max),tn.expandByPoint(Dt)):(tn.expandByPoint(gs.min),tn.expandByPoint(gs.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Dt.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(e,c),Dt.add(Bi)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new P,h[A]=new P;let u=new P,d=new P,m=new P,g=new le,x=new le,p=new le,f=new P,S=new P;function v(A,F,te){u.fromArray(s,A*3),d.fromArray(s,F*3),m.fromArray(s,te*3),g.fromArray(o,A*2),x.fromArray(o,F*2),p.fromArray(o,te*2),d.sub(u),m.sub(u),x.sub(g),p.sub(g);let ae=1/(x.x*p.y-p.x*x.y);isFinite(ae)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(ae),S.copy(m).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(ae),c[A].add(f),c[F].add(f),c[te].add(f),h[A].add(S),h[F].add(S),h[te].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let A=0,F=b.length;A<F;++A){let te=b[A],ae=te.start,D=te.count;for(let O=ae,B=ae+D;O<B;O+=3)v(n[O+0],n[O+1],n[O+2])}let R=new P,w=new P,E=new P,W=new P;function M(A){E.fromArray(r,A*3),W.copy(E);let F=c[A];R.copy(F),R.sub(E.multiplyScalar(E.dot(F))).normalize(),w.crossVectors(W,F);let ae=w.dot(h[A])<0?-1:1;l[A*4]=R.x,l[A*4+1]=R.y,l[A*4+2]=R.z,l[A*4+3]=ae}for(let A=0,F=b.length;A<F;++A){let te=b[A],ae=te.start,D=te.count;for(let O=ae,B=ae+D;O<B;O+=3)M(n[O+0]),M(n[O+1]),M(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new Ce(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tc=new dt,li=new vi,sr=new gi,nc=new P,zi=new P,ki=new P,Vi=new P,Va=new P,rr=new P,ar=new le,or=new le,lr=new le,ic=new P,sc=new P,rc=new P,cr=new P,hr=new P,bt=class extends rn{constructor(e=new tt,t=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Va.fromBufferAttribute(u,e),o?rr.addScaledVector(Va,h):rr.addScaledVector(Va.sub(t),h))}t.add(rr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere),sr.applyMatrix4(r),li.copy(e.ray).recast(e.near),!(sr.containsPoint(li.origin)===!1&&(li.intersectSphere(sr,nc)===null||li.origin.distanceToSquared(nc)>(e.far-e.near)**2))&&(tc.copy(r).invert(),li.copy(e.ray).applyMatrix4(tc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],S=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,R=v;b<R;b+=3){let w=a.getX(b),E=a.getX(b+1),W=a.getX(b+2);s=ur(this,f,e,n,c,h,u,w,E,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let S=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=ur(this,o,e,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],S=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,R=v;b<R;b+=3){let w=b,E=b+1,W=b+2;s=ur(this,f,e,n,c,h,u,w,E,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let S=p,v=p+1,b=p+2;s=ur(this,o,e,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ad(i,e,t,n,s,r,o,a){let l;if(e.side===Kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Kn,a),l===null)return null;hr.copy(a),hr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(hr);return c<t.near||c>t.far?null:{distance:c,point:hr.clone(),object:i}}function ur(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,zi),i.getVertexPosition(l,ki),i.getVertexPosition(c,Vi);let h=ad(i,e,t,n,zi,ki,Vi,cr);if(h){s&&(ar.fromBufferAttribute(s,a),or.fromBufferAttribute(s,l),lr.fromBufferAttribute(s,c),h.uv=Yn.getInterpolation(cr,zi,ki,Vi,ar,or,lr,new le)),r&&(ar.fromBufferAttribute(r,a),or.fromBufferAttribute(r,l),lr.fromBufferAttribute(r,c),h.uv1=Yn.getInterpolation(cr,zi,ki,Vi,ar,or,lr,new le),h.uv2=h.uv1),o&&(ic.fromBufferAttribute(o,a),sc.fromBufferAttribute(o,l),rc.fromBufferAttribute(o,c),h.normal=Yn.getInterpolation(cr,zi,ki,Vi,ic,sc,rc,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new P,materialIndex:0};Yn.getNormal(zi,ki,Vi,u.normal),h.face=u}return h}var Zt=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(u,2));function g(x,p,f,S,v,b,R,w,E,W,M){let A=b/E,F=R/W,te=b/2,ae=R/2,D=w/2,O=E+1,B=W+1,z=0,X=0,q=new P;for(let ne=0;ne<B;ne++){let j=ne*F-ae;for(let de=0;de<O;de++){let G=de*A-te;q[x]=G*S,q[p]=j*v,q[f]=D,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[f]=w>0?1:-1,h.push(q.x,q.y,q.z),u.push(de/E),u.push(1-ne/W),z+=1}}for(let ne=0;ne<W;ne++)for(let j=0;j<E;j++){let de=d+j+O*ne,G=d+j+O*(ne+1),ie=d+(j+1)+O*(ne+1),ye=d+(j+1)+O*ne;l.push(de,G,ye),l.push(G,ie,ye),X+=6}a.addGroup(m,X,M),m+=X,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function od(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){return i.getRenderTarget()===null?i.outputColorSpace:ct.workingColorSpace}var ei={clone:ts,merge:Xt},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fr=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gi=-90,Hi=1,lo=class extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Gi,Hi,e,t);s.layers=this.layers,this.add(s);let r=new qt(Gi,Hi,e,t);r.layers=this.layers,this.add(r);let o=new qt(Gi,Hi,e,t);o.layers=this.layers,this.add(o);let a=new qt(Gi,Hi,e,t);a.layers=this.layers,this.add(a);let l=new qt(Gi,Hi,e,t);l.layers=this.layers,this.add(l);let c=new qt(Gi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends nn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(_s("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===mi?Lt:un),this.texture=new Or(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:wn});r.uniforms.tEquirect.value=t;let o=new bt(s,r),a=t.minFilter;return t.minFilter===Ts&&(t.minFilter=hn),new lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ga=new P,hd=new P,ud=new it,vn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ga.subVectors(n,t).cross(hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ga),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ud.getNormalMatrix(e),s=this.coplanarPoint(Ga).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new gi,dr=new P,Br=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],f=s[12],S=s[13],v=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,p-m,b-f).normalize(),n[1].setComponents(l+r,d+c,p+m,b+f).normalize(),n[2].setComponents(l+o,d+h,p+g,b+S).normalize(),n[3].setComponents(l-o,d-h,p-g,b-S).normalize(),n[4].setComponents(l-a,d-u,p-x,b-v).normalize(),t===Nn)n[5].setComponents(l+a,d+u,p+x,b+v).normalize();else if(t===Cr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dr.x=s.normal.x>0?e.max.x:e.min.x,dr.y=s.normal.y>0?e.max.y:e.min.y,dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dd(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){let d=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let f=g[x];t?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Bn=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let S=f*d-o;for(let v=0;v<c;v++){let b=v*u-r;g.push(b,-S,0),x.push(0,0,1),p.push(v/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let v=S+c*f,b=S+c*(f+1),R=S+1+c*(f+1),w=S+1+c*f;m.push(v,b,w),m.push(b,R,w)}this.setIndex(m),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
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
#endif`,Ed=`#ifdef USE_BUMPMAP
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Od=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bd=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`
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
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ef=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,af=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,df=`PhysicalMaterial material;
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
#endif`,ff=`struct PhysicalMaterial {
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
}`,pf=`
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,yf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tf=`#if defined( USE_POINTS_UV )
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
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cf=`#ifdef USE_MORPHNORMALS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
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
#endif`,Lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,If=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ff=`#ifdef USE_NORMALMAP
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
#endif`,Of=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,Mp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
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
}`,Lp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Up=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,kp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Wp=`uniform vec3 color;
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
}`,Xp=`uniform float rotation;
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
}`,qp=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:fd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:yd,batching_pars_vertex:Md,batching_vertex:bd,begin_vertex:Sd,beginnormal_vertex:Td,bsdfs:wd,iridescence_fragment:Ad,bumpmap_pars_fragment:Ed,clipping_planes_fragment:Cd,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Ld,color_fragment:Id,color_pars_fragment:Ud,color_pars_vertex:Dd,color_vertex:Nd,common:Fd,cube_uv_reflection_fragment:Od,defaultnormal_vertex:Bd,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Gd,colorspace_fragment:Hd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:of,envmap_vertex:Jd,fog_vertex:$d,fog_pars_vertex:Kd,fog_fragment:jd,fog_pars_fragment:Qd,gradientmap_pars_fragment:ef,lightmap_fragment:tf,lightmap_pars_fragment:nf,lights_lambert_fragment:sf,lights_lambert_pars_fragment:rf,lights_pars_begin:af,lights_toon_fragment:lf,lights_toon_pars_fragment:cf,lights_phong_fragment:hf,lights_phong_pars_fragment:uf,lights_physical_fragment:df,lights_physical_pars_fragment:ff,lights_fragment_begin:pf,lights_fragment_maps:mf,lights_fragment_end:gf,logdepthbuf_fragment:vf,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:yf,map_fragment:Mf,map_pars_fragment:bf,map_particle_fragment:Sf,map_particle_pars_fragment:Tf,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Af,morphcolor_vertex:Ef,morphnormal_vertex:Cf,morphtarget_pars_vertex:Rf,morphtarget_vertex:Pf,normal_fragment_begin:Lf,normal_fragment_maps:If,normal_pars_fragment:Uf,normal_pars_vertex:Df,normal_vertex:Nf,normalmap_pars_fragment:Ff,clearcoat_normal_fragment_begin:Of,clearcoat_normal_fragment_maps:Bf,clearcoat_pars_fragment:zf,iridescence_pars_fragment:kf,opaque_fragment:Vf,packing:Gf,premultiplied_alpha_fragment:Hf,project_vertex:Wf,dithering_fragment:Xf,dithering_pars_fragment:qf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:$f,shadowmap_vertex:Kf,shadowmask_pars_fragment:jf,skinbase_vertex:Qf,skinning_pars_vertex:ep,skinning_vertex:tp,skinnormal_vertex:np,specularmap_fragment:ip,specularmap_pars_fragment:sp,tonemapping_fragment:rp,tonemapping_pars_fragment:ap,transmission_fragment:op,transmission_pars_fragment:lp,uv_pars_fragment:cp,uv_pars_vertex:hp,uv_vertex:up,worldpos_vertex:dp,background_vert:fp,background_frag:pp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:vp,cube_frag:xp,depth_vert:_p,depth_frag:yp,distanceRGBA_vert:Mp,distanceRGBA_frag:bp,equirect_vert:Sp,equirect_frag:Tp,linedashed_vert:wp,linedashed_frag:Ap,meshbasic_vert:Ep,meshbasic_frag:Cp,meshlambert_vert:Rp,meshlambert_frag:Pp,meshmatcap_vert:Lp,meshmatcap_frag:Ip,meshnormal_vert:Up,meshnormal_frag:Dp,meshphong_vert:Np,meshphong_frag:Fp,meshphysical_vert:Op,meshphysical_frag:Bp,meshtoon_vert:zp,meshtoon_frag:kp,points_vert:Vp,points_frag:Gp,shadow_vert:Hp,shadow_frag:Wp,sprite_vert:Xp,sprite_frag:qp},we={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Tn={basic:{uniforms:Xt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Xt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ne(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Xt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Xt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Xt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ne(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Xt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Xt([we.points,we.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Xt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Xt([we.common,we.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Xt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Xt([we.sprite,we.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Xt([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Xt([we.lights,we.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Tn.physical={uniforms:Xt([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var fr={r:0,b:0,g:0};function Yp(i,e,t,n,s,r,o){let a=new Ne(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(p,f){let S=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===na)?(h===void 0&&(h=new bt(new Zt(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ts(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,(u!==v||d!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new bt(new Bn(2,2),new $e({name:"BackgroundMaterial",uniforms:ts(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,f){p.getRGB(fr,jc(i)),n.buffers.color.setClear(fr.r,fr.g,fr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),l=f,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function Zp(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(D,O,B,z,X){let q=!1;if(o){let ne=x(z,B,O);c!==ne&&(c=ne,m(c.object)),q=f(D,z,B,X),q&&S(D,z,B,X)}else{let ne=O.wireframe===!0;(c.geometry!==z.id||c.program!==B.id||c.wireframe!==ne)&&(c.geometry=z.id,c.program=B.id,c.wireframe=ne,q=!0)}X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,W(D,O,B,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(D){return n.isWebGL2?i.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return n.isWebGL2?i.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function x(D,O,B){let z=B.wireframe===!0,X=a[D.id];X===void 0&&(X={},a[D.id]=X);let q=X[O.id];q===void 0&&(q={},X[O.id]=q);let ne=q[z];return ne===void 0&&(ne=p(d()),q[z]=ne),ne}function p(D){let O=[],B=[],z=[];for(let X=0;X<s;X++)O[X]=0,B[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:z,object:D,attributes:{},index:null}}function f(D,O,B,z){let X=c.attributes,q=O.attributes,ne=0,j=B.getAttributes();for(let de in j)if(j[de].location>=0){let ie=X[de],ye=q[de];if(ye===void 0&&(de==="instanceMatrix"&&D.instanceMatrix&&(ye=D.instanceMatrix),de==="instanceColor"&&D.instanceColor&&(ye=D.instanceColor)),ie===void 0||ie.attribute!==ye||ye&&ie.data!==ye.data)return!0;ne++}return c.attributesNum!==ne||c.index!==z}function S(D,O,B,z){let X={},q=O.attributes,ne=0,j=B.getAttributes();for(let de in j)if(j[de].location>=0){let ie=q[de];ie===void 0&&(de==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),de==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor));let ye={};ye.attribute=ie,ie&&ie.data&&(ye.data=ie.data),X[de]=ye,ne++}c.attributes=X,c.attributesNum=ne,c.index=z}function v(){let D=c.newAttributes;for(let O=0,B=D.length;O<B;O++)D[O]=0}function b(D){R(D,0)}function R(D,O){let B=c.newAttributes,z=c.enabledAttributes,X=c.attributeDivisors;B[D]=1,z[D]===0&&(i.enableVertexAttribArray(D),z[D]=1),X[D]!==O&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,O),X[D]=O)}function w(){let D=c.newAttributes,O=c.enabledAttributes;for(let B=0,z=O.length;B<z;B++)O[B]!==D[B]&&(i.disableVertexAttribArray(B),O[B]=0)}function E(D,O,B,z,X,q,ne){ne===!0?i.vertexAttribIPointer(D,O,B,X,q):i.vertexAttribPointer(D,O,B,z,X,q)}function W(D,O,B,z){if(n.isWebGL2===!1&&(D.isInstancedMesh||z.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let X=z.attributes,q=B.getAttributes(),ne=O.defaultAttributeValues;for(let j in q){let de=q[j];if(de.location>=0){let G=X[j];if(G===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let ie=G.normalized,ye=G.itemSize,Re=t.get(G);if(Re===void 0)continue;let Te=Re.buffer,fe=Re.type,ke=Re.bytesPerElement,Pe=n.isWebGL2===!0&&(fe===i.INT||fe===i.UNSIGNED_INT||G.gpuType===Vc);if(G.isInterleavedBufferAttribute){let Fe=G.data,L=Fe.stride,pe=G.offset;if(Fe.isInstancedInterleavedBuffer){for(let ee=0;ee<de.locationSize;ee++)R(de.location+ee,Fe.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let ee=0;ee<de.locationSize;ee++)b(de.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ee=0;ee<de.locationSize;ee++)E(de.location+ee,ye/de.locationSize,fe,ie,L*ke,(pe+ye/de.locationSize*ee)*ke,Pe)}else{if(G.isInstancedBufferAttribute){for(let Fe=0;Fe<de.locationSize;Fe++)R(de.location+Fe,G.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Fe=0;Fe<de.locationSize;Fe++)b(de.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Fe=0;Fe<de.locationSize;Fe++)E(de.location+Fe,ye/de.locationSize,fe,ie,ye*ke,ye/de.locationSize*Fe*ke,Pe)}}else if(ne!==void 0){let ie=ne[j];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(de.location,ie);break;case 3:i.vertexAttrib3fv(de.location,ie);break;case 4:i.vertexAttrib4fv(de.location,ie);break;default:i.vertexAttrib1fv(de.location,ie)}}}}w()}function M(){te();for(let D in a){let O=a[D];for(let B in O){let z=O[B];for(let X in z)g(z[X].object),delete z[X];delete O[B]}delete a[D]}}function A(D){if(a[D.id]===void 0)return;let O=a[D.id];for(let B in O){let z=O[B];for(let X in z)g(z[X].object),delete z[X];delete O[B]}delete a[D.id]}function F(D){for(let O in a){let B=a[O];if(B[D.id]===void 0)continue;let z=B[D.id];for(let X in z)g(z[X].object),delete z[X];delete B[D.id]}}function te(){ae(),h=!0,c!==l&&(c=l,m(c.object))}function ae(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:te,resetDefaultState:ae,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function Jp(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function $p(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=o||e.has("OES_texture_float"),R=v&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:w}}function Kp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,v=S*4,b=f.clippingState||null;l.value=b,b=h(g,d,v,m);for(let R=0;R!==v;++R)b[R]=t[R];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let f=m+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,b=m;v!==x;++v,b+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function jp(i){let e=new WeakMap;function t(o,a){return a===eo?o.mapping=Ki:a===to&&(o.mapping=ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===eo||a===to)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new co(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Es=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qi=4,ac=[.125,.215,.35,.446,.526,.582],di=20,Ha=new Es,oc=new Ne,Wa=null,Xa=0,qa=0,hi=(1+Math.sqrt(5))/2,Wi=1/hi,lc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,hi,Wi),new P(0,hi,-Wi),new P(Wi,0,hi),new P(-Wi,0,hi),new P(hi,Wi,0),new P(-hi,Wi,0)],zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wa,Xa,qa),e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:yn,format:_n,colorSpace:Fn,depthBuffer:!1},s=cc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=em(r,e,t)}return s}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Ha)}_sceneToCubeUV(e,t,n,s){let a=new qt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(oc),h.toneMapping=Jn,h.autoClear=!1;let m=new Qn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),g=new bt(new Zt,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(oc),x=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):S===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let v=this._cubeSize;pr(s,S*v,f>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ki||e.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ha)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=lc[(s-1)%lc.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new bt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*di-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):di;p>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${di}`);let f=[],S=0;for(let E=0;E<di;++E){let W=E/x,M=Math.exp(-W*W/2);f.push(M),E===0?S+=M:E<p&&(S+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[s],R=3*b*(s>v-qi?s-v+qi:0),w=4*(this._cubeSize-b);pr(t,R,w,3*b,2*b),l.setRenderTarget(t),l.render(u,Ha)}};function Qp(i){let e=[],t=[],n=[],s=i,r=i-qi+1+ac.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-qi?l=ac[o-i+qi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,S=new Float32Array(x*g*m),v=new Float32Array(p*g*m),b=new Float32Array(f*g*m);for(let w=0;w<m;w++){let E=w%3*2/3-1,W=w>2?0:-1,M=[E,W,0,E+2/3,W,0,E+2/3,W+1,0,E,W,0,E+2/3,W+1,0,E,W+1,0];S.set(M,x*g*w),v.set(d,p*g*w);let A=[w,w,w,w,w,w];b.set(A,f*g*w)}let R=new tt;R.setAttribute("position",new Ce(S,x)),R.setAttribute("uv",new Ce(v,p)),R.setAttribute("faceIndex",new Ce(b,f)),e.push(R),s>qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cc(i,e,t){let n=new Yt(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function em(i,e,t){let n=new Float32Array(di),s=new P(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qo(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function hc(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qo(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function uc(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function qo(){return`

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
	`}function tm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===eo||l===to,h=l===Ki||l===ji;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new zr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new zr(i));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let S=m.array;x=m.version;for(let v=0,b=S.length;v<b;v+=3){let R=S[v+0],w=S[v+1],E=S[v+2];d.push(R,w,w,E,E,R)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,b=S.length/3-1;v<b;v+=3){let R=v+0,w=v+1,E=v+2;d.push(R,w,w,E,E,R)}}else return;let p=new($c(d)?Nr:Dr)(d,1);p.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sm(i,e,t,n){let s=n.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*l),t.update(g,r,1)}function u(m,g,x){if(x===0)return;let p,f;if(s)p=i,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,a,m*l,x),t.update(g,r,x)}function d(m,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<x;f++)this.render(m[f]/l,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let f=0;for(let S=0;S<x;S++)f+=g[S];t.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function rm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function am(i,e){return i[0]-e[0]}function om(i,e){return Math.abs(e[1])-Math.abs(i[1])}function lm(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new zt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==g){let D=function(){te.dispose(),r.delete(h),h.removeEventListener("dispose",D)};x!==void 0&&x.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],W=0;S===!0&&(W=1),v===!0&&(W=2),b===!0&&(W=3);let M=h.attributes.position.count*W,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let F=new Float32Array(M*A*4*g),te=new Ir(F,M,A,g);te.type=qn,te.needsUpdate=!0;let ae=W*4;for(let O=0;O<g;O++){let B=R[O],z=w[O],X=E[O],q=M*A*4*O;for(let ne=0;ne<B.count;ne++){let j=ne*ae;S===!0&&(o.fromBufferAttribute(B,ne),F[q+j+0]=o.x,F[q+j+1]=o.y,F[q+j+2]=o.z,F[q+j+3]=0),v===!0&&(o.fromBufferAttribute(z,ne),F[q+j+4]=o.x,F[q+j+5]=o.y,F[q+j+6]=o.z,F[q+j+7]=0),b===!0&&(o.fromBufferAttribute(X,ne),F[q+j+8]=o.x,F[q+j+9]=o.y,F[q+j+10]=o.z,F[q+j+11]=X.itemSize===4?o.w:1)}}x={count:g,texture:te,size:new le(M,A)},r.set(h,x),h.addEventListener("dispose",D)}let p=0;for(let S=0;S<d.length;S++)p+=d[S];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let m=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let v=0;v<m;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<m;v++){let b=g[v];b[0]=v,b[1]=d[v]}g.sort(om);for(let v=0;v<8;v++)v<m&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(am);let x=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let b=a[v],R=b[0],w=b[1];R!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+v)!==x[R]&&h.setAttribute("morphTarget"+v,x[R]),p&&h.getAttribute("morphNormal"+v)!==p[R]&&h.setAttribute("morphNormal"+v,p[R]),s[v]=w,f+=w):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function cm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var kr=class extends nn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:pi,h!==pi&&h!==Qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===pi&&(n=Xn),n===void 0&&h===Qi&&(n=fi),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},eh=new nn,th=new kr(1,1);th.compareFunction=Jc;var nh=new Ir,ih=new oo,sh=new Or,dc=[],fc=[],pc=new Float32Array(16),mc=new Float32Array(9),gc=new Float32Array(4);function ss(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=dc[s];if(r===void 0&&(r=new Float32Array(s),dc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sa(i,e){let t=fc[e];t===void 0&&(t=new Int32Array(e),fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,n))return;gc.set(n),i.uniformMatrix2fv(this.addr,!1,gc),Ut(t,n)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,n))return;mc.set(n),i.uniformMatrix3fv(this.addr,!1,mc),Ut(t,n)}}function gm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(It(t,n))return;pc.set(n),i.uniformMatrix4fv(this.addr,!1,pc),Ut(t,n)}}function vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Mm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?th:eh;t.setTexture2D(e||r,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ih,s)}function Em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sh,s)}function Cm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nh,s)}function Rm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return _m;case 35669:case 35673:return ym;case 5125:return Mm;case 36294:return bm;case 36295:return Sm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Cm}}function Pm(i,e){i.uniform1fv(this.addr,e)}function Lm(i,e){let t=ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Im(i,e){let t=ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Um(i,e){let t=ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Dm(i,e){let t=ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Nm(i,e){let t=ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fm(i,e){let t=ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Om(i,e){i.uniform1iv(this.addr,e)}function Bm(i,e){i.uniform2iv(this.addr,e)}function zm(i,e){i.uniform3iv(this.addr,e)}function km(i,e){i.uniform4iv(this.addr,e)}function Vm(i,e){i.uniform1uiv(this.addr,e)}function Gm(i,e){i.uniform2uiv(this.addr,e)}function Hm(i,e){i.uniform3uiv(this.addr,e)}function Wm(i,e){i.uniform4uiv(this.addr,e)}function Xm(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||eh,r[o])}function qm(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ih,r[o])}function Ym(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sh,r[o])}function Zm(i,e,t){let n=this.cache,s=e.length,r=sa(t,s);It(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nh,r[o])}function Jm(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Im;case 35666:return Um;case 35674:return Dm;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Gm;case 36295:return Hm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Zm}}var ho=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rm(t.type)}},uo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jm(t.type)}},fo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function vc(i,e){i.seq.push(e),i.map[e.id]=e}function $m(i,e,t){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),o=Ya.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vc(t,c===void 0?new ho(a,i,e):new uo(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new fo(a),vc(t,u)),t=u}}}var $i=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);$m(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function xc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Km=37297,jm=0;function Qm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function eg(i){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(i),n;switch(e===t?n="":e===Er&&t===Ar?n="LinearDisplayP3ToLinearSRGB":e===Ar&&t===Er&&(n="LinearSRGBToLinearDisplayP3"),i){case Fn:case ia:return[n,"LinearTransferOETF"];case Lt:case Wo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _c(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Qm(i.getShaderSource(e),o)}else return s}function tg(i,e){let t=eg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function ng(i,e){let t;switch(e){case zo:t="Linear";break;case ko:t="Reinhard";break;case Vo:t="OptimizedCineon";break;case zs:t="ACESFilmic";break;case Go:t="AgX";break;case uu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ig(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Yi).join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Yi).join(`
`)}function rg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ag(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Yi(i){return i!==""}function yc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(i){return i.replace(og,cg)}var lg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function cg(i,e){let t=et[e];if(t===void 0){let n=lg.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return po(t)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bc(i){return i.replace(hg,ug)}function ug(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function fg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function mg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case cu:e="ENVMAP_BLENDING_MIX";break;case hu:e="ENVMAP_BLENDING_ADD";break}return e}function gg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dg(t),c=fg(t),h=pg(t),u=mg(t),d=gg(t),m=t.isWebGL2?"":ig(t),g=sg(t),x=rg(r),p=s.createProgram(),f,S,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yi).join(`
`),f.length>0&&(f+=`
`),S=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yi).join(`
`),S.length>0&&(S+=`
`)):(f=[Sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),S=[m,Sc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?et.tonemapping_pars_fragment:"",t.toneMapping!==Jn?ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,tg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yi).join(`
`)),o=po(o),o=yc(o,t),o=Mc(o,t),a=po(a),a=yc(a,t),a=Mc(a,t),o=bc(o),a=bc(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,S=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let b=v+f+o,R=v+S+a,w=xc(s,s.VERTEX_SHADER,b),E=xc(s,s.FRAGMENT_SHADER,R);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function W(te){if(i.debug.checkShaderErrors){let ae=s.getProgramInfoLog(p).trim(),D=s.getShaderInfoLog(w).trim(),O=s.getShaderInfoLog(E).trim(),B=!0,z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,E);else{let X=_c(s,w,"vertex"),q=_c(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ae+`
`+X+`
`+q)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(D===""||O==="")&&(z=!1);z&&(te.diagnostics={runnable:B,programLog:ae,vertexShader:{log:D,prefix:f},fragmentShader:{log:O,prefix:S}})}s.deleteShader(w),s.deleteShader(E),M=new $i(s,p),A=ag(s,p)}let M;this.getUniforms=function(){return M===void 0&&W(this),M};let A;this.getAttributes=function(){return A===void 0&&W(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,Km)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jm++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var xg=0,mo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new go(e),t.set(e,n)),n}},go=class{constructor(e){this.id=xg++,this.code=e,this.usedTimes=0}};function _g(i,e,t,n,s,r,o){let a=new Ur,l=new mo,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function p(M,A,F,te,ae){let D=te.fog,O=ae.geometry,B=M.isMeshStandardMaterial?te.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),X=z&&z.mapping===na?z.image.height:null,q=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,j=ne!==void 0?ne.length:0,de=0;O.morphAttributes.position!==void 0&&(de=1),O.morphAttributes.normal!==void 0&&(de=2),O.morphAttributes.color!==void 0&&(de=3);let G,ie,ye,Re;if(q){let Ot=Tn[q];G=Ot.vertexShader,ie=Ot.fragmentShader}else G=M.vertexShader,ie=M.fragmentShader,l.update(M),ye=l.getVertexShaderID(M),Re=l.getFragmentShaderID(M);let Te=i.getRenderTarget(),fe=ae.isInstancedMesh===!0,ke=ae.isBatchedMesh===!0,Pe=!!M.map,Fe=!!M.matcap,L=!!z,pe=!!M.aoMap,ee=!!M.lightMap,se=!!M.bumpMap,k=!!M.normalMap,be=!!M.displacementMap,N=!!M.emissiveMap,y=!!M.metalnessMap,_=!!M.roughnessMap,I=M.anisotropy>0,J=M.clearcoat>0,Q=M.iridescence>0,H=M.sheen>0,Me=M.transmission>0,he=I&&!!M.anisotropyMap,me=J&&!!M.clearcoatMap,Se=J&&!!M.clearcoatNormalMap,ze=J&&!!M.clearcoatRoughnessMap,re=Q&&!!M.iridescenceMap,Oe=Q&&!!M.iridescenceThicknessMap,C=H&&!!M.sheenColorMap,oe=H&&!!M.sheenRoughnessMap,ge=!!M.specularMap,ce=!!M.specularColorMap,Le=!!M.specularIntensityMap,Ke=Me&&!!M.transmissionMap,Ge=Me&&!!M.thicknessMap,Ze=!!M.gradientMap,_e=!!M.alphaMap,U=M.alphaTest>0,ue=!!M.alphaHash,ve=!!M.extensions,Be=!!O.attributes.uv1,Ie=!!O.attributes.uv2,nt=!!O.attributes.uv3,Ye=Jn;return M.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Ye=i.toneMapping),{isWebGL2:h,shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:ie,defines:M.defines,customVertexShaderID:ye,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:ke,instancing:fe,instancingColor:fe&&ae.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Fn,map:Pe,matcap:Fe,envMap:L,envMapMode:L&&z.mapping,envMapCubeUVHeight:X,aoMap:pe,lightMap:ee,bumpMap:se,normalMap:k,displacementMap:d&&be,emissiveMap:N,normalMapObjectSpace:k&&M.normalMapType===Tu,normalMapTangentSpace:k&&M.normalMapType===Su,metalnessMap:y,roughnessMap:_,anisotropy:I,anisotropyMap:he,clearcoat:J,clearcoatMap:me,clearcoatNormalMap:Se,clearcoatRoughnessMap:ze,iridescence:Q,iridescenceMap:re,iridescenceThicknessMap:Oe,sheen:H,sheenColorMap:C,sheenRoughnessMap:oe,specularMap:ge,specularColorMap:ce,specularIntensityMap:Le,transmission:Me,transmissionMap:Ke,thicknessMap:Ge,gradientMap:Ze,opaque:M.transparent===!1&&M.blending===Zn,alphaMap:_e,alphaTest:U,alphaHash:ue,combine:M.combine,mapUv:Pe&&x(M.map.channel),aoMapUv:pe&&x(M.aoMap.channel),lightMapUv:ee&&x(M.lightMap.channel),bumpMapUv:se&&x(M.bumpMap.channel),normalMapUv:k&&x(M.normalMap.channel),displacementMapUv:be&&x(M.displacementMap.channel),emissiveMapUv:N&&x(M.emissiveMap.channel),metalnessMapUv:y&&x(M.metalnessMap.channel),roughnessMapUv:_&&x(M.roughnessMap.channel),anisotropyMapUv:he&&x(M.anisotropyMap.channel),clearcoatMapUv:me&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Se&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:C&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(M.sheenRoughnessMap.channel),specularMapUv:ge&&x(M.specularMap.channel),specularColorMapUv:ce&&x(M.specularColorMap.channel),specularIntensityMapUv:Le&&x(M.specularIntensityMap.channel),transmissionMapUv:Ke&&x(M.transmissionMap.channel),thicknessMapUv:Ge&&x(M.thicknessMap.channel),alphaMapUv:_e&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(k||I),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:Ie,vertexUv3s:nt,pointsUvs:ae.isPoints===!0&&!!O.attributes.uv&&(Pe||_e),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ae.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:de,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ft,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ve&&M.extensions.derivatives===!0,extensionFragDepth:ve&&M.extensions.fragDepth===!0,extensionDrawBuffers:ve&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ve&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ve&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)A.push(F),A.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(S(A,M),v(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function v(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function b(M){let A=g[M.type],F;if(A){let te=Tn[A];F=ei.clone(te.uniforms)}else F=M.uniforms;return F}function R(M,A){let F;for(let te=0,ae=c.length;te<ae;te++){let D=c[te];if(D.cacheKey===A){F=D,++F.usedTimes;break}}return F===void 0&&(F=new vg(i,A,M,r),c.push(F)),F}function w(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),M.destroy()}}function E(M){l.remove(M)}function W(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:R,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:W}}function yg(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Mg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,m,g,x,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),e++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||Mg),n.length>1&&n.sort(d||Tc),s.length>1&&s.sort(d||Tc)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function bg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new wc,i.set(n,[o])):s>=r.length?(o=new wc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ne};break;case"SpotLight":t={position:new P,direction:new P,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function Tg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wg=0;function Ag(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Eg(i,e){let t=new Sg,n=Tg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,o=new dt,a=new dt;function l(h,u){let d=0,m=0,g=0;for(let te=0;te<9;te++)s.probe[te].set(0,0,0);let x=0,p=0,f=0,S=0,v=0,b=0,R=0,w=0,E=0,W=0,M=0;h.sort(Ag);let A=u===!0?Math.PI:1;for(let te=0,ae=h.length;te<ae;te++){let D=h[te],O=D.color,B=D.intensity,z=D.distance,X=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=O.r*B*A,m+=O.g*B*A,g+=O.b*B*A;else if(D.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(D.sh.coefficients[q],B);M++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity*A),D.castShadow){let ne=D.shadow,j=n.get(D);j.shadowBias=ne.bias,j.shadowNormalBias=ne.normalBias,j.shadowRadius=ne.radius,j.shadowMapSize=ne.mapSize,s.directionalShadow[x]=j,s.directionalShadowMap[x]=X,s.directionalShadowMatrix[x]=D.shadow.matrix,b++}s.directional[x]=q,x++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(O).multiplyScalar(B*A),q.distance=z,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,s.spot[f]=q;let ne=D.shadow;if(D.map&&(s.spotLightMap[E]=D.map,E++,ne.updateMatrices(D),D.castShadow&&W++),s.spotLightMatrix[f]=ne.matrix,D.castShadow){let j=n.get(D);j.shadowBias=ne.bias,j.shadowNormalBias=ne.normalBias,j.shadowRadius=ne.radius,j.shadowMapSize=ne.mapSize,s.spotShadow[f]=j,s.spotShadowMap[f]=X,w++}f++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(O).multiplyScalar(B),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),s.rectArea[S]=q,S++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity*A),q.distance=D.distance,q.decay=D.decay,D.castShadow){let ne=D.shadow,j=n.get(D);j.shadowBias=ne.bias,j.shadowNormalBias=ne.normalBias,j.shadowRadius=ne.radius,j.shadowMapSize=ne.mapSize,j.shadowCameraNear=ne.camera.near,j.shadowCameraFar=ne.camera.far,s.pointShadow[p]=j,s.pointShadowMap[p]=X,s.pointShadowMatrix[p]=D.shadow.matrix,R++}s.point[p]=q,p++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(B*A),q.groundColor.copy(D.groundColor).multiplyScalar(B*A),s.hemi[v]=q,v++}}S>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=we.LTC_FLOAT_1,s.rectAreaLTC2=we.LTC_FLOAT_2):(s.rectAreaLTC1=we.LTC_HALF_1,s.rectAreaLTC2=we.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=we.LTC_FLOAT_1,s.rectAreaLTC2=we.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=we.LTC_HALF_1,s.rectAreaLTC2=we.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=g;let F=s.hash;(F.directionalLength!==x||F.pointLength!==p||F.spotLength!==f||F.rectAreaLength!==S||F.hemiLength!==v||F.numDirectionalShadows!==b||F.numPointShadows!==R||F.numSpotShadows!==w||F.numSpotMaps!==E||F.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=S,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=w+E-W,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=M,F.directionalLength=x,F.pointLength=p,F.spotLength=f,F.rectAreaLength=S,F.hemiLength=v,F.numDirectionalShadows=b,F.numPointShadows=R,F.numSpotShadows=w,F.numSpotMaps=E,F.numLightProbes=M,s.version=wg++)}function c(h,u){let d=0,m=0,g=0,x=0,p=0,f=u.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let b=h[S];if(b.isDirectionalLight){let R=s.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(b.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),a.identity(),o.copy(b.matrixWorld),o.premultiply(f),a.extractRotation(o),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let R=s.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:s}}function Ac(i,e){let t=new Eg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cg(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Ac(i,e),t.set(r,[l])):o>=a.length?(l=new Ac(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var vo=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xo=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`;function Lg(i,e,t){let n=new Br,s=new le,r=new le,o=new zt,a=new vo({depthPacking:bu}),l=new xo,c={},h=t.maxTextureSize,u={[Kn]:Kt,[Kt]:Kn,[Ft]:Ft},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Rg,fragmentShader:Pg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new tt;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let f=this.type;this.render=function(w,E,W){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),te=i.state;te.setBlending(wn),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let ae=f!==Dn&&this.type===Dn,D=f===Dn&&this.type!==Dn;for(let O=0,B=w.length;O<B;O++){let z=w[O],X=z.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let q=X.getFrameExtents();if(s.multiply(q),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,X.mapSize.y=r.y)),X.map===null||ae===!0||D===!0){let j=this.type!==Dn?{minFilter:Bt,magFilter:Bt}:{};X.map!==null&&X.map.dispose(),X.map=new Yt(s.x,s.y,j),X.map.texture.name=z.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ne=X.getViewportCount();for(let j=0;j<ne;j++){let de=X.getViewport(j);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),te.viewport(o),X.updateMatrices(z,j),n=X.getFrustum(),b(E,W,X.camera,z,this.type)}X.isPointLightShadow!==!0&&this.type===Dn&&S(X,W),X.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(M,A,F)};function S(w,E){let W=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,W,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,W,m,x,null)}function v(w,E,W,M){let A=null,F=W.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)A=F;else if(A=W.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let te=A.uuid,ae=E.uuid,D=c[te];D===void 0&&(D={},c[te]=D);let O=D[ae];O===void 0&&(O=A.clone(),D[ae]=O,E.addEventListener("dispose",R)),A=O}if(A.visible=E.visible,A.wireframe=E.wireframe,M===Dn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:u[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,W.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let te=i.properties.get(A);te.light=W}return A}function b(w,E,W,M,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Dn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld);let ae=e.update(w),D=w.material;if(Array.isArray(D)){let O=ae.groups;for(let B=0,z=O.length;B<z;B++){let X=O[B],q=D[X.materialIndex];if(q&&q.visible){let ne=v(w,q,M,A);w.onBeforeShadow(i,w,E,W,ae,ne,X),i.renderBufferDirect(W,null,ae,ne,w,X),w.onAfterShadow(i,w,E,W,ae,ne,X)}}}else if(D.visible){let O=v(w,D,M,A);w.onBeforeShadow(i,w,E,W,ae,O,null),i.renderBufferDirect(W,null,ae,O,w,null),w.onAfterShadow(i,w,E,W,ae,O,null)}}let te=w.children;for(let ae=0,D=te.length;ae<D;ae++)b(te[ae],E,W,M,A)}function R(w){w.target.removeEventListener("dispose",R);for(let W in c){let M=c[W],A=w.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function Ig(i,e,t){let n=t.isWebGL2;function s(){let U=!1,ue=new zt,ve=null,Be=new zt(0,0,0,0);return{setMask:function(Ie){ve!==Ie&&!U&&(i.colorMask(Ie,Ie,Ie,Ie),ve=Ie)},setLocked:function(Ie){U=Ie},setClear:function(Ie,nt,Ye,Rt,Ot){Ot===!0&&(Ie*=Rt,nt*=Rt,Ye*=Rt),ue.set(Ie,nt,Ye,Rt),Be.equals(ue)===!1&&(i.clearColor(Ie,nt,Ye,Rt),Be.copy(ue))},reset:function(){U=!1,ve=null,Be.set(-1,0,0,0)}}}function r(){let U=!1,ue=null,ve=null,Be=null;return{setTest:function(Ie){Ie?ke(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(Ie){ue!==Ie&&!U&&(i.depthMask(Ie),ue=Ie)},setFunc:function(Ie){if(ve!==Ie){switch(Ie){case nu:i.depthFunc(i.NEVER);break;case iu:i.depthFunc(i.ALWAYS);break;case su:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case ru:i.depthFunc(i.EQUAL);break;case au:i.depthFunc(i.GEQUAL);break;case ou:i.depthFunc(i.GREATER);break;case lu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ie}},setLocked:function(Ie){U=Ie},setClear:function(Ie){Be!==Ie&&(i.clearDepth(Ie),Be=Ie)},reset:function(){U=!1,ue=null,ve=null,Be=null}}}function o(){let U=!1,ue=null,ve=null,Be=null,Ie=null,nt=null,Ye=null,Rt=null,Ot=null;return{setTest:function(pt){U||(pt?ke(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(pt){ue!==pt&&!U&&(i.stencilMask(pt),ue=pt)},setFunc:function(pt,Et,$t){(ve!==pt||Be!==Et||Ie!==$t)&&(i.stencilFunc(pt,Et,$t),ve=pt,Be=Et,Ie=$t)},setOp:function(pt,Et,$t){(nt!==pt||Ye!==Et||Rt!==$t)&&(i.stencilOp(pt,Et,$t),nt=pt,Ye=Et,Rt=$t)},setLocked:function(pt){U=pt},setClear:function(pt){Ot!==pt&&(i.clearStencil(pt),Ot=pt)},reset:function(){U=!1,ue=null,ve=null,Be=null,Ie=null,nt=null,Ye=null,Rt=null,Ot=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,x=[],p=null,f=!1,S=null,v=null,b=null,R=null,w=null,E=null,W=null,M=new Ne(0,0,0),A=0,F=!1,te=null,ae=null,D=null,O=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,q=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),X=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),X=q>=2);let j=null,de={},G=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),ye=new zt().fromArray(G),Re=new zt().fromArray(ie);function Te(U,ue,ve,Be){let Ie=new Uint8Array(4),nt=i.createTexture();i.bindTexture(U,nt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<ve;Ye++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(ue,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(ue+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return nt}let fe={};fe[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(fe[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ke(i.DEPTH_TEST),l.setFunc(br),N(!1),y(al),ke(i.CULL_FACE),k(wn);function ke(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function Pe(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Fe(U,ue){return m[U]!==ue?(i.bindFramebuffer(U,ue),m[U]=ue,n&&(U===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ue),U===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ue)),!0):!1}function L(U,ue){let ve=x,Be=!1;if(U)if(ve=g.get(ue),ve===void 0&&(ve=[],g.set(ue,ve)),U.isWebGLMultipleRenderTargets){let Ie=U.texture;if(ve.length!==Ie.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,Ye=Ie.length;nt<Ye;nt++)ve[nt]=i.COLOR_ATTACHMENT0+nt;ve.length=Ie.length,Be=!0}}else ve[0]!==i.COLOR_ATTACHMENT0&&(ve[0]=i.COLOR_ATTACHMENT0,Be=!0);else ve[0]!==i.BACK&&(ve[0]=i.BACK,Be=!0);Be&&(t.isWebGL2?i.drawBuffers(ve):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ve))}function pe(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let ee={[ui]:i.FUNC_ADD,[Vh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};if(n)ee[cl]=i.MIN,ee[hl]=i.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(ee[cl]=U.MIN_EXT,ee[hl]=U.MAX_EXT)}let se={[Hh]:i.ZERO,[Wh]:i.ONE,[Xh]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[Kh]:i.SRC_ALPHA_SATURATE,[Jh]:i.DST_COLOR,[Yh]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[$h]:i.ONE_MINUS_DST_COLOR,[Zh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Qh]:i.ONE_MINUS_CONSTANT_COLOR,[eu]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function k(U,ue,ve,Be,Ie,nt,Ye,Rt,Ot,pt){if(U===wn){f===!0&&(Pe(i.BLEND),f=!1);return}if(f===!1&&(ke(i.BLEND),f=!0),U!==kh){if(U!==S||pt!==F){if((v!==ui||w!==ui)&&(i.blendEquation(i.FUNC_ADD),v=ui,w=ui),pt)switch(U){case Zn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ft:i.blendFunc(i.ONE,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ft:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,R=null,E=null,W=null,M.set(0,0,0),A=0,S=U,F=pt}return}Ie=Ie||ue,nt=nt||ve,Ye=Ye||Be,(ue!==v||Ie!==w)&&(i.blendEquationSeparate(ee[ue],ee[Ie]),v=ue,w=Ie),(ve!==b||Be!==R||nt!==E||Ye!==W)&&(i.blendFuncSeparate(se[ve],se[Be],se[nt],se[Ye]),b=ve,R=Be,E=nt,W=Ye),(Rt.equals(M)===!1||Ot!==A)&&(i.blendColor(Rt.r,Rt.g,Rt.b,Ot),M.copy(Rt),A=Ot),S=U,F=!1}function be(U,ue){U.side===Ft?Pe(i.CULL_FACE):ke(i.CULL_FACE);let ve=U.side===Kt;ue&&(ve=!ve),N(ve),U.blending===Zn&&U.transparent===!1?k(wn):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Be=U.stencilWrite;c.setTest(Be),Be&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),I(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ke(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function N(U){te!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),te=U)}function y(U){U!==Oh?(ke(i.CULL_FACE),U!==ae&&(U===al?i.cullFace(i.BACK):U===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),ae=U}function _(U){U!==D&&(X&&i.lineWidth(U),D=U)}function I(U,ue,ve){U?(ke(i.POLYGON_OFFSET_FILL),(O!==ue||B!==ve)&&(i.polygonOffset(ue,ve),O=ue,B=ve)):Pe(i.POLYGON_OFFSET_FILL)}function J(U){U?ke(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Q(U){U===void 0&&(U=i.TEXTURE0+z-1),j!==U&&(i.activeTexture(U),j=U)}function H(U,ue,ve){ve===void 0&&(j===null?ve=i.TEXTURE0+z-1:ve=j);let Be=de[ve];Be===void 0&&(Be={type:void 0,texture:void 0},de[ve]=Be),(Be.type!==U||Be.texture!==ue)&&(j!==ve&&(i.activeTexture(ve),j=ve),i.bindTexture(U,ue||fe[U]),Be.type=U,Be.texture=ue)}function Me(){let U=de[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function C(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(U){ye.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ye.copy(U))}function Ke(U){Re.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function Ge(U,ue){let ve=u.get(ue);ve===void 0&&(ve=new WeakMap,u.set(ue,ve));let Be=ve.get(U);Be===void 0&&(Be=i.getUniformBlockIndex(ue,U.name),ve.set(U,Be))}function Ze(U,ue){let Be=u.get(ue).get(U);h.get(ue)!==Be&&(i.uniformBlockBinding(ue,Be,U.__bindingPointIndex),h.set(ue,Be))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},j=null,de={},m={},g=new WeakMap,x=[],p=null,f=!1,S=null,v=null,b=null,R=null,w=null,E=null,W=null,M=new Ne(0,0,0),A=0,F=!1,te=null,ae=null,D=null,O=null,B=null,ye.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ke,disable:Pe,bindFramebuffer:Fe,drawBuffers:L,useProgram:pe,setBlending:k,setMaterial:be,setFlipSided:N,setCullFace:y,setLineWidth:_,setPolygonOffset:I,setScissorTest:J,activeTexture:Q,bindTexture:H,unbindTexture:Me,compressedTexImage2D:he,compressedTexImage3D:me,texImage2D:ge,texImage3D:ce,updateUBOMapping:Ge,uniformBlockBinding:Ze,texStorage2D:C,texStorage3D:oe,texSubImage2D:Se,texSubImage3D:ze,compressedTexSubImage2D:re,compressedTexSubImage3D:Oe,scissor:Le,viewport:Ke,reset:_e}}function Ug(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return m?new OffscreenCanvas(y,_):As("canvas")}function x(y,_,I,J){let Q=1;if((y.width>J||y.height>J)&&(Q=J/Math.max(y.width,y.height)),Q<1||_===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){let H=_?Rr:Math.floor,Me=H(Q*y.width),he=H(Q*y.height);u===void 0&&(u=g(Me,he));let me=I?g(Me,he):u;return me.width=Me,me.height=he,me.getContext("2d").drawImage(y,0,0,Me,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+Me+"x"+he+")."),me}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function p(y){return ro(y.width)&&ro(y.height)}function f(y){return a?!1:y.wrapS!==xn||y.wrapT!==xn||y.minFilter!==Bt&&y.minFilter!==hn}function S(y,_){return y.generateMipmaps&&_&&y.minFilter!==Bt&&y.minFilter!==hn}function v(y){i.generateMipmap(y)}function b(y,_,I,J,Q=!1){if(a===!1)return _;if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let H=_;if(_===i.RED&&(I===i.FLOAT&&(H=i.R32F),I===i.HALF_FLOAT&&(H=i.R16F),I===i.UNSIGNED_BYTE&&(H=i.R8)),_===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(H=i.R8UI),I===i.UNSIGNED_SHORT&&(H=i.R16UI),I===i.UNSIGNED_INT&&(H=i.R32UI),I===i.BYTE&&(H=i.R8I),I===i.SHORT&&(H=i.R16I),I===i.INT&&(H=i.R32I)),_===i.RG&&(I===i.FLOAT&&(H=i.RG32F),I===i.HALF_FLOAT&&(H=i.RG16F),I===i.UNSIGNED_BYTE&&(H=i.RG8)),_===i.RGBA){let Me=Q?wr:ct.getTransfer(J);I===i.FLOAT&&(H=i.RGBA32F),I===i.HALF_FLOAT&&(H=i.RGBA16F),I===i.UNSIGNED_BYTE&&(H=Me===mt?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function R(y,_,I){return S(y,I)===!0||y.isFramebufferTexture&&y.minFilter!==Bt&&y.minFilter!==hn?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function w(y){return y===Bt||y===ul||y===_a?i.NEAREST:i.LINEAR}function E(y){let _=y.target;_.removeEventListener("dispose",E),M(_),_.isVideoTexture&&h.delete(_)}function W(y){let _=y.target;_.removeEventListener("dispose",W),F(_)}function M(y){let _=n.get(y);if(_.__webglInit===void 0)return;let I=y.source,J=d.get(I);if(J){let Q=J[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(y),Object.keys(J).length===0&&d.delete(I)}n.remove(y)}function A(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let I=y.source,J=d.get(I);delete J[_.__cacheKey],o.memory.textures--}function F(y){let _=y.texture,I=n.get(y),J=n.get(_);if(J.__webglTexture!==void 0&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let H=0;H<I.__webglFramebuffer[Q].length;H++)i.deleteFramebuffer(I.__webglFramebuffer[Q][H]);else i.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)i.deleteFramebuffer(I.__webglFramebuffer[Q]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let Q=0,H=_.length;Q<H;Q++){let Me=n.get(_[Q]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),o.memory.textures--),n.remove(_[Q])}n.remove(_),n.remove(y)}let te=0;function ae(){te=0}function D(){let y=te;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),te+=1,y}function O(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function B(y,_){let I=n.get(y);if(y.isVideoTexture&&be(y),y.isRenderTargetTexture===!1&&y.version>0&&I.__version!==y.version){let J=y.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ye(I,y,_);return}}t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+_)}function z(y,_){let I=n.get(y);if(y.version>0&&I.__version!==y.version){ye(I,y,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+_)}function X(y,_){let I=n.get(y);if(y.version>0&&I.__version!==y.version){ye(I,y,_);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+_)}function q(y,_){let I=n.get(y);if(y.version>0&&I.__version!==y.version){Re(I,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+_)}let ne={[no]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[io]:i.MIRRORED_REPEAT},j={[Bt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[du]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},de={[wu]:i.NEVER,[Lu]:i.ALWAYS,[Au]:i.LESS,[Jc]:i.LEQUAL,[Eu]:i.EQUAL,[Pu]:i.GEQUAL,[Cu]:i.GREATER,[Ru]:i.NOTEQUAL};function G(y,_,I){if(I?(i.texParameteri(y,i.TEXTURE_WRAP_S,ne[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,ne[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,ne[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,j[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,j[_.minFilter])):(i.texParameteri(y,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(y,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==xn||_.wrapT!==xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(y,i.TEXTURE_MAG_FILTER,w(_.magFilter)),i.texParameteri(y,i.TEXTURE_MIN_FILTER,w(_.minFilter)),_.minFilter!==Bt&&_.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,de[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Bt||_.minFilter!==_a&&_.minFilter!==Ts||_.type===qn&&e.has("OES_texture_float_linear")===!1||a===!1&&_.type===yn&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(y,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function ie(y,_){let I=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",E));let J=_.source,Q=d.get(J);Q===void 0&&(Q={},d.set(J,Q));let H=O(_);if(H!==y.__cacheKey){Q[H]===void 0&&(Q[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,I=!0),Q[H].usedTimes++;let Me=Q[y.__cacheKey];Me!==void 0&&(Q[y.__cacheKey].usedTimes--,Me.usedTimes===0&&A(_)),y.__cacheKey=H,y.__webglTexture=Q[H].texture}return I}function ye(y,_,I){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let Q=ie(y,_),H=_.source;t.bindTexture(J,y.__webglTexture,i.TEXTURE0+I);let Me=n.get(H);if(H.version!==Me.__version||Q===!0){t.activeTexture(i.TEXTURE0+I);let he=ct.getPrimaries(ct.workingColorSpace),me=_.colorSpace===un?null:ct.getPrimaries(_.colorSpace),Se=_.colorSpace===un||he===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ze=f(_)&&p(_.image)===!1,re=x(_.image,ze,!1,s.maxTextureSize);re=N(_,re);let Oe=p(re)||a,C=r.convert(_.format,_.colorSpace),oe=r.convert(_.type),ge=b(_.internalFormat,C,oe,_.colorSpace,_.isVideoTexture);G(J,_,Oe);let ce,Le=_.mipmaps,Ke=a&&_.isVideoTexture!==!0&&ge!==Yc,Ge=Me.__version===void 0||Q===!0,Ze=R(_,re,Oe);if(_.isDepthTexture)ge=i.DEPTH_COMPONENT,a?_.type===qn?ge=i.DEPTH_COMPONENT32F:_.type===Xn?ge=i.DEPTH_COMPONENT24:_.type===fi?ge=i.DEPTH24_STENCIL8:ge=i.DEPTH_COMPONENT16:_.type===qn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===pi&&ge===i.DEPTH_COMPONENT&&_.type!==Ho&&_.type!==Xn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=Xn,oe=r.convert(_.type)),_.format===Qi&&ge===i.DEPTH_COMPONENT&&(ge=i.DEPTH_STENCIL,_.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=fi,oe=r.convert(_.type))),Ge&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ge,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ge,re.width,re.height,0,C,oe,null));else if(_.isDataTexture)if(Le.length>0&&Oe){Ke&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ze,ge,Le[0].width,Le[0].height);for(let _e=0,U=Le.length;_e<U;_e++)ce=Le[_e],Ke?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ce.width,ce.height,C,oe,ce.data):t.texImage2D(i.TEXTURE_2D,_e,ge,ce.width,ce.height,0,C,oe,ce.data);_.generateMipmaps=!1}else Ke?(Ge&&t.texStorage2D(i.TEXTURE_2D,Ze,ge,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,C,oe,re.data)):t.texImage2D(i.TEXTURE_2D,0,ge,re.width,re.height,0,C,oe,re.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ke&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ge,Le[0].width,Le[0].height,re.depth);for(let _e=0,U=Le.length;_e<U;_e++)ce=Le[_e],_.format!==_n?C!==null?Ke?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ce.width,ce.height,re.depth,C,ce.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ge,ce.width,ce.height,re.depth,0,ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ce.width,ce.height,re.depth,C,oe,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ge,ce.width,ce.height,re.depth,0,C,oe,ce.data)}else{Ke&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ze,ge,Le[0].width,Le[0].height);for(let _e=0,U=Le.length;_e<U;_e++)ce=Le[_e],_.format!==_n?C!==null?Ke?t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ce.width,ce.height,C,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ge,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ce.width,ce.height,C,oe,ce.data):t.texImage2D(i.TEXTURE_2D,_e,ge,ce.width,ce.height,0,C,oe,ce.data)}else if(_.isDataArrayTexture)Ke?(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,ge,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,C,oe,re.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,re.width,re.height,re.depth,0,C,oe,re.data);else if(_.isData3DTexture)Ke?(Ge&&t.texStorage3D(i.TEXTURE_3D,Ze,ge,re.width,re.height,re.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,C,oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,ge,re.width,re.height,re.depth,0,C,oe,re.data);else if(_.isFramebufferTexture){if(Ge)if(Ke)t.texStorage2D(i.TEXTURE_2D,Ze,ge,re.width,re.height);else{let _e=re.width,U=re.height;for(let ue=0;ue<Ze;ue++)t.texImage2D(i.TEXTURE_2D,ue,ge,_e,U,0,C,oe,null),_e>>=1,U>>=1}}else if(Le.length>0&&Oe){Ke&&Ge&&t.texStorage2D(i.TEXTURE_2D,Ze,ge,Le[0].width,Le[0].height);for(let _e=0,U=Le.length;_e<U;_e++)ce=Le[_e],Ke?t.texSubImage2D(i.TEXTURE_2D,_e,0,0,C,oe,ce):t.texImage2D(i.TEXTURE_2D,_e,ge,C,oe,ce);_.generateMipmaps=!1}else Ke?(Ge&&t.texStorage2D(i.TEXTURE_2D,Ze,ge,re.width,re.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,C,oe,re)):t.texImage2D(i.TEXTURE_2D,0,ge,C,oe,re);S(_,Oe)&&v(J),Me.__version=H.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Re(y,_,I){if(_.image.length!==6)return;let J=ie(y,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+I);let H=n.get(Q);if(Q.version!==H.__version||J===!0){t.activeTexture(i.TEXTURE0+I);let Me=ct.getPrimaries(ct.workingColorSpace),he=_.colorSpace===un?null:ct.getPrimaries(_.colorSpace),me=_.colorSpace===un||Me===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Se=_.isCompressedTexture||_.image[0].isCompressedTexture,ze=_.image[0]&&_.image[0].isDataTexture,re=[];for(let _e=0;_e<6;_e++)!Se&&!ze?re[_e]=x(_.image[_e],!1,!0,s.maxCubemapSize):re[_e]=ze?_.image[_e].image:_.image[_e],re[_e]=N(_,re[_e]);let Oe=re[0],C=p(Oe)||a,oe=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),ce=b(_.internalFormat,oe,ge,_.colorSpace),Le=a&&_.isVideoTexture!==!0,Ke=H.__version===void 0||J===!0,Ge=R(_,Oe,C);G(i.TEXTURE_CUBE_MAP,_,C);let Ze;if(Se){Le&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ce,Oe.width,Oe.height);for(let _e=0;_e<6;_e++){Ze=re[_e].mipmaps;for(let U=0;U<Ze.length;U++){let ue=Ze[U];_.format!==_n?oe!==null?Le?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U,0,0,ue.width,ue.height,oe,ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U,ce,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U,0,0,ue.width,ue.height,oe,ge,ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U,ce,ue.width,ue.height,0,oe,ge,ue.data)}}}else{Ze=_.mipmaps,Le&&Ke&&(Ze.length>0&&Ge++,t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ce,re[0].width,re[0].height));for(let _e=0;_e<6;_e++)if(ze){Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,re[_e].width,re[_e].height,oe,ge,re[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,re[_e].width,re[_e].height,0,oe,ge,re[_e].data);for(let U=0;U<Ze.length;U++){let ve=Ze[U].image[_e].image;Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U+1,0,0,ve.width,ve.height,oe,ge,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U+1,ce,ve.width,ve.height,0,oe,ge,ve.data)}}else{Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,oe,ge,re[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ce,oe,ge,re[_e]);for(let U=0;U<Ze.length;U++){let ue=Ze[U];Le?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U+1,0,0,oe,ge,ue.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,U+1,ce,oe,ge,ue.image[_e])}}}S(_,C)&&v(i.TEXTURE_CUBE_MAP),H.__version=Q.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Te(y,_,I,J,Q,H){let Me=r.convert(I.format,I.colorSpace),he=r.convert(I.type),me=b(I.internalFormat,Me,he,I.colorSpace);if(!n.get(_).__hasExternalTextures){let ze=Math.max(1,_.width>>H),re=Math.max(1,_.height>>H);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,H,me,ze,re,_.depth,0,Me,he,null):t.texImage2D(Q,H,me,ze,re,0,Me,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),k(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,n.get(I).__webglTexture,0,se(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,n.get(I).__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(y,_,I){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer&&!_.stencilBuffer){let J=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(I||k(_)){let Q=_.depthTexture;Q&&Q.isDepthTexture&&(Q.type===qn?J=i.DEPTH_COMPONENT32F:Q.type===Xn&&(J=i.DEPTH_COMPONENT24));let H=se(_);k(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H,J,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,H,J,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,y)}else if(_.depthBuffer&&_.stencilBuffer){let J=se(_);I&&k(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):k(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,y)}else{let J=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let Q=0;Q<J.length;Q++){let H=J[Q],Me=r.convert(H.format,H.colorSpace),he=r.convert(H.type),me=b(H.internalFormat,Me,he,H.colorSpace),Se=se(_);I&&k(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,me,_.width,_.height):k(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,me,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,me,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ke(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),B(_.depthTexture,0);let J=n.get(_.depthTexture).__webglTexture,Q=se(_);if(_.depthTexture.format===pi)k(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===Qi)k(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Pe(y){let _=n.get(y),I=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ke(_.__webglFramebuffer,y)}else if(I){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]=i.createRenderbuffer(),fe(_.__webglDepthbuffer[J],y,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),fe(_.__webglDepthbuffer,y,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(y,_,I){let J=n.get(y);_!==void 0&&Te(J.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Pe(y)}function L(y){let _=y.texture,I=n.get(y),J=n.get(_);y.addEventListener("dispose",W),y.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,o.memory.textures++);let Q=y.isWebGLCubeRenderTarget===!0,H=y.isWebGLMultipleRenderTargets===!0,Me=p(y)||a;if(Q){I.__webglFramebuffer=[];for(let he=0;he<6;he++)if(a&&_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer[he]=[];for(let me=0;me<_.mipmaps.length;me++)I.__webglFramebuffer[he][me]=i.createFramebuffer()}else I.__webglFramebuffer[he]=i.createFramebuffer()}else{if(a&&_.mipmaps&&_.mipmaps.length>0){I.__webglFramebuffer=[];for(let he=0;he<_.mipmaps.length;he++)I.__webglFramebuffer[he]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(H)if(s.drawBuffers){let he=y.texture;for(let me=0,Se=he.length;me<Se;me++){let ze=n.get(he[me]);ze.__webglTexture===void 0&&(ze.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&y.samples>0&&k(y)===!1){let he=H?_:[_];I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let me=0;me<he.length;me++){let Se=he[me];I.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[me]);let ze=r.convert(Se.format,Se.colorSpace),re=r.convert(Se.type),Oe=b(Se.internalFormat,ze,re,Se.colorSpace,y.isXRRenderTarget===!0),C=se(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,C,Oe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,I.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(I.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),G(i.TEXTURE_CUBE_MAP,_,Me);for(let he=0;he<6;he++)if(a&&_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)Te(I.__webglFramebuffer[he][me],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,me);else Te(I.__webglFramebuffer[he],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);S(_,Me)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){let he=y.texture;for(let me=0,Se=he.length;me<Se;me++){let ze=he[me],re=n.get(ze);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),G(i.TEXTURE_2D,ze,Me),Te(I.__webglFramebuffer,y,ze,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),S(ze,Me)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(a?he=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(he,J.__webglTexture),G(he,_,Me),a&&_.mipmaps&&_.mipmaps.length>0)for(let me=0;me<_.mipmaps.length;me++)Te(I.__webglFramebuffer[me],y,_,i.COLOR_ATTACHMENT0,he,me);else Te(I.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,he,0);S(_,Me)&&v(he),t.unbindTexture()}y.depthBuffer&&Pe(y)}function pe(y){let _=p(y)||a,I=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let J=0,Q=I.length;J<Q;J++){let H=I[J];if(S(H,_)){let Me=y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,he=n.get(H).__webglTexture;t.bindTexture(Me,he),v(Me),t.unbindTexture()}}}function ee(y){if(a&&y.samples>0&&k(y)===!1){let _=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],I=y.width,J=y.height,Q=i.COLOR_BUFFER_BIT,H=[],Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(y),me=y.isWebGLMultipleRenderTargets===!0;if(me)for(let Se=0;Se<_.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Se=0;Se<_.length;Se++){H.push(i.COLOR_ATTACHMENT0+Se),y.depthBuffer&&H.push(Me);let ze=he.__ignoreDepthValues!==void 0?he.__ignoreDepthValues:!1;if(ze===!1&&(y.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),me&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[Se]),ze===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Me]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Me])),me){let re=n.get(_[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,I,J,0,0,I,J,Q,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Se=0;Se<_.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,he.__webglColorRenderbuffer[Se]);let ze=n.get(_[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}}function se(y){return Math.min(s.maxSamples,y.samples)}function k(y){let _=n.get(y);return a&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function be(y){let _=o.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function N(y,_){let I=y.colorSpace,J=y.format,Q=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===so||I!==Fn&&I!==un&&(ct.getTransfer(I)===mt?a===!1?e.has("EXT_sRGB")===!0&&J===_n?(y.format=so,y.minFilter=hn,y.generateMipmaps=!1):_=Pr.sRGBToLinear(_):(J!==_n||Q!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),_}this.allocateTextureUnit=D,this.resetTextureUnits=ae,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=X,this.setTextureCube=q,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=k}function Dg(i,e,t){let n=t.isWebGL2;function s(r,o=un){let a,l=ct.getTransfer(o);if(r===$n)return i.UNSIGNED_BYTE;if(r===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===fu)return i.BYTE;if(r===pu)return i.SHORT;if(r===Ho)return i.UNSIGNED_SHORT;if(r===Vc)return i.INT;if(r===Xn)return i.UNSIGNED_INT;if(r===qn)return i.FLOAT;if(r===yn)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===mu)return i.ALPHA;if(r===_n)return i.RGBA;if(r===gu)return i.LUMINANCE;if(r===vu)return i.LUMINANCE_ALPHA;if(r===pi)return i.DEPTH_COMPONENT;if(r===Qi)return i.DEPTH_STENCIL;if(r===so)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===xu)return i.RED;if(r===Wc)return i.RED_INTEGER;if(r===_u)return i.RG;if(r===Xc)return i.RG_INTEGER;if(r===qc)return i.RGBA_INTEGER;if(r===ya||r===Ma||r===ba||r===Sa)if(l===mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ba)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ma)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ba)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dl||r===fl||r===pl||r===ml)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===dl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ml)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gl||r===vl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===gl)return l===mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===vl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xl||r===_l||r===yl||r===Ml||r===bl||r===Sl||r===Tl||r===wl||r===Al||r===El||r===Cl||r===Rl||r===Pl||r===Ll)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===xl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_l)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ml)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Tl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Al)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===El)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Cl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pl)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ll)return l===mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ta||r===Il||r===Ul)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ta)return l===mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Il)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ul)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yu||r===Dl||r===Nl||r===Fl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ta)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Dl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Fl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fi?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var _o=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yo=class extends An{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,x=t.getContextAttributes(),p=null,f=null,S=[],v=[],b=new le,R=null,w=new qt;w.layers.enable(1),w.viewport=new zt;let E=new qt;E.layers.enable(2),E.viewport=new zt;let W=[w,E],M=new _o;M.layers.enable(1),M.layers.enable(2);let A=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=S[G];return ie===void 0&&(ie=new ys,S[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=S[G];return ie===void 0&&(ie=new ys,S[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=S[G];return ie===void 0&&(ie=new ys,S[G]=ie),ie.getHandSpace()};function te(G){let ie=v.indexOf(G.inputSource);if(ie===-1)return;let ye=S[ie];ye!==void 0&&(ye.update(G.inputSource,G.frame,c||o),ye.dispatchEvent({type:G.type,data:G.inputSource}))}function ae(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",ae),s.removeEventListener("inputsourceschange",D);for(let G=0;G<S.length;G++){let ie=v[G];ie!==null&&(v[G]=null,S[G].disconnect(ie))}A=null,F=null,e.setRenderTarget(p),m=null,d=null,u=null,s=null,f=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",ae),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ie={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new Yt(m.framebufferWidth,m.framebufferHeight,{format:_n,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ie=null,ye=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Qi:pi,ye=x.stencil?fi:Xn);let Te={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new Yt(d.textureWidth,d.textureHeight,{format:_n,type:$n,depthTexture:new kr(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let fe=e.properties.get(f);fe.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(G){for(let ie=0;ie<G.removed.length;ie++){let ye=G.removed[ie],Re=v.indexOf(ye);Re>=0&&(v[Re]=null,S[Re].disconnect(ye))}for(let ie=0;ie<G.added.length;ie++){let ye=G.added[ie],Re=v.indexOf(ye);if(Re===-1){for(let fe=0;fe<S.length;fe++)if(fe>=v.length){v.push(ye),Re=fe;break}else if(v[fe]===null){v[fe]=ye,Re=fe;break}if(Re===-1)break}let Te=S[Re];Te&&Te.connect(ye)}}let O=new P,B=new P;function z(G,ie,ye){O.setFromMatrixPosition(ie.matrixWorld),B.setFromMatrixPosition(ye.matrixWorld);let Re=O.distanceTo(B),Te=ie.projectionMatrix.elements,fe=ye.projectionMatrix.elements,ke=Te[14]/(Te[10]-1),Pe=Te[14]/(Te[10]+1),Fe=(Te[9]+1)/Te[5],L=(Te[9]-1)/Te[5],pe=(Te[8]-1)/Te[0],ee=(fe[8]+1)/fe[0],se=ke*pe,k=ke*ee,be=Re/(-pe+ee),N=be*-pe;ie.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(N),G.translateZ(be),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let y=ke+be,_=Pe+be,I=se-N,J=k+(Re-N),Q=Fe*Pe/_*y,H=L*Pe/_*y;G.projectionMatrix.makePerspective(I,J,Q,H,y,_),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function X(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;M.near=E.near=w.near=G.near,M.far=E.far=w.far=G.far,(A!==M.near||F!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,F=M.far);let ie=G.parent,ye=M.cameras;X(M,ie);for(let Re=0;Re<ye.length;Re++)X(ye[Re],ie);ye.length===2?z(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),q(G,M,ie)};function q(G,ie,ye){ye===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(ye.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ws*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)};let ne=null;function j(G,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){let ye=h.views;m!==null&&(e.setRenderTargetFramebuffer(f,m.framebuffer),e.setRenderTarget(f));let Re=!1;ye.length!==M.cameras.length&&(M.cameras.length=0,Re=!0);for(let Te=0;Te<ye.length;Te++){let fe=ye[Te],ke=null;if(m!==null)ke=m.getViewport(fe);else{let Fe=u.getViewSubImage(d,fe);ke=Fe.viewport,Te===0&&(e.setRenderTargetTextures(f,Fe.colorTexture,d.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(f))}let Pe=W[Te];Pe===void 0&&(Pe=new qt,Pe.layers.enable(Te),Pe.viewport=new zt,W[Te]=Pe),Pe.matrix.fromArray(fe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(fe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ke.x,ke.y,ke.width,ke.height),Te===0&&(M.matrix.copy(Pe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Re===!0&&M.cameras.push(Pe)}}for(let ye=0;ye<S.length;ye++){let Re=v[ye],Te=S[ye];Re!==null&&Te!==void 0&&Te.update(Re,ie,c||o)}ne&&ne(G,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let de=new Qc;de.setAnimationLoop(j),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}};function Fg(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,jc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,v,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,S,v):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Kt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Kt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=e.get(f).envMap;if(S&&(p.envMap.value=S,p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*v,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Kt&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){let b=v.program;n.uniformBlockBinding(S,b)}function c(S,v){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",p));let R=v.program;n.updateUBOMapping(S,R);let w=e.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){let v=u();S.__bindingPointIndex=v;let b=i.createBuffer(),R=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],b=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let W=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,A=W.length;M<A;M++){let F=W[M];if(m(F,w,M,R)===!0){let te=F.__offset,ae=Array.isArray(F.value)?F.value:[F.value],D=0;for(let O=0;O<ae.length;O++){let B=ae[O],z=x(B);typeof B=="number"||typeof B=="boolean"?(F.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,te+D,F.__data)):B.isMatrix3?(F.__data[0]=B.elements[0],F.__data[1]=B.elements[1],F.__data[2]=B.elements[2],F.__data[3]=0,F.__data[4]=B.elements[3],F.__data[5]=B.elements[4],F.__data[6]=B.elements[5],F.__data[7]=0,F.__data[8]=B.elements[6],F.__data[9]=B.elements[7],F.__data[10]=B.elements[8],F.__data[11]=0):(B.toArray(F.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,te,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,v,b,R){let w=S.value,E=v+"_"+b;if(R[E]===void 0)return typeof w=="number"||typeof w=="boolean"?R[E]=w:R[E]=w.clone(),!0;{let W=R[E];if(typeof w=="number"||typeof w=="boolean"){if(W!==w)return R[E]=w,!0}else if(W.equals(w)===!1)return W.copy(w),!0}return!1}function g(S){let v=S.uniforms,b=0,R=16;for(let E=0,W=v.length;E<W;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let A=0,F=M.length;A<F;A++){let te=M[A],ae=Array.isArray(te.value)?te.value:[te.value];for(let D=0,O=ae.length;D<O;D++){let B=ae[D],z=x(B),X=b%R;X!==0&&R-X<z.boundary&&(b+=R-X),te.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=b,b+=z.storage}}}let w=b%R;return w>0&&(b+=R-w),S.__size=b,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function p(S){let v=S.target;v.removeEventListener("dispose",p);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var Cs=class{constructor(e={}){let{canvas:t=qu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,f=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this._useLegacyLights=!1,this.toneMapping=Jn,this.toneMappingExposure=1;let v=this,b=!1,R=0,w=0,E=null,W=-1,M=null,A=new zt,F=new zt,te=null,ae=new Ne(0),D=0,O=t.width,B=t.height,z=1,X=null,q=null,ne=new zt(0,0,O,B),j=new zt(0,0,O,B),de=!1,G=new Br,ie=!1,ye=!1,Re=null,Te=new dt,fe=new le,ke=new P,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Fe(){return E===null?z:1}let L=n;function pe(T,V){for(let $=0;$<T.length;$++){let K=T[$],Z=t.getContext(K,V);if(Z!==null)return Z}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){let V=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&V.shift(),L=pe(V,T),L===null)throw pe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ee,se,k,be,N,y,_,I,J,Q,H,Me,he,me,Se,ze,re,Oe,C,oe,ge,ce,Le,Ke;function Ge(){ee=new nm(L),se=new $p(L,ee,e),ee.init(se),ce=new Dg(L,ee,se),k=new Ig(L,ee,se),be=new rm(L),N=new yg,y=new Ug(L,ee,k,N,se,ce,be),_=new jp(v),I=new tm(v),J=new dd(L,se),Le=new Zp(L,ee,J,se),Q=new im(L,J,be,Le),H=new cm(L,Q,J,be),C=new lm(L,se,y),ze=new Kp(N),Me=new _g(v,_,I,ee,se,Le,ze),he=new Fg(v,N),me=new bg,Se=new Cg(ee,se),Oe=new Yp(v,_,I,k,H,d,l),re=new Lg(v,H,se),Ke=new Og(L,be,se,k),oe=new Jp(L,ee,be,se),ge=new sm(L,ee,be,se),be.programs=Me.programs,v.capabilities=se,v.extensions=ee,v.properties=N,v.renderLists=me,v.shadowMap=re,v.state=k,v.info=be}Ge();let Ze=new yo(v,L);this.xr=Ze,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(O,B,!1))},this.getSize=function(T){return T.set(O,B)},this.setSize=function(T,V,$=!0){if(Ze.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,B=V,t.width=Math.floor(T*z),t.height=Math.floor(V*z),$===!0&&(t.style.width=T+"px",t.style.height=V+"px"),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(O*z,B*z).floor()},this.setDrawingBufferSize=function(T,V,$){O=T,B=V,z=$,t.width=Math.floor(T*$),t.height=Math.floor(V*$),this.setViewport(0,0,T,V)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(ne)},this.setViewport=function(T,V,$,K){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,V,$,K),k.viewport(A.copy(ne).multiplyScalar(z).floor())},this.getScissor=function(T){return T.copy(j)},this.setScissor=function(T,V,$,K){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,V,$,K),k.scissor(F.copy(j).multiplyScalar(z).floor())},this.getScissorTest=function(){return de},this.setScissorTest=function(T){k.setScissorTest(de=T)},this.setOpaqueSort=function(T){X=T},this.setTransparentSort=function(T){q=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(T=!0,V=!0,$=!0){let K=0;if(T){let Z=!1;if(E!==null){let Ee=E.texture.format;Z=Ee===qc||Ee===Xc||Ee===Wc}if(Z){let Ee=E.texture.type,Ue=Ee===$n||Ee===Xn||Ee===Ho||Ee===fi||Ee===Gc||Ee===Hc,Ve=Oe.getClearColor(),Xe=Oe.getClearAlpha(),je=Ve.r,He=Ve.g,qe=Ve.b;Ue?(m[0]=je,m[1]=He,m[2]=qe,m[3]=Xe,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=je,g[1]=He,g[2]=qe,g[3]=Xe,L.clearBufferiv(L.COLOR,0,g))}else K|=L.COLOR_BUFFER_BIT}V&&(K|=L.DEPTH_BUFFER_BIT),$&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),me.dispose(),Se.dispose(),N.dispose(),_.dispose(),I.dispose(),H.dispose(),Le.dispose(),Ke.dispose(),Me.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",Ot),Ze.removeEventListener("sessionend",pt),Re&&(Re.dispose(),Re=null),Et.stop()};function _e(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=be.autoReset,V=re.enabled,$=re.autoUpdate,K=re.needsUpdate,Z=re.type;Ge(),be.autoReset=T,re.enabled=V,re.autoUpdate=$,re.needsUpdate=K,re.type=Z}function ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ve(T){let V=T.target;V.removeEventListener("dispose",ve),Be(V)}function Be(T){Ie(T),N.remove(T)}function Ie(T){let V=N.get(T).programs;V!==void 0&&(V.forEach(function($){Me.releaseProgram($)}),T.isShaderMaterial&&Me.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,$,K,Z,Ee){V===null&&(V=Pe);let Ue=Z.isMesh&&Z.matrixWorld.determinant()<0,Ve=hs(T,V,$,K,Z);k.setMaterial(K,Ue);let Xe=$.index,je=1;if(K.wireframe===!0){if(Xe=Q.getWireframeAttribute($),Xe===void 0)return;je=2}let He=$.drawRange,qe=$.attributes.position,yt=He.start*je,At=(He.start+He.count)*je;Ee!==null&&(yt=Math.max(yt,Ee.start*je),At=Math.min(At,(Ee.start+Ee.count)*je)),Xe!==null?(yt=Math.max(yt,0),At=Math.min(At,Xe.count)):qe!=null&&(yt=Math.max(yt,0),At=Math.min(At,qe.count));let gt=At-yt;if(gt<0||gt===1/0)return;Le.setup(Z,K,Ve,$,Xe);let on,vt=oe;if(Xe!==null&&(on=J.get(Xe),vt=ge,vt.setIndex(on)),Z.isMesh)K.wireframe===!0?(k.setLineWidth(K.wireframeLinewidth*Fe()),vt.setMode(L.LINES)):vt.setMode(L.TRIANGLES);else if(Z.isLine){let Qe=K.linewidth;Qe===void 0&&(Qe=1),k.setLineWidth(Qe*Fe()),Z.isLineSegments?vt.setMode(L.LINES):Z.isLineLoop?vt.setMode(L.LINE_LOOP):vt.setMode(L.LINE_STRIP)}else Z.isPoints?vt.setMode(L.POINTS):Z.isSprite&&vt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)vt.renderInstances(yt,gt,Z.count);else if($.isInstancedBufferGeometry){let Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ci=Math.min($.instanceCount,Qe);vt.renderInstances(yt,gt,Ci)}else vt.render(yt,gt)};function nt(T,V,$){T.transparent===!0&&T.side===Ft&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Ai(T,V,$),T.side=Kn,T.needsUpdate=!0,Ai(T,V,$),T.side=Ft):Ai(T,V,$)}this.compile=function(T,V,$=null){$===null&&($=T),p=Se.get($),p.init(),S.push(p),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),T!==$&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights(v._useLegacyLights);let K=new Set;return T.traverse(function(Z){let Ee=Z.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let Ve=Ee[Ue];nt(Ve,$,Z),K.add(Ve)}else nt(Ee,$,Z),K.add(Ee)}),S.pop(),p=null,K},this.compileAsync=function(T,V,$=null){let K=this.compile(T,V,$);return new Promise(Z=>{function Ee(){if(K.forEach(function(Ue){N.get(Ue).currentProgram.isReady()&&K.delete(Ue)}),K.size===0){Z(T);return}setTimeout(Ee,10)}ee.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Ye=null;function Rt(T){Ye&&Ye(T)}function Ot(){Et.stop()}function pt(){Et.start()}let Et=new Qc;Et.setAnimationLoop(Rt),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(T){Ye=T,Ze.setAnimationLoop(T),T===null?Et.stop():Et.start()},Ze.addEventListener("sessionstart",Ot),Ze.addEventListener("sessionend",pt),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera(V),V=Ze.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,V,E),p=Se.get(T,S.length),p.init(),S.push(p),Te.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G.setFromProjectionMatrix(Te),ye=this.localClippingEnabled,ie=ze.init(this.clippingPlanes,ye),x=me.get(T,f.length),x.init(),f.push(x),$t(T,V,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(X,q),this.info.render.frame++,ie===!0&&ze.beginShadows();let $=p.state.shadowsArray;if(re.render($,T,V),ie===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),Oe.render(x,T),p.setupLights(v._useLegacyLights),V.isArrayCamera){let K=V.cameras;for(let Z=0,Ee=K.length;Z<Ee;Z++){let Ue=K[Z];Cn(x,T,Ue,Ue.viewport)}}else Cn(x,T,V);E!==null&&(y.updateMultisampleRenderTarget(E),y.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(v,T,V),Le.resetDefaultState(),W=-1,M=null,S.pop(),S.length>0?p=S[S.length-1]:p=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function $t(T,V,$,K){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||G.intersectsSprite(T)){K&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let Ue=H.update(T),Ve=T.material;Ve.visible&&x.push(T,Ue,Ve,$,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||G.intersectsObject(T))){let Ue=H.update(T),Ve=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ke.copy(Ue.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){let Xe=Ue.groups;for(let je=0,He=Xe.length;je<He;je++){let qe=Xe[je],yt=Ve[qe.materialIndex];yt&&yt.visible&&x.push(T,Ue,yt,$,ke.z,qe)}}else Ve.visible&&x.push(T,Ue,Ve,$,ke.z,null)}}let Ee=T.children;for(let Ue=0,Ve=Ee.length;Ue<Ve;Ue++)$t(Ee[Ue],V,$,K)}function Cn(T,V,$,K){let Z=T.opaque,Ee=T.transmissive,Ue=T.transparent;p.setupLightsView($),ie===!0&&ze.setGlobalState(v.clippingPlanes,$),Ee.length>0&&os(Z,Ee,V,$),K&&k.viewport(A.copy(K)),Z.length>0&&wi(Z,V,$),Ee.length>0&&wi(Ee,V,$),Ue.length>0&&wi(Ue,V,$),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function os(T,V,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Ee=se.isWebGL2;Re===null&&(Re=new Yt(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?yn:$n,minFilter:Ts,samples:Ee?4:0})),v.getDrawingBufferSize(fe),Ee?Re.setSize(fe.x,fe.y):Re.setSize(Rr(fe.x),Rr(fe.y));let Ue=v.getRenderTarget();v.setRenderTarget(Re),v.getClearColor(ae),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear();let Ve=v.toneMapping;v.toneMapping=Jn,wi(T,$,K),y.updateMultisampleRenderTarget(Re),y.updateRenderTargetMipmap(Re);let Xe=!1;for(let je=0,He=V.length;je<He;je++){let qe=V[je],yt=qe.object,At=qe.geometry,gt=qe.material,on=qe.group;if(gt.side===Ft&&yt.layers.test(K.layers)){let vt=gt.side;gt.side=Kt,gt.needsUpdate=!0,Hs(yt,$,K,At,gt,on),gt.side=vt,gt.needsUpdate=!0,Xe=!0}}Xe===!0&&(y.updateMultisampleRenderTarget(Re),y.updateRenderTargetMipmap(Re)),v.setRenderTarget(Ue),v.setClearColor(ae,D),v.toneMapping=Ve}function wi(T,V,$){let K=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Ee=T.length;Z<Ee;Z++){let Ue=T[Z],Ve=Ue.object,Xe=Ue.geometry,je=K===null?Ue.material:K,He=Ue.group;Ve.layers.test($.layers)&&Hs(Ve,V,$,Xe,je,He)}}function Hs(T,V,$,K,Z,Ee){T.onBeforeRender(v,V,$,K,Z,Ee),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(v,V,$,K,T,Ee),Z.transparent===!0&&Z.side===Ft&&Z.forceSinglePass===!1?(Z.side=Kt,Z.needsUpdate=!0,v.renderBufferDirect($,V,K,Z,T,Ee),Z.side=Kn,Z.needsUpdate=!0,v.renderBufferDirect($,V,K,Z,T,Ee),Z.side=Ft):v.renderBufferDirect($,V,K,Z,T,Ee),T.onAfterRender(v,V,$,K,Z,Ee)}function Ai(T,V,$){V.isScene!==!0&&(V=Pe);let K=N.get(T),Z=p.state.lights,Ee=p.state.shadowsArray,Ue=Z.state.version,Ve=Me.getParameters(T,Z.state,Ee,V,$),Xe=Me.getProgramCacheKey(Ve),je=K.programs;K.environment=T.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(T.isMeshStandardMaterial?I:_).get(T.envMap||K.environment),je===void 0&&(T.addEventListener("dispose",ve),je=new Map,K.programs=je);let He=je.get(Xe);if(He!==void 0){if(K.currentProgram===He&&K.lightsStateVersion===Ue)return cs(T,Ve),He}else Ve.uniforms=Me.getUniforms(T),T.onBuild($,Ve,v),T.onBeforeCompile(Ve,v),He=Me.acquireProgram(Ve,Xe),je.set(Xe,He),K.uniforms=Ve.uniforms;let qe=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=ze.uniform),cs(T,Ve),K.needsLights=ni(T),K.lightsStateVersion=Ue,K.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.currentProgram=He,K.uniformsList=null,He}function ls(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=$i.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function cs(T,V){let $=N.get(T);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function hs(T,V,$,K,Z){V.isScene!==!0&&(V=Pe),y.resetTextureUnits();let Ee=V.fog,Ue=K.isMeshStandardMaterial?V.environment:null,Ve=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Fn,Xe=(K.isMeshStandardMaterial?I:_).get(K.envMap||Ue),je=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!$.morphAttributes.position,yt=!!$.morphAttributes.normal,At=!!$.morphAttributes.color,gt=Jn;K.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(gt=v.toneMapping);let on=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vt=on!==void 0?on.length:0,Qe=N.get(K),Ci=p.state.lights;if(ie===!0&&(ye===!0||T!==M)){let ot=T===M&&K.id===W;ze.setState(K,T,ot)}let lt=!1;K.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Ci.state.version||Qe.outputColorSpace!==Ve||Z.isBatchedMesh&&Qe.batching===!1||!Z.isBatchedMesh&&Qe.batching===!0||Z.isInstancedMesh&&Qe.instancing===!1||!Z.isInstancedMesh&&Qe.instancing===!0||Z.isSkinnedMesh&&Qe.skinning===!1||!Z.isSkinnedMesh&&Qe.skinning===!0||Z.isInstancedMesh&&Qe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Qe.instancingColor===!1&&Z.instanceColor!==null||Qe.envMap!==Xe||K.fog===!0&&Qe.fog!==Ee||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ze.numPlanes||Qe.numIntersection!==ze.numIntersection)||Qe.vertexAlphas!==je||Qe.vertexTangents!==He||Qe.morphTargets!==qe||Qe.morphNormals!==yt||Qe.morphColors!==At||Qe.toneMapping!==gt||se.isWebGL2===!0&&Qe.morphTargetsCount!==vt)&&(lt=!0):(lt=!0,Qe.__version=K.version);let bn=Qe.currentProgram;lt===!0&&(bn=Ai(K,V,Z));let Y=!1,xe=!1,We=!1,Ae=bn.getUniforms(),De=Qe.uniforms;if(k.useProgram(bn.program)&&(Y=!0,xe=!0,We=!0),K.id!==W&&(W=K.id,xe=!0),Y||M!==T){Ae.setValue(L,"projectionMatrix",T.projectionMatrix),Ae.setValue(L,"viewMatrix",T.matrixWorldInverse);let ot=Ae.map.cameraPosition;ot!==void 0&&ot.setValue(L,ke.setFromMatrixPosition(T.matrixWorld)),se.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,xe=!0,We=!0)}if(Z.isSkinnedMesh){Ae.setOptional(L,Z,"bindMatrix"),Ae.setOptional(L,Z,"bindMatrixInverse");let ot=Z.skeleton;ot&&(se.floatVertexTextures?(ot.boneTexture===null&&ot.computeBoneTexture(),Ae.setValue(L,"boneTexture",ot.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(Ae.setOptional(L,Z,"batchingTexture"),Ae.setValue(L,"batchingTexture",Z._matricesTexture,y));let st=$.morphAttributes;if((st.position!==void 0||st.normal!==void 0||st.color!==void 0&&se.isWebGL2===!0)&&C.update(Z,$,bn),(xe||Qe.receiveShadow!==Z.receiveShadow)&&(Qe.receiveShadow=Z.receiveShadow,Ae.setValue(L,"receiveShadow",Z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(De.envMap.value=Xe,De.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),xe&&(Ae.setValue(L,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&Ei(De,We),Ee&&K.fog===!0&&he.refreshFogUniforms(De,Ee),he.refreshMaterialUniforms(De,K,z,B,Re),$i.upload(L,ls(Qe),De,y)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&($i.upload(L,ls(Qe),De,y),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ae.setValue(L,"center",Z.center),Ae.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Ae.setValue(L,"normalMatrix",Z.normalMatrix),Ae.setValue(L,"modelMatrix",Z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let ot=K.uniformsGroups;for(let xt=0,rt=ot.length;xt<rt;xt++)if(se.isWebGL2){let ht=ot[xt];Ke.update(ht,bn),Ke.bind(ht,bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return bn}function Ei(T,V){T.ambientLightColor.needsUpdate=V,T.lightProbe.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function ni(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,V,$){N.get(T.texture).__webglTexture=V,N.get(T.depthTexture).__webglTexture=$;let K=N.get(T);K.__hasExternalTextures=!0,K.__hasExternalTextures&&(K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,V){let $=N.get(T);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,$=0){E=T,R=V,w=$;let K=!0,Z=null,Ee=!1,Ue=!1;if(T){let Xe=N.get(T);Xe.__useDefaultFramebuffer!==void 0?(k.bindFramebuffer(L.FRAMEBUFFER,null),K=!1):Xe.__webglFramebuffer===void 0?y.setupRenderTarget(T):Xe.__hasExternalTextures&&y.rebindTextures(T,N.get(T.texture).__webglTexture,N.get(T.depthTexture).__webglTexture);let je=T.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Ue=!0);let He=N.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(He[V])?Z=He[V][$]:Z=He[V],Ee=!0):se.isWebGL2&&T.samples>0&&y.useMultisampledRTT(T)===!1?Z=N.get(T).__webglMultisampledFramebuffer:Array.isArray(He)?Z=He[$]:Z=He,A.copy(T.viewport),F.copy(T.scissor),te=T.scissorTest}else A.copy(ne).multiplyScalar(z).floor(),F.copy(j).multiplyScalar(z).floor(),te=de;if(k.bindFramebuffer(L.FRAMEBUFFER,Z)&&se.drawBuffers&&K&&k.drawBuffers(T,Z),k.viewport(A),k.scissor(F),k.setScissorTest(te),Ee){let Xe=N.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Xe.__webglTexture,$)}else if(Ue){let Xe=N.get(T.texture),je=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xe.__webglTexture,$||0,je)}W=-1},this.readRenderTargetPixels=function(T,V,$,K,Z,Ee,Ue){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=N.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ve=Ve[Ue]),Ve){k.bindFramebuffer(L.FRAMEBUFFER,Ve);try{let Xe=T.texture,je=Xe.format,He=Xe.type;if(je!==_n&&ce.convert(je)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qe=He===yn&&(ee.has("EXT_color_buffer_half_float")||se.isWebGL2&&ee.has("EXT_color_buffer_float"));if(He!==$n&&ce.convert(He)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===qn&&(se.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-K&&$>=0&&$<=T.height-Z&&L.readPixels(V,$,K,Z,ce.convert(je),ce.convert(He),Ee)}finally{let Xe=E!==null?N.get(E).__webglFramebuffer:null;k.bindFramebuffer(L.FRAMEBUFFER,Xe)}}},this.copyFramebufferToTexture=function(T,V,$=0){let K=Math.pow(2,-$),Z=Math.floor(V.image.width*K),Ee=Math.floor(V.image.height*K);y.setTexture2D(V,0),L.copyTexSubImage2D(L.TEXTURE_2D,$,0,0,T.x,T.y,Z,Ee),k.unbindTexture()},this.copyTextureToTexture=function(T,V,$,K=0){let Z=V.image.width,Ee=V.image.height,Ue=ce.convert($.format),Ve=ce.convert($.type);y.setTexture2D($,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment),V.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,K,T.x,T.y,Z,Ee,Ue,Ve,V.image.data):V.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,K,T.x,T.y,V.mipmaps[0].width,V.mipmaps[0].height,Ue,V.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,K,T.x,T.y,Ue,Ve,V.image),K===0&&$.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),k.unbindTexture()},this.copyTextureToTexture3D=function(T,V,$,K,Z=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ee=T.max.x-T.min.x+1,Ue=T.max.y-T.min.y+1,Ve=T.max.z-T.min.z+1,Xe=ce.convert(K.format),je=ce.convert(K.type),He;if(K.isData3DTexture)y.setTexture3D(K,0),He=L.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)y.setTexture2DArray(K,0),He=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let qe=L.getParameter(L.UNPACK_ROW_LENGTH),yt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),At=L.getParameter(L.UNPACK_SKIP_PIXELS),gt=L.getParameter(L.UNPACK_SKIP_ROWS),on=L.getParameter(L.UNPACK_SKIP_IMAGES),vt=$.isCompressedTexture?$.mipmaps[Z]:$.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,T.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,T.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,T.min.z),$.isDataTexture||$.isData3DTexture?L.texSubImage3D(He,Z,V.x,V.y,V.z,Ee,Ue,Ve,Xe,je,vt.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(He,Z,V.x,V.y,V.z,Ee,Ue,Ve,Xe,vt.data)):L.texSubImage3D(He,Z,V.x,V.y,V.z,Ee,Ue,Ve,Xe,je,vt),L.pixelStorei(L.UNPACK_ROW_LENGTH,qe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,At),L.pixelStorei(L.UNPACK_SKIP_ROWS,gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,on),Z===0&&K.generateMipmaps&&L.generateMipmap(He),k.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?y.setTextureCube(T,0):T.isData3DTexture?y.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?y.setTexture2DArray(T,0):y.setTexture2D(T,0),k.unbindTexture()},this.resetState=function(){R=0,w=0,E=null,k.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Wo?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===ia?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Lt?mi:Zc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===mi?Lt:Fn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Mo=class extends Cs{};Mo.prototype.isWebGL1Renderer=!0;var Vr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Gr=class extends nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Bt,h=Bt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ec=new P,Cc=new P,Rc=new dt,Za=new vi,mr=new gi,Hr=class extends rn{constructor(e=new tt,t=new Rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ec.fromBufferAttribute(t,s-1),Cc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ec.distanceTo(Cc);e.setAttribute("lineDistance",new Ct(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(s),mr.radius+=r,e.ray.intersectsSphere(mr)===!1)return;Rc.copy(s).invert(),Za.copy(e.ray).applyMatrix4(Rc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new P,h=new P,u=new P,d=new P,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let f=Math.max(0,o.start),S=Math.min(g.count,o.start+o.count);for(let v=f,b=S-1;v<b;v+=m){let R=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(p,R),h.fromBufferAttribute(p,w),Za.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let W=e.ray.origin.distanceTo(d);W<e.near||W>e.far||t.push({distance:W,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,o.start),S=Math.min(p.count,o.start+o.count);for(let v=f,b=S-1;v<b;v+=m){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Za.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var Ps=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pc=new dt,bo=new vi,gr=new gi,vr=new P,St=class extends rn{constructor(e=new tt,t=new Ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,e.ray.intersectsSphere(gr)===!1)return;Pc.copy(s).invert(),bo.copy(e.ray).applyMatrix4(Pc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=c.getX(g);vr.fromBufferAttribute(u,p),Lc(vr,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m;g<x;g++)vr.fromBufferAttribute(u,g),Lc(vr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lc(i,e,t,n,s,r,o){let a=bo.distanceSqToPoint(i);if(a<t){let l=new P;bo.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new le:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,s=[],r=[],o=[],a=new P,l=new dt;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Nt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Nt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ls=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new le,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},So=class extends Ls{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yo(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var xr=new P,Ja=new Yo,$a=new Yo,Ka=new Yo,xi=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),c=xr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),$a.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$a.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ja.calc(l),$a.calc(l),Ka.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ic(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Bg(i,e){let t=1-i;return t*t*e}function zg(i,e){return 2*(1-i)*i*e}function kg(i,e){return i*i*e}function Ms(i,e,t,n){return Bg(i,e)+zg(i,t)+kg(i,n)}function Vg(i,e){let t=1-i;return t*t*t*e}function Gg(i,e){let t=1-i;return 3*t*t*i*e}function Hg(i,e){return 3*(1-i)*i*i*e}function Wg(i,e){return i*i*i*e}function bs(i,e,t,n,s){return Vg(i,e)+Gg(i,t)+Hg(i,n)+Wg(i,s)}var Wr=class extends dn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,s.x,r.x,o.x,a.x),bs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends dn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,s.x,r.x,o.x,a.x),bs(e,s.y,r.y,o.y,a.y),bs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xr=class extends dn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends dn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qr=class extends dn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(e,s.x,r.x,o.x),Ms(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends dn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ms(e,s.x,r.x,o.x),Ms(e,s.y,r.y,o.y),Ms(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ic(a,l.x,c.x,h.x,u.x),Ic(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Jr=Object.freeze({__proto__:null,ArcCurve:So,CatmullRomCurve3:xi,CubicBezierCurve:Wr,CubicBezierCurve3:To,EllipseCurve:Ls,LineCurve:Xr,LineCurve3:wo,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Yr,SplineCurve:Zr}),Ao=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Jr[s.type]().fromJSON(s))}return this}},$r=class extends Ao{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xr(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qr(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ls(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ns=class extends $r{constructor(e){super(e),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $r().fromJSON(s))}return this}},Xg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=rh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,m;if(n&&(r=$g(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Is(r,o,t,a,l,m,0),o}};function rh(i,e,t,n,s){let r,o;if(s===o0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Uc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Uc(r,i[r],i[r+1],o);return o&&ra(o,o.next)&&(Ds(o),o=o.next),o}function _i(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ra(t,t.next)||Tt(t.prev,t,t.next)===0)){if(Ds(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Is(i,e,t,n,s,r,o){if(!i)return;!o&&r&&t0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Yg(i,n,s,r):qg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ds(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Zg(_i(i),e,t),Is(i,e,t,n,s,r,2)):o===2&&Jg(i,e,t,n,s,r):Is(_i(i),e,t,n,s,r,1);break}}}function qg(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Zi(s,a,r,l,o,c,g.x,g.y)&&Tt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Tt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,f=Eo(m,g,e,t,n),S=Eo(x,p,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=f&&b&&b.z<=S;){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Zi(a,h,l,u,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=m&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Zi(a,h,l,u,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=f;){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Zi(a,h,l,u,c,d,v.x,v.y)&&Tt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=S;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Zi(a,h,l,u,c,d,b.x,b.y)&&Tt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Zg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ra(s,r)&&ah(s,n,n.next,r)&&Us(s,r)&&Us(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ds(n),Ds(n.next),n=i=r),n=n.next}while(n!==i);return _i(n)}function Jg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&s0(o,a)){let l=oh(o,a);o=_i(o,o.next),l=_i(l,l.next),Is(o,e,t,n,s,r,0),Is(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function $g(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=rh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(i0(c));for(s.sort(Kg),r=0;r<s.length;r++)t=jg(s[r],t);return t}function Kg(i,e){return i.x-e.x}function jg(i,e){let t=Qg(i,e);if(!t)return e;let n=oh(t,i);return _i(n,n.next),_i(t,t.next)}function Qg(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Zi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Us(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&e0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function e0(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function t0(i,e,t,n){let s=i;do s.z===0&&(s.z=Eo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function Eo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function i0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function s0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!r0(i,e)&&(Us(i,e)&&Us(e,i)&&a0(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||ra(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ra(i,e){return i.x===e.x&&i.y===e.y}function ah(i,e,t,n){let s=yr(Tt(i,e,t)),r=yr(Tt(i,e,n)),o=yr(Tt(t,n,i)),a=yr(Tt(t,n,e));return!!(s!==r&&o!==a||s===0&&_r(i,t,e)||r===0&&_r(i,n,e)||o===0&&_r(t,i,n)||a===0&&_r(t,e,n))}function _r(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yr(i){return i>0?1:i<0?-1:0}function r0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ah(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Us(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function a0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function oh(i,e){let t=new Co(i.i,i.x,i.y),n=new Co(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Uc(i,e,t,n){let s=new Co(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ds(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Co(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function o0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ss=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Dc(e),Nc(n,e);let o=e.length;t.forEach(Dc);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Nc(n,t[l]);let a=Xg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dc(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ns=class i extends tt{constructor(e=new ns([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ct(s,3)),this.setAttribute("uv",new Ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:l0,v,b=!1,R,w,E,W;f&&(v=f.getSpacedPoints(h),b=!0,d=!1,R=f.computeFrenetFrames(h,!1),w=new P,E=new P,W=new P),d||(p=0,m=0,g=0,x=0);let M=a.extractPoints(c),A=M.shape,F=M.holes;if(!Ss.isClockWise(A)){A=A.reverse();for(let L=0,pe=F.length;L<pe;L++){let ee=F[L];Ss.isClockWise(ee)&&(F[L]=ee.reverse())}}let ae=Ss.triangulateShape(A,F),D=A;for(let L=0,pe=F.length;L<pe;L++){let ee=F[L];A=A.concat(ee)}function O(L,pe,ee){return pe||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(pe,ee)}let B=A.length,z=ae.length;function X(L,pe,ee){let se,k,be,N=L.x-pe.x,y=L.y-pe.y,_=ee.x-L.x,I=ee.y-L.y,J=N*N+y*y,Q=N*I-y*_;if(Math.abs(Q)>Number.EPSILON){let H=Math.sqrt(J),Me=Math.sqrt(_*_+I*I),he=pe.x-y/H,me=pe.y+N/H,Se=ee.x-I/Me,ze=ee.y+_/Me,re=((Se-he)*I-(ze-me)*_)/(N*I-y*_);se=he+N*re-L.x,k=me+y*re-L.y;let Oe=se*se+k*k;if(Oe<=2)return new le(se,k);be=Math.sqrt(Oe/2)}else{let H=!1;N>Number.EPSILON?_>Number.EPSILON&&(H=!0):N<-Number.EPSILON?_<-Number.EPSILON&&(H=!0):Math.sign(y)===Math.sign(I)&&(H=!0),H?(se=-y,k=N,be=Math.sqrt(J)):(se=N,k=y,be=Math.sqrt(J/2))}return new le(se/be,k/be)}let q=[];for(let L=0,pe=D.length,ee=pe-1,se=L+1;L<pe;L++,ee++,se++)ee===pe&&(ee=0),se===pe&&(se=0),q[L]=X(D[L],D[ee],D[se]);let ne=[],j,de=q.concat();for(let L=0,pe=F.length;L<pe;L++){let ee=F[L];j=[];for(let se=0,k=ee.length,be=k-1,N=se+1;se<k;se++,be++,N++)be===k&&(be=0),N===k&&(N=0),j[se]=X(ee[se],ee[be],ee[N]);ne.push(j),de=de.concat(j)}for(let L=0;L<p;L++){let pe=L/p,ee=m*Math.cos(pe*Math.PI/2),se=g*Math.sin(pe*Math.PI/2)+x;for(let k=0,be=D.length;k<be;k++){let N=O(D[k],q[k],se);Te(N.x,N.y,-ee)}for(let k=0,be=F.length;k<be;k++){let N=F[k];j=ne[k];for(let y=0,_=N.length;y<_;y++){let I=O(N[y],j[y],se);Te(I.x,I.y,-ee)}}}let G=g+x;for(let L=0;L<B;L++){let pe=d?O(A[L],de[L],G):A[L];b?(E.copy(R.normals[0]).multiplyScalar(pe.x),w.copy(R.binormals[0]).multiplyScalar(pe.y),W.copy(v[0]).add(E).add(w),Te(W.x,W.y,W.z)):Te(pe.x,pe.y,0)}for(let L=1;L<=h;L++)for(let pe=0;pe<B;pe++){let ee=d?O(A[pe],de[pe],G):A[pe];b?(E.copy(R.normals[L]).multiplyScalar(ee.x),w.copy(R.binormals[L]).multiplyScalar(ee.y),W.copy(v[L]).add(E).add(w),Te(W.x,W.y,W.z)):Te(ee.x,ee.y,u/h*L)}for(let L=p-1;L>=0;L--){let pe=L/p,ee=m*Math.cos(pe*Math.PI/2),se=g*Math.sin(pe*Math.PI/2)+x;for(let k=0,be=D.length;k<be;k++){let N=O(D[k],q[k],se);Te(N.x,N.y,u+ee)}for(let k=0,be=F.length;k<be;k++){let N=F[k];j=ne[k];for(let y=0,_=N.length;y<_;y++){let I=O(N[y],j[y],se);b?Te(I.x,I.y+v[h-1].y,v[h-1].x+ee):Te(I.x,I.y,u+ee)}}}ie(),ye();function ie(){let L=s.length/3;if(d){let pe=0,ee=B*pe;for(let se=0;se<z;se++){let k=ae[se];fe(k[2]+ee,k[1]+ee,k[0]+ee)}pe=h+p*2,ee=B*pe;for(let se=0;se<z;se++){let k=ae[se];fe(k[0]+ee,k[1]+ee,k[2]+ee)}}else{for(let pe=0;pe<z;pe++){let ee=ae[pe];fe(ee[2],ee[1],ee[0])}for(let pe=0;pe<z;pe++){let ee=ae[pe];fe(ee[0]+B*h,ee[1]+B*h,ee[2]+B*h)}}n.addGroup(L,s.length/3-L,0)}function ye(){let L=s.length/3,pe=0;Re(D,pe),pe+=D.length;for(let ee=0,se=F.length;ee<se;ee++){let k=F[ee];Re(k,pe),pe+=k.length}n.addGroup(L,s.length/3-L,1)}function Re(L,pe){let ee=L.length;for(;--ee>=0;){let se=ee,k=ee-1;k<0&&(k=L.length-1);for(let be=0,N=h+p*2;be<N;be++){let y=B*be,_=B*(be+1),I=pe+se+y,J=pe+k+y,Q=pe+k+_,H=pe+se+_;ke(I,J,Q,H)}}}function Te(L,pe,ee){l.push(L),l.push(pe),l.push(ee)}function fe(L,pe,ee){Pe(L),Pe(pe),Pe(ee);let se=s.length/3,k=S.generateTopUV(n,s,se-3,se-2,se-1);Fe(k[0]),Fe(k[1]),Fe(k[2])}function ke(L,pe,ee,se){Pe(L),Pe(pe),Pe(se),Pe(pe),Pe(ee),Pe(se);let k=s.length/3,be=S.generateSideWallUV(n,s,k-6,k-3,k-2,k-1);Fe(be[0]),Fe(be[1]),Fe(be[3]),Fe(be[1]),Fe(be[2]),Fe(be[3])}function Pe(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Fe(L){r.push(L.x),r.push(L.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return c0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Jr[s.type]().fromJSON(s)),new i(n,e.options)}},l0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(d,1-g),new le(x,1-f)]:[new le(a,1-l),new le(h,1-u),new le(m,1-g),new le(p,1-f)]}};function c0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Kr=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,m=[],g=[],x=[],p=[];for(let f=0;f<=n;f++){let S=[],v=f/n,b=0;f===0&&o===0?b=.5/t:f===n&&l===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let w=R/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(w+b,1-v),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let v=h[f][S+1],b=h[f][S],R=h[f+1][S],w=h[f+1][S+1];(f!==0||o>0)&&m.push(v,b,w),(f!==n-1||l<Math.PI)&&m.push(b,R,w)}this.setIndex(m),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(x,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jr=class i extends tt{constructor(e=new Yr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new le,h=new P,u=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ct(u,3)),this.setAttribute("normal",new Ct(d,3)),this.setAttribute("uv",new Ct(m,2));function x(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),S(),f()}function p(v){h=e.getPointAt(v/t,h);let b=o.normals[v],R=o.binormals[v];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,W=Math.sin(E),M=-Math.cos(E);l.x=M*b.x+W*R.x,l.y=M*b.y+W*R.y,l.z=M*b.z+W*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let b=1;b<=s;b++){let R=(s+1)*(v-1)+(b-1),w=(s+1)*v+(b-1),E=(s+1)*v+b,W=(s+1)*(v-1)+b;g.push(R,w,W),g.push(w,E,W)}}function S(){for(let v=0;v<=t;v++)for(let b=0;b<=s;b++)c.x=v/t,c.y=b/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Qr=class extends $e{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function Mr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function h0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bl:r=e,a=2*t-n;break;case zl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bl:o=e,l=2*n-t;break;case zl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,S=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,b=m*p-m*x;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+S*o[c+R]+v*o[l+R]+b*o[u+R];return r}},Po=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Lo=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Mr(t,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Mr(e.times,Array),values:Mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&h0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Tr;var yi=class extends Mn{};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Sr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends Mn{};Io.prototype.ValueTypeName="color";var Uo=class extends Mn{};Uo.prototype.ValueTypeName="number";var Do=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)sn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Fs=class extends Mn{InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.DefaultInterpolation=Tr;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends Mn{};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Sr;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Mn{};No.prototype.ValueTypeName="vector";var Fc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Fo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},u0=new Fo,Os=class{constructor(e){this.manager=e!==void 0?e:u0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oo=class extends Os{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Fc.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=As("img");function l(){h(),Fc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ea=class extends Os{constructor(e){super(e)}load(e,t,n,s){let r=new nn,o=new Oo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ta=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Oc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Oc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Oc(){return(typeof performance>"u"?Date:performance).now()}var Zo="\\[\\]\\.:\\/",d0=new RegExp("["+Zo+"]","g"),Jo="[^"+Zo+"]",f0="[^"+Zo.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Jo),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jo),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jo),x0=new RegExp("^"+p0+m0+g0+v0+"$"),_0=["material","materials","bones","map"],Bo=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Bo;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F0=new Float32Array(1);var Bs=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var lh={type:"change"},$o={type:"start"},ch={type:"end"},aa=new vi,hh=new vn,y0=Math.cos(70*Je.DEG2RAD),oa=class extends An{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:Si.ROTATE,TWO:Si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(C){C.addEventListener("keydown",H),this._domElementKeyEvents=C},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",H),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(lh),n.update(),r=s.NONE},this.update=(function(){let C=new P,oe=new sn().setFromUnitVectors(e.up,new P(0,1,0)),ge=oe.clone().invert(),ce=new P,Le=new sn,Ke=new P,Ge=2*Math.PI;return function(_e=null){let U=n.object.position;C.copy(U).sub(n.target),C.applyQuaternion(oe),a.setFromVector3(C),n.autoRotate&&r===s.NONE&&F(M(_e)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ue=n.minAzimuthAngle,ve=n.maxAzimuthAngle;isFinite(ue)&&isFinite(ve)&&(ue<-Math.PI?ue+=Ge:ue>Math.PI&&(ue-=Ge),ve<-Math.PI?ve+=Ge:ve>Math.PI&&(ve-=Ge),ue<=ve?a.theta=Math.max(ue,Math.min(ve,a.theta)):a.theta=a.theta>(ue+ve)/2?Math.max(ue,a.theta):Math.min(ve,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&w||n.object.isOrthographicCamera?a.radius=q(a.radius):a.radius=q(a.radius*c),C.setFromSpherical(a),C.applyQuaternion(ge),U.copy(n.target).add(C),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Be=!1;if(n.zoomToCursor&&w){let Ie=null;if(n.object.isPerspectiveCamera){let nt=C.length();Ie=q(nt*c);let Ye=nt-Ie;n.object.position.addScaledVector(b,Ye),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let nt=new P(R.x,R.y,0);nt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Be=!0;let Ye=new P(R.x,R.y,0);Ye.unproject(n.object),n.object.position.sub(Ye).add(nt),n.object.updateMatrixWorld(),Ie=C.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Ie!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Ie).add(n.object.position):(aa.origin.copy(n.object.position),aa.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(aa.direction))<y0?e.lookAt(n.target):(hh.setFromNormalAndCoplanarPoint(n.object.up,n.target),aa.intersectPlane(hh,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Be=!0);return c=1,w=!1,Be||ce.distanceToSquared(n.object.position)>o||8*(1-Le.dot(n.object.quaternion))>o||Ke.distanceToSquared(n.target)>0?(n.dispatchEvent(lh),ce.copy(n.object.position),Le.copy(n.object.quaternion),Ke.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",me),n.domElement.removeEventListener("pointerdown",N),n.domElement.removeEventListener("pointercancel",_),n.domElement.removeEventListener("wheel",Q),n.domElement.removeEventListener("pointermove",y),n.domElement.removeEventListener("pointerup",_),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",H),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Bs,l=new Bs,c=1,h=new P,u=new le,d=new le,m=new le,g=new le,x=new le,p=new le,f=new le,S=new le,v=new le,b=new P,R=new le,w=!1,E=[],W={};function M(C){return C!==null?2*Math.PI/60*n.autoRotateSpeed*C:2*Math.PI/60/60*n.autoRotateSpeed}function A(C){let oe=Math.abs(C)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*oe)}function F(C){l.theta-=C}function te(C){l.phi-=C}let ae=(function(){let C=new P;return function(ge,ce){C.setFromMatrixColumn(ce,0),C.multiplyScalar(-ge),h.add(C)}})(),D=(function(){let C=new P;return function(ge,ce){n.screenSpacePanning===!0?C.setFromMatrixColumn(ce,1):(C.setFromMatrixColumn(ce,0),C.crossVectors(n.object.up,C)),C.multiplyScalar(ge),h.add(C)}})(),O=(function(){let C=new P;return function(ge,ce){let Le=n.domElement;if(n.object.isPerspectiveCamera){let Ke=n.object.position;C.copy(Ke).sub(n.target);let Ge=C.length();Ge*=Math.tan(n.object.fov/2*Math.PI/180),ae(2*ge*Ge/Le.clientHeight,n.object.matrix),D(2*ce*Ge/Le.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(ae(ge*(n.object.right-n.object.left)/n.object.zoom/Le.clientWidth,n.object.matrix),D(ce*(n.object.top-n.object.bottom)/n.object.zoom/Le.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function B(C){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function z(C){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function X(C,oe){if(!n.zoomToCursor)return;w=!0;let ge=n.domElement.getBoundingClientRect(),ce=C-ge.left,Le=oe-ge.top,Ke=ge.width,Ge=ge.height;R.x=ce/Ke*2-1,R.y=-(Le/Ge)*2+1,b.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function q(C){return Math.max(n.minDistance,Math.min(n.maxDistance,C))}function ne(C){u.set(C.clientX,C.clientY)}function j(C){X(C.clientX,C.clientX),f.set(C.clientX,C.clientY)}function de(C){g.set(C.clientX,C.clientY)}function G(C){d.set(C.clientX,C.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);let oe=n.domElement;F(2*Math.PI*m.x/oe.clientHeight),te(2*Math.PI*m.y/oe.clientHeight),u.copy(d),n.update()}function ie(C){S.set(C.clientX,C.clientY),v.subVectors(S,f),v.y>0?B(A(v.y)):v.y<0&&z(A(v.y)),f.copy(S),n.update()}function ye(C){x.set(C.clientX,C.clientY),p.subVectors(x,g).multiplyScalar(n.panSpeed),O(p.x,p.y),g.copy(x),n.update()}function Re(C){X(C.clientX,C.clientY),C.deltaY<0?z(A(C.deltaY)):C.deltaY>0&&B(A(C.deltaY)),n.update()}function Te(C){let oe=!1;switch(C.code){case n.keys.UP:C.ctrlKey||C.metaKey||C.shiftKey?te(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(0,n.keyPanSpeed),oe=!0;break;case n.keys.BOTTOM:C.ctrlKey||C.metaKey||C.shiftKey?te(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(0,-n.keyPanSpeed),oe=!0;break;case n.keys.LEFT:C.ctrlKey||C.metaKey||C.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(n.keyPanSpeed,0),oe=!0;break;case n.keys.RIGHT:C.ctrlKey||C.metaKey||C.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(-n.keyPanSpeed,0),oe=!0;break}oe&&(C.preventDefault(),n.update())}function fe(C){if(E.length===1)u.set(C.pageX,C.pageY);else{let oe=Oe(C),ge=.5*(C.pageX+oe.x),ce=.5*(C.pageY+oe.y);u.set(ge,ce)}}function ke(C){if(E.length===1)g.set(C.pageX,C.pageY);else{let oe=Oe(C),ge=.5*(C.pageX+oe.x),ce=.5*(C.pageY+oe.y);g.set(ge,ce)}}function Pe(C){let oe=Oe(C),ge=C.pageX-oe.x,ce=C.pageY-oe.y,Le=Math.sqrt(ge*ge+ce*ce);f.set(0,Le)}function Fe(C){n.enableZoom&&Pe(C),n.enablePan&&ke(C)}function L(C){n.enableZoom&&Pe(C),n.enableRotate&&fe(C)}function pe(C){if(E.length==1)d.set(C.pageX,C.pageY);else{let ge=Oe(C),ce=.5*(C.pageX+ge.x),Le=.5*(C.pageY+ge.y);d.set(ce,Le)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);let oe=n.domElement;F(2*Math.PI*m.x/oe.clientHeight),te(2*Math.PI*m.y/oe.clientHeight),u.copy(d)}function ee(C){if(E.length===1)x.set(C.pageX,C.pageY);else{let oe=Oe(C),ge=.5*(C.pageX+oe.x),ce=.5*(C.pageY+oe.y);x.set(ge,ce)}p.subVectors(x,g).multiplyScalar(n.panSpeed),O(p.x,p.y),g.copy(x)}function se(C){let oe=Oe(C),ge=C.pageX-oe.x,ce=C.pageY-oe.y,Le=Math.sqrt(ge*ge+ce*ce);S.set(0,Le),v.set(0,Math.pow(S.y/f.y,n.zoomSpeed)),B(v.y),f.copy(S);let Ke=(C.pageX+oe.x)*.5,Ge=(C.pageY+oe.y)*.5;X(Ke,Ge)}function k(C){n.enableZoom&&se(C),n.enablePan&&ee(C)}function be(C){n.enableZoom&&se(C),n.enableRotate&&pe(C)}function N(C){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(C.pointerId),n.domElement.addEventListener("pointermove",y),n.domElement.addEventListener("pointerup",_)),Se(C),C.pointerType==="touch"?Me(C):I(C))}function y(C){n.enabled!==!1&&(C.pointerType==="touch"?he(C):J(C))}function _(C){ze(C),E.length===0&&(n.domElement.releasePointerCapture(C.pointerId),n.domElement.removeEventListener("pointermove",y),n.domElement.removeEventListener("pointerup",_)),n.dispatchEvent(ch),r=s.NONE}function I(C){let oe;switch(C.button){case 0:oe=n.mouseButtons.LEFT;break;case 1:oe=n.mouseButtons.MIDDLE;break;case 2:oe=n.mouseButtons.RIGHT;break;default:oe=-1}switch(oe){case bi.DOLLY:if(n.enableZoom===!1)return;j(C),r=s.DOLLY;break;case bi.ROTATE:if(C.ctrlKey||C.metaKey||C.shiftKey){if(n.enablePan===!1)return;de(C),r=s.PAN}else{if(n.enableRotate===!1)return;ne(C),r=s.ROTATE}break;case bi.PAN:if(C.ctrlKey||C.metaKey||C.shiftKey){if(n.enableRotate===!1)return;ne(C),r=s.ROTATE}else{if(n.enablePan===!1)return;de(C),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent($o)}function J(C){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;G(C);break;case s.DOLLY:if(n.enableZoom===!1)return;ie(C);break;case s.PAN:if(n.enablePan===!1)return;ye(C);break}}function Q(C){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(C.preventDefault(),n.dispatchEvent($o),Re(C),n.dispatchEvent(ch))}function H(C){n.enabled===!1||n.enablePan===!1||Te(C)}function Me(C){switch(re(C),E.length){case 1:switch(n.touches.ONE){case Si.ROTATE:if(n.enableRotate===!1)return;fe(C),r=s.TOUCH_ROTATE;break;case Si.PAN:if(n.enablePan===!1)return;ke(C),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Si.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Fe(C),r=s.TOUCH_DOLLY_PAN;break;case Si.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;L(C),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent($o)}function he(C){switch(re(C),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;pe(C),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ee(C),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;k(C),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;be(C),n.update();break;default:r=s.NONE}}function me(C){n.enabled!==!1&&C.preventDefault()}function Se(C){E.push(C.pointerId)}function ze(C){delete W[C.pointerId];for(let oe=0;oe<E.length;oe++)if(E[oe]==C.pointerId){E.splice(oe,1);return}}function re(C){let oe=W[C.pointerId];oe===void 0&&(oe=new le,W[C.pointerId]=oe),oe.set(C.pageX,C.pageY)}function Oe(C){let oe=C.pointerId===E[0]?E[1]:E[0];return W[oe]}n.domElement.addEventListener("contextmenu",me),n.domElement.addEventListener("pointerdown",N),n.domElement.addEventListener("pointercancel",_),n.domElement.addEventListener("wheel",Q,{passive:!1}),this.update()}};var la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var an=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M0=new Es(-1,1,1,-1,0,1),Ko=class extends tt{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},b0=new Ko,ti=class{constructor(e){this._mesh=new bt(b0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,M0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ca=class extends an{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $e?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ei.clone(e.uniforms),this.material=new $e({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ti(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ks=class extends an{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ha=class extends an{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ua=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ca(la),this.copyPass.material.blending=wn,this.clock=new ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ks!==void 0&&(o instanceof ks?n=!0:o instanceof ha&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var da=class extends an{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ne}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var uh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var rs=class i extends an{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,o,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Yt(r,o,{type:yn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new Yt(r,o,{type:yn});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=uh;this.highPassUniforms=ei.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new le(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=la;this.copyUniforms=ei.clone(h.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ft,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ne,this.oldClearAlpha=1,this.basic=new Qn,this.fsQuad=new ti(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $e({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new $e({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};rs.BlurDirectionX=new le(1,0);rs.BlurDirectionY=new le(0,1);var dh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var fa=class extends an{constructor(){super();let e=dh;this.uniforms=ei.clone(e.uniforms),this.material=new Qr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ti(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===zo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ko?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Go&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var wt=new Yn,pa=new P,fh=new le,ph=new le,mh=new le,ma=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,s=e?e.count/3:t.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;e&&(h=e.getX(h),u=e.getX(u),d=e.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),wt.a.fromBufferAttribute(t,h),wt.b.fromBufferAttribute(t,u),wt.c.fromBufferAttribute(t,d),c*=wt.getArea(),r[l]=c}let o=new Float32Array(s),a=0;for(let l=0;l<s;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,s){let r=this.sampleFaceIndex();return this.sampleFace(r,e,t,n,s)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,s=t.length-1,r=-1;for(;n<=s;){let o=Math.ceil((n+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?s=o-1:n=o+1}return r}sampleFace(e,t,n,s,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),wt.a.fromBufferAttribute(this.positionAttribute,c),wt.b.fromBufferAttribute(this.positionAttribute,h),wt.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(wt.a,o).addScaledVector(wt.b,a).addScaledVector(wt.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(wt.a.fromBufferAttribute(this.normalAttribute,c),wt.b.fromBufferAttribute(this.normalAttribute,h),wt.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(wt.a,o).addScaledVector(wt.b,a).addScaledVector(wt.c,1-(o+a)).normalize()):wt.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(wt.a.fromBufferAttribute(this.colorAttribute,c),wt.b.fromBufferAttribute(this.colorAttribute,h),wt.c.fromBufferAttribute(this.colorAttribute,u),pa.set(0,0,0).addScaledVector(wt.a,o).addScaledVector(wt.b,a).addScaledVector(wt.c,1-(o+a)),s.r=pa.x,s.g=pa.y,s.b=pa.z),r!==void 0&&this.uvAttribute!==void 0&&(fh.fromBufferAttribute(this.uvAttribute,c),ph.fromBufferAttribute(this.uvAttribute,h),mh.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(fh,o).addScaledVector(ph,a).addScaledVector(mh,1-(o+a))),this}};function Vs(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=e.length/8;for(let o=0;o<i;o++){let a=Math.floor((o+.5)*r/i)*8;t.set(e.subarray(a,a+3),o*3),n.set(e.subarray(a+3,a+6),o*3),s[o]=e[a+6]}return{positions:t,colors:n,accent:s}}function gh(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=Math.ceil(i*.74);for(let o=0;o<i;o++){let a=o>=r,l=a?e.butterfly:e.corgi,c=a?i-r:r,h=a?o-r:o,u=Math.floor((h+.5)*(l.length/8)/c)*8,d=a?.76:1;t.set([l[u]*d*(a?1:-1)+(a?.22:0),l[u+1]*d+(a?2:-.6),l[u+2]*d],o*3);let g=Math.max(l[u+3],l[u+4],l[u+5])<.07?1.04:a?1.38:1.24;n.set([l[u+3]*g,l[u+4]*g,l[u+5]*g],o*3),s[o]=l[u+6]}return{positions:t,colors:n,accent:s}}function vh(i,e,t){let n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i),o=new P(-.3,.75,1).normalize(),a=new Ne,l=new dt().makeRotationY(-.12),c=new P,h=new P,u=new Ne("#cf925d"),d=new Ne("#fff0ca"),m=[],g=.52,x=1.05,p=-1.15,f=(v,b,R)=>[v*g+x,b*g+p,R*g];for(let v of[-1,1]){let b=v*.23,R=[[1.73,4.07,b],[1.56,4.48,b*1.3],[1.31,4.85,b*1.6],[1.08,5.15,b*1.85],[.88,5.45,b*2]];for(let w=0;w<R.length-1;w++)m.push({a:f(...R[w]),b:f(...R[w+1]),radius:.02});for(let[w,E]of[[[1.56,4.48,b*1.3],[1.89,4.94,b*1.2]],[[1.31,4.85,b*1.6],[1.54,5.3,b*1.9]],[[1.08,5.15,b*1.85],[1.23,5.6,b*2.1]]])m.push({a:f(...w),b:f(...E),radius:.014})}let S=[];for(let v of[-1,1]){let b=new xi([new P(-.35,-.38,v*.27),new P(.2,-.2,v*.29),new P(.72,-.02,v*.26),new P(1.59,.15,v*.19)]);S.push(b)}for(let v=0;v<i;v++){let b=v/i,R=0;if(b<.45){let w=Math.floor(Math.random()*(e.length/7))*7,E=e[w+2]<-.04&&e[w+1]<1.65?(e[w]>.2?.3:-.28)*(1-e[w+1]/1.65):0;c.set((e[w]+E)*g+x,e[w+1]*g+p,e[w+2]*g),h.set(e[w+3],e[w+4],e[w+5]);let W=e[w+6];a.copy(u).lerp(d,Je.clamp((c.y+1.3)/3.5,0,1)),a.multiplyScalar(.32+.65*Math.max(0,h.dot(o))),W===1&&a.multiplyScalar(.39),W===5&&a.multiplyScalar(.015),W===6&&a.copy(d).multiplyScalar(.8),W===2&&a.multiplyScalar(1.12)}else if(b<.88){let w=Math.floor(Math.random()*(t.positions.length/3))*3;c.set(t.positions[w]*.55-1.26,t.positions[w+1]*.55-.6,t.positions[w+2]*.55),a.setRGB(t.colors[w],t.colors[w+1],t.colors[w+2]),a.multiplyScalar(.83)}else if(b<.955){let w=m[Math.floor(Math.random()*m.length)],E=Math.random();c.set(...w.a).lerp(new P(...w.b),E),c.x+=(Math.random()-.5)*w.radius,c.y+=(Math.random()-.5)*w.radius,c.z+=(Math.random()-.5)*w.radius,a.copy(d).multiplyScalar(.66+Math.random()*.35),R=1}else if(b<.985)c.copy(S[v%2].getPoint(Math.random())),c.z+=(Math.random()-.5)*.014,a.copy(d).multiplyScalar(.58),R=1;else{let w=Math.random()*Math.PI*2;c.set(1.62+Math.cos(w)*.13,.16+Math.sin(w)*.2,Math.cos(w)*.27),a.copy(d).multiplyScalar(.75),R=1}c.applyMatrix4(l),n.set([c.x,c.y,c.z],v*3),s.set([a.r,a.g,a.b],v*3),r[v]=R}return{positions:n,colors:s,accent:r}}var va=Math.PI*2,Jt=Math.random;function S0(i,e,t){let n=Jt()*2-1,s=Jt()*va,r=Math.sqrt(1-n*n);return[i[0]+Math.cos(s)*r*e[0],i[1]+n*e[1],i[2]+Math.sin(s)*r*e[2],t]}var jo=["#b04e2d","#e49a55","#edb587","#f4d6b1","#fff0ce"].map(i=>new Ne(i)),T0=new Ne("#ed9d99");function w0(i,e,t,n,s){let o=Je.clamp(.46+e*.13+i*.065,0,.999)*(jo.length-1),a=Math.floor(o),l=jo[a].clone().lerp(jo[Math.min(a+1,4)],o-a);l.lerp(T0,Math.max(0,Math.sin(i*.8-t*.7))*.4);let c=n?.38+.62*Math.max(0,n.dot(new P(-.35,.7,1).normalize())):.68+Jt()*.32;return l.multiplyScalar(c*(s===1?1.35:s===2?1.12:.9)),l}function xh(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i);for(let r=0;r<i;r++){let o=e(r);t.set(o.slice(0,3),r*3);let a=o[5]||w0(o[0],o[1],o[2],o[4],o[3]);n.set([a.r,a.g,a.b],r*3),s[r]=o[3]===1?1:0}return{positions:t,colors:n,accent:s}}function A0(){let i=new ns;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.115:.27,s=Math.cos(t)*n,r=Math.sin(t)*n;e?i.lineTo(s,r):i.moveTo(s,r)}return i.closePath(),i}function Qo(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){let s=new bt(i);return s.position.set(...e),s.rotation.set(...t),s.scale.set(...n),s.updateMatrix(),i.applyMatrix4(s.matrix),new ma(s).build()}function _h(i,e,t=0){let n=e.reduce((l,c)=>l+c.weight,0),s=new P,r=new P,o=new dt().makeRotationY(t),a=xh(i,()=>{let l=Jt()*n,c=e[0];for(let h of e)if(l-=h.weight,l<=0){c=h;break}return c.sampler.sample(s,r),s.applyMatrix4(o),r.transformDirection(o),[s.x,s.y,s.z,c.kind||0,r]});return e.forEach(l=>l.sampler.geometry.dispose()),a}function ga(i,e=.04){return new jr(new xi(i.map(t=>new P(...t))),80,e,7,!1)}function E0(i){let e=Qo(new Ns(A0(),{depth:.08,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),[0,2.65,-.04]),t=new P,n=new P,s=Array.from({length:55},(o,a)=>{let l=(a+.5)/55,c=l*31.5+.4,h=(1-l)*1.82;return[Math.cos(c)*h,-2.15+l*4.45,Math.sin(c)*h,.035+Jt()*.045]}),r=xh(i,o=>{let a=o/i;if(a>.982)return e.sample(t,n),[t.x,t.y,t.z,1,n];if(a>.948){let b=s[o%55],R=S0(b,[b[3],b[3],b[3]],1);return[R[0],R[1],R[2],1]}if(a>.813){let b=Jt(),R=b*va*4.4,w=(1-b)*1.78+.035;return[Math.cos(R)*w,-2.11+b*4.46,Math.sin(R)*w,1]}if(a>.799)return[(Jt()-.5)*.14,-2.5+Jt()*.53,(Jt()-.5)*.14,0];let l=Math.floor(Jt()*27),c=l/27,h=-2.12+c*4.48,u=Math.floor(Jt()*11),d=u*va/11+l*.52,m=(1-c)*1.83,g=Math.pow(Jt(),.56),x=d+(Jt()-.5)*.13,p=(Jt()-.5)*.2*(1-c*.65),f=m*g,S=Math.cos(x)*f+Math.sin(x)*p,v=Math.sin(x)*f-Math.cos(x)*p;return[S,h-.2*g+.11*g*g+(Jt()-.5)*.08,v,0,new P(Math.cos(d)*.45,.5,Math.sin(d)*.45).normalize()]});return e.geometry.dispose(),r}function Gs(i,e,t,n,s=0){let r=[],o=new dt().compose(new P(i,e,t),new sn().setFromEuler(new es(0,s,0)),new P(n,n,n));function a(l,c,h,u=0){l.translate(...c),l.applyMatrix4(o),r.push({sampler:Qo(l),weight:h*n*n,kind:u})}a(new Zt(1.5,1.35,1.5,8,8,8),[0,0,0],36),a(new Zt(1.61,.16,1.61,6,1,6),[0,.68,0],8,2),a(new Zt(.17,1.4,1.52),[0,0,0],8,1),a(new Zt(1.52,1.4,.17),[0,0,0],8,1),a(new Zt(1.63,.025,.17),[0,.775,0],3,1),a(new Zt(.17,.025,1.63),[0,.775,0],3,1);for(let l of[-1,1]){let c=[];for(let h=0;h<=32;h++){let u=h/32*va;c.push([l*(.28-.29*Math.cos(u)),.82+.25*Math.sin(u),.23*Math.sin(u)*Math.sin(u*.5)])}a(ga(c,.035),[0,0,0],7,1)}return a(new Kr(.11,12,8),[0,.84,0],2,1),r}function C0(i){return _h(i,[...Gs(.25,-.35,.15,1.65,-.15),...Gs(-1.45,-1.15,-.25,.75,.15),...Gs(1.52,-1.22,-.48,.65,-.3)],.4)}function R0(i){let e=[];function t(s,r,o=0,a=[0,0,0]){e.push({sampler:Qo(s,a),weight:r,kind:o})}let n=new ns;n.moveTo(-1.9,.94),n.bezierCurveTo(-1.52,.9,-1.68,0,-.95,-.18),n.bezierCurveTo(.12,-.5,1.3,-.02,1.52,.54),n.bezierCurveTo(1.66,.87,1.55,1.05,1.79,1.09),n.bezierCurveTo(2.08,1.13,2.04,.5,1.84,.06),n.bezierCurveTo(1.32,-1.02,-.28,-1.12,-1.28,-.71),n.bezierCurveTo(-1.94,-.44,-2.11,.95,-1.9,.94),n.closePath();for(let s of[-.65,.65]){t(new Ns(n,{depth:.1,bevelEnabled:!0,bevelSize:.045,bevelThickness:.035,bevelSegments:3,curveSegments:30}),25,0,[0,.25,s]),t(ga([[-2.2,-1.24,s],[-1.58,-1.38,s],[.4,-1.38,s],[1.8,-1.12,s],[2.3,-.6,s],[2.35,-.25,s],[2.14,-.18,s],[2.12,-.41,s]],.052),12,1),t(ga([[-1.94,1.18,s],[-1.58,.65,s],[-.95,.08,s],[.35,-.02,s],[1.42,.58,s],[1.78,1.3,s]],.027),6,1);for(let r of[-1.15,.15,1.25])t(ga([[r,-.55,s],[r+.07,-.9,s],[r-.15,-1.34,s]],.035),2,1)}return t(new Zt(2.38,.18,1.38),13,0,[-.22,-.35,0]),t(new Zt(.19,1.26,1.34),10,2,[-1.27,.26,0]),t(new Zt(1,.24,1.32),9,2,[-.62,.05,0]),e.push(...Gs(.61,.3,-.02,.46,.05).map(s=>({...s,weight:s.weight*.6})),...Gs(.97,.33,-.32,.35,.15).map(s=>({...s,weight:s.weight*.6}))),_h(i,e,-.48)}function yh(i,e,t={}){return i===0?E0(e):i===1?Vs(e,t.dog):i===2?gh(e,t):i===3?vh(e,t.deer,R0(e)):C0(e)}function Vt(){return Math.sqrt(-2*Math.log(Math.max(1e-5,Math.random())))*Math.cos(Math.random()*Math.PI*2)}var bh=new Ne("#bd785b"),Sh=new Ne("#e9b2a7"),Th=new Ne("#efd29b"),el=new Ne("#fff0d4"),at={RIBBON:"ribbon",SPIRAL:"spiral",HEART:"heart"},Mh={[at.RIBBON]:"A Milky Way of wishes",[at.SPIRAL]:"An endless sea of starlight",[at.HEART]:"A heart made of stars"};function P0(i,e,t){let n=i.length/3,s=Math.min(t.x*(t.mobile?.51:.54),t.y*(t.mobile?.97:.71)),r=t.x*(t.mobile?.28:.32),o=-.12,a=Math.cos(o),l=Math.sin(o),c=new Ne;for(let h=0;h<n;h++){let u=h/n,d=Math.random()*Math.PI*2,m=Math.sin(d),g=Math.cos(d),x=m**3,p=(13*g-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d)+2.5)/16,f=u<.43,S=u>=.78,v=f?.052:S?.11:.135,b=S?.3+Math.random()*.55:f?1:.88,R=x*b+Vt()*v,w=p*b*.92+Vt()*v,E=.3*Math.sin(d+.45)+.15*Math.cos(2*d),W=(E+(f?.12:-.38)+Vt()*(f?.105:.24))*s,M=r+s*(R*a-w*l+.18*E),A=s*(R*l+w*a+.06)-.14,F=(f?.64:S?.21:.4)+Math.random()*(f?.48:.34);u>=.94&&(M=(Math.random()*2-1)*t.x*1.16,A=(Math.random()*2-1)*t.y*1.24,W=-s*(.6+Math.random()*.55),F*=.5);let te=t.portraitX===void 0?1/0:Math.hypot((M-t.portraitX)/1.12,(A+.22)/3.1),ae=Je.smoothstep(te,.38,1.4);i.set([M,A,W-(1-ae)*s*.34],h*3),c.copy(bh).lerp(Sh,f?.29:.62).lerp(Th,f?.72:.35),h%37===0&&c.lerp(el,.82),c.multiplyScalar(F*Je.lerp(.12,1,ae)),e.set([c.r,c.g,c.b],h*3)}}function as(i,e,t,n={x:8,y:5}){if(t===at.HEART)return P0(i,e,n),Mh[t];let s=i.length/3,r=t===at.SPIRAL?n.portraitX:void 0;for(let o=0;o<s;o++){let a=o/s,l,c,h,u;if(a<.1)l=.2+Vt()*.12,c=.12+Vt()*.09,h=-.8+Vt()*.6,u=.55+Math.random()*.4;else if(a<.86){if(t===at.RIBBON){let g=Math.random()<.32,x=g?.12+Math.pow(Math.random(),.85)*1.02:Math.random()*2.5-1.25,p=!g&&Math.random()<.58,f=Je.smoothstep(x,0,.9),S=p?.026+f*.025:.1+f*.17,v=.31*x+.19*Math.sin(x*2.6)-f*.1;l=x+Vt()*.035,c=v+Vt()*S,h=-.7+Math.sin(x*3.2)*.9+Vt()*.48}else{let g=.09+Math.pow(Math.random(),.72)*1.16,x=o%3*Math.PI*2/3+Math.log(1+g*4)*2.5,p=Math.random()<.72?.026+g*.032:.065+g*.065,f=Vt()*p;l=.1+Math.cos(x)*g-Math.sin(x)*f,c=Math.sin(x)*g*.68+Math.cos(x)*f*.68+Vt()*.045,h=-.7+Math.sin(x)*g*.65+Vt()*.38}u=.44+Math.exp(-((l-.24)**2+(c-.09)**2)*1.3)*.36+Math.random()*.37}else if(a<.96){let m=o%2===0;l=m?.61+Vt()*.27:Vt()*.72,c=m?-.08+Vt()*.32:Vt()*.53,h=-1.8+Vt()*.8,u=.12+Math.random()*.18}else l=(Math.random()-.5)*2.6,c=(Math.random()-.5)*2.2,h=-2.8+Math.random()*3.4,u=.3+Math.random()*.3;if(r!==void 0){if(a<.86){l+=a<.1?.18:.16+c*.15,c=c*1.22+.12*l+.06;let x=1-Je.smoothstep(l,-.65,.18);h-=.45+x*1.25}let m=(l*n.x-r)/1.28,g=(c*n.y+.2)/3.15;u*=Je.lerp(.07,1,Je.smoothstep(Math.hypot(m,g),.45,1.35))}l=Je.clamp(l,-1.45,1.45),c=Je.clamp(c,-1.28,1.28),i.set([l*n.x,c*n.y,h],o*3);let d=bh.clone().lerp(Sh,.22+Math.random()*.3).lerp(Th,.32+Math.random()*.3);o%43===0?d.lerp(el,.88):a<.86&&d.lerp(el,.25),d.multiplyScalar(u),e.set([d.r,d.g,d.b],o*3)}return Mh[t]}function wh(i,e,t={value:new P}){let n=innerWidth<600?15e3:28e3,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n),a=new tt;for(let d=0;d<n;d++)o[d]=d%17===0?1:0;a.setAttribute("position",new Ce(s,3)),a.setAttribute("color",new Ce(r,3)),a.setAttribute("aHaze",new Ce(o,1));let l={uFocus:t,uAspect:{value:1},uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},c=new $e({uniforms:l,transparent:!0,depthWrite:!1,blending:ft,vertexColors:!0,vertexShader:`attribute float aHaze;uniform vec3 uFocus;uniform float uAspect;uniform float uTime,uOpacity,uPixel;varying vec3 vColor;varying float vAlpha;void main(){vec3 p=position;p+=vec3(sin(uTime*.12+p.y),cos(uTime*.09+p.x),0.0)*.035;vec4 mv=modelViewMatrix*vec4(p,1.0);vColor=color*1.8;vAlpha=uOpacity*mix(.20+.08*sin(uTime*.7+p.x*3.0),.043,aHaze);gl_PointSize=clamp(mix(1.65,24.0,aHaze)*uPixel*(14.0/-mv.z),.75,mix(3.5,42.0,aHaze));gl_Position=projectionMatrix*mv;
   if(uFocus.z>0.0){
    float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uAspect,1.0));
    vAlpha*=smoothstep(.62,1.74,d/uFocus.z);
   }
  }`,fragmentShader:"varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*6.0));}"}),h=new St(a,c);h.frustumCulled=!1,i.add(h);let u=0;return{refresh(d,m){as(s,r,d,m);for(let g=2;g<s.length;g+=3)s[g]-=1.5;a.attributes.position.needsUpdate=!0,a.attributes.color.needsUpdate=!0,u=0,l.uOpacity.value=0,h.visible=!1},update(d,m,g){u=Je.damp(u,.92*g,g>0?3.4:5,m),h.visible=u>.002,l.uOpacity.value=u,l.uTime.value=d,l.uPixel.value=e.getPixelRatio(),l.uAspect.value=e.domElement.width/e.domElement.height}}}function xa(i,e,t=!0){let n=innerWidth<600?6:8,s=52,r={uTime:{value:0},uOpacity:{value:1},uPixel:{value:e.getPixelRatio()},uViewport:{value:new le(innerWidth,innerHeight)}},o=`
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
 `,a=Array.from({length:n},(F,te)=>[te*2.399963,1.22+te%4*.16,te%3*2.0943951,te/n]),l=[0,0,1,0,1,1],c=[-1,1,-1,1,1,-1],h=n*s*6,u=new Float32Array(h*4),d=new Float32Array(h),m=new Float32Array(h),g=0;for(let F=0;F<n;F++)for(let te=0;te<s;te++)for(let ae=0;ae<6;ae++,g++)u.set(a[F],g*4),d[g]=(te+l[ae])/s,m[g]=c[ae];let x=new tt;x.setAttribute("position",new Ce(new Float32Array(h*3),3)),x.setAttribute("aSeed",new Ce(u,4)),x.setAttribute("aLag",new Ce(d,1)),x.setAttribute("aEdge",new Ce(m,1));let p=new $e({uniforms:r,transparent:!0,depthWrite:!1,side:Ft,blending:ft,vertexShader:`attribute vec4 aSeed;attribute float aLag,aEdge;uniform float uTime;uniform vec2 uViewport;varying float vAlpha,vEdge;varying vec3 vColor;${o}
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
   }`,fragmentShader:"uniform float uOpacity;varying float vAlpha,vEdge;varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,uOpacity*vAlpha*exp(-vEdge*vEdge*4.2));}"}),f=new bt(x,p);f.frustumCulled=!1,i.add(f);let S=new tt;S.setAttribute("position",new Ce(new Float32Array(n*3),3)),S.setAttribute("aSeed",new Ce(new Float32Array(a.flat()),4));let v=new $e({uniforms:r,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha;${o}
   void main(){vec3 p=comet(uTime,aSeed,0.0);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp((6.8+aSeed.w*2.0)*uPixel*(12.0/-mv.z),2.0,15.0);vAlpha=clearance(p)*.52*(.74+.26*sin(uTime*.75+aSeed.x))*cometFade(uTime,aSeed);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(2.1,1.65,.98,uOpacity*vAlpha*(exp(-d*d*25.0)+exp(-d*d*4.0)*.15));}"}),b=new St(S,v);b.frustumCulled=!1,i.add(b);let R=n*30,w=new Float32Array(R*4),E=new Float32Array(R);for(let F=0;F<R;F++)w.set(a[Math.floor(F/30)],F*4),E[F]=(F%30+.5)/30;let W=new tt;W.setAttribute("position",new Ce(new Float32Array(R*3),3)),W.setAttribute("aSeed",new Ce(w,4)),W.setAttribute("aLag",new Ce(E,1));let M=new $e({uniforms:r,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`attribute vec4 aSeed;attribute float aLag;uniform float uTime,uPixel;varying float vAlpha;${o}
   void main(){vec3 p=comet(uTime,aSeed,aLag);p+=vec3(sin(aLag*193.0+aSeed.x),cos(aLag*257.0),sin(aLag*179.0))*(.025+aLag*.07);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(1.8*uPixel*(12.0/-mv.z),.7,3.5);vAlpha=clearance(p)*pow(1.0-aLag,1.8)*.38*cometFade(uTime,aSeed)*step(aLag*1.10*(.105+aSeed.w*.012),cometTravel(uTime,aSeed));gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(1.1,.68,.29,uOpacity*vAlpha*exp(-d*d*9.0));}"}),A=new St(W,M);return A.frustumCulled=!1,i.add(A),t&&(document.body.dataset.portraitAccents=String(n),document.body.dataset.portraitAccentStyle="rising-helix"),{setOpacity(F){r.uOpacity.value=F},update(F,te=1){r.uTime.value=F,r.uPixel.value=e.getPixelRatio()*te,r.uViewport.value.set(e.domElement.clientWidth,e.domElement.clientHeight)},dispose(){for(let[F,te,ae]of[[f,x,p],[b,S,v],[A,W,M]])i.remove(F),te.dispose(),ae.dispose()}}}function Ah(i,e,t,n){let s=t.length/8,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s*2),l=new Float32Array(s),c=new Float32Array(s*3),h=new Float32Array(s*3),u=new Float32Array(s),d=n?n.length/8:0;for(let B=0;B<s;B++){let z=B*8;if(r.set(t.subarray(z,z+3),B*3),o.set(t.subarray(z+3,z+6),B*3),a[B*2]=t[z+7],a[B*2+1]=(t[z+7]+.519+B*.137)%1,l[B]=t[z+6],d){let X=Math.min(d-1,Math.floor((B+.5)*d/s))*8;c.set(n.subarray(X,X+3),B*3),h.set(n.subarray(X+3,X+6),B*3),u[B]=n[X+6]}else c.set(t.subarray(z,z+3),B*3),h.set(t.subarray(z+3,z+6),B*3),u[B]=t[z+6]}let m=new tt;m.setAttribute("position",new Ce(r,3)),m.setAttribute("aColor",new Ce(o,3)),m.setAttribute("aSeed",new Ce(a,2)),m.setAttribute("aDetail",new Ce(l,1)),m.setAttribute("aEmbrace",new Ce(c,3)),m.setAttribute("aEmbraceColor",new Ce(h,3)),m.setAttribute("aEmbraceDetail",new Ce(u,1));let g=new Float32Array(s*3),x=new Float32Array(s*3);m.setAttribute("aGalaxy",new Ce(g,3)),m.setAttribute("aGalaxyColor",new Ce(x,3));let p={uFinale:{value:0},uEmbrace:{value:0},uGalaxyToPortrait:{value:new dt},uTime:{value:0},uPixel:{value:e.getPixelRatio()},uEnergy:{value:0},uBufferSize:{value:new le}},f=new $e({uniforms:p,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`attribute vec3 aColor,aEmbrace,aEmbraceColor,aGalaxy,aGalaxyColor;attribute vec2 aSeed;attribute float aDetail,aEmbraceDetail;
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
   }`}),S=new kt,v=new St(m,f);v.frustumCulled=!1,S.add(v),i.add(S);let b=xa(S,e),R=-100,w=0,E=0,W=!1,M=0,A=0,F=-100,te=0,ae=0,D=-100,O=new P;return{group:S,count:s,setEmbrace(B,z=!1){let X=B?1:0;z?(ae=X,te=X,D=-100,p.uEmbrace.value=X):X!==te&&(ae=p.uEmbrace.value,te=X,D=performance.now()/1e3),document.body.dataset.portraitEmbrace=String(B)},setFinale(B,z){A=p.uFinale.value,M=B?1:0,F=performance.now()/1e3,B&&(as(g,x,at.SPIRAL,z),m.attributes.aGalaxy.needsUpdate=!0,m.attributes.aGalaxyColor.needsUpdate=!0),document.body.dataset.portraitFinale=String(B)},refreshFinale(B){M&&(as(g,x,at.SPIRAL,B),m.attributes.aGalaxy.needsUpdate=!0,m.attributes.aGalaxyColor.needsUpdate=!0)},setGalaxyMode(B){W=B,document.body.dataset.portraitGalaxy=String(B)},celebrate(){R=performance.now()/1e3,w++,document.body.dataset.portraitBurst=String(w),document.body.dataset.portraitAura="active"},hitTest(B,z,X,q){if(M||te)return!1;S.updateMatrixWorld(!0);let ne=q.getBoundingClientRect(),j=1/0,de=-1/0,G=1/0,ie=-1/0;for(let ye of[-1.07,1.07])for(let Re of[-2.85,3.2]){O.set(ye,Re,0).applyMatrix4(S.matrixWorld).project(X);let Te=(O.x*.5+.5)*ne.width+ne.left,fe=(-O.y*.5+.5)*ne.height+ne.top;j=Math.min(j,Te),de=Math.max(de,Te),G=Math.min(G,fe),ie=Math.max(ie,fe)}return B>=j-12&&B<=de+12&&z>=G&&z<=ie},update(B,z,X,q){let ne=B-R,j=ne<7.8?Math.sin(Math.min(1,ne/.45)*Math.PI/2)*Math.min(1,(7.8-ne)/2):0;E=Je.damp(E,j*.45,4,z),p.uEnergy.value=E,p.uTime.value=B,p.uPixel.value=e.getPixelRatio()*q;let de=Je.clamp((B-F)/3,0,1);p.uFinale.value=A+(M-A)*de;let G=Je.clamp((B-D)/2.75,0,1);p.uEmbrace.value=ae+(te-ae)*G,p.uBufferSize.value.set(e.domElement.width,e.domElement.height),b.setOpacity(Math.max(0,1-Math.max(p.uFinale.value,p.uEmbrace.value))),b.update(B,q);let ie=Math.atan2(X.position.x-S.position.x,Math.max(.5,X.position.z-S.position.z));S.rotation.set(0,ie*.36*(1-p.uEmbrace.value),0),S.updateMatrixWorld(!0),p.uGalaxyToPortrait.value.copy(S.matrixWorld).invert(),ne>=7.8&&(document.body.dataset.portraitAura=W?"galaxy":"idle")},dispose(){b.dispose(),m.dispose(),f.dispose(),i.remove(S)}}}function Eh(i,e){let t=innerWidth<600?950:1900,n=new Float32Array(t*3),s=new Float32Array(t*4);for(let c=0;c<t;c++)n.set([(Math.random()-.5)*26,(Math.random()-.5)*19,-7+Math.random()*15],c*3),s.set([Math.random(),Math.random(),Math.random(),Math.random()],c*4);let r=new tt;r.setAttribute("position",new Ce(n,3)),r.setAttribute("aSeed",new Ce(s,4));let o={uTime:{value:0},uPixel:{value:e.getPixelRatio()}},a=new $e({uniforms:o,transparent:!0,depthWrite:!1,blending:Zn,vertexShader:"attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha,vCrystal,vRotation;void main(){vec3 p=position;p.y=9.5-mod(9.5-position.y+uTime*(.24+aSeed.x*.42),19.0);p.x+=sin(uTime*.26+aSeed.y*6.283)*(.18+aSeed.z*.45);p.z+=sin(uTime*.16+aSeed.w*6.283)*.22;vec4 mv=modelViewMatrix*vec4(p,1.0);float nearFlake=step(.88,aSeed.z);gl_PointSize=clamp((2.0+aSeed.z*4.8+nearFlake*7.2)*uPixel*(14.0/-mv.z),1.4,24.0);vCrystal=nearFlake;vRotation=uTime*(.12+aSeed.x*.13)+aSeed.y*6.28;vAlpha=(.26+aSeed.w*.44)*smoothstep(0.0,2.5,9.5-abs(p.y));gl_Position=projectionMatrix*mv;}",fragmentShader:"varying float vAlpha,vCrystal,vRotation;void main(){vec2 p=(gl_PointCoord-.5)*2.0;float r=length(p);if(r>1.0)discard;float a=atan(p.y,p.x)+vRotation;float arms=pow(abs(cos(a*3.0)),28.0);float branch=pow(abs(cos(a*3.0+sin(r*16.0)*.32)),20.0)*smoothstep(.22,.36,r)*(1.0-smoothstep(.65,.9,r));float crystal=(arms*.80+branch*.45)*(1.0-smoothstep(.73,1.0,r))+exp(-r*r*18.0)*.4;float round=exp(-r*r*5.2);float alpha=mix(round,crystal,vCrystal)*vAlpha;gl_FragColor=vec4(.93,.95,1.0,alpha);}"}),l=new St(r,a);return l.frustumCulled=!1,i.add(l),{update(c){l.visible=innerWidth>600,o.uTime.value=c,o.uPixel.value=e.getPixelRatio()*Math.min(1,e.domElement.clientHeight/innerHeight)}}}function L0(i,e){return((e+i*.06)%1+1)%1}function Ch(i,e,t,n,s){let r=L0(i,e),o=Math.floor(n/.14*3)*2.0943951,a=r*Math.PI*4.2+o+i*.18,l=1.19+t*.53+Math.sin(r*Math.PI)*.12;return s[0]=Math.cos(a)*l,s[1]=-2.92+r*6.4,s[2]=Math.sin(a)*l*.62,s}var Rh=`
 float orbitTravel(float time,vec4 seed){return fract(seed.x+time*.060);}
 float orbitFade(float time,vec4 seed){float s=orbitTravel(time,seed);return smoothstep(0.0,.11,s)*(1.0-smoothstep(.89,1.0,s));}
 vec3 portraitOrbit(float time,vec4 seed){
  float s=orbitTravel(time,seed),lane=floor(seed.w/.14*3.0)*2.0943951;
  float a=s*13.194689145+lane+time*.18,radius=1.19+seed.z*.53+sin(s*3.141592654)*.12;
  return vec3(cos(a)*radius,-2.92+s*6.40,sin(a)*radius*.62);
 }
`;function I0(i,e,t,n,s){let r=Math.sin(i*8.4)*.72,o=e-.22;return s[0]=.22+o*Math.cos(r),s[1]=t+Math.sin(i*1.5)*.045,s[2]=n+Math.abs(o)*Math.sin(r)*.5,s}function Ph(i,e,t,n,s){I0(i,e,t,n,s);let r=i*.18+.4,o=Math.sin(r+.5)*.16,a=Math.cos(o),l=Math.sin(o),c=(s[0]-.22)*.62,h=(s[1]-2)*.62;return s[0]=.17+Math.cos(r)*1.32+c*a-h*l,s[1]=.55+Math.sin(r)*3+c*l+h*a,s[2]=.25-Math.sin(r)*.7+s[2]*.62,s}var Lh=`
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
`;function Ih(i,e){let t=innerWidth<=600,n=t?950:2300,s=new Float32Array(n*3),r=new Float32Array(n*2),o=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,Math.random())))*Math.cos(Math.random()*Math.PI*2);for(let d=0;d<n;d++){let m=d%2===0?-1:1,g=Math.random(),x=-.8+m*(2.28+.55*Math.sin(g*Math.PI))+o()*.3,p=-2.8+g*6.5+o()*.3,f=-2.5-Math.random()*1.8;s.set([x,p,f],d*3),r.set([Math.random(),d%53===0?1:0],d*2)}let a=new tt;a.setAttribute("position",new Ce(s,3)),a.setAttribute("aSeed",new Ce(r,2));let l={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},c=new $e({uniforms:l,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`attribute vec2 aSeed;uniform float uTime,uOpacity,uPixel;varying float vAlpha;varying vec3 vColor;
   void main(){vec3 p=position;p.x+=sin(uTime*.13+p.y)*.05;p.y+=cos(uTime*.11+p.x)*.04;vec4 mv=modelViewMatrix*vec4(p,1.0);
    vColor=mix(vec3(.78,.37,.18),vec3(1.0,.82,.55),aSeed.x)*1.25;
    vAlpha=uOpacity*mix(.09+aSeed.x*.10,.024,aSeed.y)*smoothstep(1.55,2.35,abs(p.x+.8));
    gl_PointSize=clamp(mix(1.1+aSeed.x*1.2,9.0,aSeed.y)*uPixel*(14.0/-mv.z),.7,12.0);gl_Position=projectionMatrix*mv;
   }`,fragmentShader:"varying float vAlpha;varying vec3 vColor;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*7.0));}"}),h=new St(a,c);h.frustumCulled=!1,i.add(h);let u=0;return{update(d,m,g,x){u=Je.damp(u,g?t?.6:.8:0,2.2,m),h.visible=u>.002,l.uOpacity.value=u,l.uTime.value=d,l.uPixel.value=e.getPixelRatio()*x}}}function Uh(i,e,t){let n=new kt;i.add(n);let s={uTime:{value:0},uColorA:{value:new Ne("#e6a868")},uColorB:{value:new Ne("#5a213a")},uStrength:{value:.45}},r=new $e({uniforms:s,transparent:!0,depthWrite:!1,side:Ft,blending:ft,vertexShader:`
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
   }`}),o=new bt(new Bn(34,13.5,48,8),r);o.position.set(0,2.3,-13.5),n.add(o);let a=new bt(new Bn(38,12,40,6),r);a.position.set(1.2,3,-16.2),a.rotation.y=.16,n.add(a);let l=t?2400:4400,c=new Float32Array(l*3),h=new Float32Array(l*4);for(let k=0;k<l;k++){let be=k/l;if(be<.56){let N=k%7,y=N<4?1.1+N*1.15+(Math.random()-.5)*.28:.8+Math.pow(Math.random(),.7)*7.8,_=Math.random()*Math.PI*2;c.set([Math.cos(_)*y*1.18,-2.96+(Math.random()-.5)*.04,Math.sin(_)*y*.78],k*3),h.set([Math.random(),y/8.5,Math.random(),0],k*4)}else if(be<.78){let N=Math.random(),y=-1.95+N*3.65,_=Math.sin(N*Math.PI)*.52+(Math.random()-.5)*(.48+Math.sin(N*Math.PI)*.35);c.set([y,-2.95+(Math.random()-.5)*.03,_],k*3),h.set([N,Math.random(),Math.random(),1],k*4)}else{let N=k%2===0,y=N?-1.92:1.72,_=Math.random()*Math.PI*2,I=Math.pow(Math.random(),.62)*(N?1.05:1.65);c.set([y+Math.cos(_)*I,-2.97-Math.random()*.04,Math.sin(_)*I*.65],k*3),h.set([Math.random(),N?0:1,Math.random(),2],k*4)}}let u=new tt;u.setAttribute("position",new Ce(c,3)),u.setAttribute("aSeed",new Ce(h,4));let d={uTime:{value:0},uOpacity:{value:1},uCouple:{value:0},uPixel:{value:e.getPixelRatio()},uAccent:{value:new Ne("#f0c286")}},m=new $e({uniforms:d,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`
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
   }`}),g=new St(u,m);g.frustumCulled=!1,n.add(g);let x=t?95:190,p=new Float32Array(x*3),f=new Float32Array(x*4);for(let k=0;k<x;k++){let be=k<x*.22,N=(Math.random()-.5)*(be?16:24),y=(Math.random()-.5)*14,_=be?2.2+Math.random()*3.6:-2.5-Math.random()*9.5;p.set([N,y,_],k*3),f.set([Math.random(),Math.random(),Math.random(),be?1:0],k*4)}let S=new tt;S.setAttribute("position",new Ce(p,3)),S.setAttribute("aSeed",new Ce(f,4));let v={uTime:{value:0},uPixel:{value:e.getPixelRatio()},uTint:{value:new Ne("#f4c890")}},b=new $e({uniforms:v,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`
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
   }`}),R=new St(S,b);R.frustumCulled=!1,n.add(R);let w=t?300:540,E=new Float32Array(w*4);for(let k=0;k<w;k++)E.set([Math.random(),Math.random(),Math.random(),Math.random()],k*4);let W=new tt;W.setAttribute("position",new Ce(new Float32Array(w*3),3)),W.setAttribute("aSeed",new Ce(E,4));let M={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},A=new $e({uniforms:M,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`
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
   }`}),F=new St(W,A);F.frustumCulled=!1,F.visible=!1,n.add(F);let te=t?220:420,ae=new Float32Array(te*4);for(let k=0;k<te;k++)ae.set([Math.random(),Math.random(),Math.random(),Math.random()],k*4);let D=new tt;D.setAttribute("position",new Ce(new Float32Array(te*3),3)),D.setAttribute("aSeed",new Ce(ae,4));let O={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},B=new $e({uniforms:O,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`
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
   }`}),z=new St(D,B);z.frustumCulled=!1,z.visible=!1,n.add(z);let X=t?90:160,q=new Float32Array(X*3),ne=new Float32Array(X*3),j=new Float32Array(X),de=new Float32Array(X),G=new tt;G.setAttribute("position",new Ce(q,3)),G.setAttribute("aLife",new Ce(j,1)),G.setAttribute("aSize",new Ce(de,1));let ie={uPixel:{value:e.getPixelRatio()}},ye=new $e({uniforms:ie,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`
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
   }`}),Re=new St(G,ye);Re.frustumCulled=!1,n.add(Re);let Te=0,fe=new P,ke=new Ne("#e6a868"),Pe=new Ne("#5a213a"),Fe=.45,L=1,pe=0,ee=0,se=0;return{setMood({a:k,b:be,strength:N}){ke.set(k),Pe.set(be),Fe=N},spawnPointerSpark(k,be,N,y,_=2){let I=y.getBoundingClientRect(),J=(k-I.left)/Math.max(1,I.width)*2-1,Q=-((be-I.top)/Math.max(1,I.height))*2+1;fe.set(J,Q,.5).unproject(N).sub(N.position).normalize();let H=(.4-N.position.z)/Math.min(-.001,fe.z),Me=N.position.x+fe.x*H,he=N.position.y+fe.y*H;for(let me=0;me<_;me++){let Se=Te;Te=(Te+1)%X,q[Se*3]=Me+(Math.random()-.5)*.14,q[Se*3+1]=he+(Math.random()-.5)*.14,q[Se*3+2]=.4+(Math.random()-.5)*.3,ne[Se*3]=(Math.random()-.5)*.38,ne[Se*3+1]=.18+Math.random()*.44,ne[Se*3+2]=(Math.random()-.5)*.25,j[Se]=.85+Math.random()*.35,de[Se]=4.2+Math.random()*4.8}},update(k,be,{showFloor:N,isCouple:y,isEmbrace:_=!1,framingRatio:I}){let J=e.getPixelRatio()*I;s.uTime.value=k,s.uColorA.value.lerp(ke,Math.min(1,be*1.6)),s.uColorB.value.lerp(Pe,Math.min(1,be*1.6)),s.uStrength.value=Je.damp(s.uStrength.value,Fe,2,be),L=Je.damp(L,N?1:0,3,be),pe=Je.damp(pe,y||_?1:0,2.4,be),g.visible=L>.01,d.uTime.value=k,d.uOpacity.value=L,d.uCouple.value=pe,d.uPixel.value=J,d.uAccent.value.copy(s.uColorA.value),v.uTime.value=k,v.uPixel.value=J,v.uTint.value.copy(s.uColorA.value),ee=Je.damp(ee,y?.92:0,2.2,be),F.visible=ee>.01,M.uTime.value=k,M.uOpacity.value=ee,M.uPixel.value=J,se=Je.damp(se,_?.94:0,2.2,be),z.visible=se>.01,O.uTime.value=k,O.uOpacity.value=se,O.uPixel.value=J;let Q=!1;for(let H=0;H<X;H++)j[H]>0&&(Q=!0,j[H]=Math.max(0,j[H]-be*.88),q[H*3]+=ne[H*3]*be,q[H*3+1]+=ne[H*3+1]*be,q[H*3+2]+=ne[H*3+2]*be,ne[H*3]*=.97,ne[H*3+1]*=.98);Re.visible=Q,Q&&(G.attributes.position.needsUpdate=!0,G.attributes.aLife.needsUpdate=!0,G.attributes.aSize.needsUpdate=!0,ie.uPixel.value=J)}}}var fn=[{id:1,title:"\u671F\u5F85\u6709\u4F60\u7684\u51AC\u5929",subtitle:"2026.12.19 \xB7 \u51AC\u65E5\u5BC4\u8BED",src:"./assets/cards/card-01.webp",thumb:"./assets/cards/thumb-01.webp",h:.8,angle:-.34,tilt:-.05},{id:2,title:"\u5C81\u81F3\u7ACB\u51AC\uFF0C\u56F4\u7089\u76F8\u62E5",subtitle:"2026.12.19 \xB7 \u7ACB\u51AC\u624B\u672D",src:"./assets/cards/card-02.webp",thumb:"./assets/cards/thumb-02.webp",h:.75,angle:.44,tilt:.06},{id:3,title:"\u5927\u5730\u85CF\u5728\u96EA\u91CC\uFF0C\u4F60\u85CF\u5728\u6211\u5FC3\u91CC",subtitle:"2026.12.19 \xB7 \u51AC\u96EA\u60C5\u8BD7",src:"./assets/cards/card-03.webp",thumb:"./assets/cards/thumb-03.webp",h:.64,angle:-.82,tilt:-.06},{id:4,title:"\u6070\u597D\u4EC0\u4E48\u90FD\u6070\u597D",subtitle:"\u4E24\u4E2A\u771F\u8BDA\u7684\u4EBA\u4E92\u76F8\u966A\u4F34",src:"./assets/cards/card-04.webp",thumb:"./assets/cards/thumb-04.webp",h:.6,angle:-.02,tilt:.03},{id:5,title:"\u4F59\u4E0B\u6240\u6709\u6E29\u67D4\uFF0C\u5168\u90FD\u7559\u7ED9\u4F60",subtitle:"\u79CB \xB7 \u4ECA\u65E5\u98CE\u5F88\u8F6F\uFF0C\u9633\u5149\u5F88\u6696",src:"./assets/cards/card-05.webp",thumb:"./assets/cards/thumb-05.webp",h:.56,angle:.78,tilt:.05},{id:6,title:"\u5FD9\u5B8C\u4EE5\u540E\uFF0C\u7EC8\u4E8E\u53EF\u4EE5\u597D\u597D\u60F3\u4F60",subtitle:"2026.12.19 \xB7 to \u79CB \xB7 \u4F73\u9E3F",src:"./assets/cards/card-06.webp",thumb:"./assets/cards/thumb-06.webp",h:.45,angle:-.46,tilt:-.04},{id:7,title:"\u538B\u4E0D\u4F4F\u4E0A\u626C\u7684\u5634\u89D2",subtitle:"\u9694\u7740\u5C4F\u5E55\u4E5F\u60F3\u4E0E\u4F60\u8F6C\u5708",src:"./assets/cards/card-07.webp",thumb:"./assets/cards/thumb-07.webp",h:.41,angle:.4,tilt:.04},{id:8,title:"\u6EE1\u8111\u5B50\u90FD\u662F\u4F60\uFF0C\u4F60\u5F97\u8D1F\u8D23",subtitle:"\u65E9\u4E2D\u665A\u90FD\u5728\u60F3\u4F60 \xB7 @\u79CB",src:"./assets/cards/card-08.webp",thumb:"./assets/cards/thumb-08.webp",h:.37,angle:-1.08,tilt:-.07},{id:9,title:"\u89C1\u9762\u4E00\u5B9A\u8981\u72E0\u72E0\u62B1\u4F4F\u4F60",subtitle:"12.20 \xB7 \u5C0F\u72D7\u7B80\u7B14\u753B \xB7 \u674E",src:"./assets/cards/card-09.webp",thumb:"./assets/cards/thumb-09.webp",h:.28,angle:.96,tilt:.06},{id:10,title:"\u6211\u559C\u6B22\u4F60\uFF0C\u79CB \u2661",subtitle:"12.20 \xB7 \u6367\u82B1\u5C0F\u72D0\u72F8",src:"./assets/cards/card-10.webp",thumb:"./assets/cards/thumb-10.webp",h:.25,angle:-.14,tilt:-.03},{id:11,title:"\u7231\u4E00\u4E2A\u4EBA\uFF0C\u5C31\u8BE5\u59CB\u7EC8\u7231\u4E00\u4E2A\u4EBA",subtitle:"\u8BA4\u771F\u4E14\u957F\u4E45\u7684\u504F\u7231",src:"./assets/cards/card-11.webp",thumb:"./assets/cards/thumb-11.webp",h:.22,angle:-.78,tilt:-.05,tall:!0},{id:12,title:"\u6211\u7684\u9009\u62E9\u91CC\uFF0C\u53EA\u6709\u4F60",subtitle:"\u4EB2\u7231\u7684\u79CB \xB7 \u674E\u4F73\u9E3F \u2661",src:"./assets/cards/card-12.webp",thumb:"./assets/cards/thumb-12.webp",h:.14,angle:.52,tilt:.05},{id:13,title:"\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u7684\u79CB",subtitle:"26\u5E74\u51AC \xB7 I love you \xB7 \u4F73\u9E3F",src:"./assets/cards/card-13.webp",thumb:"./assets/cards/thumb-13.webp",h:.11,angle:-.34,tilt:-.04},{id:14,title:"Always, Honestly, Completely",subtitle:"No matter where you are \xB7 Love you",src:"./assets/cards/card-14.webp",thumb:"./assets/cards/thumb-14.webp",h:.08,angle:.16,tilt:.03}];function Dh(i,e,t){let n=new kt;i.add(n);let s=new ea,r=new Bn(.205,.275),o=new Bn(.36,.45),a=new Qn({transparent:!0,opacity:0,depthWrite:!1,side:Ft}),l=new Rs({color:16043149,transparent:!0,opacity:.44,blending:ft,depthWrite:!1}),c=[],h=[],u=new Float32Array(fn.length*3),d=new Float32Array(fn.length*2),m=new Gr(new Uint8Array([240,224,198,255]),1,1);m.colorSpace=Lt,m.needsUpdate=!0;let g=new Array(fn.length).fill(null),x=new Array(fn.length).fill(null),p=new Set;fn.forEach((N,y)=>{let _=-2.1+N.h*4.42,I=(1-N.h)*1.8+.095,J=Math.sin(N.angle)*I,Q=Math.cos(N.angle)*I,H=new kt;H.position.set(J,_,Q),H.rotation.y=N.angle*.72,H.rotation.z=N.tilt,n.add(H);let Me=[new P(0,.15,0),new P(0,0,0)],he=new Hr(new tt().setFromPoints(Me),l);H.add(he),u.set([J,_+.15,Q],y*3),d.set([y*.618,y*.37%1],y*2);let me=new kt;me.position.set(0,-.14,0),H.add(me);let Se={uTex:{value:m},uTime:{value:0},uOpacity:{value:1},uHover:{value:0},uOpened:{value:0},uSeed:{value:y*1.37+.5}},ze=new $e({uniforms:Se,transparent:!0,depthWrite:!1,side:Ft,vertexShader:`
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
    }`}),re=new bt(r,ze);re.renderOrder=4,me.add(re);let Oe=new bt(o,a);Oe.userData.cardIndex=y,me.add(Oe),h.push(Oe),c.push({card:N,anchor:H,swing:me,mesh:re,mat:ze,uniforms:Se,hover:0,baseTilt:N.tilt,seed:y*1.7+.4})});let f=new tt;f.setAttribute("position",new Ce(u,3)),f.setAttribute("aSeed",new Ce(d,2));let S={uTime:{value:0},uOpacity:{value:1},uPixel:{value:e.getPixelRatio()}},v=new $e({uniforms:S,transparent:!0,depthWrite:!1,blending:ft,vertexShader:`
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
   }`}),b=new St(f,v);b.frustumCulled=!1,n.add(b);let R=document.querySelector("#card-modal"),w=document.querySelector("#card-modal-img"),E=document.querySelector("#card-modal-frame"),W=document.querySelector("#card-modal-paper"),M=document.querySelector("#card-loading-pill"),A=document.querySelector("#card-modal-index"),F=document.querySelector("#card-modal-title"),te=document.querySelector("#card-modal-sub"),ae=document.querySelector("#card-modal-dots"),D=document.querySelector("#card-prev"),O=document.querySelector("#card-next"),B=document.querySelector("#card-close"),z=document.querySelector("#card-hover-tip"),X=document.querySelector("#tree-cards-badge"),q=document.querySelector("#tree-cards-count"),ne=new Set,j=-1,de=!1,G=1,ie=-1;function ye(N,y){g[N]=y,s.load(y,_=>{_.colorSpace=Lt,_.anisotropy=4,c[N].uniforms.uTex.value=_}),de&&j===N&&!x[N]&&(w.src=y)}function Re(N,y){x[N]||(x[N]=y,de&&j===N&&(w.src=y,w.classList.remove("preview"),M&&(M.hidden=!0)))}async function Te(N,y){let _=await fetch(N.url);if(!_.ok)throw Error("HTTP "+_.status);let I=new Uint8Array(N.total),J=0,Q=0,H=0;function Me(){for(;Q<N.sizes.length&&H+N.sizes[Q]<=J;){let he=N.sizes[Q],me=I.subarray(H,H+he),Se=URL.createObjectURL(new Blob([me],{type:"image/webp"}));y(Q,Se),H+=he,Q++}}if(_.body?.getReader){let he=_.body.getReader();for(;J<N.total;){let{done:me,value:Se}=await he.read();if(me)break;I.set(Se,J),J+=Se.length,Me()}}else I.set(new Uint8Array(await _.arrayBuffer()),0),J=N.total,Me()}async function fe(N){if(x[N]||p.has(N))return;p.add(N);let y=fn[N].src;for(let _=0;_<2;_++)try{let I=await fetch(y,{cache:_?"reload":"default"});if(!I.ok)throw Error("HTTP "+I.status);let J=await I.blob();Re(N,URL.createObjectURL(J)),p.delete(N);return}catch(I){_&&console.warn("Card fetch failed",N,I)}p.delete(N),de&&j===N&&!x[N]&&(w.onload=()=>{w.classList.remove("preview"),M&&(M.hidden=!0)},w.src=y)}typeof ut<"u"?(Te(ut.thumbs,ye).catch(()=>{fn.forEach((N,y)=>ye(y,N.thumb))}),setTimeout(()=>{Te(ut.full,Re).catch(N=>console.warn("Card pack stream fallback",N))},350)):fn.forEach((N,y)=>ye(y,N.thumb));let ke=fn.map((N,y)=>{let _=document.createElement("button");return _.type="button",_.className="card-dot",_.title=String(y+1).padStart(2,"0"),_.setAttribute("aria-label",`\u7B2C ${y+1} \u5C01`),_.addEventListener("click",()=>Fe(y)),ae?.appendChild(_),_});function Pe(){q&&(q.textContent=ne.size?`${ne.size}/${fn.length}`:"")}function Fe(N){let y=fn.length;j=(N%y+y)%y;let _=fn[j];ne.add(j),c[j].uniforms.uOpened.value=1,Pe(),E.classList.toggle("is-tall",!!_.tall),w.alt=`${_.title} \u2014 \u624B\u5199\u5723\u8BDE\u4FE1`,w.onload=null,W&&(W.scrollTop=0),x[j]?(w.src=x[j],w.classList.remove("preview"),M&&(M.hidden=!0)):(w.src=g[j]||_.thumb,w.classList.add("preview"),M&&(M.hidden=!1),fe(j)),A.textContent=`LETTER ${String(j+1).padStart(2,"0")} / ${y}`,F.textContent=_.title,te.textContent=_.subtitle,ke.forEach((I,J)=>{I.classList.toggle("active",J===j),I.classList.toggle("read",ne.has(J))})}function L(N=0){Fe(N),de||(de=!0,R.hidden=!1,requestAnimationFrame(()=>R.classList.add("open")),z&&(z.hidden=!0),t?.(!0))}function pe(){de&&(de=!1,R.classList.remove("open"),t?.(!1),setTimeout(()=>{de||(R.hidden=!0)},320))}D?.addEventListener("click",N=>{N.stopPropagation(),Fe(j-1)}),O?.addEventListener("click",N=>{N.stopPropagation(),Fe(j+1)}),B?.addEventListener("click",N=>{N.stopPropagation(),pe()}),R?.addEventListener("click",N=>{N.target===R&&pe()}),X?.addEventListener("click",N=>{N.stopPropagation(),L(j>=0?j:0)});let ee=null;E?.addEventListener("touchstart",N=>{N.touches.length===1&&(ee=[N.touches[0].clientX,N.touches[0].clientY])},{passive:!0}),E?.addEventListener("touchend",N=>{if(!ee||N.changedTouches.length!==1)return;let y=N.changedTouches[0].clientX-ee[0],_=N.changedTouches[0].clientY-ee[1];ee=null,Math.abs(y)>48&&Math.abs(y)>Math.abs(_)*1.35&&Fe(j+(y<0?1:-1))},{passive:!0}),window.addEventListener("keydown",N=>{de&&(N.code==="Escape"?(N.preventDefault(),pe()):N.code==="ArrowRight"?(N.preventDefault(),Fe(j+1)):N.code==="ArrowLeft"&&(N.preventDefault(),Fe(j-1)))});let se=new P;function k(N,y,_,I,J=!1){if(G<.35||de)return-1;n.updateMatrixWorld(!0);let Q=I.getBoundingClientRect(),H=innerWidth<=600,Me=J?H?56:38:H?36:26,he=-1,me=1/0;for(let Se=0;Se<c.length;Se++){if(c[Se].mesh.getWorldPosition(se),se.project(_),se.z<-1||se.z>1)continue;let ze=Q.left+(se.x*.5+.5)*Q.width,re=Q.top+(-se.y*.5+.5)*Q.height,Oe=Math.hypot(N-ze,y-re);if(Oe<=Me){let C=Oe+se.z*6;C<me&&(me=C,he=Se)}}return he}function be(N,y,_,I){if(G<.35||de)return-1;n.updateMatrixWorld(!0);let J=I.getBoundingClientRect(),Q=1/0,H=-1/0,Me=1/0,he=-1/0,me=[];for(let Oe=0;Oe<c.length;Oe++){c[Oe].mesh.getWorldPosition(se),se.project(_);let C=J.left+(se.x*.5+.5)*J.width,oe=J.top+(-se.y*.5+.5)*J.height;Q=Math.min(Q,C),H=Math.max(H,C),Me=Math.min(Me,oe),he=Math.max(he,oe),me.push({i:Oe,sx:C,sy:oe,z:se.z})}let Se=innerWidth<=600?34:24;if(N<Q-Se||N>H+Se||y<Me-Se||y>he+Se)return-1;let ze=-1,re=1/0;for(let Oe of me){let C=Math.hypot(N-Oe.sx,y-Oe.sy);C<re&&(re=C,ze=Oe.i)}return ze}return{get isOpen(){return de},open:L,close:pe,getProjectedCards(N,y){n.updateMatrixWorld(!0);let _=y.getBoundingClientRect();return c.map((I,J)=>(I.mesh.getWorldPosition(se),se.project(N),{index:J,x:_.left+(se.x*.5+.5)*_.width,y:_.top+(-se.y*.5+.5)*_.height}))},handleMove(N,y,_,I){let J=k(N,y,_,I,!1);ie=J,I.style.cursor=J>=0?"pointer":"",z&&(J>=0&&innerWidth>600?(z.textContent=`\u2726 ${String(J+1).padStart(2,"0")}`,z.style.left=`${N}px`,z.style.top=`${y-18}px`,z.hidden=!1):z.hidden=!0)},handleTap(N,y,_,I){let J=k(N,y,_,I,!0);return J<0&&(J=be(N,y,_,I)),J>=0?(L(J),!0):!1},update(N,y,_,I){if(G=Je.damp(G,_?1:0,_?2.8:6,y),n.visible=G>.008,X&&(X.hidden=!_),!_&&z&&(z.hidden=!0),!n.visible)return;let J=innerWidth<=600?1.38:1.08;l.opacity=.5*G,S.uTime.value=N,S.uOpacity.value=G,S.uPixel.value=e.getPixelRatio()*I;for(let Q=0;Q<c.length;Q++){let H=c[Q],Me=Q===ie?1:0;H.hover=Je.damp(H.hover,Me,9,y),H.uniforms.uTime.value=N,H.uniforms.uOpacity.value=G,H.uniforms.uHover.value=H.hover,H.swing.rotation.z=Math.sin(N*(.95+Q%3*.18)+H.seed)*.055,H.swing.rotation.x=Math.cos(N*.72+H.seed)*.035;let he=(.76+.24*G)*J*(1+H.hover*.24);H.swing.scale.setScalar(he)}}}}var En=[{id:"tree",shape:0,mode:"sculpture",galaxy:at.RIBBON,label:"01",title:"The Wishing Tree",story:"\u96EA\u843D\u5E73\u5B89\u591C\uFF0C\u7B2C\u4E00\u675F\u661F\u5149\u4E3A\u4F60\u800C\u4EAE",action:"\u4E0B\u4E00\u5E55",wishIndex:0,camera:{x:0,y:.06,distDesktop:13.1,distMobile:10,azimuth:-.055},aurora:{a:"#e6a868",b:"#5a213a",strength:.42},stage:{x:1.78,y:-.2,scale:.97,width:1}},{id:"dog",shape:1,mode:"sculpture",galaxy:at.SPIRAL,label:"02",title:"Your Faithful Starlight",story:"\u7A7F\u8FC7\u5C71\u91CE\u4E0E\u51AC\u591C\uFF0C\u603B\u6709\u4E00\u9053\u8EAB\u5F71\u9759\u9759\u5B88\u5019",action:"\u4E0B\u4E00\u5E55",wishIndex:3,camera:{x:.08,y:-.18,distDesktop:12.6,distMobile:9.8,azimuth:.085},aurora:{a:"#ebc07e",b:"#3d2444",strength:.38},stage:{x:1.62,y:-1.36,scale:.62,width:1}},{id:"corgi",shape:2,mode:"sculpture",galaxy:at.RIBBON,label:"03",title:"Little Paws & Butterfly Wings",story:"\u8F6F\u7ED2\u7ED2\u7684\u6B22\u559C\u4E0E\u91D1\u8272\u8776\u7FFC\uFF0C\u628A\u661F\u613F\u843D\u6EE1\u80A9\u5934",action:"\u4E0B\u4E00\u5E55",wishIndex:12,camera:{x:.04,y:-.08,distDesktop:12.7,distMobile:9.8,azimuth:-.075},aurora:{a:"#f0a69c",b:"#4c2042",strength:.48},stage:{x:1.75,y:-.98,scale:.8,width:1}},{id:"reindeer",shape:3,mode:"sculpture",galaxy:at.SPIRAL,label:"04",title:"Reindeer on a Midnight Journey",story:"\u8DE8\u8D8A\u6781\u5149\u4E0E\u98CE\u96EA\uFF0C\u628A\u6574\u7247\u51AC\u591C\u7684\u6D6A\u6F2B\u9001\u5230\u4F60\u773C\u524D",action:"\u4E0B\u4E00\u5E55",wishIndex:6,camera:{x:.22,y:.06,distDesktop:13.7,distMobile:10.4,azimuth:.135},aurora:{a:"#85c7d4",b:"#d88c6f",strength:.88},stage:{x:1.85,y:-.74,scale:1.55,width:.82}},{id:"gifts",shape:4,mode:"sculpture",galaxy:at.HEART,label:"05",title:"Gifts from the Heart",story:"\u628A\u85CF\u4E86\u5F88\u4E45\u7684\u504F\u7231\uFF0C\u7CFB\u6210\u4E1D\u5E26\u653E\u8FDB\u661F\u5149\u91CC",action:"\u4E0B\u4E00\u5E55",wishIndex:9,camera:{x:.04,y:-.14,distDesktop:12.6,distMobile:9.8,azimuth:-.09},aurora:{a:"#f0b882",b:"#6b233d",strength:.52},stage:{x:1.75,y:-1.18,scale:.94,width:1}},{id:"heart",shape:4,mode:"heart",galaxy:at.HEART,label:"06",title:"A Heart Made of Stars",story:"\u6F2B\u5929\u661F\u8FB0\u5728\u6B64\u523B\u6C47\u805A\uFF0C\u4E3A\u4F60\u8DF3\u52A8\u6210\u5FC3\u7684\u8F6E\u5ED3",action:"\u4E0B\u4E00\u5E55",wishIndex:10,camera:{x:.12,y:.04,distDesktop:13.4,distMobile:10.2,azimuth:.05},aurora:{a:"#f4a3a1",b:"#6c1f3c",strength:.68},stage:{x:1.75,y:-1.18,scale:.94,width:1}},{id:"couple",shape:4,mode:"couple",galaxy:at.SPIRAL,label:"07",title:"Beneath One Umbrella",story:"\u98CE\u96EA\u6F2B\u8FC7\u4EBA\u6D77\uFF0C\u53EA\u60F3\u4E3A\u4F60\u6491\u8D77\u4E00\u65B9\u6674\u7A7A",action:"\u4E0B\u4E00\u5E55",wishIndex:20,camera:{x:-.96,y:.44,distDesktop:13.6,distMobile:10.9,azimuth:-.04},aurora:{a:"#f5c388",b:"#59213a",strength:.56},stage:{x:0,y:0,scale:1,width:1}},{id:"embrace",shape:4,mode:"embrace",galaxy:at.HEART,label:"08",title:"Held Close in Starlight",story:"\u6536\u8D77\u98CE\u96EA\u4E0E\u8DDD\u79BB\uFF0C\u5728\u6F2B\u5929\u661F\u5149\u91CC\u7D27\u7D27\u76F8\u62E5",action:"\u4E0B\u4E00\u5E55",wishIndex:21,camera:{x:-.96,y:.14,distDesktop:12.1,distMobile:9.8,azimuth:.03},aurora:{a:"#f6b6a2",b:"#6c2040",strength:.72},stage:{x:0,y:0,scale:1,width:1}},{id:"finale",shape:4,mode:"finale",galaxy:at.SPIRAL,label:"09",title:"A Sky Full of Happiness",story:"\u613F\u4F60\u5C81\u5C81\u5E38\u6B22\u6109\uFF0C\u4E07\u4E8B\u7686\u80DC\u610F",action:"\u91CD\u6E29",wishIndex:0,camera:{x:0,y:.06,distDesktop:13.5,distMobile:10.2,azimuth:0},aurora:{a:"#f2c280",b:"#6c294b",strength:.78},stage:{x:0,y:0,scale:1,width:1}}];var Nh=il("H4sIAAAAAAAC/+25ZXQV1x+/u+UkOSfJSU48gZCT4BSnSNHiVlyKFajgVtwpVqRAKW41ihWX0uIFirsVd5fiRIBk5pz77Kz78r65a/1f3LvWL2d9npn9tb1nz8yeGcjpKOW88eZzFWMbPlX34UTbcLhSqd8Gu3yGb6VOra7OWobFdVBqVXXANqykQlJHBSfZhndVdGpRNck2HKa8qXl0L9twjsqdWpj6hk9VgdQzzhe2YaQqkZpb57ENb6jaqXucsbbhf+qT1PF6um3YX3VIHaa9tuEd1Se1leplG85RA1I/U3lswxtqRGpmwG+2YUc1MnWBOmEbllajU39U6y3DZnpm6puAArbhFfVzaukoIX5P7au324Z11CbqH7cMy+gdqY2ifvcbthG7Utc7q/kM98h9qaejhdifWjckj8/whjyeutM50DKcps+mlgoeZBlO1VdSw6N2+Q1rimupzyOFuJk6Sw6zDSepW6mdAh/YhjnZLxSSxza8wf766Ml+w6HiOb0P8xtOEi9S58hI2/CFepP6IuC4ZVhGp6aWCx7sM5wifakLhNs2TFX+1N/EEtuwgwpJGxPdzG+4XuRIy8NR50yrEbXQb9hVlEj7RsTYhk9VybTN8rhtWEaVTtsj/7EMP9bl0iaIGbZhX1UuLTNGiJppO2Ka+A03itppy8Rmy7ChrpP2wK9tQ1s1gVttw3qqWdoUtdQybK9bplnBNX2Gu2TLtPLRg/yGU0XHtMLMbfe0qwHbLMO6ulfaJHHcMiyje6d9HuP3GUrZJ+1EwF7bsKrqk7bM2dwyXKcHpJ2Vqy3DT9mf6sznM7wmh6XJkLGW4Wg9hfHMtwy768Vp96OL+Q3PiSVpdlQxv+E5sSZtBSNZm5bBXG1M66F3WIa19V9p7fUa27Cl2p52z1XUZ/iv3J723tXOMlyuD6alR1XxGe6TR9Pmqp9tw6/UyTQH83YqrRtXwum0u9FF/Ibnxbm002KhZdhVX0s7Jq7bhnnVTY4uwzIM1rfSVostlmF9fSetZeQiv2EXcS/ttZxvG3ZXD9OWi722YVX1KC06cJJtOEy9S1sc88RnGCffpS2PWe4zbCcD0veE1vcZbpHO9LnqhmWYR4eld4h5ZBsmqNj0B/6hluFkHZveXr+xDMN0QrpS1y3DvDonXp9tqJQ3fUloa9twpSqYPkc1sA3/VIXTp0f85Tf8RBRN/ye4vM/wsCyaPjZCiLLpn+nGtuEm9VF6iPrENvxLVUkf6txrGVbVVdKPRBT2G14QNdJPBfe0DOfqxum2uG8ZJuqm6alio23YRLVJLyvPWobF9WfpheRR27Cc6pve0znANvxejUq/FBVnGz5Ro9NvR1e0DQ+qsekNZH3bcIuamz5PNrQNN6sF6V1D+/sMp8v16T3DvvMZDpEb0nuHjrGyqfemj48N9RumiYPpG1xHLMOP9In0cpGhtmGaupC+LVaI6+kv/Q9twxzqZnpweDfbcIG6hWWnZVhLv03/xTXCNpygKmR8HXzSMvxQf5LhCTvlMywlG2e88De1DTeonhkdg8fY2VS9MibFlrENj6sxGfk9QozPqOWZ5DccJiZnpIR+YRn+qr/LKB9X3md4WE7P6Ocp5zc8KmZkhIa29RmukDszKoQHW4YZ+mTGqJj2luFSHfh2YpwQCW+fRv2aZfiFo9jbXSHXLMN8utTbIxFrswxbOOa8XRYyzDacpKq/W+Ou6zPcJq+/SwwXIvXdsLC7WYZJjjLvq4fX9hvuEKPfjwzv6TOcK8e9rxzPUbxPiyvoM7wsV76Piq1gGR7SW9+Xi0u1DN36xvsX7inWvfdv3EN0RGZkdLcswwWONpkbPbOzDHs72mZOd3ewDZeokKyF4TdswzyqcVbrMCHWZbWir5tZR8J+9Bl2lm+zrJgfLMN+WlhuTx3LcLt2WoXivT7DO7KJ9SjqA8vwoj5k/RJ7zDIsq9Os3eHFbMNzqpF92y1ED9sTPdYyHK3n2J3CCvgMr8iz9ivm87m9Lk76DP0y054Qe9gyLK+TfNfD31iGYfojnxXV1zKcoU/411Lzoj827LltGKUu+vvHrrYMP9X3/DuiGlmGf+hU/6q4/bZhZfXOn0pfPv+B8DWWYUv9QBbjqP3yXtyftmEDFaQOUzlcFQ97YxuGKa9aEDvTMvxaV1bDo8pbhod1e7UufIVl2Fb30U2oM0LniH9qG8ao6fpi7G7LsLperTtGdbUMF+rN+gNme4sezsgNGbm+HP6PZfixznA0ic/tM7wp3zr6U9N2xMQ9tQxjdHxAg6g5lmEv3STA4blmGebTHQKmUbNDwIGwx7ZhvErH3tQy3KALB07CWylwXFiQz/C9rBo4i8rVAs/HB/gMs2SNwDFhFW3Dg2pQ4C9x6ZZhiN4VuCAyj2V4Q18LfBoebxk+1ncDvWGFLMNL+mng09D8tuFVFRb0dVhJn+FpmRw0m35LBV0KqWob7lWlg7JCu1mGC3TloBIRCZbhI902yON2+wxTZfugnfGJPsP7sm/QCsY5NOhKyHzLsLueGfQ0JNhnmCHnBaXJerbhVvVTULpcZRu2UsuDZsQdswzL6hVBF1wjbcNv1R9B1Z2jbcOxamfQHRlmG75Re4Juy5u2YW51LGijWmAbdlMng/6Va2zDlupK0Hn6MtyqruFtbBtuUg+D3gUOtA2nqRdBK10HLcOK+nVQAV3fNtyi0oLqOCN8hi9lWtBBl9k/6Hop04NK6x22YW0V5qzi3GEZ1tYRTjdjMOymYnhfbGwbblJxTivwrm2YpBKcjdQ729CpcjqbqauWYX5d2JkeeNsyTNblnc2jWlmGq3QF54f6rWXo0g2cJfRZ27C4auEcKqvYhvtUV+csudw2bKfGOw+GDLEMv9OTnPsjUizDW3qyc4EobxseVpOdv4lTtmEpNdU5yPWbZdhRz3fOl29tQ5da5FwiX1iGkXqR0+Nuaxmu0Iud1zizvzntwP2WYWW93Bniyu0zvCmXO+fHN/QZbparnWtD6vkMt8o1zrrOOZZhL72BefDbhlLtcH4jqtmGe9Qu52f6oWWYQ//t/C0u2Ta8rXY7azs/8BlelHudE8Qu27Cm2ufMCG3nM1wujzgnqNOWYUl9zDnQE2wZZugzzgf+ErbhGXXGuUzcsgxT9HnnjLCKluFBfQXvPdswl7rhbKyv2ob51TNn/bBRPsPxMt05Sby1DF06yzlCHbUNyynLeVZetAw/0A7XZO6aaNcD/37LsLJOcTXSSbbhXVXQdU3utw0rq/KuEcplG75V1fCOsA0nqJquQVGdLMOfdB1XVuBh27C8agzDbcPXqq1ruBpqG05mPzKyomV4ULdznRYHLcOKur3rmXTahu/U564Srnu2YS7VyXVMOH2G72Q312px1zJM0t3xCjubuqcrMKi7bThf9XUtF89sw2g1zHUwZL9lWFmPdKXLIbbhd2qUq2yCEJNc+0NK+QxPycmuWnwxGUaqKa4EdwOf4Z9yqquKq49tOEvNwvveMgzSs12Phcc2fKXmum7yVmmYVy1w5XTvsAxr659dydK2DLX+lbldZhl+phe7omW6bRiilmP5wGd4UW51tXD2tQ1nqIOucnKwbThFHXY9C5llG/ZRR10lwrr7DOfL464j8ck+w9vygmt92J+WYQN91TWG7yDDSeqlq457gW3YTb136YgeluE87QnOiPvONhyiCgdnhM23DburtsEW18NnwdeZny7BL/1RPsPnsjt8ZBkm6J+Dh8ZI29CvlgaPS+juM5wvjwX/EbHGMmypTwVP4K3jcvAL/yjbcLyqGnI0/q1t6FJfhaTmEKJnyKbIFNvwlvorZEuOKT7DwfJQSLWIG7ZhHmWFbOfNyh/SO1GI0NDkuF9twy9Uh9DIHMk+w9uyS+ifuYToFxqXeMxnWFaODt2TJMSG0Aoxr23DcPVP6LCUulmG2xyXQ/OkxFuGj/XN0PMpMzIN+wbcDf001xWfYQH5MHR6yqhMw/EBz0NDcm/ONGwY8DL0hJe3qdA63kWWYRf9NnR38gnLsLS2QleklMo0PBXgC52f81Of4WoZ4H6YkpxleNsR6J7gfZBlmNPhdD9J+SDT8GJAsHt40hWfYQEZ5m6WXDzL8KwjwT05pW+m4YyAZPfBlE6Zhj8F5HXH5m6Xabg8oLA7JPoHn2E/Wdhtp4zONBwbUNzdMCU90zAkoIz7r5QzWYYlHOXd7+Jt21Crxu7nKe8zDYMCmrgvpvgzDWVAU/em5D1ZhtUcLdw3vXNtw56qlbult6ttuFB97q6VfDjTsHxAF/f4ZCF6u6d5f8ky/NLR2z0w+XWmYXjAQHc9bynL8JQe4u6XMtQynKxHuG8njvYZjpUj3VWTG1qGm/V4d33vxCzD4Y5v3d/ynTjJfT8pyTK8q6e556dsyjJs7Fjk7uud4jMcLBe7/075JstwnGOl+0LSO8vQqVe5Y5Km+AwHy7Xukd5In+ELud19ILm/bThd7XYPz1HUZ/ivPOp+m9zFMlykj7mPe69bhnnZj0ru4DNcIk+4k73XLMN8+ra7ZVwvn+Ec+YSzFuMzfCrT3a+YE7+7R0qgZZipVVjBlBKW4RkdFlYh+ZFlmKDDw1Z469qG21RC2Jik67ZhXpUzLCzxc5/hYpk7rJR3kG04VRUMS0z+wGd4URYK65cU6TN8IUuH1Yn922dYQ7YOy/B+ZBseUW3CHiRW9hnul23DeiRvtwzr6A5hm5PPW4ZFdKewqd52tuFy1TesTq5In+ELOSjssfcn27CTmhAmvAdsw0pqQdgJb7ptGKIWhh3l63tZ2Mukx7ZhvFoXFpew3mfYTN4Pc+Tc6TOsJZ+Feb3/2Yaxyg5zJYX7DF/LkPCzya18hqtkaHhCCk+l8KnxOfyGD0VC+ELvM9swWhUIL5A4xWc4WNYNz+F9YBvmVC3Cv02+ZRumqGHh0TzxvwmvlqOi3/CgGB0+O8lnGyr1e3i55Bu2YR61MrxJYgGf4RW5NXxIziS/4V1xPjyUNepCeEnvBduwsLoW7khM8RveEo/DR3p32YY11cvwIjmFeB1+JFe8z/CxfBdeOSnIZ/heejxPkx7Zhgkq0lPWe942LKJiPS/ISvIE5AryGb6XyZ5e3n22YRWVz1PR+8Q2jFMlPd28V2zDAqqs54J3p21YS1XxaO8d29Cr6nkGeq/bhnlVfY/Hm2YbhqrWng3e/bZhZdXRs8x7zTbMp77yHE96ZhtGq86ekomJPsP7srNngfeGbZhH9fb09j6yDRPUAE8HzpphrBruqe59YRtGqhGeZ0kPbMOcarTHTnprG7rUfM9P3lu2YYpa4imYfM42LKZWe1Z4b9qGudlvnXzbNkxWazy3mI21nivevbZhVbXOczNnHr/hDbHe84f3kG1YQf3pmcM9dcjTM3myz3CoPOF5l5RlGwaoE56a3gzbMFhd8DxK+s82jFU3PPuTUm1Dt7rviU3y+AxfSdszO5fXZ3hH+jx2YrTP8JkMjfjG6/YZpsr4iFhvtM/wmUyMqO2N9Rn+J70RE0k1VKpoRLA30GeYKUtElEis6zPcJj8iMq/P8LqsFrHYG+YzfCObR9TwxvsMH8uWEQ9ylvYbnhAtIx4yDy0j0pJy+AwfyskRNb2lfYYn5IyIDd7GPsNN8kjEvqRWPsNV8m5EM+8Qn+F38klEKk+ogMj1SQN8ht/L8Mjd3jU+w5YyX+R/OZv6DYUw3CAKRRZJ3OQzbCyLRf5G7oeRlxO/9xkOkJUim+Ya5jOcJKtGjvFu8xnWlQMiOybN8xn2kBsi472XfYYF5dbI+lTQUYUSn/oMY2Rw1LOcI/yGQhhOEKFR2xJP+AxLy5So+FybfIaNZZGo8KRVPsNWclTUq5xj/YZCGI4Wo6PWJcX7DR+LMVEFEi2foUOOizrFs35Z1NLEqz7D/HJvVFbiIZ9hBamjz+ba7TOsLmtEN0nK4ze8IT6J/pqsftGpOev4DbeL/tFp9DUwOn9iqN8wTYyNnpl4xWdYQH4ffTLxnM+wmNwVPT3XDZ9hHhkZkyOxud9wncgX40xK8Bs+EvljUnMO9RtOFgWgEMVjkpNW+A3bilIx/ROL+Q3Psb800eM3fCU6x7RJHOQ3nCq6x7RIXOU3bCX6xdTn/WdITE7GPD1mUmJXv+FC8XNM31zSb+gXv8e8yRXhN3wp/ogZnrjEb9hB7I/pTO6DmEhy38TIpPl+w+4iPaZ9rnl+wx4iOPYz3qBKy0SZU5ZGRWUH+blsAVvIxrCxbAgbys9kV9lZ9oP95AA4QA6Cg2Qv+bEsJivACrI2rE3ex+gT2Uo2lc1hc/mp/Ep+KfvCvrIP7EONr1BnvJ9RuxVqKsfJUXIoHErVcWi4PCPzqiLqjCyirsvp2KbBaXK+rM5Ii8KishqsRg/VUVPYlErVUU1YU34EPyK2LaNpAVtwZD0Y8SA4iH7qMtoKsIKsDCsTWxfVhDWpURc1ho3Jq4tqy3/FBREEg2Qwx/wBefllXlkWlpWlyKzM9iNUApaQSTBJJku/cDGvfpGTOfaLxGxLsnwnVgi/MHwn1opS1CpIjYIyN55k8t6JJBkkv1K9VRbMki9hddVffYWGwWFqDByDfyIzNUhORAPgAOZ1IvqW2Vsms2AWs5hXjVA9YU/mcwy+fnIM6gP7cE7GoNFyofxR/gf/o6+FKAtmUWOC+p5+JqBh/PqrcXAc7RnqR3UFXlEr1ST1NT1MQuPheDUbzlY71BD2R8AR9D0EZckhqDf7vak3BE2FU4kdgsarCL2DbYSerTLVPjQbzsa/D42BYxjLK/q7Aq8ol36FPoAf6IJ6of5Rt4FtdBNdROfRZWAZXV7/jW0+nK+3sXdUH4aHiR2v9+gtcIserWdwPOM4lnFqikrVr/VdnYoe6PvqN3VG3UcZKkuHOd7qK/oS2VfQUXhUn4Qn9TX9RD/VWTBLv9W3aZ+EJ/Vp+BTrbXRNp+MLc6Qjh+OKfkT9K+gSfT2glYrSsZhaV5CxKMd7+J4RjeFsLONMLePsjeFs/Qh/xDaRM3wdXpdz4bf4J6IzfF92Vk1VCHrMfgBnPgR15k4qwva67IltLlmGAWqynCIns52CQtQ4rqjJ3G/GOoIz25nz15ms4dSei29utneKnA1nc0eO474cRTuEvqbIx9g6k9WdnO70P1P+JLfJmWiFvCqrqI/UVfmRuov1qjS8i6eK6qjqqSroI/ULsSvkL2g32ib3wX1yJXEfqU/I+0SlZntWwpVyl3zO1nCXtIm+K1NhKhkfUa0d9dqRVU+VUrVgrexWO1UBVlAF2aul8sP8tFaSc4qKp+QW8j/BmyoLqqfUXYllFzpCD7uyeUSmE50qn8KnZNRSNpZaKl3mp6fnRJTCYmqny/PYzstwdYrI98S+l+eoW0HlpofcKpG9/CochtPagv8cPZ2TO4guiPepTFTvqX1E7oV7qXYE/w64g1ZZ1p8kmMR6E8x6kQSTsAWj/DC/DGO9Cs5mmHwgKrPOlGKdKkWOi3XoDmvTHfFIfMSqlMh6lchqGcMaFApDpS3+EwHyFrwltogHVAigRoD8T+SnQm6q5yauAithQbmWdeyCsEWofAVficNk3BLD4XDxMTkxVAtAt8QN6m2BW8RKkZtMD1U89PYxkWWJLSuCyc8QL+ALcU+UwhYMg4WDbJvKt9BwsrfgWYlK0atHZsAMchxExsJYESnqsTWMFMWpO0UMhANFafJfUfkwmkKlw9mcgq8rtRzQQU5+UUcUhoVFDrFALBF74B6xUSRjywFziHjyX4iz8KzYT69lqRyMYql1D8sUNFBMFIVEbphbTBffkr8arhadyS8s8sK8Ilr0ovZGuBFff1GZjP5oIr32z+ZEeq6D/1v4LXmV6T8exhO1WmwT/8B/xB8ijFpJMEkkkjGRHvegbWR8S4+FUV4y4okohHKzl4OMeBRG33uI3IhMrV/EaXhaXGHvUzEPzqM1mD5OwpNiDrVW0+qMBtNHbqKmo1/In57NX8jPi38wHCxaE5EoKsKKRBXnjCTDZI6hNHPUC/bi2AYyYwvgAlqRzGN+mJ+o/czwErgETyyxdWAdPPNEQ9EWthWLRUfGtAguEn0Y9WlxHB4Xl0Qt+u4IO4pPGOs/WP9AJxlHLSwVUUNGVDGbDanVmtHOgXPIOE17MVxMpTnkHIVH6eEkFS7BS7QaUqEFbMEoPiGnD+xD645YJvrCvqI9T/oVtPzI3G13sDxCn4n5rJ4zeaOZyXrXlNWyI+tlR9bB2ayiV1lHr7I+PsZThZW1CuvmNGw/wZ/IeMQz4i1Pibc8NY7zfNsGt+kduiLPtNFwtK6ui+lcOhyG6/w60KF47gSiUJ5BDlrpPF9SdSiWMEcJ7dY+VQKV0hvVLJ57G9F9lYdK1XmaVudZ+pJ3g+rqJfqKZ/8MnpU/oh94Lr9SBfU+ZJ7a3/N83odeZb8jrIQrsV1gfQiS7ZmNxhx5Y1GNo2+fzWqiJGosasAaomh2y7CoKMivqPgIfiQqoKL4E7m2a8FanLEkrqzWsDWtcNbYY6yyx2QM62WiSobJSqsdrKUnWCtPyD9pf6Cq4qmqSqj1tA/J9eiAzM3aG8PqG4P/HOuzhlqdYK3dS8R5dIy9HWTsReupnpvIRGRqJalWsJXqyt59WRqWphVHH81hc1WMUSTT0iiOPo7J+4zxvkwiP0YZJpF/gh7jYJx6SG8H5GV4WZp6t6Uf+mUl5aJWWVhWRdFbK9UYNlbt1UX5ULqgS92UJajVlZ660vNleVHepMpNeZtKl7N5m1oP6aUYLEatVoy2EqxEpWLkNIQN6aE5FdrD9rRuU+EtmW8ZyU16iaKfKPWWUR6ihwPoMnsnGMUhdFFuVP/xdrYR/ahidDne0GKQS/9Hy9Clr/A+5daWCuf6jOHqjMGaS9ckNheK4b3rP/J/5NqaBWexX4y3ujZcyW2IaMPb2+/wd/11dsvwa7Iv8R51F97V53g/u5TNc/oA0YezeYCM/7imw7lbjvNu9jc6CU/yHvc3Wshdkoe3xvyoGAzXQTBIp3BXuHWG8jHqM+yV4J5wozyMM0NZVLTUM+6U/ETmQV68ebLpzT7G+3jD9TMVRK1n6gTbE+qxOqZeqEvwklpGvlcnEJugXxB7jJhn2Mz+C1o31Fr1B/xDnSLvhFoCl6jbWOeruXAunr3qoToAD6jVtFerX+GvaiGeudlcqH6mVoL2Qz99nqDuMriMSgk6Tkv6l3gXkrUNblPr4Xq1Aq4g9xQ1DH+mtZpetsFtxKbonDqKY47iWL0wDsZRKwp7AD9NK4ptHD+t36g4JJmHEHKWMY69jGAvxzGf41gCl9Bey7Gao7tN6xKjfQgfEnUX+qGfCvNprybeHO0bbJJ6IfSTgnLyNRDBWlSKN76OKoz3lBjegGJ4e+nK+0Ip0YSzW5Xrqapuxl4RvhGKoap8Dxxn/dyDtnAtNMG7EM3Xbflu7MX3Yy++G1vx5Wq+Wzvz5dqKL9sv4ZfYOvA13Av2IrYDvs6wM7YyfKXmhDllLtlRNpEtYUv5BWwvG8FG2LrJgbI/7C+7wN5yMByMraqsIyvCirI4bEBeVVRHtqbf5rC5bCY7ya/5euuEvoRdqNEJfY23GbVbo/ZyvBwmv4EjqDoeDZNn5Q1ZVJ1F+dQPcoH8Xv6AxssafE0XhUUZcQ0qNIfNsdWQtahUAzWDZWR5WB5bO46kJWzJ6HpSdzAczBHUk1UYdT1UB9Yith6qAptQox6qBeuQVw81kedFiHRCp7woipNVWBaQH8pysJzMR2ZJtuVRFZgivdCLTTCnOWFO3mWFfC9SYAq238U68V78jgRV8shCsBBV31PfC71EdVKvpAUt2Ud1UsP5ru2EqsM+aiwci20S52CwnIRGwAnM6yQ0kNnLR95Z8pezV1T1YhZ7qZFqLPPeX45FE+BozslY9LVcJF/x5FyEfoTLyVuEXsmJ9DFWTUTT2ZvI1+dw1F/NVKvUVXhV/aQmq2+pPBn1hTvVHDgH21D6HAlHZu/3YTxDUT72p1FvKOoDvyV2KJqmInUW20g9hxr7ac+Bc1QWnE7sfjRNvVbB+iq8Sv+vVSFdWL9WhXWwXqSb6rawrf5JF9UVdFlYVufVu/V2vQAuwLcI3xF4RB/T3+oxeivcqvfqmbwhjONYxnF8afqhvqfT0Bv9QL1lLX2AflOWfqfDHVfJPKKvosvwuj4FT2H7D68FLf1M39FnsN1B1+F1rHfQM52hAxzhjgyqvCPrMv1cRY/pKyObj7Mtj4m9iq5jeaMzYabWjrGcreWcqeWclbHoR/gjZ2+SnMddMgmdhWfxT0ITZKh6IpupUNVMdYFdOPOhKFDdkIFsb8heXBHz5He05kljnUpGoJrK/nfcYVOl4XdcUSOJ7sL568KZHYFlHrZ59DGeO3EOnEPseO7bH9jOkU/gE2n6a6Z6wB5kzZK/y+1yFvpZXpP3ZHl1DX2sfsZyD9s9rB+r8qo+tvrqc/Wr3EPGr8hkrpL74f7s2DTZQN1D5dUe+TeePeh3+UL6aL1Ae4jaT9R2ZPppoD4j9jOq1oe1YW31IdZCqiKsiO0zWAAWwLNKbpWnqXg6u8YzWUiloQbqb3kUz99oFT1l0PKhv4k6TdR+lCZrUyEDZuD7kFqGPsZUQHnUBXiBvNPyX5kJM7Nr51J5GEce+q8IPdBDja1yJ1FbkamdKXOpZ6gQdS/If6jxDz0fhTvhTuLKsb54oZf1JwR5oZc1KkSGsyqFoHysVw9FOAynXYXYD+GHrDMu+Ujc5cv6LutPeVbLXDAXa06s9Ak3dLMmPRVbxW3xFAXKh2wNA7Nrx+ItgEylQqyE68RFVjKfOCJew9dU2CqqihHkj8jOvo01kMqx8qZYhfUmeiry0EsEVSKoUVWEiHLklCPjtbgvXsKX4q34UATg+RBVpdIIeriNfFT5EMsqtJXeXhPplm9FhAwQUSKOnDgy6osStOqjAOqWEYPgIDGV/Kn0cAS9pmI5WiOyrd2IDYAB1C4gcooisIioKxaKTWIv3CuWihSRgCcFFSD/gDgHzzHSEHosA8tk1xuEZyq6LyaJH0QemEd8ICaILmINXEO9nCJG5IP56KE3tk1wE30MIPYD+IGoQm97aS1FAxhFEaLqot54PmAUVVAKtTaLfXCf2C7CRS7hhV5q76X9A/yB7CL00gV2IfsDRhIOw8lOgDEwhnFsosZ2uJ2cfeKqOAPPiF/5nRHz4XzRSgwRc8UpeIo+u7A13EzeD/hbwVbU3k7er/BX2vlEG6LyoS54WolKsBJjLMHYU2AKZ6YMx9Qb9mbOBsGFcCEzF4W3ACzAvB7AshQuZabjsNSFdcmZL34T7WA70Uh8Lr4WP8IfGeNVcVmcgCcYe23RAGtt1IaxnsK6Ge1jHI3wVEK1Gdl8Wq1QJaI+p0IbNITsE/RwBs2n/aM4Bo9R4xS8DC9TqRG9t4QtqdQAfg2/psZd0UH0g/3Ecu6wu9lczvP+EV+THWAHfAtY52bxZjOL1bQZ69/nrJufs2rOyV4r56An/Mz6+AQ1U98T+TOxP+N7zFPjHU+LdzwrTuidPOVOoN26kq7Bk60S+lYX1wW0B3p0kg5yuB0BjiCkeQalaUNNy80zKcBRUpfi+6EkCtObeOL9pjahWSovz9AaPEVrUPEVbyLVeSOprv6TP/HVM4Un/xSemvt5QhfS+9Fr9l/zXN6PpvMsnc52IpqpLvJW855jri6awCbMymd8PVeH1bOtxURNWBNPSb6ki8FitAvyRV0elqdVHm8xrp1KnK9cyMuvNufJi/IJj4pVx6UHXWDddKgUlSlTWGV3yr/kSdbKk6ypKaqkqoanmiqsNsiD8rDcgP6SeWjHsgrHsgb/S6QDOsi/II8TcQH9w28Dkf+gnazIKWTkQnmo1U21hq2Vl19rVQaWUQ9kvCquWqh4VFI52BqWJC8W/wMZi47LwuR5qeLFelI+IuckcnAMD+QV/FcYYxlVWQkqCnVHBqtoVU4Fo+L02kE1gU3o85K8he8SeiRL0mM3eupG7SvyDp4r6BIVy1DhAZYr9BRMhUeyOONqTYXKsDJ9FKdyI9iIGi1gB9iBSnekUO/IfEelWzBa3ULB6iC1LjHGS8ziYfgIPmL+NnFdXOX6uaqeqljezArrWPSRfoolGAbTfqtsrjSPNhEe2kn8YolJQrV479pE7k9wFpzFtVYcT1uu5LbZb3l99Uq4kre5JKL7wr60L+t/eWu7jB7yfnaQ1hF0maiVtH5CR+jPQ/XdvJud4V45wz2zm/fBY/AYtgL0UBQW5YovoHNrJ3QyPh9vgG/5sn7LmMPwVYKVdEkqPec4HqC33CnJZORFBfDaKhkm0/ZQ4Tm9PifOqZ+ok/AkecfVcnUZXlYvyX+pcpCTg4znRBzP9r+ExndTnVab4Wa1Tj1Rd9RSuJSodVjmwXlqgfpHrVEH4UH1iPYitRguxrZZ/UJrM5pHrctK6JcoByNYSv8n0XF6FVphUzpeL1Ib1Hait5O9iNzf4e/YTsNf4C/UWoNvO9xOb7kZcTTHHK0T2ctBhWQUzS9es9DoQOzRbBNpK52q4pGDGcmtQ/Xy7HEvR5fZW86IFqB1/JZylOvQTTz/cESXkdD3lNKGQj8ich4jWID+UanY7zGSRHrLjUJ1Ib4jIvWHrKX1VbgM5G0lHBWQ3XiurxJNdXNdjeuoGme7OKwAK3DO9/ItsBPu5KpYxPdCc9icuHZ8L/bm+7E335Gt+VLtArvwBdsafQm/5Eu3I77esDdfxR1RF9iF2FBHmCPeEYoiHXlFkvCIvChQ9BGLxHq4XowUx8Vi8Sf8UzwWR8UlkQbTxDP2jmO5hNJEW9FCfAG/EF+ReRTvIrQeax8qtEBfUKUt3sXoT37PyPoTPaa9ntZX6E+iRtL6An0lQhmTk7E5HYGMMkt7HIKReUSiyC2c0ClCGXG0EFBgj2bsgTCQViheRVxYNhWtMDJCYSitE/KQ/EOeQKtllCqrWqoolEM1VpVUG9hGDVANVXv1DfxGDWKvMZb26Bvll29lEAxSbjIb4i2LWqq3VMoBc6ggqvilG7qp1AbvN/Abst3EDYKDaAcR3RK2pL2YcfwhD8hjci1cKzcyvj/lYrgY+5+MdDVcTWsj3iXErc/mElrrydgIN9LK0sIRy0zFOjzMXbwjB8zhiMYmHCEwxBEDY7DFonhmNhKvEwUzwx6sYSieZ26UIwEm8OzNJ4JEBE+wCJ5kX4tRYgPcwLvGCfFE/AX/4u3jmHgu0mE6bxyX4RP4BF870Ul8Cb/kveNHsp7D58S1xDIKjqLWb1ToBDsR9xdZ6TCdqE5sDZ+T9yVbww1kuHlHcDE2F2MMd0Q4LC0ZWxDPXLdwQRfvcF4sEkreHGNgEAziGNxCZ/tdbPOgcH4aazjKJU7KNXIzz4fNPCeiVU71Kc+zT3nmNFEDVVvYlqdQIzVYjYajefJ0gAPhQHxChSkndPIkKkfWYPIGE/dOOqn0TuakVmUqhMEw4tqSNRqOJiqMreFg8pxsDT8l6zdGsobn1ya5Dq7jiXsYy2/wN57zf8E1cI15osml2f51bI+jDfyWYt2ADkpLRzjimKc4h2TOojnzUSgBWwxXRBySMAFbHIphZoOJciEzwyYuHEU4ishoGSeLoGLyY/mJrA/ry0qwEtaPUTHZQw6VQ+AQ2V22lW3wt0WfyCwhZQJMIDtLxFEpS0TLTLFDZAnDTLEb7hYz4UzxE/xJHIQHyduBssQ0sVZcgBfEv2IM3plwphgvVrCdBWeJZURPw3sQPWDvIFHT0Bg4hohpaK2YpL5To9Qk9DXcoW7BW9gidD59C97C9qEuqD/QH6IqsIquC+vqyrq2bsy2NqoCq+CvjcrpT3RN/TX8Wk+Gk/UEOEG31uf1Bb0P7tP/wH/0AXhAn9M39F39Gr7WL/QGvYnYDWgynEyNDeh3+DuxG9A/8B9qbECbdCD3qw1t/R6+18pxnop3qXyXii+o+R6+1za0tR/69Sv9BUc7Sn2B+qkIlaBmyAg0HUpVB0sdZSK+YPs16q5ey1/kbvkaPZcdVQ1VCr1mv4Z6Lkup6XK+lFCS+QUVE2AC+5HyjbgmIuU1oaWUB8UNztwN8YYz8UD8B//DkoDnDXxDnCayK7FdxS5RUJp2QeTBd0OsJG8l1TxYdsFdIoPWSmFiu4p6sJ6YjG1XNieLF6ieKA6Li6HZLcOh4iy/oaI/7C+WsFdcVIaVaS3jmvkGfiP6cn2MFzPgDGyz4Dg4Dk8d5ue1rINqMCt1lGEN1RHrfGZIql+Yo/PM+03m/yZnO4IrpTKszNUUwVX0oe5Lle700F00Zm+c6Al7Zre6i2awmajBXk/RFDbNbjX7v/+nrhlshu0TrjJzjbXm6vsE1aYnc6Zvolf6sXqnQmCIDtLb1AF1SG1Du9QNdUr9C/9VZ9VjdVtdgBeI3YZvC9yi1quH6i6xD9EBlYbvArygrqkV6k/yVqBTRG2htR6tUEeo9S/8V+0mZzeeQ2gXe//i3422kH+bXi+gs/yOUO0susDeXfUGvqF1l+1uaKpoHaDTsOpspuEN0CH6HXxHaxTX6Aw5Co1kZRmVzZGsLh+w1sTBOFaVctx9n3CtO1m3bB3s8Ou2rEBm/enOClREFpfxMJ41pyorVX1YXzaAxbFWRZV4f+pOzZ5oGO9RDfC3Q22kJeJlDphDKpjJimWheLmTlSpT7EQW/Jl1aCfaDQ/R2olVEaPkIfG9OC8uwotinRjLNTYTziTmd763Z8PZtA+Jh0QdQt/zG4v3e2Ry1xHxPRorJqu+3LuT0XfwO1asyWgnb5E72UayauXTpfXHfMeURoVgZVap0uhjXQfVhXW5durw/VIYFsbWQH/Hd0kDVAu2ZgVqgL7TF/V+VpqL6AL8l++Si2i/vqVf6jfwDV8wG4mbACewIm3k+6Uv7IttI3EH4UFsG/Htg/uwBTl82sWTWzsy2c/UPmreos5F9C91fToTZlL7Jde0H/qxfcnaMkp9ifqqSPUDV0Ekq1YC+1+qurCuUnh6sO2LvlRv5Au5R75Bv8rP1YeqJr8P1QtZE72RP5CtqKLUAvkl2QlkJNBDlHTI6yIKpXLOUsVNeJP5P8TeU/iU85NDRuHJIU2EQ/4tugkHb+vXRSEZQbsQMv7rvL2nopsiQr4Vf8O/handDdvf4jtRH9an9Va8pPUWGeswUQKWwPNSnKP1En3H3lIxAA6gNQxWgVWIWi76idFwdPa1M5u1aiwaz95oVpfZaIaoy3G/kXWRYnY+p9UDmdl6w8wo9atcIC9ydm8y/zc5D5GsVpVhZa6YSFRI9xNNRA966kHV0bAn7EntJqKmaA6bY+sBm8KmeGqK8rQqsG/YnFYDrrQ6XFF1uOoaoNb09IrzehPd4jvTyXfQExWq3/Od9rc6DA/zvXZTnVPn4Xm+5Z6o9+oivMiX1na+8bbCrcQ+Iu4wPKzuqXR1HX86es8X4Gnyfkd/Ef17Nv8i46jag+0oOkfO31gOoz38tuLfg86Tf45eL6I77F2k6jl0lN91vt+Oonv8DhN9Dx3lGzFdBfKteJ2+U5H5kkxnDIEcT6j+hjVqhvwG/cCKMoTWMPSNLMxqEg/jWXs+YlZqcY37WbF8yOVox4rTnZWnOytRQda2BJjAU7EQ11YOmIPMafp7XUJPQ6X0bX1fP4fP9VN+z3n3f4qysJzWZ+FZ/OOJ34Om6V1wF/t74CF4SB+nyvdElEAVaR0i4zg6rT/V7XRH2FG31931FD0WjtU99VK9Tq+Cq/TP+iv87WF73ZXo7njboY56th6mR8AR+ge9nK3hD/pXMpdn81eyh5HXFXYlagr1foY/04NwPNchjmkcW0lGXFJP13f0M47sDrrPHu/6jmfIWO4z0jvojP6Wb+Lp/PZyZNPRNPZOcDR70S6qVCKiJJqO9QwZJ9Ah3Up30J/Dz/VnuofupcfBcXqqXqZ/0avhar1ed9LdiOqEWhH1OVGfoR56jp6hR8KRerheoRfTWoHmkLGa1nq0As9IsoejTlQdR9WpaBmjD2H82/R8PRfO1X/o0XqLXgPX6Im6ma6qW8AWurfegf8P+If+U5fXZXRD2FDX09WJnQgn6i/I3IF3C1rD70/mdw1aSn49zk8L9BU5X3B+GqJ29NebeZ+LZlN3bjZnc2YmkrcULuVM9CbvK/gVUfMZS2/Ym9gy9PkF/IJaVRlLPViP2C/ImwKn0EM9fO1gO3r+k9rL4XJGtF1v1vPgPL1Aj9GT9Fq4Vm/VzXUf3RK21NX0Tv0XUTvRdl1B19eNYKPsf9/9kowayPyP6FqitqKd7C1jrteiv8jvxDlqiUyeOaON0Jf0N4dzMA/1oe4KWpvRPGqZMz0JrcUznOw+qCWjm8feAtScnhtRoSyqwehaUrkaqkC7B9lfokm0zZVRHzViFOvp4S+0mSt+hB4Ch+iZcCZXfVfulCFwCJ6fsYxlrz33yxA0CMsq/Rvbjroz7KwHwLFEDUImoqfuB/vh+Y1aM+Gq7O3P7PUkchQchX8sGQPgAFoz9Cw9FA7lSpzBNTmLa3EkrW6oA9fiuGz/YK7rochYlnD9DtYDdRfYBdtgPLPgLGI/x9If9ucOWIJlMVxM/Cy2v2Drr7+B3xA5Dg6EA8nsxzgG8OvMXn8sxtOfSuJ/f//7+9/f//7+9/f/8Cf/f/en/vf3/8E//X/wz/F/+C/g/8VfIH//F/CH7SwEUgAA");function Fh(i){let e=rl(Nh),t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint16(0,!0),s=t.getUint16(2,!0),r=4+n*6,o=r+s*6,a=new Float32Array(s*9),l=new Float32Array(s*3),c=new Float64Array(s),h=0;for(let m=0;m<s;m++){let g=m*9;for(let M=0;M<3;M++){let A=4+t.getUint16(r+m*6+M*2,!0)*6;for(let F=0;F<3;F++)a[g+M*3+F]=t.getInt16(A+F*2,!0)/2048}let x=a[g+3]-a[g],p=a[g+4]-a[g+1],f=a[g+5]-a[g+2],S=a[g+6]-a[g],v=a[g+7]-a[g+1],b=a[g+8]-a[g+2],R=p*b-f*v,w=f*S-x*b,E=x*v-p*S,W=Math.hypot(R,w,E);c[m]=h+=W,W&&(l[3*m]=R/W,l[3*m+1]=w/W,l[3*m+2]=E/W)}let u=new Float32Array(i*7),d=0;for(let m=0;m<i;m++){let g=(m+Math.random())*h/i;for(;d<s-1&&c[d]<=g;)d++;let x=Math.sqrt(Math.random()),p=Math.random()*x;for(let f=0;f<3;f++){let S=d*9+f;u[m*7+f]=(1-x)*a[S]+(x-p)*a[S+3]+p*a[S+6],u[m*7+f+3]=l[3*d+f]}u[m*7+6]=e[o+d]}return u}async function Kx(i,e){let t=document.querySelector("#error");function n(Y){console.error(Y),t.hidden=!1,t.replaceChildren(document.createTextNode("The stars need a little more time. "));let xe=document.createElement("button");xe.textContent="Retry",xe.onclick=()=>location.reload(),t.appendChild(xe),document.querySelector("#loading").classList.add("ready")}window.addEventListener("error",Y=>n(Y.error||Y)),window.addEventListener("unhandledrejection",Y=>n(Y.reason));let s=document.querySelector("#scene"),r=document.querySelector("#scene-framing"),o=i.mobile,a=o?23e3:34e3,l=[];i.deer=Fh(a);for(let Y=0;Y<5;Y++)l.push(yh(Y,a,i)),e(91+Y),(Y===2||Y===3)&&await new Promise(xe=>setTimeout(xe,0));let c=Vs(a,i.male);for(let Y=0;Y<c.positions.length;Y+=3)c.positions[Y]-=.18;let h=Vs(a,i.embraceHim);e(96);let u=new URLSearchParams(location.search),d=u.get("chapter")||u.get("shape")||"tree",m=Math.max(0,En.findIndex(Y=>Y.id===d)),g=new Vr,x=new qt(36,innerWidth/innerHeight,.1,110),p=new Cs({alpha:!0,antialias:!1,powerPreference:"high-performance"});p.setPixelRatio(Math.min(devicePixelRatio,o?1.45:1.75)),p.toneMapping=zs,p.toneMappingExposure=1.14,p.setClearColor(460044,0),p.domElement.setAttribute("aria-label","Interactive 3D Christmas starlight story for Qiu"),s.appendChild(p.domElement);let f=new ua(p);f.addPass(new da(g,x));let S=new rs(new le(innerWidth,innerHeight),.52,.62,.78);f.addPass(S),f.addPass(new fa);let v=new oa(x,p.domElement);v.enableDamping=!0,v.dampingFactor=.045,v.enablePan=!1,v.enableZoom=!0,v.minDistance=8.4,v.maxDistance=17.5,v.minPolarAngle=Math.PI*.28,v.maxPolarAngle=Math.PI*.64,v.minAzimuthAngle=-.68,v.maxAzimuthAngle=.68;let b=new kt;g.add(b);let R=Uh(g,p,o),w=Dh(b,p,Y=>{v.enabled=!Y}),E=Ah(g,p,i.portrait,i.embraceHer);i=null,e(98);let W=Eh(g,p),M=new kt;M.position.set(-.28,.13,.2),M.scale.set(1,1.07,1),g.add(M);let A=xa(M,p,!1);A.setOpacity(0);let F=Ih(g,p),te=0,{wishes:ae,shootingStars:D}=sl();document.body.dataset.portraitParticles=String(E.count);let O=En[m],B=O.mode==="embrace"?h:O.mode==="couple"?c:l[O.shape],z=new tt,X=B.positions.slice(),q=B.positions.slice(),ne=X.slice(),j=X.slice(),de=B.colors.slice(),G=B.colors.slice(),ie=new Float32Array(a*4);for(let Y=0;Y<a;Y++)ie[Y*4]=Math.random(),ie[Y*4+1]=Math.random()*.23,ie[Y*4+2]=Math.random(),ie[Y*4+3]=Math.random();let ye=Float32Array.from({length:a},(Y,xe)=>xe>=Math.ceil(a*.74)?1:0);z.setAttribute("aPart",new Ce(ye,1)),z.setAttribute("aMaleDetail",new Ce(c.accent,1)),z.setAttribute("aEmbraceDetail",new Ce(h.accent,1)),z.setAttribute("position",new Ce(X,3)),z.setAttribute("aFrom",new Ce(X,3)),z.setAttribute("aTo",new Ce(q,3)),z.setAttribute("aC1",new Ce(ne,3)),z.setAttribute("aC2",new Ce(j,3)),z.setAttribute("aColorFrom",new Ce(de,3)),z.setAttribute("aColorTo",new Ce(G,3)),z.setAttribute("aSeed",new Ce(ie,4));let Re=O.mode==="couple"||O.mode==="embrace",Te=Re?.78:O.shape===1||O.shape===2?.82:1,fe={uProgress:{value:1.4},uTime:{value:0},uDepartureTime:{value:0},uPixel:{value:p.getPixelRatio()},uViewport:{value:new le(innerWidth,innerHeight)},uStyleFrom:{value:new P(0,0,Number(Re))},uStyleTo:{value:new P(0,0,Number(Re))},uEmbraceFrom:{value:+(O.mode==="embrace")},uEmbraceTo:{value:+(O.mode==="embrace")},uFlutterTarget:{value:O.mode==="sculpture"&&O.shape===2?1:0},uPortraitFrame:{value:new dt},uTargetFrame:{value:new dt},uScaleFrom:{value:Te},uScaleTo:{value:Te},uGalaxyReveal:{value:0},uOrbitLight:{value:new le(1,1)},uBufferSize:{value:new le}},ke=`
  attribute vec3 aFrom,aTo,aC1,aC2,aColorFrom,aColorTo;
  attribute vec4 aSeed;attribute float aPart;
  uniform float uProgress,uTime,uPixel,uFlutterTarget,uScaleFrom,uScaleTo,uDepartureTime;
  uniform float uGalaxyReveal;
  uniform vec2 uOrbitLight;
  uniform vec3 uStyleFrom,uStyleTo;
  uniform mat4 uPortraitFrame,uTargetFrame;
  ${Rh}
  ${Lh}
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
 `,Pe=new $e({uniforms:fe,transparent:!0,depthWrite:!1,blending:ft,vertexShader:ke+`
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
    gl_FragColor=vec4(vColor,vAlpha*kernel);}`}),Fe=new St(z,Pe);Fe.frustumCulled=!1,g.add(Fe);let L=o?180:280,pe=o?20:28,ee=new tt,se=L*pe*6,k={};function be(){if(!ee.hasAttribute("position"))for(let[Y,xe]of[["position",3],["aFrom",3],["aTo",3],["aC1",3],["aC2",3],["aColorFrom",3],["aColorTo",3],["aSeed",4],["aPart",1],["aLag",1],["aEdge",1]])k[Y]=new Float32Array(se*xe),ee.setAttribute(Y,new Ce(k[Y],xe))}let N=Array.from({length:L},(Y,xe)=>Math.floor((xe+.5)*a/L)),y=new $e({uniforms:fe,transparent:!0,depthWrite:!1,side:Ft,blending:ft,vertexShader:ke+`attribute float aLag,aEdge;uniform vec2 uViewport;varying vec3 vColor;varying float vAlpha,vEdge;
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
   }`,fragmentShader:"varying vec3 vColor;varying float vAlpha,vEdge;void main(){float soft=exp(-vEdge*vEdge*3.8);gl_FragColor=vec4(vColor,vAlpha*soft);}"}),_=new bt(ee,y);_.frustumCulled=!1,_.visible=!1,g.add(_);let I=new tt;for(let[Y,xe]of[["position",3],["aFrom",3],["aTo",3],["aC1",3],["aC2",3],["aColorFrom",3],["aColorTo",3],["aSeed",4],["aPart",1]])I.setAttribute(Y,new Ce(new Float32Array(L*xe),xe));let J=new $e({uniforms:fe,transparent:!0,depthWrite:!1,blending:ft,vertexShader:ke+`varying vec3 vColor;varying float vAlpha;void main(){
   float t=progress(0.0),p=easeFlight(t),orbiting=uStyleTo.y*orbitMember();
   vec4 mv=modelViewMatrix*vec4(path(p,uTime),1.0);
   float settled=smoothstep(.62,1.0,t)*orbiting*uGalaxyReveal*uOrbitLight.y;
   vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*2.9,vec3(1.72,1.24,.70),settled);
   vAlpha=max(smoothstep(.02,.10,t)*(1.0-smoothstep(.90,1.0,t))*.84,settled*.50)*mix(1.0,orbitFade(uTime,aSeed),settled);
   gl_PointSize=clamp(mix(8.2+aSeed.x*5.2,5.2+aSeed.x*3.0,settled)*uPixel*(11.0/-mv.z),2.0,21.0);
   gl_Position=projectionMatrix*mv;
  }`,fragmentShader:"varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;float core=exp(-d*d*32.0);float halo=exp(-d*d*5.0)*.26;gl_FragColor=vec4(vColor*(1.0+core),vAlpha*(core+halo));}"}),Q=new St(I,J);Q.frustumCulled=!1,Q.visible=!1,g.add(Q);function H(){be();let Y=0,xe=[0,0,1,0,1,1],We=[-1,1,-1,1,1,-1],Ae=["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"];for(let De of N){let st=Ae.map(xt=>z.attributes[xt].array.subarray(De*3,De*3+3)),ot=ie.subarray(De*4,De*4+4);for(let xt=0;xt<pe;xt++)for(let rt=0;rt<6;rt++,Y++){for(let ht=0;ht<Ae.length;ht++)k[Ae[ht]].set(st[ht],Y*3);k.aPart[Y]=ye[De],k.aSeed.set(ot,Y*4),k.aLag[Y]=(xt+xe[rt])/pe,k.aEdge[Y]=We[rt]}}for(let De of Object.keys(k))ee.attributes[De].needsUpdate=!0;for(let De=0;De<L;De++){let st=N[De];for(let ot of["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"])I.attributes[ot].array.set(z.attributes[ot].array.subarray(st*3,st*3+3),De*3);I.attributes.aPart.array[De]=ye[st],I.attributes.aSeed.array.set(ie.subarray(st*4,st*4+4),De*4)}for(let De of Object.keys(I.attributes))I.attributes[De].needsUpdate=!0}let Me=new Float32Array(a*3),he=new Float32Array(a*3),me={value:new P};fe.uFocus=me;let Se=wh(g,p,me),ze=new tt,re=1350,Oe=new Float32Array(re*3),C=new Float32Array(re*3);for(let Y=0;Y<re;Y++){Oe.set([(Math.random()-.5)*32,(Math.random()-.5)*22,-4-Math.random()*16],Y*3);let xe=new Ne(Y%5===0?"#e3a598":Y%7===0?"#a9c7df":"#f4dfb8").multiplyScalar(.24+Math.random()*.44);C.set([xe.r,xe.g,xe.b],Y*3)}ze.setAttribute("position",new Ce(Oe,3)),ze.setAttribute("color",new Ce(C,3));let oe=new St(ze,new Ps({vertexColors:!0,size:.019,transparent:!0,opacity:.68,blending:ft,depthWrite:!1}));g.add(oe);let ge=m,ce=!1,Le=-100,Ke=2.75,Ge=!1,Ze=0,_e=!1,U=-100,ue=()=>En[ge],ve=()=>ce||ue().mode==="heart"||ue().mode==="finale",Be=()=>!ce&&ue().mode==="couple",Ie=()=>!ce&&ue().mode==="embrace",nt=()=>Be()||Ie(),Ye=()=>!ce&&ue().mode==="finale",Rt=document.querySelector("#action"),Ot=document.querySelector("#form"),pt=document.querySelector("#number"),Et=document.querySelector("#story-line"),$t=document.querySelector("#prev-chapter"),Cn=document.querySelector("#interact"),os=document.querySelector("#scatter-toggle"),wi=document.querySelector("#scatter-label"),Hs=document.querySelector("#chapter-rail"),Ai=En.map((Y,xe)=>{let We=document.createElement("button");return We.type="button",We.className="rail-dot",We.title=Y.label,We.setAttribute("aria-label",Y.label),We.addEventListener("click",Ae=>{Ae.stopPropagation(),Ue(xe,!1)}),Hs.appendChild(We),We});function ls(){let Y=ue(),xe=Y.mode==="sculpture";if(pt.textContent=`0${ge+1} / 0${En.length}`,Ot.textContent=ce?Y.galaxy===at.RIBBON?"A Milky Way of wishes":Y.galaxy===at.HEART?"A heart made of stars":"An endless sea of starlight":Y.title,Rt.textContent=ce?"\u4E0B\u4E00\u5E55":Y.action,$t&&($t.disabled=ge===0&&!ce),os.hidden=!xe,xe&&(wi.textContent=ce?"\u51DD\u805A":"\u661F\u6D77",os.setAttribute("aria-pressed",String(ce))),Et){let We=ce?"\u661F\u6CB3\u6F2B\u5377\uFF0C\u4E07\u5343\u5FAE\u5149\u7686\u4E3A\u4F60\u95EA\u70C1":Y.story;Et.textContent!==We&&(Et.classList.remove("visible"),requestAnimationFrame(()=>{Et.textContent=We,Et.classList.add("visible")}))}Ai.forEach((We,Ae)=>{We.classList.toggle("active",Ae===ge),We.classList.toggle("passed",Ae<ge)}),document.body.dataset.ending=Ie()?"embrace":Be()?"couple":Ye()?"finale":"none",document.body.dataset.shape=String(Y.shape),document.body.dataset.chapter=Y.id,document.body.dataset.phase=Ye()?"4":nt()?"3":ve()?"1":"0"}let cs=r.getBoundingClientRect();function hs(){let{width:Y,height:xe}=cs,We=Y/Math.max(1,xe),Ae=innerWidth<=600,De=ue(),st=Be(),ot=Ie(),xt=(Ae||We<1.25)&&!ce&&De.id==="reindeer",rt=ot?3.85:st?4.62:xt?9.4:7.85,ht=Ae?De.camera.distMobile:De.camera.distDesktop;return{x:st||ot?-.96:xt?.6:De.camera.x,y:ot?Ae?.24:.14:st?Ae?.64:.44:De.camera.y,azimuth:Ae?De.camera.azimuth*.45:De.camera.azimuth,distance:Math.max(ht,rt/(2*Math.tan(Je.degToRad(18))*We))}}function Ei(Y){let xe=r.getBoundingClientRect(),Ae=hs().distance*Math.tan(Je.degToRad(18))/Math.max(1,xe.height),De=xe.width<=600;return{x:Ae*xe.width*1.12,y:Ae*(Ye()?innerHeight:xe.height)*1.08,mobile:De,portraitX:!Ye()&&(De||Y===at.HEART)?E.group.position.x:void 0}}function ni(Y){let xe=Ei(Y),We=as(Me,he,Y,xe);return Se.refresh(Y,xe),We}let T=new Float32Array(3),V=new P;function $(Y,xe,We){let Ae=Y*3,De=Y*4;if(fe.uFlutterTarget.value&&ye[Y])return Ph(xe,q[Ae],q[Ae+1],q[Ae+2],T),We.fromArray(T).applyMatrix4(fe.uPortraitFrame.value);let st=fe.uStyleTo.value;if(st.y&&ie[De+3]<.14)return Ch(xe,ie[De],ie[De+2],ie[De+3],T),We.fromArray(T).applyMatrix4(fe.uPortraitFrame.value);if(st.x){let ot=Math.sin(xe*.09)*.045,xt=Math.cos(ot),rt=Math.sin(ot),ht=ie[De],ln=ie[De+2];return We.set(xt*q[Ae]+rt*q[Ae+2]+Math.sin(xe*.38+ht*17)*.026,q[Ae+1]+Math.cos(xe*.31+ln*12)*.026,-rt*q[Ae]+xt*q[Ae+2]+Math.sin(xe*.29+ht*11)*.026)}return We.fromArray(q,Ae).applyMatrix4(fe.uTargetFrame.value)}function K(){let Y=ue(),xe=nt()?{x:0,y:0,scale:1,width:1}:Y.stage;b.position.set(xe.x,xe.y,0),b.scale.set(xe.scale*(xe.width||1),xe.scale,xe.scale),b.rotation.set(0,0,0),Z()}function Z(){b.updateMatrixWorld(!0),fe.uTargetFrame.value.copy(b.matrixWorld)}function Ee(Y,xe,We){let Ae=fe.uTime.value;fe.uDepartureTime.value=Ae;let De=Ye(),st=nt(),ot=Ie();E.setGalaxyMode(xe&&!De);for(let rt=0;rt<a;rt++)$(rt,Ae,V).toArray(X,rt*3);de.set(G),fe.uStyleFrom.value.copy(fe.uStyleTo.value),fe.uEmbraceFrom.value=fe.uEmbraceTo.value,fe.uScaleFrom.value=fe.uScaleTo.value;let xt=xe&&!De&&(We===at.HEART||innerWidth<=600&&We===at.SPIRAL);fe.uOrbitLight.value.set(fe.uOrbitLight.value.y,xt?.62:1),fe.uGalaxyReveal.value=0,q.set(Y.positions),G.set(Y.colors),fe.uStyleTo.value.set(Number(xe),Number(xe&&!De),Number(st)),fe.uEmbraceTo.value=Number(ot),fe.uFlutterTarget.value=+(!xe&&!st&&ue().shape===2),fe.uScaleTo.value=st?.78:!xe&&(ue().shape===1||ue().shape===2)?.82:1,Ze=0,K();for(let rt=0;rt<a;rt++){let ht=rt*3,ln=X[ht],Sn=X[ht+1],jt=X[ht+2],Qt=Ae+Ke*(1+ie[rt*4+1])/1.24,{x:us,y:ii,z:si}=$(rt,Qt,V),Ws=rt%2?1:-1,Xs=(xe?1.48:1.15)*(.55+ie[rt*4]*1.75),ds=us-ln,ri=si-jt,qs=ie[rt*4+2]*Math.PI*2,tl=Math.cos(qs)*Xs,nl=Math.sin(qs)*Xs;ne[ht]=ln+ds*.14+tl-ri*.24*Ws,ne[ht+1]=Sn+(ii-Sn)*.14+Math.sin(qs)*1.5,ne[ht+2]=jt+ri*.14+nl+ds*.24*Ws,j[ht]=ln+ds*.78-nl*.62,j[ht+1]=Sn+(ii-Sn)*.83+Math.cos(qs)*.85,j[ht+2]=jt+ri*.78+tl*.62}for(let rt of["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"])z.attributes[rt].needsUpdate=!0;fe.uProgress.value=0,Ge=!0,_.visible=!0,Q.visible=!0,H(),Le=performance.now()/1e3,document.body.dataset.transition="moving"}function Ue(Y,xe=!1){if(Ge||Cn.disabled)return;let We=Ye();ge=(Y%En.length+En.length)%En.length;let Ae=ue();if(ce=xe&&Ae.mode==="sculpture",R.setMood(Ae.aurora),Ae.mode==="finale")ni(at.SPIRAL),E.setFinale(!0,Ei(at.SPIRAL)),ae.setFinale(!0),Ee({positions:Me,colors:he},!0,at.SPIRAL);else if(E.setEmbrace(Ae.mode==="embrace"),We?(ae.setFinale(!1,Ae.wishIndex),E.setFinale(!1)):ae.next(Ae.wishIndex),Ae.mode==="embrace")Ee(h,!1,at.HEART);else if(Ae.mode==="couple")Ee(c,!1,at.SPIRAL);else if(Ae.mode==="heart"||ce){let De=Ae.mode==="heart"?at.HEART:Ae.galaxy;ni(De),Ee({positions:Me,colors:he},!0,De)}else Ee(l[Ae.shape],!1,Ae.galaxy);ls()}function Ve(){Ge||Cn.disabled||Ue(ge+1,!1)}function Xe(){if(!(Ge||Cn.disabled)){if(ce){Ue(ge,!1);return}ge>0&&Ue(ge-1,!1)}}function je(){Ge||Cn.disabled||ue().mode==="sculpture"&&Ue(ge,!ce)}$t?.addEventListener("click",Xe),Cn.addEventListener("click",Ve),os.addEventListener("click",je),window.addEventListener("keydown",Y=>{if(!w.isOpen&&Y.target===document.body){if(Y.code==="KeyP"){nt()||Ye()?Ve():(E.celebrate(),ae.next());return}Y.code==="ArrowRight"||Y.code==="Space"||Y.code==="Enter"?(Y.preventDefault(),Ve()):Y.code==="ArrowLeft"?(Y.preventDefault(),Xe()):Y.code==="KeyG"&&je()}});let He=null,qe=!1,yt=0;p.domElement.addEventListener("pointerdown",Y=>{w.isOpen||(He=[Y.clientX,Y.clientY],qe=!1,R.spawnPointerSpark(Y.clientX,Y.clientY,x,p.domElement,4))}),p.domElement.addEventListener("pointermove",Y=>{if(w.isOpen)return;let xe=Y.pointerType==="touch"?14:6;He&&Math.hypot(Y.clientX-He[0],Y.clientY-He[1])>xe&&(qe=!0),He||w.handleMove(Y.clientX,Y.clientY,x,p.domElement);let We=performance.now();We-yt>32&&(yt=We,R.spawnPointerSpark(Y.clientX,Y.clientY,x,p.domElement,qe?2:1))}),p.domElement.addEventListener("pointerup",Y=>{He&&!qe&&!w.isOpen&&(w.handleTap(Y.clientX,Y.clientY,x,p.domElement)?R.spawnPointerSpark(Y.clientX,Y.clientY,x,p.domElement,14):nt()||Ye()?Ve():E.hitTest(Y.clientX,Y.clientY,x,p.domElement)?(E.celebrate(),ae.next(),R.spawnPointerSpark(Y.clientX,Y.clientY,x,p.domElement,12)):Ve()),He=null}),p.domElement.addEventListener("pointercancel",()=>{He=null}),v.addEventListener("start",()=>{_e=!0}),v.addEventListener("end",()=>{_e=!1,U=performance.now()/1e3}),R.setMood(O.aurora);let At=hs();x.position.set(At.x+Math.sin(At.azimuth)*At.distance,At.y+.25,Math.cos(At.azimuth)*At.distance),v.target.set(At.x,At.y,0),v.update(),K(),E.group.position.set(-1.95,-.33,.15),E.group.scale.setScalar(.95);let gt=1;function on(){let Y=s.getBoundingClientRect(),xe=r.getBoundingClientRect();cs=xe;let We=Math.max(1,Y.width),Ae=Math.max(1,Y.height),De=Math.max(1,xe.height);x.setViewOffset(We,De,0,Y.top-xe.top,We,Ae),gt=Math.min(1,De/Ae),p.setSize(We,Ae);let st=p.getDrawingBufferSize(fe.uBufferSize.value);if(f.setSize(st.x/p.getPixelRatio(),st.y/p.getPixelRatio()),fe.uPixel.value=p.getPixelRatio()*gt,fe.uViewport.value.set(We,Ae),o){let ot=p.getPixelRatio()*.7;S.setSize(Math.round(We*ot),Math.round(Ae*ot))}if(ve()&&!Ge){let ot=Ye()?at.SPIRAL:ue().mode==="heart"?at.HEART:ue().galaxy;ni(ot),Ye()&&E.refreshFinale(Ei(at.SPIRAL)),q.set(Me),G.set(he),z.attributes.aTo.needsUpdate=!0,z.attributes.aColorTo.needsUpdate=!0}}if(on(),window.addEventListener("resize",on),O.mode==="embrace")E.setEmbrace(!0,!0),ae.next(O.wishIndex);else if(O.mode==="heart"){ni(at.HEART),q.set(Me),G.set(he),X.set(Me),de.set(he),fe.uStyleFrom.value.set(1,1,0),fe.uStyleTo.value.set(1,1,0),fe.uGalaxyReveal.value=1,E.setGalaxyMode(!0);for(let Y of["aFrom","aTo","aColorFrom","aColorTo"])z.attributes[Y].needsUpdate=!0}else if(O.mode==="finale"){ni(at.SPIRAL),q.set(Me),G.set(he),X.set(Me),de.set(he),fe.uStyleFrom.value.set(1,0,0),fe.uStyleTo.value.set(1,0,0),fe.uGalaxyReveal.value=1,E.setFinale(!0,Ei(at.SPIRAL)),ae.setFinale(!0);for(let Y of["aFrom","aTo","aColorFrom","aColorTo"])z.attributes[Y].needsUpdate=!0}else O.wishIndex&&ae.next(O.wishIndex);let vt=performance.now()/1e3;function Qe(){if(Ye())return[];let Y=p.domElement.getBoundingClientRect(),xe=[];function We(st,ot){let xt=1/0,rt=-1/0,ht=1/0,ln=-1/0,Sn=new P;for(let jt of[st.min.x,st.max.x])for(let Qt of[st.min.y,st.max.y])for(let us of[st.min.z,st.max.z]){Sn.set(jt,Qt,us).applyMatrix4(ot).project(x);let ii=Y.left+(Sn.x*.5+.5)*Y.width,si=Y.top+(-Sn.y*.5+.5)*Y.height;xt=Math.min(xt,ii),rt=Math.max(rt,ii),ht=Math.min(ht,si),ln=Math.max(ln,si)}xe.push({left:xt-8,right:rt+8,top:ht-10,bottom:ln+8})}let Ae=E.group.children[0].geometry;if(Ae.boundingBox||Ae.computeBoundingBox(),We(Ae.boundingBox,E.group.matrixWorld),ve())return xe;let De=Ie()?h:Be()?c:l[ue().shape];return De.bounds||(De.bounds=new On().setFromBufferAttribute(new Ce(De.positions,3))),We(De.bounds,b.matrixWorld),xe}let Ci=-100,lt=new P;function bn(){requestAnimationFrame(bn);let Y=performance.now()/1e3,xe=Math.min(.05,Y-vt);if(vt=Y,fe.uTime.value=Y,Ge){let jt=(Y-Le)/Ke*1.24;if(fe.uProgress.value=jt,jt>=1.24){fe.uProgress.value=1.4,Ge=!1;let Qt=ve()&&!Ye();_.visible=Qt,Q.visible=Qt,document.body.dataset.transition="settled"}}let We=ve(),Ae=Be(),De=Ie(),st=Ae||De,ot=Ye();if(!Ge&&!_e&&!We&&!st){Ze+=xe;let jt=Je.smoothstep(Ze,0,1.4),Qt=ue().shape;b.rotation.y=Math.sin(Ze*(Qt===0?.14:.18))*(Qt===0?.28:.2)*jt,b.rotation.z=Math.sin(Y*.18)*.008*jt,Z()}let xt=hs(),rt=Ge?xe*Je.smoothstep(Y-Le,.25,1.05):xe,ht=Je.damp(v.target.x,xt.x,2.4,rt),ln=Je.damp(v.target.y,xt.y,2.4,rt);if(x.position.x+=ht-v.target.x,x.position.y+=ln-v.target.y,v.target.set(ht,ln,0),!_e&&(Y-U>5.5||Ge)){lt.copy(x.position).sub(v.target);let jt=lt.length(),Qt=Je.damp(jt,xt.distance,2.2,rt),us=Math.atan2(lt.x,Math.max(.001,lt.z)),ii=xt.azimuth+Math.sin(Y*.14)*.035,si=Je.damp(us,ii,1.35,rt),Ws=Math.hypot(lt.x,lt.z),Xs=Math.atan2(lt.y,Math.max(.001,Ws)),ds=.018+Math.sin(Y*.11)*.008,ri=Je.damp(Xs,ds,1.5,rt);x.position.set(v.target.x+Math.sin(si)*Math.cos(ri)*Qt,v.target.y+Math.sin(ri)*Qt,v.target.z+Math.cos(si)*Math.cos(ri)*Qt)}oe.rotation.z=Math.sin(Y*.035)*.015,v.update(),E.update(Y,xe,x,gt),fe.uPortraitFrame.value.copy(E.group.matrixWorld),!st&&!ot?(me.value.set(.08,1.95,.13).applyMatrix4(E.group.matrixWorld).project(x),me.value.z=.82*x.projectionMatrix.elements[5]/Math.max(1,x.position.distanceTo(v.target))):me.value.z=0;let Sn=Ge?0:Je.smoothstep(Y-Le-Ke,0,.55);fe.uGalaxyReveal.value=We?Le<0?1:Sn:0,Se.update(Y,xe,fe.uGalaxyReveal.value),te=Je.damp(te,st?innerWidth<=600?.72:.88:0,3,xe),M.position.x=Je.damp(M.position.x,De?-.96:-.28,3,xe),A.setOpacity(te),M.quaternion.copy(x.quaternion),A.update(Y,gt),F.update(Y,xe,st&&!Ge,gt),R.update(Y,xe,{showFloor:!We&&!ot,isCouple:Ae&&!Ge,isEmbrace:De&&!Ge,framingRatio:gt}),w.update(Y,xe,ue().id==="tree"&&!ce&&!Ge,gt),W.update(Y),oe.visible=innerWidth>600,f.render(),Y-Ci>.5&&(D.setSceneExclusions(Qe()),Ci=Y)}ls(),document.body.dataset.maleParticles=String(a),document.body.dataset.shapeCount=String(En.length),document.body.dataset.transition="settled",document.body.dataset.particles=String(a),bn(),e(100),document.body.dataset.sceneReady="true",Cn.disabled=!1,document.body.dataset.openingMs=String(Math.round(performance.now()))}export{Kx as startScene};
/*! For license information please see app-NRHJ75BD.js.LEGAL.txt */

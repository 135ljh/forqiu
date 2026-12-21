import{a as tl,c as nl,d as il}from"./chunk-XP2VI2PJ.js";var _i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fh=0,sl=1,Oh=2;var Oc=1,Bh=2,Rn=3,qn=0,$t=1,Ut=2;var Mn=0,Hn=1,dt=2,rl=3,al=4,zh=5,ci=100,kh=101,Vh=102,ol=103,ll=104,Gh=200,Hh=201,Wh=202,Xh=203,Ja=204,$a=205,qh=206,Yh=207,Zh=208,Jh=209,$h=210,Kh=211,jh=212,Qh=213,eu=214,tu=0,nu=1,iu=2,_r=3,su=4,ru=5,au=6,ou=7,Bc=0,lu=1,cu=2,Wn=0,Oo=1,Bo=2,zo=3,Fs=4,hu=5,ko=6;var zc=300,$i=301,Ki=302,Ka=303,ja=304,jr=306,Qa=1e3,gn=1001,eo=1002,Wt=1003,cl=1004;var ga=1005;var on=1006,uu=1007;var ys=1008;var Xn=1009,du=1010,fu=1011,Vo=1012,kc=1013,kn=1014,Vn=1015,xn=1016,Vc=1017,Gc=1018,ui=1020,pu=1021,vn=1023,mu=1024,gu=1025,di=1026,ji=1027,vu=1028,Hc=1029,xu=1030,Wc=1031,Xc=1033,va=33776,xa=33777,_a=33778,ya=33779,hl=35840,ul=35841,dl=35842,fl=35843,qc=36196,pl=37492,ml=37496,gl=37808,vl=37809,xl=37810,_l=37811,yl=37812,Ml=37813,bl=37814,Sl=37815,Tl=37816,wl=37817,Al=37818,El=37819,Cl=37820,Rl=37821,Ma=36492,Pl=36494,Ll=36495,_u=36283,Il=36284,Ul=36285,Dl=36286;var yr=2300,Mr=2301,ba=2302,Nl=2400,Fl=2401,Ol=2402;var Yc=3e3,fi=3001,yu=3200,Mu=3201,bu=0,Su=1,ln="",Ct="srgb",Ln="srgb-linear",Go="display-p3",Qr="display-p3-linear",br="linear",pt="srgb",Sr="rec709",Tr="p3";var Ci=7680;var Bl=519,Tu=512,wu=513,Au=514,Zc=515,Eu=516,Cu=517,Ru=518,Pu=519,zl=35044;var kl="300 es",to=1035,Pn=2e3,wr=2001,bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vl=1234567,fs=Math.PI/180,Ms=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function Ho(i,e){return(i%e+e)%e}function Lu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Iu(i,e,t){return i!==e?(t-i)/(e-i):0}function ps(i,e,t){return(1-t)*i+t*e}function Uu(i,e,t,n){return ps(i,e,1-Math.exp(-t*n))}function Du(i,e=1){return e-Math.abs(Ho(i,e*2)-e)}function Nu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Fu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ou(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Bu(i,e){return i+Math.random()*(e-i)}function zu(i){return i*(.5-Math.random())}function ku(i){i!==void 0&&(Vl=i);let e=Vl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vu(i){return i*fs}function Gu(i){return i*Ms}function no(i){return(i&i-1)===0&&i!==0}function Hu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ar(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wu(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),m=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var je={DEG2RAD:fs,RAD2DEG:Ms,generateUUID:Mi,clamp:It,euclideanModulo:Ho,mapLinear:Lu,inverseLerp:Iu,lerp:ps,damp:Uu,pingpong:Du,smoothstep:Nu,smootherstep:Fu,randInt:Ou,randFloat:Bu,randFloatSpread:zu,seededRandom:ku,degToRad:Vu,radToDeg:Gu,isPowerOfTwo:no,ceilPowerOfTwo:Hu,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Wu,normalize:Gt,denormalize:Wi},ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],x=s[0],p=s[3],f=s[6],S=s[1],v=s[4],b=s[7],L=s[2],w=s[5],E=s[8];return r[0]=o*x+a*S+l*L,r[3]=o*p+a*v+l*w,r[6]=o*f+a*b+l*E,r[1]=c*x+h*S+u*L,r[4]=c*p+h*v+u*w,r[7]=c*f+h*b+u*E,r[2]=d*x+m*S+g*L,r[5]=d*p+m*v+g*w,r[8]=d*f+m*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,m=c*r-o*l,g=t*u+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new rt;function Jc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){let i=bs("canvas");return i.style.display="block",i}var Gl={};function ms(i){i in Gl||(Gl[i]=!0,console.warn(i))}var Hl=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Wl=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ws={[Ln]:{transfer:br,primaries:Sr,toReference:i=>i,fromReference:i=>i},[Ct]:{transfer:pt,primaries:Sr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Qr]:{transfer:br,primaries:Tr,toReference:i=>i.applyMatrix3(Wl),fromReference:i=>i.applyMatrix3(Hl)},[Go]:{transfer:pt,primaries:Tr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Wl),fromReference:i=>i.applyMatrix3(Hl).convertLinearToSRGB()}},qu=new Set([Ln,Qr]),ct={enabled:!0,_workingColorSpace:Ln,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!qu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ws[e].toReference,s=Ws[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ws[i].primaries},getTransfer:function(i){return i===ln?br:Ws[i].transfer}};function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Er=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=bs("canvas")),Ri.width=e.width,Ri.height=e.height;let n=Ri.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yu=0,Cr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Mi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wa(s[o].image)):r.push(wa(s[o]))}else r=wa(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Er.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zu=0,cn=class i extends bn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gn,s=gn,r=on,o=ys,a=vn,l=Xn,c=i.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Mi(),this.name="",this.source=new Cr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===fi?Ct:ln),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case gn:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case gn:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ct?fi:Yc}set encoding(e){ms("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===fi?Ct:ln}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=zc;cn.DEFAULT_ANISOTROPY=1;var Nt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],x=l[2],p=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(m+1)/2,L=(f+1)/2,w=(h+d)/4,E=(u+x)/4,W=(g+p)/4;return v>b&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=E/n):b>L?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=W/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=E/r,s=W/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends bn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(ms("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===fi?Ct:ln),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Cr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==m||h!==g){let p=1-a,f=l*d+c*m+h*g+u*x,S=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let L=Math.sqrt(v),w=Math.atan2(L,f*S);p=Math.sin(p*w)/L,a=Math.sin(a*w)/L}let b=a*S;if(l=l*p+d*b,c=c*p+m*b,h=h*p+g*b,u=u*p+x*b,p===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-a*m,e[t+2]=c*g+h*m+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Aa=new R,Xl=new nn,In=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xs.copy(n.boundingBox)),Xs.applyMatrix4(e.matrixWorld),this.union(Xs)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),qs.subVectors(this.max,cs),Pi.subVectors(e.a,cs),Li.subVectors(e.b,cs),Ii.subVectors(e.c,cs),Nn.subVectors(Li,Pi),Fn.subVectors(Ii,Li),si.subVectors(Pi,Ii);let t=[0,-Nn.z,Nn.y,0,-Fn.z,Fn.y,0,-si.z,si.y,Nn.z,0,-Nn.x,Fn.z,0,-Fn.x,si.z,0,-si.x,-Nn.y,Nn.x,0,-Fn.y,Fn.x,0,-si.y,si.x,0];return!Ea(t,Pi,Li,Ii,qs)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,Pi,Li,Ii,qs))?!1:(Ys.crossVectors(Nn,Fn),t=[Ys.x,Ys.y,Ys.z],Ea(t,Pi,Li,Ii,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Tn=[new R,new R,new R,new R,new R,new R,new R,new R],dn=new R,Xs=new In,Pi=new R,Li=new R,Ii=new R,Nn=new R,Fn=new R,si=new R,cs=new R,qs=new R,Ys=new R,ri=new R;function Ea(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ri.fromArray(i,r);let a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=e.dot(ri),c=t.dot(ri),h=n.dot(ri);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ju=new In,hs=new R,Ca=new R,pi=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ju.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hs.subVectors(e,this.center);let t=hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hs.copy(e.center).add(Ca)),this.expandByPoint(hs.copy(e.center).sub(Ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new R,Ra=new R,Zs=new R,On=new R,Pa=new R,Js=new R,La=new R,Yn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ra.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Ra);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Zs),a=On.dot(this.direction),l=-On.dot(Zs),c=On.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ra).addScaledVector(Zs,d),m}intersectSphere(e,t){wn.subVectors(e.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,s,r){Pa.subVectors(t,e),Js.subVectors(n,e),La.crossVectors(Pa,Js);let o=this.direction.dot(La),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;On.subVectors(this.origin,e);let l=a*this.direction.dot(Js.crossVectors(On,Js));if(l<0)return null;let c=a*this.direction.dot(Pa.cross(On));if(c<0||l+c>o)return null;let h=-a*On.dot(La);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,m,g,x,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),o=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($u,e,Ku)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Bn.crossVectors(n,en),Bn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Bn.crossVectors(n,en)),Bn.normalize(),$s.crossVectors(en,Bn),s[0]=Bn.x,s[4]=$s.x,s[8]=en.x,s[1]=Bn.y,s[5]=$s.y,s[9]=en.y,s[2]=Bn.z,s[6]=$s.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],S=n[3],v=n[7],b=n[11],L=n[15],w=s[0],E=s[4],W=s[8],M=s[12],A=s[1],N=s[5],J=s[9],ie=s[13],U=s[2],F=s[6],D=s[10],V=s[14],G=s[3],X=s[7],j=s[11],ee=s[15];return r[0]=o*w+a*A+l*U+c*G,r[4]=o*E+a*N+l*F+c*X,r[8]=o*W+a*J+l*D+c*j,r[12]=o*M+a*ie+l*V+c*ee,r[1]=h*w+u*A+d*U+m*G,r[5]=h*E+u*N+d*F+m*X,r[9]=h*W+u*J+d*D+m*j,r[13]=h*M+u*ie+d*V+m*ee,r[2]=g*w+x*A+p*U+f*G,r[6]=g*E+x*N+p*F+f*X,r[10]=g*W+x*J+p*D+f*j,r[14]=g*M+x*ie+p*V+f*ee,r[3]=S*w+v*A+b*U+L*G,r[7]=S*E+v*N+b*F+L*X,r[11]=S*W+v*J+b*D+L*j,r[15]=S*M+v*ie+b*V+L*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],x=e[7],p=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*m-n*l*m)+x*(+t*l*m-t*c*d+r*o*d-s*o*m+s*c*h-r*l*h)+p*(+t*c*u-t*a*m-r*o*u+n*o*m+r*a*h-n*c*h)+f*(-s*a*h-t*l*u+t*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],x=e[13],p=e[14],f=e[15],S=u*p*c-x*d*c+x*l*m-a*p*m-u*l*f+a*d*f,v=g*d*c-h*p*c-g*l*m+o*p*m+h*l*f-o*d*f,b=h*x*c-g*u*c+g*a*m-o*x*m-h*a*f+o*u*f,L=g*u*l-h*x*l-g*a*d+o*x*d+h*a*p-o*u*p,w=t*S+n*v+s*b+r*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=S*E,e[1]=(x*d*r-u*p*r-x*s*m+n*p*m+u*s*f-n*d*f)*E,e[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*f+n*l*f)*E,e[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*m-n*l*m)*E,e[4]=v*E,e[5]=(h*p*r-g*d*r+g*s*m-t*p*m-h*s*f+t*d*f)*E,e[6]=(g*l*r-o*p*r-g*s*c+t*p*c+o*s*f-t*l*f)*E,e[7]=(o*d*r-h*l*r+h*s*c-t*d*c-o*s*m+t*l*m)*E,e[8]=b*E,e[9]=(g*u*r-h*x*r-g*n*m+t*x*m+h*n*f-t*u*f)*E,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*E,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*m-t*a*m)*E,e[12]=L*E,e[13]=(h*x*s-g*u*s+g*n*d-t*x*d-h*n*p+t*u*p)*E,e[14]=(g*a*s-o*x*s-g*n*l+t*x*l+o*n*p-t*a*p)*E,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,S=l*c,v=l*h,b=l*u,L=n.x,w=n.y,E=n.z;return s[0]=(1-(x+f))*L,s[1]=(m+b)*L,s[2]=(g-v)*L,s[3]=0,s[4]=(m-b)*w,s[5]=(1-(d+f))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(g+v)*E,s[9]=(p-S)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),a=Ui.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fn.copy(this);let c=1/r,h=1/o,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Pn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,g;if(a===Pn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Pn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(o-r),d=(t+e)*c,m=(n+s)*h,g,x;if(a===Pn)g=(o+r)*u,x=-2*u;else if(a===wr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new R,fn=new ut,$u=new R(0,0,0),Ku=new R(1,1,1),Bn=new R,$s=new R,en=new R,ql=new ut,Yl=new nn,Qi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yl.setFromEuler(this),this.setFromQuaternion(Yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ju=0,Zl=new R,Di=new nn,An=new ut,Ks=new R,us=new R,Qu=new R,ed=new nn,Jl=new R(1,0,0),$l=new R(0,1,0),Kl=new R(0,0,1),td={type:"added"},nd={type:"removed"},sn=class i extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Qi,n=new nn,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new rt}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(Jl,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return Zl.copy(e).applyQuaternion(this.quaternion),this.position.add(Zl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jl,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ks.copy(e):Ks.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(us,Ks,this.up):An.lookAt(Ks,us,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(An),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(td)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};sn.DEFAULT_UP=new R(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new R,En=new R,Ia=new R,Cn=new R,Ni=new R,Fi=new R,jl=new R,Ua=new R,Da=new R,Na=new R,js=!1,Gn=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),pn.subVectors(e,t),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){pn.subVectors(s,t),En.subVectors(n,t),Ia.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(En),l=pn.dot(Ia),c=En.dot(En),h=En.dot(Ia),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getUV(e,t,n,s,r,o,a,l){return js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),js=!0),this.getInterpolation(e,t,n,s,r,o,a,l)}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(o,Cn.y),l.addScaledVector(a,Cn.z),l)}static isFrontFacing(e,t,n,s){return pn.subVectors(n,t),En.subVectors(e,t),pn.cross(En).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),pn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return js===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),js=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ni.subVectors(s,n),Fi.subVectors(r,n),Ua.subVectors(e,n);let l=Ni.dot(Ua),c=Fi.dot(Ua);if(l<=0&&c<=0)return t.copy(n);Da.subVectors(e,s);let h=Ni.dot(Da),u=Fi.dot(Da);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Ni,o);Na.subVectors(e,r);let m=Ni.dot(Na),g=Fi.dot(Na);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Fi,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return jl.subVectors(r,s),a=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(jl,a);let f=1/(p+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Ni,o).addScaledVector(Fi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Ho(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fa(o,r,e+1/3),this.g=Fa(o,r,e),this.b=Fa(o,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=$c[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ct.fromWorkingColorSpace(Vt.copy(this),e),Math.round(It(Vt.r*255,0,255))*65536+Math.round(It(Vt.g*255,0,255))*256+Math.round(It(Vt.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Ct){ct.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(Qs);let n=ps(zn.h,Qs.h,t),s=ps(zn.s,Qs.s,t),r=ps(zn.l,Qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Fe;Fe.NAMES=$c;var id=0,Zn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Hn,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hn&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ja&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jn=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new R,er=new ae,Ee=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}};var Pr=class extends Ee{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends Ee{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Ee{constructor(e,t,n){super(new Float32Array(e),t,n)}};var sd=0,an=new ut,Oa=new sn,Oi=new R,tn=new In,ds=new In,Lt=new R,it=class i extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jc(e)?Lr:Pr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new wt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(tn.min,ds.min),tn.expandByPoint(Lt),Lt.addVectors(tn.max,ds.max),tn.expandByPoint(Lt)):(tn.expandByPoint(ds.min),tn.expandByPoint(ds.max))}tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Lt.fromBufferAttribute(a,c),l&&(Oi.fromBufferAttribute(e,c),Lt.add(Oi)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new R,h[A]=new R;let u=new R,d=new R,m=new R,g=new ae,x=new ae,p=new ae,f=new R,S=new R;function v(A,N,J){u.fromArray(s,A*3),d.fromArray(s,N*3),m.fromArray(s,J*3),g.fromArray(o,A*2),x.fromArray(o,N*2),p.fromArray(o,J*2),d.sub(u),m.sub(u),x.sub(g),p.sub(g);let ie=1/(x.x*p.y-p.x*x.y);isFinite(ie)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(ie),S.copy(m).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(ie),c[A].add(f),c[N].add(f),c[J].add(f),h[A].add(S),h[N].add(S),h[J].add(S))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let A=0,N=b.length;A<N;++A){let J=b[A],ie=J.start,U=J.count;for(let F=ie,D=ie+U;F<D;F+=3)v(n[F+0],n[F+1],n[F+2])}let L=new R,w=new R,E=new R,W=new R;function M(A){E.fromArray(r,A*3),W.copy(E);let N=c[A];L.copy(N),L.sub(E.multiplyScalar(E.dot(N))).normalize(),w.crossVectors(W,N);let ie=w.dot(h[A])<0?-1:1;l[A*4]=L.x,l[A*4+1]=L.y,l[A*4+2]=L.z,l[A*4+3]=ie}for(let A=0,N=b.length;A<N;++A){let J=b[A],ie=J.start,U=J.count;for(let F=ie,D=ie+U;F<D;F+=3)M(n[F+0]),M(n[F+1]),M(n[F+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[m++]}return new Ee(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=new ut,ai=new Yn,tr=new pi,ec=new R,Bi=new R,zi=new R,ki=new R,Ba=new R,nr=new R,ir=new ae,sr=new ae,rr=new ae,tc=new R,nc=new R,ic=new R,ar=new R,or=new R,_t=class extends sn{constructor(e=new it,t=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ba.fromBufferAttribute(u,e),o?nr.addScaledVector(Ba,h):nr.addScaledVector(Ba.sub(t),h))}t.add(nr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere),tr.applyMatrix4(r),ai.copy(e.ray).recast(e.near),!(tr.containsPoint(ai.origin)===!1&&(ai.intersectSphere(tr,ec)===null||ai.origin.distanceToSquared(ec)>(e.far-e.near)**2))&&(Ql.copy(r).invert(),ai.copy(e.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],S=Math.max(p.start,m.start),v=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,L=v;b<L;b+=3){let w=a.getX(b),E=a.getX(b+1),W=a.getX(b+2);s=lr(this,f,e,n,c,h,u,w,E,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let S=a.getX(p),v=a.getX(p+1),b=a.getX(p+2);s=lr(this,o,e,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],S=Math.max(p.start,m.start),v=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,L=v;b<L;b+=3){let w=b,E=b+1,W=b+2;s=lr(this,f,e,n,c,h,u,w,E,W),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let S=p,v=p+1,b=p+2;s=lr(this,o,e,n,c,h,u,S,v,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function rd(i,e,t,n,s,r,o,a){let l;if(e.side===$t?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===qn,a),l===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(or);return c<t.near||c>t.far?null:{distance:c,point:or.clone(),object:i}}function lr(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Bi),i.getVertexPosition(l,zi),i.getVertexPosition(c,ki);let h=rd(i,e,t,n,Bi,zi,ki,ar);if(h){s&&(ir.fromBufferAttribute(s,a),sr.fromBufferAttribute(s,l),rr.fromBufferAttribute(s,c),h.uv=Gn.getInterpolation(ar,Bi,zi,ki,ir,sr,rr,new ae)),r&&(ir.fromBufferAttribute(r,a),sr.fromBufferAttribute(r,l),rr.fromBufferAttribute(r,c),h.uv1=Gn.getInterpolation(ar,Bi,zi,ki,ir,sr,rr,new ae),h.uv2=h.uv1),o&&(tc.fromBufferAttribute(o,a),nc.fromBufferAttribute(o,l),ic.fromBufferAttribute(o,c),h.normal=Gn.getInterpolation(ar,Bi,zi,ki,tc,nc,ic,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new R,materialIndex:0};Gn.getNormal(Bi,zi,ki,u.normal),h.face=u}return h}var Yt=class i extends it{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function g(x,p,f,S,v,b,L,w,E,W,M){let A=b/E,N=L/W,J=b/2,ie=L/2,U=w/2,F=E+1,D=W+1,V=0,G=0,X=new R;for(let j=0;j<D;j++){let ee=j*N-ie;for(let pe=0;pe<F;pe++){let H=pe*A-J;X[x]=H*S,X[p]=ee*v,X[f]=U,c.push(X.x,X.y,X.z),X[x]=0,X[p]=0,X[f]=w>0?1:-1,h.push(X.x,X.y,X.z),u.push(pe/E),u.push(1-j/W),V+=1}}for(let j=0;j<W;j++)for(let ee=0;ee<E;ee++){let pe=d+ee+F*j,H=d+ee+F*(j+1),K=d+(ee+1)+F*(j+1),_e=d+(ee+1)+F*j;l.push(pe,H,_e),l.push(H,K,_e),G+=6}a.addGroup(m,G,M),m+=G,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let s in n)e[s]=n[s]}return e}function ad(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){return i.getRenderTarget()===null?i.outputColorSpace:ct.workingColorSpace}var $n={clone:es,merge:Ht},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=ad(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ir=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Pn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xt=class extends Ir{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vi=-90,Gi=1,ro=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(Vi,Gi,e,t);s.layers=this.layers,this.add(s);let r=new Xt(Vi,Gi,e,t);r.layers=this.layers,this.add(r);let o=new Xt(Vi,Gi,e,t);o.layers=this.layers,this.add(o);let a=new Xt(Vi,Gi,e,t);a.layers=this.layers,this.add(a);let l=new Xt(Vi,Gi,e,t);l.layers=this.layers,this.add(l);let c=new Xt(Vi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends cn{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(ms("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===fi?Ct:ln),this.texture=new Ur(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Mn});r.uniforms.tEquirect.value=t;let o=new _t(s,r),a=t.minFilter;return t.minFilter===ys&&(t.minFilter=on),new ro(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},za=new R,cd=new R,hd=new rt,mn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=za.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hd.getNormalMatrix(e),s=this.coplanarPoint(za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new pi,cr=new R,Dr=class{constructor(e=new mn,t=new mn,n=new mn,s=new mn,r=new mn,o=new mn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],f=s[12],S=s[13],v=s[14],b=s[15];if(n[0].setComponents(l-r,d-c,p-m,b-f).normalize(),n[1].setComponents(l+r,d+c,p+m,b+f).normalize(),n[2].setComponents(l+o,d+h,p+g,b+S).normalize(),n[3].setComponents(l-o,d-h,p-g,b-S).normalize(),n[4].setComponents(l-a,d-u,p-x,b-v).normalize(),t===Pn)n[5].setComponents(l+a,d+u,p+x,b+v).normalize();else if(t===wr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jc(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ud(i,e){let t=e.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,m=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,h,u){let d=h.array,m=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,c),m.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let f=g[x];t?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Un=class i extends it{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let S=f*d-o;for(let v=0;v<c;v++){let b=v*u-r;g.push(b,-S,0),x.push(0,0,1),p.push(v/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let v=S+c*f,b=S+c*(f+1),L=S+1+c*(f+1),w=S+1+c*f;m.push(v,b,w),m.push(b,L,w)}this.setIndex(m),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`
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
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$d=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rf=`uniform bool receiveShadow;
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
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uf=`PhysicalMaterial material;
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
#endif`,df=`struct PhysicalMaterial {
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
}`,ff=`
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,Tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,_p=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Up=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define TOON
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
}`,zp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:vd,aomap_fragment:xd,aomap_pars_fragment:_d,batching_pars_vertex:yd,batching_vertex:Md,begin_vertex:bd,beginnormal_vertex:Sd,bsdfs:Td,iridescence_fragment:wd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Pd,color_fragment:Ld,color_pars_fragment:Id,color_pars_vertex:Ud,color_vertex:Dd,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Bd,displacementmap_vertex:zd,emissivemap_fragment:kd,emissivemap_pars_fragment:Vd,colorspace_fragment:Gd,colorspace_pars_fragment:Hd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:af,envmap_vertex:Zd,fog_vertex:Jd,fog_pars_vertex:$d,fog_fragment:Kd,fog_pars_fragment:jd,gradientmap_pars_fragment:Qd,lightmap_fragment:ef,lightmap_pars_fragment:tf,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:rf,lights_toon_fragment:of,lights_toon_pars_fragment:lf,lights_phong_fragment:cf,lights_phong_pars_fragment:hf,lights_physical_fragment:uf,lights_physical_pars_fragment:df,lights_fragment_begin:ff,lights_fragment_maps:pf,lights_fragment_end:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:_f,map_fragment:yf,map_pars_fragment:Mf,map_particle_fragment:bf,map_particle_pars_fragment:Sf,metalnessmap_fragment:Tf,metalnessmap_pars_fragment:wf,morphcolor_vertex:Af,morphnormal_vertex:Ef,morphtarget_pars_vertex:Cf,morphtarget_vertex:Rf,normal_fragment_begin:Pf,normal_fragment_maps:Lf,normal_pars_fragment:If,normal_pars_vertex:Uf,normal_vertex:Df,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:Bf,iridescence_pars_fragment:zf,opaque_fragment:kf,packing:Vf,premultiplied_alpha_fragment:Gf,project_vertex:Hf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:qf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:Jf,shadowmap_vertex:$f,shadowmask_pars_fragment:Kf,skinbase_vertex:jf,skinning_pars_vertex:Qf,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:vp,depth_vert:xp,depth_frag:_p,distanceRGBA_vert:yp,distanceRGBA_frag:Mp,equirect_vert:bp,equirect_frag:Sp,linedashed_vert:Tp,linedashed_frag:wp,meshbasic_vert:Ap,meshbasic_frag:Ep,meshlambert_vert:Cp,meshlambert_frag:Rp,meshmatcap_vert:Pp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Up,meshphong_vert:Dp,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Vp,shadow_vert:Gp,shadow_frag:Hp,sprite_vert:Wp,sprite_frag:Xp},we={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},yn={basic:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Fe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Ht([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Ht([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Ht([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Fe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Ht([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Ht([we.points,we.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Ht([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Ht([we.common,we.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Ht([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Ht([we.sprite,we.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Ht([we.common,we.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Ht([we.lights,we.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};yn.physical={uniforms:Ht([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var hr={r:0,b:0,g:0};function qp(i,e,t,n,s,r,o){let a=new Fe(0),l=r===!0?0:1,c,h,u=null,d=0,m=null;function g(p,f){let S=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),v&&(v.isCubeTexture||v.mapping===jr)?(h===void 0&&(h=new _t(new Yt(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:es(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ct.getTransfer(v.colorSpace)!==pt,(u!==v||d!==v.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new _t(new Un(2,2),new Qe({name:"BackgroundMaterial",uniforms:es(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=ct.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,m=i.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function x(p,f){p.getRGB(hr,Kc(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),l=f,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,x(a,l)},render:g}}function Yp(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=p(null),c=l,h=!1;function u(U,F,D,V,G){let X=!1;if(o){let j=x(V,D,F);c!==j&&(c=j,m(c.object)),X=f(U,V,D,G),X&&S(U,V,D,G)}else{let j=F.wireframe===!0;(c.geometry!==V.id||c.program!==D.id||c.wireframe!==j)&&(c.geometry=V.id,c.program=D.id,c.wireframe=j,X=!0)}G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,W(U,F,D,V),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(U){return n.isWebGL2?i.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return n.isWebGL2?i.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,F,D){let V=D.wireframe===!0,G=a[U.id];G===void 0&&(G={},a[U.id]=G);let X=G[F.id];X===void 0&&(X={},G[F.id]=X);let j=X[V];return j===void 0&&(j=p(d()),X[V]=j),j}function p(U){let F=[],D=[],V=[];for(let G=0;G<s;G++)F[G]=0,D[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:D,attributeDivisors:V,object:U,attributes:{},index:null}}function f(U,F,D,V){let G=c.attributes,X=F.attributes,j=0,ee=D.getAttributes();for(let pe in ee)if(ee[pe].location>=0){let K=G[pe],_e=X[pe];if(_e===void 0&&(pe==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),pe==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),K===void 0||K.attribute!==_e||_e&&K.data!==_e.data)return!0;j++}return c.attributesNum!==j||c.index!==V}function S(U,F,D,V){let G={},X=F.attributes,j=0,ee=D.getAttributes();for(let pe in ee)if(ee[pe].location>=0){let K=X[pe];K===void 0&&(pe==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),pe==="instanceColor"&&U.instanceColor&&(K=U.instanceColor));let _e={};_e.attribute=K,K&&K.data&&(_e.data=K.data),G[pe]=_e,j++}c.attributes=G,c.attributesNum=j,c.index=V}function v(){let U=c.newAttributes;for(let F=0,D=U.length;F<D;F++)U[F]=0}function b(U){L(U,0)}function L(U,F){let D=c.newAttributes,V=c.enabledAttributes,G=c.attributeDivisors;D[U]=1,V[U]===0&&(i.enableVertexAttribArray(U),V[U]=1),G[U]!==F&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),G[U]=F)}function w(){let U=c.newAttributes,F=c.enabledAttributes;for(let D=0,V=F.length;D<V;D++)F[D]!==U[D]&&(i.disableVertexAttribArray(D),F[D]=0)}function E(U,F,D,V,G,X,j){j===!0?i.vertexAttribIPointer(U,F,D,G,X):i.vertexAttribPointer(U,F,D,V,G,X)}function W(U,F,D,V){if(n.isWebGL2===!1&&(U.isInstancedMesh||V.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let G=V.attributes,X=D.getAttributes(),j=F.defaultAttributeValues;for(let ee in X){let pe=X[ee];if(pe.location>=0){let H=G[ee];if(H===void 0&&(ee==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),ee==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),H!==void 0){let K=H.normalized,_e=H.itemSize,Re=t.get(H);if(Re===void 0)continue;let Te=Re.buffer,de=Re.type,oe=Re.bytesPerElement,me=n.isWebGL2===!0&&(de===i.INT||de===i.UNSIGNED_INT||H.gpuType===kc);if(H.isInterleavedBufferAttribute){let Se=H.data,C=Se.stride,te=H.offset;if(Se.isInstancedInterleavedBuffer){for(let q=0;q<pe.locationSize;q++)L(pe.location+q,Se.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let q=0;q<pe.locationSize;q++)b(pe.location+q);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let q=0;q<pe.locationSize;q++)E(pe.location+q,_e/pe.locationSize,de,K,C*oe,(te+_e/pe.locationSize*q)*oe,me)}else{if(H.isInstancedBufferAttribute){for(let Se=0;Se<pe.locationSize;Se++)L(pe.location+Se,H.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Se=0;Se<pe.locationSize;Se++)b(pe.location+Se);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Se=0;Se<pe.locationSize;Se++)E(pe.location+Se,_e/pe.locationSize,de,K,_e*oe,_e/pe.locationSize*Se*oe,me)}}else if(j!==void 0){let K=j[ee];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(pe.location,K);break;case 3:i.vertexAttrib3fv(pe.location,K);break;case 4:i.vertexAttrib4fv(pe.location,K);break;default:i.vertexAttrib1fv(pe.location,K)}}}}w()}function M(){J();for(let U in a){let F=a[U];for(let D in F){let V=F[D];for(let G in V)g(V[G].object),delete V[G];delete F[D]}delete a[U]}}function A(U){if(a[U.id]===void 0)return;let F=a[U.id];for(let D in F){let V=F[D];for(let G in V)g(V[G].object),delete V[G];delete F[D]}delete a[U.id]}function N(U){for(let F in a){let D=a[F];if(D[U.id]===void 0)continue;let V=D[U.id];for(let G in V)g(V[G].object),delete V[G];delete D[U.id]}}function J(){ie(),h=!0,c!==l&&(c=l,m(c.object))}function ie(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:J,resetDefaultState:ie,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:b,disableUnusedAttributes:w}}function Zp(i,e,t,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let m,g;if(s)m=i,g="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Jp(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,b=o||e.has("OES_texture_float"),L=v&&b,w=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:S,vertexTextures:v,floatFragmentTextures:b,floatVertexTextures:L,maxSamples:w}}function $p(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mn,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,v=S*4,b=f.clippingState||null;l.value=b,b=h(g,d,v,m);for(let L=0;L!==v;++L)b[L]=t[L];f.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let f=m+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,b=m;v!==x;++v,b+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Kp(i){let e=new WeakMap;function t(o,a){return a===Ka?o.mapping=$i:a===ja&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===ja)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ao(l.height/2);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ts=class extends Ir{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xi=4,sc=[.125,.215,.35,.446,.526,.582],hi=20,ka=new Ts,rc=new Fe,Va=null,Ga=0,Ha=0,li=(1+Math.sqrt(5))/2,Hi=1/li,ac=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,li,Hi),new R(0,li,-Hi),new R(Hi,0,li),new R(-Hi,0,li),new R(li,Hi,0),new R(-li,Hi,0)],Nr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Va,Ga,Ha),e.scissorTest=!1,ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:xn,format:vn,colorSpace:Ln,depthBuffer:!1},s=oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jp(r)),this._blurMaterial=Qp(r,e,t)}return s}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,ka)}_sceneToCubeUV(e,t,n,s){let a=new Xt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(rc),h.toneMapping=Wn,h.autoClear=!1;let m=new Jn({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new _t(new Yt,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(rc),x=!0);for(let f=0;f<6;f++){let S=f%3;S===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):S===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let v=this._cubeSize;ur(s,S*v,f>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$i||e.mapping===Ki;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ur(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ka)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=ac[(s-1)%ac.length];this._blur(e,s-1,s,r,o)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*hi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):hi;p>hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${hi}`);let f=[],S=0;for(let E=0;E<hi;++E){let W=E/x,M=Math.exp(-W*W/2);f.push(M),E===0?S+=M:E<p&&(S+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[s],L=3*b*(s>v-Xi?s-v+Xi:0),w=4*(this._cubeSize-b);ur(t,L,w,3*b,2*b),l.setRenderTarget(t),l.render(u,ka)}};function jp(i){let e=[],t=[],n=[],s=i,r=i-Xi+1+sc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Xi?l=sc[o-i+Xi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,S=new Float32Array(x*g*m),v=new Float32Array(p*g*m),b=new Float32Array(f*g*m);for(let w=0;w<m;w++){let E=w%3*2/3-1,W=w>2?0:-1,M=[E,W,0,E+2/3,W,0,E+2/3,W+1,0,E,W,0,E+2/3,W+1,0,E,W+1,0];S.set(M,x*g*w),v.set(d,p*g*w);let A=[w,w,w,w,w,w];b.set(A,f*g*w)}let L=new it;L.setAttribute("position",new Ee(S,x)),L.setAttribute("uv",new Ee(v,p)),L.setAttribute("faceIndex",new Ee(b,f)),e.push(L),s>Xi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function oc(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Qp(i,e,t){let n=new Float32Array(hi),s=new R(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function lc(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wo(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function cc(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Wo(){return`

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
	`}function em(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ka||l===ja,h=l===$i||l===Ki;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new Nr(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Nr(i));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nm(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)e.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let S=m.array;x=m.version;for(let v=0,b=S.length;v<b;v+=3){let L=S[v+0],w=S[v+1],E=S[v+2];d.push(L,w,w,E,E,L)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,b=S.length/3-1;v<b;v+=3){let L=v+0,w=v+1,E=v+2;d.push(L,w,w,E,E,L)}}else return;let p=new(Jc(d)?Lr:Pr)(d,1);p.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function im(i,e,t,n){let s=n.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function h(m,g){i.drawElements(r,g,a,m*l),t.update(g,r,1)}function u(m,g,x){if(x===0)return;let p,f;if(s)p=i,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,a,m*l,x),t.update(g,r,x)}function d(m,g,x){if(x===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<x;f++)this.render(m[f]/l,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let f=0;for(let S=0;S<x;S++)f+=g[S];t.update(f,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function sm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function rm(i,e){return i[0]-e[0]}function am(i,e){return Math.abs(e[1])-Math.abs(i[1])}function om(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,o=new Nt,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==g){let U=function(){J.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let S=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,L=h.morphAttributes.position||[],w=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],W=0;S===!0&&(W=1),v===!0&&(W=2),b===!0&&(W=3);let M=h.attributes.position.count*W,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let N=new Float32Array(M*A*4*g),J=new Rr(N,M,A,g);J.type=Vn,J.needsUpdate=!0;let ie=W*4;for(let F=0;F<g;F++){let D=L[F],V=w[F],G=E[F],X=M*A*4*F;for(let j=0;j<D.count;j++){let ee=j*ie;S===!0&&(o.fromBufferAttribute(D,j),N[X+ee+0]=o.x,N[X+ee+1]=o.y,N[X+ee+2]=o.z,N[X+ee+3]=0),v===!0&&(o.fromBufferAttribute(V,j),N[X+ee+4]=o.x,N[X+ee+5]=o.y,N[X+ee+6]=o.z,N[X+ee+7]=0),b===!0&&(o.fromBufferAttribute(G,j),N[X+ee+8]=o.x,N[X+ee+9]=o.y,N[X+ee+10]=o.z,N[X+ee+11]=G.itemSize===4?o.w:1)}}x={count:g,texture:J,size:new ae(M,A)},r.set(h,x),h.addEventListener("dispose",U)}let p=0;for(let S=0;S<d.length;S++)p+=d[S];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let m=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let v=0;v<m;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<m;v++){let b=g[v];b[0]=v,b[1]=d[v]}g.sort(am);for(let v=0;v<8;v++)v<m&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(rm);let x=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let b=a[v],L=b[0],w=b[1];L!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+v)!==x[L]&&h.setAttribute("morphTarget"+v,x[L]),p&&h.getAttribute("morphNormal"+v)!==p[L]&&h.setAttribute("morphNormal"+v,p[L]),s[v]=w,f+=w):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let S=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function lm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Fr=class extends cn{constructor(e,t,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:di,h!==di&&h!==ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===di&&(n=kn),n===void 0&&h===ji&&(n=ui),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Wt,this.minFilter=l!==void 0?l:Wt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qc=new cn,eh=new Fr(1,1);eh.compareFunction=Zc;var th=new Rr,nh=new so,ih=new Ur,hc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hc[s];if(r===void 0&&(r=new Float32Array(s),hc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=uc[e];t===void 0&&(t=new Int32Array(e),uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;pc.set(n),i.uniformMatrix2fv(this.addr,!1,pc),Pt(t,n)}}function pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;fc.set(n),i.uniformMatrix3fv(this.addr,!1,fc),Pt(t,n)}}function mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,n))return;dc.set(n),i.uniformMatrix4fv(this.addr,!1,dc),Pt(t,n)}}function gm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Tm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?eh:Qc;t.setTexture2D(e||r,s)}function wm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nh,s)}function Am(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ih,s)}function Em(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||th,s)}function Cm(i){switch(i){case 5126:return cm;case 35664:return hm;case 35665:return um;case 35666:return dm;case 35674:return fm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return vm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return ym;case 36294:return Mm;case 36295:return bm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Em}}function Rm(i,e){i.uniform1fv(this.addr,e)}function Pm(i,e){let t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function Lm(i,e){let t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function Im(i,e){let t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function Um(i,e){let t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dm(i,e){let t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Nm(i,e){let t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fm(i,e){i.uniform1iv(this.addr,e)}function Om(i,e){i.uniform2iv(this.addr,e)}function Bm(i,e){i.uniform3iv(this.addr,e)}function zm(i,e){i.uniform4iv(this.addr,e)}function km(i,e){i.uniform1uiv(this.addr,e)}function Vm(i,e){i.uniform2uiv(this.addr,e)}function Gm(i,e){i.uniform3uiv(this.addr,e)}function Hm(i,e){i.uniform4uiv(this.addr,e)}function Wm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Qc,r[o])}function Xm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nh,r[o])}function qm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||ih,r[o])}function Ym(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||th,r[o])}function Zm(i){switch(i){case 5126:return Rm;case 35664:return Pm;case 35665:return Lm;case 35666:return Im;case 35674:return Um;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Fm;case 35667:case 35671:return Om;case 35668:case 35672:return Bm;case 35669:case 35673:return zm;case 5125:return km;case 36294:return Vm;case 36295:return Gm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Ym}}var oo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}},lo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zm(t.type)}},co=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wa=/(\w+)(\])?(\[|\.)?/g;function mc(i,e){i.seq.push(e),i.map[e.id]=e}function Jm(i,e,t){let n=i.name,s=n.length;for(Wa.lastIndex=0;;){let r=Wa.exec(n),o=Wa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){mc(t,c===void 0?new oo(a,i,e):new lo(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new co(a),mc(t,u)),t=u}}}var Ji=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Jm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function gc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $m=37297,Km=0;function jm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Qm(i){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(i),n;switch(e===t?n="":e===Tr&&t===Sr?n="LinearDisplayP3ToLinearSRGB":e===Sr&&t===Tr&&(n="LinearSRGBToLinearDisplayP3"),i){case Ln:case Qr:return[n,"LinearTransferOETF"];case Ct:case Go:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function vc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+jm(i.getShaderSource(e),o)}else return s}function eg(i,e){let t=Qm(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function tg(i,e){let t;switch(e){case Oo:t="Linear";break;case Bo:t="Reinhard";break;case zo:t="OptimizedCineon";break;case Fs:t="ACESFilmic";break;case ko:t="AgX";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ng(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(qi).join(`
`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(qi).join(`
`)}function sg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qi(i){return i!==""}function xc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _c(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(i){return i.replace(ag,lg)}var og=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function lg(i,e){let t=nt[e];if(t===void 0){let n=og.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ho(t)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yc(i){return i.replace(cg,hg)}function hg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mc(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ug(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Oc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function dg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ki:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function pg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bc:e="ENVMAP_BLENDING_MULTIPLY";break;case lu:e="ENVMAP_BLENDING_MIX";break;case cu:e="ENVMAP_BLENDING_ADD";break}return e}function mg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function gg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ug(t),c=dg(t),h=fg(t),u=pg(t),d=mg(t),m=t.isWebGL2?"":ng(t),g=ig(t),x=sg(r),p=s.createProgram(),f,S,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qi).join(`
`),f.length>0&&(f+=`
`),S=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(qi).join(`
`),S.length>0&&(S+=`
`)):(f=[Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qi).join(`
`),S=[m,Mc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?nt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,eg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qi).join(`
`)),o=ho(o),o=xc(o,t),o=_c(o,t),a=ho(a),a=xc(a,t),a=_c(a,t),o=yc(o),a=yc(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,S=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let b=v+f+o,L=v+S+a,w=gc(s,s.VERTEX_SHADER,b),E=gc(s,s.FRAGMENT_SHADER,L);s.attachShader(p,w),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function W(J){if(i.debug.checkShaderErrors){let ie=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(w).trim(),F=s.getShaderInfoLog(E).trim(),D=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,w,E);else{let G=vc(s,w,"vertex"),X=vc(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+G+`
`+X)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(U===""||F==="")&&(V=!1);V&&(J.diagnostics={runnable:D,programLog:ie,vertexShader:{log:U,prefix:f},fragmentShader:{log:F,prefix:S}})}s.deleteShader(w),s.deleteShader(E),M=new Ji(s,p),A=rg(s,p)}let M;this.getUniforms=function(){return M===void 0&&W(this),M};let A;this.getAttributes=function(){return A===void 0&&W(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,$m)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Km++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=E,this}var vg=0,uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fo(e),t.set(e,n)),n}},fo=class{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}};function xg(i,e,t,n,s,r,o){let a=new Ss,l=new uo,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return M===0?"uv":`uv${M}`}function p(M,A,N,J,ie){let U=J.fog,F=ie.geometry,D=M.isMeshStandardMaterial?J.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),G=V&&V.mapping===jr?V.image.height:null,X=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ee=j!==void 0?j.length:0,pe=0;F.morphAttributes.position!==void 0&&(pe=1),F.morphAttributes.normal!==void 0&&(pe=2),F.morphAttributes.color!==void 0&&(pe=3);let H,K,_e,Re;if(X){let Dt=yn[X];H=Dt.vertexShader,K=Dt.fragmentShader}else H=M.vertexShader,K=M.fragmentShader,l.update(M),_e=l.getVertexShaderID(M),Re=l.getFragmentShaderID(M);let Te=i.getRenderTarget(),de=ie.isInstancedMesh===!0,oe=ie.isBatchedMesh===!0,me=!!M.map,Se=!!M.matcap,C=!!V,te=!!M.aoMap,q=!!M.lightMap,re=!!M.bumpMap,z=!!M.normalMap,be=!!M.displacementMap,le=!!M.emissiveMap,y=!!M.metalnessMap,_=!!M.roughnessMap,O=M.anisotropy>0,se=M.clearcoat>0,ne=M.iridescence>0,Q=M.sheen>0,Pe=M.transmission>0,ye=O&&!!M.anisotropyMap,Ae=se&&!!M.clearcoatMap,Ie=se&&!!M.clearcoatNormalMap,Xe=se&&!!M.clearcoatRoughnessMap,ce=ne&&!!M.iridescenceMap,tt=ne&&!!M.iridescenceThicknessMap,P=Q&&!!M.sheenColorMap,he=Q&&!!M.sheenRoughnessMap,ve=!!M.specularMap,ue=!!M.specularColorMap,Ue=!!M.specularIntensityMap,et=Pe&&!!M.transmissionMap,ke=Pe&&!!M.thicknessMap,$e=!!M.gradientMap,Me=!!M.alphaMap,I=M.alphaTest>0,fe=!!M.alphaHash,xe=!!M.extensions,Be=!!F.attributes.uv1,De=!!F.attributes.uv2,st=!!F.attributes.uv3,Ze=Wn;return M.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Ze=i.toneMapping),{isWebGL2:h,shaderID:X,shaderType:M.type,shaderName:M.name,vertexShader:H,fragmentShader:K,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:oe,instancing:de,instancingColor:de&&ie.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Ln,map:me,matcap:Se,envMap:C,envMapMode:C&&V.mapping,envMapCubeUVHeight:G,aoMap:te,lightMap:q,bumpMap:re,normalMap:z,displacementMap:d&&be,emissiveMap:le,normalMapObjectSpace:z&&M.normalMapType===Su,normalMapTangentSpace:z&&M.normalMapType===bu,metalnessMap:y,roughnessMap:_,anisotropy:O,anisotropyMap:ye,clearcoat:se,clearcoatMap:Ae,clearcoatNormalMap:Ie,clearcoatRoughnessMap:Xe,iridescence:ne,iridescenceMap:ce,iridescenceThicknessMap:tt,sheen:Q,sheenColorMap:P,sheenRoughnessMap:he,specularMap:ve,specularColorMap:ue,specularIntensityMap:Ue,transmission:Pe,transmissionMap:et,thicknessMap:ke,gradientMap:$e,opaque:M.transparent===!1&&M.blending===Hn,alphaMap:Me,alphaTest:I,alphaHash:fe,combine:M.combine,mapUv:me&&x(M.map.channel),aoMapUv:te&&x(M.aoMap.channel),lightMapUv:q&&x(M.lightMap.channel),bumpMapUv:re&&x(M.bumpMap.channel),normalMapUv:z&&x(M.normalMap.channel),displacementMapUv:be&&x(M.displacementMap.channel),emissiveMapUv:le&&x(M.emissiveMap.channel),metalnessMapUv:y&&x(M.metalnessMap.channel),roughnessMapUv:_&&x(M.roughnessMap.channel),anisotropyMapUv:ye&&x(M.anisotropyMap.channel),clearcoatMapUv:Ae&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:P&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(M.sheenRoughnessMap.channel),specularMapUv:ve&&x(M.specularMap.channel),specularColorMapUv:ue&&x(M.specularColorMap.channel),specularIntensityMapUv:Ue&&x(M.specularIntensityMap.channel),transmissionMapUv:et&&x(M.transmissionMap.channel),thicknessMapUv:ke&&x(M.thicknessMap.channel),alphaMapUv:Me&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(z||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:De,vertexUv3s:st,pointsUvs:ie.isPoints===!0&&!!F.attributes.uv&&(me||Me),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ie.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:pe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,useLegacyLights:i._useLegacyLights,decodeVideoTexture:me&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ut,flipSided:M.side===$t,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:xe&&M.extensions.derivatives===!0,extensionFragDepth:xe&&M.extensions.fragDepth===!0,extensionDrawBuffers:xe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:xe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xe&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function f(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)A.push(N),A.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(S(A,M),v(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function S(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function v(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function b(M){let A=g[M.type],N;if(A){let J=yn[A];N=$n.clone(J.uniforms)}else N=M.uniforms;return N}function L(M,A){let N;for(let J=0,ie=c.length;J<ie;J++){let U=c[J];if(U.cacheKey===A){N=U,++N.usedTimes;break}}return N===void 0&&(N=new gg(i,A,M,r),c.push(N)),N}function w(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),M.destroy()}}function E(M){l.remove(M)}function W(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:b,acquireProgram:L,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:W}}function _g(){let i=new WeakMap;function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function t(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,m,g,x,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),e++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function l(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||yg),n.length>1&&n.sort(d||bc),s.length>1&&s.sort(d||bc)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Mg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sc,i.set(n,[o])):s>=r.length?(o=new Sc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Fe};break;case"SpotLight":t={position:new R,direction:new R,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function Sg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tg=0;function wg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ag(i,e){let t=new bg,n=Sg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,o=new ut,a=new ut;function l(h,u){let d=0,m=0,g=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let x=0,p=0,f=0,S=0,v=0,b=0,L=0,w=0,E=0,W=0,M=0;h.sort(wg);let A=u===!0?Math.PI:1;for(let J=0,ie=h.length;J<ie;J++){let U=h[J],F=U.color,D=U.intensity,V=U.distance,G=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=F.r*D*A,m+=F.g*D*A,g+=F.b*D*A;else if(U.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(U.sh.coefficients[X],D);M++}else if(U.isDirectionalLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity*A),U.castShadow){let j=U.shadow,ee=n.get(U);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,s.directionalShadow[x]=ee,s.directionalShadowMap[x]=G,s.directionalShadowMatrix[x]=U.shadow.matrix,b++}s.directional[x]=X,x++}else if(U.isSpotLight){let X=t.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(F).multiplyScalar(D*A),X.distance=V,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,s.spot[f]=X;let j=U.shadow;if(U.map&&(s.spotLightMap[E]=U.map,E++,j.updateMatrices(U),U.castShadow&&W++),s.spotLightMatrix[f]=j.matrix,U.castShadow){let ee=n.get(U);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,s.spotShadow[f]=ee,s.spotShadowMap[f]=G,w++}f++}else if(U.isRectAreaLight){let X=t.get(U);X.color.copy(F).multiplyScalar(D),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),s.rectArea[S]=X,S++}else if(U.isPointLight){let X=t.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity*A),X.distance=U.distance,X.decay=U.decay,U.castShadow){let j=U.shadow,ee=n.get(U);ee.shadowBias=j.bias,ee.shadowNormalBias=j.normalBias,ee.shadowRadius=j.radius,ee.shadowMapSize=j.mapSize,ee.shadowCameraNear=j.camera.near,ee.shadowCameraFar=j.camera.far,s.pointShadow[p]=ee,s.pointShadowMap[p]=G,s.pointShadowMatrix[p]=U.shadow.matrix,L++}s.point[p]=X,p++}else if(U.isHemisphereLight){let X=t.get(U);X.skyColor.copy(U.color).multiplyScalar(D*A),X.groundColor.copy(U.groundColor).multiplyScalar(D*A),s.hemi[v]=X,v++}}S>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=we.LTC_FLOAT_1,s.rectAreaLTC2=we.LTC_FLOAT_2):(s.rectAreaLTC1=we.LTC_HALF_1,s.rectAreaLTC2=we.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=we.LTC_FLOAT_1,s.rectAreaLTC2=we.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=we.LTC_HALF_1,s.rectAreaLTC2=we.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=g;let N=s.hash;(N.directionalLength!==x||N.pointLength!==p||N.spotLength!==f||N.rectAreaLength!==S||N.hemiLength!==v||N.numDirectionalShadows!==b||N.numPointShadows!==L||N.numSpotShadows!==w||N.numSpotMaps!==E||N.numLightProbes!==M)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=S,s.point.length=p,s.hemi.length=v,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+E-W,s.spotLightMap.length=E,s.numSpotLightShadowsWithMaps=W,s.numLightProbes=M,N.directionalLength=x,N.pointLength=p,N.spotLength=f,N.rectAreaLength=S,N.hemiLength=v,N.numDirectionalShadows=b,N.numPointShadows=L,N.numSpotShadows=w,N.numSpotMaps=E,N.numLightProbes=M,s.version=Tg++)}function c(h,u){let d=0,m=0,g=0,x=0,p=0,f=u.matrixWorldInverse;for(let S=0,v=h.length;S<v;S++){let b=h[S];if(b.isDirectionalLight){let L=s.directional[d];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),d++}else if(b.isSpotLight){let L=s.spot[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let L=s.rectArea[x];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),a.identity(),o.copy(b.matrixWorld),o.premultiply(f),a.extractRotation(o),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let L=s.point[m];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(f),m++}else if(b.isHemisphereLight){let L=s.hemi[p];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(f),p++}}}return{setup:l,setupView:c,state:s}}function Tc(i,e){let t=new Ag(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Eg(i,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new Tc(i,e),t.set(r,[l])):o>=a.length?(l=new Tc(i,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:n,dispose:s}}var po=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mo=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Pg(i,e,t){let n=new Dr,s=new ae,r=new ae,o=new Nt,a=new po({depthPacking:Mu}),l=new mo,c={},h=t.maxTextureSize,u={[qn]:$t,[$t]:qn,[Ut]:Ut},d=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Cg,fragmentShader:Rg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new it;g.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _t(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let f=this.type;this.render=function(w,E,W){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Mn),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let ie=f!==Rn&&this.type===Rn,U=f===Rn&&this.type!==Rn;for(let F=0,D=w.length;F<D;F++){let V=w[F],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();if(s.multiply(X),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,G.mapSize.y=r.y)),G.map===null||ie===!0||U===!0){let ee=this.type!==Rn?{minFilter:Wt,magFilter:Wt}:{};G.map!==null&&G.map.dispose(),G.map=new qt(s.x,s.y,ee),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let j=G.getViewportCount();for(let ee=0;ee<j;ee++){let pe=G.getViewport(ee);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),J.viewport(o),G.updateMatrices(V,ee),n=G.getFrustum(),b(E,W,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===Rn&&S(G,W),G.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(M,A,N)};function S(w,E){let W=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new qt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,W,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,W,m,x,null)}function v(w,E,W,M){let A=null,N=W.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=W.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let J=A.uuid,ie=E.uuid,U=c[J];U===void 0&&(U={},c[J]=U);let F=U[ie];F===void 0&&(F=A.clone(),U[ie]=F,E.addEventListener("dispose",L)),A=F}if(A.visible=E.visible,A.wireframe=E.wireframe,M===Rn?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:u[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,W.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let J=i.properties.get(A);J.light=W}return A}function b(w,E,W,M,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Rn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld);let ie=e.update(w),U=w.material;if(Array.isArray(U)){let F=ie.groups;for(let D=0,V=F.length;D<V;D++){let G=F[D],X=U[G.materialIndex];if(X&&X.visible){let j=v(w,X,M,A);w.onBeforeShadow(i,w,E,W,ie,j,G),i.renderBufferDirect(W,null,ie,j,w,G),w.onAfterShadow(i,w,E,W,ie,j,G)}}}else if(U.visible){let F=v(w,U,M,A);w.onBeforeShadow(i,w,E,W,ie,F,null),i.renderBufferDirect(W,null,ie,F,w,null),w.onAfterShadow(i,w,E,W,ie,F,null)}}let J=w.children;for(let ie=0,U=J.length;ie<U;ie++)b(J[ie],E,W,M,A)}function L(w){w.target.removeEventListener("dispose",L);for(let W in c){let M=c[W],A=w.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function Lg(i,e,t){let n=t.isWebGL2;function s(){let I=!1,fe=new Nt,xe=null,Be=new Nt(0,0,0,0);return{setMask:function(De){xe!==De&&!I&&(i.colorMask(De,De,De,De),xe=De)},setLocked:function(De){I=De},setClear:function(De,st,Ze,At,Dt){Dt===!0&&(De*=At,st*=At,Ze*=At),fe.set(De,st,Ze,At),Be.equals(fe)===!1&&(i.clearColor(De,st,Ze,At),Be.copy(fe))},reset:function(){I=!1,xe=null,Be.set(-1,0,0,0)}}}function r(){let I=!1,fe=null,xe=null,Be=null;return{setTest:function(De){De?oe(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(De){fe!==De&&!I&&(i.depthMask(De),fe=De)},setFunc:function(De){if(xe!==De){switch(De){case tu:i.depthFunc(i.NEVER);break;case nu:i.depthFunc(i.ALWAYS);break;case iu:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case su:i.depthFunc(i.EQUAL);break;case ru:i.depthFunc(i.GEQUAL);break;case au:i.depthFunc(i.GREATER);break;case ou:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=De}},setLocked:function(De){I=De},setClear:function(De){Be!==De&&(i.clearDepth(De),Be=De)},reset:function(){I=!1,fe=null,xe=null,Be=null}}}function o(){let I=!1,fe=null,xe=null,Be=null,De=null,st=null,Ze=null,At=null,Dt=null;return{setTest:function(ft){I||(ft?oe(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(ft){fe!==ft&&!I&&(i.stencilMask(ft),fe=ft)},setFunc:function(ft,St,Bt){(xe!==ft||Be!==St||De!==Bt)&&(i.stencilFunc(ft,St,Bt),xe=ft,Be=St,De=Bt)},setOp:function(ft,St,Bt){(st!==ft||Ze!==St||At!==Bt)&&(i.stencilOp(ft,St,Bt),st=ft,Ze=St,At=Bt)},setLocked:function(ft){I=ft},setClear:function(ft){Dt!==ft&&(i.clearStencil(ft),Dt=ft)},reset:function(){I=!1,fe=null,xe=null,Be=null,De=null,st=null,Ze=null,At=null,Dt=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,x=[],p=null,f=!1,S=null,v=null,b=null,L=null,w=null,E=null,W=null,M=new Fe(0,0,0),A=0,N=!1,J=null,ie=null,U=null,F=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=X>=1):j.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=X>=2);let ee=null,pe={},H=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),_e=new Nt().fromArray(H),Re=new Nt().fromArray(K);function Te(I,fe,xe,Be){let De=new Uint8Array(4),st=i.createTexture();i.bindTexture(I,st),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<xe;Ze++)n&&(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)?i.texImage3D(fe,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(fe+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return st}let de={};de[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(de[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),oe(i.DEPTH_TEST),l.setFunc(_r),le(!1),y(sl),oe(i.CULL_FACE),z(Mn);function oe(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function me(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function Se(I,fe){return m[I]!==fe?(i.bindFramebuffer(I,fe),m[I]=fe,n&&(I===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=fe),I===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=fe)),!0):!1}function C(I,fe){let xe=x,Be=!1;if(I)if(xe=g.get(fe),xe===void 0&&(xe=[],g.set(fe,xe)),I.isWebGLMultipleRenderTargets){let De=I.texture;if(xe.length!==De.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Ze=De.length;st<Ze;st++)xe[st]=i.COLOR_ATTACHMENT0+st;xe.length=De.length,Be=!0}}else xe[0]!==i.COLOR_ATTACHMENT0&&(xe[0]=i.COLOR_ATTACHMENT0,Be=!0);else xe[0]!==i.BACK&&(xe[0]=i.BACK,Be=!0);Be&&(t.isWebGL2?i.drawBuffers(xe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(xe))}function te(I){return p!==I?(i.useProgram(I),p=I,!0):!1}let q={[ci]:i.FUNC_ADD,[kh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};if(n)q[ol]=i.MIN,q[ll]=i.MAX;else{let I=e.get("EXT_blend_minmax");I!==null&&(q[ol]=I.MIN_EXT,q[ll]=I.MAX_EXT)}let re={[Gh]:i.ZERO,[Hh]:i.ONE,[Wh]:i.SRC_COLOR,[Ja]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[$a]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Qh]:i.CONSTANT_ALPHA,[eu]:i.ONE_MINUS_CONSTANT_ALPHA};function z(I,fe,xe,Be,De,st,Ze,At,Dt,ft){if(I===Mn){f===!0&&(me(i.BLEND),f=!1);return}if(f===!1&&(oe(i.BLEND),f=!0),I!==zh){if(I!==S||ft!==N){if((v!==ci||w!==ci)&&(i.blendEquation(i.FUNC_ADD),v=ci,w=ci),ft)switch(I){case Hn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dt:i.blendFunc(i.ONE,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dt:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,L=null,E=null,W=null,M.set(0,0,0),A=0,S=I,N=ft}return}De=De||fe,st=st||xe,Ze=Ze||Be,(fe!==v||De!==w)&&(i.blendEquationSeparate(q[fe],q[De]),v=fe,w=De),(xe!==b||Be!==L||st!==E||Ze!==W)&&(i.blendFuncSeparate(re[xe],re[Be],re[st],re[Ze]),b=xe,L=Be,E=st,W=Ze),(At.equals(M)===!1||Dt!==A)&&(i.blendColor(At.r,At.g,At.b,Dt),M.copy(At),A=Dt),S=I,N=!1}function be(I,fe){I.side===Ut?me(i.CULL_FACE):oe(i.CULL_FACE);let xe=I.side===$t;fe&&(xe=!xe),le(xe),I.blending===Hn&&I.transparent===!1?z(Mn):z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);let Be=I.stencilWrite;c.setTest(Be),Be&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),O(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(I){J!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),J=I)}function y(I){I!==Fh?(oe(i.CULL_FACE),I!==ie&&(I===sl?i.cullFace(i.BACK):I===Oh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),ie=I}function _(I){I!==U&&(G&&i.lineWidth(I),U=I)}function O(I,fe,xe){I?(oe(i.POLYGON_OFFSET_FILL),(F!==fe||D!==xe)&&(i.polygonOffset(fe,xe),F=fe,D=xe)):me(i.POLYGON_OFFSET_FILL)}function se(I){I?oe(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function ne(I){I===void 0&&(I=i.TEXTURE0+V-1),ee!==I&&(i.activeTexture(I),ee=I)}function Q(I,fe,xe){xe===void 0&&(ee===null?xe=i.TEXTURE0+V-1:xe=ee);let Be=pe[xe];Be===void 0&&(Be={type:void 0,texture:void 0},pe[xe]=Be),(Be.type!==I||Be.texture!==fe)&&(ee!==xe&&(i.activeTexture(xe),ee=xe),i.bindTexture(I,fe||de[I]),Be.type=I,Be.texture=fe)}function Pe(){let I=pe[ee];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ye(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ie(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ce(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function P(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ue(I){_e.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),_e.copy(I))}function et(I){Re.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Re.copy(I))}function ke(I,fe){let xe=u.get(fe);xe===void 0&&(xe=new WeakMap,u.set(fe,xe));let Be=xe.get(I);Be===void 0&&(Be=i.getUniformBlockIndex(fe,I.name),xe.set(I,Be))}function $e(I,fe){let Be=u.get(fe).get(I);h.get(fe)!==Be&&(i.uniformBlockBinding(fe,Be,I.__bindingPointIndex),h.set(fe,Be))}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ee=null,pe={},m={},g=new WeakMap,x=[],p=null,f=!1,S=null,v=null,b=null,L=null,w=null,E=null,W=null,M=new Fe(0,0,0),A=0,N=!1,J=null,ie=null,U=null,F=null,D=null,_e.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:oe,disable:me,bindFramebuffer:Se,drawBuffers:C,useProgram:te,setBlending:z,setMaterial:be,setFlipSided:le,setCullFace:y,setLineWidth:_,setPolygonOffset:O,setScissorTest:se,activeTexture:ne,bindTexture:Q,unbindTexture:Pe,compressedTexImage2D:ye,compressedTexImage3D:Ae,texImage2D:ve,texImage3D:ue,updateUBOMapping:ke,uniformBlockBinding:$e,texStorage2D:P,texStorage3D:he,texSubImage2D:Ie,texSubImage3D:Xe,compressedTexSubImage2D:ce,compressedTexSubImage3D:tt,scissor:Ue,viewport:et,reset:Me}}function Ig(i,e,t,n,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,_){return m?new OffscreenCanvas(y,_):bs("canvas")}function x(y,_,O,se){let ne=1;if((y.width>se||y.height>se)&&(ne=se/Math.max(y.width,y.height)),ne<1||_===!0)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap){let Q=_?Ar:Math.floor,Pe=Q(ne*y.width),ye=Q(ne*y.height);u===void 0&&(u=g(Pe,ye));let Ae=O?g(Pe,ye):u;return Ae.width=Pe,Ae.height=ye,Ae.getContext("2d").drawImage(y,0,0,Pe,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+Pe+"x"+ye+")."),Ae}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),y;return y}function p(y){return no(y.width)&&no(y.height)}function f(y){return a?!1:y.wrapS!==gn||y.wrapT!==gn||y.minFilter!==Wt&&y.minFilter!==on}function S(y,_){return y.generateMipmaps&&_&&y.minFilter!==Wt&&y.minFilter!==on}function v(y){i.generateMipmap(y)}function b(y,_,O,se,ne=!1){if(a===!1)return _;if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let Q=_;if(_===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),_===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8)),_===i.RGBA){let Pe=ne?br:ct.getTransfer(se);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=Pe===pt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function L(y,_,O){return S(y,O)===!0||y.isFramebufferTexture&&y.minFilter!==Wt&&y.minFilter!==on?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function w(y){return y===Wt||y===cl||y===ga?i.NEAREST:i.LINEAR}function E(y){let _=y.target;_.removeEventListener("dispose",E),M(_),_.isVideoTexture&&h.delete(_)}function W(y){let _=y.target;_.removeEventListener("dispose",W),N(_)}function M(y){let _=n.get(y);if(_.__webglInit===void 0)return;let O=y.source,se=d.get(O);if(se){let ne=se[_.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&A(y),Object.keys(se).length===0&&d.delete(O)}n.remove(y)}function A(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let O=y.source,se=d.get(O);delete se[_.__cacheKey],o.memory.textures--}function N(y){let _=y.texture,O=n.get(y),se=n.get(_);if(se.__webglTexture!==void 0&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),y.depthTexture&&y.depthTexture.dispose(),y.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(O.__webglFramebuffer[ne]))for(let Q=0;Q<O.__webglFramebuffer[ne].length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[ne][Q]);else i.deleteFramebuffer(O.__webglFramebuffer[ne]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[ne])}else{if(Array.isArray(O.__webglFramebuffer))for(let ne=0;ne<O.__webglFramebuffer.length;ne++)i.deleteFramebuffer(O.__webglFramebuffer[ne]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let ne=0;ne<O.__webglColorRenderbuffer.length;ne++)O.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[ne]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(y.isWebGLMultipleRenderTargets)for(let ne=0,Q=_.length;ne<Q;ne++){let Pe=n.get(_[ne]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(_[ne])}n.remove(_),n.remove(y)}let J=0;function ie(){J=0}function U(){let y=J;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),J+=1,y}function F(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function D(y,_){let O=n.get(y);if(y.isVideoTexture&&be(y),y.isRenderTargetTexture===!1&&y.version>0&&O.__version!==y.version){let se=y.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(O,y,_);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function V(y,_){let O=n.get(y);if(y.version>0&&O.__version!==y.version){_e(O,y,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function G(y,_){let O=n.get(y);if(y.version>0&&O.__version!==y.version){_e(O,y,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function X(y,_){let O=n.get(y);if(y.version>0&&O.__version!==y.version){Re(O,y,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let j={[Qa]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},ee={[Wt]:i.NEAREST,[cl]:i.NEAREST_MIPMAP_NEAREST,[ga]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[uu]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},pe={[Tu]:i.NEVER,[Pu]:i.ALWAYS,[wu]:i.LESS,[Zc]:i.LEQUAL,[Au]:i.EQUAL,[Ru]:i.GEQUAL,[Eu]:i.GREATER,[Cu]:i.NOTEQUAL};function H(y,_,O){if(O?(i.texParameteri(y,i.TEXTURE_WRAP_S,j[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,j[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,j[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ee[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ee[_.minFilter])):(i.texParameteri(y,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(y,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(_.wrapS!==gn||_.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(y,i.TEXTURE_MAG_FILTER,w(_.magFilter)),i.texParameteri(y,i.TEXTURE_MIN_FILTER,w(_.minFilter)),_.minFilter!==Wt&&_.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,pe[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(_.magFilter===Wt||_.minFilter!==ga&&_.minFilter!==ys||_.type===Vn&&e.has("OES_texture_float_linear")===!1||a===!1&&_.type===xn&&e.has("OES_texture_half_float_linear")===!1)return;(_.anisotropy>1||n.get(_).__currentAnisotropy)&&(i.texParameterf(y,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy)}}function K(y,_){let O=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",E));let se=_.source,ne=d.get(se);ne===void 0&&(ne={},d.set(se,ne));let Q=F(_);if(Q!==y.__cacheKey){ne[Q]===void 0&&(ne[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),ne[Q].usedTimes++;let Pe=ne[y.__cacheKey];Pe!==void 0&&(ne[y.__cacheKey].usedTimes--,Pe.usedTimes===0&&A(_)),y.__cacheKey=Q,y.__webglTexture=ne[Q].texture}return O}function _e(y,_,O){let se=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(se=i.TEXTURE_3D);let ne=K(y,_),Q=_.source;t.bindTexture(se,y.__webglTexture,i.TEXTURE0+O);let Pe=n.get(Q);if(Q.version!==Pe.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);let ye=ct.getPrimaries(ct.workingColorSpace),Ae=_.colorSpace===ln?null:ct.getPrimaries(_.colorSpace),Ie=_.colorSpace===ln||ye===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Xe=f(_)&&p(_.image)===!1,ce=x(_.image,Xe,!1,s.maxTextureSize);ce=le(_,ce);let tt=p(ce)||a,P=r.convert(_.format,_.colorSpace),he=r.convert(_.type),ve=b(_.internalFormat,P,he,_.colorSpace,_.isVideoTexture);H(se,_,tt);let ue,Ue=_.mipmaps,et=a&&_.isVideoTexture!==!0&&ve!==qc,ke=Pe.__version===void 0||ne===!0,$e=L(_,ce,tt);if(_.isDepthTexture)ve=i.DEPTH_COMPONENT,a?_.type===Vn?ve=i.DEPTH_COMPONENT32F:_.type===kn?ve=i.DEPTH_COMPONENT24:_.type===ui?ve=i.DEPTH24_STENCIL8:ve=i.DEPTH_COMPONENT16:_.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===di&&ve===i.DEPTH_COMPONENT&&_.type!==Vo&&_.type!==kn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=kn,he=r.convert(_.type)),_.format===ji&&ve===i.DEPTH_COMPONENT&&(ve=i.DEPTH_STENCIL,_.type!==ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=ui,he=r.convert(_.type))),ke&&(et?t.texStorage2D(i.TEXTURE_2D,1,ve,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,ve,ce.width,ce.height,0,P,he,null));else if(_.isDataTexture)if(Ue.length>0&&tt){et&&ke&&t.texStorage2D(i.TEXTURE_2D,$e,ve,Ue[0].width,Ue[0].height);for(let Me=0,I=Ue.length;Me<I;Me++)ue=Ue[Me],et?t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,P,he,ue.data):t.texImage2D(i.TEXTURE_2D,Me,ve,ue.width,ue.height,0,P,he,ue.data);_.generateMipmaps=!1}else et?(ke&&t.texStorage2D(i.TEXTURE_2D,$e,ve,ce.width,ce.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,P,he,ce.data)):t.texImage2D(i.TEXTURE_2D,0,ve,ce.width,ce.height,0,P,he,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){et&&ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,ve,Ue[0].width,Ue[0].height,ce.depth);for(let Me=0,I=Ue.length;Me<I;Me++)ue=Ue[Me],_.format!==vn?P!==null?et?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,ce.depth,P,ue.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ve,ue.width,ue.height,ce.depth,0,ue.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,ce.depth,P,he,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ve,ue.width,ue.height,ce.depth,0,P,he,ue.data)}else{et&&ke&&t.texStorage2D(i.TEXTURE_2D,$e,ve,Ue[0].width,Ue[0].height);for(let Me=0,I=Ue.length;Me<I;Me++)ue=Ue[Me],_.format!==vn?P!==null?et?t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,P,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ve,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(i.TEXTURE_2D,Me,0,0,ue.width,ue.height,P,he,ue.data):t.texImage2D(i.TEXTURE_2D,Me,ve,ue.width,ue.height,0,P,he,ue.data)}else if(_.isDataArrayTexture)et?(ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,$e,ve,ce.width,ce.height,ce.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,P,he,ce.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,ce.width,ce.height,ce.depth,0,P,he,ce.data);else if(_.isData3DTexture)et?(ke&&t.texStorage3D(i.TEXTURE_3D,$e,ve,ce.width,ce.height,ce.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,P,he,ce.data)):t.texImage3D(i.TEXTURE_3D,0,ve,ce.width,ce.height,ce.depth,0,P,he,ce.data);else if(_.isFramebufferTexture){if(ke)if(et)t.texStorage2D(i.TEXTURE_2D,$e,ve,ce.width,ce.height);else{let Me=ce.width,I=ce.height;for(let fe=0;fe<$e;fe++)t.texImage2D(i.TEXTURE_2D,fe,ve,Me,I,0,P,he,null),Me>>=1,I>>=1}}else if(Ue.length>0&&tt){et&&ke&&t.texStorage2D(i.TEXTURE_2D,$e,ve,Ue[0].width,Ue[0].height);for(let Me=0,I=Ue.length;Me<I;Me++)ue=Ue[Me],et?t.texSubImage2D(i.TEXTURE_2D,Me,0,0,P,he,ue):t.texImage2D(i.TEXTURE_2D,Me,ve,P,he,ue);_.generateMipmaps=!1}else et?(ke&&t.texStorage2D(i.TEXTURE_2D,$e,ve,ce.width,ce.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,P,he,ce)):t.texImage2D(i.TEXTURE_2D,0,ve,P,he,ce);S(_,tt)&&v(se),Pe.__version=Q.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Re(y,_,O){if(_.image.length!==6)return;let se=K(y,_),ne=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+O);let Q=n.get(ne);if(ne.version!==Q.__version||se===!0){t.activeTexture(i.TEXTURE0+O);let Pe=ct.getPrimaries(ct.workingColorSpace),ye=_.colorSpace===ln?null:ct.getPrimaries(_.colorSpace),Ae=_.colorSpace===ln||Pe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Ie=_.isCompressedTexture||_.image[0].isCompressedTexture,Xe=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let Me=0;Me<6;Me++)!Ie&&!Xe?ce[Me]=x(_.image[Me],!1,!0,s.maxCubemapSize):ce[Me]=Xe?_.image[Me].image:_.image[Me],ce[Me]=le(_,ce[Me]);let tt=ce[0],P=p(tt)||a,he=r.convert(_.format,_.colorSpace),ve=r.convert(_.type),ue=b(_.internalFormat,he,ve,_.colorSpace),Ue=a&&_.isVideoTexture!==!0,et=Q.__version===void 0||se===!0,ke=L(_,tt,P);H(i.TEXTURE_CUBE_MAP,_,P);let $e;if(Ie){Ue&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ue,tt.width,tt.height);for(let Me=0;Me<6;Me++){$e=ce[Me].mipmaps;for(let I=0;I<$e.length;I++){let fe=$e[I];_.format!==vn?he!==null?Ue?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I,0,0,fe.width,fe.height,he,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I,ue,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I,0,0,fe.width,fe.height,he,ve,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I,ue,fe.width,fe.height,0,he,ve,fe.data)}}}else{$e=_.mipmaps,Ue&&et&&($e.length>0&&ke++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ue,ce[0].width,ce[0].height));for(let Me=0;Me<6;Me++)if(Xe){Ue?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ce[Me].width,ce[Me].height,he,ve,ce[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,ce[Me].width,ce[Me].height,0,he,ve,ce[Me].data);for(let I=0;I<$e.length;I++){let xe=$e[I].image[Me].image;Ue?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I+1,0,0,xe.width,xe.height,he,ve,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I+1,ue,xe.width,xe.height,0,he,ve,xe.data)}}else{Ue?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,he,ve,ce[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,ue,he,ve,ce[Me]);for(let I=0;I<$e.length;I++){let fe=$e[I];Ue?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I+1,0,0,he,ve,fe.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,I+1,ue,he,ve,fe.image[Me])}}}S(_,P)&&v(i.TEXTURE_CUBE_MAP),Q.__version=ne.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function Te(y,_,O,se,ne,Q){let Pe=r.convert(O.format,O.colorSpace),ye=r.convert(O.type),Ae=b(O.internalFormat,Pe,ye,O.colorSpace);if(!n.get(_).__hasExternalTextures){let Xe=Math.max(1,_.width>>Q),ce=Math.max(1,_.height>>Q);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,Q,Ae,Xe,ce,_.depth,0,Pe,ye,null):t.texImage2D(ne,Q,Ae,Xe,ce,0,Pe,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),z(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ne,n.get(O).__webglTexture,0,re(_)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ne,n.get(O).__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(y,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer&&!_.stencilBuffer){let se=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||z(_)){let ne=_.depthTexture;ne&&ne.isDepthTexture&&(ne.type===Vn?se=i.DEPTH_COMPONENT32F:ne.type===kn&&(se=i.DEPTH_COMPONENT24));let Q=re(_);z(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,se,_.width,_.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,se,_.width,_.height)}else i.renderbufferStorage(i.RENDERBUFFER,se,_.width,_.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,y)}else if(_.depthBuffer&&_.stencilBuffer){let se=re(_);O&&z(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,i.DEPTH24_STENCIL8,_.width,_.height):z(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,i.DEPTH24_STENCIL8,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,y)}else{let se=_.isWebGLMultipleRenderTargets===!0?_.texture:[_.texture];for(let ne=0;ne<se.length;ne++){let Q=se[ne],Pe=r.convert(Q.format,Q.colorSpace),ye=r.convert(Q.type),Ae=b(Q.internalFormat,Pe,ye,Q.colorSpace),Ie=re(_);O&&z(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Ae,_.width,_.height):z(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(y,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),D(_.depthTexture,0);let se=n.get(_.depthTexture).__webglTexture,ne=re(_);if(_.depthTexture.format===di)z(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(_.depthTexture.format===ji)z(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function me(y){let _=n.get(y),O=y.isWebGLCubeRenderTarget===!0;if(y.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");oe(_.__webglFramebuffer,y)}else if(O){_.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[se]),_.__webglDepthbuffer[se]=i.createRenderbuffer(),de(_.__webglDepthbuffer[se],y,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=i.createRenderbuffer(),de(_.__webglDepthbuffer,y,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(y,_,O){let se=n.get(y);_!==void 0&&Te(se.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&me(y)}function C(y){let _=y.texture,O=n.get(y),se=n.get(_);y.addEventListener("dispose",W),y.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=_.version,o.memory.textures++);let ne=y.isWebGLCubeRenderTarget===!0,Q=y.isWebGLMultipleRenderTargets===!0,Pe=p(y)||a;if(ne){O.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(a&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[ye]=[];for(let Ae=0;Ae<_.mipmaps.length;Ae++)O.__webglFramebuffer[ye][Ae]=i.createFramebuffer()}else O.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(a&&_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let ye=0;ye<_.mipmaps.length;ye++)O.__webglFramebuffer[ye]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let ye=y.texture;for(let Ae=0,Ie=ye.length;Ae<Ie;Ae++){let Xe=n.get(ye[Ae]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&y.samples>0&&z(y)===!1){let ye=Q?_:[_];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ye.length;Ae++){let Ie=ye[Ae];O.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Ae]);let Xe=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),tt=b(Ie.internalFormat,Xe,ce,Ie.colorSpace,y.isXRRenderTarget===!0),P=re(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,P,tt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,O.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),de(O.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),H(i.TEXTURE_CUBE_MAP,_,Pe);for(let ye=0;ye<6;ye++)if(a&&_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)Te(O.__webglFramebuffer[ye][Ae],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ae);else Te(O.__webglFramebuffer[ye],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);S(_,Pe)&&v(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let ye=y.texture;for(let Ae=0,Ie=ye.length;Ae<Ie;Ae++){let Xe=ye[Ae],ce=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),H(i.TEXTURE_2D,Xe,Pe),Te(O.__webglFramebuffer,y,Xe,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,0),S(Xe,Pe)&&v(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(a?ye=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ye,se.__webglTexture),H(ye,_,Pe),a&&_.mipmaps&&_.mipmaps.length>0)for(let Ae=0;Ae<_.mipmaps.length;Ae++)Te(O.__webglFramebuffer[Ae],y,_,i.COLOR_ATTACHMENT0,ye,Ae);else Te(O.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,ye,0);S(_,Pe)&&v(ye),t.unbindTexture()}y.depthBuffer&&me(y)}function te(y){let _=p(y)||a,O=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let se=0,ne=O.length;se<ne;se++){let Q=O[se];if(S(Q,_)){let Pe=y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ye=n.get(Q).__webglTexture;t.bindTexture(Pe,ye),v(Pe),t.unbindTexture()}}}function q(y){if(a&&y.samples>0&&z(y)===!1){let _=y.isWebGLMultipleRenderTargets?y.texture:[y.texture],O=y.width,se=y.height,ne=i.COLOR_BUFFER_BIT,Q=[],Pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(y),Ae=y.isWebGLMultipleRenderTargets===!0;if(Ae)for(let Ie=0;Ie<_.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ie=0;Ie<_.length;Ie++){Q.push(i.COLOR_ATTACHMENT0+Ie),y.depthBuffer&&Q.push(Pe);let Xe=ye.__ignoreDepthValues!==void 0?ye.__ignoreDepthValues:!1;if(Xe===!1&&(y.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Ae&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ie]),Xe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Pe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Pe])),Ae){let ce=n.get(_[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,O,se,0,0,O,se,ne,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Ie=0;Ie<_.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Ie]);let Xe=n.get(_[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}}function re(y){return Math.min(s.maxSamples,y.samples)}function z(y){let _=n.get(y);return a&&y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function be(y){let _=o.render.frame;h.get(y)!==_&&(h.set(y,_),y.update())}function le(y,_){let O=y.colorSpace,se=y.format,ne=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||y.format===to||O!==Ln&&O!==ln&&(ct.getTransfer(O)===pt?a===!1?e.has("EXT_sRGB")===!0&&se===vn?(y.format=to,y.minFilter=on,y.generateMipmaps=!1):_=Er.sRGBToLinear(_):(se!==vn||ne!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}this.allocateTextureUnit=U,this.resetTextureUnits=ie,this.setTexture2D=D,this.setTexture2DArray=V,this.setTexture3D=G,this.setTextureCube=X,this.rebindTextures=Se,this.setupRenderTarget=C,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=z}function Ug(i,e,t){let n=t.isWebGL2;function s(r,o=ln){let a,l=ct.getTransfer(o);if(r===Xn)return i.UNSIGNED_BYTE;if(r===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===du)return i.BYTE;if(r===fu)return i.SHORT;if(r===Vo)return i.UNSIGNED_SHORT;if(r===kc)return i.INT;if(r===kn)return i.UNSIGNED_INT;if(r===Vn)return i.FLOAT;if(r===xn)return n?i.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===pu)return i.ALPHA;if(r===vn)return i.RGBA;if(r===mu)return i.LUMINANCE;if(r===gu)return i.LUMINANCE_ALPHA;if(r===di)return i.DEPTH_COMPONENT;if(r===ji)return i.DEPTH_STENCIL;if(r===to)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===vu)return i.RED;if(r===Hc)return i.RED_INTEGER;if(r===xu)return i.RG;if(r===Wc)return i.RG_INTEGER;if(r===Xc)return i.RGBA_INTEGER;if(r===va||r===xa||r===_a||r===ya)if(l===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===va)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===va)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_a)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===hl||r===ul||r===dl||r===fl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===hl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ul)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qc)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===pl||r===ml)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===pl)return l===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ml)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===gl||r===vl||r===xl||r===_l||r===yl||r===Ml||r===bl||r===Sl||r===Tl||r===wl||r===Al||r===El||r===Cl||r===Rl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===gl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_l)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ml)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Sl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Al)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===El)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rl)return l===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ma||r===Pl||r===Ll)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Ma)return l===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Pl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ll)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_u||r===Il||r===Ul||r===Dl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ma)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Il)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ul)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ui?n?i.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var go=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dg={type:"move"},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),f=this._getHandJoint(c,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vo=class extends bn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,x=t.getContextAttributes(),p=null,f=null,S=[],v=[],b=new ae,L=null,w=new Xt;w.layers.enable(1),w.viewport=new Nt;let E=new Xt;E.layers.enable(2),E.viewport=new Nt;let W=[w,E],M=new go;M.layers.enable(1),M.layers.enable(2);let A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=S[H];return K===void 0&&(K=new gs,S[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=S[H];return K===void 0&&(K=new gs,S[H]=K),K.getGripSpace()},this.getHand=function(H){let K=S[H];return K===void 0&&(K=new gs,S[H]=K),K.getHandSpace()};function J(H){let K=v.indexOf(H.inputSource);if(K===-1)return;let _e=S[K];_e!==void 0&&(_e.update(H.inputSource,H.frame,c||o),_e.dispatchEvent({type:H.type,data:H.inputSource}))}function ie(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",U);for(let H=0;H<S.length;H++){let K=v[H];K!==null&&(v[H]=null,S[H].disconnect(K))}A=null,N=null,e.setRenderTarget(p),m=null,d=null,u=null,s=null,f=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(b),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new qt(m.framebufferWidth,m.framebufferHeight,{format:vn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let K=null,_e=null,Re=null;x.depth&&(Re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=x.stencil?ji:di,_e=x.stencil?ui:kn);let Te={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new qt(d.textureWidth,d.textureHeight,{format:vn,type:Xn,depthTexture:new Fr(d.textureWidth,d.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let de=e.properties.get(f);de.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(H){for(let K=0;K<H.removed.length;K++){let _e=H.removed[K],Re=v.indexOf(_e);Re>=0&&(v[Re]=null,S[Re].disconnect(_e))}for(let K=0;K<H.added.length;K++){let _e=H.added[K],Re=v.indexOf(_e);if(Re===-1){for(let de=0;de<S.length;de++)if(de>=v.length){v.push(_e),Re=de;break}else if(v[de]===null){v[de]=_e,Re=de;break}if(Re===-1)break}let Te=S[Re];Te&&Te.connect(_e)}}let F=new R,D=new R;function V(H,K,_e){F.setFromMatrixPosition(K.matrixWorld),D.setFromMatrixPosition(_e.matrixWorld);let Re=F.distanceTo(D),Te=K.projectionMatrix.elements,de=_e.projectionMatrix.elements,oe=Te[14]/(Te[10]-1),me=Te[14]/(Te[10]+1),Se=(Te[9]+1)/Te[5],C=(Te[9]-1)/Te[5],te=(Te[8]-1)/Te[0],q=(de[8]+1)/de[0],re=oe*te,z=oe*q,be=Re/(-te+q),le=be*-te;K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(le),H.translateZ(be),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let y=oe+be,_=me+be,O=re-le,se=z+(Re-le),ne=Se*me/_*y,Q=C*me/_*y;H.projectionMatrix.makePerspective(O,se,ne,Q,y,_),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function G(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;M.near=E.near=w.near=H.near,M.far=E.far=w.far=H.far,(A!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,N=M.far);let K=H.parent,_e=M.cameras;G(M,K);for(let Re=0;Re<_e.length;Re++)G(_e[Re],K);_e.length===2?V(M,w,E):M.projectionMatrix.copy(w.projectionMatrix),X(H,M,K)};function X(H,K,_e){_e===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(_e.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Ms*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)};let j=null;function ee(H,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let _e=h.views;m!==null&&(e.setRenderTargetFramebuffer(f,m.framebuffer),e.setRenderTarget(f));let Re=!1;_e.length!==M.cameras.length&&(M.cameras.length=0,Re=!0);for(let Te=0;Te<_e.length;Te++){let de=_e[Te],oe=null;if(m!==null)oe=m.getViewport(de);else{let Se=u.getViewSubImage(d,de);oe=Se.viewport,Te===0&&(e.setRenderTargetTextures(f,Se.colorTexture,d.ignoreDepthValues?void 0:Se.depthStencilTexture),e.setRenderTarget(f))}let me=W[Te];me===void 0&&(me=new Xt,me.layers.enable(Te),me.viewport=new Nt,W[Te]=me),me.matrix.fromArray(de.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(de.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(oe.x,oe.y,oe.width,oe.height),Te===0&&(M.matrix.copy(me.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Re===!0&&M.cameras.push(me)}}for(let _e=0;_e<S.length;_e++){let Re=v[_e],Te=S[_e];Re!==null&&Te!==void 0&&Te.update(Re,K,c||o)}j&&j(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let pe=new jc;pe.setAnimationLoop(ee),this.setAnimationLoop=function(H){j=H},this.dispose=function(){}}};function Ng(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Kc(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,S,v,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,S,v):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$t&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$t&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let S=e.get(f).envMap;if(S&&(p.envMap.value=S,p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let v=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*v,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,S,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*S,p.scale.value=v*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,S){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$t&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let S=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fg(i,e,t,n){let s={},r={},o=[],a=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(S,v){let b=v.program;n.uniformBlockBinding(S,b)}function c(S,v){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",p));let L=v.program;n.updateUBOMapping(S,L);let w=e.render.frame;r[S.id]!==w&&(d(S),r[S.id]=w)}function h(S){let v=u();S.__bindingPointIndex=v;let b=i.createBuffer(),L=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,L,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=s[S.id],b=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let W=Array.isArray(b[w])?b[w]:[b[w]];for(let M=0,A=W.length;M<A;M++){let N=W[M];if(m(N,w,M,L)===!0){let J=N.__offset,ie=Array.isArray(N.value)?N.value:[N.value],U=0;for(let F=0;F<ie.length;F++){let D=ie[F],V=x(D);typeof D=="number"||typeof D=="boolean"?(N.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,J+U,N.__data)):D.isMatrix3?(N.__data[0]=D.elements[0],N.__data[1]=D.elements[1],N.__data[2]=D.elements[2],N.__data[3]=0,N.__data[4]=D.elements[3],N.__data[5]=D.elements[4],N.__data[6]=D.elements[5],N.__data[7]=0,N.__data[8]=D.elements[6],N.__data[9]=D.elements[7],N.__data[10]=D.elements[8],N.__data[11]=0):(D.toArray(N.__data,U),U+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,v,b,L){let w=S.value,E=v+"_"+b;if(L[E]===void 0)return typeof w=="number"||typeof w=="boolean"?L[E]=w:L[E]=w.clone(),!0;{let W=L[E];if(typeof w=="number"||typeof w=="boolean"){if(W!==w)return L[E]=w,!0}else if(W.equals(w)===!1)return W.copy(w),!0}return!1}function g(S){let v=S.uniforms,b=0,L=16;for(let E=0,W=v.length;E<W;E++){let M=Array.isArray(v[E])?v[E]:[v[E]];for(let A=0,N=M.length;A<N;A++){let J=M[A],ie=Array.isArray(J.value)?J.value:[J.value];for(let U=0,F=ie.length;U<F;U++){let D=ie[U],V=x(D),G=b%L;G!==0&&L-G<V.boundary&&(b+=L-G),J.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=b,b+=V.storage}}}let w=b%L;return w>0&&(b+=L-w),S.__size=b,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function p(S){let v=S.target;v.removeEventListener("dispose",p);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ws=class{constructor(e={}){let{canvas:t=Xu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,f=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ct,this._useLegacyLights=!1,this.toneMapping=Wn,this.toneMappingExposure=1;let v=this,b=!1,L=0,w=0,E=null,W=-1,M=null,A=new Nt,N=new Nt,J=null,ie=new Fe(0),U=0,F=t.width,D=t.height,V=1,G=null,X=null,j=new Nt(0,0,F,D),ee=new Nt(0,0,F,D),pe=!1,H=new Dr,K=!1,_e=!1,Re=null,Te=new ut,de=new ae,oe=new R,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Se(){return E===null?V:1}let C=n;function te(T,k){for(let Z=0;Z<T.length;Z++){let $=T[Z],Y=t.getContext($,k);if(Y!==null)return Y}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",I,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),C=te(k,T),C===null)throw te(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let q,re,z,be,le,y,_,O,se,ne,Q,Pe,ye,Ae,Ie,Xe,ce,tt,P,he,ve,ue,Ue,et;function ke(){q=new tm(C),re=new Jp(C,q,e),q.init(re),ue=new Ug(C,q,re),z=new Lg(C,q,re),be=new sm(C),le=new _g,y=new Ig(C,q,z,le,re,ue,be),_=new Kp(v),O=new em(v),se=new ud(C,re),Ue=new Yp(C,q,se,re),ne=new nm(C,se,be,Ue),Q=new lm(C,ne,se,be),P=new om(C,re,y),Xe=new $p(le),Pe=new xg(v,_,O,q,re,Ue,Xe),ye=new Ng(v,le),Ae=new Mg,Ie=new Eg(q,re),tt=new qp(v,_,O,z,Q,d,l),ce=new Pg(v,Q,re),et=new Fg(C,be,re,z),he=new Zp(C,q,be,re),ve=new im(C,q,be,re),be.programs=Pe.programs,v.capabilities=re,v.extensions=q,v.properties=le,v.renderLists=Ae,v.shadowMap=ce,v.state=z,v.info=be}ke();let $e=new vo(v,C);this.xr=$e,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let T=q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(T){T!==void 0&&(V=T,this.setSize(F,D,!1))},this.getSize=function(T){return T.set(F,D)},this.setSize=function(T,k,Z=!0){if($e.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,D=k,t.width=Math.floor(T*V),t.height=Math.floor(k*V),Z===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(F*V,D*V).floor()},this.setDrawingBufferSize=function(T,k,Z){F=T,D=k,V=Z,t.width=Math.floor(T*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,k,Z,$){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,k,Z,$),z.viewport(A.copy(j).multiplyScalar(V).floor())},this.getScissor=function(T){return T.copy(ee)},this.setScissor=function(T,k,Z,$){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,k,Z,$),z.scissor(N.copy(ee).multiplyScalar(V).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){z.setScissorTest(pe=T)},this.setOpaqueSort=function(T){G=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(T=!0,k=!0,Z=!0){let $=0;if(T){let Y=!1;if(E!==null){let Ce=E.texture.format;Y=Ce===Xc||Ce===Wc||Ce===Hc}if(Y){let Ce=E.texture.type,Ne=Ce===Xn||Ce===kn||Ce===Vo||Ce===ui||Ce===Vc||Ce===Gc,Ve=tt.getClearColor(),ze=tt.getClearAlpha(),Ke=Ve.r,Je=Ve.g,Ge=Ve.b;Ne?(m[0]=Ke,m[1]=Je,m[2]=Ge,m[3]=ze,C.clearBufferuiv(C.COLOR,0,m)):(g[0]=Ke,g[1]=Je,g[2]=Ge,g[3]=ze,C.clearBufferiv(C.COLOR,0,g))}else $|=C.COLOR_BUFFER_BIT}k&&($|=C.DEPTH_BUFFER_BIT),Z&&($|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",I,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ae.dispose(),Ie.dispose(),le.dispose(),_.dispose(),O.dispose(),Q.dispose(),Ue.dispose(),et.dispose(),Pe.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Dt),$e.removeEventListener("sessionend",ft),Re&&(Re.dispose(),Re=null),St.stop()};function Me(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=be.autoReset,k=ce.enabled,Z=ce.autoUpdate,$=ce.needsUpdate,Y=ce.type;ke(),be.autoReset=T,ce.enabled=k,ce.autoUpdate=Z,ce.needsUpdate=$,ce.type=Y}function fe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function xe(T){let k=T.target;k.removeEventListener("dispose",xe),Be(k)}function Be(T){De(T),le.remove(T)}function De(T){let k=le.get(T).programs;k!==void 0&&(k.forEach(function(Z){Pe.releaseProgram(Z)}),T.isShaderMaterial&&Pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Z,$,Y,Ce){k===null&&(k=me);let Ne=Y.isMesh&&Y.matrixWorld.determinant()<0,Ve=wi(T,k,Z,$,Y);z.setMaterial($,Ne);let ze=Z.index,Ke=1;if($.wireframe===!0){if(ze=ne.getWireframeAttribute(Z),ze===void 0)return;Ke=2}let Je=Z.drawRange,Ge=Z.attributes.position,ht=Je.start*Ke,zt=(Je.start+Je.count)*Ke;Ce!==null&&(ht=Math.max(ht,Ce.start*Ke),zt=Math.min(zt,(Ce.start+Ce.count)*Ke)),ze!==null?(ht=Math.max(ht,0),zt=Math.min(zt,ze.count)):Ge!=null&&(ht=Math.max(ht,0),zt=Math.min(zt,Ge.count));let Tt=zt-ht;if(Tt<0||Tt===1/0)return;Ue.setup(Y,$,Ve,Z,ze);let un,mt=he;if(ze!==null&&(un=se.get(ze),mt=ve,mt.setIndex(un)),Y.isMesh)$.wireframe===!0?(z.setLineWidth($.wireframeLinewidth*Se()),mt.setMode(C.LINES)):mt.setMode(C.TRIANGLES);else if(Y.isLine){let Ye=$.linewidth;Ye===void 0&&(Ye=1),z.setLineWidth(Ye*Se()),Y.isLineSegments?mt.setMode(C.LINES):Y.isLineLoop?mt.setMode(C.LINE_LOOP):mt.setMode(C.LINE_STRIP)}else Y.isPoints?mt.setMode(C.POINTS):Y.isSprite&&mt.setMode(C.TRIANGLES);if(Y.isBatchedMesh)mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)mt.renderInstances(ht,Tt,Y.count);else if(Z.isInstancedBufferGeometry){let Ye=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ei=Math.min(Z.instanceCount,Ye);mt.renderInstances(ht,Tt,Ei)}else mt.render(ht,Tt)};function st(T,k,Z){T.transparent===!0&&T.side===Ut&&T.forceSinglePass===!1?(T.side=$t,T.needsUpdate=!0,Qn(T,k,Z),T.side=qn,T.needsUpdate=!0,Qn(T,k,Z),T.side=Ut):Qn(T,k,Z)}this.compile=function(T,k,Z=null){Z===null&&(Z=T),p=Ie.get(Z),p.init(),S.push(p),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(v._useLegacyLights);let $=new Set;return T.traverse(function(Y){let Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let Ve=Ce[Ne];st(Ve,Z,Y),$.add(Ve)}else st(Ce,Z,Y),$.add(Ce)}),S.pop(),p=null,$},this.compileAsync=function(T,k,Z=null){let $=this.compile(T,k,Z);return new Promise(Y=>{function Ce(){if($.forEach(function(Ne){le.get(Ne).currentProgram.isReady()&&$.delete(Ne)}),$.size===0){Y(T);return}setTimeout(Ce,10)}q.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let Ze=null;function At(T){Ze&&Ze(T)}function Dt(){St.stop()}function ft(){St.start()}let St=new jc;St.setAnimationLoop(At),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(T){Ze=T,$e.setAnimationLoop(T),T===null?St.stop():St.start()},$e.addEventListener("sessionstart",Dt),$e.addEventListener("sessionend",ft),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&($e.cameraAutoUpdate===!0&&$e.updateCamera(k),k=$e.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,k,E),p=Ie.get(T,S.length),p.init(),S.push(p),Te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),H.setFromProjectionMatrix(Te),_e=this.localClippingEnabled,K=Xe.init(this.clippingPlanes,_e),x=Ae.get(T,f.length),x.init(),f.push(x),Bt(T,k,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(G,X),this.info.render.frame++,K===!0&&Xe.beginShadows();let Z=p.state.shadowsArray;if(ce.render(Z,T,k),K===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(x,T),p.setupLights(v._useLegacyLights),k.isArrayCamera){let $=k.cameras;for(let Y=0,Ce=$.length;Y<Ce;Y++){let Ne=$[Y];bi(x,T,Ne,Ne.viewport)}}else bi(x,T,k);E!==null&&(y.updateMultisampleRenderTarget(E),y.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(v,T,k),Ue.resetDefaultState(),W=-1,M=null,S.pop(),S.length>0?p=S[S.length-1]:p=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function Bt(T,k,Z,$){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||H.intersectsSprite(T)){$&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);let Ne=Q.update(T),Ve=T.material;Ve.visible&&x.push(T,Ne,Ve,Z,oe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||H.intersectsObject(T))){let Ne=Q.update(T),Ve=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),oe.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),oe.copy(Ne.boundingSphere.center)),oe.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){let ze=Ne.groups;for(let Ke=0,Je=ze.length;Ke<Je;Ke++){let Ge=ze[Ke],ht=Ve[Ge.materialIndex];ht&&ht.visible&&x.push(T,Ne,ht,Z,oe.z,Ge)}}else Ve.visible&&x.push(T,Ne,Ve,Z,oe.z,null)}}let Ce=T.children;for(let Ne=0,Ve=Ce.length;Ne<Ve;Ne++)Bt(Ce[Ne],k,Z,$)}function bi(T,k,Z,$){let Y=T.opaque,Ce=T.transmissive,Ne=T.transparent;p.setupLightsView(Z),K===!0&&Xe.setGlobalState(v.clippingPlanes,Z),Ce.length>0&&ma(Y,Ce,k,Z),$&&z.viewport(A.copy($)),Y.length>0&&Si(Y,k,Z),Ce.length>0&&Si(Ce,k,Z),Ne.length>0&&Si(Ne,k,Z),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function ma(T,k,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let Ce=re.isWebGL2;Re===null&&(Re=new qt(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")?xn:Xn,minFilter:ys,samples:Ce?4:0})),v.getDrawingBufferSize(de),Ce?Re.setSize(de.x,de.y):Re.setSize(Ar(de.x),Ar(de.y));let Ne=v.getRenderTarget();v.setRenderTarget(Re),v.getClearColor(ie),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let Ve=v.toneMapping;v.toneMapping=Wn,Si(T,Z,$),y.updateMultisampleRenderTarget(Re),y.updateRenderTargetMipmap(Re);let ze=!1;for(let Ke=0,Je=k.length;Ke<Je;Ke++){let Ge=k[Ke],ht=Ge.object,zt=Ge.geometry,Tt=Ge.material,un=Ge.group;if(Tt.side===Ut&&ht.layers.test($.layers)){let mt=Tt.side;Tt.side=$t,Tt.needsUpdate=!0,ks(ht,Z,$,zt,Tt,un),Tt.side=mt,Tt.needsUpdate=!0,ze=!0}}ze===!0&&(y.updateMultisampleRenderTarget(Re),y.updateRenderTargetMipmap(Re)),v.setRenderTarget(Ne),v.setClearColor(ie,U),v.toneMapping=Ve}function Si(T,k,Z){let $=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Ce=T.length;Y<Ce;Y++){let Ne=T[Y],Ve=Ne.object,ze=Ne.geometry,Ke=$===null?Ne.material:$,Je=Ne.group;Ve.layers.test(Z.layers)&&ks(Ve,k,Z,ze,Ke,Je)}}function ks(T,k,Z,$,Y,Ce){T.onBeforeRender(v,k,Z,$,Y,Ce),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(v,k,Z,$,T,Ce),Y.transparent===!0&&Y.side===Ut&&Y.forceSinglePass===!1?(Y.side=$t,Y.needsUpdate=!0,v.renderBufferDirect(Z,k,$,Y,T,Ce),Y.side=qn,Y.needsUpdate=!0,v.renderBufferDirect(Z,k,$,Y,T,Ce),Y.side=Ut):v.renderBufferDirect(Z,k,$,Y,T,Ce),T.onAfterRender(v,k,Z,$,Y,Ce)}function Qn(T,k,Z){k.isScene!==!0&&(k=me);let $=le.get(T),Y=p.state.lights,Ce=p.state.shadowsArray,Ne=Y.state.version,Ve=Pe.getParameters(T,Y.state,Ce,k,Z),ze=Pe.getProgramCacheKey(Ve),Ke=$.programs;$.environment=T.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(T.isMeshStandardMaterial?O:_).get(T.envMap||$.environment),Ke===void 0&&(T.addEventListener("dispose",xe),Ke=new Map,$.programs=Ke);let Je=Ke.get(ze);if(Je!==void 0){if($.currentProgram===Je&&$.lightsStateVersion===Ne)return Ti(T,Ve),Je}else Ve.uniforms=Pe.getUniforms(T),T.onBuild(Z,Ve,v),T.onBeforeCompile(Ve,v),Je=Pe.acquireProgram(Ve,ze),Ke.set(ze,Je),$.uniforms=Ve.uniforms;let Ge=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=Xe.uniform),Ti(T,Ve),$.needsLights=Ai(T),$.lightsStateVersion=Ne,$.needsLights&&(Ge.ambientLightColor.value=Y.state.ambient,Ge.lightProbe.value=Y.state.probe,Ge.directionalLights.value=Y.state.directional,Ge.directionalLightShadows.value=Y.state.directionalShadow,Ge.spotLights.value=Y.state.spot,Ge.spotLightShadows.value=Y.state.spotShadow,Ge.rectAreaLights.value=Y.state.rectArea,Ge.ltc_1.value=Y.state.rectAreaLTC1,Ge.ltc_2.value=Y.state.rectAreaLTC2,Ge.pointLights.value=Y.state.point,Ge.pointLightShadows.value=Y.state.pointShadow,Ge.hemisphereLights.value=Y.state.hemi,Ge.directionalShadowMap.value=Y.state.directionalShadowMap,Ge.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ge.spotShadowMap.value=Y.state.spotShadowMap,Ge.spotLightMatrix.value=Y.state.spotLightMatrix,Ge.spotLightMap.value=Y.state.spotLightMap,Ge.pointShadowMap.value=Y.state.pointShadowMap,Ge.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Je,$.uniformsList=null,Je}function as(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Ji.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ti(T,k){let Z=le.get(T);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function wi(T,k,Z,$,Y){k.isScene!==!0&&(k=me),y.resetTextureUnits();let Ce=k.fog,Ne=$.isMeshStandardMaterial?k.environment:null,Ve=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ln,ze=($.isMeshStandardMaterial?O:_).get($.envMap||Ne),Ke=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Je=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!Z.morphAttributes.position,ht=!!Z.morphAttributes.normal,zt=!!Z.morphAttributes.color,Tt=Wn;$.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Tt=v.toneMapping);let un=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,mt=un!==void 0?un.length:0,Ye=le.get($),Ei=p.state.lights;if(K===!0&&(_e===!0||T!==M)){let We=T===M&&$.id===W;Xe.setState($,T,We)}let B=!1;$.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ei.state.version||Ye.outputColorSpace!==Ve||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Ye.envMap!==ze||$.fog===!0&&Ye.fog!==Ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Xe.numPlanes||Ye.numIntersection!==Xe.numIntersection)||Ye.vertexAlphas!==Ke||Ye.vertexTangents!==Je||Ye.morphTargets!==Ge||Ye.morphNormals!==ht||Ye.morphColors!==zt||Ye.toneMapping!==Tt||re.isWebGL2===!0&&Ye.morphTargetsCount!==mt)&&(B=!0):(B=!0,Ye.__version=$.version);let ge=Ye.currentProgram;B===!0&&(ge=Qn($,k,Y));let qe=!1,Le=!1,Oe=!1,He=ge.getUniforms(),ot=Ye.uniforms;if(z.useProgram(ge.program)&&(qe=!0,Le=!0,Oe=!0),$.id!==W&&(W=$.id,Le=!0),qe||M!==T){He.setValue(C,"projectionMatrix",T.projectionMatrix),He.setValue(C,"viewMatrix",T.matrixWorldInverse);let We=He.map.cameraPosition;We!==void 0&&We.setValue(C,oe.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&He.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&He.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Le=!0,Oe=!0)}if(Y.isSkinnedMesh){He.setOptional(C,Y,"bindMatrix"),He.setOptional(C,Y,"bindMatrixInverse");let We=Y.skeleton;We&&(re.floatVertexTextures?(We.boneTexture===null&&We.computeBoneTexture(),He.setValue(C,"boneTexture",We.boneTexture,y)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(He.setOptional(C,Y,"batchingTexture"),He.setValue(C,"batchingTexture",Y._matricesTexture,y));let gt=Z.morphAttributes;if((gt.position!==void 0||gt.normal!==void 0||gt.color!==void 0&&re.isWebGL2===!0)&&P.update(Y,Z,ge),(Le||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,He.setValue(C,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(ot.envMap.value=ze,ot.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),Le&&(He.setValue(C,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&ei(ot,Oe),Ce&&$.fog===!0&&ye.refreshFogUniforms(ot,Ce),ye.refreshMaterialUniforms(ot,$,V,D,Re),Ji.upload(C,as(Ye),ot,y)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ji.upload(C,as(Ye),ot,y),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&He.setValue(C,"center",Y.center),He.setValue(C,"modelViewMatrix",Y.modelViewMatrix),He.setValue(C,"normalMatrix",Y.normalMatrix),He.setValue(C,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let We=$.uniformsGroups;for(let lt=0,Jt=We.length;lt<Jt;lt++)if(re.isWebGL2){let Kt=We[lt];et.update(Kt,ge),et.bind(Kt,ge)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ge}function ei(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function Ai(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,k,Z){le.get(T.texture).__webglTexture=k,le.get(T.depthTexture).__webglTexture=Z;let $=le.get(T);$.__hasExternalTextures=!0,$.__hasExternalTextures&&($.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,k){let Z=le.get(T);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Z=0){E=T,L=k,w=Z;let $=!0,Y=null,Ce=!1,Ne=!1;if(T){let ze=le.get(T);ze.__useDefaultFramebuffer!==void 0?(z.bindFramebuffer(C.FRAMEBUFFER,null),$=!1):ze.__webglFramebuffer===void 0?y.setupRenderTarget(T):ze.__hasExternalTextures&&y.rebindTextures(T,le.get(T.texture).__webglTexture,le.get(T.depthTexture).__webglTexture);let Ke=T.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ne=!0);let Je=le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Je[k])?Y=Je[k][Z]:Y=Je[k],Ce=!0):re.isWebGL2&&T.samples>0&&y.useMultisampledRTT(T)===!1?Y=le.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[Z]:Y=Je,A.copy(T.viewport),N.copy(T.scissor),J=T.scissorTest}else A.copy(j).multiplyScalar(V).floor(),N.copy(ee).multiplyScalar(V).floor(),J=pe;if(z.bindFramebuffer(C.FRAMEBUFFER,Y)&&re.drawBuffers&&$&&z.drawBuffers(T,Y),z.viewport(A),z.scissor(N),z.setScissorTest(J),Ce){let ze=le.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,ze.__webglTexture,Z)}else if(Ne){let ze=le.get(T.texture),Ke=k||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.__webglTexture,Z||0,Ke)}W=-1},this.readRenderTargetPixels=function(T,k,Z,$,Y,Ce,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ve=Ve[Ne]),Ve){z.bindFramebuffer(C.FRAMEBUFFER,Ve);try{let ze=T.texture,Ke=ze.format,Je=ze.type;if(Ke!==vn&&ue.convert(Ke)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ge=Je===xn&&(q.has("EXT_color_buffer_half_float")||re.isWebGL2&&q.has("EXT_color_buffer_float"));if(Je!==Xn&&ue.convert(Je)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===Vn&&(re.isWebGL2||q.has("OES_texture_float")||q.has("WEBGL_color_buffer_float")))&&!Ge){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-$&&Z>=0&&Z<=T.height-Y&&C.readPixels(k,Z,$,Y,ue.convert(Ke),ue.convert(Je),Ce)}finally{let ze=E!==null?le.get(E).__webglFramebuffer:null;z.bindFramebuffer(C.FRAMEBUFFER,ze)}}},this.copyFramebufferToTexture=function(T,k,Z=0){let $=Math.pow(2,-Z),Y=Math.floor(k.image.width*$),Ce=Math.floor(k.image.height*$);y.setTexture2D(k,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,T.x,T.y,Y,Ce),z.unbindTexture()},this.copyTextureToTexture=function(T,k,Z,$=0){let Y=k.image.width,Ce=k.image.height,Ne=ue.convert(Z.format),Ve=ue.convert(Z.type);y.setTexture2D(Z,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,Z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,Z.unpackAlignment),k.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,$,T.x,T.y,Y,Ce,Ne,Ve,k.image.data):k.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,$,T.x,T.y,k.mipmaps[0].width,k.mipmaps[0].height,Ne,k.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,$,T.x,T.y,Ne,Ve,k.image),$===0&&Z.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),z.unbindTexture()},this.copyTextureToTexture3D=function(T,k,Z,$,Y=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ce=T.max.x-T.min.x+1,Ne=T.max.y-T.min.y+1,Ve=T.max.z-T.min.z+1,ze=ue.convert($.format),Ke=ue.convert($.type),Je;if($.isData3DTexture)y.setTexture3D($,0),Je=C.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)y.setTexture2DArray($,0),Je=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,$.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,$.unpackAlignment);let Ge=C.getParameter(C.UNPACK_ROW_LENGTH),ht=C.getParameter(C.UNPACK_IMAGE_HEIGHT),zt=C.getParameter(C.UNPACK_SKIP_PIXELS),Tt=C.getParameter(C.UNPACK_SKIP_ROWS),un=C.getParameter(C.UNPACK_SKIP_IMAGES),mt=Z.isCompressedTexture?Z.mipmaps[Y]:Z.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,T.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,T.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,T.min.z),Z.isDataTexture||Z.isData3DTexture?C.texSubImage3D(Je,Y,k.x,k.y,k.z,Ce,Ne,Ve,ze,Ke,mt.data):Z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(Je,Y,k.x,k.y,k.z,Ce,Ne,Ve,ze,mt.data)):C.texSubImage3D(Je,Y,k.x,k.y,k.z,Ce,Ne,Ve,ze,Ke,mt),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ge),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht),C.pixelStorei(C.UNPACK_SKIP_PIXELS,zt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Tt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,un),Y===0&&$.generateMipmaps&&C.generateMipmap(Je),z.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?y.setTextureCube(T,0):T.isData3DTexture?y.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?y.setTexture2DArray(T,0):y.setTexture2D(T,0),z.unbindTexture()},this.resetState=function(){L=0,w=0,E=null,z.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Go?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===Qr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ct?fi:Yc}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===fi?Ct:Ln}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},xo=class extends ws{};xo.prototype.isWebGL1Renderer=!0;var Or=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var As=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wc=new R,Ac=new R,Ec=new ut,Xa=new Yn,dr=new pi,Br=class extends sn{constructor(e=new it,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wc.fromBufferAttribute(t,s-1),Ac.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wc.distanceTo(Ac);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,e.ray.intersectsSphere(dr)===!1)return;Ec.copy(s).invert(),Xa.copy(e.ray).applyMatrix4(Ec);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new R,h=new R,u=new R,d=new R,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let f=Math.max(0,o.start),S=Math.min(g.count,o.start+o.count);for(let v=f,b=S-1;v<b;v+=m){let L=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(p,L),h.fromBufferAttribute(p,w),Xa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let W=e.ray.origin.distanceTo(d);W<e.near||W>e.far||t.push({distance:W,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,o.start),S=Math.min(p.count,o.start+o.count);for(let v=f,b=S-1;v<b;v+=m){if(c.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),Xa.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:u.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};var Es=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cc=new ut,_o=new Yn,fr=new pi,pr=new R,yt=class extends sn{constructor(e=new it,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(s),fr.radius+=r,e.ray.intersectsSphere(fr)===!1)return;Cc.copy(s).invert(),_o.copy(e.ray).applyMatrix4(Cc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=d,x=m;g<x;g++){let p=c.getX(g);pr.fromBufferAttribute(u,p),Rc(pr,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m;g<x;g++)pr.fromBufferAttribute(u,g),Rc(pr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Rc(i,e,t,n,s,r,o){let a=_o.distanceSqToPoint(i);if(a<t){let l=new R;_o.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,s=[],r=[],o=[],a=new R,l=new ut;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(It(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(It(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cs=class extends hn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends Cs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xo(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var mr=new R,qa=new Xo,Ya=new Xo,Za=new Xo,mi=class extends hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),c=mr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),qa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,p),Ya.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,p),Za.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Ya.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Za.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(qa.calc(l),Ya.calc(l),Za.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pc(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Og(i,e){let t=1-i;return t*t*e}function Bg(i,e){return 2*(1-i)*i*e}function zg(i,e){return i*i*e}function vs(i,e,t,n){return Og(i,e)+Bg(i,t)+zg(i,n)}function kg(i,e){let t=1-i;return t*t*t*e}function Vg(i,e){let t=1-i;return 3*t*t*i*e}function Gg(i,e){return 3*(1-i)*i*i*e}function Hg(i,e){return i*i*i*e}function xs(i,e,t,n,s){return kg(i,e)+Vg(i,t)+Gg(i,n)+Hg(i,s)}var zr=class extends hn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xs(e,s.x,r.x,o.x,a.x),xs(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mo=class extends hn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xs(e,s.x,r.x,o.x,a.x),xs(e,s.y,r.y,o.y,a.y),xs(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends hn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends hn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends hn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(vs(e,s.x,r.x,o.x),vs(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends hn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(vs(e,s.x,r.x,o.x),vs(e,s.y,r.y,o.y),vs(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Pc(a,l.x,c.x,h.x,u.x),Pc(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Wr=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:mi,CubicBezierCurve:zr,CubicBezierCurve3:Mo,EllipseCurve:Cs,LineCurve:kr,LineCurve3:bo,QuadraticBezierCurve:Vr,QuadraticBezierCurve3:Gr,SplineCurve:Hr}),So=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wr[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Wr[s.type]().fromJSON(s))}return this}},Xr=class extends So{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new kr(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Vr(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new zr(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Cs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ts=class extends Xr{constructor(e){super(e),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xr().fromJSON(s))}return this}},Wg={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sh(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,m;if(n&&(r=Jg(i,e,r,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Rs(r,o,t,a,l,m,0),o}};function sh(i,e,t,n,s){let r,o;if(s===a0(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Lc(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Lc(r,i[r],i[r+1],o);return o&&ta(o,o.next)&&(Ls(o),o=o.next),o}function gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ta(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Ls(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rs(i,e,t,n,s,r,o){if(!i)return;!o&&r&&e0(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?qg(i,n,s,r):Xg(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ls(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Yg(gi(i),e,t),Rs(i,e,t,n,s,r,2)):o===2&&Zg(i,e,t,n,s,r):Rs(gi(i),e,t,n,s,r,1);break}}}function Xg(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&Yi(s,a,r,l,o,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Mt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,f=To(m,g,e,t,n),S=To(x,p,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=f&&b&&b.z<=S;){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Yi(a,h,l,u,c,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=m&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Yi(a,h,l,u,c,d,b.x,b.y)&&Mt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=f;){if(v.x>=m&&v.x<=x&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Yi(a,h,l,u,c,d,v.x,v.y)&&Mt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=S;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Yi(a,h,l,u,c,d,b.x,b.y)&&Mt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Yg(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ta(s,r)&&rh(s,n,n.next,r)&&Ps(s,r)&&Ps(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ls(n),Ls(n.next),n=i=r),n=n.next}while(n!==i);return gi(n)}function Zg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&i0(o,a)){let l=ah(o,a);o=gi(o,o.next),l=gi(l,l.next),Rs(o,e,t,n,s,r,0),Rs(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jg(i,e,t,n){let s=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=sh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(n0(c));for(s.sort($g),r=0;r<s.length;r++)t=Kg(s[r],t);return t}function $g(i,e){return i.x-e.x}function Kg(i,e){let t=jg(i,e);if(!t)return e;let n=ah(t,i);return gi(n,n.next),gi(t,t.next)}function jg(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Yi(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),Ps(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Qg(s,t)))&&(s=t,h=u)),t=t.next;while(t!==a);return s}function Qg(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function e0(i,e,t,n){let s=i;do s.z===0&&(s.z=To(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,t0(s)}function t0(i){let e,t,n,s,r,o,a,l,c=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,c*=2}while(o>1);return i}function To(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function n0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yi(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function i0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!s0(i,e)&&(Ps(i,e)&&Ps(e,i)&&r0(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||ta(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ta(i,e){return i.x===e.x&&i.y===e.y}function rh(i,e,t,n){let s=vr(Mt(i,e,t)),r=vr(Mt(i,e,n)),o=vr(Mt(t,n,i)),a=vr(Mt(t,n,e));return!!(s!==r&&o!==a||s===0&&gr(i,t,e)||r===0&&gr(i,n,e)||o===0&&gr(t,i,n)||a===0&&gr(t,e,n))}function gr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vr(i){return i>0?1:i<0?-1:0}function s0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ps(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function r0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ah(i,e){let t=new wo(i.i,i.x,i.y),n=new wo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lc(i,e,t,n){let s=new wo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ls(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wo(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function a0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var _s=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ic(e),Uc(n,e);let o=e.length;t.forEach(Ic);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Uc(n,t[l]);let a=Wg.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ic(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Is=class i extends it{constructor(e=new ts([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:o0,v,b=!1,L,w,E,W;f&&(v=f.getSpacedPoints(h),b=!0,d=!1,L=f.computeFrenetFrames(h,!1),w=new R,E=new R,W=new R),d||(p=0,m=0,g=0,x=0);let M=a.extractPoints(c),A=M.shape,N=M.holes;if(!_s.isClockWise(A)){A=A.reverse();for(let C=0,te=N.length;C<te;C++){let q=N[C];_s.isClockWise(q)&&(N[C]=q.reverse())}}let ie=_s.triangulateShape(A,N),U=A;for(let C=0,te=N.length;C<te;C++){let q=N[C];A=A.concat(q)}function F(C,te,q){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(te,q)}let D=A.length,V=ie.length;function G(C,te,q){let re,z,be,le=C.x-te.x,y=C.y-te.y,_=q.x-C.x,O=q.y-C.y,se=le*le+y*y,ne=le*O-y*_;if(Math.abs(ne)>Number.EPSILON){let Q=Math.sqrt(se),Pe=Math.sqrt(_*_+O*O),ye=te.x-y/Q,Ae=te.y+le/Q,Ie=q.x-O/Pe,Xe=q.y+_/Pe,ce=((Ie-ye)*O-(Xe-Ae)*_)/(le*O-y*_);re=ye+le*ce-C.x,z=Ae+y*ce-C.y;let tt=re*re+z*z;if(tt<=2)return new ae(re,z);be=Math.sqrt(tt/2)}else{let Q=!1;le>Number.EPSILON?_>Number.EPSILON&&(Q=!0):le<-Number.EPSILON?_<-Number.EPSILON&&(Q=!0):Math.sign(y)===Math.sign(O)&&(Q=!0),Q?(re=-y,z=le,be=Math.sqrt(se)):(re=le,z=y,be=Math.sqrt(se/2))}return new ae(re/be,z/be)}let X=[];for(let C=0,te=U.length,q=te-1,re=C+1;C<te;C++,q++,re++)q===te&&(q=0),re===te&&(re=0),X[C]=G(U[C],U[q],U[re]);let j=[],ee,pe=X.concat();for(let C=0,te=N.length;C<te;C++){let q=N[C];ee=[];for(let re=0,z=q.length,be=z-1,le=re+1;re<z;re++,be++,le++)be===z&&(be=0),le===z&&(le=0),ee[re]=G(q[re],q[be],q[le]);j.push(ee),pe=pe.concat(ee)}for(let C=0;C<p;C++){let te=C/p,q=m*Math.cos(te*Math.PI/2),re=g*Math.sin(te*Math.PI/2)+x;for(let z=0,be=U.length;z<be;z++){let le=F(U[z],X[z],re);Te(le.x,le.y,-q)}for(let z=0,be=N.length;z<be;z++){let le=N[z];ee=j[z];for(let y=0,_=le.length;y<_;y++){let O=F(le[y],ee[y],re);Te(O.x,O.y,-q)}}}let H=g+x;for(let C=0;C<D;C++){let te=d?F(A[C],pe[C],H):A[C];b?(E.copy(L.normals[0]).multiplyScalar(te.x),w.copy(L.binormals[0]).multiplyScalar(te.y),W.copy(v[0]).add(E).add(w),Te(W.x,W.y,W.z)):Te(te.x,te.y,0)}for(let C=1;C<=h;C++)for(let te=0;te<D;te++){let q=d?F(A[te],pe[te],H):A[te];b?(E.copy(L.normals[C]).multiplyScalar(q.x),w.copy(L.binormals[C]).multiplyScalar(q.y),W.copy(v[C]).add(E).add(w),Te(W.x,W.y,W.z)):Te(q.x,q.y,u/h*C)}for(let C=p-1;C>=0;C--){let te=C/p,q=m*Math.cos(te*Math.PI/2),re=g*Math.sin(te*Math.PI/2)+x;for(let z=0,be=U.length;z<be;z++){let le=F(U[z],X[z],re);Te(le.x,le.y,u+q)}for(let z=0,be=N.length;z<be;z++){let le=N[z];ee=j[z];for(let y=0,_=le.length;y<_;y++){let O=F(le[y],ee[y],re);b?Te(O.x,O.y+v[h-1].y,v[h-1].x+q):Te(O.x,O.y,u+q)}}}K(),_e();function K(){let C=s.length/3;if(d){let te=0,q=D*te;for(let re=0;re<V;re++){let z=ie[re];de(z[2]+q,z[1]+q,z[0]+q)}te=h+p*2,q=D*te;for(let re=0;re<V;re++){let z=ie[re];de(z[0]+q,z[1]+q,z[2]+q)}}else{for(let te=0;te<V;te++){let q=ie[te];de(q[2],q[1],q[0])}for(let te=0;te<V;te++){let q=ie[te];de(q[0]+D*h,q[1]+D*h,q[2]+D*h)}}n.addGroup(C,s.length/3-C,0)}function _e(){let C=s.length/3,te=0;Re(U,te),te+=U.length;for(let q=0,re=N.length;q<re;q++){let z=N[q];Re(z,te),te+=z.length}n.addGroup(C,s.length/3-C,1)}function Re(C,te){let q=C.length;for(;--q>=0;){let re=q,z=q-1;z<0&&(z=C.length-1);for(let be=0,le=h+p*2;be<le;be++){let y=D*be,_=D*(be+1),O=te+re+y,se=te+z+y,ne=te+z+_,Q=te+re+_;oe(O,se,ne,Q)}}}function Te(C,te,q){l.push(C),l.push(te),l.push(q)}function de(C,te,q){me(C),me(te),me(q);let re=s.length/3,z=S.generateTopUV(n,s,re-3,re-2,re-1);Se(z[0]),Se(z[1]),Se(z[2])}function oe(C,te,q,re){me(C),me(te),me(re),me(te),me(q),me(re);let z=s.length/3,be=S.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);Se(be[0]),Se(be[1]),Se(be[3]),Se(be[1]),Se(be[2]),Se(be[3])}function me(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Se(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return l0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Wr[s.type]().fromJSON(s)),new i(n,e.options)}},o0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],f=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-u),new ae(d,1-g),new ae(x,1-f)]:[new ae(a,1-l),new ae(h,1-u),new ae(m,1-g),new ae(p,1-f)]}};function l0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qr=class i extends it{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,d=new R,m=[],g=[],x=[],p=[];for(let f=0;f<=n;f++){let S=[],v=f/n,b=0;f===0&&o===0?b=.5/t:f===n&&l===Math.PI&&(b=-.5/t);for(let L=0;L<=t;L++){let w=L/t;u.x=-e*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+w*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(w+b,1-v),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let v=h[f][S+1],b=h[f][S],L=h[f+1][S],w=h[f+1][S+1];(f!==0||o>0)&&m.push(v,b,w),(f!==n-1||l<Math.PI)&&m.push(b,L,w)}this.setIndex(m),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(x,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yr=class i extends it{constructor(e=new Gr(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new ae,h=new R,u=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(m,2));function x(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),S(),f()}function p(v){h=e.getPointAt(v/t,h);let b=o.normals[v],L=o.binormals[v];for(let w=0;w<=s;w++){let E=w/s*Math.PI*2,W=Math.sin(E),M=-Math.cos(E);l.x=M*b.x+W*L.x,l.y=M*b.y+W*L.y,l.z=M*b.z+W*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let b=1;b<=s;b++){let L=(s+1)*(v-1)+(b-1),w=(s+1)*v+(b-1),E=(s+1)*v+b,W=(s+1)*(v-1)+b;g.push(L,w,W),g.push(w,E,W)}}function S(){for(let v=0;v<=t;v++)for(let b=0;b<=s;b++)c.x=v/t,c.y=b/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Wr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Zr=class extends Qe{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};function xr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ao=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,a=2*t-n;break;case Ol:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fl:o=e,l=2*n-t;break;case Ol:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,S=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,b=m*p-m*x;for(let L=0;L!==a;++L)r[L]=f*o[h+L]+S*o[c+L]+v*o[l+L]+b*o[u+L];return r}},Eo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Co=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case yr:t=this.InterpolantFactoryMethodDiscrete;break;case Mr:t=this.InterpolantFactoryMethodLinear;break;case ba:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yr;case this.InterpolantFactoryMethodLinear:return Mr;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&c0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ba,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Mr;var vi=class extends _n{};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=yr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends _n{};Ro.prototype.ValueTypeName="color";var Po=class extends _n{};Po.prototype.ValueTypeName="number";var Lo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)nn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Us=class extends _n{InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.DefaultInterpolation=Mr;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends _n{};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=yr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Io=class extends _n{};Io.prototype.ValueTypeName="vector";var Dc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Uo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},h0=new Uo,Ds=class{constructor(e){this.manager=e!==void 0?e:h0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ds.DEFAULT_MATERIAL_NAME="__DEFAULT";var Do=class extends Ds{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Dc.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=bs("img");function l(){h(),Dc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Jr=class extends Ds{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new Do(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var $r=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Nc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Nc(){return(typeof performance>"u"?Date:performance).now()}var qo="\\[\\]\\.:\\/",u0=new RegExp("["+qo+"]","g"),Yo="[^"+qo+"]",d0="[^"+qo.replace("\\.","")+"]",f0=/((?:WC+[\/:])*)/.source.replace("WC",Yo),p0=/(WCOD+)?/.source.replace("WCOD",d0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yo),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yo),v0=new RegExp("^"+f0+p0+m0+g0+"$"),x0=["material","materials","bones","map"],No=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=No;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N0=new Float32Array(1);var Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Yn(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Fo(e,this,n,t),n.sort(Fc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Fo(e[s],this,n,t);return n.sort(Fc),n}};function Fc(i,e){return i.distance-e.distance}function Fo(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Fo(s[r],e,t,!0)}}var Ns=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(It(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var oh={type:"change"},Zo={type:"start"},lh={type:"end"},na=new Yn,ch=new mn,_0=Math.cos(70*je.DEG2RAD),ia=class extends bn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(P){P.addEventListener("keydown",Q),this._domElementKeyEvents=P},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Q),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(oh),n.update(),r=s.NONE},this.update=(function(){let P=new R,he=new nn().setFromUnitVectors(e.up,new R(0,1,0)),ve=he.clone().invert(),ue=new R,Ue=new nn,et=new R,ke=2*Math.PI;return function(Me=null){let I=n.object.position;P.copy(I).sub(n.target),P.applyQuaternion(he),a.setFromVector3(P),n.autoRotate&&r===s.NONE&&N(M(Me)),n.enableDamping?(a.theta+=l.theta*n.dampingFactor,a.phi+=l.phi*n.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let fe=n.minAzimuthAngle,xe=n.maxAzimuthAngle;isFinite(fe)&&isFinite(xe)&&(fe<-Math.PI?fe+=ke:fe>Math.PI&&(fe-=ke),xe<-Math.PI?xe+=ke:xe>Math.PI&&(xe-=ke),fe<=xe?a.theta=Math.max(fe,Math.min(xe,a.theta)):a.theta=a.theta>(fe+xe)/2?Math.max(fe,a.theta):Math.min(xe,a.theta)),a.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,a.phi)),a.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&w||n.object.isOrthographicCamera?a.radius=X(a.radius):a.radius=X(a.radius*c),P.setFromSpherical(a),P.applyQuaternion(ve),I.copy(n.target).add(P),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),h.set(0,0,0));let Be=!1;if(n.zoomToCursor&&w){let De=null;if(n.object.isPerspectiveCamera){let st=P.length();De=X(st*c);let Ze=st-De;n.object.position.addScaledVector(b,Ze),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let st=new R(L.x,L.y,0);st.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Be=!0;let Ze=new R(L.x,L.y,0);Ze.unproject(n.object),n.object.position.sub(Ze).add(st),n.object.updateMatrixWorld(),De=P.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;De!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(De).add(n.object.position):(na.origin.copy(n.object.position),na.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(na.direction))<_0?e.lookAt(n.target):(ch.setFromNormalAndCoplanarPoint(n.object.up,n.target),na.intersectPlane(ch,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),Be=!0);return c=1,w=!1,Be||ue.distanceToSquared(n.object.position)>o||8*(1-Ue.dot(n.object.quaternion))>o||et.distanceToSquared(n.target)>0?(n.dispatchEvent(oh),ue.copy(n.object.position),Ue.copy(n.object.quaternion),et.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Ae),n.domElement.removeEventListener("pointerdown",le),n.domElement.removeEventListener("pointercancel",_),n.domElement.removeEventListener("wheel",ne),n.domElement.removeEventListener("pointermove",y),n.domElement.removeEventListener("pointerup",_),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Q),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,o=1e-6,a=new Ns,l=new Ns,c=1,h=new R,u=new ae,d=new ae,m=new ae,g=new ae,x=new ae,p=new ae,f=new ae,S=new ae,v=new ae,b=new R,L=new ae,w=!1,E=[],W={};function M(P){return P!==null?2*Math.PI/60*n.autoRotateSpeed*P:2*Math.PI/60/60*n.autoRotateSpeed}function A(P){let he=Math.abs(P)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*he)}function N(P){l.theta-=P}function J(P){l.phi-=P}let ie=(function(){let P=new R;return function(ve,ue){P.setFromMatrixColumn(ue,0),P.multiplyScalar(-ve),h.add(P)}})(),U=(function(){let P=new R;return function(ve,ue){n.screenSpacePanning===!0?P.setFromMatrixColumn(ue,1):(P.setFromMatrixColumn(ue,0),P.crossVectors(n.object.up,P)),P.multiplyScalar(ve),h.add(P)}})(),F=(function(){let P=new R;return function(ve,ue){let Ue=n.domElement;if(n.object.isPerspectiveCamera){let et=n.object.position;P.copy(et).sub(n.target);let ke=P.length();ke*=Math.tan(n.object.fov/2*Math.PI/180),ie(2*ve*ke/Ue.clientHeight,n.object.matrix),U(2*ue*ke/Ue.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(ie(ve*(n.object.right-n.object.left)/n.object.zoom/Ue.clientWidth,n.object.matrix),U(ue*(n.object.top-n.object.bottom)/n.object.zoom/Ue.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function D(P){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(P){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=P:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function G(P,he){if(!n.zoomToCursor)return;w=!0;let ve=n.domElement.getBoundingClientRect(),ue=P-ve.left,Ue=he-ve.top,et=ve.width,ke=ve.height;L.x=ue/et*2-1,L.y=-(Ue/ke)*2+1,b.set(L.x,L.y,1).unproject(n.object).sub(n.object.position).normalize()}function X(P){return Math.max(n.minDistance,Math.min(n.maxDistance,P))}function j(P){u.set(P.clientX,P.clientY)}function ee(P){G(P.clientX,P.clientX),f.set(P.clientX,P.clientY)}function pe(P){g.set(P.clientX,P.clientY)}function H(P){d.set(P.clientX,P.clientY),m.subVectors(d,u).multiplyScalar(n.rotateSpeed);let he=n.domElement;N(2*Math.PI*m.x/he.clientHeight),J(2*Math.PI*m.y/he.clientHeight),u.copy(d),n.update()}function K(P){S.set(P.clientX,P.clientY),v.subVectors(S,f),v.y>0?D(A(v.y)):v.y<0&&V(A(v.y)),f.copy(S),n.update()}function _e(P){x.set(P.clientX,P.clientY),p.subVectors(x,g).multiplyScalar(n.panSpeed),F(p.x,p.y),g.copy(x),n.update()}function Re(P){G(P.clientX,P.clientY),P.deltaY<0?V(A(P.deltaY)):P.deltaY>0&&D(A(P.deltaY)),n.update()}function Te(P){let he=!1;switch(P.code){case n.keys.UP:P.ctrlKey||P.metaKey||P.shiftKey?J(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,n.keyPanSpeed),he=!0;break;case n.keys.BOTTOM:P.ctrlKey||P.metaKey||P.shiftKey?J(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(0,-n.keyPanSpeed),he=!0;break;case n.keys.LEFT:P.ctrlKey||P.metaKey||P.shiftKey?N(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(n.keyPanSpeed,0),he=!0;break;case n.keys.RIGHT:P.ctrlKey||P.metaKey||P.shiftKey?N(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):F(-n.keyPanSpeed,0),he=!0;break}he&&(P.preventDefault(),n.update())}function de(P){if(E.length===1)u.set(P.pageX,P.pageY);else{let he=tt(P),ve=.5*(P.pageX+he.x),ue=.5*(P.pageY+he.y);u.set(ve,ue)}}function oe(P){if(E.length===1)g.set(P.pageX,P.pageY);else{let he=tt(P),ve=.5*(P.pageX+he.x),ue=.5*(P.pageY+he.y);g.set(ve,ue)}}function me(P){let he=tt(P),ve=P.pageX-he.x,ue=P.pageY-he.y,Ue=Math.sqrt(ve*ve+ue*ue);f.set(0,Ue)}function Se(P){n.enableZoom&&me(P),n.enablePan&&oe(P)}function C(P){n.enableZoom&&me(P),n.enableRotate&&de(P)}function te(P){if(E.length==1)d.set(P.pageX,P.pageY);else{let ve=tt(P),ue=.5*(P.pageX+ve.x),Ue=.5*(P.pageY+ve.y);d.set(ue,Ue)}m.subVectors(d,u).multiplyScalar(n.rotateSpeed);let he=n.domElement;N(2*Math.PI*m.x/he.clientHeight),J(2*Math.PI*m.y/he.clientHeight),u.copy(d)}function q(P){if(E.length===1)x.set(P.pageX,P.pageY);else{let he=tt(P),ve=.5*(P.pageX+he.x),ue=.5*(P.pageY+he.y);x.set(ve,ue)}p.subVectors(x,g).multiplyScalar(n.panSpeed),F(p.x,p.y),g.copy(x)}function re(P){let he=tt(P),ve=P.pageX-he.x,ue=P.pageY-he.y,Ue=Math.sqrt(ve*ve+ue*ue);S.set(0,Ue),v.set(0,Math.pow(S.y/f.y,n.zoomSpeed)),D(v.y),f.copy(S);let et=(P.pageX+he.x)*.5,ke=(P.pageY+he.y)*.5;G(et,ke)}function z(P){n.enableZoom&&re(P),n.enablePan&&q(P)}function be(P){n.enableZoom&&re(P),n.enableRotate&&te(P)}function le(P){n.enabled!==!1&&(E.length===0&&(n.domElement.setPointerCapture(P.pointerId),n.domElement.addEventListener("pointermove",y),n.domElement.addEventListener("pointerup",_)),Ie(P),P.pointerType==="touch"?Pe(P):O(P))}function y(P){n.enabled!==!1&&(P.pointerType==="touch"?ye(P):se(P))}function _(P){Xe(P),E.length===0&&(n.domElement.releasePointerCapture(P.pointerId),n.domElement.removeEventListener("pointermove",y),n.domElement.removeEventListener("pointerup",_)),n.dispatchEvent(lh),r=s.NONE}function O(P){let he;switch(P.button){case 0:he=n.mouseButtons.LEFT;break;case 1:he=n.mouseButtons.MIDDLE;break;case 2:he=n.mouseButtons.RIGHT;break;default:he=-1}switch(he){case _i.DOLLY:if(n.enableZoom===!1)return;ee(P),r=s.DOLLY;break;case _i.ROTATE:if(P.ctrlKey||P.metaKey||P.shiftKey){if(n.enablePan===!1)return;pe(P),r=s.PAN}else{if(n.enableRotate===!1)return;j(P),r=s.ROTATE}break;case _i.PAN:if(P.ctrlKey||P.metaKey||P.shiftKey){if(n.enableRotate===!1)return;j(P),r=s.ROTATE}else{if(n.enablePan===!1)return;pe(P),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Zo)}function se(P){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;H(P);break;case s.DOLLY:if(n.enableZoom===!1)return;K(P);break;case s.PAN:if(n.enablePan===!1)return;_e(P);break}}function ne(P){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(P.preventDefault(),n.dispatchEvent(Zo),Re(P),n.dispatchEvent(lh))}function Q(P){n.enabled===!1||n.enablePan===!1||Te(P)}function Pe(P){switch(ce(P),E.length){case 1:switch(n.touches.ONE){case yi.ROTATE:if(n.enableRotate===!1)return;de(P),r=s.TOUCH_ROTATE;break;case yi.PAN:if(n.enablePan===!1)return;oe(P),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case yi.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Se(P),r=s.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;C(P),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Zo)}function ye(P){switch(ce(P),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;te(P),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;q(P),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;z(P),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;be(P),n.update();break;default:r=s.NONE}}function Ae(P){n.enabled!==!1&&P.preventDefault()}function Ie(P){E.push(P.pointerId)}function Xe(P){delete W[P.pointerId];for(let he=0;he<E.length;he++)if(E[he]==P.pointerId){E.splice(he,1);return}}function ce(P){let he=W[P.pointerId];he===void 0&&(he=new ae,W[P.pointerId]=he),he.set(P.pageX,P.pageY)}function tt(P){let he=P.pointerId===E[0]?E[1]:E[0];return W[he]}n.domElement.addEventListener("contextmenu",Ae),n.domElement.addEventListener("pointerdown",le),n.domElement.addEventListener("pointercancel",_),n.domElement.addEventListener("wheel",ne,{passive:!1}),this.update()}};var sa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},y0=new Ts(-1,1,1,-1,0,1),Jo=class extends it{constructor(){super(),this.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wt([0,2,0,0,2,0],2))}},M0=new Jo,Kn=class{constructor(e){this._mesh=new _t(M0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ra=class extends rn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Qe?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$n.clone(e.uniforms),this.material=new Qe({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Kn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Os=class extends rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},aa=class extends rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var oa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ra(sa),this.copyPass.material.blending=Mn,this.clock=new $r}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Os!==void 0&&(o instanceof Os?n=!0:o instanceof aa&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var la=class extends rn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Fe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var hh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ss=class i extends rn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,o,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new qt(r,o,{type:xn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let m=new qt(r,o,{type:xn});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}let a=hh;this.highPassUniforms=$n.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=sa;this.copyUniforms=$n.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:dt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Fe,this.oldClearAlpha=1,this.basic=new Jn,this.fsQuad=new Kn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Qe({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Qe({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ss.BlurDirectionX=new ae(1,0);ss.BlurDirectionY=new ae(0,1);var uh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ca=class extends rn{constructor(){super();let e=uh;this.uniforms=$n.clone(e.uniforms),this.material=new Zr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Kn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Fs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ko&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var bt=new Gn,ha=new R,dh=new ae,fh=new ae,ph=new ae,ua=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,s=e?e.count/3:t.count/3,r=new Float32Array(s);for(let l=0;l<s;l++){let c=1,h=3*l,u=3*l+1,d=3*l+2;e&&(h=e.getX(h),u=e.getX(u),d=e.getX(d)),n&&(c=n.getX(h)+n.getX(u)+n.getX(d)),bt.a.fromBufferAttribute(t,h),bt.b.fromBufferAttribute(t,u),bt.c.fromBufferAttribute(t,d),c*=bt.getArea(),r[l]=c}let o=new Float32Array(s),a=0;for(let l=0;l<s;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,s){let r=this.sampleFaceIndex();return this.sampleFace(r,e,t,n,s)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,s=t.length-1,r=-1;for(;n<=s;){let o=Math.ceil((n+s)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?s=o-1:n=o+1}return r}sampleFace(e,t,n,s,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,h=e*3+1,u=e*3+2;return l&&(c=l.getX(c),h=l.getX(h),u=l.getX(u)),bt.a.fromBufferAttribute(this.positionAttribute,c),bt.b.fromBufferAttribute(this.positionAttribute,h),bt.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(bt.a,o).addScaledVector(bt.b,a).addScaledVector(bt.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(bt.a.fromBufferAttribute(this.normalAttribute,c),bt.b.fromBufferAttribute(this.normalAttribute,h),bt.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(bt.a,o).addScaledVector(bt.b,a).addScaledVector(bt.c,1-(o+a)).normalize()):bt.getNormal(n)),s!==void 0&&this.colorAttribute!==void 0&&(bt.a.fromBufferAttribute(this.colorAttribute,c),bt.b.fromBufferAttribute(this.colorAttribute,h),bt.c.fromBufferAttribute(this.colorAttribute,u),ha.set(0,0,0).addScaledVector(bt.a,o).addScaledVector(bt.b,a).addScaledVector(bt.c,1-(o+a)),s.r=ha.x,s.g=ha.y,s.b=ha.z),r!==void 0&&this.uvAttribute!==void 0&&(dh.fromBufferAttribute(this.uvAttribute,c),fh.fromBufferAttribute(this.uvAttribute,h),ph.fromBufferAttribute(this.uvAttribute,u),r.set(0,0).addScaledVector(dh,o).addScaledVector(fh,a).addScaledVector(ph,1-(o+a))),this}};function Bs(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=e.length/8;for(let o=0;o<i;o++){let a=Math.floor((o+.5)*r/i)*8;t.set(e.subarray(a,a+3),o*3),n.set(e.subarray(a+3,a+6),o*3),s[o]=e[a+6]}return{positions:t,colors:n,accent:s}}function mh(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i),r=Math.ceil(i*.74);for(let o=0;o<i;o++){let a=o>=r,l=a?e.butterfly:e.corgi,c=a?i-r:r,h=a?o-r:o,u=Math.floor((h+.5)*(l.length/8)/c)*8,d=a?.76:1;t.set([l[u]*d*(a?1:-1)+(a?.22:0),l[u+1]*d+(a?2:-.6),l[u+2]*d],o*3);let g=Math.max(l[u+3],l[u+4],l[u+5])<.07?1.04:a?1.38:1.24;n.set([l[u+3]*g,l[u+4]*g,l[u+5]*g],o*3),s[o]=l[u+6]}return{positions:t,colors:n,accent:s}}function gh(i,e,t){let n=new Float32Array(i*3),s=new Float32Array(i*3),r=new Float32Array(i),o=new R(-.3,.75,1).normalize(),a=new Fe,l=new ut().makeRotationY(-.12),c=new R,h=new R,u=new Fe("#cf925d"),d=new Fe("#fff0ca"),m=[],g=.52,x=1.05,p=-1.15,f=(v,b,L)=>[v*g+x,b*g+p,L*g];for(let v of[-1,1]){let b=v*.23,L=[[1.73,4.07,b],[1.56,4.48,b*1.3],[1.31,4.85,b*1.6],[1.08,5.15,b*1.85],[.88,5.45,b*2]];for(let w=0;w<L.length-1;w++)m.push({a:f(...L[w]),b:f(...L[w+1]),radius:.02});for(let[w,E]of[[[1.56,4.48,b*1.3],[1.89,4.94,b*1.2]],[[1.31,4.85,b*1.6],[1.54,5.3,b*1.9]],[[1.08,5.15,b*1.85],[1.23,5.6,b*2.1]]])m.push({a:f(...w),b:f(...E),radius:.014})}let S=[];for(let v of[-1,1]){let b=new mi([new R(-.35,-.38,v*.27),new R(.2,-.2,v*.29),new R(.72,-.02,v*.26),new R(1.59,.15,v*.19)]);S.push(b)}for(let v=0;v<i;v++){let b=v/i,L=0;if(b<.45){let w=Math.floor(Math.random()*(e.length/7))*7,E=e[w+2]<-.04&&e[w+1]<1.65?(e[w]>.2?.3:-.28)*(1-e[w+1]/1.65):0;c.set((e[w]+E)*g+x,e[w+1]*g+p,e[w+2]*g),h.set(e[w+3],e[w+4],e[w+5]);let W=e[w+6];a.copy(u).lerp(d,je.clamp((c.y+1.3)/3.5,0,1)),a.multiplyScalar(.32+.65*Math.max(0,h.dot(o))),W===1&&a.multiplyScalar(.39),W===5&&a.multiplyScalar(.015),W===6&&a.copy(d).multiplyScalar(.8),W===2&&a.multiplyScalar(1.12)}else if(b<.88){let w=Math.floor(Math.random()*(t.positions.length/3))*3;c.set(t.positions[w]*.55-1.26,t.positions[w+1]*.55-.6,t.positions[w+2]*.55),a.setRGB(t.colors[w],t.colors[w+1],t.colors[w+2]),a.multiplyScalar(.83)}else if(b<.955){let w=m[Math.floor(Math.random()*m.length)],E=Math.random();c.set(...w.a).lerp(new R(...w.b),E),c.x+=(Math.random()-.5)*w.radius,c.y+=(Math.random()-.5)*w.radius,c.z+=(Math.random()-.5)*w.radius,a.copy(d).multiplyScalar(.66+Math.random()*.35),L=1}else if(b<.985)c.copy(S[v%2].getPoint(Math.random())),c.z+=(Math.random()-.5)*.014,a.copy(d).multiplyScalar(.58),L=1;else{let w=Math.random()*Math.PI*2;c.set(1.62+Math.cos(w)*.13,.16+Math.sin(w)*.2,Math.cos(w)*.27),a.copy(d).multiplyScalar(.75),L=1}c.applyMatrix4(l),n.set([c.x,c.y,c.z],v*3),s.set([a.r,a.g,a.b],v*3),r[v]=L}return{positions:n,colors:s,accent:r}}var fa=Math.PI*2,Zt=Math.random;function b0(i,e,t){let n=Zt()*2-1,s=Zt()*fa,r=Math.sqrt(1-n*n);return[i[0]+Math.cos(s)*r*e[0],i[1]+n*e[1],i[2]+Math.sin(s)*r*e[2],t]}var $o=["#b04e2d","#e49a55","#edb587","#f4d6b1","#fff0ce"].map(i=>new Fe(i)),S0=new Fe("#ed9d99");function T0(i,e,t,n,s){let o=je.clamp(.46+e*.13+i*.065,0,.999)*($o.length-1),a=Math.floor(o),l=$o[a].clone().lerp($o[Math.min(a+1,4)],o-a);l.lerp(S0,Math.max(0,Math.sin(i*.8-t*.7))*.4);let c=n?.38+.62*Math.max(0,n.dot(new R(-.35,.7,1).normalize())):.68+Zt()*.32;return l.multiplyScalar(c*(s===1?1.35:s===2?1.12:.9)),l}function vh(i,e){let t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i);for(let r=0;r<i;r++){let o=e(r);t.set(o.slice(0,3),r*3);let a=o[5]||T0(o[0],o[1],o[2],o[4],o[3]);n.set([a.r,a.g,a.b],r*3),s[r]=o[3]===1?1:0}return{positions:t,colors:n,accent:s}}function w0(){let i=new ts;for(let e=0;e<10;e++){let t=Math.PI/2+e*Math.PI/5,n=e%2?.115:.27,s=Math.cos(t)*n,r=Math.sin(t)*n;e?i.lineTo(s,r):i.moveTo(s,r)}return i.closePath(),i}function Ko(i,e=[0,0,0],t=[0,0,0],n=[1,1,1]){let s=new _t(i);return s.position.set(...e),s.rotation.set(...t),s.scale.set(...n),s.updateMatrix(),i.applyMatrix4(s.matrix),new ua(s).build()}function xh(i,e,t=0){let n=e.reduce((l,c)=>l+c.weight,0),s=new R,r=new R,o=new ut().makeRotationY(t),a=vh(i,()=>{let l=Zt()*n,c=e[0];for(let h of e)if(l-=h.weight,l<=0){c=h;break}return c.sampler.sample(s,r),s.applyMatrix4(o),r.transformDirection(o),[s.x,s.y,s.z,c.kind||0,r]});return e.forEach(l=>l.sampler.geometry.dispose()),a}function da(i,e=.04){return new Yr(new mi(i.map(t=>new R(...t))),80,e,7,!1)}function A0(i){let e=Ko(new Is(w0(),{depth:.08,bevelEnabled:!0,bevelThickness:.025,bevelSize:.02,bevelSegments:2}),[0,2.65,-.04]),t=new R,n=new R,s=Array.from({length:55},(o,a)=>{let l=(a+.5)/55,c=l*31.5+.4,h=(1-l)*1.82;return[Math.cos(c)*h,-2.15+l*4.45,Math.sin(c)*h,.035+Zt()*.045]}),r=vh(i,o=>{let a=o/i;if(a>.982)return e.sample(t,n),[t.x,t.y,t.z,1,n];if(a>.948){let b=s[o%55],L=b0(b,[b[3],b[3],b[3]],1);return[L[0],L[1],L[2],1]}if(a>.813){let b=Zt(),L=b*fa*4.4,w=(1-b)*1.78+.035;return[Math.cos(L)*w,-2.11+b*4.46,Math.sin(L)*w,1]}if(a>.799)return[(Zt()-.5)*.14,-2.5+Zt()*.53,(Zt()-.5)*.14,0];let l=Math.floor(Zt()*27),c=l/27,h=-2.12+c*4.48,u=Math.floor(Zt()*11),d=u*fa/11+l*.52,m=(1-c)*1.83,g=Math.pow(Zt(),.56),x=d+(Zt()-.5)*.13,p=(Zt()-.5)*.2*(1-c*.65),f=m*g,S=Math.cos(x)*f+Math.sin(x)*p,v=Math.sin(x)*f-Math.cos(x)*p;return[S,h-.2*g+.11*g*g+(Zt()-.5)*.08,v,0,new R(Math.cos(d)*.45,.5,Math.sin(d)*.45).normalize()]});return e.geometry.dispose(),r}function zs(i,e,t,n,s=0){let r=[],o=new ut().compose(new R(i,e,t),new nn().setFromEuler(new Qi(0,s,0)),new R(n,n,n));function a(l,c,h,u=0){l.translate(...c),l.applyMatrix4(o),r.push({sampler:Ko(l),weight:h*n*n,kind:u})}a(new Yt(1.5,1.35,1.5,8,8,8),[0,0,0],36),a(new Yt(1.61,.16,1.61,6,1,6),[0,.68,0],8,2),a(new Yt(.17,1.4,1.52),[0,0,0],8,1),a(new Yt(1.52,1.4,.17),[0,0,0],8,1),a(new Yt(1.63,.025,.17),[0,.775,0],3,1),a(new Yt(.17,.025,1.63),[0,.775,0],3,1);for(let l of[-1,1]){let c=[];for(let h=0;h<=32;h++){let u=h/32*fa;c.push([l*(.28-.29*Math.cos(u)),.82+.25*Math.sin(u),.23*Math.sin(u)*Math.sin(u*.5)])}a(da(c,.035),[0,0,0],7,1)}return a(new qr(.11,12,8),[0,.84,0],2,1),r}function E0(i){return xh(i,[...zs(.25,-.35,.15,1.65,-.15),...zs(-1.45,-1.15,-.25,.75,.15),...zs(1.52,-1.22,-.48,.65,-.3)],.4)}function C0(i){let e=[];function t(s,r,o=0,a=[0,0,0]){e.push({sampler:Ko(s,a),weight:r,kind:o})}let n=new ts;n.moveTo(-1.9,.94),n.bezierCurveTo(-1.52,.9,-1.68,0,-.95,-.18),n.bezierCurveTo(.12,-.5,1.3,-.02,1.52,.54),n.bezierCurveTo(1.66,.87,1.55,1.05,1.79,1.09),n.bezierCurveTo(2.08,1.13,2.04,.5,1.84,.06),n.bezierCurveTo(1.32,-1.02,-.28,-1.12,-1.28,-.71),n.bezierCurveTo(-1.94,-.44,-2.11,.95,-1.9,.94),n.closePath();for(let s of[-.65,.65]){t(new Is(n,{depth:.1,bevelEnabled:!0,bevelSize:.045,bevelThickness:.035,bevelSegments:3,curveSegments:30}),25,0,[0,.25,s]),t(da([[-2.2,-1.24,s],[-1.58,-1.38,s],[.4,-1.38,s],[1.8,-1.12,s],[2.3,-.6,s],[2.35,-.25,s],[2.14,-.18,s],[2.12,-.41,s]],.052),12,1),t(da([[-1.94,1.18,s],[-1.58,.65,s],[-.95,.08,s],[.35,-.02,s],[1.42,.58,s],[1.78,1.3,s]],.027),6,1);for(let r of[-1.15,.15,1.25])t(da([[r,-.55,s],[r+.07,-.9,s],[r-.15,-1.34,s]],.035),2,1)}return t(new Yt(2.38,.18,1.38),13,0,[-.22,-.35,0]),t(new Yt(.19,1.26,1.34),10,2,[-1.27,.26,0]),t(new Yt(1,.24,1.32),9,2,[-.62,.05,0]),e.push(...zs(.61,.3,-.02,.46,.05).map(s=>({...s,weight:s.weight*.6})),...zs(.97,.33,-.32,.35,.15).map(s=>({...s,weight:s.weight*.6}))),xh(i,e,-.48)}function _h(i,e,t={}){return i===0?A0(e):i===1?Bs(e,t.dog):i===2?mh(e,t):i===3?gh(e,t.deer,C0(e)):E0(e)}function Ot(){return Math.sqrt(-2*Math.log(Math.max(1e-5,Math.random())))*Math.cos(Math.random()*Math.PI*2)}var Mh=new Fe("#bd785b"),bh=new Fe("#e9b2a7"),Sh=new Fe("#efd29b"),jo=new Fe("#fff0d4"),at={RIBBON:"ribbon",SPIRAL:"spiral",HEART:"heart"},yh={[at.RIBBON]:"A Milky Way of wishes",[at.SPIRAL]:"An endless sea of starlight",[at.HEART]:"A heart made of stars"};function R0(i,e,t){let n=i.length/3,s=Math.min(t.x*(t.mobile?.51:.54),t.y*(t.mobile?.97:.71)),r=t.x*(t.mobile?.28:.32),o=-.12,a=Math.cos(o),l=Math.sin(o),c=new Fe;for(let h=0;h<n;h++){let u=h/n,d=Math.random()*Math.PI*2,m=Math.sin(d),g=Math.cos(d),x=m**3,p=(13*g-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d)+2.5)/16,f=u<.43,S=u>=.78,v=f?.052:S?.11:.135,b=S?.3+Math.random()*.55:f?1:.88,L=x*b+Ot()*v,w=p*b*.92+Ot()*v,E=.3*Math.sin(d+.45)+.15*Math.cos(2*d),W=(E+(f?.12:-.38)+Ot()*(f?.105:.24))*s,M=r+s*(L*a-w*l+.18*E),A=s*(L*l+w*a+.06)-.14,N=(f?.64:S?.21:.4)+Math.random()*(f?.48:.34);u>=.94&&(M=(Math.random()*2-1)*t.x*1.16,A=(Math.random()*2-1)*t.y*1.24,W=-s*(.6+Math.random()*.55),N*=.5);let J=t.portraitX===void 0?1/0:Math.hypot((M-t.portraitX)/1.12,(A+.22)/3.1),ie=je.smoothstep(J,.38,1.4);i.set([M,A,W-(1-ie)*s*.34],h*3),c.copy(Mh).lerp(bh,f?.29:.62).lerp(Sh,f?.72:.35),h%37===0&&c.lerp(jo,.82),c.multiplyScalar(N*je.lerp(.12,1,ie)),e.set([c.r,c.g,c.b],h*3)}}function rs(i,e,t,n={x:8,y:5}){if(t===at.HEART)return R0(i,e,n),yh[t];let s=i.length/3,r=t===at.SPIRAL?n.portraitX:void 0;for(let o=0;o<s;o++){let a=o/s,l,c,h,u;if(a<.1)l=.2+Ot()*.12,c=.12+Ot()*.09,h=-.8+Ot()*.6,u=.55+Math.random()*.4;else if(a<.86){if(t===at.RIBBON){let g=Math.random()<.32,x=g?.12+Math.pow(Math.random(),.85)*1.02:Math.random()*2.5-1.25,p=!g&&Math.random()<.58,f=je.smoothstep(x,0,.9),S=p?.026+f*.025:.1+f*.17,v=.31*x+.19*Math.sin(x*2.6)-f*.1;l=x+Ot()*.035,c=v+Ot()*S,h=-.7+Math.sin(x*3.2)*.9+Ot()*.48}else{let g=.09+Math.pow(Math.random(),.72)*1.16,x=o%3*Math.PI*2/3+Math.log(1+g*4)*2.5,p=Math.random()<.72?.026+g*.032:.065+g*.065,f=Ot()*p;l=.1+Math.cos(x)*g-Math.sin(x)*f,c=Math.sin(x)*g*.68+Math.cos(x)*f*.68+Ot()*.045,h=-.7+Math.sin(x)*g*.65+Ot()*.38}u=.44+Math.exp(-((l-.24)**2+(c-.09)**2)*1.3)*.36+Math.random()*.37}else if(a<.96){let m=o%2===0;l=m?.61+Ot()*.27:Ot()*.72,c=m?-.08+Ot()*.32:Ot()*.53,h=-1.8+Ot()*.8,u=.12+Math.random()*.18}else l=(Math.random()-.5)*2.6,c=(Math.random()-.5)*2.2,h=-2.8+Math.random()*3.4,u=.3+Math.random()*.3;if(r!==void 0){if(a<.86){l+=a<.1?.18:.16+c*.15,c=c*1.22+.12*l+.06;let x=1-je.smoothstep(l,-.65,.18);h-=.45+x*1.25}let m=(l*n.x-r)/1.28,g=(c*n.y+.2)/3.15;u*=je.lerp(.07,1,je.smoothstep(Math.hypot(m,g),.45,1.35))}l=je.clamp(l,-1.45,1.45),c=je.clamp(c,-1.28,1.28),i.set([l*n.x,c*n.y,h],o*3);let d=Mh.clone().lerp(bh,.22+Math.random()*.3).lerp(Sh,.32+Math.random()*.3);o%43===0?d.lerp(jo,.88):a<.86&&d.lerp(jo,.25),d.multiplyScalar(u),e.set([d.r,d.g,d.b],o*3)}return yh[t]}function Th(i,e,t={value:new R}){let n=innerWidth<600?15e3:28e3,s=new Float32Array(n*3),r=new Float32Array(n*3),o=new Float32Array(n),a=new it;for(let d=0;d<n;d++)o[d]=d%17===0?1:0;a.setAttribute("position",new Ee(s,3)),a.setAttribute("color",new Ee(r,3)),a.setAttribute("aHaze",new Ee(o,1));let l={uFocus:t,uAspect:{value:1},uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},c=new Qe({uniforms:l,transparent:!0,depthWrite:!1,blending:dt,vertexColors:!0,vertexShader:`attribute float aHaze;uniform vec3 uFocus;uniform float uAspect;uniform float uTime,uOpacity,uPixel;varying vec3 vColor;varying float vAlpha;void main(){vec3 p=position;p+=vec3(sin(uTime*.12+p.y),cos(uTime*.09+p.x),0.0)*.035;vec4 mv=modelViewMatrix*vec4(p,1.0);vColor=color*1.8;vAlpha=uOpacity*mix(.20+.08*sin(uTime*.7+p.x*3.0),.043,aHaze);gl_PointSize=clamp(mix(1.65,24.0,aHaze)*uPixel*(14.0/-mv.z),.75,mix(3.5,42.0,aHaze));gl_Position=projectionMatrix*mv;
   if(uFocus.z>0.0){
    float d=length((gl_Position.xy/gl_Position.w-uFocus.xy)*vec2(uAspect,1.0));
    vAlpha*=smoothstep(.62,1.74,d/uFocus.z);
   }
  }`,fragmentShader:"varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*6.0));}"}),h=new yt(a,c);h.frustumCulled=!1,i.add(h);let u=0;return{refresh(d,m){rs(s,r,d,m);for(let g=2;g<s.length;g+=3)s[g]-=1.5;a.attributes.position.needsUpdate=!0,a.attributes.color.needsUpdate=!0,u=0,l.uOpacity.value=0,h.visible=!1},update(d,m,g){u=je.damp(u,.92*g,g>0?3.4:5,m),h.visible=u>.002,l.uOpacity.value=u,l.uTime.value=d,l.uPixel.value=e.getPixelRatio(),l.uAspect.value=e.domElement.width/e.domElement.height}}}function pa(i,e,t=!0){let n=innerWidth<600?6:8,s=52,r={uTime:{value:0},uOpacity:{value:1},uPixel:{value:e.getPixelRatio()},uViewport:{value:new ae(innerWidth,innerHeight)}},o=`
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
 `,a=Array.from({length:n},(N,J)=>[J*2.399963,1.22+J%4*.16,J%3*2.0943951,J/n]),l=[0,0,1,0,1,1],c=[-1,1,-1,1,1,-1],h=n*s*6,u=new Float32Array(h*4),d=new Float32Array(h),m=new Float32Array(h),g=0;for(let N=0;N<n;N++)for(let J=0;J<s;J++)for(let ie=0;ie<6;ie++,g++)u.set(a[N],g*4),d[g]=(J+l[ie])/s,m[g]=c[ie];let x=new it;x.setAttribute("position",new Ee(new Float32Array(h*3),3)),x.setAttribute("aSeed",new Ee(u,4)),x.setAttribute("aLag",new Ee(d,1)),x.setAttribute("aEdge",new Ee(m,1));let p=new Qe({uniforms:r,transparent:!0,depthWrite:!1,side:Ut,blending:dt,vertexShader:`attribute vec4 aSeed;attribute float aLag,aEdge;uniform float uTime;uniform vec2 uViewport;varying float vAlpha,vEdge;varying vec3 vColor;${o}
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
   }`,fragmentShader:"uniform float uOpacity;varying float vAlpha,vEdge;varying vec3 vColor;void main(){gl_FragColor=vec4(vColor,uOpacity*vAlpha*exp(-vEdge*vEdge*4.2));}"}),f=new _t(x,p);f.frustumCulled=!1,i.add(f);let S=new it;S.setAttribute("position",new Ee(new Float32Array(n*3),3)),S.setAttribute("aSeed",new Ee(new Float32Array(a.flat()),4));let v=new Qe({uniforms:r,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha;${o}
   void main(){vec3 p=comet(uTime,aSeed,0.0);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp((6.8+aSeed.w*2.0)*uPixel*(12.0/-mv.z),2.0,15.0);vAlpha=clearance(p)*.52*(.74+.26*sin(uTime*.75+aSeed.x))*cometFade(uTime,aSeed);gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(2.1,1.65,.98,uOpacity*vAlpha*(exp(-d*d*25.0)+exp(-d*d*4.0)*.15));}"}),b=new yt(S,v);b.frustumCulled=!1,i.add(b);let L=n*30,w=new Float32Array(L*4),E=new Float32Array(L);for(let N=0;N<L;N++)w.set(a[Math.floor(N/30)],N*4),E[N]=(N%30+.5)/30;let W=new it;W.setAttribute("position",new Ee(new Float32Array(L*3),3)),W.setAttribute("aSeed",new Ee(w,4)),W.setAttribute("aLag",new Ee(E,1));let M=new Qe({uniforms:r,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`attribute vec4 aSeed;attribute float aLag;uniform float uTime,uPixel;varying float vAlpha;${o}
   void main(){vec3 p=comet(uTime,aSeed,aLag);p+=vec3(sin(aLag*193.0+aSeed.x),cos(aLag*257.0),sin(aLag*179.0))*(.025+aLag*.07);vec4 mv=modelViewMatrix*vec4(p,1.0);gl_PointSize=clamp(1.8*uPixel*(12.0/-mv.z),.7,3.5);vAlpha=clearance(p)*pow(1.0-aLag,1.8)*.38*cometFade(uTime,aSeed)*step(aLag*1.10*(.105+aSeed.w*.012),cometTravel(uTime,aSeed));gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform float uOpacity;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(1.1,.68,.29,uOpacity*vAlpha*exp(-d*d*9.0));}"}),A=new yt(W,M);return A.frustumCulled=!1,i.add(A),t&&(document.body.dataset.portraitAccents=String(n),document.body.dataset.portraitAccentStyle="rising-helix"),{setOpacity(N){r.uOpacity.value=N},update(N,J=1){r.uTime.value=N,r.uPixel.value=e.getPixelRatio()*J,r.uViewport.value.set(e.domElement.clientWidth,e.domElement.clientHeight)},dispose(){for(let[N,J,ie]of[[f,x,p],[b,S,v],[A,W,M]])i.remove(N),J.dispose(),ie.dispose()}}}function wh(i,e,t,n){let s=t.length/8,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new Float32Array(s*2),l=new Float32Array(s),c=new Float32Array(s*3),h=new Float32Array(s*3),u=new Float32Array(s),d=n?n.length/8:0;for(let D=0;D<s;D++){let V=D*8;if(r.set(t.subarray(V,V+3),D*3),o.set(t.subarray(V+3,V+6),D*3),a[D*2]=t[V+7],a[D*2+1]=(t[V+7]+.519+D*.137)%1,l[D]=t[V+6],d){let G=Math.min(d-1,Math.floor((D+.5)*d/s))*8;c.set(n.subarray(G,G+3),D*3),h.set(n.subarray(G+3,G+6),D*3),u[D]=n[G+6]}else c.set(t.subarray(V,V+3),D*3),h.set(t.subarray(V+3,V+6),D*3),u[D]=t[V+6]}let m=new it;m.setAttribute("position",new Ee(r,3)),m.setAttribute("aColor",new Ee(o,3)),m.setAttribute("aSeed",new Ee(a,2)),m.setAttribute("aDetail",new Ee(l,1)),m.setAttribute("aEmbrace",new Ee(c,3)),m.setAttribute("aEmbraceColor",new Ee(h,3)),m.setAttribute("aEmbraceDetail",new Ee(u,1));let g=new Float32Array(s*3),x=new Float32Array(s*3);m.setAttribute("aGalaxy",new Ee(g,3)),m.setAttribute("aGalaxyColor",new Ee(x,3));let p={uFinale:{value:0},uEmbrace:{value:0},uGalaxyToPortrait:{value:new ut},uTime:{value:0},uPixel:{value:e.getPixelRatio()},uEnergy:{value:0},uBufferSize:{value:new ae}},f=new Qe({uniforms:p,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`attribute vec3 aColor,aEmbrace,aEmbraceColor,aGalaxy,aGalaxyColor;attribute vec2 aSeed;attribute float aDetail,aEmbraceDetail;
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
   }`}),S=new Ft,v=new yt(m,f);v.frustumCulled=!1,S.add(v),i.add(S);let b=pa(S,e),L=-100,w=0,E=0,W=!1,M=0,A=0,N=-100,J=0,ie=0,U=-100,F=new R;return{group:S,count:s,setEmbrace(D,V=!1){let G=D?1:0;V?(ie=G,J=G,U=-100,p.uEmbrace.value=G):G!==J&&(ie=p.uEmbrace.value,J=G,U=performance.now()/1e3),document.body.dataset.portraitEmbrace=String(D)},setFinale(D,V){A=p.uFinale.value,M=D?1:0,N=performance.now()/1e3,D&&(rs(g,x,at.SPIRAL,V),m.attributes.aGalaxy.needsUpdate=!0,m.attributes.aGalaxyColor.needsUpdate=!0),document.body.dataset.portraitFinale=String(D)},refreshFinale(D){M&&(rs(g,x,at.SPIRAL,D),m.attributes.aGalaxy.needsUpdate=!0,m.attributes.aGalaxyColor.needsUpdate=!0)},setGalaxyMode(D){W=D,document.body.dataset.portraitGalaxy=String(D)},celebrate(){L=performance.now()/1e3,w++,document.body.dataset.portraitBurst=String(w),document.body.dataset.portraitAura="active"},hitTest(D,V,G,X){if(M||J)return!1;S.updateMatrixWorld(!0);let j=X.getBoundingClientRect(),ee=1/0,pe=-1/0,H=1/0,K=-1/0;for(let _e of[-1.07,1.07])for(let Re of[-2.85,3.2]){F.set(_e,Re,0).applyMatrix4(S.matrixWorld).project(G);let Te=(F.x*.5+.5)*j.width+j.left,de=(-F.y*.5+.5)*j.height+j.top;ee=Math.min(ee,Te),pe=Math.max(pe,Te),H=Math.min(H,de),K=Math.max(K,de)}return D>=ee-12&&D<=pe+12&&V>=H&&V<=K},update(D,V,G,X){let j=D-L,ee=j<7.8?Math.sin(Math.min(1,j/.45)*Math.PI/2)*Math.min(1,(7.8-j)/2):0;E=je.damp(E,ee*.45,4,V),p.uEnergy.value=E,p.uTime.value=D,p.uPixel.value=e.getPixelRatio()*X;let pe=je.clamp((D-N)/3,0,1);p.uFinale.value=A+(M-A)*pe;let H=je.clamp((D-U)/2.75,0,1);p.uEmbrace.value=ie+(J-ie)*H,p.uBufferSize.value.set(e.domElement.width,e.domElement.height),b.setOpacity(Math.max(0,1-Math.max(p.uFinale.value,p.uEmbrace.value))),b.update(D,X);let K=Math.atan2(G.position.x-S.position.x,Math.max(.5,G.position.z-S.position.z));S.rotation.set(0,K*.36*(1-p.uEmbrace.value),0),S.updateMatrixWorld(!0),p.uGalaxyToPortrait.value.copy(S.matrixWorld).invert(),j>=7.8&&(document.body.dataset.portraitAura=W?"galaxy":"idle")},dispose(){b.dispose(),m.dispose(),f.dispose(),i.remove(S)}}}function Ah(i,e){let t=innerWidth<600?950:1900,n=new Float32Array(t*3),s=new Float32Array(t*4);for(let c=0;c<t;c++)n.set([(Math.random()-.5)*26,(Math.random()-.5)*19,-7+Math.random()*15],c*3),s.set([Math.random(),Math.random(),Math.random(),Math.random()],c*4);let r=new it;r.setAttribute("position",new Ee(n,3)),r.setAttribute("aSeed",new Ee(s,4));let o={uTime:{value:0},uPixel:{value:e.getPixelRatio()}},a=new Qe({uniforms:o,transparent:!0,depthWrite:!1,blending:Hn,vertexShader:"attribute vec4 aSeed;uniform float uTime,uPixel;varying float vAlpha,vCrystal,vRotation;void main(){vec3 p=position;p.y=9.5-mod(9.5-position.y+uTime*(.24+aSeed.x*.42),19.0);p.x+=sin(uTime*.26+aSeed.y*6.283)*(.18+aSeed.z*.45);p.z+=sin(uTime*.16+aSeed.w*6.283)*.22;vec4 mv=modelViewMatrix*vec4(p,1.0);float nearFlake=step(.88,aSeed.z);gl_PointSize=clamp((2.0+aSeed.z*4.8+nearFlake*7.2)*uPixel*(14.0/-mv.z),1.4,24.0);vCrystal=nearFlake;vRotation=uTime*(.12+aSeed.x*.13)+aSeed.y*6.28;vAlpha=(.26+aSeed.w*.44)*smoothstep(0.0,2.5,9.5-abs(p.y));gl_Position=projectionMatrix*mv;}",fragmentShader:"varying float vAlpha,vCrystal,vRotation;void main(){vec2 p=(gl_PointCoord-.5)*2.0;float r=length(p);if(r>1.0)discard;float a=atan(p.y,p.x)+vRotation;float arms=pow(abs(cos(a*3.0)),28.0);float branch=pow(abs(cos(a*3.0+sin(r*16.0)*.32)),20.0)*smoothstep(.22,.36,r)*(1.0-smoothstep(.65,.9,r));float crystal=(arms*.80+branch*.45)*(1.0-smoothstep(.73,1.0,r))+exp(-r*r*18.0)*.4;float round=exp(-r*r*5.2);float alpha=mix(round,crystal,vCrystal)*vAlpha;gl_FragColor=vec4(.93,.95,1.0,alpha);}"}),l=new yt(r,a);return l.frustumCulled=!1,i.add(l),{update(c){l.visible=innerWidth>600,o.uTime.value=c,o.uPixel.value=e.getPixelRatio()*Math.min(1,e.domElement.clientHeight/innerHeight)}}}function P0(i,e){return((e+i*.06)%1+1)%1}function Eh(i,e,t,n,s){let r=P0(i,e),o=Math.floor(n/.14*3)*2.0943951,a=r*Math.PI*4.2+o+i*.18,l=1.19+t*.53+Math.sin(r*Math.PI)*.12;return s[0]=Math.cos(a)*l,s[1]=-2.92+r*6.4,s[2]=Math.sin(a)*l*.62,s}var Ch=`
 float orbitTravel(float time,vec4 seed){return fract(seed.x+time*.060);}
 float orbitFade(float time,vec4 seed){float s=orbitTravel(time,seed);return smoothstep(0.0,.11,s)*(1.0-smoothstep(.89,1.0,s));}
 vec3 portraitOrbit(float time,vec4 seed){
  float s=orbitTravel(time,seed),lane=floor(seed.w/.14*3.0)*2.0943951;
  float a=s*13.194689145+lane+time*.18,radius=1.19+seed.z*.53+sin(s*3.141592654)*.12;
  return vec3(cos(a)*radius,-2.92+s*6.40,sin(a)*radius*.62);
 }
`;function L0(i,e,t,n,s){let r=Math.sin(i*8.4)*.72,o=e-.22;return s[0]=.22+o*Math.cos(r),s[1]=t+Math.sin(i*1.5)*.045,s[2]=n+Math.abs(o)*Math.sin(r)*.5,s}function Rh(i,e,t,n,s){L0(i,e,t,n,s);let r=i*.18+.4,o=Math.sin(r+.5)*.16,a=Math.cos(o),l=Math.sin(o),c=(s[0]-.22)*.62,h=(s[1]-2)*.62;return s[0]=.17+Math.cos(r)*1.32+c*a-h*l,s[1]=.55+Math.sin(r)*3+c*l+h*a,s[2]=.25-Math.sin(r)*.7+s[2]*.62,s}var Ph=`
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
`;function Lh(i,e){let t=innerWidth<=600,n=t?950:2300,s=new Float32Array(n*3),r=new Float32Array(n*2),o=()=>Math.sqrt(-2*Math.log(Math.max(1e-5,Math.random())))*Math.cos(Math.random()*Math.PI*2);for(let d=0;d<n;d++){let m=d%2===0?-1:1,g=Math.random(),x=-.8+m*(2.28+.55*Math.sin(g*Math.PI))+o()*.3,p=-2.8+g*6.5+o()*.3,f=-2.5-Math.random()*1.8;s.set([x,p,f],d*3),r.set([Math.random(),d%53===0?1:0],d*2)}let a=new it;a.setAttribute("position",new Ee(s,3)),a.setAttribute("aSeed",new Ee(r,2));let l={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},c=new Qe({uniforms:l,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`attribute vec2 aSeed;uniform float uTime,uOpacity,uPixel;varying float vAlpha;varying vec3 vColor;
   void main(){vec3 p=position;p.x+=sin(uTime*.13+p.y)*.05;p.y+=cos(uTime*.11+p.x)*.04;vec4 mv=modelViewMatrix*vec4(p,1.0);
    vColor=mix(vec3(.78,.37,.18),vec3(1.0,.82,.55),aSeed.x)*1.25;
    vAlpha=uOpacity*mix(.09+aSeed.x*.10,.024,aSeed.y)*smoothstep(1.55,2.35,abs(p.x+.8));
    gl_PointSize=clamp(mix(1.1+aSeed.x*1.2,9.0,aSeed.y)*uPixel*(14.0/-mv.z),.7,12.0);gl_Position=projectionMatrix*mv;
   }`,fragmentShader:"varying float vAlpha;varying vec3 vColor;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;gl_FragColor=vec4(vColor,vAlpha*exp(-d*d*7.0));}"}),h=new yt(a,c);h.frustumCulled=!1,i.add(h);let u=0;return{update(d,m,g,x){u=je.damp(u,g?t?.6:.8:0,2.2,m),h.visible=u>.002,l.uOpacity.value=u,l.uTime.value=d,l.uPixel.value=e.getPixelRatio()*x}}}function Ih(i,e,t){let n=new Ft;i.add(n);let s={uTime:{value:0},uColorA:{value:new Fe("#e6a868")},uColorB:{value:new Fe("#5a213a")},uStrength:{value:.45}},r=new Qe({uniforms:s,transparent:!0,depthWrite:!1,side:Ut,blending:dt,vertexShader:`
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
   }`}),o=new _t(new Un(34,13.5,48,8),r);o.position.set(0,2.3,-13.5),n.add(o);let a=new _t(new Un(38,12,40,6),r);a.position.set(1.2,3,-16.2),a.rotation.y=.16,n.add(a);let l=t?2400:4400,c=new Float32Array(l*3),h=new Float32Array(l*4);for(let z=0;z<l;z++){let be=z/l;if(be<.56){let le=z%7,y=le<4?1.1+le*1.15+(Math.random()-.5)*.28:.8+Math.pow(Math.random(),.7)*7.8,_=Math.random()*Math.PI*2;c.set([Math.cos(_)*y*1.18,-2.96+(Math.random()-.5)*.04,Math.sin(_)*y*.78],z*3),h.set([Math.random(),y/8.5,Math.random(),0],z*4)}else if(be<.78){let le=Math.random(),y=-1.95+le*3.65,_=Math.sin(le*Math.PI)*.52+(Math.random()-.5)*(.48+Math.sin(le*Math.PI)*.35);c.set([y,-2.95+(Math.random()-.5)*.03,_],z*3),h.set([le,Math.random(),Math.random(),1],z*4)}else{let le=z%2===0,y=le?-1.92:1.72,_=Math.random()*Math.PI*2,O=Math.pow(Math.random(),.62)*(le?1.05:1.65);c.set([y+Math.cos(_)*O,-2.97-Math.random()*.04,Math.sin(_)*O*.65],z*3),h.set([Math.random(),le?0:1,Math.random(),2],z*4)}}let u=new it;u.setAttribute("position",new Ee(c,3)),u.setAttribute("aSeed",new Ee(h,4));let d={uTime:{value:0},uOpacity:{value:1},uCouple:{value:0},uPixel:{value:e.getPixelRatio()},uAccent:{value:new Fe("#f0c286")}},m=new Qe({uniforms:d,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
   }`}),g=new yt(u,m);g.frustumCulled=!1,n.add(g);let x=t?95:190,p=new Float32Array(x*3),f=new Float32Array(x*4);for(let z=0;z<x;z++){let be=z<x*.22,le=(Math.random()-.5)*(be?16:24),y=(Math.random()-.5)*14,_=be?2.2+Math.random()*3.6:-2.5-Math.random()*9.5;p.set([le,y,_],z*3),f.set([Math.random(),Math.random(),Math.random(),be?1:0],z*4)}let S=new it;S.setAttribute("position",new Ee(p,3)),S.setAttribute("aSeed",new Ee(f,4));let v={uTime:{value:0},uPixel:{value:e.getPixelRatio()},uTint:{value:new Fe("#f4c890")}},b=new Qe({uniforms:v,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
   }`}),L=new yt(S,b);L.frustumCulled=!1,n.add(L);let w=t?300:540,E=new Float32Array(w*4);for(let z=0;z<w;z++)E.set([Math.random(),Math.random(),Math.random(),Math.random()],z*4);let W=new it;W.setAttribute("position",new Ee(new Float32Array(w*3),3)),W.setAttribute("aSeed",new Ee(E,4));let M={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},A=new Qe({uniforms:M,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
   }`}),N=new yt(W,A);N.frustumCulled=!1,N.visible=!1,n.add(N);let J=t?220:420,ie=new Float32Array(J*4);for(let z=0;z<J;z++)ie.set([Math.random(),Math.random(),Math.random(),Math.random()],z*4);let U=new it;U.setAttribute("position",new Ee(new Float32Array(J*3),3)),U.setAttribute("aSeed",new Ee(ie,4));let F={uTime:{value:0},uOpacity:{value:0},uPixel:{value:e.getPixelRatio()}},D=new Qe({uniforms:F,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
   }`}),V=new yt(U,D);V.frustumCulled=!1,V.visible=!1,n.add(V);let G=t?90:160,X=new Float32Array(G*3),j=new Float32Array(G*3),ee=new Float32Array(G),pe=new Float32Array(G),H=new it;H.setAttribute("position",new Ee(X,3)),H.setAttribute("aLife",new Ee(ee,1)),H.setAttribute("aSize",new Ee(pe,1));let K={uPixel:{value:e.getPixelRatio()}},_e=new Qe({uniforms:K,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
   }`}),Re=new yt(H,_e);Re.frustumCulled=!1,n.add(Re);let Te=0,de=new R,oe=new Fe("#e6a868"),me=new Fe("#5a213a"),Se=.45,C=1,te=0,q=0,re=0;return{setMood({a:z,b:be,strength:le}){oe.set(z),me.set(be),Se=le},spawnPointerSpark(z,be,le,y,_=2){let O=y.getBoundingClientRect(),se=(z-O.left)/Math.max(1,O.width)*2-1,ne=-((be-O.top)/Math.max(1,O.height))*2+1;de.set(se,ne,.5).unproject(le).sub(le.position).normalize();let Q=(.4-le.position.z)/Math.min(-.001,de.z),Pe=le.position.x+de.x*Q,ye=le.position.y+de.y*Q;for(let Ae=0;Ae<_;Ae++){let Ie=Te;Te=(Te+1)%G,X[Ie*3]=Pe+(Math.random()-.5)*.14,X[Ie*3+1]=ye+(Math.random()-.5)*.14,X[Ie*3+2]=.4+(Math.random()-.5)*.3,j[Ie*3]=(Math.random()-.5)*.38,j[Ie*3+1]=.18+Math.random()*.44,j[Ie*3+2]=(Math.random()-.5)*.25,ee[Ie]=.85+Math.random()*.35,pe[Ie]=4.2+Math.random()*4.8}},update(z,be,{showFloor:le,isCouple:y,isEmbrace:_=!1,framingRatio:O}){let se=e.getPixelRatio()*O;s.uTime.value=z,s.uColorA.value.lerp(oe,Math.min(1,be*1.6)),s.uColorB.value.lerp(me,Math.min(1,be*1.6)),s.uStrength.value=je.damp(s.uStrength.value,Se,2,be),C=je.damp(C,le?1:0,3,be),te=je.damp(te,y||_?1:0,2.4,be),g.visible=C>.01,d.uTime.value=z,d.uOpacity.value=C,d.uCouple.value=te,d.uPixel.value=se,d.uAccent.value.copy(s.uColorA.value),v.uTime.value=z,v.uPixel.value=se,v.uTint.value.copy(s.uColorA.value),q=je.damp(q,y?.92:0,2.2,be),N.visible=q>.01,M.uTime.value=z,M.uOpacity.value=q,M.uPixel.value=se,re=je.damp(re,_?.94:0,2.2,be),V.visible=re>.01,F.uTime.value=z,F.uOpacity.value=re,F.uPixel.value=se;let ne=!1;for(let Q=0;Q<G;Q++)ee[Q]>0&&(ne=!0,ee[Q]=Math.max(0,ee[Q]-be*.88),X[Q*3]+=j[Q*3]*be,X[Q*3+1]+=j[Q*3+1]*be,X[Q*3+2]+=j[Q*3+2]*be,j[Q*3]*=.97,j[Q*3+1]*=.98);Re.visible=ne,ne&&(H.attributes.position.needsUpdate=!0,H.attributes.aLife.needsUpdate=!0,H.attributes.aSize.needsUpdate=!0,K.uPixel.value=se)}}}var jn=[{id:1,title:"\u671F\u5F85\u6709\u4F60\u7684\u51AC\u5929",subtitle:"2026.12.19 \xB7 \u51AC\u65E5\u5BC4\u8BED",src:"./assets/cards/card-01.jpg",thumb:"./assets/cards/thumb-01.jpg",h:.77,angle:-.34,tilt:-.05},{id:2,title:"\u5C81\u81F3\u7ACB\u51AC\uFF0C\u56F4\u7089\u76F8\u62E5",subtitle:"2026.12.19 \xB7 \u7ACB\u51AC\u624B\u672D",src:"./assets/cards/card-02.jpg",thumb:"./assets/cards/thumb-02.jpg",h:.71,angle:.48,tilt:.06},{id:3,title:"\u5927\u5730\u85CF\u5728\u96EA\u91CC\uFF0C\u4F60\u85CF\u5728\u6211\u5FC3\u91CC",subtitle:"2026.12.19 \xB7 \u51AC\u96EA\u60C5\u8BD7",src:"./assets/cards/card-03.jpg",thumb:"./assets/cards/thumb-03.jpg",h:.58,angle:-.78,tilt:-.06},{id:4,title:"\u5FD9\u5B8C\u4EE5\u540E\uFF0C\u7EC8\u4E8E\u53EF\u4EE5\u597D\u597D\u60F3\u4F60",subtitle:"2026.12.19 \xB7 to \u79CB \xB7 \u4F73\u9E3F",src:"./assets/cards/card-04.jpg",thumb:"./assets/cards/thumb-04.jpg",h:.54,angle:.04,tilt:.03},{id:5,title:"\u89C1\u9762\u4E00\u5B9A\u8981\u72E0\u72E0\u62B1\u4F4F\u4F60",subtitle:"12.20 \xB7 \u5C0F\u72D7\u7B80\u7B14\u753B \xB7 \u674E",src:"./assets/cards/card-05.jpg",thumb:"./assets/cards/thumb-05.jpg",h:.49,angle:.8,tilt:.05},{id:6,title:"\u538B\u4E0D\u4F4F\u4E0A\u626C\u7684\u5634\u89D2",subtitle:"\u9694\u7740\u5C4F\u5E55\u4E5F\u60F3\u4E0E\u4F60\u8F6C\u5708",src:"./assets/cards/card-06.jpg",thumb:"./assets/cards/thumb-06.jpg",h:.36,angle:-.46,tilt:-.04},{id:7,title:"\u6211\u559C\u6B22\u4F60\uFF0C\u79CB \u2661",subtitle:"12.20 \xB7 \u6367\u82B1\u5C0F\u72D0\u72F8",src:"./assets/cards/card-07.jpg",thumb:"./assets/cards/thumb-07.jpg",h:.32,angle:.42,tilt:.04},{id:8,title:"\u5723\u8BDE\u5FEB\u4E50\uFF0C\u6211\u7684\u79CB",subtitle:"26\u5E74\u51AC \xB7 I love you \xB7 \u4F73\u9E3F",src:"./assets/cards/card-08.jpg",thumb:"./assets/cards/thumb-08.jpg",h:.27,angle:-1.04,tilt:-.07},{id:9,title:"\u6EE1\u8111\u5B50\u90FD\u662F\u4F60\uFF0C\u4F60\u5F97\u8D1F\u8D23",subtitle:"\u65E9\u4E2D\u665A\u90FD\u5728\u60F3\u4F60 \xB7 @\u79CB",src:"./assets/cards/card-09.jpg",thumb:"./assets/cards/thumb-09.jpg",h:.17,angle:.94,tilt:.06},{id:10,title:"\u6211\u7684\u9009\u62E9\u91CC\uFF0C\u53EA\u6709\u4F60",subtitle:"\u4EB2\u7231\u7684\u79CB \xB7 \u674E\u4F73\u9E3F \u2661",src:"./assets/cards/card-10.jpg",thumb:"./assets/cards/thumb-10.jpg",h:.14,angle:-.18,tilt:-.03},{id:11,title:"\u7231\u4E00\u4E2A\u4EBA\uFF0C\u5C31\u8BE5\u59CB\u7EC8\u7231\u4E00\u4E2A\u4EBA",subtitle:"\u8BA4\u771F\u4E14\u957F\u4E45\u7684\u504F\u7231",src:"./assets/cards/card-11.jpg",thumb:"./assets/cards/thumb-11.jpg",h:.1,angle:.34,tilt:.04,tall:!0}];function Uh(i,e,t){let n=new Ft;i.add(n);let s=new Jr,r=new Un(.205,.275),o=new Un(.36,.45),a=new Jn({transparent:!0,opacity:0,depthWrite:!1,side:Ut}),l=new As({color:16043149,transparent:!0,opacity:.44,blending:dt,depthWrite:!1}),c=[],h=[],u=new Float32Array(jn.length*3),d=new Float32Array(jn.length*2);jn.forEach((oe,me)=>{let Se=-2.1+oe.h*4.42,C=(1-oe.h)*1.8+.095,te=Math.sin(oe.angle)*C,q=Math.cos(oe.angle)*C,re=new Ft;re.position.set(te,Se,q),re.rotation.y=oe.angle*.72,re.rotation.z=oe.tilt,n.add(re);let z=[new R(0,.15,0),new R(0,0,0)],be=new Br(new it().setFromPoints(z),l);re.add(be),u.set([te,Se+.15,q],me*3),d.set([me*.618,me*.37%1],me*2);let le=new Ft;le.position.set(0,-.14,0),re.add(le);let y=s.load(oe.thumb);y.colorSpace=Ct,y.anisotropy=4;let _={uTex:{value:y},uTime:{value:0},uOpacity:{value:1},uHover:{value:0},uOpened:{value:0},uSeed:{value:me*1.37+.5}},O=new Qe({uniforms:_,transparent:!0,depthWrite:!1,side:Ut,vertexShader:`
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

     // Sample miniature handwritten note & blend into translucent smoked champagne-amber glass
     // so ornaments melt harmoniously into the golden particle tree without stark bright blocks!
     vec2 innerUv = clamp((uv - 0.095) / 0.81, 0.0, 1.0);
     vec3 src = texture2D(uTex, innerUv).rgb;
     float lum = dot(src, vec3(0.299, 0.587, 0.114));
     float ink = smoothstep(0.74, 0.34, lum);
     // Rest state: delicate translucent smoked-amber parchment; Hover: warm illuminated letter
     vec3 parchment = mix(vec3(0.22, 0.135, 0.075), vec3(0.64, 0.46, 0.27), uHover * 0.85);
     vec3 inkCol = mix(vec3(0.06, 0.03, 0.025), vec3(0.14, 0.07, 0.045), uHover);
     vec3 paper = mix(parchment, inkCol, ink * 0.72);

     // Gentle golden inner sheen
     float centerGlow = exp(-dot(uv - 0.5, uv - 0.5) * 3.0);
     paper += vec3(0.20, 0.12, 0.05) * centerGlow * (0.35 + 0.55 * uHover);

     // Delicate double filigree gold-leaf frame + 4 micro corner star studs + top gem
     float outerRim = smoothstep(0.052, 0.014, edge);
     float innerRule = exp(-pow((edge - 0.092) / 0.0085, 2.0));
     vec2 cd = abs(uv - 0.5) - vec2(0.408, 0.408);
     float cornerStar = exp(-dot(cd, cd) * 300.0);
     float topGem = exp(-dot(uv - vec2(0.5, 0.955), uv - vec2(0.5, 0.955)) * 260.0);

     float shimmer = 0.74 + 0.26 * sin(uTime * 2.0 + uSeed * 4.0 + uv.x * 5.0 + uv.y * 4.0);
     vec3 goldFrame = mix(vec3(0.78, 0.55, 0.28), vec3(1.0, 0.90, 0.68), shimmer * 0.45 + uHover * 0.55);
     if (uOpened > 0.5) goldFrame = mix(goldFrame, vec3(0.98, 0.74, 0.68), 0.30);

     vec3 col = paper;
     col = mix(col, goldFrame * (0.94 + uHover * 0.58), clamp(outerRim * 0.88 + innerRule * 0.72, 0.0, 1.0));
     col += vec3(1.0, 0.90, 0.68) * (cornerStar * 0.78 + topGem * 1.05) * (0.78 + 0.62 * uHover);

     vec2 rc = max(abs(uv - 0.5) - vec2(0.465, 0.465), 0.0);
     if (length(rc) > 0.035) discard;

     // Translucent interior lets golden tree particles breathe through; crisp glowing frame outlines each charm
     float baseAlpha = mix(0.46, 0.88, uHover);
     float alpha = clamp(baseAlpha + outerRim * 0.44 + innerRule * 0.26 + cornerStar * 0.30, 0.0, 0.96) * uOpacity;
     gl_FragColor = vec4(col, alpha);
    }`}),se=new _t(r,O);se.renderOrder=4,le.add(se);let ne=new _t(o,a);ne.userData.cardIndex=me,le.add(ne),h.push(ne),c.push({card:oe,anchor:re,swing:le,mesh:se,mat:O,uniforms:_,hover:0,baseTilt:oe.tilt,seed:me*1.7+.4})});let m=new it;m.setAttribute("position",new Ee(u,3)),m.setAttribute("aSeed",new Ee(d,2));let g={uTime:{value:0},uOpacity:{value:1},uPixel:{value:e.getPixelRatio()}},x=new Qe({uniforms:g,transparent:!0,depthWrite:!1,blending:dt,vertexShader:`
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
   }`}),p=new yt(m,x);p.frustumCulled=!1,n.add(p);let f=document.querySelector("#card-modal"),S=document.querySelector("#card-modal-img"),v=document.querySelector("#card-modal-frame"),b=document.querySelector("#card-modal-paper"),L=document.querySelector("#card-modal-index"),w=document.querySelector("#card-modal-title"),E=document.querySelector("#card-modal-sub"),W=document.querySelector("#card-modal-dots"),M=document.querySelector("#card-prev"),A=document.querySelector("#card-next"),N=document.querySelector("#card-close"),J=document.querySelector("#card-hover-tip"),ie=document.querySelector("#tree-cards-badge"),U=document.querySelector("#tree-cards-count"),F=new Set,D=-1,V=!1,G=1,X=-1,j=jn.map((oe,me)=>{let Se=document.createElement("button");return Se.type="button",Se.className="card-dot",Se.title=`${String(me+1).padStart(2,"0")} \xB7 ${oe.title}`,Se.setAttribute("aria-label",Se.title),Se.addEventListener("click",()=>pe(me)),W?.appendChild(Se),Se});function ee(){U&&(U.textContent=F.size?`\u5DF2\u62C6 ${F.size} / 11 \u5C01`:"\u6811\u4E0A\u7684 11 \u5C01\u624B\u5199\u4FE1")}function pe(oe){let me=jn.length;D=(oe%me+me)%me;let Se=jn[D];F.add(D),c[D].uniforms.uOpened.value=1,ee(),v.classList.toggle("is-tall",!!Se.tall),S.classList.remove("loaded"),S.alt=`${Se.title} \u2014 \u624B\u5199\u5723\u8BDE\u4FE1`,S.onload=()=>S.classList.add("loaded"),S.src=Se.src,S.complete&&S.classList.add("loaded"),b&&(b.scrollTop=0),L.textContent=`LETTER ${String(D+1).padStart(2,"0")} / 11`,w.textContent=Se.title,E.textContent=Se.subtitle,j.forEach((q,re)=>{q.classList.toggle("active",re===D),q.classList.toggle("read",F.has(re))});let C=jn[(D+1)%me],te=new Image;te.src=C.src}function H(oe=0){pe(oe),V||(V=!0,f.hidden=!1,requestAnimationFrame(()=>f.classList.add("open")),J&&(J.hidden=!0),t?.(!0))}function K(){V&&(V=!1,f.classList.remove("open"),t?.(!1),setTimeout(()=>{V||(f.hidden=!0)},320))}M?.addEventListener("click",oe=>{oe.stopPropagation(),pe(D-1)}),A?.addEventListener("click",oe=>{oe.stopPropagation(),pe(D+1)}),N?.addEventListener("click",oe=>{oe.stopPropagation(),K()}),f?.addEventListener("click",oe=>{oe.target===f&&K()}),ie?.addEventListener("click",oe=>{oe.stopPropagation(),H(D>=0?D:0)});let _e=null;v?.addEventListener("touchstart",oe=>{oe.touches.length===1&&(_e=[oe.touches[0].clientX,oe.touches[0].clientY])},{passive:!0}),v?.addEventListener("touchend",oe=>{if(!_e||oe.changedTouches.length!==1)return;let me=oe.changedTouches[0].clientX-_e[0],Se=oe.changedTouches[0].clientY-_e[1];_e=null,Math.abs(me)>48&&Math.abs(me)>Math.abs(Se)*1.35&&pe(D+(me<0?1:-1))},{passive:!0}),window.addEventListener("keydown",oe=>{V&&(oe.code==="Escape"?(oe.preventDefault(),K()):oe.code==="ArrowRight"?(oe.preventDefault(),pe(D+1)):oe.code==="ArrowLeft"&&(oe.preventDefault(),pe(D-1)))});let Re=new Kr,Te=new ae;function de(oe,me,Se,C){if(G<.35||V)return-1;let te=C.getBoundingClientRect();Te.set((oe-te.left)/Math.max(1,te.width)*2-1,-((me-te.top)/Math.max(1,te.height))*2+1),Re.setFromCamera(Te,Se);let q=Re.intersectObjects(h,!1);return q.length?q[0].object.userData.cardIndex:-1}return{get isOpen(){return V},open:H,close:K,handleMove(oe,me,Se,C){let te=de(oe,me,Se,C);if(X=te,C.style.cursor=te>=0?"pointer":"",J)if(te>=0&&innerWidth>600){let q=jn[te];J.textContent=`\u2709 \u7B2C ${String(te+1).padStart(2,"0")} \u5C01 \xB7 ${q.title}`,J.style.left=`${oe}px`,J.style.top=`${me-18}px`,J.hidden=!1}else J.hidden=!0},handleTap(oe,me,Se,C){let te=de(oe,me,Se,C);return te>=0?(H(te),!0):!1},update(oe,me,Se,C){if(G=je.damp(G,Se?1:0,Se?2.8:6,me),n.visible=G>.008,ie&&(ie.hidden=!Se),!Se&&J&&(J.hidden=!0),!!n.visible){l.opacity=.48*G,g.uTime.value=oe,g.uOpacity.value=G,g.uPixel.value=e.getPixelRatio()*C;for(let te=0;te<c.length;te++){let q=c[te],re=te===X?1:0;q.hover=je.damp(q.hover,re,9,me),q.uniforms.uTime.value=oe,q.uniforms.uOpacity.value=G,q.uniforms.uHover.value=q.hover,q.swing.rotation.z=Math.sin(oe*(.95+te%3*.18)+q.seed)*.055,q.swing.rotation.x=Math.cos(oe*.72+q.seed)*.035;let z=(.76+.24*G)*(1+q.hover*.24);q.swing.scale.setScalar(z)}}}}}var Sn=[{id:"tree",shape:0,mode:"sculpture",galaxy:at.RIBBON,label:"\u5E8F\u5E55 \xB7 \u661F\u613F\u5723\u8BDE\u6811",title:"The Wishing Tree",story:"\u96EA\u843D\u5E73\u5B89\u591C\uFF0C\u7B2C\u4E00\u675F\u661F\u5149\u4E3A\u4F60\u800C\u4EAE",action:"\u8F7B\u89E6\uFF0C\u9082\u9005\u4E0B\u4E00\u5E55",wishIndex:0,camera:{x:0,y:.06,distDesktop:13.1,distMobile:10,azimuth:-.055},aurora:{a:"#e6a868",b:"#5a213a",strength:.42},stage:{x:1.78,y:-.2,scale:.97,width:1}},{id:"dog",shape:1,mode:"sculpture",galaxy:at.SPIRAL,label:"\u7B2C\u4E8C\u5E55 \xB7 \u5FE0\u5B9E\u7684\u661F\u5149\u4F19\u4F34",title:"Your Faithful Starlight",story:"\u7A7F\u8FC7\u5C71\u91CE\u4E0E\u51AC\u591C\uFF0C\u603B\u6709\u4E00\u9053\u8EAB\u5F71\u9759\u9759\u5B88\u5019",action:"\u8F7B\u89E6\uFF0C\u62FE\u8D77\u4E0B\u4E00\u4EFD\u6E29\u67D4",wishIndex:3,camera:{x:.08,y:-.18,distDesktop:12.6,distMobile:9.8,azimuth:.085},aurora:{a:"#ebc07e",b:"#3d2444",strength:.38},stage:{x:1.62,y:-1.36,scale:.62,width:1}},{id:"corgi",shape:2,mode:"sculpture",galaxy:at.RIBBON,label:"\u7B2C\u4E09\u5E55 \xB7 \u5C0F\u722A\u5370\u4E0E\u8776\u7FFC\u5FC3\u613F",title:"Little Paws & Butterfly Wings",story:"\u8F6F\u7ED2\u7ED2\u7684\u6B22\u559C\u4E0E\u91D1\u8272\u8776\u7FFC\uFF0C\u628A\u661F\u613F\u843D\u6EE1\u80A9\u5934",action:"\u8F7B\u89E6\uFF0C\u4E58\u661F\u5149\u8D74\u7EA6",wishIndex:12,camera:{x:.04,y:-.08,distDesktop:12.7,distMobile:9.8,azimuth:-.075},aurora:{a:"#f0a69c",b:"#4c2042",strength:.48},stage:{x:1.75,y:-.98,scale:.8,width:1}},{id:"reindeer",shape:3,mode:"sculpture",galaxy:at.SPIRAL,label:"\u7B2C\u56DB\u5E55 \xB7 \u5348\u591C\u9A6F\u9E7F\u96EA\u6A47",title:"Reindeer on a Midnight Journey",story:"\u8DE8\u8D8A\u6781\u5149\u4E0E\u98CE\u96EA\uFF0C\u628A\u6574\u7247\u51AC\u591C\u7684\u6D6A\u6F2B\u9001\u5230\u4F60\u773C\u524D",action:"\u8F7B\u89E6\uFF0C\u62C6\u5F00\u661F\u8FB0\u793C\u76D2",wishIndex:6,camera:{x:.22,y:.06,distDesktop:13.7,distMobile:10.4,azimuth:.135},aurora:{a:"#85c7d4",b:"#d88c6f",strength:.88},stage:{x:1.85,y:-.74,scale:1.55,width:.82}},{id:"gifts",shape:4,mode:"sculpture",galaxy:at.HEART,label:"\u7B2C\u4E94\u5E55 \xB7 \u661F\u8FB0\u793C\u76D2",title:"Gifts from the Heart",story:"\u628A\u85CF\u4E86\u5F88\u4E45\u7684\u504F\u7231\uFF0C\u7CFB\u6210\u4E1D\u5E26\u653E\u8FDB\u661F\u5149\u91CC",action:"\u8F7B\u89E6\uFF0C\u5524\u9192\u5FC3\u5F62\u661F\u6D77",wishIndex:9,camera:{x:.04,y:-.14,distDesktop:12.6,distMobile:9.8,azimuth:-.09},aurora:{a:"#f0b882",b:"#6b233d",strength:.52},stage:{x:1.75,y:-1.18,scale:.94,width:1}},{id:"heart",shape:4,mode:"heart",galaxy:at.HEART,label:"\u7B2C\u516D\u5E55 \xB7 \u5FC3\u5F62\u661F\u6D77",title:"A Heart Made of Stars",story:"\u6F2B\u5929\u661F\u8FB0\u5728\u6B64\u523B\u6C47\u805A\uFF0C\u4E3A\u4F60\u8DF3\u52A8\u6210\u5FC3\u7684\u8F6E\u5ED3",action:"\u8F7B\u89E6\uFF0C\u8D70\u8FDB\u98CE\u96EA\u4F1E\u4E0B",wishIndex:10,camera:{x:.12,y:.04,distDesktop:13.4,distMobile:10.2,azimuth:.05},aurora:{a:"#f4a3a1",b:"#6c1f3c",strength:.68},stage:{x:1.75,y:-1.18,scale:.94,width:1}},{id:"couple",shape:4,mode:"couple",galaxy:at.SPIRAL,label:"\u7B2C\u4E03\u5E55 \xB7 \u96EA\u591C\u5171\u8D74",title:"Beneath One Umbrella",story:"\u98CE\u96EA\u6F2B\u8FC7\u4EBA\u6D77\uFF0C\u53EA\u60F3\u4E3A\u4F60\u6491\u8D77\u4E00\u65B9\u6674\u7A7A",action:"\u8F7B\u89E6\uFF0C\u5728\u661F\u5149\u91CC\u7D27\u7D27\u76F8\u62E5",wishIndex:20,camera:{x:-.96,y:.44,distDesktop:13.6,distMobile:10.9,azimuth:-.04},aurora:{a:"#f5c388",b:"#59213a",strength:.56},stage:{x:0,y:0,scale:1,width:1}},{id:"embrace",shape:4,mode:"embrace",galaxy:at.HEART,label:"\u7B2C\u516B\u5E55 \xB7 \u7D27\u7D27\u76F8\u62E5",title:"Held Close in Starlight",story:"\u6536\u8D77\u98CE\u96EA\u4E0E\u8DDD\u79BB\uFF0C\u5728\u6F2B\u5929\u661F\u5149\u91CC\u7D27\u7D27\u76F8\u62E5",action:"\u8F7B\u89E6\uFF0C\u628A\u5FC3\u613F\u9001\u7ED9\u661F\u7A7A",wishIndex:21,camera:{x:-.96,y:.14,distDesktop:12.1,distMobile:9.8,azimuth:.03},aurora:{a:"#f6b6a2",b:"#6c2040",strength:.72},stage:{x:0,y:0,scale:1,width:1}},{id:"finale",shape:4,mode:"finale",galaxy:at.SPIRAL,label:"\u7EC8\u7AE0 \xB7 \u6EE1\u5929\u661F\u6CB3\u7686\u4E3A\u4F60",title:"A Sky Full of Happiness",story:"\u613F\u4F60\u5C81\u5C81\u5E38\u6B22\u6109\uFF0C\u4E07\u4E8B\u7686\u80DC\u610F",action:"\u8F7B\u89E6\uFF0C\u91CD\u56DE\u5723\u8BDE\u591C",wishIndex:0,camera:{x:0,y:.06,distDesktop:13.5,distMobile:10.2,azimuth:0},aurora:{a:"#f2c280",b:"#6c294b",strength:.78},stage:{x:0,y:0,scale:1,width:1}}];var Dh=tl("H4sIAAAAAAAC/+25ZXQV1x+/u+UkOSfJSU48gZCT4BSnSNHiVlyKFajgVtwpVqRAKW41ihWX0uIFirsVd5fiRIBk5pz77Kz78r65a/1f3LvWL2d9npn9tb1nz8yeGcjpKOW88eZzFWMbPlX34UTbcLhSqd8Gu3yGb6VOra7OWobFdVBqVXXANqykQlJHBSfZhndVdGpRNck2HKa8qXl0L9twjsqdWpj6hk9VgdQzzhe2YaQqkZpb57ENb6jaqXucsbbhf+qT1PF6um3YX3VIHaa9tuEd1Se1leplG85RA1I/U3lswxtqRGpmwG+2YUc1MnWBOmEbllajU39U6y3DZnpm6puAArbhFfVzaukoIX5P7au324Z11CbqH7cMy+gdqY2ifvcbthG7Utc7q/kM98h9qaejhdifWjckj8/whjyeutM50DKcps+mlgoeZBlO1VdSw6N2+Q1rimupzyOFuJk6Sw6zDSepW6mdAh/YhjnZLxSSxza8wf766Ml+w6HiOb0P8xtOEi9S58hI2/CFepP6IuC4ZVhGp6aWCx7sM5wifakLhNs2TFX+1N/EEtuwgwpJGxPdzG+4XuRIy8NR50yrEbXQb9hVlEj7RsTYhk9VybTN8rhtWEaVTtsj/7EMP9bl0iaIGbZhX1UuLTNGiJppO2Ka+A03itppy8Rmy7ChrpP2wK9tQ1s1gVttw3qqWdoUtdQybK9bplnBNX2Gu2TLtPLRg/yGU0XHtMLMbfe0qwHbLMO6ulfaJHHcMiyje6d9HuP3GUrZJ+1EwF7bsKrqk7bM2dwyXKcHpJ2Vqy3DT9mf6sznM7wmh6XJkLGW4Wg9hfHMtwy768Vp96OL+Q3PiSVpdlQxv+E5sSZtBSNZm5bBXG1M66F3WIa19V9p7fUa27Cl2p52z1XUZ/iv3J723tXOMlyuD6alR1XxGe6TR9Pmqp9tw6/UyTQH83YqrRtXwum0u9FF/Ibnxbm002KhZdhVX0s7Jq7bhnnVTY4uwzIM1rfSVostlmF9fSetZeQiv2EXcS/ttZxvG3ZXD9OWi722YVX1KC06cJJtOEy9S1sc88RnGCffpS2PWe4zbCcD0veE1vcZbpHO9LnqhmWYR4eld4h5ZBsmqNj0B/6hluFkHZveXr+xDMN0QrpS1y3DvDonXp9tqJQ3fUloa9twpSqYPkc1sA3/VIXTp0f85Tf8RBRN/ye4vM/wsCyaPjZCiLLpn+nGtuEm9VF6iPrENvxLVUkf6txrGVbVVdKPRBT2G14QNdJPBfe0DOfqxum2uG8ZJuqm6alio23YRLVJLyvPWobF9WfpheRR27Cc6pve0znANvxejUq/FBVnGz5Ro9NvR1e0DQ+qsekNZH3bcIuamz5PNrQNN6sF6V1D+/sMp8v16T3DvvMZDpEb0nuHjrGyqfemj48N9RumiYPpG1xHLMOP9In0cpGhtmGaupC+LVaI6+kv/Q9twxzqZnpweDfbcIG6hWWnZVhLv03/xTXCNpygKmR8HXzSMvxQf5LhCTvlMywlG2e88De1DTeonhkdg8fY2VS9MibFlrENj6sxGfk9QozPqOWZ5DccJiZnpIR+YRn+qr/LKB9X3md4WE7P6Ocp5zc8KmZkhIa29RmukDszKoQHW4YZ+mTGqJj2luFSHfh2YpwQCW+fRv2aZfiFo9jbXSHXLMN8utTbIxFrswxbOOa8XRYyzDacpKq/W+Ou6zPcJq+/SwwXIvXdsLC7WYZJjjLvq4fX9hvuEKPfjwzv6TOcK8e9rxzPUbxPiyvoM7wsV76Piq1gGR7SW9+Xi0u1DN36xvsX7inWvfdv3EN0RGZkdLcswwWONpkbPbOzDHs72mZOd3ewDZeokKyF4TdswzyqcVbrMCHWZbWir5tZR8J+9Bl2lm+zrJgfLMN+WlhuTx3LcLt2WoXivT7DO7KJ9SjqA8vwoj5k/RJ7zDIsq9Os3eHFbMNzqpF92y1ED9sTPdYyHK3n2J3CCvgMr8iz9ivm87m9Lk76DP0y054Qe9gyLK+TfNfD31iGYfojnxXV1zKcoU/411Lzoj827LltGKUu+vvHrrYMP9X3/DuiGlmGf+hU/6q4/bZhZfXOn0pfPv+B8DWWYUv9QBbjqP3yXtyftmEDFaQOUzlcFQ97YxuGKa9aEDvTMvxaV1bDo8pbhod1e7UufIVl2Fb30U2oM0LniH9qG8ao6fpi7G7LsLperTtGdbUMF+rN+gNme4sezsgNGbm+HP6PZfixznA0ic/tM7wp3zr6U9N2xMQ9tQxjdHxAg6g5lmEv3STA4blmGebTHQKmUbNDwIGwx7ZhvErH3tQy3KALB07CWylwXFiQz/C9rBo4i8rVAs/HB/gMs2SNwDFhFW3Dg2pQ4C9x6ZZhiN4VuCAyj2V4Q18LfBoebxk+1ncDvWGFLMNL+mng09D8tuFVFRb0dVhJn+FpmRw0m35LBV0KqWob7lWlg7JCu1mGC3TloBIRCZbhI902yON2+wxTZfugnfGJPsP7sm/QCsY5NOhKyHzLsLueGfQ0JNhnmCHnBaXJerbhVvVTULpcZRu2UsuDZsQdswzL6hVBF1wjbcNv1R9B1Z2jbcOxamfQHRlmG75Re4Juy5u2YW51LGijWmAbdlMng/6Va2zDlupK0Hn6MtyqruFtbBtuUg+D3gUOtA2nqRdBK10HLcOK+nVQAV3fNtyi0oLqOCN8hi9lWtBBl9k/6Hop04NK6x22YW0V5qzi3GEZ1tYRTjdjMOymYnhfbGwbblJxTivwrm2YpBKcjdQ729CpcjqbqauWYX5d2JkeeNsyTNblnc2jWlmGq3QF54f6rWXo0g2cJfRZ27C4auEcKqvYhvtUV+csudw2bKfGOw+GDLEMv9OTnPsjUizDW3qyc4EobxseVpOdv4lTtmEpNdU5yPWbZdhRz3fOl29tQ5da5FwiX1iGkXqR0+Nuaxmu0Iud1zizvzntwP2WYWW93Bniyu0zvCmXO+fHN/QZbparnWtD6vkMt8o1zrrOOZZhL72BefDbhlLtcH4jqtmGe9Qu52f6oWWYQ//t/C0u2Ta8rXY7azs/8BlelHudE8Qu27Cm2ufMCG3nM1wujzgnqNOWYUl9zDnQE2wZZugzzgf+ErbhGXXGuUzcsgxT9HnnjLCKluFBfQXvPdswl7rhbKyv2ob51TNn/bBRPsPxMt05Sby1DF06yzlCHbUNyynLeVZetAw/0A7XZO6aaNcD/37LsLJOcTXSSbbhXVXQdU3utw0rq/KuEcplG75V1fCOsA0nqJquQVGdLMOfdB1XVuBh27C8agzDbcPXqq1ruBpqG05mPzKyomV4ULdznRYHLcOKur3rmXTahu/U564Srnu2YS7VyXVMOH2G72Q312px1zJM0t3xCjubuqcrMKi7bThf9XUtF89sw2g1zHUwZL9lWFmPdKXLIbbhd2qUq2yCEJNc+0NK+QxPycmuWnwxGUaqKa4EdwOf4Z9yqquKq49tOEvNwvveMgzSs12Phcc2fKXmum7yVmmYVy1w5XTvsAxr659dydK2DLX+lbldZhl+phe7omW6bRiilmP5wGd4UW51tXD2tQ1nqIOucnKwbThFHXY9C5llG/ZRR10lwrr7DOfL464j8ck+w9vygmt92J+WYQN91TWG7yDDSeqlq457gW3YTb136YgeluE87QnOiPvONhyiCgdnhM23DburtsEW18NnwdeZny7BL/1RPsPnsjt8ZBkm6J+Dh8ZI29CvlgaPS+juM5wvjwX/EbHGMmypTwVP4K3jcvAL/yjbcLyqGnI0/q1t6FJfhaTmEKJnyKbIFNvwlvorZEuOKT7DwfJQSLWIG7ZhHmWFbOfNyh/SO1GI0NDkuF9twy9Uh9DIHMk+w9uyS+ifuYToFxqXeMxnWFaODt2TJMSG0Aoxr23DcPVP6LCUulmG2xyXQ/OkxFuGj/XN0PMpMzIN+wbcDf001xWfYQH5MHR6yqhMw/EBz0NDcm/ONGwY8DL0hJe3qdA63kWWYRf9NnR38gnLsLS2QleklMo0PBXgC52f81Of4WoZ4H6YkpxleNsR6J7gfZBlmNPhdD9J+SDT8GJAsHt40hWfYQEZ5m6WXDzL8KwjwT05pW+m4YyAZPfBlE6Zhj8F5HXH5m6Xabg8oLA7JPoHn2E/Wdhtp4zONBwbUNzdMCU90zAkoIz7r5QzWYYlHOXd7+Jt21Crxu7nKe8zDYMCmrgvpvgzDWVAU/em5D1ZhtUcLdw3vXNtw56qlbult6ttuFB97q6VfDjTsHxAF/f4ZCF6u6d5f8ky/NLR2z0w+XWmYXjAQHc9bynL8JQe4u6XMtQynKxHuG8njvYZjpUj3VWTG1qGm/V4d33vxCzD4Y5v3d/ynTjJfT8pyTK8q6e556dsyjJs7Fjk7uud4jMcLBe7/075JstwnGOl+0LSO8vQqVe5Y5Km+AwHy7Xukd5In+ELud19ILm/bThd7XYPz1HUZ/ivPOp+m9zFMlykj7mPe69bhnnZj0ru4DNcIk+4k73XLMN8+ra7ZVwvn+Ec+YSzFuMzfCrT3a+YE7+7R0qgZZipVVjBlBKW4RkdFlYh+ZFlmKDDw1Z469qG21RC2Jik67ZhXpUzLCzxc5/hYpk7rJR3kG04VRUMS0z+wGd4URYK65cU6TN8IUuH1Yn922dYQ7YOy/B+ZBseUW3CHiRW9hnul23DeiRvtwzr6A5hm5PPW4ZFdKewqd52tuFy1TesTq5In+ELOSjssfcn27CTmhAmvAdsw0pqQdgJb7ptGKIWhh3l63tZ2Mukx7ZhvFoXFpew3mfYTN4Pc+Tc6TOsJZ+Feb3/2Yaxyg5zJYX7DF/LkPCzya18hqtkaHhCCk+l8KnxOfyGD0VC+ELvM9swWhUIL5A4xWc4WNYNz+F9YBvmVC3Cv02+ZRumqGHh0TzxvwmvlqOi3/CgGB0+O8lnGyr1e3i55Bu2YR61MrxJYgGf4RW5NXxIziS/4V1xPjyUNepCeEnvBduwsLoW7khM8RveEo/DR3p32YY11cvwIjmFeB1+JFe8z/CxfBdeOSnIZ/heejxPkx7Zhgkq0lPWe942LKJiPS/ISvIE5AryGb6XyZ5e3n22YRWVz1PR+8Q2jFMlPd28V2zDAqqs54J3p21YS1XxaO8d29Cr6nkGeq/bhnlVfY/Hm2YbhqrWng3e/bZhZdXRs8x7zTbMp77yHE96ZhtGq86ekomJPsP7srNngfeGbZhH9fb09j6yDRPUAE8HzpphrBruqe59YRtGqhGeZ0kPbMOcarTHTnprG7rUfM9P3lu2YYpa4imYfM42LKZWe1Z4b9qGudlvnXzbNkxWazy3mI21nivevbZhVbXOczNnHr/hDbHe84f3kG1YQf3pmcM9dcjTM3myz3CoPOF5l5RlGwaoE56a3gzbMFhd8DxK+s82jFU3PPuTUm1Dt7rviU3y+AxfSdszO5fXZ3hH+jx2YrTP8JkMjfjG6/YZpsr4iFhvtM/wmUyMqO2N9Rn+J70RE0k1VKpoRLA30GeYKUtElEis6zPcJj8iMq/P8LqsFrHYG+YzfCObR9TwxvsMH8uWEQ9ylvYbnhAtIx4yDy0j0pJy+AwfyskRNb2lfYYn5IyIDd7GPsNN8kjEvqRWPsNV8m5EM+8Qn+F38klEKk+ogMj1SQN8ht/L8Mjd3jU+w5YyX+R/OZv6DYUw3CAKRRZJ3OQzbCyLRf5G7oeRlxO/9xkOkJUim+Ya5jOcJKtGjvFu8xnWlQMiOybN8xn2kBsi472XfYYF5dbI+lTQUYUSn/oMY2Rw1LOcI/yGQhhOEKFR2xJP+AxLy5So+FybfIaNZZGo8KRVPsNWclTUq5xj/YZCGI4Wo6PWJcX7DR+LMVEFEi2foUOOizrFs35Z1NLEqz7D/HJvVFbiIZ9hBamjz+ba7TOsLmtEN0nK4ze8IT6J/pqsftGpOev4DbeL/tFp9DUwOn9iqN8wTYyNnpl4xWdYQH4ffTLxnM+wmNwVPT3XDZ9hHhkZkyOxud9wncgX40xK8Bs+EvljUnMO9RtOFgWgEMVjkpNW+A3bilIx/ROL+Q3Psb800eM3fCU6x7RJHOQ3nCq6x7RIXOU3bCX6xdTn/WdITE7GPD1mUmJXv+FC8XNM31zSb+gXv8e8yRXhN3wp/ogZnrjEb9hB7I/pTO6DmEhy38TIpPl+w+4iPaZ9rnl+wx4iOPYz3qBKy0SZU5ZGRWUH+blsAVvIxrCxbAgbys9kV9lZ9oP95AA4QA6Cg2Qv+bEsJivACrI2rE3ex+gT2Uo2lc1hc/mp/Ep+KfvCvrIP7EONr1BnvJ9RuxVqKsfJUXIoHErVcWi4PCPzqiLqjCyirsvp2KbBaXK+rM5Ii8KishqsRg/VUVPYlErVUU1YU34EPyK2LaNpAVtwZD0Y8SA4iH7qMtoKsIKsDCsTWxfVhDWpURc1ho3Jq4tqy3/FBREEg2Qwx/wBefllXlkWlpWlyKzM9iNUApaQSTBJJku/cDGvfpGTOfaLxGxLsnwnVgi/MHwn1opS1CpIjYIyN55k8t6JJBkkv1K9VRbMki9hddVffYWGwWFqDByDfyIzNUhORAPgAOZ1IvqW2Vsms2AWs5hXjVA9YU/mcwy+fnIM6gP7cE7GoNFyofxR/gf/o6+FKAtmUWOC+p5+JqBh/PqrcXAc7RnqR3UFXlEr1ST1NT1MQuPheDUbzlY71BD2R8AR9D0EZckhqDf7vak3BE2FU4kdgsarCL2DbYSerTLVPjQbzsa/D42BYxjLK/q7Aq8ol36FPoAf6IJ6of5Rt4FtdBNdROfRZWAZXV7/jW0+nK+3sXdUH4aHiR2v9+gtcIserWdwPOM4lnFqikrVr/VdnYoe6PvqN3VG3UcZKkuHOd7qK/oS2VfQUXhUn4Qn9TX9RD/VWTBLv9W3aZ+EJ/Vp+BTrbXRNp+MLc6Qjh+OKfkT9K+gSfT2glYrSsZhaV5CxKMd7+J4RjeFsLONMLePsjeFs/Qh/xDaRM3wdXpdz4bf4J6IzfF92Vk1VCHrMfgBnPgR15k4qwva67IltLlmGAWqynCIns52CQtQ4rqjJ3G/GOoIz25nz15ms4dSei29utneKnA1nc0eO474cRTuEvqbIx9g6k9WdnO70P1P+JLfJmWiFvCqrqI/UVfmRuov1qjS8i6eK6qjqqSroI/ULsSvkL2g32ib3wX1yJXEfqU/I+0SlZntWwpVyl3zO1nCXtIm+K1NhKhkfUa0d9dqRVU+VUrVgrexWO1UBVlAF2aul8sP8tFaSc4qKp+QW8j/BmyoLqqfUXYllFzpCD7uyeUSmE50qn8KnZNRSNpZaKl3mp6fnRJTCYmqny/PYzstwdYrI98S+l+eoW0HlpofcKpG9/CochtPagv8cPZ2TO4guiPepTFTvqX1E7oV7qXYE/w64g1ZZ1p8kmMR6E8x6kQSTsAWj/DC/DGO9Cs5mmHwgKrPOlGKdKkWOi3XoDmvTHfFIfMSqlMh6lchqGcMaFApDpS3+EwHyFrwltogHVAigRoD8T+SnQm6q5yauAithQbmWdeyCsEWofAVficNk3BLD4XDxMTkxVAtAt8QN6m2BW8RKkZtMD1U89PYxkWWJLSuCyc8QL+ALcU+UwhYMg4WDbJvKt9BwsrfgWYlK0atHZsAMchxExsJYESnqsTWMFMWpO0UMhANFafJfUfkwmkKlw9mcgq8rtRzQQU5+UUcUhoVFDrFALBF74B6xUSRjywFziHjyX4iz8KzYT69lqRyMYql1D8sUNFBMFIVEbphbTBffkr8arhadyS8s8sK8Ilr0ovZGuBFff1GZjP5oIr32z+ZEeq6D/1v4LXmV6T8exhO1WmwT/8B/xB8ijFpJMEkkkjGRHvegbWR8S4+FUV4y4okohHKzl4OMeBRG33uI3IhMrV/EaXhaXGHvUzEPzqM1mD5OwpNiDrVW0+qMBtNHbqKmo1/In57NX8jPi38wHCxaE5EoKsKKRBXnjCTDZI6hNHPUC/bi2AYyYwvgAlqRzGN+mJ+o/czwErgETyyxdWAdPPNEQ9EWthWLRUfGtAguEn0Y9WlxHB4Xl0Qt+u4IO4pPGOs/WP9AJxlHLSwVUUNGVDGbDanVmtHOgXPIOE17MVxMpTnkHIVH6eEkFS7BS7QaUqEFbMEoPiGnD+xD645YJvrCvqI9T/oVtPzI3G13sDxCn4n5rJ4zeaOZyXrXlNWyI+tlR9bB2ayiV1lHr7I+PsZThZW1CuvmNGw/wZ/IeMQz4i1Pibc8NY7zfNsGt+kduiLPtNFwtK6ui+lcOhyG6/w60KF47gSiUJ5BDlrpPF9SdSiWMEcJ7dY+VQKV0hvVLJ57G9F9lYdK1XmaVudZ+pJ3g+rqJfqKZ/8MnpU/oh94Lr9SBfU+ZJ7a3/N83odeZb8jrIQrsV1gfQiS7ZmNxhx5Y1GNo2+fzWqiJGosasAaomh2y7CoKMivqPgIfiQqoKL4E7m2a8FanLEkrqzWsDWtcNbYY6yyx2QM62WiSobJSqsdrKUnWCtPyD9pf6Cq4qmqSqj1tA/J9eiAzM3aG8PqG4P/HOuzhlqdYK3dS8R5dIy9HWTsReupnpvIRGRqJalWsJXqyt59WRqWphVHH81hc1WMUSTT0iiOPo7J+4zxvkwiP0YZJpF/gh7jYJx6SG8H5GV4WZp6t6Uf+mUl5aJWWVhWRdFbK9UYNlbt1UX5ULqgS92UJajVlZ660vNleVHepMpNeZtKl7N5m1oP6aUYLEatVoy2EqxEpWLkNIQN6aE5FdrD9rRuU+EtmW8ZyU16iaKfKPWWUR6ihwPoMnsnGMUhdFFuVP/xdrYR/ahidDne0GKQS/9Hy9Clr/A+5daWCuf6jOHqjMGaS9ckNheK4b3rP/J/5NqaBWexX4y3ujZcyW2IaMPb2+/wd/11dsvwa7Iv8R51F97V53g/u5TNc/oA0YezeYCM/7imw7lbjvNu9jc6CU/yHvc3Wshdkoe3xvyoGAzXQTBIp3BXuHWG8jHqM+yV4J5wozyMM0NZVLTUM+6U/ETmQV68ebLpzT7G+3jD9TMVRK1n6gTbE+qxOqZeqEvwklpGvlcnEJugXxB7jJhn2Mz+C1o31Fr1B/xDnSLvhFoCl6jbWOeruXAunr3qoToAD6jVtFerX+GvaiGeudlcqH6mVoL2Qz99nqDuMriMSgk6Tkv6l3gXkrUNblPr4Xq1Aq4g9xQ1DH+mtZpetsFtxKbonDqKY47iWL0wDsZRKwp7AD9NK4ptHD+t36g4JJmHEHKWMY69jGAvxzGf41gCl9Bey7Gao7tN6xKjfQgfEnUX+qGfCvNprybeHO0bbJJ6IfSTgnLyNRDBWlSKN76OKoz3lBjegGJ4e+nK+0Ip0YSzW5Xrqapuxl4RvhGKoap8Dxxn/dyDtnAtNMG7EM3Xbflu7MX3Yy++G1vx5Wq+Wzvz5dqKL9sv4ZfYOvA13Av2IrYDvs6wM7YyfKXmhDllLtlRNpEtYUv5BWwvG8FG2LrJgbI/7C+7wN5yMByMraqsIyvCirI4bEBeVVRHtqbf5rC5bCY7ya/5euuEvoRdqNEJfY23GbVbo/ZyvBwmv4EjqDoeDZNn5Q1ZVJ1F+dQPcoH8Xv6AxssafE0XhUUZcQ0qNIfNsdWQtahUAzWDZWR5WB5bO46kJWzJ6HpSdzAczBHUk1UYdT1UB9Yith6qAptQox6qBeuQVw81kedFiHRCp7woipNVWBaQH8pysJzMR2ZJtuVRFZgivdCLTTCnOWFO3mWFfC9SYAq238U68V78jgRV8shCsBBV31PfC71EdVKvpAUt2Ud1UsP5ru2EqsM+aiwci20S52CwnIRGwAnM6yQ0kNnLR95Z8pezV1T1YhZ7qZFqLPPeX45FE+BozslY9LVcJF/x5FyEfoTLyVuEXsmJ9DFWTUTT2ZvI1+dw1F/NVKvUVXhV/aQmq2+pPBn1hTvVHDgH21D6HAlHZu/3YTxDUT72p1FvKOoDvyV2KJqmInUW20g9hxr7ac+Bc1QWnE7sfjRNvVbB+iq8Sv+vVSFdWL9WhXWwXqSb6rawrf5JF9UVdFlYVufVu/V2vQAuwLcI3xF4RB/T3+oxeivcqvfqmbwhjONYxnF8afqhvqfT0Bv9QL1lLX2AflOWfqfDHVfJPKKvosvwuj4FT2H7D68FLf1M39FnsN1B1+F1rHfQM52hAxzhjgyqvCPrMv1cRY/pKyObj7Mtj4m9iq5jeaMzYabWjrGcreWcqeWclbHoR/gjZ2+SnMddMgmdhWfxT0ITZKh6IpupUNVMdYFdOPOhKFDdkIFsb8heXBHz5He05kljnUpGoJrK/nfcYVOl4XdcUSOJ7sL568KZHYFlHrZ59DGeO3EOnEPseO7bH9jOkU/gE2n6a6Z6wB5kzZK/y+1yFvpZXpP3ZHl1DX2sfsZyD9s9rB+r8qo+tvrqc/Wr3EPGr8hkrpL74f7s2DTZQN1D5dUe+TeePeh3+UL6aL1Ae4jaT9R2ZPppoD4j9jOq1oe1YW31IdZCqiKsiO0zWAAWwLNKbpWnqXg6u8YzWUiloQbqb3kUz99oFT1l0PKhv4k6TdR+lCZrUyEDZuD7kFqGPsZUQHnUBXiBvNPyX5kJM7Nr51J5GEce+q8IPdBDja1yJ1FbkamdKXOpZ6gQdS/If6jxDz0fhTvhTuLKsb54oZf1JwR5oZc1KkSGsyqFoHysVw9FOAynXYXYD+GHrDMu+Ujc5cv6LutPeVbLXDAXa06s9Ak3dLMmPRVbxW3xFAXKh2wNA7Nrx+ItgEylQqyE68RFVjKfOCJew9dU2CqqihHkj8jOvo01kMqx8qZYhfUmeiry0EsEVSKoUVWEiHLklCPjtbgvXsKX4q34UATg+RBVpdIIeriNfFT5EMsqtJXeXhPplm9FhAwQUSKOnDgy6osStOqjAOqWEYPgIDGV/Kn0cAS9pmI5WiOyrd2IDYAB1C4gcooisIioKxaKTWIv3CuWihSRgCcFFSD/gDgHzzHSEHosA8tk1xuEZyq6LyaJH0QemEd8ICaILmINXEO9nCJG5IP56KE3tk1wE30MIPYD+IGoQm97aS1FAxhFEaLqot54PmAUVVAKtTaLfXCf2C7CRS7hhV5q76X9A/yB7CL00gV2IfsDRhIOw8lOgDEwhnFsosZ2uJ2cfeKqOAPPiF/5nRHz4XzRSgwRc8UpeIo+u7A13EzeD/hbwVbU3k7er/BX2vlEG6LyoS54WolKsBJjLMHYU2AKZ6YMx9Qb9mbOBsGFcCEzF4W3ACzAvB7AshQuZabjsNSFdcmZL34T7WA70Uh8Lr4WP8IfGeNVcVmcgCcYe23RAGtt1IaxnsK6Ge1jHI3wVEK1Gdl8Wq1QJaI+p0IbNITsE/RwBs2n/aM4Bo9R4xS8DC9TqRG9t4QtqdQAfg2/psZd0UH0g/3Ecu6wu9lczvP+EV+THWAHfAtY52bxZjOL1bQZ69/nrJufs2rOyV4r56An/Mz6+AQ1U98T+TOxP+N7zFPjHU+LdzwrTuidPOVOoN26kq7Bk60S+lYX1wW0B3p0kg5yuB0BjiCkeQalaUNNy80zKcBRUpfi+6EkCtObeOL9pjahWSovz9AaPEVrUPEVbyLVeSOprv6TP/HVM4Un/xSemvt5QhfS+9Fr9l/zXN6PpvMsnc52IpqpLvJW855jri6awCbMymd8PVeH1bOtxURNWBNPSb6ki8FitAvyRV0elqdVHm8xrp1KnK9cyMuvNufJi/IJj4pVx6UHXWDddKgUlSlTWGV3yr/kSdbKk6ypKaqkqoanmiqsNsiD8rDcgP6SeWjHsgrHsgb/S6QDOsi/II8TcQH9w28Dkf+gnazIKWTkQnmo1U21hq2Vl19rVQaWUQ9kvCquWqh4VFI52BqWJC8W/wMZi47LwuR5qeLFelI+IuckcnAMD+QV/FcYYxlVWQkqCnVHBqtoVU4Fo+L02kE1gU3o85K8he8SeiRL0mM3eupG7SvyDp4r6BIVy1DhAZYr9BRMhUeyOONqTYXKsDJ9FKdyI9iIGi1gB9iBSnekUO/IfEelWzBa3ULB6iC1LjHGS8ziYfgIPmL+NnFdXOX6uaqeqljezArrWPSRfoolGAbTfqtsrjSPNhEe2kn8YolJQrV479pE7k9wFpzFtVYcT1uu5LbZb3l99Uq4kre5JKL7wr60L+t/eWu7jB7yfnaQ1hF0maiVtH5CR+jPQ/XdvJud4V45wz2zm/fBY/AYtgL0UBQW5YovoHNrJ3QyPh9vgG/5sn7LmMPwVYKVdEkqPec4HqC33CnJZORFBfDaKhkm0/ZQ4Tm9PifOqZ+ok/AkecfVcnUZXlYvyX+pcpCTg4znRBzP9r+ExndTnVab4Wa1Tj1Rd9RSuJSodVjmwXlqgfpHrVEH4UH1iPYitRguxrZZ/UJrM5pHrctK6JcoByNYSv8n0XF6FVphUzpeL1Ib1Hait5O9iNzf4e/YTsNf4C/UWoNvO9xOb7kZcTTHHK0T2ctBhWQUzS9es9DoQOzRbBNpK52q4pGDGcmtQ/Xy7HEvR5fZW86IFqB1/JZylOvQTTz/cESXkdD3lNKGQj8ich4jWID+UanY7zGSRHrLjUJ1Ib4jIvWHrKX1VbgM5G0lHBWQ3XiurxJNdXNdjeuoGme7OKwAK3DO9/ItsBPu5KpYxPdCc9icuHZ8L/bm+7E335Gt+VLtArvwBdsafQm/5Eu3I77esDdfxR1RF9iF2FBHmCPeEYoiHXlFkvCIvChQ9BGLxHq4XowUx8Vi8Sf8UzwWR8UlkQbTxDP2jmO5hNJEW9FCfAG/EF+ReRTvIrQeax8qtEBfUKUt3sXoT37PyPoTPaa9ntZX6E+iRtL6An0lQhmTk7E5HYGMMkt7HIKReUSiyC2c0ClCGXG0EFBgj2bsgTCQViheRVxYNhWtMDJCYSitE/KQ/EOeQKtllCqrWqoolEM1VpVUG9hGDVANVXv1DfxGDWKvMZb26Bvll29lEAxSbjIb4i2LWqq3VMoBc6ggqvilG7qp1AbvN/Abst3EDYKDaAcR3RK2pL2YcfwhD8hjci1cKzcyvj/lYrgY+5+MdDVcTWsj3iXErc/mElrrydgIN9LK0sIRy0zFOjzMXbwjB8zhiMYmHCEwxBEDY7DFonhmNhKvEwUzwx6sYSieZ26UIwEm8OzNJ4JEBE+wCJ5kX4tRYgPcwLvGCfFE/AX/4u3jmHgu0mE6bxyX4RP4BF870Ul8Cb/kveNHsp7D58S1xDIKjqLWb1ToBDsR9xdZ6TCdqE5sDZ+T9yVbww1kuHlHcDE2F2MMd0Q4LC0ZWxDPXLdwQRfvcF4sEkreHGNgEAziGNxCZ/tdbPOgcH4aazjKJU7KNXIzz4fNPCeiVU71Kc+zT3nmNFEDVVvYlqdQIzVYjYajefJ0gAPhQHxChSkndPIkKkfWYPIGE/dOOqn0TuakVmUqhMEw4tqSNRqOJiqMreFg8pxsDT8l6zdGsobn1ya5Dq7jiXsYy2/wN57zf8E1cI15osml2f51bI+jDfyWYt2ADkpLRzjimKc4h2TOojnzUSgBWwxXRBySMAFbHIphZoOJciEzwyYuHEU4ishoGSeLoGLyY/mJrA/ry0qwEtaPUTHZQw6VQ+AQ2V22lW3wt0WfyCwhZQJMIDtLxFEpS0TLTLFDZAnDTLEb7hYz4UzxE/xJHIQHyduBssQ0sVZcgBfEv2IM3plwphgvVrCdBWeJZURPw3sQPWDvIFHT0Bg4hohpaK2YpL5To9Qk9DXcoW7BW9gidD59C97C9qEuqD/QH6IqsIquC+vqyrq2bsy2NqoCq+CvjcrpT3RN/TX8Wk+Gk/UEOEG31uf1Bb0P7tP/wH/0AXhAn9M39F39Gr7WL/QGvYnYDWgynEyNDeh3+DuxG9A/8B9qbECbdCD3qw1t/R6+18pxnop3qXyXii+o+R6+1za0tR/69Sv9BUc7Sn2B+qkIlaBmyAg0HUpVB0sdZSK+YPs16q5ey1/kbvkaPZcdVQ1VCr1mv4Z6Lkup6XK+lFCS+QUVE2AC+5HyjbgmIuU1oaWUB8UNztwN8YYz8UD8B//DkoDnDXxDnCayK7FdxS5RUJp2QeTBd0OsJG8l1TxYdsFdIoPWSmFiu4p6sJ6YjG1XNieLF6ieKA6Li6HZLcOh4iy/oaI/7C+WsFdcVIaVaS3jmvkGfiP6cn2MFzPgDGyz4Dg4Dk8d5ue1rINqMCt1lGEN1RHrfGZIql+Yo/PM+03m/yZnO4IrpTKszNUUwVX0oe5Lle700F00Zm+c6Al7Zre6i2awmajBXk/RFDbNbjX7v/+nrhlshu0TrjJzjbXm6vsE1aYnc6Zvolf6sXqnQmCIDtLb1AF1SG1Du9QNdUr9C/9VZ9VjdVtdgBeI3YZvC9yi1quH6i6xD9EBlYbvArygrqkV6k/yVqBTRG2htR6tUEeo9S/8V+0mZzeeQ2gXe//i3422kH+bXi+gs/yOUO0susDeXfUGvqF1l+1uaKpoHaDTsOpspuEN0CH6HXxHaxTX6Aw5Co1kZRmVzZGsLh+w1sTBOFaVctx9n3CtO1m3bB3s8Ou2rEBm/enOClREFpfxMJ41pyorVX1YXzaAxbFWRZV4f+pOzZ5oGO9RDfC3Q22kJeJlDphDKpjJimWheLmTlSpT7EQW/Jl1aCfaDQ/R2olVEaPkIfG9OC8uwotinRjLNTYTziTmd763Z8PZtA+Jh0QdQt/zG4v3e2Ry1xHxPRorJqu+3LuT0XfwO1asyWgnb5E72UayauXTpfXHfMeURoVgZVap0uhjXQfVhXW5durw/VIYFsbWQH/Hd0kDVAu2ZgVqgL7TF/V+VpqL6AL8l++Si2i/vqVf6jfwDV8wG4mbACewIm3k+6Uv7IttI3EH4UFsG/Htg/uwBTl82sWTWzsy2c/UPmreos5F9C91fToTZlL7Jde0H/qxfcnaMkp9ifqqSPUDV0Ekq1YC+1+qurCuUnh6sO2LvlRv5Au5R75Bv8rP1YeqJr8P1QtZE72RP5CtqKLUAvkl2QlkJNBDlHTI6yIKpXLOUsVNeJP5P8TeU/iU85NDRuHJIU2EQ/4tugkHb+vXRSEZQbsQMv7rvL2nopsiQr4Vf8O/handDdvf4jtRH9an9Va8pPUWGeswUQKWwPNSnKP1En3H3lIxAA6gNQxWgVWIWi76idFwdPa1M5u1aiwaz95oVpfZaIaoy3G/kXWRYnY+p9UDmdl6w8wo9atcIC9ydm8y/zc5D5GsVpVhZa6YSFRI9xNNRA966kHV0bAn7EntJqKmaA6bY+sBm8KmeGqK8rQqsG/YnFYDrrQ6XFF1uOoaoNb09IrzehPd4jvTyXfQExWq3/Od9rc6DA/zvXZTnVPn4Xm+5Z6o9+oivMiX1na+8bbCrcQ+Iu4wPKzuqXR1HX86es8X4Gnyfkd/Ef17Nv8i46jag+0oOkfO31gOoz38tuLfg86Tf45eL6I77F2k6jl0lN91vt+Oonv8DhN9Dx3lGzFdBfKteJ2+U5H5kkxnDIEcT6j+hjVqhvwG/cCKMoTWMPSNLMxqEg/jWXs+YlZqcY37WbF8yOVox4rTnZWnOytRQda2BJjAU7EQ11YOmIPMafp7XUJPQ6X0bX1fP4fP9VN+z3n3f4qysJzWZ+FZ/OOJ34Om6V1wF/t74CF4SB+nyvdElEAVaR0i4zg6rT/V7XRH2FG31931FD0WjtU99VK9Tq+Cq/TP+iv87WF73ZXo7njboY56th6mR8AR+ge9nK3hD/pXMpdn81eyh5HXFXYlagr1foY/04NwPNchjmkcW0lGXFJP13f0M47sDrrPHu/6jmfIWO4z0jvojP6Wb+Lp/PZyZNPRNPZOcDR70S6qVCKiJJqO9QwZJ9Ah3Up30J/Dz/VnuofupcfBcXqqXqZ/0avhar1ed9LdiOqEWhH1OVGfoR56jp6hR8KRerheoRfTWoHmkLGa1nq0As9IsoejTlQdR9WpaBmjD2H82/R8PRfO1X/o0XqLXgPX6Im6ma6qW8AWurfegf8P+If+U5fXZXRD2FDX09WJnQgn6i/I3IF3C1rD70/mdw1aSn49zk8L9BU5X3B+GqJ29NebeZ+LZlN3bjZnc2YmkrcULuVM9CbvK/gVUfMZS2/Ym9gy9PkF/IJaVRlLPViP2C/ImwKn0EM9fO1gO3r+k9rL4XJGtF1v1vPgPL1Aj9GT9Fq4Vm/VzXUf3RK21NX0Tv0XUTvRdl1B19eNYKPsf9/9kowayPyP6FqitqKd7C1jrteiv8jvxDlqiUyeOaON0Jf0N4dzMA/1oe4KWpvRPGqZMz0JrcUznOw+qCWjm8feAtScnhtRoSyqwehaUrkaqkC7B9lfokm0zZVRHzViFOvp4S+0mSt+hB4Ch+iZcCZXfVfulCFwCJ6fsYxlrz33yxA0CMsq/Rvbjroz7KwHwLFEDUImoqfuB/vh+Y1aM+Gq7O3P7PUkchQchX8sGQPgAFoz9Cw9FA7lSpzBNTmLa3EkrW6oA9fiuGz/YK7rochYlnD9DtYDdRfYBdtgPLPgLGI/x9If9ucOWIJlMVxM/Cy2v2Drr7+B3xA5Dg6EA8nsxzgG8OvMXn8sxtOfSuJ/f//7+9/f//7+9/f/8Cf/f/en/vf3/8E//X/wz/F/+C/g/8VfIH//F/CH7SwEUgAA");function Nh(i){let e=il(Dh),t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=t.getUint16(0,!0),s=t.getUint16(2,!0),r=4+n*6,o=r+s*6,a=new Float32Array(s*9),l=new Float32Array(s*3),c=new Float64Array(s),h=0;for(let m=0;m<s;m++){let g=m*9;for(let M=0;M<3;M++){let A=4+t.getUint16(r+m*6+M*2,!0)*6;for(let N=0;N<3;N++)a[g+M*3+N]=t.getInt16(A+N*2,!0)/2048}let x=a[g+3]-a[g],p=a[g+4]-a[g+1],f=a[g+5]-a[g+2],S=a[g+6]-a[g],v=a[g+7]-a[g+1],b=a[g+8]-a[g+2],L=p*b-f*v,w=f*S-x*b,E=x*v-p*S,W=Math.hypot(L,w,E);c[m]=h+=W,W&&(l[3*m]=L/W,l[3*m+1]=w/W,l[3*m+2]=E/W)}let u=new Float32Array(i*7),d=0;for(let m=0;m<i;m++){let g=(m+Math.random())*h/i;for(;d<s-1&&c[d]<=g;)d++;let x=Math.sqrt(Math.random()),p=Math.random()*x;for(let f=0;f<3;f++){let S=d*9+f;u[m*7+f]=(1-x)*a[S]+(x-p)*a[S+3]+p*a[S+6],u[m*7+f+3]=l[3*d+f]}u[m*7+6]=e[o+d]}return u}async function wx(i,e){let t=document.querySelector("#error");function n(B){console.error(B),t.hidden=!1,t.replaceChildren(document.createTextNode("The stars need a little more time. "));let ge=document.createElement("button");ge.textContent="Retry",ge.onclick=()=>location.reload(),t.appendChild(ge),document.querySelector("#loading").classList.add("ready")}window.addEventListener("error",B=>n(B.error||B)),window.addEventListener("unhandledrejection",B=>n(B.reason));let s=document.querySelector("#scene"),r=document.querySelector("#scene-framing"),o=i.mobile,a=o?23e3:34e3,l=[];i.deer=Nh(a);for(let B=0;B<5;B++)l.push(_h(B,a,i)),e(91+B),(B===2||B===3)&&await new Promise(ge=>setTimeout(ge,0));let c=Bs(a,i.male);for(let B=0;B<c.positions.length;B+=3)c.positions[B]-=.18;let h=Bs(a,i.embraceHim);e(96);let u=new URLSearchParams(location.search),d=u.get("chapter")||u.get("shape")||"tree",m=Math.max(0,Sn.findIndex(B=>B.id===d)),g=new Or,x=new Xt(36,innerWidth/innerHeight,.1,110),p=new ws({alpha:!0,antialias:!1,powerPreference:"high-performance"});p.setPixelRatio(Math.min(devicePixelRatio,o?1.45:1.75)),p.toneMapping=Fs,p.toneMappingExposure=1.14,p.setClearColor(460044,0),p.domElement.setAttribute("aria-label","Interactive 3D Christmas starlight story for Qiu"),s.appendChild(p.domElement);let f=new oa(p);f.addPass(new la(g,x));let S=new ss(new ae(innerWidth,innerHeight),.52,.62,.78);f.addPass(S),f.addPass(new ca);let v=new ia(x,p.domElement);v.enableDamping=!0,v.dampingFactor=.045,v.enablePan=!1,v.enableZoom=!0,v.minDistance=8.4,v.maxDistance=17.5,v.minPolarAngle=Math.PI*.28,v.maxPolarAngle=Math.PI*.64,v.minAzimuthAngle=-.68,v.maxAzimuthAngle=.68;let b=new Ft;g.add(b);let L=Ih(g,p,o),w=Uh(b,p,B=>{v.enabled=!B}),E=wh(g,p,i.portrait,i.embraceHer);i=null,e(98);let W=Ah(g,p),M=new Ft;M.position.set(-.28,.13,.2),M.scale.set(1,1.07,1),g.add(M);let A=pa(M,p,!1);A.setOpacity(0);let N=Lh(g,p),J=0,{wishes:ie,shootingStars:U}=nl();document.body.dataset.portraitParticles=String(E.count);let F=Sn[m],D=F.mode==="embrace"?h:F.mode==="couple"?c:l[F.shape],V=new it,G=D.positions.slice(),X=D.positions.slice(),j=G.slice(),ee=G.slice(),pe=D.colors.slice(),H=D.colors.slice(),K=new Float32Array(a*4);for(let B=0;B<a;B++)K[B*4]=Math.random(),K[B*4+1]=Math.random()*.23,K[B*4+2]=Math.random(),K[B*4+3]=Math.random();let _e=Float32Array.from({length:a},(B,ge)=>ge>=Math.ceil(a*.74)?1:0);V.setAttribute("aPart",new Ee(_e,1)),V.setAttribute("aMaleDetail",new Ee(c.accent,1)),V.setAttribute("aEmbraceDetail",new Ee(h.accent,1)),V.setAttribute("position",new Ee(G,3)),V.setAttribute("aFrom",new Ee(G,3)),V.setAttribute("aTo",new Ee(X,3)),V.setAttribute("aC1",new Ee(j,3)),V.setAttribute("aC2",new Ee(ee,3)),V.setAttribute("aColorFrom",new Ee(pe,3)),V.setAttribute("aColorTo",new Ee(H,3)),V.setAttribute("aSeed",new Ee(K,4));let Re=F.mode==="couple"||F.mode==="embrace",Te=Re?.78:F.shape===1||F.shape===2?.82:1,de={uProgress:{value:1.4},uTime:{value:0},uDepartureTime:{value:0},uPixel:{value:p.getPixelRatio()},uViewport:{value:new ae(innerWidth,innerHeight)},uStyleFrom:{value:new R(0,0,Number(Re))},uStyleTo:{value:new R(0,0,Number(Re))},uEmbraceFrom:{value:+(F.mode==="embrace")},uEmbraceTo:{value:+(F.mode==="embrace")},uFlutterTarget:{value:F.mode==="sculpture"&&F.shape===2?1:0},uPortraitFrame:{value:new ut},uTargetFrame:{value:new ut},uScaleFrom:{value:Te},uScaleTo:{value:Te},uGalaxyReveal:{value:0},uOrbitLight:{value:new ae(1,1)},uBufferSize:{value:new ae}},oe=`
  attribute vec3 aFrom,aTo,aC1,aC2,aColorFrom,aColorTo;
  attribute vec4 aSeed;attribute float aPart;
  uniform float uProgress,uTime,uPixel,uFlutterTarget,uScaleFrom,uScaleTo,uDepartureTime;
  uniform float uGalaxyReveal;
  uniform vec2 uOrbitLight;
  uniform vec3 uStyleFrom,uStyleTo;
  uniform mat4 uPortraitFrame,uTargetFrame;
  ${Ch}
  ${Ph}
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
 `,me=new Qe({uniforms:de,transparent:!0,depthWrite:!1,blending:dt,vertexShader:oe+`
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
    gl_FragColor=vec4(vColor,vAlpha*kernel);}`}),Se=new yt(V,me);Se.frustumCulled=!1,g.add(Se);let C=o?180:280,te=o?20:28,q=new it,re=C*te*6,z={};function be(){if(!q.hasAttribute("position"))for(let[B,ge]of[["position",3],["aFrom",3],["aTo",3],["aC1",3],["aC2",3],["aColorFrom",3],["aColorTo",3],["aSeed",4],["aPart",1],["aLag",1],["aEdge",1]])z[B]=new Float32Array(re*ge),q.setAttribute(B,new Ee(z[B],ge))}let le=Array.from({length:C},(B,ge)=>Math.floor((ge+.5)*a/C)),y=new Qe({uniforms:de,transparent:!0,depthWrite:!1,side:Ut,blending:dt,vertexShader:oe+`attribute float aLag,aEdge;uniform vec2 uViewport;varying vec3 vColor;varying float vAlpha,vEdge;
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
   }`,fragmentShader:"varying vec3 vColor;varying float vAlpha,vEdge;void main(){float soft=exp(-vEdge*vEdge*3.8);gl_FragColor=vec4(vColor,vAlpha*soft);}"}),_=new _t(q,y);_.frustumCulled=!1,_.visible=!1,g.add(_);let O=new it;for(let[B,ge]of[["position",3],["aFrom",3],["aTo",3],["aC1",3],["aC2",3],["aColorFrom",3],["aColorTo",3],["aSeed",4],["aPart",1]])O.setAttribute(B,new Ee(new Float32Array(C*ge),ge));let se=new Qe({uniforms:de,transparent:!0,depthWrite:!1,blending:dt,vertexShader:oe+`varying vec3 vColor;varying float vAlpha;void main(){
   float t=progress(0.0),p=easeFlight(t),orbiting=uStyleTo.y*orbitMember();
   vec4 mv=modelViewMatrix*vec4(path(p,uTime),1.0);
   float settled=smoothstep(.62,1.0,t)*orbiting*uGalaxyReveal*uOrbitLight.y;
   vColor=mix(mix(aColorFrom*(1.0-uStyleFrom.z*.76),aColorTo*(1.0-uStyleTo.z*.76),p)*2.9,vec3(1.72,1.24,.70),settled);
   vAlpha=max(smoothstep(.02,.10,t)*(1.0-smoothstep(.90,1.0,t))*.84,settled*.50)*mix(1.0,orbitFade(uTime,aSeed),settled);
   gl_PointSize=clamp(mix(8.2+aSeed.x*5.2,5.2+aSeed.x*3.0,settled)*uPixel*(11.0/-mv.z),2.0,21.0);
   gl_Position=projectionMatrix*mv;
  }`,fragmentShader:"varying vec3 vColor;varying float vAlpha;void main(){float d=length(gl_PointCoord-.5)*2.0;if(d>1.0)discard;float core=exp(-d*d*32.0);float halo=exp(-d*d*5.0)*.26;gl_FragColor=vec4(vColor*(1.0+core),vAlpha*(core+halo));}"}),ne=new yt(O,se);ne.frustumCulled=!1,ne.visible=!1,g.add(ne);function Q(){be();let B=0,ge=[0,0,1,0,1,1],qe=[-1,1,-1,1,1,-1],Le=["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"];for(let Oe of le){let He=Le.map(gt=>V.attributes[gt].array.subarray(Oe*3,Oe*3+3)),ot=K.subarray(Oe*4,Oe*4+4);for(let gt=0;gt<te;gt++)for(let We=0;We<6;We++,B++){for(let lt=0;lt<Le.length;lt++)z[Le[lt]].set(He[lt],B*3);z.aPart[B]=_e[Oe],z.aSeed.set(ot,B*4),z.aLag[B]=(gt+ge[We])/te,z.aEdge[B]=qe[We]}}for(let Oe of Object.keys(z))q.attributes[Oe].needsUpdate=!0;for(let Oe=0;Oe<C;Oe++){let He=le[Oe];for(let ot of["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"])O.attributes[ot].array.set(V.attributes[ot].array.subarray(He*3,He*3+3),Oe*3);O.attributes.aPart.array[Oe]=_e[He],O.attributes.aSeed.array.set(K.subarray(He*4,He*4+4),Oe*4)}for(let Oe of Object.keys(O.attributes))O.attributes[Oe].needsUpdate=!0}let Pe=new Float32Array(a*3),ye=new Float32Array(a*3),Ae={value:new R};de.uFocus=Ae;let Ie=Th(g,p,Ae),Xe=new it,ce=1350,tt=new Float32Array(ce*3),P=new Float32Array(ce*3);for(let B=0;B<ce;B++){tt.set([(Math.random()-.5)*32,(Math.random()-.5)*22,-4-Math.random()*16],B*3);let ge=new Fe(B%5===0?"#e3a598":B%7===0?"#a9c7df":"#f4dfb8").multiplyScalar(.24+Math.random()*.44);P.set([ge.r,ge.g,ge.b],B*3)}Xe.setAttribute("position",new Ee(tt,3)),Xe.setAttribute("color",new Ee(P,3));let he=new yt(Xe,new Es({vertexColors:!0,size:.019,transparent:!0,opacity:.68,blending:dt,depthWrite:!1}));g.add(he);let ve=m,ue=!1,Ue=-100,et=2.75,ke=!1,$e=0,Me=!1,I=-100,fe=()=>Sn[ve],xe=()=>ue||fe().mode==="heart"||fe().mode==="finale",Be=()=>!ue&&fe().mode==="couple",De=()=>!ue&&fe().mode==="embrace",st=()=>Be()||De(),Ze=()=>!ue&&fe().mode==="finale",At=document.querySelector("#action"),Dt=document.querySelector("#form"),ft=document.querySelector("#number"),St=document.querySelector("#story-line"),Bt=document.querySelector("#interact"),bi=document.querySelector("#scatter-toggle"),ma=document.querySelector("#scatter-label"),Si=document.querySelector("#chapter-rail"),ks=Sn.map((B,ge)=>{let qe=document.createElement("button");return qe.type="button",qe.className="rail-dot",qe.title=B.label,qe.setAttribute("aria-label",B.label),qe.addEventListener("click",Le=>{Le.stopPropagation(),Ce(ge,!1)}),Si.appendChild(qe),qe});function Qn(){let B=fe(),ge=B.mode==="sculpture";if(ft.textContent=`0${ve+1} / 0${Sn.length}`,Dt.textContent=ue?B.galaxy===at.RIBBON?"A Milky Way of wishes":B.galaxy===at.HEART?"A heart made of stars":"An endless sea of starlight":B.title,At.textContent=ue?"\u8F7B\u89E6\uFF0C\u7EE7\u7EED\u4E0B\u4E00\u5E55":B.action,bi.hidden=!ge,ge&&(ma.textContent=ue?"\u51DD\u805A\u661F\u5149":"\u6563\u5F00\u661F\u6D77",bi.setAttribute("aria-pressed",String(ue))),St){let qe=ue?"\u661F\u6CB3\u6F2B\u5377\uFF0C\u4E07\u5343\u5FAE\u5149\u7686\u4E3A\u4F60\u95EA\u70C1":B.story;St.textContent!==qe&&(St.classList.remove("visible"),requestAnimationFrame(()=>{St.textContent=qe,St.classList.add("visible")}))}ks.forEach((qe,Le)=>{qe.classList.toggle("active",Le===ve),qe.classList.toggle("passed",Le<ve)}),document.body.dataset.ending=De()?"embrace":Be()?"couple":Ze()?"finale":"none",document.body.dataset.shape=String(B.shape),document.body.dataset.chapter=B.id,document.body.dataset.phase=Ze()?"4":st()?"3":xe()?"1":"0"}let as=r.getBoundingClientRect();function Ti(){let{width:B,height:ge}=as,qe=B/Math.max(1,ge),Le=innerWidth<=600,Oe=fe(),He=Be(),ot=De(),gt=(Le||qe<1.25)&&!ue&&Oe.id==="reindeer",We=ot?3.85:He?4.62:gt?9.4:7.85,lt=Le?Oe.camera.distMobile:Oe.camera.distDesktop;return{x:He||ot?-.96:gt?.6:Oe.camera.x,y:ot?Le?.24:.14:He?Le?.64:.44:Oe.camera.y,azimuth:Le?Oe.camera.azimuth*.45:Oe.camera.azimuth,distance:Math.max(lt,We/(2*Math.tan(je.degToRad(18))*qe))}}function wi(B){let ge=r.getBoundingClientRect(),Le=Ti().distance*Math.tan(je.degToRad(18))/Math.max(1,ge.height),Oe=ge.width<=600;return{x:Le*ge.width*1.12,y:Le*(Ze()?innerHeight:ge.height)*1.08,mobile:Oe,portraitX:!Ze()&&(Oe||B===at.HEART)?E.group.position.x:void 0}}function ei(B){let ge=wi(B),qe=rs(Pe,ye,B,ge);return Ie.refresh(B,ge),qe}let Ai=new Float32Array(3),T=new R;function k(B,ge,qe){let Le=B*3,Oe=B*4;if(de.uFlutterTarget.value&&_e[B])return Rh(ge,X[Le],X[Le+1],X[Le+2],Ai),qe.fromArray(Ai).applyMatrix4(de.uPortraitFrame.value);let He=de.uStyleTo.value;if(He.y&&K[Oe+3]<.14)return Eh(ge,K[Oe],K[Oe+2],K[Oe+3],Ai),qe.fromArray(Ai).applyMatrix4(de.uPortraitFrame.value);if(He.x){let ot=Math.sin(ge*.09)*.045,gt=Math.cos(ot),We=Math.sin(ot),lt=K[Oe],Jt=K[Oe+2];return qe.set(gt*X[Le]+We*X[Le+2]+Math.sin(ge*.38+lt*17)*.026,X[Le+1]+Math.cos(ge*.31+Jt*12)*.026,-We*X[Le]+gt*X[Le+2]+Math.sin(ge*.29+lt*11)*.026)}return qe.fromArray(X,Le).applyMatrix4(de.uTargetFrame.value)}function Z(){let B=fe(),ge=st()?{x:0,y:0,scale:1,width:1}:B.stage;b.position.set(ge.x,ge.y,0),b.scale.set(ge.scale*(ge.width||1),ge.scale,ge.scale),b.rotation.set(0,0,0),$()}function $(){b.updateMatrixWorld(!0),de.uTargetFrame.value.copy(b.matrixWorld)}function Y(B,ge,qe){let Le=de.uTime.value;de.uDepartureTime.value=Le;let Oe=Ze(),He=st(),ot=De();E.setGalaxyMode(ge&&!Oe);for(let We=0;We<a;We++)k(We,Le,T).toArray(G,We*3);pe.set(H),de.uStyleFrom.value.copy(de.uStyleTo.value),de.uEmbraceFrom.value=de.uEmbraceTo.value,de.uScaleFrom.value=de.uScaleTo.value;let gt=ge&&!Oe&&(qe===at.HEART||innerWidth<=600&&qe===at.SPIRAL);de.uOrbitLight.value.set(de.uOrbitLight.value.y,gt?.62:1),de.uGalaxyReveal.value=0,X.set(B.positions),H.set(B.colors),de.uStyleTo.value.set(Number(ge),Number(ge&&!Oe),Number(He)),de.uEmbraceTo.value=Number(ot),de.uFlutterTarget.value=+(!ge&&!He&&fe().shape===2),de.uScaleTo.value=He?.78:!ge&&(fe().shape===1||fe().shape===2)?.82:1,$e=0,Z();for(let We=0;We<a;We++){let lt=We*3,Jt=G[lt],Kt=G[lt+1],jt=G[lt+2],Qt=Le+et*(1+K[We*4+1])/1.24,{x:os,y:ti,z:ni}=k(We,Qt,T),Vs=We%2?1:-1,Gs=(ge?1.48:1.15)*(.55+K[We*4]*1.75),ls=os-Jt,ii=ni-jt,Hs=K[We*4+2]*Math.PI*2,Qo=Math.cos(Hs)*Gs,el=Math.sin(Hs)*Gs;j[lt]=Jt+ls*.14+Qo-ii*.24*Vs,j[lt+1]=Kt+(ti-Kt)*.14+Math.sin(Hs)*1.5,j[lt+2]=jt+ii*.14+el+ls*.24*Vs,ee[lt]=Jt+ls*.78-el*.62,ee[lt+1]=Kt+(ti-Kt)*.83+Math.cos(Hs)*.85,ee[lt+2]=jt+ii*.78+Qo*.62}for(let We of["aFrom","aTo","aC1","aC2","aColorFrom","aColorTo"])V.attributes[We].needsUpdate=!0;de.uProgress.value=0,ke=!0,_.visible=!0,ne.visible=!0,Q(),Ue=performance.now()/1e3,document.body.dataset.transition="moving"}function Ce(B,ge=!1){if(ke||Bt.disabled)return;let qe=Ze();ve=(B%Sn.length+Sn.length)%Sn.length;let Le=fe();if(ue=ge&&Le.mode==="sculpture",L.setMood(Le.aurora),Le.mode==="finale")ei(at.SPIRAL),E.setFinale(!0,wi(at.SPIRAL)),ie.setFinale(!0),Y({positions:Pe,colors:ye},!0,at.SPIRAL);else if(E.setEmbrace(Le.mode==="embrace"),qe?(ie.setFinale(!1,Le.wishIndex),E.setFinale(!1)):ie.next(Le.wishIndex),Le.mode==="embrace")Y(h,!1,at.HEART);else if(Le.mode==="couple")Y(c,!1,at.SPIRAL);else if(Le.mode==="heart"||ue){let Oe=Le.mode==="heart"?at.HEART:Le.galaxy;ei(Oe),Y({positions:Pe,colors:ye},!0,Oe)}else Y(l[Le.shape],!1,Le.galaxy);Qn()}function Ne(){ke||Bt.disabled||Ce(ve+1,!1)}function Ve(){ke||Bt.disabled||fe().mode==="sculpture"&&Ce(ve,!ue)}Bt.addEventListener("click",Ne),bi.addEventListener("click",Ve),window.addEventListener("keydown",B=>{if(!w.isOpen&&B.target===document.body){if(B.code==="KeyP"){st()||Ze()?Ne():(E.celebrate(),ie.next());return}B.code==="ArrowRight"||B.code==="Space"||B.code==="Enter"?(B.preventDefault(),Ne()):B.code==="ArrowLeft"?(B.preventDefault(),Ce(ve-1,!1)):B.code==="KeyG"&&Ve()}});let ze=null,Ke=!1,Je=0;p.domElement.addEventListener("pointerdown",B=>{w.isOpen||(ze=[B.clientX,B.clientY],Ke=!1,L.spawnPointerSpark(B.clientX,B.clientY,x,p.domElement,4))}),p.domElement.addEventListener("pointermove",B=>{if(w.isOpen)return;ze&&Math.hypot(B.clientX-ze[0],B.clientY-ze[1])>6&&(Ke=!0),ze||w.handleMove(B.clientX,B.clientY,x,p.domElement);let ge=performance.now();ge-Je>32&&(Je=ge,L.spawnPointerSpark(B.clientX,B.clientY,x,p.domElement,Ke?2:1))}),p.domElement.addEventListener("pointerup",B=>{ze&&!Ke&&!w.isOpen&&(w.handleTap(B.clientX,B.clientY,x,p.domElement)?L.spawnPointerSpark(B.clientX,B.clientY,x,p.domElement,14):st()||Ze()?Ne():E.hitTest(B.clientX,B.clientY,x,p.domElement)?(E.celebrate(),ie.next(),L.spawnPointerSpark(B.clientX,B.clientY,x,p.domElement,12)):Ne()),ze=null}),p.domElement.addEventListener("pointercancel",()=>{ze=null}),v.addEventListener("start",()=>{Me=!0}),v.addEventListener("end",()=>{Me=!1,I=performance.now()/1e3}),L.setMood(F.aurora);let Ge=Ti();x.position.set(Ge.x+Math.sin(Ge.azimuth)*Ge.distance,Ge.y+.25,Math.cos(Ge.azimuth)*Ge.distance),v.target.set(Ge.x,Ge.y,0),v.update(),Z(),E.group.position.set(-1.95,-.33,.15),E.group.scale.setScalar(.95);let ht=1;function zt(){let B=s.getBoundingClientRect(),ge=r.getBoundingClientRect();as=ge;let qe=Math.max(1,B.width),Le=Math.max(1,B.height),Oe=Math.max(1,ge.height);x.setViewOffset(qe,Oe,0,B.top-ge.top,qe,Le),ht=Math.min(1,Oe/Le),p.setSize(qe,Le);let He=p.getDrawingBufferSize(de.uBufferSize.value);if(f.setSize(He.x/p.getPixelRatio(),He.y/p.getPixelRatio()),de.uPixel.value=p.getPixelRatio()*ht,de.uViewport.value.set(qe,Le),o){let ot=p.getPixelRatio()*.7;S.setSize(Math.round(qe*ot),Math.round(Le*ot))}if(xe()&&!ke){let ot=Ze()?at.SPIRAL:fe().mode==="heart"?at.HEART:fe().galaxy;ei(ot),Ze()&&E.refreshFinale(wi(at.SPIRAL)),X.set(Pe),H.set(ye),V.attributes.aTo.needsUpdate=!0,V.attributes.aColorTo.needsUpdate=!0}}if(zt(),window.addEventListener("resize",zt),F.mode==="embrace")E.setEmbrace(!0,!0),ie.next(F.wishIndex);else if(F.mode==="heart"){ei(at.HEART),X.set(Pe),H.set(ye),G.set(Pe),pe.set(ye),de.uStyleFrom.value.set(1,1,0),de.uStyleTo.value.set(1,1,0),de.uGalaxyReveal.value=1,E.setGalaxyMode(!0);for(let B of["aFrom","aTo","aColorFrom","aColorTo"])V.attributes[B].needsUpdate=!0}else if(F.mode==="finale"){ei(at.SPIRAL),X.set(Pe),H.set(ye),G.set(Pe),pe.set(ye),de.uStyleFrom.value.set(1,0,0),de.uStyleTo.value.set(1,0,0),de.uGalaxyReveal.value=1,E.setFinale(!0,wi(at.SPIRAL)),ie.setFinale(!0);for(let B of["aFrom","aTo","aColorFrom","aColorTo"])V.attributes[B].needsUpdate=!0}else F.wishIndex&&ie.next(F.wishIndex);let Tt=performance.now()/1e3;function un(){if(Ze())return[];let B=p.domElement.getBoundingClientRect(),ge=[];function qe(He,ot){let gt=1/0,We=-1/0,lt=1/0,Jt=-1/0,Kt=new R;for(let jt of[He.min.x,He.max.x])for(let Qt of[He.min.y,He.max.y])for(let os of[He.min.z,He.max.z]){Kt.set(jt,Qt,os).applyMatrix4(ot).project(x);let ti=B.left+(Kt.x*.5+.5)*B.width,ni=B.top+(-Kt.y*.5+.5)*B.height;gt=Math.min(gt,ti),We=Math.max(We,ti),lt=Math.min(lt,ni),Jt=Math.max(Jt,ni)}ge.push({left:gt-8,right:We+8,top:lt-10,bottom:Jt+8})}let Le=E.group.children[0].geometry;if(Le.boundingBox||Le.computeBoundingBox(),qe(Le.boundingBox,E.group.matrixWorld),xe())return ge;let Oe=De()?h:Be()?c:l[fe().shape];return Oe.bounds||(Oe.bounds=new In().setFromBufferAttribute(new Ee(Oe.positions,3))),qe(Oe.bounds,b.matrixWorld),ge}let mt=-100,Ye=new R;function Ei(){requestAnimationFrame(Ei);let B=performance.now()/1e3,ge=Math.min(.05,B-Tt);if(Tt=B,de.uTime.value=B,ke){let jt=(B-Ue)/et*1.24;if(de.uProgress.value=jt,jt>=1.24){de.uProgress.value=1.4,ke=!1;let Qt=xe()&&!Ze();_.visible=Qt,ne.visible=Qt,document.body.dataset.transition="settled"}}let qe=xe(),Le=Be(),Oe=De(),He=Le||Oe,ot=Ze();if(!ke&&!Me&&!qe&&!He){$e+=ge;let jt=je.smoothstep($e,0,1.4),Qt=fe().shape;b.rotation.y=Math.sin($e*(Qt===0?.14:.18))*(Qt===0?.28:.2)*jt,b.rotation.z=Math.sin(B*.18)*.008*jt,$()}let gt=Ti(),We=ke?ge*je.smoothstep(B-Ue,.25,1.05):ge,lt=je.damp(v.target.x,gt.x,2.4,We),Jt=je.damp(v.target.y,gt.y,2.4,We);if(x.position.x+=lt-v.target.x,x.position.y+=Jt-v.target.y,v.target.set(lt,Jt,0),!Me&&(B-I>5.5||ke)){Ye.copy(x.position).sub(v.target);let jt=Ye.length(),Qt=je.damp(jt,gt.distance,2.2,We),os=Math.atan2(Ye.x,Math.max(.001,Ye.z)),ti=gt.azimuth+Math.sin(B*.14)*.035,ni=je.damp(os,ti,1.35,We),Vs=Math.hypot(Ye.x,Ye.z),Gs=Math.atan2(Ye.y,Math.max(.001,Vs)),ls=.018+Math.sin(B*.11)*.008,ii=je.damp(Gs,ls,1.5,We);x.position.set(v.target.x+Math.sin(ni)*Math.cos(ii)*Qt,v.target.y+Math.sin(ii)*Qt,v.target.z+Math.cos(ni)*Math.cos(ii)*Qt)}he.rotation.z=Math.sin(B*.035)*.015,v.update(),E.update(B,ge,x,ht),de.uPortraitFrame.value.copy(E.group.matrixWorld),!He&&!ot?(Ae.value.set(.08,1.95,.13).applyMatrix4(E.group.matrixWorld).project(x),Ae.value.z=.82*x.projectionMatrix.elements[5]/Math.max(1,x.position.distanceTo(v.target))):Ae.value.z=0;let Kt=ke?0:je.smoothstep(B-Ue-et,0,.55);de.uGalaxyReveal.value=qe?Ue<0?1:Kt:0,Ie.update(B,ge,de.uGalaxyReveal.value),J=je.damp(J,He?innerWidth<=600?.72:.88:0,3,ge),M.position.x=je.damp(M.position.x,Oe?-.96:-.28,3,ge),A.setOpacity(J),M.quaternion.copy(x.quaternion),A.update(B,ht),N.update(B,ge,He&&!ke,ht),L.update(B,ge,{showFloor:!qe&&!ot,isCouple:Le&&!ke,isEmbrace:Oe&&!ke,framingRatio:ht}),w.update(B,ge,fe().id==="tree"&&!ue&&!ke,ht),W.update(B),he.visible=innerWidth>600,f.render(),B-mt>.5&&(U.setSceneExclusions(un()),mt=B)}Qn(),document.body.dataset.maleParticles=String(a),document.body.dataset.shapeCount=String(Sn.length),document.body.dataset.transition="settled",document.body.dataset.particles=String(a),Ei(),e(100),document.body.dataset.sceneReady="true",Bt.disabled=!1,document.body.dataset.openingMs=String(Math.round(performance.now()))}export{wx as startScene};
/*! For license information please see app-BVE5747C.js.LEGAL.txt */

/* Swing gate 3D: archivo armado desde swing-gate/src3d. Incluye three.js r188 (licencia MIT, © three.js authors). */
(()=>{var Yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ju=0,Qc=1,Ku=2;var _s=1,Qu=2,dr=3,Qi=0,on=1,je=2,xs=0,pr=1,th=2,eh=3,nh=4,tf=5;var vs=100,ef=101,nf=102,sf=103,rf=104,af=200,of=201,lf=202,cf=203,ih=204,sh=205,hf=206,uf=207,ff=208,df=209,pf=210,mf=211,gf=212,_f=213,xf=214,So=0,bo=1,To=2,Zs=3,Ao=4,wo=5,Eo=6,Ro=7,nl=0,vf=1,yf=2,Ti=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,Sa=7;var uh=300,Oi=301,ts=302,ba=303,Ta=304,gi=1e3,pi=1001,Co=1002,qe=1003,il=1004;var fh=1005;var En=1006,Mf=1007;var ys=1008;var Pn=1009,dh=1010,ph=1011,mr=1012,sl=1013,si=1014,_n=1015,ri=1016,rl=1017,al=1018,Ms=1020,mh=35902,gh=35899,_h=1021,xh=1022,zn=1023,_i=1026,Ai=1027,ol=1028,ll=1029,es=1030,cl=1031;var hl=1033,Aa=33776,wa=33777,Ea=33778,Ra=33779,ul=35840,fl=35841,dl=35842,pl=35843,ml=36196,gl=37492,_l=37496,xl=37488,vl=37489,Ca=37490,yl=37491,Ml=37808,Sl=37809,bl=37810,Tl=37811,Al=37812,wl=37813,El=37814,Rl=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Nl=37821,Ul=36492,Fl=36494,Ol=36495,Bl=36283,zl=36284,Pa=36285,kl=36286;var Hr=2300,Po=2301,yo=2302,Gc=2303,Vc=2400,Hc=2401,Wc=2402;var Sf=3200;var Ia=0,bf=1,Bi="",Ke="srgb",Wr="srgb-linear",Xr="linear",Ie="srgb";var Mo=7680;var Tf=519,Af=512,wf=513,Ef=514,vh=515,Rf=516,Cf=517,yh=518,Mh=519,Sh=35044,Ss=35048;var bh="300 es",Wn=2e3,Js=2001;function np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pf(){let i=qr("canvas");return i.style.display="block",i}var hu={},Ks=null;function Yr(...i){let t="THREE."+i.shift();Ks?Ks("log",t,...i):console.log(t,...i)}function If(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ne(...i){i=If(i);let t="THREE."+i.shift();if(Ks)Ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=If(i);let t="THREE."+i.shift();if(Ks)Ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function mi(...i){let t=i.join(" ");t in hu||(hu[t]=!0,ne(...i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[So]:So,[To]:Eo,[Ao]:Ao,[Zs]:wo,[bo]:bo,[Eo]:To,[Ro]:Ro,[wo]:Zs},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,zr=Math.PI/180,Qs=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function Th(i,t){return(i%t+t)%t}function rp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ap(i,t,e){return i!==t?(e-i)/(t-i):0}function kr(i,t,e){return(1-e)*i+e*t}function op(i,t,e,n){return kr(i,t,1-Math.exp(-e*n))}function lp(i,t=1){return t-Math.abs(Th(i,t*2)-t)}function cp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function up(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fp(i,t){return i+Math.random()*(t-i)}function dp(i){return i*(.5-Math.random())}function pp(i){i!==void 0&&(uu=i);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mp(i){return i*zr}function gp(i){return i*Qs}function _p(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function La(i){return Math.pow(2,Math.floor(Math.log2(i)))}function vp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),d=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*f,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*f,o*c);break;case"XZX":i.set(o*f,l*d,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*d,o*c);break;case"ZYZ":i.set(l*d,l*p,o*f,o*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ah(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var bs={DEG2RAD:zr,RAD2DEG:Qs,generateUUID:zi,clamp:he,euclideanModulo:Th,mapLinear:rp,inverseLerp:ap,lerp:kr,damp:op,pingpong:lp,smoothstep:cp,smootherstep:hp,randInt:up,randFloat:fp,randFloatSpread:dp,seededRandom:pp,degToRad:mp,radToDeg:gp,isPowerOfTwo:_p,ceilPowerOfTwo:xp,floorPowerOfTwo:La,setQuaternionFromProperEuler:vp,normalize:wh,denormalize:Ah},Lh=class Lh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;var It=Lh,Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],d=r[a+2],_=r[a+3];if(h!==_||l!==u||c!==p||f!==d){let g=l*u+c*p+f*d+h*_;g<0&&(u=-u,p=-p,d=-d,_=-_,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,l=l*m+u*o,c=c*m+p*o,f=f*m+d*o,h=h*m+_*o}else{l=l*m+u*o,c=c*m+p*o,f=f*m+d*o,h=h*m+_*o;let M=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=M,c*=M,f*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+f*h+l*p-c*u,t[e+1]=l*d+f*u+c*h-o*p,t[e+2]=c*d+f*p+o*u-l*h,t[e+3]=f*d-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*p*d,this._y=c*p*h-u*f*d,this._z=c*f*d+u*p*h,this._w=c*f*h-u*p*d;break;case"YXZ":this._x=u*f*h+c*p*d,this._y=c*p*h-u*f*d,this._z=c*f*d-u*p*h,this._w=c*f*h+u*p*d;break;case"ZXY":this._x=u*f*h-c*p*d,this._y=c*p*h+u*f*d,this._z=c*f*d+u*p*h,this._w=c*f*h-u*p*d;break;case"ZYX":this._x=u*f*h-c*p*d,this._y=c*p*h+u*f*d,this._z=c*f*d-u*p*h,this._w=c*f*h+u*p*d;break;case"YZX":this._x=u*f*h+c*p*d,this._y=c*p*h+u*f*d,this._z=c*f*d-u*p*h,this._w=c*f*h-u*p*d;break;case"XZY":this._x=u*f*h-c*p*d,this._y=c*p*h-u*f*d,this._z=c*f*d+u*p*h,this._w=c*f*h+u*p*d;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var j=Dh,mc=new j,fu=new Rn,Nh=class Nh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],p=n[5],d=n[8],_=s[0],g=s[3],m=s[6],M=s[1],T=s[4],S=s[7],w=s[2],b=s[5],x=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*g+o*T+l*b,r[6]=a*m+o*S+l*x,r[1]=c*_+f*M+h*w,r[4]=c*g+f*T+h*b,r[7]=c*m+f*S+h*x,r[2]=u*_+p*M+d*w,r[5]=u*g+p*T+d*b,r[8]=u*m+p*S+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,p=c*r-a*l,d=e*h+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=h*_,t[1]=(s*c-f*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var le=Nh,gc=new le,du=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),i}var Me=yp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=qr("canvas")),Ps.width=t.width,Ps.height=t.height;let s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ni(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ni(e[n]/255)*255):e[n]=Ni(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mp=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Sp=0,xc=new j,gn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=En,a=ys,o=zn,l=Pn,c=i.DEFAULT_ANISOTROPY,f=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=zi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=uh;gn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],d=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(p+1)/2,w=(m+1)/2,b=(f+u)/4,x=(h+_)/4,E=(d+g)/4;return T>S&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=E/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-d)*(g-d)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(g-d)/M,this.y=(h-_)/M,this.z=(u-f)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Fe=Uh,Lo=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Lo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var el=class el{constructor(t,e,n,s,r,a,o,l,c,f,h,u,p,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,p,d,_,g)}set(t,e,n,s,r,a,o,l,c,f,h,u,p,d,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=p,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new el().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*h,d=o*f,_=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,p=l*h,d=c*f,_=c*h;e[0]=u+_*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=p*o-d,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,p=l*h,d=c*f,_=c*h;e[0]=u-_*o,e[4]=-a*h,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*f,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,p=a*h,d=o*f,_=o*h;e[0]=l*f,e[4]=d*c-p,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,d=o*l,_=o*c;e[0]=l*f,e[4]=_-u*h,e[8]=d*h+p,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*h+d,e[10]=u-_*h}else if(t.order==="XZY"){let u=a*l,p=a*c,d=o*l,_=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+_,e[5]=a*f,e[9]=p*h-d,e[2]=d*h-p,e[6]=o*f,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bp,t,Tp)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Wi.crossVectors(n,Dn),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Wi.crossVectors(n,Dn)),Wi.normalize(),Va.crossVectors(Dn,Wi),s[0]=Wi.x,s[4]=Va.x,s[8]=Dn.x,s[1]=Wi.y,s[5]=Va.y,s[9]=Dn.y,s[2]=Wi.z,s[6]=Va.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],p=n[13],d=n[2],_=n[6],g=n[10],m=n[14],M=n[3],T=n[7],S=n[11],w=n[15],b=s[0],x=s[4],E=s[8],U=s[12],P=s[1],D=s[5],z=s[9],R=s[13],I=s[2],L=s[6],X=s[10],O=s[14],nt=s[3],J=s[7],et=s[11],at=s[15];return r[0]=a*b+o*P+l*I+c*nt,r[4]=a*x+o*D+l*L+c*J,r[8]=a*E+o*z+l*X+c*et,r[12]=a*U+o*R+l*O+c*at,r[1]=f*b+h*P+u*I+p*nt,r[5]=f*x+h*D+u*L+p*J,r[9]=f*E+h*z+u*X+p*et,r[13]=f*U+h*R+u*O+p*at,r[2]=d*b+_*P+g*I+m*nt,r[6]=d*x+_*D+g*L+m*J,r[10]=d*E+_*z+g*X+m*et,r[14]=d*U+_*R+g*O+m*at,r[3]=M*b+T*P+S*I+w*nt,r[7]=M*x+T*D+S*L+w*J,r[11]=M*E+T*z+S*X+w*et,r[15]=M*U+T*R+S*O+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],p=t[14],d=t[3],_=t[7],g=t[11],m=t[15],M=l*p-c*u,T=o*p-c*h,S=o*u-l*h,w=a*p-c*f,b=a*u-l*f,x=a*h-o*f;return e*(_*M-g*T+m*S)-n*(d*M-g*w+m*b)+s*(d*T-_*w+m*x)-r*(d*S-_*b+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],p=t[11],d=t[12],_=t[13],g=t[14],m=t[15],M=e*o-n*a,T=e*l-s*a,S=e*c-r*a,w=n*l-s*o,b=n*c-r*o,x=s*c-r*l,E=f*_-h*d,U=f*g-u*d,P=f*m-p*d,D=h*g-u*_,z=h*m-p*_,R=u*m-p*g,I=M*R-T*z+S*D+w*P-b*U+x*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return t[0]=(o*R-l*z+c*D)*L,t[1]=(s*z-n*R-r*D)*L,t[2]=(_*x-g*b+m*w)*L,t[3]=(u*b-h*x-p*w)*L,t[4]=(l*P-a*R-c*U)*L,t[5]=(e*R-s*P+r*U)*L,t[6]=(g*S-d*x-m*T)*L,t[7]=(f*x-u*S+p*T)*L,t[8]=(a*z-o*P+c*E)*L,t[9]=(n*P-e*z-r*E)*L,t[10]=(d*b-_*S+m*M)*L,t[11]=(h*S-f*b-p*M)*L,t[12]=(o*U-a*D-l*E)*L,t[13]=(e*D-n*U+s*E)*L,t[14]=(_*T-d*w-g*M)*L,t[15]=(f*w-h*T+u*M)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,p=r*f,d=r*h,_=a*f,g=a*h,m=o*h,M=l*c,T=l*f,S=l*h,w=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(p+S)*w,s[2]=(d-T)*w,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(u+m))*b,s[6]=(g+M)*b,s[7]=0,s[8]=(d+T)*x,s[9]=(g-M)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Is.set(s[0],s[1],s[2]).length(),o=Is.set(s[4],s[5],s[6]).length(),l=Is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,f=1/o,h=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=f,Kn.elements[5]*=f,Kn.elements[6]*=f,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===Wn)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Js)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===Wn)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===Js)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};el.prototype.isMatrix4=!0;var we=el,Is=new j,Kn=new we,bp=new j(0,0,0),Tp=new j(1,1,1),Wi=new j,Va=new j,Dn=new j,mu=new we,gu=new Rn,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,_u=new j,Ls=new Rn,Ci=new we,Ha=new j,Cr=new j,wp=new j,Ep=new Rn,xu=new j(1,0,0),vu=new j(0,1,0),yu=new j(0,0,1),Mu={type:"added"},Rp={type:"removed"},Ds={type:"childadded",child:null},vc={type:"childremoved",child:null},yc=!0,Mc=!0,an=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new xi,n=new Rn,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new le}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(xu,t)}rotateY(t){return this.rotateOnAxis(vu,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xu,t)}translateY(t){return this.translateOnAxis(vu,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ha.copy(t):Ha.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Cr,Ha,this.up):Ci.lookAt(Ha,Cr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ci),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};an.DEFAULT_UP=new j(0,1,0);var $e=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},os={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Th(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sc(a,r,t+1/3),this.g=Sc(a,r,t),this.b=Sc(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ni(t.r),this.g=Ni(t.g),this.b=Ni(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Me.workingToColorSpace(Mn.copy(this),t),Math.round(he(Mn.r*255,0,255))*65536+Math.round(he(Mn.g*255,0,255))*256+Math.round(he(Mn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Ke){Me.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(os),Qn.s===0&&(Qn.h=os.h),os.s===0&&(os.h=Qn.h);let n=kr(Qn.h,os.h,e),s=kr(Qn.s,os.s,e),r=kr(Qn.l,os.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Jt;Jt.NAMES=Nf;var jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new j,Pi=new j,bc=new j,Ii=new j,Ns=new j,Us=new j,Su=new j,Tc=new j,Ac=new j,wc=new j,Ec=new Fe,Rc=new Fe,Cc=new Fe,ir=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Pi.subVectors(n,e),bc.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Pi),l=ti.dot(bc),c=Pi.dot(Pi),f=Pi.dot(bc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*f)*u,d=(a*f-o*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ec.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ec.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ec,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Pi.subVectors(t,e),ti.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Us.subVectors(r,n),Tc.subVectors(t,n);let l=Ns.dot(Tc),c=Us.dot(Tc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let f=Ns.dot(Ac),h=Us.dot(Ac);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ns,a);wc.subVectors(t,r);let p=Ns.dot(wc),d=Us.dot(wc);if(d>=0&&p<=d)return e.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Us,o);let g=f*d-p*h;if(g<=0&&h-f>=0&&p-d>=0)return Su.subVectors(r,s),o=(h-f)/(h-f+(p-d)),e.copy(s).addScaledVector(Su,o);let m=1/(g+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),Xa.subVectors(this.max,Pr),Fs.subVectors(t.a,Pr),Os.subVectors(t.b,Pr),Bs.subVectors(t.c,Pr),!Pc(Pp,Fs,Os,Bs,Xa)))return!1;Xi.subVectors(Os,Fs),qi.subVectors(Bs,Os),ls.subVectors(Fs,Bs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ls.z,ls.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ls.z,0,-ls.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ls.y,ls.x,0];return Pc(e,Fs,Os,Bs,Xa)?(qa.crossVectors(Xi,qi),e=[qa.x,qa.y,qa.z],Pc(e,Fs,Os,Bs,Xa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new j,new j,new j,new j,new j,new j,new j,new j],ei=new j,Wa=new vi,Fs=new j,Os=new j,Bs=new j,Xi=new j,qi=new j,ls=new j,Pr=new j,Xa=new j,qa=new j,cs=new j,Pp=[1,0,0,0,1,0,0,0,1];function Pc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cs.fromArray(i,r);let o=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),f=n.dot(cs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var nn=new j,Ya=new It,Ip=0,mn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ah(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wh(t,this.array)}};var sr=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lp=new vi,Ir=new j,Ic=new j,yi=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(Ic)),this.expandByPoint(Ir.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dp=0,Hn=new we,Lc=new an,zs=new j,Nn=new vi,Lr=new vi,fi=new j,$a=new j,ja=new j,ke=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?($a.addVectors(this.boundingBox.min,Nn.min),ja.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint($a),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Lr.setFromBufferAttribute(o),this.morphTargetsRelative?($a.addVectors(Nn.min,Lr.min),ja.addVectors(Nn.max,Lr.max),Nn.expandByPoint($a),Nn.expandByPoint(ja)):(Nn.expandByPoint(Lr.min),Nn.expandByPoint(Lr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)fi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(fi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)fi.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(t,c),fi.add(zs)),s=Math.max(s,n.distanceToSquared(fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new j,l[U]=new j;let f=new j,h=new j,u=new j,p=new It,d=new It,_=new It,g=new j,m=new j;function M(U,P,D){c[U]=c[P]=c[D]=1,f.fromBufferAttribute(n,U),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,D),p.fromBufferAttribute(r,U),d.fromBufferAttribute(r,P),_.fromBufferAttribute(r,D),h.sub(f),u.sub(f),d.sub(p),_.sub(p);let z=1/(d.x*_.y-_.x*d.y);isFinite(z)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(z),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(z),o[U].add(g),o[P].add(g),o[D].add(g),l[U].add(m),l[P].add(m),l[D].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,P=T.length;U<P;++U){let D=T[U],z=D.start,R=D.count;for(let I=z,L=Math.min(t.count,z+R);I<L;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new j,w=new j,b=new j,x=new j;function E(U){b.fromBufferAttribute(s,U),x.copy(b);let P=o[U];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),w.crossVectors(x,P);let z=w.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,z)}for(let U=0,P=n.count;U<P;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,c=new j,f=new j,h=new j;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)fi.fromBufferAttribute(t,e),fi.normalize(),t.setXYZ(e,fi.x,fi.y,fi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),p=0,d=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let m=0;m<f;m++)u[d++]=c[p++]}return new mn(u,f,h)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var wn=new j,ar=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ah(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wh(t,this.data.array)}},Dc=new j,Np=new j,Up=new le,Un=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fp=0,Mi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=pr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ih,this.blendDst=sh,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Un().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new It().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$i=class extends Mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ks,Dr=new j,Gs=new j,Vs=new j,Hs=new It,Nr=new It,Uf=new we,Za=new j,Ur=new j,Ja=new j,Tu=new It,Nc=new It,Au=new It,ds=class extends an{constructor(t=new $i){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zr(e,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new ar(n,3,0,!1)),ks.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=ks,this.material=t,this.center=new It(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),Uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Vs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ka(Za.set(-.5,-.5,0),Vs,a,Gs,s,r),Ka(Ur.set(.5,-.5,0),Vs,a,Gs,s,r),Ka(Ja.set(.5,.5,0),Vs,a,Gs,s,r),Tu.set(0,0),Nc.set(1,0),Au.set(1,1);let o=t.ray.intersectTriangle(Za,Ur,Ja,!1,Dr);if(o===null&&(Ka(Ur.set(-.5,.5,0),Vs,a,Gs,s,r),Nc.set(0,1),o=t.ray.intersectTriangle(Za,Ja,Ur,!1,Dr),o===null))return;let l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:ir.getInterpolation(Dr,Za,Ur,Ja,Tu,Nc,Au,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ka(i,t,e,n,s,r){Hs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*Hs.x-s*Hs.y,Nr.y=s*Hs.x+r*Hs.y):Nr.copy(Hs),i.copy(t),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(Uf)}var Di=new j,Uc=new j,Qa=new j,to=new j,ps=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),to.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qa),o=to.dot(this.direction),l=-to.dot(Qa),c=to.lengthSq(),f=Math.abs(1-a*a),h,u,p,d;if(f>0)if(h=a*l-o,u=a*o-l,d=r*f,h>=0)if(u>=-d)if(u<=d){let _=1/f;h*=_,u*=_,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-d?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=d?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Uc).addScaledVector(Qa,u),p}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,p=t.z-a.z,d=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(f),x,E,U,P,D,z,R,I,L,X,O,nt;if(S>=w&&S>=b?(U=l,z=h,L=d,nt=m,l>=0?(x=c,E=f,P=u,D=p,R=_,I=g,X=M,O=T):(x=f,E=c,P=p,D=u,R=g,I=_,X=T,O=M)):w>=b?(U=c,z=u,L=_,nt=M,c>=0?(x=f,E=l,P=p,D=h,R=g,I=d,X=T,O=m):(x=l,E=f,P=h,D=p,R=d,I=g,X=m,O=T)):(U=f,z=p,L=g,nt=T,f>=0?(x=l,E=c,P=h,D=u,R=d,I=_,X=m,O=M):(x=c,E=l,P=u,D=h,R=_,I=d,X=M,O=m)),U===0)return null;let J=x/U,et=E/U,at=1/U,ft=P-J*z,xt=D-et*z,ut=R-J*L,mt=I-et*L,Et=X-J*nt,Lt=O-et*nt,St=Et*mt-Lt*ut,qt=ft*Lt-xt*Et,ie=ut*xt-mt*ft;if(s){if(St<0||qt<0||ie<0)return null}else if((St<0||qt<0||ie<0)&&(St>0||qt>0||ie>0))return null;let H=St+qt+ie;if(H===0)return null;let gt=at*(St*z+qt*L+ie*nt);return(H>0?gt<0:gt>0)?null:this.at(gt/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new we,hs=new ps,eo=new yi,Eu=new j,no=new j,io=new j,so=new j,Ru=new j,Cu=new j,Pu=new j,ro=new It,ao=new It,oo=new It,Fc=new Fe,lo=new Fe,Iu=new j,co=new j,ae=class extends an{constructor(t=new ke,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){lo.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Fc.fromBufferAttribute(a[c],e),o?lo.addScaledVector(Fc,h):lo.addScaledVector(Fc.sub(n),h))}n.add(lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(eo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(eo,Eu)===null||hs.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),hs.copy(t.ray).applyMatrix4(wu),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=a[g.materialIndex],M=Math.max(g.start,p.start),T=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=M,w=T;S<w;S+=3){let b=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);s=ho(this,m,t,n,c,f,h,b,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=d,m=_;g<m;g+=3){let M=o.getX(g),T=o.getX(g+1),S=o.getX(g+2);s=ho(this,a,t,n,c,f,h,M,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let g=u[d],m=a[g.materialIndex],M=Math.max(g.start,p.start),T=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=M,w=T;S<w;S+=3){let b=S,x=S+1,E=S+2;s=ho(this,m,t,n,c,f,h,b,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=d,m=_;g<m;g+=3){let M=g,T=g+1,S=g+2;s=ho(this,a,t,n,c,f,h,M,T,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Op(i,t,e,n,s,r,a,o){let l;if(t.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qi,o),l===null)return null;co.copy(o),co.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:i}}function ho(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,no),i.getVertexAttribute("position",l,io),i.getVertexAttribute("position",c,so);let f=Op(i,t,e,n,no,io,so,Iu);if(f){let h=new j;ir.getBarycoord(Iu,no,io,so,h),s&&(i.getVertexAttribute("uv",o,ro),i.getVertexAttribute("uv",l,ao),i.getVertexAttribute("uv",c,oo),f.uv=new It().addScaledVector(ro,h.x).addScaledVector(ao,h.y).addScaledVector(oo,h.z)),r&&(i.getVertexAttribute("uv1",o,ro),i.getVertexAttribute("uv1",l,ao),i.getVertexAttribute("uv1",c,oo),f.uv1=new It().addScaledVector(ro,h.x).addScaledVector(ao,h.y).addScaledVector(oo,h.z)),a&&(i.getVertexAttribute("normal",o,Ru),i.getVertexAttribute("normal",l,Cu),i.getVertexAttribute("normal",c,Pu),f.normal=new j().addScaledVector(Ru,h.x).addScaledVector(Cu,h.y).addScaledVector(Pu,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new j,materialIndex:0};ir.getNormal(no,io,so,u.normal),f.face=u,f.barycoord=h}return f}var ms=class extends gn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=qe,f=qe,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new we,Lu=new we,uo=[],Du=new vi,Bp=new we,Fr=new ae,Or=new yi,Si=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Du.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ws),Or.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Lu.multiplyMatrices(n,Ws),Fr.matrixWorld=Lu,Fr.raycast(t,uo);for(let a=0,o=uo.length;a<o;a++){let l=uo[a];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ms(new Float32Array(s*this.count),s,this.count,ol,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},us=new yi,zp=new It(.5,.5),fo=new j,bi=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],p=r[7],d=r[8],_=r[9],g=r[10],m=r[11],M=r[12],T=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,p-f,m-d,w-M).normalize(),s[1].setComponents(c+a,p+f,m+d,w+M).normalize(),s[2].setComponents(c+o,p+h,m+_,w+T).normalize(),s[3].setComponents(c-o,p-h,m-_,w-T).normalize(),n)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,p-u,m-g,w-S).normalize();else if(s[4].setComponents(c-l,p-u,m-g,w-S).normalize(),e===Wn)s[5].setComponents(c+l,p+u,m+g,w+S).normalize();else if(e===Js)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=zp.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fo.x=s.normal.x>0?t.max.x:t.min.x,fo.y=s.normal.y>0?t.max.y:t.min.y,fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nu=new we,No=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Jr=class extends gn{constructor(t=[],e=Oi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends gn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends gn{constructor(t,e,n=si,s,r,a,o=qe,l=qe,c,f=_i,h=1){if(f!==_i&&f!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Kr=class extends Fi{constructor(t,e=si,n=Oi,s,r,a=qe,o=qe,l,c=_i){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oe=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(h,2));function d(_,g,m,M,T,S,w,b,x,E,U){let P=S/x,D=w/E,z=S/2,R=w/2,I=b/2,L=x+1,X=E+1,O=0,nt=0,J=new j;for(let et=0;et<X;et++){let at=et*D-R;for(let ft=0;ft<L;ft++){let xt=ft*P-z;J[_]=xt*M,J[g]=at*T,J[m]=I,c.push(J.x,J.y,J.z),J[_]=0,J[g]=0,J[m]=b>0?1:-1,f.push(J.x,J.y,J.z),h.push(ft/x),h.push(1-et/E),O+=1}}for(let et=0;et<E;et++)for(let at=0;at<x;at++){let ft=u+at+L*et,xt=u+at+L*(et+1),ut=u+(at+1)+L*(et+1),mt=u+(at+1)+L*et;l.push(ft,xt,mt),l.push(xt,ut,mt),nt+=6}o.addGroup(p,nt,U),p+=nt,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ta=class i extends ke{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new j,f=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],p=[],d=0,_=[],g=n/2,m=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(p,2));function M(){let S=new j,w=new j,b=0,x=(e-t)/n;for(let E=0;E<=r;E++){let U=[],P=E/r,D=P*(e-t)+t;for(let z=0;z<=s;z++){let R=z/s,I=R*l+o,L=Math.sin(I),X=Math.cos(I);w.x=D*L,w.y=-P*n+g,w.z=D*X,h.push(w.x,w.y,w.z),S.set(L,x,X).normalize(),u.push(S.x,S.y,S.z),p.push(R,1-P),U.push(d++)}_.push(U)}for(let E=0;E<s;E++)for(let U=0;U<r;U++){let P=_[U][E],D=_[U+1][E],z=_[U+1][E+1],R=_[U][E+1];(t>0||U!==0)&&(f.push(P,D,R),b+=3),(e>0||U!==r-1)&&(f.push(D,z,R),b+=3)}c.addGroup(m,b,0),m+=b}function T(S){let w=d,b=new It,x=new j,E=0,U=S===!0?t:e,P=S===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*P,0),u.push(0,P,0),p.push(.5,.5),d++;let D=d;for(let z=0;z<=s;z++){let I=z/s*l+o,L=Math.cos(I),X=Math.sin(I);x.x=U*X,x.y=g*P,x.z=U*L,h.push(x.x,x.y,x.z),u.push(0,P,0),b.x=L*.5+.5,b.y=X*.5*P+.5,p.push(b.x,b.y),d++}for(let z=0;z<s;z++){let R=w+z,I=D+z;S===!0?f.push(I,I+1,R):f.push(I+1,I,R),E+=3}c.addGroup(m,E,S===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new It:new j);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new j,s=[],r=[],a=[],o=new j,l=new we;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new j)}r[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(he(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(he(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*h+this.aX,c=u*h+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uo=class extends or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Uu=new j,Fu=new j,Oc=new Eh,Bc=new Eh,zc=new Eh,Fo=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new j){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Fu.subVectors(s[0],s[1]).add(s[0]),c=Fu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Uu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(f),p);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),Oc.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,d,_,g),Bc.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,d,_,g),zc.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,d,_,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Bc.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),zc.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new j().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ou(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function kp(i,t){let e=1-i;return e*e*t}function Gp(i,t){return 2*(1-i)*i*t}function Vp(i,t){return i*i*t}function Gr(i,t,e,n){return kp(i,t)+Gp(i,e)+Vp(i,n)}function Hp(i,t){let e=1-i;return e*e*e*t}function Wp(i,t){let e=1-i;return 3*e*e*i*t}function Xp(i,t){return 3*(1-i)*i*i*t}function qp(i,t){return i*i*i*t}function Vr(i,t,e,n,s){return Hp(i,t)+Wp(i,e)+Xp(i,n)+qp(i,s)}var ea=class extends On{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Oo=class extends On{constructor(t=new j,e=new j,n=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vr(t,s.x,r.x,a.x,o.x),Vr(t,s.y,r.y,a.y,o.y),Vr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends On{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends On{constructor(t=new j,e=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new j){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new j){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends On{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends On{constructor(t=new j,e=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new j){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Gr(t,s.x,r.x,a.x),Gr(t,s.y,r.y,a.y),Gr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Ou(o,l.x,c.x,f.x,h.x),Ou(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Bu=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:Fo,CubicBezierCurve:ea,CubicBezierCurve3:Oo,EllipseCurve:or,LineCurve:na,LineCurve3:Bo,QuadraticBezierCurve:ia,QuadraticBezierCurve3:zo,SplineCurve:sa}),ko=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ra=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ia(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ea(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends ra{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ra().fromJSON(s))}return this}};function Yp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ff(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Kp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,h=l;for(let u=e;u<s;u+=e){let p=i[u],d=i[u+1];p<o&&(o=p),d<l&&(l=d),p>f&&(f=p),d>h&&(h=d)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return aa(r,a,e,o,l,c,0),a}function Ff(i,t,e,n,s){let r;if(s===cm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=zu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=zu(a/n|0,i[a],i[a+1],r);return r&&cr(r,r.next)&&(la(r),r=r.next),r}function gs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(la(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function aa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&im(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jp(i,n,s,r):$p(i)){t.push(l.i,i.i,c.i),la(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zp(gs(i),t),aa(i,t,e,n,s,r,2)):a===2&&Jp(i,t,e,n,s,r):aa(gs(i),t,e,n,s,r,1);break}}}function $p(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=f&&d.x<=u&&d.y>=h&&d.y<=p&&Br(s,o,r,l,a,c,d.x,d.y)&&Xe(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function jp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Xe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,p=Math.min(o,l,c),d=Math.min(f,h,u),_=Math.max(o,l,c),g=Math.max(f,h,u),m=Xc(p,d,t,e,n),M=Xc(_,g,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=m&&S&&S.z<=M;){if(T.x>=p&&T.x<=_&&T.y>=d&&T.y<=g&&T!==s&&T!==a&&Br(o,f,l,h,c,u,T.x,T.y)&&Xe(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=p&&S.x<=_&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&Br(o,f,l,h,c,u,S.x,S.y)&&Xe(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=m;){if(T.x>=p&&T.x<=_&&T.y>=d&&T.y<=g&&T!==s&&T!==a&&Br(o,f,l,h,c,u,T.x,T.y)&&Xe(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=_&&S.y>=d&&S.y<=g&&S!==s&&S!==a&&Br(o,f,l,h,c,u,S.x,S.y)&&Xe(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&Bf(n,e,e.next,s)&&oa(n,s)&&oa(s,n)&&(t.push(n.i,e.i,s.i),la(e),la(e.next),e=i=s),e=e.next}while(e!==i);return gs(e)}function Jp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&am(a,o)){let l=zf(a,o);a=gs(a,a.next),l=gs(l,l.next),aa(a,t,e,n,s,r,0),aa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Kp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rm(c))}s.sort(Qp);for(let r=0;r<s.length;r++)e=tm(s[r],e);return e}function Qp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function tm(i,t){let e=em(i,t);if(!e)return t;let n=zf(e,i);return gs(n,n.next),gs(e,e.next)}function em(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Of(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);oa(e,i)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&nm(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function nm(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function im(i,t,e,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sm(s)}function sm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function rm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Of(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Br(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Of(i,t,e,n,s,r,a,o)}function am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!om(i,t)&&(oa(i,t)&&oa(t,i)&&lm(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||cr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function Bf(i,t,e,n){let s=mo(Xe(i,t,e)),r=mo(Xe(i,t,n)),a=mo(Xe(e,n,i)),o=mo(Xe(e,n,t));return!!(s!==r&&a!==o||s===0&&po(i,e,t)||r===0&&po(i,n,t)||a===0&&po(e,i,n)||o===0&&po(e,t,n))}function po(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function mo(i){return i>0?1:i<0?-1:0}function om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oa(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function lm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zf(i,t){let e=qc(i.i,i.x,i.y),n=qc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=qc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function la(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Yc=class{static triangulate(t,e,n=2){return Yp(t,e,n)}},js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ku(t),Gu(n,t);let a=t.length;e.forEach(ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Gu(n,e[l]);let o=Yc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xn=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,p=[],d=[],_=[],g=[];for(let m=0;m<f;m++){let M=m*u-a;for(let T=0;T<c;T++){let S=T*h-r;d.push(S,-M,0),_.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let T=M+c*m,S=M+c*(m+1),w=M+1+c*(m+1),b=M+1+c*m;p.push(T,S,b),p.push(S,w,b)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ca=class i extends ke{constructor(t=new lr([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(a,2));function c(f){let h=s.length/3,u=f.extractPoints(e),p=u.shape,d=u.holes;js.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=d.length;g<m;g++){let M=d[g];js.isClockWise(M)===!0&&(d[g]=M.reverse())}let _=js.triangulateShape(p,d);for(let g=0,m=d.length;g<m;g++){let M=d[g];p=p.concat(M)}for(let g=0,m=p.length;g<m;g++){let M=p[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=_.length;g<m;g++){let M=_[g],T=M[0]+h,S=M[1]+h,w=M[2]+h;n.push(T,S,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function hm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ha=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new j,u=new j,p=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let M=[],T=m/n,S=a+T*o,w=t*Math.cos(S),b=Math.sqrt(t*t-w*w),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let U=E/e,P=s+U*r;h.x=-b*Math.cos(P),h.y=w,h.z=b*Math.sin(P),d.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),g.push(U+x,1-T),M.push(c++)}f.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let T=f[m][M+1],S=f[m][M],w=f[m+1][M],b=f[m+1][M+1];(m!==0||a>0)&&p.push(T,S,b),(m!==n-1||l<Math.PI)&&p.push(S,w,b)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vu(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var kf={clone:Ts,merge:bn},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new It().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new we().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Le=class extends Mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ua=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Vo=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function go(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,o=2*e-n;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=t,l=2*n-e;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,g=_*d,m=-u*g+2*u*_-u*d,M=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*d+1,T=(-1-p)*g+(1.5+p)*_+.5*d,S=p*g-p*_;for(let w=0;w!==o;++w)r[w]=m*a[f+w]+M*a[c+w]+T*a[l+w]+S*a[h+w];return r}},Xo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},qo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yo=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let d=(n-e)/(s-e),_=1-d;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*d;return r}let u=o*2,p=t-1;for(let d=0;d!==o;++d){let _=a[c+d],g=a[l+d],m=p*u+d*2,M=h[m],T=h[m+1],S=t*u+d*2,w=f[S],b=f[S+1],x=mm(n,e,M,w,s);r[d]=Gf(x,_,T,b,g)}return r}};function Gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),go(t.settings)&&(n.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;go(this.settings)&&(Hu(this.settings.inTangents,t),Hu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;go(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&sp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let _=e[h+d];if(_!==e[u+d]||_!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,go(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Po;var Ji=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Hr;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};$o.prototype.ValueTypeName="color";var jo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="number";var Zo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},fa=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Hr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Ko,Qo=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},da=class extends hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kc=new we,Xu=new j,qu=new j,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_o=new j,xo=new Rn,di=new j,ma=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_o,xo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,xo,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_o,xo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,xo,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new j,Yu=new It,$u=new It,Sn=class extends ma{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,$u),e.subVectors($u,Yu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var $c=class extends pa{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_a=class extends ma{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends pa{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var va=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qs=-90,Ys=1,ur=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(qs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new Sn(qs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new Sn(qs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new Sn(qs,Ys,t,e);o.layers=this.layers,this.add(o);let l=new Sn(qs,Ys,t,e);l.layers=this.layers,this.add(l);let c=new Sn(qs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},tl=class extends Sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ch="\\[\\]\\.:\\/",gm=new RegExp("["+Ch+"]","g"),Ph="[^"+Ch+"]",_m="[^"+Ch.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Ph),vm=/(WCOD+)?/.source.replace("WCOD",_m),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),Sm=new RegExp("^"+xm+vm+ym+Mm+"$"),bm=["material","materials","bones","map"],vo=["__proto__","constructor","prototype"],Zc=class{constructor(t,e,n){let s=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(vo.includes(n)||vo.includes(e.objectIndex)||vo.includes(s)||vo.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Zc;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var ju=new we,ya=class{constructor(t,e,n=0,s=1/0){this.ray=new ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(t,e=!0,n=[]){return Jc(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jc(t[s],this,n,e);return n.sort(Zu),n}};function Zu(i,t){return i.distance-t.distance}function Jc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Jc(r[a],t,e,!0)}}var fr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=he(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(he(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fh=class Fh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var Kc=Fh;var Ma=class extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ih(i,t,e,n){let s=Tm(n);switch(e){case _h:return i*t;case ol:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case es:return i*t*2/s.components*s.byteLength;case cl:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case hl:return i*t*4/s.components*s.byteLength;case Aa:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:case xl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _l:case Ca:case yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ul:case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pa:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(i){switch(i){case Pn:case dh:return{byteLength:1,components:1};case mr:case ph:case ri:return{byteLength:2,components:1};case rl:case al:return{byteLength:2,components:4};case si:case sl:case _n:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cm(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,f,h),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let _=u[p],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let g=u[d];i.bufferSubData(f,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,t0=`vec3 transformedNormal = objectNormal;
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
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",a0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,M0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,E0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,R0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,C0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ag=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,pg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Og=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Bg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Wg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Xg=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Yg=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,$g=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,jg=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Zg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jg=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,Kg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Qg=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,t_=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,e_=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,n_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,i_=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,s_=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,r_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,a_=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,o_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,l_=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,ue={alphahash_fragment:Pm,alphahash_pars_fragment:Im,alphamap_fragment:Lm,alphamap_pars_fragment:Dm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:Bm,batching_vertex:zm,begin_vertex:km,beginnormal_vertex:Gm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:Ym,clipping_planes_vertex:$m,color_fragment:jm,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Km,common:Qm,defaultnormal_vertex:t0,displacementmap_pars_vertex:e0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:a0,envmap_fragment:o0,envmap_common_pars_fragment:l0,envmap_pars_fragment:c0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:f0,fog_pars_vertex:d0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:_0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:v0,lights_pars_begin:y0,lights_toon_fragment:S0,lights_toon_pars_fragment:b0,lights_phong_fragment:T0,lights_phong_pars_fragment:A0,lights_physical_fragment:w0,lights_physical_pars_fragment:E0,lights_fragment_begin:R0,lights_fragment_maps:C0,lights_fragment_end:P0,lightprobes_pars_fragment:I0,logdepthbuf_fragment:L0,logdepthbuf_pars_fragment:D0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:U0,map_fragment:F0,map_pars_fragment:O0,map_particle_fragment:B0,map_particle_pars_fragment:z0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:G0,morphinstance_vertex:V0,morphcolor_vertex:H0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:q0,normal_fragment_begin:Y0,normal_fragment_maps:$0,normal_pars_fragment:j0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:eg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:ag,dithering_fragment:og,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:fg,shadowmap_vertex:dg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:_g,skinnormal_vertex:xg,specularmap_fragment:vg,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:bg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:wg,uv_vertex:Eg,worldpos_vertex:Rg,background_vert:Cg,background_frag:Pg,backgroundCube_vert:Ig,backgroundCube_frag:Lg,cube_vert:Dg,cube_frag:Ng,depth_vert:Ug,depth_frag:Fg,distance_vert:Og,distance_frag:Bg,equirect_vert:zg,equirect_frag:kg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:qg,meshmatcap_vert:Yg,meshmatcap_frag:$g,meshnormal_vert:jg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:l_},Ua=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:xs});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===ys&&(e.minFilter=En),new ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ur(1,10,null),this._boxMesh=new ae(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(i,t,e){return new Ua(i,{minFilter:ys,generateMipmaps:t,type:ri,colorSpace:Wr,depthBuffer:e})}function xr(i,t,e){return new qn({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:on,blending:xs,depthTest:!1,depthWrite:!1})}function Hf(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Wf(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c_=256,Xf=256,h_=512,zh=class{constructor(t){this._cubeMapGenerator=new Wl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(La(6/r),16),c_),o=Math.min(2*a,Xf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Xl(a,!1,!1),n.texture.minFilter=En);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Oi||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(La(s),Xf),h_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function u_(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var kt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ei={basic:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:bn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:bn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:bn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:bn([kt.points,kt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:bn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:bn([kt.common,kt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:bn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:bn([kt.sprite,kt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:bn([kt.common,kt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:bn([kt.lights,kt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Ei.physical={uniforms:bn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Vl={r:0,b:0,g:0},f_=new we,ud=new le;ud.set(-1,0,0,0,1,0,0,0,1);function d_(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,p=new WeakMap,d=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Oi||x===ts||x===ba||x===Ta)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(w):b=t.get(b)}return b}function g(w){let b=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let E=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==E){let U=b.image;if(!(U&&(b.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;d===null&&(d=new zh(i)),x.renderTarget=d.fromTexture(b,E,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(w){let b=!1,x=_(w);x===null?T(a,o):x&&x.isColor&&(T(x,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new ae(new Oe(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Ts(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,U,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ie,(f!==x||h!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ae(new Xn(2,2),new qn({name:"BackgroundMaterial",uniforms:Ts(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||h!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,h=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,b){w.getRGB(Vl,Rh(i)),e.buffers.color.setClear(Vl.r,Vl.g,Vl.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:m,addToRenderList:M,dispose:S}}function p_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,z,R,I,L){let X=!1,O=h(D,I,R,z);r!==O&&(r=O,c(r.object)),X=p(D,I,R,L),X&&d(D,I,R,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(D,z,R,I),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function h(D,z,R,I){let L=I.wireframe===!0,X=n[z.id];X===void 0&&(X={},n[z.id]=X);let O=D.isInstancedMesh===!0?D.id:0,nt=X[O];nt===void 0&&(nt={},X[O]=nt);let J=nt[R.id];J===void 0&&(J={},nt[R.id]=J);let et=J[L];return et===void 0&&(et=u(l()),J[L]=et),et}function u(D){let z=[],R=[],I=[];for(let L=0;L<e;L++)z[L]=0,R[L]=0,I[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:R,attributeDivisors:I,object:D,attributes:{},index:null}}function p(D,z,R,I){let L=r.attributes,X=z.attributes,O=0,nt=R.getAttributes();for(let J in nt)if(nt[J].location>=0){let at=L[J],ft=X[J];if(ft===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor)),at===void 0||at.attribute!==ft||ft&&at.data!==ft.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function d(D,z,R,I){let L={},X=z.attributes,O=0,nt=R.getAttributes();for(let J in nt)if(nt[J].location>=0){let at=X[J];at===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let ft={};ft.attribute=at,at&&at.data&&(ft.data=at.data),L[J]=ft,O++}r.attributes=L,r.attributesNum=O,r.index=I}function _(){let D=r.newAttributes;for(let z=0,R=D.length;z<R;z++)D[z]=0}function g(D){m(D,0)}function m(D,z){let R=r.newAttributes,I=r.enabledAttributes,L=r.attributeDivisors;R[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),L[D]!==z&&(i.vertexAttribDivisor(D,z),L[D]=z)}function M(){let D=r.newAttributes,z=r.enabledAttributes;for(let R=0,I=z.length;R<I;R++)z[R]!==D[R]&&(i.disableVertexAttribArray(R),z[R]=0)}function T(D,z,R,I,L,X,O){O===!0?i.vertexAttribIPointer(D,z,R,L,X):i.vertexAttribPointer(D,z,R,I,L,X)}function S(D,z,R,I){_();let L=I.attributes,X=R.getAttributes(),O=z.defaultAttributeValues;for(let nt in X){let J=X[nt];if(J.location>=0){let et=L[nt];if(et===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let at=et.normalized,ft=et.itemSize,xt=t.get(et);if(xt===void 0)continue;let ut=xt.buffer,mt=xt.type,Et=xt.bytesPerElement,Lt=mt===i.INT||mt===i.UNSIGNED_INT||et.gpuType===sl;if(et.isInterleavedBufferAttribute){let St=et.data,qt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ie=et.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let H=0;H<J.locationSize;H++)m(J.location+H,St.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let H=0;H<J.locationSize;H++)g(J.location+H);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let H=0;H<J.locationSize;H++)T(J.location+H,ft/J.locationSize,mt,at,qt*Et,(ie+ft/J.locationSize*H)*Et,Lt)}else{if(et.isInstancedBufferAttribute){for(let St=0;St<J.locationSize;St++)m(J.location+St,et.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<J.locationSize;St++)g(J.location+St);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let St=0;St<J.locationSize;St++)T(J.location+St,ft/J.locationSize,mt,at,ft*Et,ft/J.locationSize*St*Et,Lt)}}else if(O!==void 0){let at=O[nt];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(J.location,at);break;case 3:i.vertexAttrib3fv(J.location,at);break;case 4:i.vertexAttrib4fv(J.location,at);break;default:i.vertexAttrib1fv(J.location,at)}}}}M()}function w(){U();for(let D in n){let z=n[D];for(let R in z){let I=z[R];for(let L in I){let X=I[L];for(let O in X)f(X[O].object),delete X[O];delete I[L]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let R in z){let I=z[R];for(let L in I){let X=I[L];for(let O in X)f(X[O].object),delete X[O];delete I[L]}}delete n[D.id]}function x(D){for(let z in n){let R=n[z];for(let I in R){let L=R[I];if(L[D.id]===void 0)continue;let X=L[D.id];for(let O in X)f(X[O].object),delete X[O];delete L[D.id]}}}function E(D){for(let z in n){let R=n[z],I=D.isInstancedMesh===!0?D.id:0,L=R[I];if(L!==void 0){for(let X in L){let O=L[X];for(let nt in O)f(O[nt].object),delete O[nt];delete L[X]}delete R[I],Object.keys(R).length===0&&delete n[z]}}}function U(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function m_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==_n&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ne("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:b}}function __(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||d===null||d.length===0||r&&!g)r?f(null):c();else{let M=r?0:n,T=M*4,S=m.clippingState||null;l.value=S,S=f(d,u,T,p);for(let w=0;w!==T;++w)S[w]=e[w];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,p,d){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,d!==!0||g===null){let m=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,S=p;T!==_;++T,S+=4)a.copy(h[T]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var qf=256,x_=3,v_=20,fd=256,dd=16,y_=3,M_=new j,S_=new Jt,_r=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(S_));let g=new ur(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,La(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ts?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xl(t,!1,!1),n=Math.log2(t)-x_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=b_(),this._integrationMaterial=T_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function b_(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function T_(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function A_(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${v_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function w_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ba||p===Ta)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new Ua(d.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===ba||p===Ta,_=p===Oi||p===ts;if(d||_){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new _r(i)),g=d?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return d&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new _r(i)),g=d?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,p){return p===ba?u.mapping=Oi:p===Ta&&(u.mapping=ts),u}function l(u){let p=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function E_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&mi("WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function f(d){let _=d.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function h(d){let _=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let M=_!==null?_.count:g.count-1,T=g.count>=65535?rr:sr,S=new T(Math.ceil(M/3)*6,1),w=S.array;if(_!==null){let x=_.array;m=_.version;for(let E=0,U=0;E<M;E+=3){let P=x[E+0],D=x[E+1],z=x[E+2];w[U++]=P,w[U++]=D,w[U++]=D,w[U++]=z,w[U++]=z,w[U++]=P}}else{m=g.version;for(let x=0,E=0;x<M;x+=3){let U=x+0,P=x+1,D=x+2;w[E++]=U,w[E++]=P,w[E++]=P,w[E++]=D,w[E++]=D,w[E++]=U}}S.version=m;let b=r.get(d);b&&t.remove(b),r.set(d,S)}function u(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function C_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),e.update(u,n,p))}function f(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let _=0;for(let g=0;g<p;g++)_+=u[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function P_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,t,e){let n=new WeakMap,s=new Fe;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*w*4*h),x=new $r(b,S,w,h);x.type=_n,x.needsUpdate=!0;let E=T*4;for(let P=0;P<h;P++){let D=g[P],z=m[P],R=M[P],I=S*w*4*P;for(let L=0;L<D.count;L++){let X=L*E;p===!0&&(s.fromBufferAttribute(D,L),b[I+X+0]=s.x,b[I+X+1]=s.y,b[I+X+2]=s.z,b[I+X+3]=0),d===!0&&(s.fromBufferAttribute(z,L),b[I+X+4]=s.x,b[I+X+5]=s.y,b[I+X+6]=s.z,b[I+X+7]=0),_===!0&&(s.fromBufferAttribute(R,L),b[I+X+8]=s.x,b[I+X+9]=s.y,b[I+X+10]=s.z,b[I+X+11]=R.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new It(S,w)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function L_(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var D_={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[Sa]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function N_(i,t,e,n,s,r){let a=new Fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ke;f.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ce([0,2,0,0,2,0],2));let h=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ae(f,h),p=new _a(-1,1,1,-1,0,1),d=null,_=null,g=!1,m,M=null,T=[],S=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let E=0;E<T.length;E++){let U=T[E];U.setSize&&U.setSize(b,x)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let x=a.width,E=a.height;T.length>0&&o===null&&(o=new Fn(x,E,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(x,E,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&T.some(P=>P.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Fi(x,E),r===!0&&(c.format=Ai,c.type=Ms)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let P=0;P<T.length;P++){let D=T[P];D.setSize&&D.setSize(x,E),U&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(g||b.toneMapping===Ti&&T.length===0)return!1;if(M=x,x!==null){let E=x.width,U=x.height;(a.width!==E||a.height!==U)&&this.setSize(E,U)}return S===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ti,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=m,g=!0;let x=performance.now(),E=(x-w)/1e3;w=x;let U=a,P=o;for(let D=0;D<T.length;D++){let z=T[D];z.enabled!==!1&&(z.render(b,P,U,E),z.needsSwap!==!1&&(U=P,P=P===o?l:o))}if(d!==b.outputColorSpace||_!==b.toneMapping){d=b.outputColorSpace,_=b.toneMapping,h.defines={},Me.getTransfer(d)===Ie&&(h.defines.SRGB_TRANSFER="");let D=D_[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=U.texture,b.setRenderTarget(M),b.render(u,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var pd=new gn,md=new Fi(1,1),gd=new Kr(1),_d=new $r,xd=new Do,vd=new Jr,Yf=[],$f=[],jf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),cn(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),cn(e,n)}}function G_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),cn(e,n)}}function V_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function j_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(md):r=pd,e.setTexture2D(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xd,s)}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(gd):r=vd,e.setTextureCube(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_d,s)}function tx(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return $_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Q_}}function ex(i,t){i.uniform1fv(this.addr,t)}function nx(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function ix(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function sx(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function rx(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ax(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ox(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lx(i,t){i.uniform1iv(this.addr,t)}function cx(i,t){i.uniform2iv(this.addr,t)}function hx(i,t){i.uniform3iv(this.addr,t)}function ux(i,t){i.uniform4iv(this.addr,t)}function fx(i,t){i.uniform1uiv(this.addr,t)}function dx(i,t){i.uniform2uiv(this.addr,t)}function px(i,t){i.uniform3uiv(this.addr,t)}function mx(i,t){i.uniform4uiv(this.addr,t)}function gx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$l(md):a=pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _x(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xd,r[a])}function xx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$l(gd):a=vd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function vx(i,t,e){let n=this.cache,s=t.length,r=Yl(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_d,r[a])}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ax;case 35676:return ox;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return vx}}var kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tx(e.type)}},Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yx(e.type)}},Vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Kf(i,t){i.seq.push(t),i.map[t.id]=t}function Mx(i,t,e){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kf(e,c===void 0?new kh(o,i,t):new Gh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Vh(o),Kf(e,h)),e=h}}}var gr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Mx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sx=37297,bx=0;function Tx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var td=new le;function Ax(i){Me._getMatrix(td,Me.workingColorSpace,i);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Tx(i.getShaderSource(t),o)}else return r}function wx(i,t){let e=Ax(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ex={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[Sa]:"Neutral",[ch]:"Custom"};function Rx(i,t){let e=Ex[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new j;function Cx(){Me.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function Ix(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Lx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Na(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(i){return i.replace(Dx,Nx)}function Nx(i,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}var Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(Ux,Fx)}function Fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ox={[_s]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function Bx(i){return Ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zx={[ts]:"ENVMAP_MODE_REFRACTION"};function kx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gx={[nl]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function Vx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gx[i.combine]||"ENVMAP_BLENDING_NONE"}function Hx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=kx(e),h=Vx(e),u=Px(e),p=Ix(r),d=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Na).join(`
`),g.length>0&&(g+=`
`)):(_=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),g=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ti?Rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Na).join(`
`)),a=Hh(a),a=nd(a,e),a=id(a,e),o=Hh(o),o=nd(o,e),o=id(o,e),a=sd(a),o=sd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+_+a,T=m+g+o,S=Qf(s,s.VERTEX_SHADER,M),w=Qf(s,s.FRAGMENT_SHADER,T);s.attachShader(d,S),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(S)||"",R=s.getShaderInfoLog(w)||"",I=D.trim(),L=z.trim(),X=R.trim(),O=!0,nt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,w);else{let J=ed(s,S,"vertex"),et=ed(s,w,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+J+`
`+et)}else I!==""?ne("WebGLProgram: Program Info Log:",I):(L===""||X==="")&&(nt=!1);nt&&(P.diagnostics={runnable:O,programLog:I,vertexShader:{log:L,prefix:_},fragmentShader:{log:X,prefix:g}})}s.deleteShader(S),s.deleteShader(w),x=new gr(s,d),E=Lx(s,d)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(d,Sx)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=w,this}var Wx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Xh(t),e.set(t,n)),n}},Xh=class{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}};function Xx(i){return i===es||i===Ca||i===Pa}function qx(i,t,e,n,s,r){let a=new er,o=new Wh,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,E,U,P,D,z){let R=P.fog,I=D.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||L,X),nt=u[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&ne("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let et=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,at=et!==void 0?et.length:0,ft=0;I.morphAttributes.position!==void 0&&(ft=1),I.morphAttributes.normal!==void 0&&(ft=2),I.morphAttributes.color!==void 0&&(ft=3);let xt,ut,mt,Et;if(nt){let ct=Ei[nt];xt=ct.vertexShader,ut=ct.fragmentShader}else{xt=x.vertexShader,ut=x.fragmentShader;let ct=o.getVertexShaderStage(x),_t=o.getFragmentShaderStage(x);o.update(x,ct,_t),mt=ct.id,Et=_t.id}let Lt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,ie=D.isBatchedMesh===!0,H=!!x.map,gt=!!x.matcap,Ut=!!O,Nt=Ut&&O.isPMREMTexture===!0,Yt=!!x.aoMap,Vt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,Kt=!!x.normalMap,jt=!!x.displacementMap,Qt=!!x.emissiveMap,ge=!!x.metalnessMap,xe=!!x.roughnessMap,De=x.anisotropy>0,Q=x.clearcoat>0,W=x.diffuseRoughness>0,tt=x.dispersion>0,ht=x.retroreflectivity>0,q=x.iridescence>0,G=x.sheen>0,Y=x.transmission>0,Z=De&&!!x.anisotropyMap,y=Q&&!!x.clearcoatMap,v=Q&&!!x.clearcoatNormalMap,C=Q&&!!x.clearcoatRoughnessMap,N=W&&!!x.diffuseRoughnessMap,F=q&&!!x.iridescenceMap,K=q&&!!x.iridescenceThicknessMap,st=G&&!!x.sheenColorMap,it=G&&!!x.sheenRoughnessMap,lt=!!x.specularMap,vt=!!x.specularColorMap,At=!!x.specularIntensityMap,k=Y&&!!x.transmissionMap,pt=Y&&!!x.thicknessMap,Mt=!!x.gradientMap,wt=!!x.alphaMap,Ot=x.alphaTest>0,Ft=!!x.alphaHash,te=!!x.extensions,bt=Ti;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let B=Nt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,$={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:xt,fragmentShader:ut,defines:x.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:ie,batchingColor:ie&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:H,matcap:gt,envMap:Ut,envMapMode:Ut&&O.mapping,envMapPMREM:Nt,envMapMaxLod:Nt?B.length-1:null,envMapSize:Nt?B[0].width:null,aoMap:Yt,lightMap:Vt,bumpMap:Pt,normalMap:Kt,displacementMap:jt,emissiveMap:Qt,normalMapObjectSpace:Kt&&x.normalMapType===bf,normalMapTangentSpace:Kt&&x.normalMapType===Ia,packedNormalMap:Kt&&x.normalMapType===Ia&&Xx(x.normalMap.format),metalnessMap:ge,roughnessMap:xe,anisotropy:De,anisotropyMap:Z,clearcoat:Q,clearcoatMap:y,clearcoatNormalMap:v,clearcoatRoughnessMap:C,diffuseRoughness:W,diffuseRoughnessMap:N,dispersion:tt,retroreflection:ht,iridescence:q,iridescenceMap:F,iridescenceThicknessMap:K,sheen:G,sheenColorMap:st,sheenRoughnessMap:it,specularMap:lt,specularColorMap:vt,specularIntensityMap:At,transmission:Y,transmissionMap:k,thicknessMap:pt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===pr&&x.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ot,alphaHash:Ft,combine:x.combine,mapUv:H&&p(x.map.channel),aoMapUv:Yt&&p(x.aoMap.channel),lightMapUv:Vt&&p(x.lightMap.channel),bumpMapUv:Pt&&p(x.bumpMap.channel),normalMapUv:Kt&&p(x.normalMap.channel),displacementMapUv:jt&&p(x.displacementMap.channel),emissiveMapUv:Qt&&p(x.emissiveMap.channel),metalnessMapUv:ge&&p(x.metalnessMap.channel),roughnessMapUv:xe&&p(x.roughnessMap.channel),anisotropyMapUv:Z&&p(x.anisotropyMap.channel),clearcoatMapUv:y&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:st&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(x.sheenRoughnessMap.channel),specularMapUv:lt&&p(x.specularMap.channel),specularColorMapUv:vt&&p(x.specularColorMap.channel),specularIntensityMapUv:At&&p(x.specularIntensityMap.channel),transmissionMapUv:k&&p(x.transmissionMap.channel),thicknessMapUv:pt&&p(x.thicknessMap.channel),alphaMapUv:wt&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Kt||De),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(H||wt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Kt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ft,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ct=>ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:H&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Qt&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===je,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $.vertexUv1s=l.has(1),$.vertexUv2s=l.has(2),$.vertexUv3s=l.has(3),l.clear(),$}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)E.push(U),E.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(g(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let E=u[x.type],U;if(E){let P=Ei[E];U=kf.clone(P.uniforms)}else U=x.uniforms;return U}function T(x,E){let U=f.get(E);return U!==void 0?++U.usedTimes:(U=new Hx(i,E,x,s),c.push(U),f.set(E,U)),U}function S(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function Yx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,_,g,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=d,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=g,M.group=m),t++,M}function l(u,p,d,_,g,m,M){M.reversedDepth===!0&&(g=-g);let T=o(u,p,d,_,g,m);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):e.push(T)}function c(u,p,d,_,g,m){let M=o(u,p,d,_,g,m);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function f(u,p){e.length>1&&e.sort(u||$x),n.length>1&&n.sort(p||ad),s.length>1&&s.sort(p||ad)}function h(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function jx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Jt};break;case"SpotLight":e={position:new j,direction:new j,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function Jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Kx=0;function Qx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t1(i){let t=new Zx,e=Jx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new we,a=new we;function o(c){let f=0,h=0,u=0,p=0,d=0,_=0,g=0,m=0,M=0,T=0,S=0,w=0,b=0,x=0,E=0,U=0;c.sort(Qx);for(let D=0,z=c.length;D<z;D++){let R=c[D],I=R.color,L=R.intensity,X=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===es?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=I.r*L,h+=I.g*L,u+=I.b*L;else if(R.isSunLight){let nt=t.get(R);if(nt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[d]=et,n.sunShadowMap[d]=O;let at=J.getViewportCount();for(let ft=0;ft<at;ft++)n.sunShadowMatrix[_+ft]=J.getMatrix(ft),n.sunShadowCascade[_+ft]=J._cascadeData[ft];_+=at,d++}n.sun[p]=nt,p++}else if(R.isDirectionalLight){let nt=t.get(R);if(nt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.directionalShadow[g]=et,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=R.shadow.matrix,w++}n.directional[g]=nt,g++}else if(R.isSpotLight){let nt=t.get(R);nt.position.setFromMatrixPosition(R.matrixWorld),nt.color.copy(I).multiplyScalar(L),nt.distance=X,nt.coneCos=Math.cos(R.angle),nt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),nt.decay=R.decay,n.spot[M]=nt;let J=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,J.updateMatrices(R),R.castShadow&&U++),n.spotLightMatrix[M]=J.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=O,x++}M++}else if(R.isRectAreaLight){let nt=t.get(R);nt.color.copy(I).multiplyScalar(L),nt.halfWidth.set(R.width*.5,0,0),nt.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=nt,T++}else if(R.isPointLight){let nt=t.get(R);if(nt.color.copy(R.color).multiplyScalar(R.intensity),nt.distance=R.distance,nt.decay=R.decay,R.castShadow){let J=R.shadow,et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=R.shadow.matrix,b++}n.point[m]=nt,m++}else if(R.isHemisphereLight){let nt=t.get(R);nt.skyColor.copy(R.color).multiplyScalar(L),nt.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[S]=nt,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==M||P.rectAreaLength!==T||P.hemiLength!==S||P.numSunShadows!==d||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==E)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-U,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=U,P.sunLength=p,P.directionalLength=g,P.pointLength=m,P.spotLength=M,P.rectAreaLength=T,P.hemiLength=S,P.numSunShadows=d,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=E,n.version=Kx++)}function l(c,f){let h=0,u=0,p=0,d=0,_=0,g=0,m=f.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(S.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function ld(i){let t=new t1(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ld(i),t.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var n1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s1=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],r1=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],cd=new we,Da=new j,Bh=new j;function a1(i,t,e){let n=new bi,s=new It,r=new It,a=new Fe,o=new Vo,l=new Ho,c={},f=e.maxTextureSize,h={[Qi]:on,[on]:Qi,[je]:je},u=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:n1,fragmentShader:i1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new ke;d.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let m=this.type;this.render=function(b,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Qu&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(xs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let R=m!==this.type;R&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(L=>L.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,L=b.length;I<L;I++){let X=b[I],O=X.shadow;if(O===void 0){ne("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let nt=O.getFrameExtents();s.multiply(nt),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/nt.x),s.x=r.x*nt.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/nt.y),s.y=r.y*nt.y,O.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=J,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===dr){if(X.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Fn(s.x,s.y,{format:es,type:ri,minFilter:En,magFilter:En,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new Fi(s.x,s.y,_n),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=_i,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=qe,O.map.depthTexture.magFilter=qe}else X.isPointLight?(O.map=new Ua(s.x),O.map.depthTexture=new Kr(s.x,si)):(O.map=new Fn(s.x,s.y),O.map.depthTexture=new Fi(s.x,s.y,si)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=_i,this.type===_s?(O.map.depthTexture.compareFunction=J?yh:vh,O.map.depthTexture.minFilter=En,O.map.depthTexture.magFilter=En):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=qe,O.map.depthTexture.magFilter=qe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let et=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,E);let at=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:E.layers;for(let ft=0;ft<et;ft++){let xt=O.getCamera(ft);if(X.isPointLight){let ut=O.camera,mt=O.matrix,Et=X.distance||ut.far;Et!==ut.far&&(ut.far=Et,ut.updateProjectionMatrix()),Da.setFromMatrixPosition(X.matrixWorld),ut.position.copy(Da),Bh.copy(ut.position),Bh.add(s1[ft]),ut.up.copy(r1[ft]),ut.lookAt(Bh),ut.updateMatrixWorld(),mt.makeTranslation(-Da.x,-Da.y,-Da.z),cd.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),O._frustum.setFromProjectionMatrix(cd,ut.coordinateSystem,ut.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(O.map),i.clear());let ut=O.getViewport(ft);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),z.viewport(a)}n=O.getFrustum(ft),S(x,E,xt,X,at,this.type)}O.isPointLightShadow!==!0&&this.type===dr&&M(O,E),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(U,P,D)};function M(b,x){let E=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Fn(s.x,s.y,{format:es,type:ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,E,u,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,E,p,_,null)}function T(b,x,E,U){let P=null,D=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)P=D;else if(P=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=P.uuid,R=x.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let L=I[R];L===void 0&&(L=P.clone(),I[R]=L,x.addEventListener("dispose",w)),P=L}if(P.visible=x.visible,P.wireframe=x.wireframe,U===dr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:h[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=E}return P}function S(b,x,E,U,P,D){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===dr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let I=t.update(b),L=b.material;if(Array.isArray(L)){let X=I.groups;for(let O=0,nt=X.length;O<nt;O++){let J=X[O],et=L[J.materialIndex];if(et&&et.visible){let at=T(b,et,U,D);b.onBeforeShadow(i,b,x,E,I,at,J),i.renderBufferDirect(E,null,I,at,b,J),b.onAfterShadow(i,b,x,E,I,at,J)}}}else if(L.visible){let X=T(b,L,U,D);b.onBeforeShadow(i,b,x,E,I,X,null),i.renderBufferDirect(E,null,I,X,b,null),b.onAfterShadow(i,b,x,E,I,X,null)}}let R=b.children;for(let I=0,L=R.length;I<L;I++)S(R[I],x,E,U,P,D)}function w(b){b.target.removeEventListener("dispose",w);for(let E in c){let U=c[E],P=b.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function o1(i,t){function e(){let k=!1,pt=new Fe,Mt=null,wt=new Fe(0,0,0,0);return{setMask:function(Ot){Mt!==Ot&&!k&&(i.colorMask(Ot,Ot,Ot,Ot),Mt=Ot)},setLocked:function(Ot){k=Ot},setClear:function(Ot,Ft,te,bt,B){B===!0&&(Ot*=bt,Ft*=bt,te*=bt),pt.set(Ot,Ft,te,bt),wt.equals(pt)===!1&&(i.clearColor(Ot,Ft,te,bt),wt.copy(pt))},reset:function(){k=!1,Mt=null,wt.set(-1,0,0,0)}}}function n(){let k=!1,pt=!1,Mt=null,wt=null,Ot=null;return{setReversed:function(Ft){if(pt!==Ft){let te=t.get("EXT_clip_control");Ft?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),pt=Ft;let bt=Ot;Ot=null,this.setClear(bt)}},getReversed:function(){return pt},setTest:function(Ft){Ft?St(i.DEPTH_TEST):qt(i.DEPTH_TEST)},setMask:function(Ft){Mt!==Ft&&!k&&(i.depthMask(Ft),Mt=Ft)},setFunc:function(Ft){if(pt&&(Ft=Df[Ft]),wt!==Ft){switch(Ft){case So:i.depthFunc(i.NEVER);break;case bo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case wo:i.depthFunc(i.GEQUAL);break;case Eo:i.depthFunc(i.GREATER);break;case Ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Ft}},setLocked:function(Ft){k=Ft},setClear:function(Ft){Ot!==Ft&&(Ot=Ft,pt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){k=!1,Mt=null,wt=null,Ot=null,pt=!1}}}function s(){let k=!1,pt=null,Mt=null,wt=null,Ot=null,Ft=null,te=null,bt=null,B=null;return{setTest:function($){k||($?St(i.STENCIL_TEST):qt(i.STENCIL_TEST))},setMask:function($){pt!==$&&!k&&(i.stencilMask($),pt=$)},setFunc:function($,ct,_t){(Mt!==$||wt!==ct||Ot!==_t)&&(i.stencilFunc($,ct,_t),Mt=$,wt=ct,Ot=_t)},setOp:function($,ct,_t){(Ft!==$||te!==ct||bt!==_t)&&(i.stencilOp($,ct,_t),Ft=$,te=ct,bt=_t)},setLocked:function($){k=$},setClear:function($){B!==$&&(i.clearStencil($),B=$)},reset:function(){k=!1,pt=null,Mt=null,wt=null,Ot=null,Ft=null,te=null,bt=null,B=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},p=new WeakMap,d=[],_=null,g=!1,m=null,M=null,T=null,S=null,w=null,b=null,x=null,E=new Jt(0,0,0),U=0,P=!1,D=null,z=null,R=null,I=null,L=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,nt=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(J)[1]),O=nt>=1):J.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),O=nt>=2);let et=null,at={},ft=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),ut=new Fe().fromArray(ft),mt=new Fe().fromArray(xt);function Et(k,pt,Mt,wt){let Ot=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(k,Ft),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Mt;te++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(pt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Ft}let Lt={};Lt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Zs),Kt(!1),jt(Qc),St(i.CULL_FACE),Vt(xs);function St(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function qt(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function ie(k,pt){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[k]===pt?!1:(i.bindFramebuffer(k,pt),u[k]=pt,!0)}function H(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function gt(k,pt){let Mt=d,wt=!1;if(k){Mt=p.get(pt),Mt===void 0&&(Mt=[],p.set(pt,Mt));let Ot=k.textures;if(Mt.length!==Ot.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,te=Ot.length;Ft<te;Ft++)Mt[Ft]=i.COLOR_ATTACHMENT0+Ft;Mt.length=Ot.length,wt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(Mt)}function Ut(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let Nt={[vs]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[nf]:i.FUNC_REVERSE_SUBTRACT};Nt[sf]=i.MIN,Nt[rf]=i.MAX;let Yt={[af]:i.ZERO,[of]:i.ONE,[lf]:i.SRC_COLOR,[ih]:i.SRC_ALPHA,[pf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[hf]:i.DST_ALPHA,[cf]:i.ONE_MINUS_SRC_COLOR,[sh]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[mf]:i.CONSTANT_COLOR,[gf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[xf]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(k,pt,Mt,wt,Ot,Ft,te,bt,B,$){if(k===xs){g===!0&&(qt(i.BLEND),g=!1);return}if(g===!1&&(St(i.BLEND),g=!0),k!==tf){if(k!==m||$!==P){if((M!==vs||w!==vs)&&(i.blendEquation(i.FUNC_ADD),M=vs,w=vs),$)switch(k){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",k);break}else switch(k){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case eh:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",k);break}T=null,S=null,b=null,x=null,E.set(0,0,0),U=0,m=k,P=$}return}Ot=Ot||pt,Ft=Ft||Mt,te=te||wt,(pt!==M||Ot!==w)&&(i.blendEquationSeparate(Nt[pt],Nt[Ot]),M=pt,w=Ot),(Mt!==T||wt!==S||Ft!==b||te!==x)&&(i.blendFuncSeparate(Yt[Mt],Yt[wt],Yt[Ft],Yt[te]),T=Mt,S=wt,b=Ft,x=te),(bt.equals(E)===!1||B!==U)&&(i.blendColor(bt.r,bt.g,bt.b,B),E.copy(bt),U=B),m=k,P=!1}function Pt(k,pt){k.side===je?qt(i.CULL_FACE):St(i.CULL_FACE);let Mt=k.side===on;pt&&(Mt=!Mt),Kt(Mt),k.blending===pr&&k.transparent===!1?Vt(xs):Vt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let wt=k.stencilWrite;o.setTest(wt),wt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ge(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(k){D!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),D=k)}function jt(k){k!==Ju?(St(i.CULL_FACE),k!==z&&(k===Qc?i.cullFace(i.BACK):k===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qt(i.CULL_FACE),z=k}function Qt(k){k!==R&&(O&&i.lineWidth(k),R=k)}function ge(k,pt,Mt){k?(St(i.POLYGON_OFFSET_FILL),(I!==pt||L!==Mt)&&(I=pt,L=Mt,a.getReversed()&&(pt=-pt,Mt=-Mt),i.polygonOffset(pt,Mt))):qt(i.POLYGON_OFFSET_FILL)}function xe(k){k?St(i.SCISSOR_TEST):qt(i.SCISSOR_TEST)}function De(k){k===void 0&&(k=i.TEXTURE0+X-1),et!==k&&(i.activeTexture(k),et=k)}function Q(k,pt,Mt){Mt===void 0&&(et===null?Mt=i.TEXTURE0+X-1:Mt=et);let wt=at[Mt];wt===void 0&&(wt={type:void 0,texture:void 0},at[Mt]=wt),(wt.type!==k||wt.texture!==pt)&&(et!==Mt&&(i.activeTexture(Mt),et=Mt),i.bindTexture(k,pt||Lt[k]),wt.type=k,wt.texture=pt)}function W(){let k=at[et];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function ht(){try{i.compressedTexImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function q(){try{i.texSubImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function G(){try{i.texSubImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function Z(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function y(){try{i.texStorage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function v(){try{i.texStorage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function C(){try{i.texImage2D(...arguments)}catch(k){ee("WebGLState:",k)}}function N(){try{i.texImage3D(...arguments)}catch(k){ee("WebGLState:",k)}}function F(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function K(k,pt){h[k]!==pt&&(i.pixelStorei(k,pt),h[k]=pt)}function st(k){ut.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ut.copy(k))}function it(k){mt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),mt.copy(k))}function lt(k,pt){let Mt=c.get(pt);Mt===void 0&&(Mt=new WeakMap,c.set(pt,Mt));let wt=Mt.get(k);wt===void 0&&(wt=i.getUniformBlockIndex(pt,k.name),i.uniformBlockBinding(pt,wt,wt),Mt.set(k,wt))}function vt(k,pt,Mt){let Ot=c.get(pt).get(k);l[Ot]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,Mt),l[Ot]=Mt)}function At(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},et=null,at={},u={},l={},p=new WeakMap,d=[],_=null,g=!1,m=null,M=null,T=null,S=null,w=null,b=null,x=null,E=new Jt(0,0,0),U=0,P=!1,D=null,z=null,R=null,I=null,L=null,ut.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:qt,bindFramebuffer:ie,getBoundFramebuffer:H,drawBuffers:gt,useProgram:Ut,setBlending:Vt,setMaterial:Pt,setFlipSided:Kt,setCullFace:jt,setLineWidth:Qt,setPolygonOffset:ge,setScissorTest:xe,activeTexture:De,bindTexture:Q,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:ht,texImage2D:C,texImage3D:N,pixelStorei:K,getParameter:F,updateUBOMapping:lt,uniformBlockBinding:vt,texStorage2D:y,texStorage3D:v,texSubImage2D:q,texSubImage3D:G,compressedTexSubImage2D:Y,compressedTexSubImage3D:Z,scissor:st,viewport:it,reset:At}}function l1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,f=new WeakMap,h=new Set,u,p=new WeakMap,d=new Set,_=new FinalizationRegistry(y=>d.delete(y)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,v){return g?new OffscreenCanvas(y,v):qr("canvas")}function M(y,v,C){let N=1,F=Z(y);if((F.width>C||F.height>C)&&(N=C/Math.max(F.width,F.height)),N<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let K=Math.floor(N*F.width),st=Math.floor(N*F.height);u===void 0&&(u=m(K,st));let it=v?m(K,st):u;return it.width=K,it.height=st,it.getContext("2d").drawImage(y,0,0,K,st),ne("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+K+"x"+st+")."),it}else return"data"in y&&ne("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),y;return y}function T(y){return y.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,v,C,N,F,K=!1){if(y!==null){if(i[y]!==void 0)return i[y];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let st;N&&(st=t.get("EXT_texture_norm16"),st||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=v;if(v===i.RED&&(C===i.FLOAT&&(it=i.R32F),C===i.HALF_FLOAT&&(it=i.R16F),C===i.UNSIGNED_BYTE&&(it=i.R8),C===i.UNSIGNED_SHORT&&st&&(it=st.R16_EXT),C===i.SHORT&&st&&(it=st.R16_SNORM_EXT)),v===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(it=i.R8UI),C===i.UNSIGNED_SHORT&&(it=i.R16UI),C===i.UNSIGNED_INT&&(it=i.R32UI),C===i.BYTE&&(it=i.R8I),C===i.SHORT&&(it=i.R16I),C===i.INT&&(it=i.R32I)),v===i.RG&&(C===i.FLOAT&&(it=i.RG32F),C===i.HALF_FLOAT&&(it=i.RG16F),C===i.UNSIGNED_BYTE&&(it=i.RG8),C===i.UNSIGNED_SHORT&&st&&(it=st.RG16_EXT),C===i.SHORT&&st&&(it=st.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(it=i.RG8UI),C===i.UNSIGNED_SHORT&&(it=i.RG16UI),C===i.UNSIGNED_INT&&(it=i.RG32UI),C===i.BYTE&&(it=i.RG8I),C===i.SHORT&&(it=i.RG16I),C===i.INT&&(it=i.RG32I)),v===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(it=i.RGB8UI),C===i.UNSIGNED_SHORT&&(it=i.RGB16UI),C===i.UNSIGNED_INT&&(it=i.RGB32UI),C===i.BYTE&&(it=i.RGB8I),C===i.SHORT&&(it=i.RGB16I),C===i.INT&&(it=i.RGB32I)),v===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),C===i.UNSIGNED_INT&&(it=i.RGBA32UI),C===i.BYTE&&(it=i.RGBA8I),C===i.SHORT&&(it=i.RGBA16I),C===i.INT&&(it=i.RGBA32I)),v===i.RGB&&(C===i.UNSIGNED_SHORT&&st&&(it=st.RGB16_EXT),C===i.SHORT&&st&&(it=st.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),v===i.RGBA){let lt=K?Xr:Me.getTransfer(F);C===i.FLOAT&&(it=i.RGBA32F),C===i.HALF_FLOAT&&(it=i.RGBA16F),C===i.UNSIGNED_BYTE&&(it=lt===Ie?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&st&&(it=st.RGBA16_EXT),C===i.SHORT&&st&&(it=st.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(y,v){let C;return y?v===null||v===si||v===Ms?C=i.DEPTH24_STENCIL8:v===_n?C=i.DEPTH32F_STENCIL8:v===mr&&(C=i.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===si||v===Ms?C=i.DEPTH_COMPONENT24:v===_n?C=i.DEPTH_COMPONENT32F:v===mr&&(C=i.DEPTH_COMPONENT16),C}function E(y,v){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==qe&&y.minFilter!==En?Math.log2(Math.max(v.width,v.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?v.mipmaps.length:1}function U(y){let v=new WeakRef(y);n.get(y).__ref=v,d.add(v),_.register(y,v,v)}function P(y){let v=n.get(y).__ref;v!==void 0&&(d.delete(v),_.unregister(v))}function D(y){R(y.target)}function z(y){I(y.target)}function R(y){y.removeEventListener("dispose",D),P(y),X(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&h.delete(y)}function I(y){y.removeEventListener("dispose",z),P(y),nt(y)}function L(){for(let y of d){let v=y.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):R(v))}d.clear(),h.clear()}function X(y){let v=n.get(y);if(v.__webglInit===void 0)return;let C=y.source,N=p.get(C);if(N){let F=N[v.__cacheKey];F.usedTimes--,F.usedTimes===0&&O(y),Object.keys(N).length===0&&p.delete(C)}n.remove(y)}function O(y){let v=n.get(y);i.deleteTexture(v.__webglTexture);let C=y.source,N=p.get(C);delete N[v.__cacheKey],a.memory.textures--}function nt(y){let v=n.get(y);v.__depthDisposeCallback&&v.__depthDisposeCallback();let C=y.depthTexture;if(C&&C.renderTarget===y&&R(C),y.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(v.__webglFramebuffer[F]))for(let K=0;K<v.__webglFramebuffer[F].length;K++)i.deleteFramebuffer(v.__webglFramebuffer[F][K]);else i.deleteFramebuffer(v.__webglFramebuffer[F]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[F])}else{if(Array.isArray(v.__webglFramebuffer))for(let F=0;F<v.__webglFramebuffer.length;F++)i.deleteFramebuffer(v.__webglFramebuffer[F]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let F=0;F<v.__webglColorRenderbuffer.length;F++)v.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[F]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let N=y.textures;for(let F=0,K=N.length;F<K;F++){let st=n.get(N[F]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(N[F])}n.remove(y)}let J=0;function et(){J=0}function at(){return J}function ft(y){J=y}function xt(){let y=J;return y>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,y}function ut(y){let v=[];return v.push(y.wrapS),v.push(y.wrapT),v.push(y.wrapR||0),v.push(y.magFilter),v.push(y.minFilter),v.push(y.anisotropy),v.push(y.internalFormat),v.push(y.format),v.push(y.type),v.push(y.generateMipmaps),v.push(y.mipmapsAutoUpdate),v.push(y.premultiplyAlpha),v.push(y.flipY),v.push(y.unpackAlignment),v.push(y.colorSpace),v.join()}function mt(y,v){let C=n.get(y);if(y.isVideoTexture&&G(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&C.__version!==y.version){let N=y.image;if(N===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(C,y,v);return}}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+v)}function Et(y,v){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){Vt(C,y,v);return}else y.isExternalTexture&&(C.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+v)}function Lt(y,v){let C=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&C.__version!==y.version){Vt(C,y,v);return}e.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+v)}function St(y,v){let C=n.get(y);if(y.version>0&&C.__version!==y.version){Pt(C,y,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+v)}let qt={[gi]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},ie={[qe]:i.NEAREST,[il]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Mf]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},H={[Af]:i.NEVER,[Mh]:i.ALWAYS,[wf]:i.LESS,[vh]:i.LEQUAL,[Ef]:i.EQUAL,[yh]:i.GEQUAL,[Rf]:i.GREATER,[Cf]:i.NOTEQUAL};function gt(y,v){let C=v.magFilter,N=v.minFilter;if(v.type===_n&&v.format!==_i&&v.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((C!==qe||N!==qe&&N!==il)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=qe,N=N!==qe&&N!==En&&v.mipmaps.length>0?il:qe),i.texParameteri(y,i.TEXTURE_WRAP_S,qt[v.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,qt[v.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,qt[v.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ie[C]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ie[N]),v.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,H[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===qe||v.minFilter!==fh&&v.minFilter!==ys||v.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ut(y,v){let C=!1;y.__webglInit===void 0&&(y.__webglInit=!0,v.addEventListener("dispose",D),U(v));let N=v.source,F=p.get(N);F===void 0&&(F={},p.set(N,F));let K=ut(v);if(K!==y.__cacheKey){F[K]===void 0&&(F[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,C=!0),F[K].usedTimes++;let st=F[y.__cacheKey];st!==void 0&&(F[y.__cacheKey].usedTimes--,st.usedTimes===0&&O(v)),y.__cacheKey=K,y.__webglTexture=F[K].texture}return C}function Nt(y,v,C){return Math.floor(Math.floor(y/C)/v)}function Yt(y,v,C,N){let K=y.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,C,N,v.data);else{K.sort((At,k)=>At.start-k.start);let st=0;for(let At=1;At<K.length;At++){let k=K[st],pt=K[At],Mt=k.start+k.count,wt=Nt(pt.start,v.width,4),Ot=Nt(k.start,v.width,4);pt.start<=Mt+1&&wt===Ot&&Nt(pt.start+pt.count-1,v.width,4)===wt?k.count=Math.max(k.count,pt.start+pt.count-k.start):(++st,K[st]=pt)}K.length=st+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let At=0,k=K.length;At<k;At++){let pt=K[At],Mt=Math.floor(pt.start/4),wt=Math.ceil(pt.count/4),Ot=Mt%v.width,Ft=Math.floor(Mt/v.width),te=wt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Ot,Ft,te,bt,C,N,v.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Vt(y,v,C){let N=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(N=i.TEXTURE_3D);let F=Ut(y,v),K=v.source;e.bindTexture(N,y.__webglTexture,i.TEXTURE0+C);let st=n.get(K);if(K.version!==st.__version||F===!0){if(e.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let bt=Me.getPrimaries(Me.workingColorSpace),B=v.colorSpace===Bi?null:Me.getPrimaries(v.colorSpace),$=v.colorSpace===Bi||bt===B?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let lt=M(v.image,!1,s.maxTextureSize);lt=Y(v,lt);let vt=r.convert(v.format,v.colorSpace),At=r.convert(v.type),k=b(v.internalFormat,vt,At,v.normalized,v.colorSpace,v.isVideoTexture);gt(N,v);let pt,Mt=v.mipmaps,wt=v.isVideoTexture!==!0,Ot=st.__version===void 0||F===!0,Ft=K.dataReady,te=E(v,lt);if(v.isDepthTexture)k=x(v.format===Ai,v.type),Ot&&(wt?e.texStorage2D(i.TEXTURE_2D,1,k,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,k,lt.width,lt.height,0,vt,At,null));else if(v.isDataTexture)if(Mt.length>0){wt&&Ot&&e.texStorage2D(i.TEXTURE_2D,te,k,Mt[0].width,Mt[0].height);for(let bt=0,B=Mt.length;bt<B;bt++)pt=Mt[bt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,vt,At,pt.data):e.texImage2D(i.TEXTURE_2D,bt,k,pt.width,pt.height,0,vt,At,pt.data);v.generateMipmaps=!1}else wt?(Ot&&e.texStorage2D(i.TEXTURE_2D,te,k,lt.width,lt.height),Ft&&Yt(v,lt,vt,At)):e.texImage2D(i.TEXTURE_2D,0,k,lt.width,lt.height,0,vt,At,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){wt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,k,Mt[0].width,Mt[0].height,lt.depth);for(let bt=0,B=Mt.length;bt<B;bt++)if(pt=Mt[bt],v.format!==zn)if(vt!==null)if(wt){if(Ft)if(v.layerUpdates.size>0){let $=Ih(pt.width,pt.height,v.format,v.type);for(let ct of v.layerUpdates){let _t=pt.data.subarray(ct*$/pt.data.BYTES_PER_ELEMENT,(ct+1)*$/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,ct,pt.width,pt.height,1,vt,_t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,lt.depth,vt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,k,pt.width,pt.height,lt.depth,0,pt.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,lt.depth,vt,At,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,k,pt.width,pt.height,lt.depth,0,vt,At,pt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{wt&&Ot&&e.texStorage2D(i.TEXTURE_2D,te,k,Mt[0].width,Mt[0].height);for(let bt=0,B=Mt.length;bt<B;bt++)pt=Mt[bt],v.format!==zn?vt!==null?wt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,vt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,k,pt.width,pt.height,0,pt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,pt.width,pt.height,vt,At,pt.data):e.texImage2D(i.TEXTURE_2D,bt,k,pt.width,pt.height,0,vt,At,pt.data)}else if(v.isDataArrayTexture)if(wt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,k,lt.width,lt.height,lt.depth),Ft)if(v.layerUpdates.size>0){let bt=Ih(lt.width,lt.height,v.format,v.type);for(let B of v.layerUpdates){let $=lt.data.subarray(B*bt/lt.data.BYTES_PER_ELEMENT,(B+1)*bt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,B,lt.width,lt.height,1,vt,At,$)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,vt,At,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,lt.width,lt.height,lt.depth,0,vt,At,lt.data);else if(v.isData3DTexture)wt?(Ot&&e.texStorage3D(i.TEXTURE_3D,te,k,lt.width,lt.height,lt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,vt,At,lt.data)):e.texImage3D(i.TEXTURE_3D,0,k,lt.width,lt.height,lt.depth,0,vt,At,lt.data);else if(v.isFramebufferTexture){if(Ot)if(wt)e.texStorage2D(i.TEXTURE_2D,te,k,lt.width,lt.height);else{let bt=lt.width,B=lt.height;for(let $=0;$<te;$++)e.texImage2D(i.TEXTURE_2D,$,k,bt,B,0,vt,At,null),bt>>=1,B>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==bt){bt.appendChild(lt),h.add(v),bt.onpaint=_t=>{let Tt=_t.changedElements;for(let zt of h)Tt.includes(zt.image)&&(zt.needsUpdate=!0)},bt.requestPaint();return}let B;try{B=bt.getElementImageDefaultSize(lt)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;bt.requestPaint();return}let $=Math.ceil(B.width),ct=Math.ceil(B.height);if($===0||ct===0)return;(Ot||y.__width!==$||y.__height!==ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$,ct,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=$,y.__height=ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:$,height:ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(wt&&Ot){let bt=Z(Mt[0]);e.texStorage2D(i.TEXTURE_2D,te,k,bt.width,bt.height)}for(let bt=0,B=Mt.length;bt<B;bt++)pt=Mt[bt],wt?Ft&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,vt,At,pt):e.texImage2D(i.TEXTURE_2D,bt,k,vt,At,pt);v.generateMipmaps=!1}else if(wt){if(Ot){let bt=Z(lt);e.texStorage2D(i.TEXTURE_2D,te,k,bt.width,bt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,At,lt)}else e.texImage2D(i.TEXTURE_2D,0,k,vt,At,lt);T(v)&&v.mipmapsAutoUpdate===!0&&S(N),st.__version=K.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Pt(y,v,C){if(v.image.length!==6)return;let N=Ut(y,v),F=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+C);let K=n.get(F);if(F.version!==K.__version||N===!0){e.activeTexture(i.TEXTURE0+C);let st=Me.getPrimaries(Me.workingColorSpace),it=v.colorSpace===Bi?null:Me.getPrimaries(v.colorSpace),lt=v.colorSpace===Bi||st===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let vt=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,k=[];for(let ct=0;ct<6;ct++)!vt&&!At?k[ct]=M(v.image[ct],!0,s.maxCubemapSize):k[ct]=At?v.image[ct].image:v.image[ct],k[ct]=Y(v,k[ct]);let pt=k[0],Mt=r.convert(v.format,v.colorSpace),wt=r.convert(v.type),Ot=b(v.internalFormat,Mt,wt,v.normalized,v.colorSpace),Ft=v.isVideoTexture!==!0,te=K.__version===void 0||N===!0,bt=F.dataReady,B=E(v,pt);gt(i.TEXTURE_CUBE_MAP,v);let $;if(v.isDepthTexture){if(Ot=x(v.format===Ai,v.type),te)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,pt.width,pt.height);else for(let ct=0;ct<6;ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Ot,pt.width,pt.height,0,Mt,wt,null)}else if(vt){Ft&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,B,Ot,pt.width,pt.height);for(let ct=0;ct<6;ct++){$=k[ct].mipmaps;for(let _t=0;_t<$.length;_t++){let Tt=$[_t];v.format!==zn?Mt!==null?Ft?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t,0,0,Tt.width,Tt.height,Mt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t,Ot,Tt.width,Tt.height,0,Tt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t,0,0,Tt.width,Tt.height,Mt,wt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t,Ot,Tt.width,Tt.height,0,Mt,wt,Tt.data)}}}else{if($=v.mipmaps,Ft&&te){$.length>0&&B++;let ct=Z(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,B,Ot,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(At){Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,k[ct].width,k[ct].height,Mt,wt,k[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Ot,k[ct].width,k[ct].height,0,Mt,wt,k[ct].data);for(let _t=0;_t<$.length;_t++){let zt=$[_t].image[ct].image;Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t+1,0,0,zt.width,zt.height,Mt,wt,zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t+1,Ot,zt.width,zt.height,0,Mt,wt,zt.data)}}else{Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Mt,wt,k[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Ot,Mt,wt,k[ct]);for(let _t=0;_t<$.length;_t++){let Tt=$[_t];Ft?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t+1,0,0,Mt,wt,Tt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,_t+1,Ot,Mt,wt,Tt.image[ct])}}}T(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),K.__version=F.version,v.onUpdate&&v.onUpdate(v)}y.__version=v.version}function Kt(y,v,C,N,F,K){let st=r.convert(C.format,C.colorSpace),it=r.convert(C.type),lt=b(C.internalFormat,st,it,C.normalized,C.colorSpace),vt=n.get(v),At=n.get(C);if(At.__renderTarget=v,!vt.__hasExternalTextures){let k=Math.max(1,v.width>>K),pt=Math.max(1,v.height>>K);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?e.texImage3D(F,K,lt,k,pt,v.depth,0,st,it,null):e.texImage2D(F,K,lt,k,pt,0,st,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),q(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,F,At.__webglTexture,0,ht(v)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,F,At.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(y,v,C){if(i.bindRenderbuffer(i.RENDERBUFFER,y),v.depthBuffer){let N=v.depthTexture,F=N&&N.isDepthTexture?N.type:null,K=x(v.stencilBuffer,F),st=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(v),K,v.width,v.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(v),K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,y)}else{let N=v.textures;for(let F=0;F<N.length;F++){let K=N[F],st=r.convert(K.format,K.colorSpace),it=r.convert(K.type),lt=b(K.internalFormat,st,it,K.normalized,K.colorSpace);q(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(v),lt,v.width,v.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(y,v,C){let N=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=n.get(v.depthTexture);F.__renderTarget=v;let K=N?v.depthTexture.image[0]:v.depthTexture.image;(!F.__webglTexture||K.width!==v.width||K.height!==v.height)&&(K.width=v.width,K.height=v.height,v.depthTexture.needsUpdate=!0),N?St(v.depthTexture,0):mt(v.depthTexture,0);let st=F.__webglTexture,it=ht(v),lt=N?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,vt=v.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===_i)q(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,lt,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,lt,st,0);else if(v.depthTexture.format===Ai)q(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,lt,st,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,lt,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(y){let v=n.get(y),C=y.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==y.depthTexture){let N=y.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),N){let F=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,N.removeEventListener("dispose",F)};N.addEventListener("dispose",F),v.__depthDisposeCallback=F}v.__boundDepthTexture=N}if(y.depthTexture&&!v.__autoAllocateDepthBuffer)if(C)for(let N=0;N<6;N++)Qt(v.__webglFramebuffer[N],y,N);else y.texture.mipmaps.length>0?Qt(v.__webglFramebuffer[0],y,0):Qt(v.__webglFramebuffer,y,0);else if(C){v.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[N]),v.__webglDepthbuffer[N]===void 0)v.__webglDepthbuffer[N]=i.createRenderbuffer(),jt(v.__webglDepthbuffer[N],y,!1);else{let F=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,K)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),jt(v.__webglDepthbuffer,y,!1);else{let F=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(y,v,C){let N=n.get(y);v!==void 0&&Kt(N.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&ge(y)}function De(y){let v=y.texture,C=n.get(y),N=n.get(v);y.addEventListener("dispose",z),U(y);let F=y.textures,K=y.isWebGLCubeRenderTarget===!0,st=F.length>1;if(st||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=v.version,a.memory.textures++),K){C.__webglFramebuffer=[];for(let it=0;it<6;it++)if(v.mipmaps.length>0){C.__webglFramebuffer[it]=[];for(let lt=0;lt<v.mipmaps.length;lt++)C.__webglFramebuffer[it][lt]=i.createFramebuffer()}else C.__webglFramebuffer[it]=i.createFramebuffer()}else{if(v.mipmaps.length>0){C.__webglFramebuffer=[];for(let it=0;it<v.mipmaps.length;it++)C.__webglFramebuffer[it]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(st)for(let it=0,lt=F.length;it<lt;it++){let vt=n.get(F[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&q(y)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let it=0;it<F.length;it++){let lt=F[it];C.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[it]);let vt=r.convert(lt.format,lt.colorSpace),At=r.convert(lt.type),k=b(lt.internalFormat,vt,At,lt.normalized,lt.colorSpace,y.isXRRenderTarget===!0),pt=ht(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,k,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,C.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(C.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),gt(i.TEXTURE_CUBE_MAP,v);for(let it=0;it<6;it++)if(v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Kt(C.__webglFramebuffer[it][lt],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,lt);else Kt(C.__webglFramebuffer[it],y,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);T(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(st){for(let it=0,lt=F.length;it<lt;it++){let vt=F[it],At=n.get(vt),k=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(k=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,At.__webglTexture),gt(k,vt),Kt(C.__webglFramebuffer,y,vt,i.COLOR_ATTACHMENT0+it,k,0),T(vt)&&S(k)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(it=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,N.__webglTexture),gt(it,v),v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Kt(C.__webglFramebuffer[lt],y,v,i.COLOR_ATTACHMENT0,it,lt);else Kt(C.__webglFramebuffer,y,v,i.COLOR_ATTACHMENT0,it,0);T(v)?S(it):v.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&ge(y)}function Q(y){let v=y.textures;for(let C=0,N=v.length;C<N;C++){let F=v[C];if(T(F)&&F.mipmapsAutoUpdate===!0){let K=w(y),st=n.get(F).__webglTexture;e.bindTexture(K,st),S(K),e.unbindTexture()}}}let W=[];function tt(y){if(y.samples>0){if(q(y)===!1){let v=y.textures,C=y.width,N=y.height,F=i.COLOR_BUFFER_BIT,K=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(y),it=v.length>1;if(it)for(let vt=0;vt<v.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let vt=0;vt<v.length;vt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[vt]);let At=n.get(v[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,At,0)}i.blitFramebuffer(0,0,C,N,0,0,C,N,F,i.NEAREST),l===!0&&(W.length=0,W.push(i.COLOR_ATTACHMENT0+vt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&W.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<v.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,st.__webglColorRenderbuffer[vt]);let At=n.get(v[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,At,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let v=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ht(y){return Math.min(s.maxSamples,y.samples)}function q(y){let v=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function G(y){let v=a.render.frame;f.get(y)!==v&&(f.set(y,v),y.update())}function Y(y,v){let C=y.colorSpace,N=y.format,F=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||C!==Wr&&C!==Bi&&(Me.getTransfer(C)===Ie?(N!==zn||F!==Pn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",C)),v}function Z(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=xt,this.resetTextureUnits=et,this.getTextureUnits=at,this.setTextureUnits=ft,this.setTexture2D=mt,this.setTexture2DArray=Et,this.setTexture3D=Lt,this.setTextureCube=St,this.rebindTextures=xe,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=q,this.dispose=L}function c1(i,t){function e(n,s=Bi){let r,a=Me.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===sl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===zn)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===es)return i.RG;if(n===cl)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Aa||n===wa||n===Ea||n===Ra)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===_l||n===xl||n===vl||n===Ca||n===yl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===bl||n===Tl||n===Al||n===wl||n===El||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ul||n===Fl||n===Ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ul)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===zl||n===Pa||n===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:h1,fragmentShader:u1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,d=null,_=typeof XRWebGLBinding<"u",g=new qh,m={},M=e.getContextAttributes(),T=null,S=null,w=[],b=[],x=new It,E=null,U=null,P=new Sn;P.viewport=new Fe;let D=new Sn;D.viewport=new Fe;let z=[P,D],R=new tl,I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let mt=w[ut];return mt===void 0&&(mt=new nr,w[ut]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(ut){let mt=w[ut];return mt===void 0&&(mt=new nr,w[ut]=mt),mt.getGripSpace()},this.getHand=function(ut){let mt=w[ut];return mt===void 0&&(mt=new nr,w[ut]=mt),mt.getHandSpace()};function X(ut){let mt=b.indexOf(ut.inputSource);if(mt===-1)return;let Et=w[mt];Et!==void 0&&(Et.update(ut.inputSource,ut.frame,c||a),Et.dispatchEvent({type:ut.type,data:ut.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",nt);for(let ut=0;ut<w.length;ut++){let mt=b[ut];mt!==null&&(b[ut]=null,w[ut].disconnect(mt))}I=null,L=null,g.reset();for(let ut in m)delete m[ut];if(t.setRenderTarget(T),p=null,u=null,h=null,s=null,S=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),U!==null){let ut=U.camera;ut.fov=U.fov,ut.zoom=U.zoom,ut.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=M.stencil?Ai:_i,Lt=M.stencil?Ms:si);let qt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Fn(u.textureWidth,u.textureHeight,{format:zn,type:Pn,depthTexture:new Fi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Fn(p.framebufferWidth,p.framebufferHeight,{format:zn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(ut){for(let mt=0;mt<ut.removed.length;mt++){let Et=ut.removed[mt],Lt=b.indexOf(Et);Lt>=0&&(b[Lt]=null,w[Lt].disconnect(Et))}for(let mt=0;mt<ut.added.length;mt++){let Et=ut.added[mt],Lt=b.indexOf(Et);if(Lt===-1){for(let qt=0;qt<w.length;qt++)if(qt>=b.length){b.push(Et),Lt=qt;break}else if(b[qt]===null){b[qt]=Et,Lt=qt;break}if(Lt===-1)break}let St=w[Lt];St&&St.connect(Et)}}function J(ut,mt){mt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(mt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let mt=ut.near,Et=ut.far;g.texture!==null&&(g.depthNear>0&&(mt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),R.near=D.near=P.near=mt,R.far=D.far=P.far=Et,(I!==R.near||L!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,L=R.far),R.layers.mask=ut.layers.mask|6,P.layers.mask=R.layers.mask&-5,D.layers.mask=R.layers.mask&-3;let Lt=ut.parent,St=R.cameras;J(R,Lt);for(let qt=0;qt<St.length;qt++)J(St[qt],Lt);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&ut.isPerspectiveCamera&&(U={camera:ut,fov:ut.fov,zoom:ut.zoom}),et(ut,R,Lt)};function et(ut,mt,Et){Et===null?ut.matrix.copy(mt.matrixWorld):(ut.matrix.copy(Et.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(mt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(mt.projectionMatrix),ut.projectionMatrixInverse.copy(mt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Qs*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ut){l=ut,u!==null&&(u.fixedFoveation=ut),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ut)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(ut){return m[ut]};let at=null;function ft(ut,mt){if(f=mt.getViewerPose(c||a),d=mt,f!==null){let Et=f.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Lt=!1;Et.length!==R.cameras.length&&(R.cameras.length=0,Lt=!0);for(let H=0;H<Et.length;H++){let gt=Et[H],Ut=null;if(p!==null)Ut=p.getViewport(gt);else{let Yt=h.getViewSubImage(u,gt);Ut=Yt.viewport,H===0&&(t.setRenderTargetTextures(S,Yt.colorTexture,Yt.depthStencilTexture),t.setRenderTarget(S))}let Nt=z[H];Nt===void 0&&(Nt=new Sn,Nt.layers.enable(H),Nt.viewport=new Fe,z[H]=Nt),Nt.matrix.fromArray(gt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(gt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),H===0&&(R.matrix.copy(Nt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Lt===!0&&R.cameras.push(Nt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let H=h.getDepthInformation(Et[0]);H&&H.isValid&&H.texture&&g.init(H,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let H=0;H<Et.length;H++){let gt=Et[H].camera;if(gt){let Ut=m[gt];Ut||(Ut=new Qr,m[gt]=Ut);let Nt=h.getCameraImage(gt);Ut.sourceTexture=Nt}}}}for(let Et=0;Et<w.length;Et++){let Lt=b[Et],St=w[Et];Lt!==null&&St!==void 0&&St.update(Lt,mt,c||a)}at&&at(ut,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),d=null}let xt=new hd;xt.setAnimationLoop(ft),this.setAnimationLoop=function(ut){at=ut},this.dispose=function(){}}},f1=new we,yd=new le;yd.set(-1,0,0,0,1,0,0,0,1);function d1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Rh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===on&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===on&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),T=M.envMap,S=M.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(f1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(yd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,t,e,n){let s={},r={};function a(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,T){let S=s[M.id];S===void 0&&(d(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",g));let w=T.program;n.updateUBOMapping(M,w);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=i.createBuffer(),S=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=S.length;b<x;b++){let E=S[b];if(Array.isArray(E))for(let U=0,P=E.length;U<P;U++)f(E[U],b,U,w);else f(E,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,T,S,w){if(u(M,T,S,w)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let E=0;for(let U=0;U<x.length;U++){let P=x[U],D=_(P,!0);h(P,M.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function h(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function u(M,T,S,w){let b=M.value,x=T+"_"+S;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let E=w[x],U=!1;for(let P=0;P<b.length;P++)p(b[P],E,P)===!0&&(U=!0);return U}return p(b,w,x)}function p(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let w=T[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function d(M){let T=M.uniforms,S=0,w=16;for(let x=0,E=T.length;x<E;x++){let U=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,D=U.length;P<D;P++){let z=U[P],R=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(T[x])||Array.isArray(z.value),L=S;for(let O=0,nt=R.length;O<nt;O++){let J=R[O],et=_(J,I),at=S%w,ft=at%et.boundary,xt=at+ft;S+=ft,xt!==0&&w-xt<et.storage&&(S+=w-xt),O===0&&(L=S),S+=et.storage}let X=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new X((S-L)/Float32Array.BYTES_PER_ELEMENT),z.__offset=L}}let b=S%w;return b>0&&(S+=w-b),M.__size=S,M.__cache={},this}function _(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let T=M.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var m1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function g1(){return wi===null&&(wi=new ms(m1,16,16,es,ri),wi.name="DFG_LUT",wi.minFilter=En,wi.magFilter=En,wi.wrapS=pi,wi.wrapT=pi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var ql=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Pn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=p,g=new Set([hl,cl,ll]),m=new Set([Pn,si,mr,Ms,rl,al]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],E=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,z=null,R=null,I=null,L=null;this._outputColorSpace=Ke;let X=0,O=0,nt=null,J=-1,et=null,at=new Fe,ft=new Fe,xt=null,ut=new Jt(0),mt=0,Et=e.width,Lt=e.height,St=1,qt=null,ie=null,H=new Fe(0,0,Et,Lt),gt=new Fe(0,0,Et,Lt),Ut=!1,Nt=new bi,Yt=new No,Vt=!1,Pt=!1,Kt=new we,jt=new j,Qt=new Fe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function De(){return nt===null?St:1}let Q=n;function W(A,V){return e.getContext(A,V)}let tt,ht,q,G,Y,Z,y,v,C,N,F,K,st,it,lt,vt,At,k,pt,Mt,wt,Ot,Ft;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",B,!1),e.addEventListener("webglcontextrestored",$,!1),e.addEventListener("webglcontextcreationerror",ct,!1),Q===null){let V="webgl2";if(Q=W(V,A),Q===null)throw W(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(A){throw e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",$,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ee("WebGLRenderer: "+A.message),A}function te(){tt=new E_(Q),tt.init(),wt=new c1(Q,tt),ht=new g_(Q,tt,t,wt),q=new o1(Q,tt),ht.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),R=Q.createFramebuffer(),I=Q.createFramebuffer(),L=Q.createFramebuffer(),G=new P_(Q),Y=new Yx,Z=new l1(Q,tt,q,Y,ht,wt,G),y=new w_(P),v=new Cm(Q),Ot=new p_(Q,v),C=new R_(Q,v,G,Ot),N=new L_(Q,C,v,Ot,G),k=new I_(Q,ht,Z),lt=new __(Y),F=new qx(P,y,tt,ht,Ot,lt),K=new d1(P,Y),st=new jx,it=new e1(tt),At=new d_(P,y,q,N,d,l),vt=new a1(P,N,ht),Ft=new p1(Q,G,ht,q),pt=new m_(Q,tt,G),Mt=new C_(Q,tt,G),G.programs=F.programs,P.capabilities=ht,P.extensions=tt,P.properties=Y,P.renderLists=st,P.shadowMap=vt,P.state=q,P.info=G}_!==Pn&&(U=new N_(_,e.width,e.height,o,s,r));let bt=new Yh(P,Q);this.xr=bt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A===void 0||A===St||(St=A,this.setSize(Et,Lt,!1))},this.getSize=function(A){return A.set(Et,Lt)},this.setSize=function(A,V,dt=!0){if(bt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=A,Lt=V,e.width=Math.floor(A*St),e.height=Math.floor(V*St),dt===!0&&(e.style.width=A+"px",e.style.height=V+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(Et*St,Lt*St).floor()},this.setDrawingBufferSize=function(A,V,dt){Et=A,Lt=V,St=dt,e.width=Math.floor(A*dt),e.height=Math.floor(V*dt),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(_===Pn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(at)},this.getViewport=function(A){return A.copy(H)},this.setViewport=function(A,V,dt,ot){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,V,dt,ot),q.viewport(at.copy(H).multiplyScalar(De()).round())},this.getScissor=function(A){return A.copy(gt)},this.setScissor=function(A,V,dt,ot){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,V,dt,ot),q.scissor(ft.copy(gt).multiplyScalar(De()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(A){q.setScissorTest(Ut=A)},this.setOpaqueSort=function(A){qt=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,dt=!0){let ot=0;if(A){let rt=!1;if(nt!==null){let Dt=nt.texture.format;rt=g.has(Dt)}if(rt){let Dt=nt.texture.type,Wt=m.has(Dt),Ct=At.getClearColor(),Gt=At.getClearAlpha(),Zt=Ct.r,se=Ct.g,ye=Ct.b;Wt?(M[0]=Zt,M[1]=se,M[2]=ye,M[3]=Gt,Q.clearBufferuiv(Q.COLOR,0,M)):(T[0]=Zt,T[1]=se,T[2]=ye,T[3]=Gt,Q.clearBufferiv(Q.COLOR,0,T))}else ot|=Q.COLOR_BUFFER_BIT}V&&(ot|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ot|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&Q.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",$,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),U!==null&&U.dispose(),At.dispose(),st.dispose(),it.dispose(),Z.dispose(),Y.dispose(),y.dispose(),N.dispose(),C.dispose(),Ot.dispose(),Ft.dispose(),F.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",be),bt.removeEventListener("sessionend",Je),ve.stop()};function B(A){A.preventDefault(),Yr("WebGLRenderer: Context Lost."),D=!0}function $(){Yr("WebGLRenderer: Context Restored."),D=!1;let A=G.autoReset,V=vt.enabled,dt=vt.autoUpdate,ot=vt.needsUpdate,rt=vt.type;te(),G.autoReset=A,vt.enabled=V,vt.autoUpdate=dt,vt.needsUpdate=ot,vt.type=rt}function ct(A){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function _t(A){let V=A.target;V.removeEventListener("dispose",_t),Tt(V)}function Tt(A){zt(A),Y.remove(A)}function zt(A){let V=Y.get(A).programs;V!==void 0&&(V.forEach(function(dt){F.releaseProgram(dt)}),(A.isShaderMaterial||A.isNodeMaterial)&&F.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,dt,ot,rt,Dt){V===null&&(V=ge);let Wt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ct=We(A,V,dt,ot,rt);q.setMaterial(ot,Wt);let Gt=dt.index,Zt=1;if(ot.wireframe===!0){if(Gt=C.getWireframeAttribute(dt),Gt===void 0)return;Zt=2}let se=dt.drawRange,ye=dt.attributes.position,$t=se.start*Zt,pe=(se.start+se.count)*Zt;Dt!==null&&($t=Math.max($t,Dt.start*Zt),pe=Math.min(pe,(Dt.start+Dt.count)*Zt)),Gt!==null?($t=Math.max($t,0),pe=Math.min(pe,Gt.count)):ye!=null&&($t=Math.max($t,0),pe=Math.min(pe,ye.count));let Ye=pe-$t;if(Ye<0||Ye===1/0)return;Ot.setup(rt,ot,Ct,dt,Gt);let ze,Ue=pt;if(Gt!==null&&(ze=v.get(Gt),Ue=Mt,Ue.setIndex(ze)),rt.isMesh)ot.wireframe===!0?(q.setLineWidth(ot.wireframeLinewidth*De()),Ue.setMode(Q.LINES)):Ue.setMode(Q.TRIANGLES);else if(rt.isLine){let xn=ot.linewidth;xn===void 0&&(xn=1),q.setLineWidth(xn*De()),rt.isLineSegments?Ue.setMode(Q.LINES):rt.isLineLoop?Ue.setMode(Q.LINE_LOOP):Ue.setMode(Q.LINE_STRIP)}else rt.isPoints?Ue.setMode(Q.POINTS):rt.isSprite&&Ue.setMode(Q.TRIANGLES);if(rt.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ue.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let xn=rt._multiDrawStarts,Xt=rt._multiDrawCounts,An=rt._multiDrawCount,Re=Gt?v.get(Gt).bytesPerElement:1,rs=Y.get(ot).currentProgram.getUniforms();for(let vn=0;vn<An;vn++)rs.setValue(Q,"_gl_DrawID",vn),Ue.render(xn[vn]/Re,Xt[vn])}else if(rt.isInstancedMesh)Ue.renderInstances($t,Ye,rt.count);else if(dt.isInstancedBufferGeometry){let xn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Xt=Math.min(dt.instanceCount,xn);Ue.renderInstances($t,Ye,Xt)}else Ue.render($t,Ye)};function Pe(A,V,dt,ot){z!==null&&A.isNodeMaterial&&z.setObject(ot,A),Vt===!0&&lt.setState(A,dt,!1),A.transparent===!0&&A.side===je&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,de(A,V,ot),A.side=Qi,A.needsUpdate=!0,de(A,V,ot),A.side=je):de(A,V,ot)}this.compile=function(A,V,dt=null){dt===null&&(dt=A),z!==null&&z.renderStart(A,V,dt),b=it.get(dt),b.init(V),E.push(b),dt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(V.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),A!==dt&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test(V.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Pt=this.localClippingEnabled,Vt=lt.init(this.clippingPlanes,Pt),Vt===!0&&lt.setGlobalState(this.clippingPlanes,V),z!==null&&vt.render(b.state.shadowsArray,dt,V);let ot=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Dt=rt.material;if(Dt)if(Array.isArray(Dt))for(let Wt=0;Wt<Dt.length;Wt++){let Ct=Dt[Wt];Pe(Ct,dt,V,rt),ot.add(Ct)}else Pe(Dt,dt,V,rt),ot.add(Dt)}),b=E.pop(),z!==null&&z.renderEnd(),ot},this.compileAsync=function(A,V,dt=null){let ot=this.compile(A,V,dt);return new Promise(rt=>{function Dt(){if(ot.forEach(function(Wt){let Gt=Y.get(Wt).currentProgram;(Gt===void 0||Gt.isReady())&&ot.delete(Wt)}),ot.size===0){rt(A);return}setTimeout(Dt,10)}tt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ee=null;function Se(A){Ee&&Ee(A)}function be(){ve.stop()}function Je(){ve.start()}let ve=new hd;ve.setAnimationLoop(Se),typeof self<"u"&&ve.setContext(self),this.setAnimationLoop=function(A){Ee=A,bt.setAnimationLoop(A),A===null?ve.stop():ve.start()},bt.addEventListener("sessionstart",be),bt.addEventListener("sessionend",Je),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(A,V);let dt=bt.enabled===!0&&bt.isPresenting===!0,ot=U!==null&&(nt===null||dt)&&U.begin(P,nt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(V),V=bt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,V,nt),b=it.get(A,E.length),b.init(V),b.state.textureUnits=Z.getTextureUnits(),E.push(b),Kt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Yt.setFromArrayCamera(V):Nt.setFromProjectionMatrix(Kt,Wn,V.reversedDepth),Pt=this.localClippingEnabled,Vt=lt.init(this.clippingPlanes,Pt),w=st.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Wt=P.xr.getDepthSensingMesh();Wt!==null&&tn(Wt,V,-1/0,P.sortObjects)}tn(A,V,0,P.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),P.sortObjects===!0&&w.sort(qt,ie),xe=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,xe&&At.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&lt.beginShadows();let rt=b.state.shadowsArray;if(vt.render(rt,A,V),Vt===!0&&lt.endShadows(),(ot&&U.hasRenderPass())===!1){let Wt=w.opaque,Ct=w.transmissive;if(b.setupLights(),V.isArrayCamera){let Gt=V.cameras;if(Ct.length>0)for(let Zt=0,se=Gt.length;Zt<se;Zt++){let ye=Gt[Zt];Zn(Wt,Ct,A,ye)}xe&&At.render(A);for(let Zt=0,se=Gt.length;Zt<se;Zt++){let ye=Gt[Zt];jn(w,A,ye,ye.viewport)}}else Ct.length>0&&Zn(Wt,Ct,A,V),xe&&At.render(A),jn(w,A,V)}nt!==null&&O===0&&(Z.updateMultisampleRenderTarget(nt),Z.updateRenderTargetMipmap(nt)),ot&&U.end(P),A.isScene===!0&&A.onAfterRender(P,A,V),Ot.resetDefaultState(),J=-1,et=null,E.pop(),E.length>0?(b=E[E.length-1],Z.setTextureUnits(b.state.textureUnits),Vt===!0&&lt.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,z!==null&&z.renderEnd()};function tn(A,V,dt,ot){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)dt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Wt=V.isArrayCamera?Yt:Nt;if(!A.frustumCulled||A.intersectsFrustum(Wt)){ot&&Qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Kt);let Ct=N.update(A),Gt=A.material;Gt.visible&&w.push(A,Ct,Gt,dt,Qt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=V.isArrayCamera?Yt:Nt;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let Ct=N.update(A),Gt=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Qt.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Qt.copy(Ct.boundingSphere.center)),Qt.applyMatrix4(A.matrixWorld).applyMatrix4(Kt)),Array.isArray(Gt)){let Zt=Ct.groups;for(let se=0,ye=Zt.length;se<ye;se++){let $t=Zt[se],pe=Gt[$t.materialIndex];pe&&pe.visible&&w.push(A,Ct,pe,dt,Qt.z,$t,V)}}else Gt.visible&&w.push(A,Ct,Gt,dt,Qt.z,null,V)}}}let Dt=A.children;for(let Wt=0,Ct=Dt.length;Wt<Ct;Wt++)tn(Dt[Wt],V,dt,ot)}function jn(A,V,dt,ot){let{opaque:rt,transmissive:Dt,transparent:Wt}=A;b.setupLightsView(dt),Vt===!0&&lt.setGlobalState(P.clippingPlanes,dt),ot&&q.viewport(at.copy(ot)),rt.length>0&&Rt(rt,V,dt),Dt.length>0&&Rt(Dt,V,dt),Wt.length>0&&Rt(Wt,V,dt),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Zn(A,V,dt,ot){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ot.id]===void 0){let $t=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ot.id]=new Fn(1,1,{generateMipmaps:!0,type:$t?ri:Pn,minFilter:ys,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Dt=b.state.transmissionRenderTarget[ot.id],Wt=ot.viewport||at;Dt.setSize(Wt.z*P.transmissionResolutionScale,Wt.w*P.transmissionResolutionScale);let Ct=P.getRenderTarget(),Gt=P.getActiveCubeFace(),Zt=P.getActiveMipmapLevel();P.setRenderTarget(Dt),P.getClearColor(ut),mt=P.getClearAlpha(),mt<1&&P.setClearColor(16777215,.5),P.clear(),xe&&At.render(dt);let se=P.toneMapping;P.toneMapping=Ti;let ye=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),b.setupLightsView(ot),Vt===!0&&lt.setGlobalState(P.clippingPlanes,ot),Rt(A,dt,ot),Z.updateMultisampleRenderTarget(Dt),Z.updateRenderTargetMipmap(Dt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let pe=0,Ye=V.length;pe<Ye;pe++){let ze=V[pe],{object:Ue,geometry:xn,material:Xt,group:An}=ze;if(Xt.side===je&&Ue.layers.test(ot.layers)){let Re=Xt.side;Xt.side=on,Xt.needsUpdate=!0,_e(Ue,dt,ot,xn,Xt,An),Xt.side=Re,Xt.needsUpdate=!0,$t=!0}}$t===!0&&(Z.updateMultisampleRenderTarget(Dt),Z.updateRenderTargetMipmap(Dt))}P.setRenderTarget(Ct,Gt,Zt),P.setClearColor(ut,mt),ye!==void 0&&(ot.viewport=ye),P.toneMapping=se}function Rt(A,V,dt){let ot=V.isScene===!0?V.overrideMaterial:null;for(let rt=0,Dt=A.length;rt<Dt;rt++){let Wt=A[rt],{object:Ct,geometry:Gt,group:Zt}=Wt,se=Wt.material;se.allowOverride===!0&&ot!==null&&(se=ot),Ct.layers.test(dt.layers)&&_e(Ct,V,dt,Gt,se,Zt)}}function _e(A,V,dt,ot,rt,Dt){z!==null&&rt.isNodeMaterial&&z.setObject(A,rt),A.onBeforeRender(P,V,dt,ot,rt,Dt),A.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(P,V,dt,ot,A,Dt),rt.transparent===!0&&rt.side===je&&rt.forceSinglePass===!1?(rt.side=on,rt.needsUpdate=!0,P.renderBufferDirect(dt,V,ot,rt,A,Dt),rt.side=Qi,rt.needsUpdate=!0,P.renderBufferDirect(dt,V,ot,rt,A,Dt),rt.side=je):P.renderBufferDirect(dt,V,ot,rt,A,Dt),A.onAfterRender(P,V,dt,ot,rt,Dt)}function oe(A){let V=0;for(let dt of A)dt.texture!==null&&V++;return V}function de(A,V,dt){V.isScene!==!0&&(V=ge);let ot=Y.get(A),rt=b.state.lights,Dt=b.state.shadowsArray,Wt=rt.state.version,Ct=F.getParameters(A,rt.state,Dt,V,dt,b.state.lightProbeGridArray),Gt=F.getProgramCacheKey(Ct),Zt=ot.programs;ot.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,ot.fog=V.fog;let se=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ot.envMap=y.get(A.envMap||ot.environment,se),ot.envMapRotation=ot.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Zt===void 0&&(A.addEventListener("dispose",_t),Zt=new Map,ot.programs=Zt,ot.programVariants=new Map);let ye=Zt.get(Gt);if(ye!==void 0){if(ot.currentProgram===ye&&ot.lightsStateVersion===Wt)return Vn(A,Ct),ye}else Ct.uniforms=F.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,dt,Ct),A.onBeforeCompile(Ct,P),ye=F.acquireProgram(Ct,Gt),Zt.set(Gt,ye),ot.uniforms=Ct.uniforms;let $t=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($t.clippingPlanes=lt.uniform),Vn(A,Ct),ot.needsLights=Rr(A),ot.lightsStateVersion=Wt,ot.needsLights&&($t.ambientLightColor.value=rt.state.ambient,$t.sunLights.value=rt.state.sun,$t.sunLightShadows.value=rt.state.sunShadow,$t.directionalLights.value=rt.state.directional,$t.directionalLightShadows.value=rt.state.directionalShadow,$t.spotLights.value=rt.state.spot,$t.spotLightShadows.value=rt.state.spotShadow,$t.rectAreaLights.value=rt.state.rectArea,$t.ltc_1.value=rt.state.rectAreaLTC1,$t.ltc_2.value=rt.state.rectAreaLTC2,$t.pointLights.value=rt.state.point,$t.pointLightShadows.value=rt.state.pointShadow,$t.hemisphereLights.value=rt.state.hemi,$t.sunShadowMatrix.value=rt.state.sunShadowMatrix,$t.sunShadowCascade.value=rt.state.sunShadowCascade,$t.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,$t.spotLightMatrix.value=rt.state.spotLightMatrix,$t.spotLightMap.value=rt.state.spotLightMap,$t.pointShadowMatrix.value=rt.state.pointShadowMatrix),ot.numLightProbeGrids=oe(b.state.lightProbeGridArray),ot.currentProgram=ye,ot.uniformsList=null,ye}function en(A,V,dt,ot,rt){let Dt=Y.get(A),Wt=Dt.currentProgram.id+","+ot+","+rt,Ct=Dt.programVariants.get(Wt);return Ct===void 0?(Ct=de(A,V,dt),Dt.programVariants.set(Wt,Ct)):(Dt.currentProgram=Ct,Dt.uniformsList=null,Dt.outputColorSpace=ot,Dt.toneMapping=rt),Ct}function Cn(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=gr.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Vn(A,V){let dt=Y.get(A);dt.outputColorSpace=V.outputColorSpace,dt.batching=V.batching,dt.batchingColor=V.batchingColor,dt.instancing=V.instancing,dt.instancingColor=V.instancingColor,dt.instancingMorph=V.instancingMorph,dt.skinning=V.skinning,dt.morphTargets=V.morphTargets,dt.morphNormals=V.morphNormals,dt.morphColors=V.morphColors,dt.morphTargetsCount=V.morphTargetsCount,dt.numClippingPlanes=V.numClippingPlanes,dt.numIntersection=V.numClipIntersection,dt.vertexAlphas=V.vertexAlphas,dt.vertexTangents=V.vertexTangents,dt.toneMapping=V.toneMapping}function We(A,V,dt,ot,rt){V.isScene!==!0&&(V=ge),Z.resetTextureUnits();let Dt=V.fog,Wt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?V.environment:null,Ct=nt===null?P.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Me.workingColorSpace,Gt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Zt=y.get(ot.envMap||Wt,Gt),se=ot.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,ye=!!dt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),$t=!!dt.morphAttributes.position,pe=!!dt.morphAttributes.normal,Ye=!!dt.morphAttributes.color,ze=Ti;ot.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ze=P.toneMapping);let Ue=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,xn=Ue!==void 0?Ue.length:0,Xt=Y.get(ot),An=b.state.lights;if(Vt===!0&&(Pt===!0||A!==et)){let Ge=A===et&&ot.id===J;lt.setState(ot,A,Ge)}let Re=!1,rs=!1;ot.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==An.state.version||rt.isBatchedMesh&&Xt.batching===!1||!rt.isBatchedMesh&&Xt.batching===!0||rt.isBatchedMesh&&Xt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Xt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Xt.instancing===!1||!rt.isInstancedMesh&&Xt.instancing===!0||rt.isSkinnedMesh&&Xt.skinning===!1||!rt.isSkinnedMesh&&Xt.skinning===!0||rt.isInstancedMesh&&Xt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Xt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Xt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Xt.instancingMorph===!1&&rt.morphTexture!==null||Xt.envMap!==Zt||ot.fog===!0&&Xt.fog!==Dt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==se||Xt.vertexTangents!==ye||Xt.morphTargets!==$t||Xt.morphNormals!==pe||Xt.morphColors!==Ye||Xt.morphTargetsCount!==xn||Xt.numLightProbeGrids!==oe(b.state.lightProbeGridArray)?Re=!0:(Xt.outputColorSpace!==Ct||Xt.toneMapping!==ze)&&(rs=!0):(Re=!0,Xt.__version=ot.version);let vn=Xt.currentProgram;(Re===!0||rs===!0)&&(vn=rs===!0?en(ot,V,rt,Ct,ze):de(ot,V,rt),z&&ot.isNodeMaterial&&z.onUpdateProgram(ot,vn,Xt));let Ga=!1,Hi=!1,as=!1,Ae=vn.getUniforms(),fn=Xt.uniforms;if(q.useProgram(vn.program)&&(Ga=!0,Hi=!0,as=!0),ot.id!==J&&(J=ot.id,Hi=!0),Ga||et!==A){q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ae.setValue(Q,"projectionMatrix",A.projectionMatrix),Ae.setValue(Q,"viewMatrix",A.matrixWorldInverse);let rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(Q,jt.setFromMatrixPosition(A.matrixWorld)),ht.logarithmicDepthBuffer&&Ae.setValue(Q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ae.setValue(Q,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,Hi=!0,as=!0)}if(Xt.needsLights&&(An.state.sunShadowMap.length>0&&Ae.setValue(Q,"sunShadowMap",An.state.sunShadowMap,Z),An.state.directionalShadowMap.length>0&&Ae.setValue(Q,"directionalShadowMap",An.state.directionalShadowMap,Z),An.state.spotShadowMap.length>0&&Ae.setValue(Q,"spotShadowMap",An.state.spotShadowMap,Z),An.state.pointShadowMap.length>0&&Ae.setValue(Q,"pointShadowMap",An.state.pointShadowMap,Z)),rt.isSkinnedMesh){Ae.setOptional(Q,rt,"bindMatrix"),Ae.setOptional(Q,rt,"bindMatrixInverse");let Ge=rt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ae.setValue(Q,"boneTexture",Ge.boneTexture,Z))}rt.isBatchedMesh&&(Ae.setOptional(Q,rt,"batchingTexture"),Ae.setValue(Q,"batchingTexture",rt._matricesTexture,Z),Ae.setOptional(Q,rt,"batchingIdTexture"),Ae.setValue(Q,"batchingIdTexture",rt._indirectTexture,Z),Ae.setOptional(Q,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ae.setValue(Q,"batchingColorTexture",rt._colorsTexture,Z));let Jn=dt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&k.update(rt,dt,vn),(Hi||Xt.receiveShadow!==rt.receiveShadow)&&(Xt.receiveShadow=rt.receiveShadow,Ae.setValue(Q,"receiveShadow",rt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&V.environment!==null&&(fn.envMapIntensity.value=V.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=g1()),Hi){if(Ae.setValue(Q,"toneMappingExposure",P.toneMappingExposure),Xt.needsLights&&pc(fn,as),Dt&&ot.fog===!0&&K.refreshFogUniforms(fn,Dt),K.refreshMaterialUniforms(fn,ot,St,Lt,b.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Ge=S,rn=0;for(let ui of b.state.lightProbeGridArray)ui.texture!==null&&(Ge.textures[rn]=ui.texture,Ge.min[rn]=ui.boundingBox.min,Ge.max[rn]=ui.boundingBox.max,Ge.resolution[rn]=ui.resolution,Ge.intensity[rn]=ui.intensity,rn++);for(let ui in Ge)Ge[ui].length=rn;fn.probesSH.value=Ge.textures,fn.probesMin.value=Ge.min,fn.probesMax.value=Ge.max,fn.probesResolution.value=Ge.resolution,fn.probesIntensity.value=Ge.intensity}gr.upload(Q,Cn(Xt),fn,Z)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(gr.upload(Q,Cn(Xt),fn,Z),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ae.setValue(Q,"center",rt.center),Ae.setValue(Q,"modelViewMatrix",rt.modelViewMatrix),Ae.setValue(Q,"normalMatrix",rt.normalMatrix),Ae.setValue(Q,"modelMatrix",rt.matrixWorld),ot.uniformsGroups!==void 0){let Ge=ot.uniformsGroups;for(let rn=0,ui=Ge.length;rn<ui;rn++){let cu=Ge[rn];Ft.update(cu,vn),Ft.bind(cu,vn)}}return vn}function pc(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Rr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(A,V,dt){let ot=Y.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Y.get(A.texture).__webglTexture=V,Y.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:dt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let dt=Y.get(A);dt.__webglFramebuffer=V,dt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,dt=0){nt=A,X=V,O=dt;let ot=null,rt=!1,Dt=!1;if(A){let Ct=Y.get(A);if(Ct.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(Q.FRAMEBUFFER,Ct.__webglFramebuffer),at.copy(A.viewport),ft.copy(A.scissor),xt=A.scissorTest,q.viewport(at),q.scissor(ft),q.setScissorTest(xt),J=-1;return}else if(Ct.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(Ct.__hasExternalTextures)Z.rebindTextures(A,Y.get(A.texture).__webglTexture,Y.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let se=A.depthTexture;if(Ct.__boundDepthTexture!==se){if(se!==null&&Y.has(se)&&(A.width!==se.image.width||A.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}let Gt=A.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);let Zt=Y.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?ot=Zt[V][dt]:ot=Zt[V],rt=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?ot=Y.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?ot=Zt[dt]:ot=Zt,at.copy(A.viewport),ft.copy(A.scissor),xt=A.scissorTest}else at.copy(H).multiplyScalar(St).round(),ft.copy(gt).multiplyScalar(St).round(),xt=Ut;if(dt!==0&&(ot=R),q.bindFramebuffer(Q.FRAMEBUFFER,ot)&&q.drawBuffers(A,ot),q.viewport(at),q.scissor(ft),q.setScissorTest(xt),rt){let Ct=Y.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ct.__webglTexture,dt)}else if(Dt){let Ct=V;for(let Gt=0;Gt<A.textures.length;Gt++){let Zt=Y.get(A.textures[Gt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Gt,Zt.__webglTexture,dt,Ct)}}else if(A!==null&&dt!==0){let Ct=Y.get(A.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ct.__webglTexture,dt)}J=-1};function yt(A){let V=Y.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ht.textureFormatReadable(A.format),V.__typeReadable=ht.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,dt,ot,rt,Dt,Wt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt){let Zt=q.getBoundFramebuffer(Q.READ_FRAMEBUFFER);q.bindFramebuffer(Q.READ_FRAMEBUFFER,Gt);try{let se=A.textures[Ct],ye=se.format,$t=se.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ct);let pe=yt(se);if(pe.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-ot&&dt>=0&&dt<=A.height-rt&&Q.readPixels(V,dt,ot,rt,wt.convert(ye),wt.convert($t),Dt)}finally{q.bindFramebuffer(Q.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,V,dt,ot,rt,Dt,Wt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Y.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Gt=Gt[Wt]),Array.isArray(Gt)&&(Gt=Gt[0]),Gt)if(V>=0&&V<=A.width-ot&&dt>=0&&dt<=A.height-rt){let Zt=q.getBoundFramebuffer(Q.READ_FRAMEBUFFER);q.bindFramebuffer(Q.READ_FRAMEBUFFER,Gt);let se=A.textures[Ct],ye=se.format,$t=se.type;A.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ct);let pe=yt(se);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ye),Q.bufferData(Q.PIXEL_PACK_BUFFER,Dt.byteLength,Q.STREAM_READ),Q.readPixels(V,dt,ot,rt,wt.convert(ye),wt.convert($t),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(Q.READ_FRAMEBUFFER,Zt);let ze=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Lf(Q,ze,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ye),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Dt),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ye),Q.deleteSync(ze),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,dt=0){let ot=Math.pow(2,-dt),rt=Math.floor(A.image.width*ot),Dt=Math.floor(A.image.height*ot),Wt=V!==null?V.x:0,Ct=V!==null?V.y:0;Z.setTexture2D(A,0),q.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,dt,0,0,Wt,Ct,rt,Dt),q.unbindTexture()},this.copyTextureToTexture=function(A,V,dt=null,ot=null,rt=0,Dt=0){let Wt,Ct,Gt,Zt,se,ye,$t,pe,Ye,ze=A.isCompressedTexture?A.mipmaps[Dt]:A.image;if(dt!==null)Wt=dt.max.x-dt.min.x,Ct=dt.max.y-dt.min.y,Gt=dt.isBox3?dt.max.z-dt.min.z:1,Zt=dt.min.x,se=dt.min.y,ye=dt.isBox3?dt.min.z:0;else{let Ae=Math.pow(2,-rt);Wt=Math.floor(A.width*Ae),Ct=Math.floor(A.height*Ae),A.isDataArrayTexture?Gt=ze.depth:A.isData3DTexture?Gt=Math.floor(ze.depth*Ae):Gt=1,Zt=0,se=0,ye=0}ot!==null?($t=ot.x,pe=ot.y,Ye=ot.z):($t=0,pe=0,Ye=0);let Ue=wt.convert(V.format),xn=wt.convert(V.type),Xt;V.isData3DTexture?(Z.setTexture3D(V,0),Xt=Q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Z.setTexture2DArray(V,0),Xt=Q.TEXTURE_2D_ARRAY):(Z.setTexture2D(V,0),Xt=Q.TEXTURE_2D),q.activeTexture(Q.TEXTURE0),q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,V.flipY),q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),q.pixelStorei(Q.UNPACK_ALIGNMENT,V.unpackAlignment);let An=q.getParameter(Q.UNPACK_ROW_LENGTH),Re=q.getParameter(Q.UNPACK_IMAGE_HEIGHT),rs=q.getParameter(Q.UNPACK_SKIP_PIXELS),vn=q.getParameter(Q.UNPACK_SKIP_ROWS),Ga=q.getParameter(Q.UNPACK_SKIP_IMAGES);q.pixelStorei(Q.UNPACK_ROW_LENGTH,ze.width),q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ze.height),q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Zt),q.pixelStorei(Q.UNPACK_SKIP_ROWS,se),q.pixelStorei(Q.UNPACK_SKIP_IMAGES,ye);let Hi=A.isDataArrayTexture||A.isData3DTexture,as=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Ae=Y.get(A),fn=Y.get(V),Jn=Y.get(Ae.__renderTarget),Ge=Y.get(fn.__renderTarget);q.bindFramebuffer(Q.READ_FRAMEBUFFER,Jn.__webglFramebuffer),q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let rn=0;rn<Gt;rn++)Hi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Y.get(A).__webglTexture,rt,ye+rn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Y.get(V).__webglTexture,Dt,Ye+rn)),Q.blitFramebuffer(Zt,se,Zt+Wt,se+Ct,$t,pe,$t+Wt,pe+Ct,Q.DEPTH_BUFFER_BIT,Q.NEAREST);q.bindFramebuffer(Q.READ_FRAMEBUFFER,null),q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||Y.has(A)){let Ae=Y.get(A),fn=Y.get(V);q.bindFramebuffer(Q.READ_FRAMEBUFFER,I),q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,L);for(let Jn=0;Jn<Gt;Jn++)Hi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ae.__webglTexture,rt,ye+Jn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ae.__webglTexture,rt),as?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,fn.__webglTexture,Dt,Ye+Jn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,fn.__webglTexture,Dt),rt!==0?Q.blitFramebuffer(Zt,se,Zt+Wt,se+Ct,$t,pe,$t+Wt,pe+Ct,Q.COLOR_BUFFER_BIT,Q.NEAREST):as?Q.copyTexSubImage3D(Xt,Dt,$t,pe,Ye+Jn,Zt,se,Wt,Ct):Q.copyTexSubImage2D(Xt,Dt,$t,pe,Zt,se,Wt,Ct);q.bindFramebuffer(Q.READ_FRAMEBUFFER,null),q.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else as?A.isDataTexture||A.isData3DTexture?Q.texSubImage3D(Xt,Dt,$t,pe,Ye,Wt,Ct,Gt,Ue,xn,ze.data):V.isCompressedArrayTexture?Q.compressedTexSubImage3D(Xt,Dt,$t,pe,Ye,ze.width,ze.height,Gt,Ue,ze.data):Q.texSubImage3D(Xt,Dt,$t,pe,Ye,Wt,Ct,Gt,Ue,xn,ze):A.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Dt,$t,pe,Wt,Ct,Ue,xn,ze.data):A.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Dt,$t,pe,ze.width,ze.height,Ue,ze.data):Q.texSubImage2D(Q.TEXTURE_2D,Dt,$t,pe,Wt,Ct,Ue,xn,ze);q.pixelStorei(Q.UNPACK_ROW_LENGTH,An),q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Re),q.pixelStorei(Q.UNPACK_SKIP_PIXELS,rs),q.pixelStorei(Q.UNPACK_SKIP_ROWS,vn),q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ga),Dt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&Q.generateMipmap(Xt),q.unbindTexture()},this.initRenderTarget=function(A){Y.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),q.unbindTexture()},this.resetState=function(){X=0,O=0,nt=null,q.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Md={type:"change"},jh={type:"start"},bd={type:"end"},jl=new ps,Sd=new Un,_1=Math.cos(70*bs.DEG2RAD),hn=new j,In=2*Math.PI,Ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$h=1e-6,Zl=class extends Ma{constructor(t,e=null){super(t,e),this.state=Ce.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yn.ROTATE,MIDDLE:Yn.DOLLY,RIGHT:Yn.PAN},this.touches={ONE:ii.ROTATE,TWO:ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Rn,this._lastTargetPosition=new j,this._quat=new Rn().setFromUnitVectors(t.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fr,this._sphericalDelta=new fr,this._scale=1,this._panOffset=new j,this._rotateStart=new It,this._rotateEnd=new It,this._rotateDelta=new It,this._panStart=new It,this._panEnd=new It,this._panDelta=new It,this._dollyStart=new It,this._dollyEnd=new It,this._dollyDelta=new It,this._dollyDirection=new j,this._mouse=new It,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v1.bind(this),this._onPointerDown=x1.bind(this),this._onPointerUp=y1.bind(this),this._onContextMenu=E1.bind(this),this._onMouseWheel=b1.bind(this),this._onKeyDown=T1.bind(this),this._onTouchStart=A1.bind(this),this._onTouchMove=w1.bind(this),this._onMouseDown=M1.bind(this),this._onMouseMove=S1.bind(this),this._interceptControlDown=R1.bind(this),this._interceptControlUp=C1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Md),this.update(),this.state=Ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;hn.copy(e).sub(this.target),hn.applyQuaternion(this._quat),this._spherical.setFromVector3(hn),this.autoRotate&&this.state===Ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(hn.setFromSpherical(this._spherical),hn.applyQuaternion(this._quatInverse),e.copy(this.target).add(hn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=hn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=hn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jl.origin.copy(this.object.position),jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jl.direction))<_1?this.object.lookAt(this.target):(Sd.setFromNormalAndCoplanarPoint(this.object.up,this.target),jl.intersectPlane(Sd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$h||this._lastTargetPosition.distanceToSquared(this.target)>$h?(this.dispatchEvent(Md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){hn.setFromMatrixColumn(e,0),hn.multiplyScalar(-t),this._panOffset.add(hn)}_panUp(t,e){this.screenSpacePanning===!0?hn.setFromMatrixColumn(e,1):(hn.setFromMatrixColumn(e,0),hn.crossVectors(this.object.up,hn)),hn.multiplyScalar(t),this._panOffset.add(hn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;hn.copy(s).sub(this.target);let r=hn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new It,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function x1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function v1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function y1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bd),this.state=Ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function M1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ce.DOLLY;break;case Yn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}break;case Yn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ce.PAN}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(jh)}function S1(i){switch(this.state){case Ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function b1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ce.NONE||(i.preventDefault(),this.dispatchEvent(jh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bd))}function T1(i){this.enabled!==!1&&this._handleKeyDown(i)}function A1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ii.ROTATE:if(this.enableRotate===!1){this.state=Ce.NONE;break}this._handleTouchStartRotate(i),this.state=Ce.TOUCH_ROTATE;break;case ii.PAN:if(this.enablePan===!1){this.state=Ce.NONE;break}this._handleTouchStartPan(i),this.state=Ce.TOUCH_PAN;break;default:this.state=Ce.NONE}break;case 2:switch(this.touches.TWO){case ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ce.TOUCH_DOLLY_PAN;break;case ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ce.TOUCH_DOLLY_ROTATE;break;default:this.state=Ce.NONE}break;default:this.state=Ce.NONE}this.state!==Ce.NONE&&this.dispatchEvent(jh)}function w1(i){switch(this._trackPointer(i),this.state){case Ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ce.NONE}}function E1(i){this.enabled!==!1&&i.preventDefault()}function R1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function C1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ns(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ke;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let h=i[f],u=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0,h=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+f);f+=i[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=Td(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let p=[];for(let _=0;_<a[f].length;++_)p.push(a[f][_][u]);let d=Td(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(d)}}}return l}function Td(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=f.isInterleavedBufferAttribute?_n:f.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new mn(a,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let h=l/e;for(let u=0,p=f.count;u<p;u++)for(let d=0;d<e;d++){let _=f.getComponent(u,d);o.setComponent(u+h,d,_)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var P1=new Float64Array(1),sS=new Int32Array(P1.buffer);var Jl=class extends fs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Oe;t.deleteAttribute("uv");let e=new Le({side:on}),n=new Le,s=new ga(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ae(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Si(t,n,6),o=new an;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ae(t,yr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ae(t,yr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new ae(t,yr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let h=new ae(t,yr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let u=new ae(t,yr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new ae(t,yr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function yr(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}var Ad=(i,t,e)=>Math.max(t,Math.min(e,i)),I1=Math.PI/180,re={mate:0,fus:1,ala:2,cola:3,motor:4,caucho:5,vidrio:6,muro:7,techo:8,luz:9,lamina:10,acero:11,aspa:17},Fa=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Kl=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},wd={0:[.55,.05,0],1:[.3,.08,0],2:[.42,.2,0],3:[.32,.05,0],4:[.3,.08,0],5:[.92,0,0],6:[.1,.35,0],7:[.8,0,0],8:[.85,0,0],9:[.5,0,1.4],10:[.42,.3,0],11:[.32,.65,0],17:[.5,.1,0]};function Ed(){let i=[],t=[],e=[],n=[],s={P:i,N:t,C:e,I:n,get n(){return i.length/3},v(r,a,o){return i.push(r[0],r[1],r[2]),t.push(a[0],a[1],a[2]),e.push(o[0],o[1],o[2],o[3]||0),i.length/3-1},cara(r,a,o,l,c,f){let h=Kl(Fa([a[0]-r[0],a[1]-r[1],a[2]-r[2]],[o[0]-r[0],o[1]-r[1],o[2]-r[2]]));h[0]*f[0]+h[1]*f[1]+h[2]*f[2]<0&&(h=[-h[0],-h[1],-h[2]]);let u=s.v(r,h,c);s.v(a,h,c),s.v(o,h,c),n.push(u,u+1,u+2),l&&(s.v(l,h,c),n.push(u,u+2,u+3))},reja(r,a,o,l,c,f,h){let u=[];for(let _=0;_<=a;_++)for(let g=0;g<=o;g++)u.push(r(_,g));let p=(_,g)=>u[(f?(_+a)%a:Ad(_,0,a))*(o+1)+(h?(g+o)%o:Ad(g,0,o))],d=s.n;for(let _=0;_<=a;_++)for(let g=0;g<=o;g++){let m=u[_*(o+1)+g],M=p(_-1,g),T=p(_+1,g),S=p(_,g-1),w=p(_,g+1),b=Fa([T[0]-M[0],T[1]-M[1],T[2]-M[2]],[w[0]-S[0],w[1]-S[1],w[2]-S[2]]),x=c(m,_,g);Math.hypot(...b)<1e-7&&(b=x),b=Kl(b),b[0]*x[0]+b[1]*x[1]+b[2]*x[2]<0&&(b=[-b[0],-b[1],-b[2]]),s.v(m,b,typeof l=="function"?l(_,g):l)}for(let _=0;_<a;_++)for(let g=0;g<o;g++){let m=d+_*(o+1)+g;n.push(m,m+1,m+o+2,m,m+o+2,m+o+1)}},caja(r,a,o,l,c,f,h,u){let p=(d,_,g)=>[d,_,g];s.cara(p(r,o,c),p(a,o,c),p(a,l,c),p(r,l,c),h,[0,0,-1]),s.cara(p(r,o,f),p(a,o,f),p(a,l,f),p(r,l,f),h,[0,0,1]),s.cara(p(r,o,c),p(r,o,f),p(r,l,f),p(r,l,c),h,[-1,0,0]),s.cara(p(a,o,c),p(a,o,f),p(a,l,f),p(a,l,c),h,[1,0,0]),s.cara(p(r,l,c),p(a,l,c),p(a,l,f),p(r,l,f),u||h,[0,1,0]),s.cara(p(r,o,c),p(a,o,c),p(a,o,f),p(r,o,f),h,[0,-1,0])},rueda(r,a,o,l,c,f=14){s.reja((h,u)=>{let p=h/f*2*Math.PI,d=[[.55,-.5],[.93,-.5],[1,-.32],[1,.32],[.93,.5],[.55,.5]][u];return[r+d[1]*c,a+Math.sin(p)*l*d[0],o+Math.cos(p)*l*d[0]]},f,5,[.05,.05,.055,re.caucho],(h,u,p)=>[p<2?-1:p>3?1:0,h[1]-a,h[2]-o],1);for(let h of[-1,1]){let u=s.v([r+h*c*.3,a,o],[h,0,0],[.6,.62,.65,re.acero]);for(let p=0;p<=f;p++){let d=p/f*2*Math.PI;s.v([r+h*c*.48,a+Math.sin(d)*l*.56,o+Math.cos(d)*l*.56],[h,0,0],[.5,.52,.55,re.acero]),p&&n.push(u,u+p,u+p+1)}}},barra(r,a,o,l,c,f=8){let h=Kl([a[0]-r[0],a[1]-r[1],a[2]-r[2]]),u=Kl(Fa(h,Math.abs(h[1])>.9?[1,0,0]:[0,1,0])),p=Fa(h,u);s.reja((d,_)=>{let g=d/f*2*Math.PI,m=_?a:r,M=_?l:o;return[0,1,2].map(T=>m[T]+(u[T]*Math.cos(g)+p[T]*Math.sin(g))*M)},f,1,c,d=>{let _=(d[0]-r[0])*h[0]+(d[1]-r[1])*h[1]+(d[2]-r[2])*h[2];return[0,1,2].map(g=>d[g]-r[g]-h[g]*_)},1)},cinta(r,a,o,l=0){let c=[0,1,0];for(let f=0;f<r.length;f++){let h=r[f],u=r[f+1];if(u){let p=Math.hypot(u[0]-h[0],u[1]-h[1]);if(!p)continue;let d=-(u[1]-h[1])/p*a/2,_=(u[0]-h[0])/p*a/2;s.cara([h[0]+d,l,h[1]+_],[u[0]+d,l,u[1]+_],[u[0]-d,l,u[1]-_],[h[0]-d,l,h[1]-_],o,c)}if(f&&u){let p=s.v([h[0],l,h[1]],c,o);for(let d=0;d<=8;d++){let _=d*Math.PI/4;s.v([h[0]+Math.cos(_)*a/2,l,h[1]+Math.sin(_)*a/2],c,o),d&&n.push(p,p+d,p+d+1)}}}}};return s}var L1=[[/^(31|32)[0-9NQ]|^CS2/,1.98],[/^73|^7M|^75|^72/,1.88],[/^76/,2.52],[/^77/,3.1],[/^78/,2.88],[/^3[34]/,2.82],[/^35/,2.98],[/^74/,3.25],[/^388/,3.6],[/^M1F/,3],[/^M8|^100|^70M/,1.66],[/^E[79]0/,1.5],[/^CR/,1.35],[/^ER|^EM2/,1.14],[/^AT|^DH[47T]/,1.42]];function Rd(i,t,e){let n=Ed(),s=i.l,r=i.b,a=L1.find(G=>G[0].test(t)),o=i.w||(a?a[1]:Math.max(.75,s*.05)),l=i.high,c=s<18,f=i.yc||(l?o+(c?.8:1.05):o*1.62+(c?.25:.5)),h=e?32:14,u=[.86,.87,.88,re.fus],p=[.56,.58,.61,re.ala],d=[.86,.87,.88,re.motor],_=[.55,.57,.6,re.acero],g=[.04,.045,.05,re.mate],m=Math.min(3.3*o,s*.2),M=Math.min(6.4*o,s*.36),T=[],S=e?[0,.004,.018,.045,.085,.14,.21,.3,.4,.52,.66,.82,1]:[0,.02,.09,.22,.45,1],w=e?[.12,.26,.4,.54,.68,.8,.9,.97,1]:[.3,.6,.85,1];for(let G of S)T.push([-s/2+G*m,G,0]);for(let G of[.33,.66])T.push([-s/2+m+(s-m-M)*G,1,0]);T.push([s/2-M,1,0]);for(let G of w)T.push([s/2-M+G*M,1,G]);let b=([G,Y,Z])=>{if(Y<1){let y=Math.sqrt(1-(1-Y)**2),v=-.24*o,C=Math.min(1,Y*1.02),N=v+(o-v)*(.62*Math.pow(y,1.05)+.38*C*C*(3-2*C)),F=v-(o+v)*Math.pow(y,.92);return[G,o*Math.pow(y,1.06),N,F]}return[G,o*(1-.94*Math.pow(Z,1.75)),o*(1-.1*Z*Z),-o+Math.pow(Z,1.45)*o*1.78]},x=T.map(b);n.reja((G,Y)=>{let[Z,y,v,C]=x[G],N=Y/h*2*Math.PI-Math.PI/2,F=(v+C)/2,K=(v-C)/2;return[Math.cos(N)*y,f+F+Math.sin(N)*K,Z]},x.length-1,h,u,(G,Y,Z)=>{let y=Z/h*2*Math.PI-Math.PI/2;return[Math.cos(y),Math.sin(y),Y<2?-3+Y*2:0]},0,1),n.fus=[x.length,h+1],e&&(n.barra([0,f+o*.78,s/2-.05],[0,f+o*.8,s/2+.25],o*.1,o*.08,g,8),l||n.reja((G,Y)=>{let Z=G/8,y=Math.PI+Y/10*Math.PI,v=Math.sin(Z*Math.PI);return[Math.cos(y)*o*(.98+.12*Math.sqrt(v)),f-o*.3+Math.sin(y)*o*(.7+.16*Math.sqrt(v))*Math.min(1,.55+v),-s*.17+Z*s*.27]},8,10,p,G=>[G[0],G[1]-f,0]));let E=e?18:8,U=(G,Y,Z,y)=>{if(n.reja((C,N)=>{let[F,K,st,it,lt]=G[C],vt=N/E*2*Math.PI,At=.5*(1+Math.cos(vt)),k=5*lt*it*(.2969*Math.sqrt(At)-.126*At-.3516*At*At+.2843*At*At*At-.1036*At**4)*(Math.sin(vt)>=0?1:-1)+(Z?0:it*.02*4*At*(1-At));return Z?[k,F,st+At*it]:[y*F-(K.n||0)*k*y,(K.y??K)+k*(1-(K.n||0)*.6),st+At*it]},G.length-1,E,Y,(C,N,F)=>{let K=F/E*2*Math.PI,st=Math.sin(K)>=0?1:-1,it=Math.cos(K);return Z?[st,0,it*.1]:[0,st,it*.1]},0,1),G[G.length-1][3]>.3&&!Z){let C=n.n}},P=Math.tan((i.sw||27)*I1),D=r/2,z=l?-s*.075:-s*.215,R=l?f+o*.86:f-o*.6,I=l?.02:.095,L=l?r*.092:r*.185,X=l?r*.09:r*.108,O=l?r*.052:r*.04,nt=l?.45:.37,J=G=>l?z+(G>nt?(G-nt)*D*.06:0):z+G*D*P,et=G=>G<nt?L+(X-L)*G/nt:X+(O-X)*(G-nt)/(1-nt),at=G=>R+G*D*I+(l?0:G*G*D*.03),ft=e?[0,.12,nt,.55,.75,.9,.965]:[0,nt,.965],xt=ft.map(G=>[G*D,at(G),J(G),et(G),l?.15:.135-.035*G]),ut=!l&&!i.nose&&s>17&&!/^(73[2-9F]|72|M8|100|70M|ER|CR19)/.test(t),mt=ut?Math.min(2.6,r*.062):0,Et=at(.965),Lt=J(.965),St=et(.965);ut?xt.push([D*.985,{y:Et+mt*.12,n:.4},Lt+mt*.25,St*.86,.09],[D*.996,{y:Et+mt*.45,n:.95},Lt+mt*.55,St*.62,.08],[D,{y:Et+mt,n:1},Lt+mt*.98,St*.34,.07]):xt.push([D*.99,at(.99),J(.99)+St*.12,St*.7,.08],[D,at(1),J(1)+St*.3,St*.3,.05]);for(let G of[1,-1])U(xt,Y=>ut&&Y>=xt.length-2?[1,1,1,re.cola]:p,0,G);if(e&&!l&&!i.nose&&s>25)for(let G of[1,-1])for(let Y of[.2,.44,.62]){let Z=G*Y*D,y=at(Y)-et(Y)*.045,v=J(Y)+et(Y)*.62,C=et(Y)*.62;n.reja((N,F)=>{let K=N/6,st=F/8*2*Math.PI,it=Math.sin(K*Math.PI)**.6*r*.0062;return[Z+Math.cos(st)*it,y-it*.6+Math.sin(st)*it*1.5,v+K*C]},6,8,p,N=>[N[0]-Z,N[1]-y,0],0,1)}let qt=i.rear||l,ie=l?r*.145:s>60?s*.142:s*.158,H=f+o*.72,gt=l?r*.15:s*.158,Ut=l?s*.3:s*.485-gt*1.28,Nt=qt?.62:.8,Yt=[1,1,1,re.cola];U([[H-o*.3,0,Ut-gt*.12,gt*1.15,.1],[H+ie*.12,0,Ut+ie*.12*Nt,gt*.98,.1],[H+ie*.55,0,Ut+ie*.55*Nt,gt*.7,.095],[H+ie*.96,0,Ut+ie*.96*Nt,gt*.42,.09],[H+ie,0,Ut+ie*Nt+gt*.05,gt*.3,.03]],Yt,1),e&&n.cara([.06,f+o*.93,Ut-gt*.75],[.06,f+o*.9,Ut+gt*.1],[.03,H+ie*.14,Ut+ie*.14*Nt+gt*.02],null,Yt,[1,0,0]);let Vt=l?r*.15:qt?r*.17:r*.178,Pt=l?r*.062:s*.098,Kt=qt?Ut+ie*Nt-Pt*.05:s*.5-Pt*1.75,jt=qt?H+ie*.97:f+o*.42;for(let G of[1,-1])U([[0,jt,Kt,Pt,.1],[Vt*.5,jt+Vt*.045,Kt+Vt*.5*(qt?.35:.62),Pt*.72,.1],[Vt*.96,jt+Vt*.09,Kt+Vt*.96*(qt?.35:.62),Pt*.42,.09],[Vt,jt+Vt*.095,Kt+Vt*(qt?.35:.62)+Pt*.08,Pt*.28,.04]],qt?p:[.8,.81,.82,re.ala],0,G);let Qt=(G,Y,Z,y,v,C=e?24:10)=>n.reja((N,F)=>{let K=F/C*2*Math.PI;return[G+Math.cos(K)*y[N][1],Y+Math.sin(K)*y[N][1],Z+y[N][0]]},y.length-1,C,v,(N,F)=>{let K=y[Math.max(0,F-1)],st=y[Math.min(y.length-1,F+1)],it=st[0]-K[0],lt=st[1]-K[1],vt=Math.hypot(N[0]-G,N[1]-Y)||1,At=it<0?-1:1;return[(N[0]-G)/vt*Math.abs(it)*At,(N[1]-Y)/vt*Math.abs(it)*At,-lt*At]},0,1),ge=(G,Y,Z,y,v)=>{Qt(G,Y,Z,[[v*.3,y*.8],[v*.06,y*.8],[0,y*.86]],[.32,.33,.35,re.mate]),Qt(G,Y,Z,[[0,y*.86],[-v*.012,y*.91],[v*.015,y*.965]],[.8,.81,.83,re.acero]),Qt(G,Y,Z,[[v*.015,y*.965],[v*.16,y],[v*.4,y*.99],[v*.66,y*.86],[v*.74,y*.8]],d),Qt(G,Y,Z,[[v*.66,y*.62],[v*.8,y*.52],[v*.92,y*.42]],_),Qt(G,Y,Z,[[v*.86,y*.3],[v*1.02,y*.04]],[.3,.29,.28,re.acero]);let C=n.v([G,Y,Z+v*.22],[0,0,-1],g),N=e?24:10;for(let F=0;F<=N;F++){let K=F/N*2*Math.PI;n.v([G+Math.cos(K)*y*.8,Y+Math.sin(K)*y*.8,Z+v*.22],[0,0,-1],g),F&&n.I.push(C,C+F,C+F+1)}if(e){for(let F=0;F<20;F++){let K=F/20*2*Math.PI,st=K+.2;n.cara([G+Math.cos(K)*y*.24,Y+Math.sin(K)*y*.24,Z+v*.17],[G+Math.cos(K)*y*.79,Y+Math.sin(K)*y*.79,Z+v*.17],[G+Math.cos(st)*y*.79,Y+Math.sin(st)*y*.79,Z+v*.21],[G+Math.cos(st)*y*.24,Y+Math.sin(st)*y*.24,Z+v*.21],[.26,.27,.29,re.acero],[-Math.sin(K)*.5,Math.cos(K)*.5,-1])}Qt(G,Y,Z,[[v*.07,.02],[v*.12,y*.15],[v*.18,y*.25]],[.1,.1,.11,re.mate],12)}Qt(G,Y,Z,[[v*.72,y*.8],[v*.72,y*.55]],g)},xe=(G,Y,Z,y)=>{for(let v=0;v<6;v++){let C=v*Math.PI/3,N=Math.cos(C),F=Math.sin(C),K=y*.075;n.cara([G+N*y*.12-F*K,Y+F*y*.12+N*K,Z-.06],[G+N*y*.12+F*K,Y+F*y*.12-N*K,Z+.06],[G+N*y+F*K,Y+F*y-N*K,Z+.03],[G+N*y-F*K,Y+F*y+N*K,Z-.03],[.1,.1,.11,re.aspa],[0,0,-1])}Qt(G,Y,Z,[[-y*.22,.01],[-y*.1,y*.1],[y*.06,y*.13]],[.7,.71,.73,re.acero],10)};if(i.rear){let G=Math.max(.45,s*.021),Y=s*.125,Z=f+o*.42,y=o+G*1.22,v=s*.5-M*.86;for(let C of[1,-1])ge(C*y,Z,v,G,Y),n.caja(Math.min(C*o*.6,C*(y-G*.8)),Math.max(C*o*.6,C*(y-G*.8)),Z-.1,Z+.1,v+Y*.25,v+Y*.75,p)}else if(!i.nose)for(let G of i.epos||[.33])for(let Y of[1,-1]){let Z=Y*G*D;if(i.prop){let y=Math.max(.42,r*.021),v=l?at(G)-y*.55:at(G)+.05,C=J(G)-r*.085,N=r*.072;Qt(Z,v,C,[[0,y*.5],[.25,y*.82],[r*.05,y],[r*.13,y*.95],[r*.185,y*.35]],d,14),xe(Z,v,C,N)}else{let y=r*.0325*(i.epos&&i.epos.length>1?.8:1),v=y*3.9,C=Math.max(y+.5,at(G)-y*1.28),N=J(G)-v*.56;ge(Z,C,N,y,v);let F=.14,K=at(G)+et(G)*.02;for(let st of[F,-F])n.cara([Z+st,C+y*.92,N+v*.16],[Z+st,C+y*.7,N+v*.72],[Z+st,K-et(G)*.05,J(G)+et(G)*.55],[Z+st,K,J(G)+et(G)*.03],p,[st,0,0]);n.cara([Z+F,C+y*.92,N+v*.16],[Z-F,C+y*.92,N+v*.16],[Z-F,K,J(G)+et(G)*.03],[Z+F,K,J(G)+et(G)*.03],p,[0,1,-.3])}}i.nose&&xe(0,f,-s/2-.1,r*.085),i.rear3&&ge(0,H+ie*.3,s*.27,s*.026,s*.15);let De=n.I.length,Q=r>45,W=c?.28:Q?.62:.52,tt=-s/2+Math.min(5.2,s*.135),ht=-s*.005,q=l?o*1.35:Math.max(o*1.25,r*.105);n.barra([0,f-o*.6,tt+.1],[0,W*.8,tt],.13,.09,_,8);for(let G of[1,-1])n.rueda(G*W*.55,W*.72,tt,W*.72,W*.42,e?14:8);for(let G of[1,-1]){let Y=G*q;n.barra([G*(l?o*.8:q*.98),l?f-o*.5:at(q/D)-.1,ht-.1],[Y,W,ht],.17,.13,_,8),e&&n.barra([G*o*.5,l?f-o*.7:R,ht],[Y,W*1.9,ht],.08,.08,_,6);let Z=Q?s>70&&/^77|^74|^388/.test(t)?[-1.45,0,1.45]:[-.75,.75]:[0];Q&&n.barra([Y,W,ht+Z[0]],[Y,W,ht+Z[Z.length-1]],.13,.13,_,6);for(let y of Z)for(let v of[1,-1])n.rueda(Y+v*W*.75,W,ht+y,W,W*.72,e?16:8)}return{g:n,n0:De,ojo:[f+o*.4,s/2-o*1.15],yc:f,r:o,L:s,B:r,pta:[-o*.98,f-o*.42,-s/2+(c?o*2.6:Math.min(o*2.5,6.6))],ala:[J(.33),at(.33)],nz:m/o,co:M}}var is={};{let i=[.86,.6,.05,re.mate],t=[.86,.87,.88,re.mate],e=[.06,.065,.07,re.mate],n=[.1,.16,.2,re.vidrio],s=[.42,.44,.47,re.mate],r=[.1,.28,.55,re.mate],a=[.66,.68,.7,re.lamina],o=[.65,.1,.08,re.mate],l=(h,u)=>{let p=Ed();u(p),is[h]=p},c=(h,u,p,d=.45,_=.3)=>{for(let g of[u,-u])for(let m of p)h.rueda(g,d,m,d,_,10)},f=(h,u,p,d,_,g,m)=>{h.caja(-u,u,p,p+(d-p)*.45,_,g,m),h.caja(-u*.96,u*.96,p+(d-p)*.45,d-.08,_+.12,g-.05,n),h.caja(-u,u,d-.08,d,_+.05,g,m)};l("tractor",h=>{h.caja(-1.35,1.35,.35,1.15,-2.9,2.9,i),h.caja(-1.2,1.2,1.15,1.35,-2.7,.6,s),f(h,1,1.15,2.15,.8,2.3,i),c(h,1.2,[-1.9,1.9],.55,.4),h.caja(-.9,.9,.7,.9,2.9,2.98,e),h.caja(-.12,.12,2.15,2.35,1.4,1.6,[1,.5,0,re.luz])}),l("barra",h=>{h.barra([0,.55,-2.1],[0,.5,2.1],.09,.09,o,6),h.caja(-.35,.35,.4,.65,-2.3,-2.05,i),c(h,.3,[.4],.18,.12)}),l("banda",h=>{h.caja(-1,1,.4,1.1,-3.2,2.6,t),f(h,.5,1.1,1.9,1.4,2.5,t),c(h,.9,[-2.1,1.7],.42,.3),h.cara([-.5,3.1,-4.6],[.5,3.1,-4.6],[.5,1,3.6],[-.5,1,3.6],e,[0,1,.3]);for(let u of[.52,-.52])h.barra([u,3.2,-4.6],[u,1.1,3.6],.08,.08,i,6)}),l("carros",h=>{h.caja(-.75,.75,.35,1,-6.6,-4.4,i),f(h,.65,1,1.8,-5.3,-4.4,i),c(h,.65,[-6,-4.9],.36,.25);for(let u=0;u<3;u++){let p=-3.6+u*3.3;h.caja(-.8,.8,.45,.6,p,p+2.7,s),h.caja(-.78,.78,.6,1.85,p+.1,p+2.6,[.5,.53,.57,re.lamina]),h.caja(-.82,.82,1.85,1.95,p,p+2.7,r),c(h,.68,[p+.4,p+2.2],.25,.16),h.barra([0,.45,p-.7],[0,.45,p],.05,.05,e,5)}}),l("mula",h=>{h.caja(-.75,.75,.35,1,-1.35,1.15,i),f(h,.65,1,1.85,-.2,1.1,i),c(h,.65,[-.85,.65],.36,.25)}),l("carreta",h=>{h.caja(-.8,.8,.45,.6,-1.35,1.35,s),h.caja(-.78,.78,.6,1.85,-1.25,1.25,[.5,.53,.57,re.lamina]),h.caja(-.82,.82,1.85,1.95,-1.35,1.35,r),c(h,.68,[-.95,.95],.25,.16),h.barra([0,.45,-2],[0,.45,-1.35],.05,.05,e,5)}),l("dolly",h=>{h.caja(-1.3,1.3,.35,.55,-1.7,1.7,s),h.caja(-1.2,1.2,.55,2.55,-1.55,1.5,[.7,.72,.75,re.lamina]),c(h,1.1,[-1.2,1.2],.26,.18),h.barra([0,.45,-2.4],[0,.45,-1.7],.05,.05,e,5)}),l("gasolina",h=>{f(h,1.2,.75,2.75,-4.6,-2.7,t),h.reja((u,p)=>{let d=p/14*2*Math.PI;return[Math.cos(d)*1.22,2+Math.sin(d)*.95,-2.4+u*6.6]},1,14,t,u=>[u[0],u[1]-2,0],0,1);for(let u of[-2.4,4.2])h.caja(-1.05,1.05,1.3,2.7,u-.03,u+.03,t);h.caja(-1.23,1.23,1.75,2,-1.5,3.4,o),h.caja(-1.1,1.1,.7,1.05,-4.4,4.2,e),c(h,1.05,[-3.8,1.6,2.9],.5,.35)}),l("comida",h=>{f(h,1.15,.7,2.5,-4.2,-2.5,t),h.caja(-1.1,1.1,.65,.9,-4,3.2,e),c(h,1,[-3.3,1.9],.48,.32);for(let u of[.8,-.8])h.barra([u,1,-1.4],[u,2.9,2.4],.09,.09,s,5),h.barra([u,1,2.4],[u,2.9,-1.4],.09,.09,s,5);h.caja(-1.2,1.2,2.9,5,-2.2,3.1,[.8,.82,.84,re.lamina]),h.caja(-1.1,1.1,2.8,2.95,-3.6,-2.2,s)}),l("planta",h=>{h.caja(-.8,.8,.5,1.7,-1.5,1.4,i),h.caja(-.81,.81,.8,1.4,-1.2,.2,s),c(h,.7,[-1,.9],.32,.2),h.barra([0,.5,-1.5],[0,.4,-2.6],.05,.05,e,5)}),l("escalera",h=>{h.caja(-1,1,.45,1,-2.6,3.6,t),f(h,.95,1,2,2.5,3.6,t),c(h,.9,[-1.6,2.8],.42,.3);for(let u=0;u<14;u++)h.caja(-.75,.75,1+u*.18,1.12+u*.18,2.2-u*.32,2.55-u*.32,s);for(let u of[.8,-.8])h.cara([u,1.05,2.5],[u,2,2.5],[u,4.55,-2.2],[u,3.6,-2.2],a,[u,0,0]);h.caja(-.85,.85,3.4,3.55,-3.6,-2.1,s);for(let u of[.85,-.85])h.caja(u-.03,u+.03,3.55,4.6,-3.6,-2.1,a)}),l("bus",h=>{h.caja(-1.45,1.45,.35,1.15,-6.8,6.8,r),h.caja(-1.43,1.43,1.15,2.55,-6.78,6.78,n),h.caja(-1.45,1.45,2.55,3.05,-6.8,6.8,t);for(let u=-6.8;u<6.9;u+=2.26)for(let p of[1.44,-1.44])h.caja(p-.03,p+.03,1.15,2.55,u-.09,u+.09,t);c(h,1.25,[-4.2,4.1],.5,.35)}),l("cargador",h=>{h.caja(-1.7,1.7,.4,.95,-4.4,4.6,i),h.caja(-1.75,1.75,3,3.25,-4.7,-2.4,s),h.caja(-1.7,1.7,2.95,3.15,-1.9,4.4,s);for(let u of[1.45,-1.45])h.barra([u,.95,-1.6],[u,2.95,3.6],.12,.12,i,5),h.barra([u,.95,3.6],[u,2.95,-1.6],.12,.12,i,5),h.barra([u,.95,-3.5],[u,3,-3.5],.14,.14,i,5);f(h,.5,3.25,4.7,-4.4,-3.4,t),c(h,1.5,[-3.2,3.2],.5,.4),h.caja(-1.35,1.35,3.15,5.1,-1.2,1.9,[.72,.74,.76,re.lamina])}),l("contenedor",h=>{for(let u=0;u<2;u++){let p=-3.6+u*3.8;h.caja(-1.3,1.3,.35,.55,p,p+3.4,s),h.caja(-1.2,1.2,.55,2.55,p+.15,p+3.2,[.7,.72,.75,re.lamina]),c(h,1.1,[p+.5,p+2.9],.26,.18)}}),l("persona",h=>{for(let u of[.1,-.1])h.caja(u-.075,u+.075,0,.82,-.08,.08,[.06,.08,.14,re.mate]);h.caja(-.22,.22,.8,1.42,-.13,.13,[.75,.95,.1,re.mate]),h.caja(-.225,.225,1.02,1.1,-.135,.135,[.9,.9,.9,re.mate]);for(let u of[.27,-.27])h.caja(u-.05,u+.05,.8,1.4,-.07,.07,[.95,.42,.04,re.mate]);h.reja((u,p)=>{let d=u/8*2*Math.PI,_=(p/4-.5)*Math.PI;return[Math.cos(d)*Math.cos(_)*.12,1.58+Math.sin(_)*.14,Math.sin(d)*Math.cos(_)*.12]},8,4,[.92,.92,.9,re.mate],u=>[u[0],u[1]-1.58,u[2]],1)}),l("cono",h=>{h.caja(-.18,.18,0,.04,-.18,.18,e),h.barra([0,.04,0],[0,.7,0],.13,.03,[.95,.25,.03,re.mate],8),h.barra([0,.36,0],[0,.5,0],.092,.065,[.92,.92,.92,re.mate],8)}),l("tunel",h=>{let u=[.74,.76,.78,re.lamina];h.caja(-1.5,1.5,-.25,.05,-1,0,s);for(let p of[1.5,-1.5])h.cara([p,.05,-1],[p,.05,0],[p,.95,0],[p,.95,-1],u,[p,0,0]),h.cara([p*.97,.95,-1],[p*.97,.95,0],[p*.97,2.15,0],[p*.97,2.15,-1],n,[p,0,0]),h.cara([p,2.15,-1],[p,2.15,0],[p,2.7,0],[p,2.7,-1],u,[p,0,0]);h.cara([-1.55,2.7,-1],[1.55,2.7,-1],[1.55,2.7,0],[-1.55,2.7,0],[.8,.82,.84,re.lamina],[0,1,0]),h.cara([-1.5,-.25,-1],[1.5,-.25,-1],[1.5,-.25,0],[-1.5,-.25,0],s,[0,-1,0])}),l("cabina",h=>{let u=[.78,.8,.82,re.lamina];h.reja((d,_)=>{let g=d/12*2*Math.PI;return[Math.cos(g)*1.95,_?2.85:-.25,Math.sin(g)*1.95]},12,1,u,d=>[d[0],0,d[2]],1);let p=h.v([0,3.05,0],[0,1,0],u);for(let d=0;d<=12;d++){let _=d/12*2*Math.PI;h.v([Math.cos(_)*1.95,2.85,Math.sin(_)*1.95],[0,1,0],u),d&&h.I.push(p,p+d,p+d+1)}h.caja(-1.55,1.55,-.2,2.65,-2.6,-1.4,e),h.caja(-1.35,1.35,0,2.5,-2.66,-2.55,[.85,.7,.45,re.luz])}),l("pata",h=>{h.caja(-1.2,-.95,0,1,-.15,.15,s),h.caja(.95,1.2,0,1,-.15,.15,s)}),l("bogie",h=>{h.caja(-1.3,1.3,.45,.75,-.3,.3,i);for(let u of[.95,-.95])h.rueda(u,.45,0,.45,.35,12)}),l("rotonda",h=>{h.reja((p,d)=>{let _=p/14*2*Math.PI;return[Math.cos(_)*2.3,d?7.9:4,Math.sin(_)*2.3]},14,1,[.8,.82,.84,re.lamina],p=>[p[0],0,p[2]],1);let u=h.v([0,8.2,0],[0,1,0],a);for(let p=0;p<=14;p++){let d=p/14*2*Math.PI;h.v([Math.cos(d)*2.3,7.9,Math.sin(d)*2.3],[0,1,0],a),p&&h.I.push(u,u+p,u+p+1)}h.barra([0,0,0],[0,4.1,0],.75,.75,[.6,.61,.62,re.muro],10)})}function ws(i={}){let t=new Le({vertexColors:!0,side:je,...i});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aca;varying vec3 vAca;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAca=aca;`),e.fragmentShader=`varying vec3 vAca;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vAca.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAca.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vAca.z;")},t.customProgramCacheKey=()=>"mundo",t}function Ri(i,t=()=>!0,e,n){let s=[],r=[],a=[],o=[],l=[],c=[],f=new Map,h=e||((_,g,m)=>[_,g,m]),u=_=>{let g=f.get(_);return g!==void 0||(g=s.length/3,f.set(_,g),s.push(...h(i.P[_*3],i.P[_*3+1],i.P[_*3+2])),r.push(...h(i.N[_*3],i.N[_*3+1],i.N[_*3+2],1)),a.push(i.C[_*4],i.C[_*4+1],i.C[_*4+2]),o.push(...wd[i.C[_*4+3]]||wd[0]),n&&l.push(...n(_))),g};for(let _=0;_<i.I.length;_+=3){let g=i.I[_],m=i.I[_+1],M=i.I[_+2];if(!t(i.C[g*4+3],g))continue;g=u(g),m=u(m),M=u(M);let T=[s[m*3]-s[g*3],s[m*3+1]-s[g*3+1],s[m*3+2]-s[g*3+2]],S=[s[M*3]-s[g*3],s[M*3+1]-s[g*3+1],s[M*3+2]-s[g*3+2]],w=Fa(T,S);w[0]*(r[g*3]+r[m*3]+r[M*3])+w[1]*(r[g*3+1]+r[m*3+1]+r[M*3+1])+w[2]*(r[g*3+2]+r[m*3+2]+r[M*3+2])<0?c.push(g,M,m):c.push(g,m,M)}let p=new ke,d=(_,g,m)=>p.setAttribute(_,new ce(g,m));return d("position",s,3),d("normal",r,3),d("color",a,3),d("aca",o,3),n&&d("uv",l,2),p.setIndex(c),p}var Ql=class{constructor(t,e,n=16){this.m={};for(let s in is){let r=new Si(Ri(is[s]),e,s==="cono"?90:n);r.frustumCulled=!1,r.count=0,r.castShadow=s!=="cono",r.instanceMatrix.setUsage(Ss),t.add(r),this.m[s]=r}}empieza(){for(let t in this.m)this.m[t].count=0}pon(t,e,n,s,r,a=0){let o=this.m[t],l=o.count;if(l>=o.instanceMatrix.count)return;let c=Math.hypot(s,r)||1,f=-s/c,h=-r/c,u=o.instanceMatrix.array,p=l*16;u[p]=h,u[p+1]=0,u[p+2]=-f,u[p+3]=0,u[p+4]=0,u[p+5]=1,u[p+6]=0,u[p+7]=0,u[p+8]=f,u[p+9]=0,u[p+10]=h,u[p+11]=0,u[p+12]=e,u[p+13]=a,u[p+14]=n,u[p+15]=1,o.count=l+1}termina(){for(let t in this.m){let e=this.m[t];e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}};var Qh={LA:["LATAM","#2a0f87","#e4003b"],"4C":["LATAM","#2a0f87","#e4003b"],AV:["avianca","#d3222a","#d3222a"],JA:["JetSMART","#0e2a5c","#e4002b"],P5:["Wingo","#5a2d91","#5a2d91"],CM:["Copa Airlines","#14509f","#14509f"],DL:["DELTA","#0b1f3f","#a71930"],LH:["Lufthansa","#0b2359","#0b2359"],UX:["AirEuropa","#1f6fb2","#1f6fb2"],DM:["arajet","#5b2a86","#e2527a"],VE:["CLIC","#0c8f6e","#0c8f6e"],"9R":["SATENA","#1a4f8b","#1a4f8b"],AA:["American","#5f6b76","#0d5aa7"],UA:["UNITED","#0b3b8c","#0b3b8c"],IB:["IBERIA","#c8102e","#c8102e"],AF:["AIRFRANCE","#0b2359","#0b2359"],KL:["KLM","#00a1de","#00a1de"],AM:["AEROMEXICO","#0b2343","#0b2343"],TK:["TURKISH","#c70a0c","#c70a0c"],AC:["AIR CANADA","#111","#d22630"],NK:["spirit","#222","#f5d000"],B6:["jetBlue","#003876","#003876"]},Zh={};function D1(i,t,e,n){let s=(Qh[i]?i:"")+e;if(Zh[s])return Zh[s];let r=2048,a=512,o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d"),[c,f,h]=Qh[i]||["","#5a6672","#5a6672"];l.fillStyle="#f5f6f7",l.fillRect(0,0,r,a),l.fillStyle="#cfd4d8",l.fillRect(0,0,r,a*.1),l.fillRect(0,a*.9,r,a*.1);let u=d=>Math.asin(Math.max(-1,Math.min(1,d/n)))/(2*Math.PI)+.25;for(let d of[0,1]){l.save(),d&&(l.translate(r,0),l.rotate(Math.PI),l.translate(0,-a));let _=d?M=>r-M*r:M=>M*r,g=M=>a-M*a;l.fillStyle=h,l.beginPath(),[[.8,u(-n*.95)],[.9,.5],[1,.5],[1,0],[.86,0]].forEach(([M,T],S)=>l[S?"lineTo":"moveTo"](_(M),g(T))),l.fill(),l.fillStyle="#17202b";for(let M=t?.11:.15;M<(t?.83:.8);M+=.53/e*(t?1.05:1)){let T=_(M);l.beginPath(),l.roundRect(T-3.4,g(u(n*.36)),6.8,(u(n*.36)-u(n*.15))*a,3),l.fill()}l.strokeStyle="#8b939b",l.lineWidth=2;for(let M of t?[7/e,.33,.62,.85]:[5/e,.84]){let T=1/e*r;l.strokeRect(_(M)-T/2,g(u(n*.62)),T,(u(n*.62)-u(-n*.3))*a)}if(c){l.fillStyle=f,l.textBaseline="middle",l.textAlign="left";let M=Math.min(.34,c.length*.034)*r,T=.115*a;l.font=`700 ${T}px system-ui,sans-serif`;let S=l.measureText(c).width,w=d?_(t?.16:.185)-M:_(t?.16:.185);l.save(),l.translate(w,g(u(n*.66))),l.scale(M/S,1),l.fillText(c,0,0),l.restore()}l.fillStyle="#10161e";for(let M of[[[.0165,.493],[.0285,.493],[.0305,.425],[.0205,.42]],[[.0215,.412],[.0315,.417],[.0365,.372],[.028,.362]],[[.0295,.357],[.0375,.366],[.0425,.35],[.0365,.338]]])l.beginPath(),M.forEach(([T,S],w)=>l[w?"lineTo":"moveTo"](_(T),g(S))),l.closePath(),l.fill();l.restore()}let p=new Ui(o);return p.colorSpace=Ke,p.anisotropy=8,Zh[s]=p}var N1={A319:["319",33.8,35.8,25,.33],A320:["320",37.6,35.8,25,.33],A321:["321",44.5,35.8,25,.33],B737:["73H",39.5,34.3,25,.31],B7M8:["7M8",39.5,35.9,25,.31],B788:["788",56.7,60.1,32,.35],B789:["789",62.8,60.1,32,.35],A332:["332",58.8,60.3,30,.33],A333:["333",63.7,60.3,30,.33],A359:["359",66.8,64.8,31,.34],B763:["763",54.9,47.6,31,.33],B772:["772",63.7,60.9,31,.33]};function Cd(i,t){let e=(i||"").toUpperCase(),n=/\bA ?(319|320|321|332|333|359)/.exec(e);return n?"A"+n[1]:/A33\d/.test(e)?"A332":/A35\d/.test(e)?"A359":/787-?(9|10)|B789/.test(e)?"B789":/787|B78/.test(e)?"B788":/B76|767/.test(e)?"B763":/B77|777/.test(e)?"B772":/MAX|7M8/.test(e)?"B7M8":/B73|737/.test(e)?"B737":t?"B788":"A320"}var Jh={},Kh=null;function U1(i){if(Jh[i])return Jh[i];let[t,e,n,s,r]=N1[i],a=e>50,o=a?5.4:3.95,l=Rd({l:e,b:n,sw:s,epos:[r],yc:o},t,1),c=l.g,[f,h]=c.fus,u=(d,_,g,m)=>m?[-d,_,-g]:[-d,_,-g-e/2],p=d=>d===re.cola;return Jh[i]={l:e,b:n,r:l.r,yc:o,ancho:a,fus:Ri(c,(d,_)=>_<f*h,u,d=>[(c.P[d*3+2]+e/2)/e,1-d%h/(h-1)]),cola:Ri(c,(d,_)=>_>=f*h&&p(d),u),res:Ri(c,(d,_)=>_>=f*h&&!p(d),u)}}function Pd(i){let t=U1(i),e=new $e,{l:n,r:s,ancho:r}=t;Kh=Kh||ws();let a=new Le({color:"#fff",roughness:.3,metalness:.06}),o=new Le({color:"#5a6672",roughness:.32,side:je});for(let[l,c]of[[t.fus,a],[t.cola,o],[t.res,Kh]]){let f=new ae(l,c);f.castShadow=!0,f.matrixAutoUpdate=!1,e.add(f)}return e.userData={tipo:i,r:s,l:n,b:t.b,ancho:r,p:r?7:5,ponAero(l){e.userData.al!==l&&(e.userData.al=l,a.map=D1(l,r,n,s),a.needsUpdate=!0,o.color.set((Qh[l]||[])[2]||"#5a6672"))}},e.userData.ponAero(""),e}var fe={22:{x:5.8,s:-1,r:1,fijo:[[6.4,-30.2],[-22,-39.7]],D:[-28,-39],f:[.707,.707],esc:[4,-5.5]},24:{x:44.4,s:-1,r:1,fijo:[[44.4,-37.5]],D:[37,-43],f:[0,1],esc:[7,0]},27:{x:132,s:-1,r:-1,fijo:[[132,-39.5]],D:[124.5,-45],f:[0,1],esc:[7,0]},17:{x:28.5,s:1,r:1,fijo:[[28.5,36]],D:[36,41.5],f:[0,-1],esc:[-7,0]},15:{x:94.4,s:1,r:1,fijo:[[94.4,34]],D:[102,40],f:[0,-1],esc:[-7,0]},19:{x:5.8,s:1,r:0,fijo:[[6.4,33],[-8.5,33]],D:[-14,53],f:[1,0],esc:[0,-7]},20:{x:0,s:0,r:0,fijo:[[-21,0]],D:[-26.5,5],f:[1,0],esc:[0,-7]}},ai=26,Qe={B6:{x:1.6,z:-6,e:"z",a:3.2},B7:{x:1.6,z:7.6,e:"z",a:3.2},B5:{x:40.5,z:-11.95,e:"x",a:4.7},B3:{x:55.4,z:-11.15,e:"x",a:6.3},B1:{x:143.3,z:-11,e:"x",a:6.6},B8:{x:23.3,z:12.15,e:"x",a:4.3},B9:{x:55.4,z:11.3,e:"x",a:6},B10:{x:132.5,z:11.4,e:"x",a:5.8},B4:{x:50.85,z:-.7,e:"z",a:5.3},B2:{x:127.5,z:6.1,e:"z",a:7},A21:{x:36,z:-9.6,e:"z",a:1.8},A18:{x:36,z:10,e:"z",a:1.8}},Ne={A16:{x:33.8,z:-3.9,e:"x",a:2.2},A17:{x:37,z:-1.6,e:"z",a:2.2},A22:{x:37,z:2.4,e:"z",a:2.2},A23:{x:33.8,z:4.1,e:"x",a:2.8},A13:{x:46.8,z:-5.9,e:"z",a:2.4},A10:{x:80.7,z:-5.9,e:"z",a:2.4}},Tn={A24:{x:47.3,z:5.8,e:"z",a:2.4},A20:{x:95,z:5.8,e:"z",a:2.4},A1:{x:129.8,z:-6.8,e:"z",a:2.4},A12:{x:49.5,z:-4.75,e:"x",a:2.2},A28:{x:82,z:5.8,e:"z",a:2.4}},Ln={A14:{x:33.8,z:-12.9,e:"x",a:1.8},A15:{x:33.8,z:-7.2,e:"x",a:1.8},A7:{x:88.6,z:-7.6,e:"x",a:1.8},A8:{x:88.6,z:-12.9,e:"x",a:1.8}},Sr={x:5.1,A:[4.9,7.6],B:[-1.35,1.35]},sn={PA:{x:5.1,z:6.25,e:"x",a:2.6},PB:{x:5.1,z:0,e:"x",a:2.6}},Oa={T:[[0,3.2,-6,2.2]],P:[[0,3.2,2.2,7.6]],R0:[[0,3.2,-14.3,-6],[3.2,40.5,-14.3,-9.6]],R1:[[40.5,55.4,-14.3,-9.6],[48.2,53.5,-9.6,-.7]],R2:[[55.4,92,-14.3,-8],[92,124,-14.3,-5.3],[124,143.3,-14.3,-7.7],[124,131,-7.7,6.1]],R3:[[143.3,150,-14.3,-7.7]],L0:[[0,3.2,7.6,14.3],[3.2,23.3,10,14.3]],L1:[[23.3,55.4,10,14.3],[48.2,53.5,-.7,10]],L2:[[55.4,92,8.3,14.3],[92,124,7.1,14.3],[124,132.5,8.5,14.3],[124,131,6.1,8.5]],L3:[[132.5,150,8.5,14.3]],H:[[3.2,36,-9.6,10]]},Id={R:[[0,-12],[38,-12],[56,-11.2],[89,-11.2],[93,-12.4],[122,-12.4],[126,-11],[150,-11]],L:[[0,12.15],[52,12.15],[57,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[150,11.4]]},Mr=(i,t)=>{let e=Id[i];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let s=e[n-1],r=e[n];return s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])}return e[e.length-1][1]};function F1(i,t,e){let n=[[t,Mr(i,t),0,0,1.3]],s=Id[i].filter(r=>r[0]>Math.min(t,e)+.5&&r[0]<Math.max(t,e)-.5);e<t&&s.reverse();for(let r of s)n.push([r[0],r[1],0,0,1.3]);return n.push([e,Mr(i,e),0,0,1.3]),n}function Ld(i,t){let e=fe[i],n=t?-.1:-1.25,s=e.fijo,r=e.s*16.5,a=[];a.push([e.D[0],e.D[1],0,n,.25]);for(let o=s.length-1;o>=0;o--)a.push([s[o][0],s[o][1],0,o===s.length-1?n*.45:n*.2,.7]);return e.s?a.push([e.x,r,0,0,.7],[e.x,e.s*14.3,0,0,.6]):a.push([0,0,0,0,.6]),a}function Dd(i,t,e,n){let s=Ld(i,t),r=s.length,a,o=fe[i];o.s?(a={s:o.s<0?"R":"L",x:o.x},s.push([o.x,Mr(a.s,o.x),0,0,1])):(a={s:"T",x:1.6},s.push([1.6,0,0,0,.5]));let l=c=>{let f=F1(a.s,a.x,c);f.shift(),s.push(...f),a.x=c};for(let c of n){let f=Qe[c];if(f)if(c==="B6"||c==="B7"){let h=c==="B6"?"R":"L";a.s==="T"?(s.push([f.x,f.z,0,0,.8],[1.6,Mr(h,1.6),0,0,1]),a={s:h,x:1.6}):(l(1.6),s.push([f.x,f.z,0,0,.8]),a={s:"T",x:1.6})}else if(f.e==="z"){l(f.x);let h=a.s==="R"?"L":"R";s.push([f.x,f.z,0,0,.85],[f.x,Mr(h,f.x),0,0,1.2]),a={s:h,x:f.x}}else l(f.x),s[s.length-1][1]=f.z,s[s.length-1][4]=.85}return a.s==="T"&&(a={s:e[e.length-1]==="R3"?"R":"L",x:1.6},s.push([1.6,Mr(a.s,1.6),0,0,1])),l(150),{P:s,tope:r-1}}var Be={22:{f:1,r:[.3,33.6,-14,-1.7],bl:[{a:-3.4,x0:10.5,x1:31.5,z0:-12.6,z1:-5.2}],g:5.8},24:{f:1,r:[34.1,88.4,-14,-6.1],bl:[{a:-7.1,x0:50,x1:87,z0:-12.9,z1:-8.6}],g:44.4},27:{f:1,r:[88.8,143,-14,-7],bl:[{a:-8,x0:92,x1:126,z0:-12.9,z1:-9.4}],g:132},17:{f:1,r:[22.1,61.8,6,14],bl:[{a:7,x0:35,x1:60,z0:8.5,z1:12.9}],g:28.5},15:{f:1,r:[62.2,97,6,14],bl:[{a:7,x0:64.5,x1:88,z0:8.5,z1:12.9}],g:94.4},P:{f:0,r:[3.3,35.9,-9.5,9.9],bl:[{a:-2.3,x0:8,x1:34.5,z0:-8.7,z1:-3.8},{a:3,x0:8,x1:34.5,z0:4.5,z1:9.2}],g:5}},br=3.3;function Nd(i){let t=[];for(let r of i.bl)for(let a=r.x0;a<=r.x1+.01;a+=br)for(let o of[-1,1])for(let l=r.z0;l<=r.z1+.01;l+=.62)t.push([a+o*1.15,l,a+o*.42,o,r.a,1]);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=t.length-1;r>0;r--){let a=Math.floor(n()*(r+1));[t[r],t[a]]=[t[a],t[r]]}let s=t.length;for(let r=0;r<160;r++){let a=i.bl[r%i.bl.length],o=a.x0-1.4+n()*(a.x1-a.x0),l=(n()-.5)*1.3;t.push([o,a.a+l,o,n()*6.28,a.a,0])}return t.sillas=s,t}var me=(i,t,e=1)=>[i,t,1,0,e];function tc(i,t){let e=[me(150,11.6,1.6),me(99,11.6,1.4),me(99,4.1,1)],n=[me(150,-3.6,1.8),me(103,-3.6,1.4),me(97,-4.8,.7)];if(i==="27")return[me(150,-3.6,1.8),me(129.8,-3.6,1),me(129.8,-6.8,.7),me(129.8,-8,.4)];if(i==="15")return[...e,me(95,4.1,.8),me(95,5.8,.7),me(95,7,.4)];let s=t==="nal"?e:[me(150,-3.6,1.8),me(98.6,-3.6,1.2),me(98.6,4.1,1)],r=[...s,me(37,4.1,.7),me(37,2.4,.6)];if(i==="17")return t==="nal"?[...e,me(33.8,4.1,.8),me(31.5,4.1,.5),me(31.5,7,.4)]:[...s,me(47.3,4.1,.7),me(47.3,5.8,.7),me(47.3,7,.4)];let a=t==="nal"?[...r,me(37,-1.6,.6)]:[...n,me(49.5,-4.75,.6)];return i==="22"?[...a,me(37,t==="nal"?-3.9:-4.3,.6),me(33.8,-3.9,.6),me(32.6,-3.9,.4)]:i==="24"?t==="nal"?[...a,me(37,-4.6,.6),me(46.8,-4.6,.6),me(46.8,-5.9,.7),me(46.8,-7.1,.4)]:[...n,me(80.7,-4.8,.7),me(80.7,-5.9,.7),me(80.7,-7.1,.4)]:[...r,me(37,.4,.4),me(32.6,.4,.3),[22.6,.4,0,0,.3],[20.4,.4,0,0,.4]]}var Ud=i=>{let t={...Ne,...Tn};return Object.keys(t).filter(e=>i.some(n=>n[2]>.9&&Math.hypot(n[0]-t[e].x,n[1]-t[e].z)<.3))};function Fd(i,t,e,n){let s=fe[i],r=[];if(i==="20")r.push([6.9,n,0,0,.4],[6.9,0,0,0,.4],[5.1,0,0,0,.5],[1.6,0,0,0,.6]);else if(i==="19")r.push([6.9,n,0,0,.4],[6.9,6.25,0,0,.4],[5.1,6.25,0,0,.5],[1.6,6.25,0,0,.6],[1.6,7.6,0,0,.8],[1.6,12.15,0,0,1],[5.8,12.15,0,0,.8]);else{let o=s.x,l=s.s,c=s.r,f=h=>l*h;r.push([o,n+l*.6,1,0,.3],[o,f(12),1,0,.35],[o,f(14.3),1,0,.5],[o,f(17.6),1,0,.6],[o+c*2.2,f(17.6),1,0,.6],[o+c*(2.2+ai),f(17.6),.5,0,.6],[o+c*(3.6+ai),f(17.6),.5,0,.4],[o+c*(3.6+ai),f(15.5),.5,0,.4],[o+c*(2.2+ai),f(15.5),.5,0,.6],[o+c*2.2,f(15.5),0,0,.6])}let a=Ld(i,t).reverse();if(s.r&&a.splice(0,1),e){let o=s.fijo[s.fijo.length-1],[l,c]=s.esc;a.pop(),a.push([o[0]+l*.25,o[1]+c*.25,0,-.6,.4],[o[0]+l*1.5,o[1]+c*1.5,0,-4.7,.4],[o[0]+l*2,o[1]+c*2,0,-4.7,.4])}return r.push(...a),r}function ki(i){let t=i.length,e=new Float32Array(t),n=[],s=(r,a)=>{let o=a[0]-r[0],l=a[1]-r[1],c=Math.hypot(o,l)||1;return[o/c,l/c]};for(let r=1;r<t;r++)e[r]=e[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1],(i[r][2]-i[r-1][2])*4+i[r][3]-i[r-1][3]);for(let r=0;r<t;r++){let a=r?s(i[r-1],i[r]):s(i[0],i[1]),o=r<t-1?s(i[r],i[r+1]):a,l=-(a[1]+o[1]),c=a[0]+o[0],f=Math.hypot(l,c);if(f<.3)l=-a[1],c=a[0];else{let h=Math.max(.6,f/2);l=l/f/h,c=c/f/h}n.push([l*i[r][4],c*i[r][4]])}return{P:i,S:e,O:n,L:e[t-1]}}function Es(i,t,e,n){let{P:s,S:r,O:a}=i,o=1,l=s.length;for(t=Math.max(0,Math.min(i.L,t));o<l-1&&r[o]<t;)o++;let c=s[o-1],f=s[o],h=r[o]>r[o-1]?(t-r[o-1])/(r[o]-r[o-1]):0,u=a[o-1],p=a[o],d=c[0]+u[0]*e,_=c[1]+u[1]*e,g=f[0]+p[0]*e,m=f[1]+p[1]*e;return n.x=d+(g-d)*h,n.z=_+(m-_)*h,n.f=c[2]+(f[2]-c[2])*h,n.h=c[3]+(f[3]-c[3])*h,n.g=Math.atan2(g-d,m-_),n}var oi=13.15,He=14.05,O1=[[150,-14.3],[158,-26.8],[672.1,-35.1],[912.2,-35.6],[912.5,-6],[858,-4.4],[858,8.4],[759.3,9],[685.6,-3.5],[600.7,9.5],[589.6,31.1],[589.6,66.4],[406.6,67.1],[396.3,68.1],[387.2,72.9],[377.5,83.3],[372.5,94.9],[373,187.7],[314.9,188.8],[315.5,238.1],[354.8,237.4],[357,329.9],[247.8,332.2],[-6.3,332.9],[-7,293.9],[64.3,291.3],[226.7,289.7],[242.2,286.3],[255.7,279.6],[265.2,272.2],[272.4,265.3],[277.5,257.1],[282.9,245.6],[285.7,234.1],[285.3,159.8],[287.3,82.7],[285.9,64.6],[283.8,54.5],[280.4,47.1],[275.5,39.2],[268.5,31.7],[260.8,25.2],[252.7,19.7],[243.3,15.1],[228.3,14.3],[150,14.3]];function Od(i,t,e,n,s){let r=new $e,a=new i;s.add(r);let o=(R,I={})=>new Le({color:R,roughness:.5,...I}),l=R=>(R.wrapS=R.wrapT=gi,R),c=l(t(64,64,(R,I)=>{let L=R.createLinearGradient(0,0,I,0);L.addColorStop(0,"#c9ccce"),L.addColorStop(.12,"#f3f4f4"),L.addColorStop(.5,"#eceeee"),L.addColorStop(.88,"#f3f4f4"),L.addColorStop(1,"#b9bdc0"),R.fillStyle=L,R.fillRect(0,0,I,I)})),f=l(t(256,256,(R,I)=>{R.fillStyle="#d3d5d5",R.fillRect(0,0,I,I);for(let L=0;L<900;L++){let X=180+Math.random()*50|0;R.fillStyle=`rgba(${X},${X},${X},.18)`,R.fillRect(Math.random()*I,Math.random()*I,3,14)}R.fillStyle="#a9adaf";for(let L=0;L<8;L++)R.fillRect(L*32,0,2,I);R.fillRect(0,0,I,2)})),h={blanco:o("#eef0f0",{roughness:.42,metalness:.12}),lamina:o("#ffffff",{map:c,roughness:.42,metalness:.2}),techo:o("#ffffff",{map:f,roughness:.75}),alero:o("#dfe1e1",{roughness:.8}),vid:o("#24435a",{roughness:.07,metalness:.55,emissive:"#ffdca6",emissiveIntensity:0}),aire:o("#b4b9bb",{roughness:.6,metalness:.25}),rej:o("#4b5155",{roughness:.8}),puenteV:ws()},u={vid:h.vid.clone(),blanco:h.blanco.clone(),techo:h.techo.clone(),muro:o("#a9acad",{roughness:.85})},p=(R,I,L,X,O,nt,J,et=1)=>{let at=new Oe(Math.abs(L-I),Math.abs(O-X),Math.abs(J-nt));at.translate((I+L)/2,(X+O)/2,(nt+J)/2);let ft=at.attributes.position,xt=at.attributes.normal,ut=at.attributes.uv;for(let mt=0;mt<ft.count;mt++){let Et=Math.abs(xt.getX(mt))>.5?ft.getZ(mt):ft.getX(mt),Lt=Math.abs(xt.getY(mt))>.5?ft.getZ(mt):ft.getY(mt);ut.setXY(mt,Et/et,Lt/et)}a.pon(R,at)},d=4.7,_=4.7+4;for(let R of[-1,1]){let I=(L,X)=>R<0?[-X,-L]:[L,X];for(let[L,X]of[[d-.62,d+.12],[_-1,_+.12]])p(h.blanco,-.35,150,L,X,...I(14.3,14.3+.38));for(let[L,X]of[[d+.12,_-1],[_+.12,oi]])p(h.vid,0,150,L,X,...I(14.3+.07,14.3+.13));for(let L=0;L<=150;L+=3.8)if(!Object.values(fe).some(X=>X.s===R&&Math.abs(X.x-L)<1.9))for(let[X,O]of[[d+.12,_-1],[_+.12,oi]])p(h.blanco,L-.05,L+.05,X,O,...I(14.3+.13,14.3+.3));p(h.blanco,-2,150,oi,He,...I(14.3+1.5,14.3+2)),p(h.alero,-2,150,oi,oi+.08,...I(14.3-.2,14.3+1.9))}for(let[R,I]of[[d-.62,d+.12],[_-1,_+.12]])p(h.blanco,-.4,0,R,I,-14.3-.38,14.3+.38);for(let[R,I]of[[d+.12,_-1],[_+.12,oi]]){p(h.vid,-.13,-.07,R,I,-14.3,R<_?-1.35:14.3),R<_&&p(h.vid,-.13,-.07,R,I,1.35,14.3);for(let L=-14.3;L<=14.3;L+=3.575)(Math.abs(L)>1.5||R>_)&&p(h.blanco,-.3,-.13,R,I,L-.05,L+.05)}p(h.blanco,-2,-1.5,oi,He,-14.3-2,14.3+2),p(h.alero,-2,.2,oi,oi+.08,-14.3,14.3),p(h.techo,-1.6,150,He-.25,He-.12,-14.3-1.6,14.3+1.6,6);for(let R=9;R<136;R+=18)p(h.blanco,R,R+13,He-.12,He+.55,-1.5,1.5),p(h.vid,R+.25,R+12.75,He+.55,He+.72,-1.25,1.25);[[14,-8,5],[33,8.5,4],[41,8.5,3],[58,-9,6],[76,8,5],[87,-8.5,3.4],[104,8.6,6],[121,-8.4,5],[134,8.2,3.6]].forEach(([R,I,L])=>{p(h.aire,R,R+L,He-.1,He+1.5,I-1.3,I+1.3),p(h.rej,R+.3,R+L-.3,He+.3,He+1.2,I-1.33,I+1.33);for(let X=R+1;X<R+L-.6;X+=1.7){let O=new pn(.6,.6,.18,14);O.translate(X,He+1.58,I),a.pon(h.rej,O)}});for(let R of[-5.2,5.2])p(h.aire,6,142,He-.1,He+.22,R-.3,R+.3);for(let R in fe){let I=fe[R];if(!I.r)continue;let L=I.s,X=I.r>0?I.x-2.3:I.x-ai-4.5,O=I.r>0?I.x+ai+4.5:I.x+2.3,nt=(et,at)=>L<0?[-at,-et]:[et,at],J=19;for(let[et,at,ft]of[[h.lamina,d-.9,d+.75],[h.vid,d+.75,d+2.1],[h.lamina,d+2.1,_+.75],[h.vid,_+.75,_+2.1],[h.lamina,_+2.1,_+3]]){p(et,X,O,at,ft,...nt(J-.12,J));for(let xt of[X,O])p(et,xt-(xt===O?.12:0),xt+(xt===X?.12:0),at,ft,...nt(14.3+.4,J))}p(h.blanco,X-.2,O+.2,_+3,_+3.2,...nt(14.3+.35,J+.25)),p(h.alero,X,O,d-.95,d-.88,...nt(14.3+.35,J))}let g=(R,I,L,X,O,nt,J)=>{let et=L[0]-I[0],at=L[2]-I[2],ft=Math.hypot(et,at)||1,xt=new Oe(O-X,J-nt,ft),ut=xt.attributes.uv,mt=xt.attributes.position,Et=xt.attributes.normal;for(let Lt=0;Lt<mt.count;Lt++)ut.setXY(Lt,mt.getZ(Lt)*1.4,mt.getY(Lt));xt.translate((X+O)/2,(nt+J)/2,0),xt.rotateX(-Math.atan2(L[1]-I[1],ft)),xt.rotateY(Math.atan2(et,at)),xt.translate((I[0]+L[0])/2,(I[1]+L[1])/2,(I[2]+L[2])/2),a.pon(R,xt)},m=(R,I,L,X)=>{let O=Ri(is[R]),nt=new ae(O,h.puenteV);return nt.position.set(I,L,X),nt.castShadow=!0,r.add(nt),nt};for(let R in fe){let I=fe[R],L=[I.s?[I.x,4.7,I.s*(I.r?18.9:14.3+.3)]:[-.3,4.7,0]];I.fijo.forEach((O,nt)=>L.push([O[0],4.7-(nt===I.fijo.length-1?.5:.2),O[1]]));for(let O=1;O<L.length;O++){let nt=L[O-1],J=L[O];for(let et of[-1,1]){let at=et<0?[-1.5,-1.4]:[1.4,1.5];g(h.lamina,nt,J,...at,-.4,.85),g(h.vid,nt,J,...at,.85,2.05),g(h.lamina,nt,J,...at,2.05,2.8)}g(h.blanco,nt,J,-1.62,1.62,2.8,2.95),g(h.alero,nt,J,-1.5,1.5,-.55,-.4)}let X=L[L.length-1];m("rotonda",X[0],X[1]-4.25,X[2]),L.length>2&&m("rotonda",L[1][0],L[1][1]-4.25,L[1][2]).scale.set(.86,.985,.86)}a.a(r);for(let R of r.children)R.castShadow=!1,R.renderOrder=3;let M={},T=Ri(is.tunel,void 0,(R,I,L)=>[-R,I,-L]),S=Ri(is.cabina),w=Ri(is.bogie);for(let R in fe){let I=new ae(T,h.puenteV),L=new ae(T,h.puenteV),X=new ae(S,h.puenteV),O=new ae(w,b());I.renderOrder=L.renderOrder=X.renderOrder=3;for(let nt of[I,L,X,O])nt.castShadow=!0;r.add(I,L,X),n.add(O),M[R]={t:I,t2:L,c:X,r:O}}function b(){return b.m=b.m||ws()}function x(R,I,L,X){let O=M[R],nt=[X[1],-X[0]],J=[L[0]+nt[0]*2.62,L[1],L[2]+nt[1]*2.62],et=J[0]-I[0],at=J[1]-I[1],ft=J[2]-I[2],xt=Math.hypot(et,ft),ut=Math.hypot(xt,at),mt=Math.atan2(et,ft),Et=-Math.atan2(at,xt),Lt=.52;O.t.position.set(...I),O.t.rotation.set(Et,mt,0,"YXZ"),O.t.scale.set(1.04,1.05,ut*(Lt+.06)),O.t2.position.set(I[0]+et*Lt,I[1]+at*Lt,I[2]+ft*Lt),O.t2.rotation.set(Et,mt,0,"YXZ"),O.t2.scale.set(.92,.96,ut*(1-Lt)),O.c.position.set(...J),O.c.rotation.y=Math.atan2(nt[0],nt[1]),O.r.position.set(I[0]+et*.74,0,I[2]+ft*.74),O.r.rotation.y=mt}let E=new ae(new Oe(152,He,14.3*2+3.6),new dn({colorWrite:!1,depthWrite:!1}));E.position.set(150/2-1,He/2,0),E.castShadow=!0,s.add(E);let U=new $e;s.add(U);{let R=O1,I=new lr(R.map(ft=>new It(ft[0],-ft[1]))),L=new i,X=(ft,xt,ut,mt)=>R.forEach((Et,Lt)=>{if(Lt===R.length-1)return;let St=R[(Lt+1)%R.length],qt=St[0]-Et[0],ie=St[1]-Et[1],H=Math.hypot(qt,ie),gt=ie/H*xt,Ut=-qt/H*xt,Nt=[Et[0]+gt,Et[1]+Ut],Yt=[St[0]+gt,St[1]+Ut],Vt=new ke,Pt=[Nt[0],ut,Nt[1],Yt[0],ut,Yt[1],Yt[0],mt,Yt[1],Nt[0],ut,Nt[1],Yt[0],mt,Yt[1],Nt[0],mt,Nt[1]];Vt.setAttribute("position",new ce(Pt,3)),Vt.setAttribute("uv",new ce([0,0,H/6,0,H/6,1,0,0,H/6,1,0,1],2)),Vt.computeVertexNormals(),L.pon(ft,Vt)});for(let ft in u)u[ft].side=je;X(u.muro,0,0,d-.6),X(u.blanco,.35,d-.6,d+.12),X(u.vid,.1,d+.12,_-1),X(u.blanco,.35,_-1,_+.12),X(u.vid,.1,_+.12,oi),X(u.blanco,1.9,oi,He);let O=new ca(I);O.rotateX(-Math.PI/2),O.translate(0,He-.1,0);let nt=O.attributes.uv,J=O.attributes.position;for(let ft=0;ft<nt.count;ft++)nt.setXY(ft,J.getX(ft)/6,J.getZ(ft)/6);L.pon(u.techo,O);let et=[[300,20],[366,20],[366,300],[300,300]],at=(ft,xt,ut,mt,Et,Lt,St)=>L.caja(ft,xt,ut,mt,Et,Lt,St);at(u.vid,300,366,He,20.4,-22,308),at(u.blanco,297,369,20.4,21.8,-25,311),at(u.vid,420,900,He,17.6,-26,-4),at(u.blanco,418,902,17.6,18.8,-28,-2);for(let ft=165;ft<290;ft+=18)at(u.vid,ft,ft+13,He,He+.7,-8,-5);for(let ft=30;ft<290;ft+=24)at(u.vid,308,358,21.8,22.8,ft,ft+3);for(let ft=20;ft<240;ft+=18)at(u.vid,ft,ft+13,He,He+.7,309,312);L.a(U)}let P={blanco:.1,lamina:.05,techo:.035,alero:0,vid:.03,aire:.05,rej:.03,puenteV:.1},D=-1;function z(R){if(R!==D){D=R;for(let I in P){let L=h[I],X=Math.pow(1-R,1.35)*(1-P[I])+P[I],O=R>.01;L.transparent!==O&&(L.transparent=O,L.needsUpdate=!0),L.opacity=I==="vid"?X*.86+0:X,I==="vid"&&!L.transparent&&(L.transparent=!0,L.needsUpdate=!0),L.depthWrite=!O,L.visible=L.opacity>.004}}}return z(0),{C:r,Q:U,ponTrans:z,ponTunel:x,noche(R){h.vid.emissiveIntensity=.55*R,u.vid.emissiveIntensity=.6*R},som:E}}var B1=280,iu={22:[-8,-7,0,-1,-1,0],24:[14,-25,1,0,0,-1],27:[84,-25,1,0,0,-1],17:[48,25,1,0,0,1],15:[113,25,1,0,0,1],19:[11,41,0,1,-1,0],20:[-8,9,0,1,-1,0]},Bd=[["tractor",0],["banda",4],["planta",7.4],["comida",11],["gasolina",14.8],["carros",18.2]],eu=Math.hypot,nu=(i,t,e)=>Math.max(t,Math.min(e,i));function z1(i){for(let e=0;e<3;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1],o=eu(a[0]-r[0],a[1]-r[1]),l=Math.min(.25,5/(o||1));s&&n.push([r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l]),s<i.length-2&&n.push([a[0]-(a[0]-r[0])*l,a[1]-(a[1]-r[1])*l])}n.push(i[i.length-1]),i=n}let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+eu(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{P:i,S:t,L:t[t.length-1]}}function tu(i,t){t=nu(t,0,i.L);let e=1;for(;e<i.S.length-1&&i.S[e]<t;)e++;let n=i.P[e-1],s=i.P[e],r=(t-i.S[e-1])/(i.S[e]-i.S[e-1]||1),a=eu(s[0]-n[0],s[1]-n[1])||1;return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,(s[0]-n[0])/a,(s[1]-n[1])/a]}var ec=class{constructor(t,e,n){this.E=t,this.EQ=e,this.G=n,this.c={},this.o={}}puesto(t,e){let n=iu[t],s=Bd.find(a=>a[0]===e)[1],r=e==="carros"?2:e==="gasolina"?-.5:0;return[n[0]+n[2]*s-n[4]*r,n[1]+n[3]*s-n[5]*r,n[4],n[5]]}tarea(t,e,n){let s=e.userData,r=t+s.tipo+n;if(this.c[r])return this.c[r];let a=fe[t],o=a.f,l=[o[1],-o[0]],c=s.o,f=(T,S)=>[c[0]+o[0]*T+l[0]*S,c[1]+o[1]*T+l[1]*S],h=s.r,u=s.b/2,p=this.puesto(t,n[0]==="b"&&n!=="banda"?"banda":n.replace("2","")),d,_=[],g,m=s.ancho;if(n==="tractor")d=[...f(2.6,0),-o[0],-o[1]],g=f(15,0);else if(n==="planta")d=[...f(3,-5.4),-o[0],-o[1]],g=f(11,-7);else if(n==="comida")d=[...f(-s.p,-(h+4.4)),l[0],l[1]],g=f(-s.p+1.5,-(h+15));else if(n==="banda")d=[...f(-s.l*.31,-(h+4.7)),l[0],l[1]],g=f(-s.l*.31+3,-(h+15));else if(n==="carros")d=[...f(-s.l*.31-1.5,-(h+10)),-o[0],-o[1]],g=f(-s.l*.31+17,-(h+11));else{let T=Math.max(h+13.2,.6*u),S=-(s.l*.285+T*.55);d=[...f(S,-T),-o[0],-o[1]],g=f(S+17,-T-1)}let M=z1([[p[0],p[1]],[p[0]+p[2]*8,p[1]+p[3]*8],..._,g,[d[0],d[1]]]);return this.c[r]={P:d,c:M,S:p}}mueve(t,e,n,s,r=1){let a=t.c.L/(B1*r);if(e<=n-a||e>=s+a)return[...t.S,0];if(e<n)return[...tu(t.c,(1-(n-e)/a)*t.c.L),1];if(e<=s)return[...t.P,2];let o=t.c.L-(e-s)/a*t.c.L,l=tu(t.c,o),c=t.c.L-o,f=nu((c-7)/6,0,1),h=Math.atan2(l[2],l[3]),u=h+Math.PI*f*f*(3-2*f);return[l[0],l[1],Math.sin(u),Math.cos(u),1]}pinta(t,e,n,s){let{EQ:r,G:a}=this,o=(et,at)=>r.pon(et,at[0],at[1],at[2],at[3]);if(!e||!n){for(let[et]of Bd)o(et,this.puesto(t,et));return}let l=n.userData,c=fe[t],f=c.f,h=[f[1],-f[0]],u=(1-e.entra)*70,p=l.o,d=(et,at)=>[p[0]+f[0]*et+h[0]*at,p[1]+f[1]*et+h[1]*at],_=l.r,g=l.b/2,m=e.llega===null?-1e9:e.llega+2.6,M=e.sale,T=M-m>95,S=(et,at,ft)=>{let xt=m+et,ut=Math.min(M-at,1e8);return T?s<m+ft+8?[xt,m+ft]:e.emb?[M-at-ft+4,ut]:[1e8,1e9]:ut-xt>3?[xt,ut]:[xt,xt+Math.max(2,M-xt-3)]},w=(et,at,ft)=>{let xt=this.tarea(t,n,et),ut=this.mueve(xt,s,at[0],at[1],ft);return o(et.replace("2",""),ut),ut},b=S(1.3,6,24),x=S(1.8,6.5,22),E=S(1,4.6,25),U=S(3.5,14,18),P=e.emb?T?[M-34,M-17]:[Math.max(m+5,M-34),Math.max(m+12,M-15)]:[1e8,1e9],D=w("banda",b),z=w("carros",x);w("planta",E),w("comida",U);let R=w("gasolina",P),I=this.tarea(t,n,"tractor");if(e.emb&&s>M-9&&s<M+3){let et=M+2.55;if(s<M)o("tractor",this.mueve(I,s,M-6,1e9));else if(s<et){let at=d(2.6-u,0);r.pon("tractor",at[0],at[1],-f[0],-f[1])}else{let at=d(2.6-u,0),ft=tu(I.c,I.c.L*(1-(s-et)/.45)),xt=nu((s-et)/.45,0,1);r.pon("tractor",at[0]*(1-xt)+ft[0]*xt,at[1]*(1-xt)+ft[1]*xt,ft[2]*-1*(1-xt)-ft[2]*xt,-ft[3])}if(s>M-6&&s<et){let at=d(-2.4-u,0);r.pon("barra",at[0],at[1],f[0],f[1])}}else o("tractor",I.S);if(s>m+.9&&s<M-2)for(let[et,at]of[[2.2,0],[-l.l*.5,g+1.4],[-l.l*.5,-g-1.4],[-l.l*.3,g*.36],[-l.l*.3,-g*.36],[-l.l-1.5,1.6],[-l.l-1.5,-1.6]]){let ft=d(et,at);r.pon("cono",ft[0],ft[1],1,0)}let L=et=>Math.atan2(et[0],et[1]),X=(et,at,ft={})=>{let xt=this.o;xt.x=et[0],xt.z=et[1],xt.f=0,xt.h=-4.68,xt.g=L(at),xt.m=0,xt.s=0,xt.pose=24,xt.pose2=0,xt.mz=0,Object.assign(xt,ft),a.ponE("sen",xt,{ar:ft.ar||"#24364f",ab:"#24364f",col:"#111827",pal:ft.pal})},O=[-f[0],-f[1]],nt=s<m+1.5&&s>m-5,J=e.emb&&s>M-3&&s<M+3;if(nt){let et=e.entra>.985,at=(Math.sin(s*60*2.4)+1)/2,ft=d(8.5,0);X(ft,O,et?s<m+.5?{pose:30,pal:1}:{pose:24,pal:1}:{pose:28,pose2:29,mz:at,pal:1})}for(let et of[-1,1])if(s<m+.8&&s>m-5||J){let at=d(-l.l*.46-u,et*(g+2.2)),ft=u>.3&&u<69.7;X(at,J&&!ft?[-h[0]*et,-h[1]*et]:J?O:f,ft?{m:1,s:u*1}:{pose:31,pal:1})}if(J){let et=u>.3&&u<69.7,at=d(4.5-u,2.6);X(at,O,et?{m:1,s:u}:{})}if(D[4]===2){let et=d(-l.l*.31+1.9,-(_+7.6));X(et,[-h[0],-h[1]]);let at=s*60%14/14,ft=at<.5?at*2:2-at*2,xt=d(-l.l*.31-1.9,-(_+7+ft*1.9));X(xt,at<.5?[-h[0],-h[1]]:h,{m:1,s:ft*1.9})}if(R[4]===2){let et=[R[0]+h[0]*2.1,R[1]+h[1]*2.1];X(et,[-h[0],-h[1]],{ar:"#7a2e1f"})}}};function zd(i,t,e,n){let s=S=>(S.wrapS=S.wrapT=gi,S),r=(()=>{let S=77;return()=>(S=S*16807%2147483647)/2147483647})(),a=s(t(1024,1024,(S,w)=>{S.fillStyle="#96989a",S.fillRect(0,0,w,w);for(let b=0;b<4;b++)for(let x=0;x<4;x++){let E=142+r()*18|0;S.fillStyle=`rgb(${E},${E+1},${E})`,S.fillRect(b*256,x*256,256,256)}for(let b=0;b<26e3;b++){let x=110+r()*80|0;S.fillStyle=`rgba(${x},${x},${x},.16)`,S.fillRect(r()*w,r()*w,2.4,2.4)}for(let b=0;b<26;b++){let x=r()*w,E=r()*w,U=20+r()*90,P=S.createRadialGradient(x,E,2,x,E,U);P.addColorStop(0,`rgba(60,58,54,${.05+r()*.09})`),P.addColorStop(1,"rgba(60,58,54,0)"),S.fillStyle=P,S.fillRect(x-U,E-U,U*2,U*2)}S.strokeStyle="rgba(58,60,62,.75)",S.lineWidth=2.4;for(let b=0;b<=4;b++)S.beginPath(),S.moveTo(b*256,0),S.lineTo(b*256,w),S.moveTo(0,b*256),S.lineTo(w,b*256),S.stroke()}));a.anisotropy=8;let o=(S,w={})=>new Le({color:S,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...w}),l={piso:new Le({map:a,roughness:.93}),am:o("#e9b90c"),ne:o("#17191b",{polygonOffsetFactor:-1}),bl:o("#eef0f0"),ro:o("#c4261d"),via:o("#63676b",{polygonOffsetFactor:-1})},c=new i,f=-190,h=420;c.losa(l.piso,f,h,-210,292,0,30);let d=(S,w,b,x,E=.012)=>{let U=b[0]-w[0],P=b[1]-w[1],D=Math.hypot(U,P)||1,z=-P/D*x/2,R=U/D*x/2,I=[[w[0]+z,w[1]+R],[b[0]+z,b[1]+R],[b[0]-z,b[1]-R],[w[0]-z,w[1]-R]],L=new ke,X=[0,1,2,0,2,3].flatMap(O=>[I[O][0],E,I[O][1]]);L.setAttribute("position",new ce(X,3)),L.setAttribute("normal",new ce([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),L.setAttribute("uv",new ce(new Float32Array(12),2)),c.pon(S,L)},_=(S,w,b,x,E)=>{for(let U=0;U<w.length-(x?0:1);U++)d(S,w[U],w[(U+1)%w.length],b,E)},g=(S,w,b,x,E,U)=>{let P=Math.hypot(b[0]-w[0],b[1]-w[1]);for(let D=0;D<P;D+=E+U){let z=Math.min(P,D+E),R=I=>[w[0]+(b[0]-w[0])*I/P,w[1]+(b[1]-w[1])*I/P];d(S,R(D),R(z),x)}};for(let S in fe){let w=fe[S],b=w.f,x=[b[1],-b[0]],E=2.15,U=[w.D[0]-x[0]*E+b[0]*5,w.D[1]-x[1]*E+b[1]*5],P=(O,nt)=>[U[0]+b[0]*O+x[0]*nt,U[1]+b[1]*O+x[1]*nt];d(l.ne,P(1,0),P(-105,0),.55,.008),d(l.am,P(1,0),P(-105,0),.22,.014);for(let[O,nt]of[[-5.1,1.7],[-7.1,1.7]])d(l.ne,P(O,-nt-.1),P(O,nt+.1),.62,.009),d(l.bl,P(O,-nt),P(O,nt),.36,.015);let D=[[6,-5],[6,5],[-3,8.5],[-13,20.5],[-31,33],[-44,33],[-44,13],[-66,11],[-66,-11],[-44,-13],[-44,-33],[-31,-33],[-13,-20.5],[-3,-8.5]].map(O=>P(...O));for(let O=0;O<D.length;O++)d(l.bl,D[O],D[(O+1)%D.length],.34,.009),d(l.ro,D[O],D[(O+1)%D.length],.18,.014);let z=t(256,160,(O,nt,J)=>{O.fillStyle="#17191b",O.fillRect(0,0,nt,J),O.fillStyle="#f2c118",O.font="800 128px system-ui,sans-serif",O.textAlign="center",O.textBaseline="middle",O.fillText(S,nt/2,J/2+6)}),R=new ae(new Xn(4.6,2.9),new Le({map:z,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));R.rotation.set(-Math.PI/2,0,Math.atan2(b[0],b[1])+Math.PI,"YXZ"),R.rotation.set(-Math.PI/2,Math.atan2(-b[0],-b[1])+Math.PI,0,"YXZ");let I=P(-68,4.2);R.position.set(I[0],.016,I[1]),R.receiveShadow=!0,n.add(R);let L=iu[S],X=(O,nt)=>[L[0]+L[2]*O+L[4]*nt,L[1]+L[3]*O+L[5]*nt];_(l.bl,[X(-2.4,6),X(20.6,6),X(20.6,-9.6),X(-2.4,-9.6)],.14,1);for(let O of[2,5.6,9.2,12.9,16.5])d(l.bl,X(O,6),X(O,-9.6),.1)}for(let S of[-1,1]){let w=S*17.4;d(l.via,[3,w],[225,w],4.6,.006);for(let b of[-2.3,2.3])d(l.bl,[3,w+b],[225,w+b],.14);g(l.bl,[3,w],[225,w],.12,2,3)}for(let S of[-128,132])d(l.ne,[f,S],[h,S],.6,.008),d(l.am,[f,S],[h,S],.24,.014);c.a(n);for(let S of n.children)S.receiveShadow=!0;{let S=new i,w=new Le({roughness:.85,map:s(t(256,128,(P,D,z)=>{P.fillStyle="#a5a8a9",P.fillRect(0,0,D,z);for(let R=0;R<1800;R++){let I=140+r()*50|0;P.fillStyle=`rgba(${I},${I},${I},.25)`,P.fillRect(r()*D,r()*z,2,2)}P.fillStyle="rgba(70,74,77,.5)";for(let R=0;R<D;R+=64)P.fillRect(R,0,1.6,z);P.fillRect(0,z*.5,D,1.6)}))}),b=new Le({roughness:.55,metalness:.3,map:s(t(64,128,(P,D,z)=>{for(let R=0;R<z;R+=8)P.fillStyle="#c3c8cb",P.fillRect(0,R,D,8),P.fillStyle="#8e9598",P.fillRect(0,R+6,D,2)}))}),x=o("#e2a90f"),E=new Le({color:"#7e8689",metalness:.5,roughness:.45}),U=(P,D,z,R,I,L,X,O)=>{let nt=new Oe(z-D,I-R,X-L);nt.translate((D+z)/2,(R+I)/2,(L+X)/2);let J=nt.attributes.position,et=nt.attributes.normal,at=nt.attributes.uv;for(let ft=0;ft<J.count;ft++)at.setXY(ft,(Math.abs(et.getX(ft))>.5?J.getZ(ft):J.getX(ft))/O,J.getY(ft)/O);S.pon(P,nt)};U(w,1,150,0,4.7-.5,-12.6,12.6,8);for(let P of[-1,1])for(let D=0,z=5;z<144;z+=9.2,D++){let R=(I,L)=>P<0?[-L,-I]:[I,L];if(D%3!==2){U(b,z,z+4.2,0,3.5,...R(12.6,12.68),2),U(E,z-.12,z,0,3.62,...R(12.6,12.75),2),U(E,z+4.2,z+4.32,0,3.62,...R(12.6,12.75),2),U(E,z-.12,z+4.32,3.5,3.64,...R(12.6,12.75),2);for(let I of[-.5,4.7]){let L=new pn(.09,.09,1.05,8);L.translate(z+I,.52,P*13.5),S.pon(x,L)}}else U(e.oscuro,z,z+1,0,2.15,...R(12.6,12.66),2),U(e.vidrio,z+1.8,z+4.4,1.2,2.3,...R(12.6,12.66),2),U(e.oscuro,z+1.75,z+4.45,1.15,2.35,...R(12.58,12.62),2);U(e.lampara,z+1.2,z+2.8,3.86,3.94,...R(12.6,12.95),2)}for(let P of[-1,1])for(let D of[3.98,4.1]){let z=new pn(.05,.05,146,6);z.rotateZ(Math.PI/2),z.translate(150/2,D,P*12.8),S.pon(E,z)}for(let P=4;P<150;P+=9.2)for(let D of[-1,1])S.cil(e.col,P-1.9,D*13.9,.3,0,4.7-.5,12);S.a(n)}let m=new dn({color:"#fff6df",toneMapped:!1}),M=new i,T=new Le({color:"#9aa1a5",metalness:.5,roughness:.5});for(let[S,w]of[[18,-32],[72,-33],[62,31],[-14,-14.5],[160,-34],[160,34]]){let b=new pn(.16,.34,24,10);b.translate(S,12,w),M.pon(T,b),M.caja(T,S-1.7,S+1.7,23.6,23.9,w-.25,w+.25);for(let x=-1;x<=1;x++)for(let E of[-1,1])M.caja(m,S+x*1.1-.35,S+x*1.1+.35,23.9,24.4,w+E*.3-.08,w+E*.3+.08);M.cil(l.am,S,w,.62,0,.9,12)}return M.a(n),{foco:m}}var li=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ui(n);return s.colorSpace=Ke,s.anisotropy=4,s},Rs=i=>(i.wrapS=i.wrapT=gi,i),un=(()=>{let i=11;return()=>(i=i*16807%2147483647)/2147483647})();function k1(){let i=Rs(li(512,512,(l,c)=>{l.fillStyle="#b5b0a2",l.fillRect(0,0,c,c);for(let f=0;f<4;f++)for(let h=0;h<4;h++){let u=212+un()*9|0;l.fillStyle=`rgb(${u},${u-4},${u-15})`,l.fillRect(f*128+1,h*128+1,126,126)}for(let f=0;f<5200;f++){let h=un()>.5?245:165;l.fillStyle=`rgba(${h},${h-3},${h-12},.22)`,l.fillRect(un()*c,un()*c,1.6,1.6)}})),t=[[64,64],[320,192],[192,448]],e=Rs(li(512,512,(l,c)=>{l.fillStyle="#63625f",l.fillRect(0,0,c,c);for(let f=0;f<4;f++)for(let h=0;h<4;h++){let u=92+un()*9|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*128+3,h*128+3,122,122)}l.strokeStyle="#8b8a86",l.lineWidth=2;for(let f=0;f<=4;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,c),l.moveTo(0,f*128),l.lineTo(c,f*128),l.stroke();for(let[f,h]of t)l.fillStyle="#d8d6d0",l.beginPath(),l.arc(f,h,17,0,7),l.fill()})),n=Rs(li(512,512,(l,c)=>{l.fillStyle="#2b2a28",l.fillRect(0,0,c,c);for(let[f,h]of t){let u=l.createRadialGradient(f,h,8,f,h,44);u.addColorStop(0,"rgba(255,240,214,.55)"),u.addColorStop(1,"rgba(255,240,214,0)"),l.fillStyle=u,l.fillRect(f-44,h-44,88,88),l.fillStyle="#fff6e6",l.beginPath(),l.arc(f,h,14,0,7),l.fill()}})),s=Rs(li(256,256,(l,c)=>{l.fillStyle="#c9a566",l.fillRect(0,0,c,c);for(let f=0;f<420;f++)l.fillStyle=un()>.5?"rgba(238,208,150,.25)":"rgba(140,102,48,.2)",l.fillRect(un()*c,un()*c,1.5,20+un()*60);l.strokeStyle="#7d5f30",l.lineWidth=4;for(let f=0;f<=2;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,c),l.moveTo(0,f*128),l.lineTo(c,f*128),l.stroke()})),r=Rs(li(256,256,(l,c)=>{for(let f=0;f<4;f++)for(let h=0;h<4;h++){let u=((f+h)%2?88:118)+un()*10|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*64,h*64,64,64)}for(let f=0;f<2600;f++){let h=70+un()*80|0;l.fillStyle=`rgba(${h},${h},${h},.3)`,l.fillRect(un()*c,un()*c,2,2)}})),a=Rs(li(128,128,(l,c)=>{l.fillStyle="#a3a39e",l.fillRect(0,0,c,c);for(let f=0;f<2600;f++){let h=110+un()*110|0;l.fillStyle=`rgba(${h},${h},${h-4},.4)`,l.fillRect(un()*c,un()*c,1.4,1.4)}})),o=Rs(li(256,256,(l,c)=>{l.fillStyle="#74797e",l.fillRect(0,0,c,c);for(let f=0;f<2600;f++){let h=95+un()*50|0;l.fillStyle=`rgba(${h},${h},${h},.35)`,l.fillRect(un()*c,un()*c,2,2)}l.strokeStyle="#666b70",l.lineWidth=2,l.strokeRect(0,0,c,c)}));return{piso:i,cielo:e,luz:n,concreto:o,veta:s,tapete:r,grano:a}}function su(i,t,e="#fff",n=256,s=128,r){return li(n,s,a=>{a.fillStyle=t,a.fillRect(0,0,n,s),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let o=s*(r?.5:.7);a.font=`800 ${o}px system-ui,sans-serif`;let l=a.measureText(i).width;if(l>n*.9&&(o*=n*.9/l,a.font=`800 ${o}px system-ui,sans-serif`),a.fillText(i,n/2,s*(r?.36:.53)),r){let c=s*.22;a.font=`600 ${c}px system-ui,sans-serif`;let f=a.measureText(r).width;f>n*.92&&(c*=n*.92/f,a.font=`600 ${c}px system-ui,sans-serif`),a.fillText(r,n/2,s*.76)}})}var Gi=class{constructor(){this.m=new Map}pon(t,e){e.index&&(e=e.toNonIndexed());for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e)}caja(t,e,n,s,r,a,o){this.muros&&r>.32&&s<1.7&&this.muros.push([Math.min(e,n),Math.max(e,n),Math.min(a,o),Math.max(a,o),s+this.y,r+this.y]);let l=new Oe(Math.abs(n-e),Math.abs(r-s),Math.abs(o-a));l.translate((e+n)/2,(s+r)/2,(a+o)/2),this.pon(t,l)}losa(t,e,n,s,r,a,o=3.6,l){let c=new ke,f=l?-1:1,h=[[e,s],[e,r],[n,r],[e,s],[n,r],[n,s]];l&&h.reverse(),c.setAttribute("position",new ce(h.flatMap(u=>[u[0],a,u[1]]),3)),c.setAttribute("normal",new ce(h.flatMap(()=>[0,f,0]),3)),c.setAttribute("uv",new ce(h.flatMap(u=>[u[0]/o,u[1]/o]),2)),this.pon(t,c)}cil(t,e,n,s,r,a,o=14){this.muros&&this.muros.push([e-s,e+s,n-s,n+s,r+this.y,a+this.y]);let l=new pn(s,s,a-r,o);l.translate(e,(r+a)/2,n),this.pon(t,l)}a(t){for(let[e,n]of this.m){let s=new ae(ns(n),e);s.matrixAutoUpdate=!1,e.transparent&&(s.renderOrder=2),t.add(s)}return t}};function kd(i){let t=new fs,e=k1(),n=(W,tt={})=>new Le({color:W,roughness:.7,metalness:0,...tt}),s=new _r(i);t.environment=s.fromScene(new Jl,.04).texture,t.environmentIntensity=.45,s.dispose();let r={piso:n("#c4c2ba",{map:e.piso,roughness:.16,metalness:.05}),cielo:n("#ffffff",{map:e.cielo,emissive:"#ffffff",emissiveMap:e.luz,emissiveIntensity:.9,roughness:.5}),losa:n("#79828b"),muro:n("#d2d0c8"),tapa:n("#7f8b97"),aluminio:n("#8e99a3",{metalness:.7,roughness:.35}),oscuro:n("#30363c",{metalness:.4,roughness:.5}),col:n("#ffffff",{map:e.grano,roughness:.7}),base:n("#e4e3de",{roughness:.4}),veta:n("#ffffff",{map:e.veta,emissive:"#c9a566",emissiveIntensity:.16,roughness:.55}),lampara:new dn({color:"#fff3dc",toneMapped:!1}),tapete:n("#ffffff",{map:e.tapete,roughness:.95}),silla:n("#23282e",{roughness:.55}),madera:n("#33465f",{roughness:.4}),vidrio:new Le({color:"#b9d8e6",transparent:!0,opacity:.17,roughness:.06,metalness:.1,depthWrite:!1,side:je}),vsala:new Le({color:"#d7eaf2",transparent:!0,opacity:.26,roughness:.08,depthWrite:!1,side:je}),concreto:n("#ffffff",{map:e.concreto,roughness:.95}),raya:n("#e8c21b",{roughness:.8}),puente:n("#d5dade",{metalness:.25,roughness:.5}),alfombra:n("#46525e",{roughness:.95}),local:n("#5a5048",{emissive:"#ffd9a0",emissiveIntensity:.22}),goma:n("#1c1f23",{roughness:.9}),avion:n("#f4f6f8",{roughness:.3,metalness:.1}),motor:n("#c9ced3",{metalness:.6,roughness:.3}),bus:n("#f2f4f6",{roughness:.35})},a=new xa("#fff4e2",2);a.position.set(40,90,60),t.add(a,a.target),a.target.position.set(75,0,0);let o=new da("#dfeefb","#8d8a85",1.1);t.add(o);let l=new $e,c=new $e,f=new $e,h=new $e,u=new $e;t.add(l,c,f,h,u),c.position.y=4.7,f.position.y=4.7+4;let p=zd(Gi,li,r,l),d=Od(Gi,li,r,l,t),_=3.1,g=[],m=W=>Object.assign(new Gi,{muros:g,y:W});{let W=m(4.7),tt=_;W.caja(r.losa,0,150,-.5,-.02,-14.3,14.3),W.losa(r.piso,0,150,-14.3,14.3,0),W.losa(r.cielo,0,150,-14.3,14.3,tt,4.8,!0),b(W,r,tt);let ht=(C,N,F,K)=>{W.caja(r.muro,C,N,0,tt-.04,F,K),W.losa(r.tapa,C,N,F,K,tt-.02)};ht(36.1,48.2,-9.6,-1.8),ht(36.1,48.2,3.2,10),ht(39.2,48.2,-1.8,3.2),ht(53.5,92,-8,8.3),ht(131,150,-7.7,8.5);for(let[C,N,F,K]of[[92,-5.3,124,-5.3],[92,7.1,124,7.1],[124,-5.3,124,7.1]])W.caja(r.vsala,C-.05,F+.05,0,tt,N-.05,K+.05);W.losa(r.alfombra,92.2,123.8,-5.1,6.9,.02),S(W,97,117,4.8,0,-3.2,1.3);for(let C of[-9.4,9.1]){W.caja(r.goma,93,121,0,.05,C-.6,C+.6);for(let N of[-.75,.75])W.caja(r.vsala,93,121,.05,.95,C+N-.02,C+N+.02),W.caja(r.oscuro,92.6,121.4,.93,1.02,C+N-.05,C+N+.05)}let q=(C,N,F,K)=>{W.caja(r.vsala,C,N,.05,tt-.05,F,K),W.caja(r.aluminio,C,N,0,.12,F-.03,K+.03),W.caja(r.aluminio,C,N,tt-.15,tt,F-.03,K+.03)};q(3.2,35,-9.65,-9.55),q(3.2,35,9.95,10.05);let[G,Y]=Sr.A,[Z,y]=Sr.B,v=Sr.x;for(let[C,N]of[[-9.6,Z],[y,G],[Y,10]])q(3.15,3.25,C,N);for(let C of[Z,y,G,Y])q(3.2,v,C-.05,C+.05);for(let[C,N]of[Sr.A,Sr.B])W.caja(r.oscuro,3.2,v+.12,2.42,2.5,C,N);for(let C=6;C<35;C+=3.2)for(let N of[-9.6,10])W.caja(r.aluminio,C-.04,C+.04,0,tt,N-.05,N+.05);w(W,r,tt,1),x(W,r,tt),E(W,r,Be.P);for(let C of[-2.9,3.1])W.caja(r.madera,5.4,6.1,0,1.05,C-.75,C+.75);S(W,31.6,22.6,.4,4,0,1.1),S(W,31.6,22.6,1.7,4,0,1.1,1),W.a(c)}let M=4.4,T={...r};for(let W of["losa","piso","muro","tapa","local","alfombra","tapete"])T[W]=r[W].clone();{let W=T,tt=m(4.7+4),ht=M,q=3,G=[[22,150,-14.3,14.3],[0,22,-14.3,-1.2]];for(let[C,N,F,K]of G)if(C===22){tt.caja(W.losa,31.8,N,-.5,-.02,F,K),tt.losa(W.piso,31.8,N,F,K,0);for(let st of[[F,-.3],[2.4,K]])tt.caja(W.losa,22,31.8,-.5,-.02,st[0],st[1]),tt.losa(W.piso,22,31.8,st[0],st[1],0)}else tt.caja(W.losa,C,N,-.5,-.02,F,K),tt.losa(W.piso,C,N,F,K,0);tt.losa(W.cielo,0,150,-14.3,14.3,ht,4.8,!0),b(tt,W,ht);let Y=(C,N,F,K,st=q)=>{tt.caja(W.vsala,C,N,.05,st,F,K),tt.caja(W.aluminio,C,N,0,.1,F-.03,K+.03),tt.caja(W.aluminio,C,N,st-.08,st+.04,F-.03,K+.03)},Z=(C,N,F,K=[])=>{let st=C;for(let[it,lt]of[...K].sort((vt,At)=>vt[0]-At[0]))Y(st,it-lt/2,F-.05,F+.05),st=it+lt/2;Y(st,N,F-.05,F+.05)},y=(C,N,F,K=[])=>{let st=N;for(let[it,lt]of[...K].sort((vt,At)=>vt[0]-At[0]))Y(C-.05,C+.05,st,it-lt/2),st=it+lt/2;Y(C-.05,C+.05,st,F)};Y(0,22,-1.25,-1.15,1.1),Y(21.95,22.05,2.4,14.3,1.1),Y(22,31.8,-.35,-.25,1.1),Y(22,33.8,2.35,2.45),Y(21.95,22.05,-1.2,2.4,1.1),Z(0,39.7,-1.6,[[Ne.A17.x,2.2]]),y(33.8,-14.3,-1.6,[[Ne.A16.z,2.2],[Ln.A15.z,1.8],[Ln.A14.z,1.8]]),Z(33.8,39.7,2.4,[[Ne.A22.x,2.2]]),y(33.8,2.4,5.8,[[Ne.A23.z,2.8]]),Z(33.8,88.6,-5.9,[[Ne.A13.x,2.4],[Ne.A10.x,2.4]]),y(88.6,-14.3,-5.9,[[Ln.A7.z,1.8],[Ln.A8.z,1.8]]),Z(88.6,143,-6.8,[[Tn.A1.x,2.4]]),y(143,-14.3,-6.8),Z(33.8,97,5.8,[[Tn.A24.x,2.4],[Tn.A20.x,2.4],[Tn.A28.x,2.4]]),y(62,5.8,14.3),y(97,5.8,14.3);let v=(C,N,F,K,st=W.muro,it=q)=>{tt.caja(st,C,N,0,it-.02,F,K),tt.losa(W.tapa,C,N,F,K,it)};v(39.7,91.8,-3.6,2.4),v(100.5,121,-.6,8.6,W.local),v(123,144,-.6,8.6,W.local);for(let[C,N]of[[101,120.5],[123.5,143.5]])for(let F of[-.66,8.66])tt.caja(W.aluminio,C,N,2.4,2.9,F-.04,F+.04);w(tt,W,ht,0),x(tt,W,ht);for(let C in Be)if(C!=="P"){E(tt,W,Be[C]);let N=Be[C],F=fe[C].s;for(let K of[-1.9,1.9])tt.caja(W.madera,N.g+K-.6,N.g+K+.6,0,1.04,F*11.6-.3,F*11.6+.3),tt.caja(W.muro,N.g+K-.66,N.g+K+.66,1.04,1.1,F*11.6-.36,F*11.6+.36),tt.caja(W.oscuro,N.g+K-.22,N.g+K+.22,1.12,1.42,F*11.6-.02,F*11.6+.02);tt.caja(W.oscuro,N.g-1.2,N.g+1.2,2.55,2.62,F*11.6-.05,F*11.6+.05)}tt.a(f)}function S(W,tt,ht,q,G,Y,Z,y){let v=Math.round(Math.abs(Y-G)/.18),C=y?r.tapa:r.goma;for(let K=0;K<v;K++){let st=tt+(ht-tt)*K/v,it=tt+(ht-tt)*(K+1)/v,lt=G+(Y-G)*(K+.5)/v;W.caja(C,st,it,lt-.3,lt,q-Z/2,q+Z/2)}let N=Math.hypot(ht-tt,Y-G),F=Math.atan2(Y-G,ht-tt);for(let K of[-1,1]){let st=new Oe(N,.9,.05);st.rotateZ(F),st.translate((tt+ht)/2,(G+Y)/2+.4,q+K*(Z/2+.04)),W.pon(y?r.vsala:r.aluminio,st)}}function w(W,tt,ht,q){let G=Object.values(fe).filter(y=>q||y.r);for(let y of[-1,1]){let v=0;for(let C of G.filter(N=>N.s===y).sort((N,F)=>N.x-F.x))Y(v,C.x-1.3,y),v=C.x+1.3,W.caja(tt.aluminio,C.x-1.35,C.x+1.35,2.5,2.62,y*14.3-.08,y*14.3+.08);Y(v,150,y)}function Y(y,v,C){W.caja(tt.vidrio,y,v,.1,ht,C*14.3-.03,C*14.3+.03);for(let N=Math.ceil(y/1.9)*1.9;N<v;N+=1.9)W.caja(tt.aluminio,N-.035,N+.035,0,ht,C*14.3-.06,C*14.3+.06);for(let N of[.08,1.1,...ht>4?[1.95,2.8,3.65]:[2.1],ht-.06])W.caja(tt.aluminio,y,v,N-.035,N+.035,C*14.3-.05,C*14.3+.05)}let Z=q?[[-14.3,-1.3],[1.3,14.3]]:[[-14.3,14.3]];for(let[y,v]of Z){W.caja(tt.vidrio,-.03,.03,.1,ht,y,v);for(let C=y;C<=v;C+=1.9)W.caja(tt.aluminio,-.06,.06,0,ht,C-.035,C+.035);W.caja(tt.aluminio,-.05,.05,1.07,1.13,y,v)}}function b(W,tt,ht){for(let q=8.9;q<150;q+=8.9){W.losa(tt.veta,q-.6,q+.6,-14.3,14.3,ht-.015,1.2,!0);for(let G=-14.3+1.6;G<14.3-1.6;G+=2.6)W.losa(tt.lampara,q+.18,q+.42,G,G+1.25,ht-.03,1,!0)}}function x(W,tt,ht){let q=14.3-.65;for(let G=8.9;G<150;G+=8.9)for(let Y of[-1,1])if(!Object.values(fe).some(Z=>Z.s===Y&&Math.abs(Z.x-G)<1.75)){W.cil(tt.col,G,Y*q,.36,1.1,ht,16),W.cil(tt.base,G,Y*q,.39,0,1.1,16);for(let Z=1.75;Z<ht-.3;Z+=1.15)for(let y of[-1,1]){let N=new pn(.03,.03,Math.hypot(1.5,.6),6);N.rotateZ(Math.PI/2),N.rotateY(-Math.atan2(Y*.6,y*1.5)),N.translate(G+y*1.5/2,Z,Y*(q+.6/2)),W.pon(tt.aluminio,N)}}}function E(W,tt,ht){for(let q of ht.bl)W.losa(tt.tapete,q.x0-1.1,q.x1+1.1,q.z0-.7,q.z1+.7,.012,2.4);for(let q of ht.bl)for(let G=q.x0;G<=q.x1+.01;G+=br){W.caja(tt.aluminio,G-.04,G+.04,.3,.38,q.z0-.3,q.z1+.3);for(let Y=q.z0;Y<=q.z1+.01;Y+=.62)for(let Z of[-1,1]){W.caja(tt.silla,G+Z*.17,G+Z*.63,.4,.46,Y-.26,Y+.26);let y=new Oe(.05,.5,.52);y.rotateZ(Z*.16),y.translate(G+Z*.12,.7,Y),W.pon(tt.silla,y)}for(let Y of[q.z0,(q.z0+q.z1)/2,q.z1])W.caja(tt.aluminio,G-.35,G+.35,0,.05,Y-.04,Y+.04),W.caja(tt.aluminio,G-.03,G+.03,0,.35,Y-.03,Y+.03)}}let U=new $e;t.add(U);let P={};function D(W,tt,ht,q,G,Y=.12,Z=0){let y=q[0]-ht[0],v=q[2]-ht[2],C=Math.hypot(y,v)||1,N=-v/C*G,F=y/C*G,K=[[ht,1],[ht,-1],[q,-1],[q,1]].map(([st,it])=>[st[0]+N*it,st[1]+Z,st[2]+F*it]);z(W,tt,K,Y)}function z(W,tt,ht,q){let G=[],Y=(v,C,N,F)=>G.push(...v,...C,...N,...v,...N,...F),Z=ht.map(v=>[v[0],v[1]-q,v[2]]);Y(ht[3],ht[2],ht[1],ht[0]),Y(Z[0],Z[1],Z[2],Z[3]);for(let v=0;v<4;v++){let C=(v+1)%4;Y(ht[v],ht[C],Z[C],Z[v])}let y=new ke;y.setAttribute("position",new ce(G,3)),y.setAttribute("uv",new ce(new Float32Array(G.length/3*2),2)),y.computeVertexNormals(),W.pon(tt,y)}function R(W,tt,ht,q,G){let Y=ht[0]-tt[0],Z=ht[2]-tt[2],y=Math.hypot(Y,Z)||1,v=-Z/y*q,C=Y/y*q;for(let N of[-1,1]){let F=[tt[0]+v*N,tt[1],tt[2]+C*N],K=[ht[0]+v*N,ht[1],ht[2]+C*N],st=new ke,it=[F,K,[K[0],K[1]+G,K[2]],F,[K[0],K[1]+G,K[2]],[F[0],F[1]+G,F[2]]];st.setAttribute("position",new ce(it.flat(),3)),st.setAttribute("uv",new ce(new Float32Array(12),2)),st.computeVertexNormals(),W.pon(r.vidrio,st);let lt=Math.max(1,Math.round(y/2.4));for(let vt=0;vt<=lt;vt++){let At=vt/lt,k=F[0]+(K[0]-F[0])*At,pt=F[1]+(K[1]-F[1])*At,Mt=F[2]+(K[2]-F[2])*At;W.caja(r.aluminio,k-.04,k+.04,pt,pt+G,Mt-.04,Mt+.04)}for(let vt of[1,G]){let At=new Oe(.05,.05,Math.hypot(y,ht[1]-tt[1]));At.rotateX(-Math.atan2(ht[1]-tt[1],y)),At.rotateY(Math.atan2(Y,Z)),At.translate((F[0]+K[0])/2,(F[1]+K[1])/2+vt,(F[2]+K[2])/2),W.pon(r.aluminio,At)}}}function I(W){for(let G of[...h.children])G.geometry.dispose(),h.remove(G);let tt=new Gi,ht=4.7+4+W,q=4.7+(4+W)/2;for(let G in fe){let Y=fe[G];if(!Y.r)continue;let Z=Y.r,y=Y.s,v=Y.x+Z*2.2,C=v+Z*ai,N=C+Z*2;for(let[F]of[[4.7],[ht]]){tt.caja(r.alfombra,Y.x-2.1,Y.x+2.1,F-.2,F+.01,y*14.3,y*18.7),tt.caja(r.vidrio,Y.x-Z*2.1,Y.x-Z*2.05,F,F+2.6,y*14.3,y*18.7),F!==4.7&&tt.caja(r.vidrio,Y.x-2.1,Y.x+2.1,F,F+2.6,y*18.65,y*18.7);for(let K of[[-2.1,18.7],[2.1,18.7]])tt.caja(r.aluminio,Y.x+K[0]-.06,Y.x+K[0]+.06,F,F+2.6,y*K[1]-.06,y*K[1]+.06)}for(let[F,K,st]of[[17.6,ht,q],[15.5,4.7,q]]){let it=[v-Z*.1,K,y*F],lt=[C,st,y*F];D(tt,r.alfombra,it,lt,.98,.18),R(tt,it,lt,.98,2.3)}tt.caja(r.alfombra,C,N,q-.18,q,y*14.5,y*18.6),tt.caja(r.vidrio,N-.05,N,q,q+2.3,y*14.5,y*18.6);for(let F of[C,(v+C)/2])tt.cil(r.aluminio,F,y*16.55,.16,0,F===C?q-.18:4.7+(q-4.7)/2-.2,8)}tt.a(h)}{let W=new Gi;for(let tt in fe){let ht=fe[tt],q=[ht.s?[ht.x,4.7,ht.s*(ht.r?18.7:14.3)]:[0,4.7,0]];ht.fijo.forEach((st,it)=>q.push([st[0],4.7-(it===ht.fijo.length-1?.5:.2),st[1]]));for(let st=1;st<q.length;st++){D(W,r.alfombra,q[st-1],q[st],1.25,.35),R(W,q[st-1],q[st],1.25,2.5);let it=q[st];W.cil(r.aluminio,it[0],it[2],.28,0,it[1]-.3,10)}let G=q[q.length-1];W.cil(r.puente,G[0],G[2],1.9,G[1]-.35,G[1],20);let[Y,Z]=ht.esc,y=22;for(let st=0;st<y;st++){let it=.25+1.25*(st+.5)/y,lt=(4.7-.6)*(1-(st+.5)/y),vt=new Oe(1.3,.06,.34);vt.rotateY(Math.atan2(Y,Z)),vt.translate(G[0]+Y*it,lt,G[2]+Z*it),W.pon(r.aluminio,vt)}let v=new $e,C=new Gi;C.caja(r.puente,-1.35,1.35,-.3,0,0,1),C.caja(r.vidrio,-1.35,-1.3,0,2.3,0,1),C.caja(r.vidrio,1.3,1.35,0,2.3,0,1);for(let st of[0,.33,.66,1])for(let it of[-1.32,1.32])C.caja(r.aluminio,it-.05,it+.05,0,2.35,st-.012,st+.012);C.a(v);let N=new ae(new pn(1.9,1.9,.3,18),r.puente),F=new ae(new pn(.22,.3,1,8),r.aluminio),K=new an;U.add(v,N,F,K),P[tt]={t:v,cab:N,pata:F,rue:K,E:G,k:-1}}W.a(U)}function L(W,tt,ht){let q=P[W],G=fe[W],Y=tt+(ht?10:0);if(q.key===Y)return;q.key=Y;let Z=4.7+(ht?-.1:-1.25),y=q.E,v=.35+.65*tt,C=[y[0]+(G.D[0]-y[0])*v,y[1]+(Z-y[1])*tt,y[2]+(G.D[1]-y[2])*v],N=C[0]-y[0],F=C[2]-y[2],K=Math.hypot(N,F);q.B=C,q.k=tt,q.t.position.set(...y),q.t.rotation.set(-Math.atan2(C[1]-y[1],K),Math.atan2(N,F),0,"YXZ"),q.t.scale.z=Math.hypot(K,C[1]-y[1]);let st=[G.f[1],-G.f[0]];q.cab.position.set(C[0]+st[0]*2.62,C[1]-.17,C[2]+st[1]*2.62),d.ponTunel(W,y,C,G.f),q.cab.rotation.y=Math.atan2(N,F);let it=[y[0]+N*.72,y[2]+F*.72],lt=y[1]+(C[1]-y[1])*.72;q.pata.position.set(it[0],lt/2,it[1]),q.pata.scale.y=lt-.4,q.rue.position.set(it[0],.45,it[1]),q.rue.rotation.y=Math.atan2(N,F)}let X={},O=(W,tt,ht,q=.025)=>{let G=ht.map(([Z,y,v,C])=>{let N=new Xn(y-Z,C-v);return N.rotateX(-Math.PI/2),N.translate((Z+y)/2,q,(v+C)/2),N}),Y=new ae(ns(G),new dn({toneMapped:!1,color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}));Y.visible=!1,Y.renderOrder=1,W.add(Y),X[tt]=Y};for(let W in Oa)O(c,W,Oa[W]);for(let W in Be)W!=="P"&&O(f,"S"+W,[Be[W].r]);let nt={};function J(W,tt,ht,q,G){let Y=new $e,Z=W===c?2.2:2.6,y=Math.min(1.05,ht.a/2-.15),v=ht.a/2-y,C=new Gi;for(let st of[-1,1])v>.2&&!q&&C.caja(r.vsala,st*y,st*ht.a/2,.05,Z,-.04,.04),C.caja(r.aluminio,st*y-.06,st*y+.06,0,Z,-.08,.08);C.caja(r.aluminio,-ht.a/2,ht.a/2,Z,Z+.1,-.08,.08),C.a(Y);let N=new ae(new Oe(y*2+.1,.12,.2),new dn({toneMapped:!1,color:"#888"}));N.position.y=Z+.16,Y.add(N);let F=[-1,1].map(st=>{let it=new $e;it.position.x=st*y;let lt=new ae(new Oe(y-.03,Z-.1,.05),new Le({color:"#cfe6ee",transparent:!0,opacity:.42,roughness:.08,depthWrite:!1}));lt.position.set(-st*(y-.03)/2,Z/2,0),lt.renderOrder=2;let vt=new ae(new Oe(.05,.9,.14),r.oscuro);vt.position.set(-st*(y-.18),1.1,0);let At=new ae(new Oe(y-.03,.12,.07),r.aluminio);return At.position.set(-st*(y-.03)/2,.08,0),it.add(lt,vt,At),Y.add(it),{e:it,s:st,h:lt}});if(!G){let st=W===c?.44:.55,it=su(tt,"#1b2430"),lt=new ae(new Xn(st*2,st),new dn({toneMapped:!1,map:it}));lt.position.set(0,Z+.27+st/2,.03);let vt=lt.clone();vt.rotation.y=Math.PI,vt.position.z=-.03,Y.add(lt,vt)}Y.position.set(ht.x,0,ht.z),ht.e==="x"&&(Y.rotation.y=Math.PI/2),W.add(Y);let K=new ae(new Oe(ht.a,3.4,1.4),new dn({toneMapped:!1,visible:!1}));K.position.y=1.7,K.userData.puerta=tt,Y.add(K),nt[tt]={g:Y,hojas:F,tira:N,caja:K,ab:0,quiere:0,G:W}}for(let W in Qe)J(c,W,Qe[W]);for(let W in Ne)J(f,W,Ne[W],1);for(let W in Tn)J(f,W,Tn[W],1);for(let W in Ln)J(f,W,Ln[W],1);for(let W in sn)J(c,W,sn[W],1,1);function et(W){let tt=!1;for(let ht in nt){let q=nt[ht];if(q.ab!==q.quiere){let G=q.quiere-q.ab;q.ab=Math.abs(G)<.02?q.quiere:q.ab+Math.sign(G)*Math.min(Math.abs(G),W*1.6),tt=!0;for(let Y of q.hojas)Y.e.rotation.y=Y.s*-1.45*q.ab}}return tt}let at={},ft=W=>W[0]==="B"?"#1457b8":"#e8710a";function xt(W,tt,ht,q,G,Y,Z=2.4,y=1.2){let v=new ae(new Xn(Z,y),new dn({toneMapped:!1}));v.position.set(ht,q,G),v.rotation.y=Y,tt.add(v);let C=new ae(v.geometry,v.material);C.position.set(ht-Math.sin(Y)*.03,q,G-Math.cos(Y)*.03),C.rotation.y=Y+Math.PI,tt.add(C),(at[W]=at[W]||{l:[],t:null}).l.push(v)}for(let W in Be)if(W!=="P"){let tt=fe[W].s;xt(W,f,Be[W].g,3.25,tt*11.6,tt<0?0:Math.PI)}xt("PA",c,5.2,2.74,sn.PA.z,Math.PI/2,1.5,.5),xt("PB",c,5.2,2.74,sn.PB.z,Math.PI/2,1.5,.5),xt("P",c,20.5,2.6,.4,Math.PI/2,2,.8);function ut(W,tt,ht){let q=at[W];if(!q||q.t===tt)return;q.t=tt;let G=su(tt||"—",ht||(tt?tt.includes("/")?"#4b5563":ft(tt):"#4b5563"),"#fff",256,128);for(let Y of q.l)Y.material.map?.dispose(),Y.material.map=G,Y.material.needsUpdate=!0}for(let[W,tt,ht,q]of[[-11,"Migración","#1457b8","Llegadas internacionales"],[11.4,"Llegadas nacionales","#e8710a","Salida y equipaje"]]){let G=new ae(new Xn(5.4,1.1),new dn({toneMapped:!1,map:su(tt,ht,"#fff",640,130,q),side:je}));G.position.set(149.6,2.5,W),G.rotation.y=-Math.PI/2,c.add(G)}let mt={};function Et(W,tt,ht,q,G,Y=1){let Z=new ds(new $i({toneMapped:!1,sizeAttenuation:!1,depthTest:!1,transparent:!0}));return Z.userData={k:W,f:q,h:G,x:tt,z:ht,tam:Y},Z.renderOrder=9,u.add(Z),mt[W]=Z,Z}function Lt(W,tt,ht,q,G,Y){let Z=mt[W],y=[tt,ht,q,G,Y].join("|");if(Y&&(Z.userData.tam=Y),Z.userData.kk===y)return;Z.userData.kk=y,Z.material.map?.dispose();let v=Math.max(150,tt.length*46+44,(G||"").length*17+30),C=G?120:84;Z.material.map=li(v,C,N=>{N.fillStyle=ht,N.beginPath(),N.roundRect(2,2,v-4,C-4,22),N.fill(),N.lineWidth=4,N.strokeStyle="rgba(255,255,255,.85)",N.stroke(),N.fillStyle=q,N.textAlign="center",N.textBaseline="middle",N.font="800 56px system-ui,sans-serif",N.fillText(tt,v/2,G?42:C/2+3),G&&(N.font="600 28px system-ui,sans-serif",N.fillText(G,v/2,92))}),Z.material.needsUpdate=!0,Z.userData.w=v,Z.userData.h2=C,Z.scale.set(v*34e-5*Z.userData.tam,C*34e-5*Z.userData.tam,1)}for(let W in Qe)Et(W,Qe[W].x,Qe[W].z,0,4.1);for(let W in Ne)Et(W,Ne[W].x,Ne[W].z,1,3.9);for(let W in sn)Et(W,sn[W].x,sn[W].z,0,3.6,.9);for(let W in fe){let tt=fe[W];Et("P"+W,tt.D[0]-tt.f[0]*3,tt.D[1]-tt.f[1]*3,0,7,1.15)}for(let W in Be){let tt=Be[W].r;Et("S"+W,W==="P"?14:(tt[0]+tt[1])/2,W==="P"?-6:(tt[2]+tt[3])/2,Be[W].f,2.6,1.1)}Et("mig",146,-11,0,3.8,.9),Et("lln",146,11.4,0,3.8,.9),Lt("mig","Migración","#1457b8","#fff"),Lt("lln","Llegadas nal.","#b45309","#fff");let St={};function qt(W,tt,ht){let q=St[W]=St[W]||{},G=fe[W],Y=null;for(let Z in q)q[Z].visible=!1;if(tt){let Z=q[tt.tipo];if(!Z){Z=q[tt.tipo]=Pd(tt.tipo),l.add(Z),Z.rotation.y=Math.atan2(G.f[0],G.f[1]);let v=Z.userData.r+.15,C=G.f[1],N=-G.f[0];Z.userData.o=[G.D[0]-C*v+G.f[0]*Z.userData.p,G.D[1]-N*v+G.f[1]*Z.userData.p]}let y=(1-ht)*70;Z.visible=!0,Z.position.set(Z.userData.o[0]-G.f[0]*y,0,Z.userData.o[1]-G.f[1]*y),Z.userData.ponAero(tt.al),Y=Z}return L(W,tt?Math.max(0,(ht-.98)/.02):0,tt&&tt.ancho),Y}I(0);let ie=[0,1].map(()=>{let W=new ae(new pn(.012,.012,1,5),r.goma);return W.visible=!1,t.add(W),W}),H=new j,gt=new j,Ut=new j(0,1,0);function Nt(W,tt,ht,q){let G=Z=>4.7+Z*(4+q);H.set(tt[0]-Math.cos(tt[3])*.22,G(tt[2])+.86,tt[1]+Math.sin(tt[3])*.22),gt.set(ht[0]+Math.sin(ht[3])*.06,G(ht[2])+.47,ht[1]+Math.cos(ht[3])*.06);let Y=ie[W];Y.visible=H.distanceTo(gt)<3,Y.position.lerpVectors(H,gt,.5),Y.scale.y=H.distanceTo(gt),Y.quaternion.setFromUnitVectors(Ut,gt.sub(H).normalize())}let Yt=W=>{for(let tt=W;tt<2;tt++)ie[tt].visible=!1},Vt=new Jt("#bcd7ea"),Pt=new Jt("#0c1522"),Kt=new Jt("#e9a877");t.background=new Jt;let jt=new ae(new ha(600,24,12),new qn({side:on,depthWrite:!1,uniforms:{h:{value:new Jt},c:{value:new Jt}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 h,c;void main(){float y=clamp(normalize(d).y,0.,1.);gl_FragColor=vec4(mix(h,c,pow(y,.6)),1.);
#include <colorspace_fragment>
}`}));jt.frustumCulled=!1,jt.renderOrder=-10,t.add(jt);let Qt=new Jt("#3f86c6"),ge=new Jt("#04070e");t.fog=new jr("#fff",190,420);function xe(W){let tt=(W/60%24+24)%24,ht=bs.smoothstep(tt,5.4,6.6)*(1-bs.smoothstep(tt,17.5,18.7)),q=4*ht*(1-ht);t.background.copy(Pt).lerp(Vt,ht).lerp(Kt,q*.5),t.fog.color.copy(t.background),jt.material.uniforms.h.value.copy(t.background),jt.material.uniforms.c.value.copy(ge).lerp(Qt,ht),a.intensity=.2+1.9*ht,o.intensity=.55+.35*ht,t.environmentIntensity=.4+.2*ht,r.cielo.emissiveIntensity=1.25-.45*ht,a.position.set(75+Math.cos((tt-6)/12*Math.PI)*110,40+80*ht,62),d.noche(1-ht),p.foco.color.set(ht>.6?"#8d9296":"#fff6df")}let De=-1;function Q(W){if(W===De)return;De=W;let tt={piso:.1,losa:.04,muro:.22,tapa:.1,local:.2,alfombra:.3,tapete:.35};for(let ht in tt){let q=T[ht],G=W>.01;q.transparent!==G&&(q.transparent=G,q.needsUpdate=!0),q.opacity=1-W*(1-tt[ht]),q.depthWrite=!G}}return{S:t,G0:l,G47:c,G87:f,GR:h,GP:U,letras:u,zonas:X,puertas:nt,mueve:et,ponSala:ut,ponRot:Lt,rot:mt,ponAvion:qt,ponCorrea:Nt,correas:Yt,rampas:I,CA:d,ponPisos:Q,sol:a,muros:g,tele:P,hora:xe,M:r,H4:_,H8:M}}var Tr=70,Gd=38,au=46;function ru(i,t){let e=Math.round((i.x1-i.x0)/br),n=[];for(let a=0;a<e;a++)n.push(i.x0+(a+.5)*br);t&&n.reverse();let s=Math.abs(i.z0-i.a)>Math.abs(i.z1-i.a)?i.z0-.5:i.z1+.5,r=[];return n.forEach((a,o)=>{let l=o%2===0;r.push([a,l?i.a:s],[a,l?s:i.a])}),n.length%2&&r.push([n[n.length-1],i.a]),r}var Ar=class{constructor(t,e,n={}){this.id=t,this.c=ki(e.map(s=>[s[0],s[1],s[2]??n.f??1,s[3]||0,0])),this.T=[],this.o=n,this.t=0,this.s=0}espera(t,e){return t>0&&(this.T.push([this.t,this.t+t,this.s,this.s,e||24]),this.t+=t),this}hasta(t,e){if(t=Math.min(this.c.L,t),t>this.s){let n=(t-this.s)/e;this.T.push([this.t,this.t+n,this.s,t,0]),this.t+=n,this.s=t}return this}s2(t){return this.c.S[t]}punto(t,e){let{P:n,S:s,L:r}=this.c;t=Math.max(0,Math.min(r,t));let a=1,o=n.length-1;for(;a<o;){let h=a+o>>1;s[h]<t?a=h+1:o=h}let l=n[a-1],c=n[a],f=s[a]>s[a-1]?(t-s[a-1])/(s[a]-s[a-1]):0;return e.x=l[0]+(c[0]-l[0])*f,e.z=l[1]+(c[1]-l[1])*f,e.f=l[2]+(c[2]-l[2])*f,e.h=0,e}en(t,e,n=0,s=0){let r=this.T;if(!r.length||t<r[0][0]||t>=r[r.length-1][1])return!1;let a=0;for(;a<r.length-1&&t>=r[a][1];)a++;let[o,l,c,f,h]=r[a],u=c+(f-c)*(l>o?(t-o)/(l-o):0)+n,p={},d={};this.punto(u-.45,p),this.punto(u+.45,d),this.punto(u,e);let _=d.x-p.x,g=d.z-p.z,m=Math.hypot(_,g);return e.g=m>.05?Math.atan2(_,g):0,s&&m>.05&&(e.x+=g/m*s,e.z-=_/m*s),e.s=u,e.m=f>c?1:0,e.pose=h,e.sent=0,!0}},Hd=(i,t)=>(e,n,s)=>e===0?t.en(n,s):e===1?t.en(n,s,-1.2,.6):e===2?i.en(n,s,-1.6,0):i.en(n,s,-.3,-.25);function ou(i,t){let e=i.k,n=Be[e],s=e==="P",r=n.f,a=tc(s?"20":e,"nal").slice(-3).map(S=>[S[0],S[1],S[2],0]);e==="17"&&a.unshift([35,4.1,1,0]);let o=a.length,[l,c]=a[o-1],f;if(s){let[S,w]=n.bl;f=[[20.4,S.a],[S.x1,S.a],...ru(S,!0),[6.8,S.a],[6.8,w.a],...ru(w,!1),[w.x1,w.a],[20.4,w.a]]}else{let S=n.bl[0],w=l>(S.x0+S.x1)/2;f=[[w?S.x1:S.x0,S.a],...ru(S,w),[n.g,S.a]]}let h=[...a].reverse(),u=S=>[...a,...S.map(w=>[w[0],w[1],r]),...h],p=new Ar("guia",u(f)),d=s?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{let S=n.bl[0],w=[],b=l>(S.x0+S.x1)/2,x=b?S.x1:S.x0,E=b?S.x0:S.x1;for(let U=0;U<=4;U++)w.push([x+(E-x)*U/4,S.a]);return w.push([n.g,S.a],[n.g,S.a+Math.sign(S.z0-S.a||1)*1.2],[n.g,S.a],[(n.g+l)/2,S.a]),w})(),_=new Ar("ins",u(d)),g=p.s2(o-1);p.t=_.t=t,p.hasta(g,Tr).hasta(p.s2(o-1+f.length),au),_.hasta(g,Tr),d.forEach((S,w)=>{_.hasta(_.s2(o+w),Gd),_.espera(w===d.length-1?0:w===d.length-3?.5:.28,w===d.length-3?25:24)}),_.hasta(_.s2(o+d.length),Gd);let m=p.s2(o+f.length)-1.4,M=Math.max(p.t+(m-p.s)/Tr,_.t);p.hasta(m,Tr),_.espera(M-_.t+.4,25),p.espera(_.t-p.t),p.hasta(p.c.L,Tr),_.hasta(_.c.L,Tr);let T=Math.max(p.t,_.t);return _.espera(T-_.t,24),p.espera(T-p.t,24),{ini:t,dur:T-t,puerta:[a[0][0],a[0][1]],pos:Hd(p,_)}}var Vd=[["R2",[[142,-11.2],[126,-11],[122,-12.4],[93,-12.4],[89,-11.2],[56.8,-11.2]]],["R1",[[54.4,-11.4],[42,-12]]],["R0",[[39,-12],[3.4,-12],[1.6,-10.5],[1.6,-7.4]]],["T",[[1.6,-4.6],[1.6,1.5]]],["P",[[1.6,2.8],[1.6,6.2]]],["L0",[[1.6,9],[3.4,12],[22,12.1]]],["L1",[[24.6,12.1],[54,11.8]]],["L2",[[56.8,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[131,11.4]]]];function nc(i,t,e){let n=Vd.map((u,p)=>i.nodos.includes(u[0])?p:-1).filter(u=>u>=0),s=Vd.slice(Math.min(...n),Math.max(...n)+1).flatMap(u=>u[1]),r=[s[0],s[s.length-1]],a=e?[...s].reverse():s,o=a.map(u=>[u[0],u[1],0]),l=new Ar("guia",o),c=new Ar("ins",o),f=c.c.L,h=Math.max(1,Math.round(f/16));l.t=c.t=t;for(let u=1;u<=h;u++)c.hasta(f*u/h,au),u<h&&c.espera(.05,24);return l.hasta(f-1.2,au*.95),c.espera(Math.max(0,l.t-c.t)+.35,25),l.espera(c.t-l.t),{ini:t,dur:c.t-t,cabos:r,sale:a[a.length-1],pos:Hd(l,c)}}var Cs=[["ins",{ar:"#e9edf2",ab:"#1f2a3d"},"Inspector"],["seg",{ar:"#1d2b4a",ab:"#1d2b4a"},"Seguridad"],["seg",{ar:"#4a5138",ab:"#4a5138"},"Guía canino"],["can",{},"Canino"]];var Ba=new j;function $n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ba.copy(t),Ba[n]=0,Ba.normalize();let c=.5*a/(a+o),f=1-Ba.angleTo(i)/l;return Math.sign(Ba[e])===1?f*c:o/(a+o)+c+c*(1-f)}var ic=class i extends Oe{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new j,c=new j,f=new j(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,_=new j,g=.5/a;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[m+0]=f.x*Math.sign(l.x)+c.x*r,h[m+1]=f.y*Math.sign(l.y)+c.y*r,h[m+2]=f.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:_.set(1,0,0),p[M+0]=$n(_,c,"z","y",r,n),p[M+1]=1-$n(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[M+0]=1-$n(_,c,"z","y",r,n),p[M+1]=1-$n(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[M+0]=1-$n(_,c,"x","z",r,t),p[M+1]=$n(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[M+0]=1-$n(_,c,"x","z",r,t),p[M+1]=1-$n(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[M+0]=1-$n(_,c,"x","y",r,t),p[M+1]=1-$n(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[M+0]=$n(_,c,"x","y",r,t),p[M+1]=1-$n(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var G1=["#e4e1da","#2f4a6d","#7a2e34","#3f5f4a","#8f989f","#24282e","#b98f57","#5c7fa3","#6b5876","#a9503a","#cfd4d9","#394b3a","#7c8792","#8a664a"],Wd=["#262b35","#3a3f47","#2d3648","#4a4640","#5a2a35"],V1=["#2c3e57","#1f2937","#4b4a45","#33415c","#5b6470","#6d6456","#22262c"],H1=["#15181c","#7c2230","#20466e","#5d6368","#2f5a49","#b98330"],Vi=(i,t)=>{let e=atob(i),n=e.length,s=new Uint8Array(n);for(let r=0;r<n;r++)s[r]=e.charCodeAt(r);return new t(s.buffer)},W1={25:4,27:6},X1=`uniform highp sampler2D uG;attribute vec3 hueso;attribute vec3 peso;attribute float parte;attribute vec3 iPose;attribute vec3 iAr;attribute vec3 iAb;varying vec3 vTinte;
mat3x4 filas(int b,int p){return mat3x4(texelFetch(uG,ivec2(b*3,p),0),texelFetch(uG,ivec2(b*3+1,p),0),texelFetch(uG,ivec2(b*3+2,p),0));}
mat3x4 pose(int p){return filas(int(hueso.x+.5),p)*peso.x+filas(int(hueso.y+.5),p)*peso.y+filas(int(hueso.z+.5),p)*peso.z;}`,sc=class i{constructor(t,e=1800,n=60){let s=window.SG3DG;this.max=e,this.cerca=n,this.S=t,this.c=new Jt,this.per={},this.todas=[];for(let h of s.g){let u=Vi(h.G,Float32Array),p=h.nb,d=new ms(u,p*3,u.length/(p*12),zn,_n);d.needsUpdate=!0;let _=this.per[h.id]={id:h.id,mano:h.mano,alto:h.alto},g=h.id==="can"?4:h.id==="sen"?36:h.id.length>2?6:0,m=g||Math.min(n,40);_.pal=h.pal,_.h=this.malla(h.h,d,h.t,h.id==="sen"?14:m),h.l&&(_.l=this.malla(h.l,d,null,g||e>>1))}this.pas=s.g.filter(h=>h.id.length===2).map(h=>h.id);let r=(h,u,p)=>{let d=new Si(h,u,p);return d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(Ss),d.setColorAt(0,new Jt("#fff")),t.add(d),this.todas.push(d),d},a=(h={})=>new Le({roughness:.55,...h}),o=[],l=(h,u,p,d,_,g,m=.03,M=2)=>{let T=new ic(h,u,p,M,Math.min(m,h/2.01,u/2.01,p/2.01));T.translate(d,_,g),o.push(T)};l(.36,.54,.22,0,.35,0,.05,3);for(let h of[-.11,-.037,.037,.11])l(.026,.46,.236,h,.35,0,.012,1);this.maleta=r(ns(o),a({roughness:.42}),e>>1),o.length=0;for(let h of[-.13,.13])for(let u of[-.07,.07]){let p=new pn(.035,.035,.03,8).toNonIndexed();p.rotateZ(Math.PI/2),p.translate(h,.035,u),o.push(p)}for(let h of[-.09,.09])l(.016,.4,.016,h,.82,-.08,.004,1);l(.21,.03,.03,0,1.02,-.08,.012,1),this.manija=r(ns(o.map(h=>h.index?h.toNonIndexed():h)),a({color:"#2b2f35",metalness:.4}),e>>1),o.length=0,l(.29,.44,.15,0,0,0,.06,3),l(.22,.2,.06,0,-.08,-.09,.03,2),this.morral=r(ns(o),a({roughness:.9}),e>>1),o.length=0,l(.075,.15,.012,0,0,0,.006,1),this.cel=r(ns(o),a({color:"#101215",roughness:.2,emissive:"#5b7fa8",emissiveIntensity:.25}),e>>2);let c=new pn(.036,.024,.46,8);c.translate(0,.2,0),this.paleta=r(c,new Le({color:"#ff5a14",emissive:"#ff4a08",emissiveIntensity:1.1,roughness:.4}),40);let f=new ta(.36,16);f.rotateX(-Math.PI/2),f.translate(0,.03,0),this.sombra=r(f,this.ms=new dn({transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}),e+12),this.sombra.renderOrder=1,this.quien=[],this.px=new Float32Array(e*3),this.fr=new bi,this.mm=new we,this.es=new yi(new j,1.1)}malla(t,e,n,s){let r=new va,a=(d,_,g,m)=>r.setAttribute(d,new mn(_,g,m)),o=Vi(t.p,Int16Array),l=Vi(t.nn,Int8Array),c=new Float32Array(o.length),f=Vi(t.w,Uint8Array);for(let d=0;d<c.length;d++)c[d]=o[d]/8e3;a("position",c,3);let h=new Float32Array(l.length);for(let d=0;d<h.length;d++)h[d]=l[d]/127;a("normal",h,3),a("hueso",new Float32Array(Vi(t.b,Uint8Array)),3),a("peso",new Float32Array(f).map(d=>d/255),3),a("parte",new Float32Array(Vi(t.m,Uint8Array)),1),r.setIndex(new mn(Vi(t.f,Uint16Array),1));let u=new Le({roughness:.78,side:je,alphaTest:n?.45:0});if(t.uv){a("uv",Vi(t.uv,Uint16Array),2,!0);let d=new gn;d.flipY=!1,d.colorSpace=Ke,d.anisotropy=4;let _=new Image;_.onload=()=>{d.image=_,d.needsUpdate=!0,this.listo&&this.listo()},_.src="data:image/webp;base64,"+n,u.map=d}else{let d=Vi(t.c,Uint8Array);a("color",new Float32Array(d).map(_=>Math.pow(_/255,2.2)),3),u.vertexColors=!0}u.onBeforeCompile=d=>{d.uniforms.uG={value:e},d.vertexShader=X1+`
`+d.vertexShader.replace("#include <beginnormal_vertex>","mat3x4 G0=pose(int(iPose.x+.5));if(iPose.z>.01)G0=G0*(1.-iPose.z)+pose(int(iPose.y+.5))*iPose.z;vec3 objectNormal=vec4(normal,0.)*G0;vTinte=parte>.5&&parte<1.5?iAr:parte>1.5&&parte<2.5?iAb:vec3(1.);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*G0;"),d.fragmentShader=`varying vec3 vTinte;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTinte;`)};let p=new Si(r,u,s);return p.frustumCulled=!1,p.count=0,p.instanceMatrix.setUsage(Ss),p.at=["iPose","iAr","iAb"].map(d=>{let _=new ji(new Float32Array(s*3),3);return _.setUsage(Ss),r.setAttribute(d,_),_}),p.tope=s,this.S.add(p),this.todas.push(p),p}empieza(t,e,n,s={}){this.n=0,this.off=t,this.filtro=e,this.L=[],this.cam=n,this.tr=s,n.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let r of this.todas)r.count=0}static m(t,e,n,s,r,a,o,l,c=0){let f=e*16,h=Math.sin(c),u=Math.cos(c);t[f]=o*l,t[f+1]=0,t[f+2]=-a*l,t[f+3]=0,t[f+4]=a*h*l,t[f+5]=u*l,t[f+6]=o*h*l,t[f+7]=0,t[f+8]=a*u*l,t[f+9]=-h*l,t[f+10]=o*u*l,t[f+11]=0,t[f+12]=n,t[f+13]=s,t[f+14]=r,t[f+15]=1}cosa(t,e,n,s,r,a,o=0,l=1){let c=t.count;c>=t.instanceMatrix.count||(i.m(t.instanceMatrix.array,c,e,n,s,Math.sin(r),Math.cos(r),l,o),a&&t.setColorAt(c,this.c.set(a)),t.count=c+1)}pon(t,e,n,s,r,a){if(!this.filtro(t.f))return;let o=4.7+t.h+t.f*(4+this.off);if(this.es.center.set(t.x,o+.9,t.z),!this.fr.intersectsSphere(this.es))return;let l=Math.sin(e*13.7+n*7.31)*43758.5,c=l-Math.floor(l),f=c*97.3%1,h=c*31.7%1,u=c*53.9%1,p=this.pas,d=p[f*p.length|0];t.banca&&(d==="f2"||d==="f3")&&(d=u>.5?"f1":"f4");let _=h>.45,g=!_||u>.6?u>.45:!1,m,M=0,T=0;if(t.sent)m=g?27:26;else if(!t.m)m=g?25:24;else{let b=((t.s/1.42+c)%1+1)%1*12;m=Math.floor(b),T=b-m,M=(m+1)%12,_&&(m+=12,M+=12)}let S,w;d==="m2"||d==="f2"?(S=Wd[c*89%5|0],w=u>.5?S:Wd[h*5|0]):(S=G1[(c*89|0)%14],w=V1[(c*61|0)%7]),a||(S=s),this.L.push({id:d,x:t.x,y:o,z:t.z,g:t.g,e:.96+c*.07,a:m,b:M,mz:T,ar:S,ab:w,d:this.cam.position.distanceToSquared(this.es.center),col:s,nat:a,mal:_,cm:H1[f*47%6|0],mo:!_&&u>.3||_&&u>.85,sent:t.sent,mv:t.m,q:r*1e3+n})}ponE(t,e,{ar:n="#fff",ab:s="#fff",baja:r=0,col:a="#111827",q:o=-1,pal:l=0}={}){if(!this.filtro(e.f))return;let c=4.7+e.h+e.f*(4+this.off),f=t==="can",h,u=0,p=0,d=(e.s/(f?.62:1.42)%1+1)%1*12;e.m?(h=Math.floor(d),p=d-h,u=(h+1)%12,f&&r&&(h+=12,u+=12)):(h=e.pose||(f&&r?25:24),e.pose2&&(u=e.pose2,p=e.mz)),this.es.center.set(e.x,c+.9,e.z),this.L.push({id:t,x:e.x,y:c,z:e.z,g:e.g,e:1,a:h,b:u,mz:p,ar:n,ab:s,d:this.cam.position.distanceToSquared(this.es.center)*.2,col:a,nat:!0,q:o,per:t!=="sen",pal:l})}termina(){let t=this.L,e=676,n=t.filter(a=>a.d<e||a.per);n.length>this.cerca&&n.sort((a,o)=>a.d-o.d);let s=Math.min(n.length,this.cerca);for(let a=0;a<s;a++)n[a].h=1;let r=this.c;for(let a of t){let o=this.per[a.id],l=a.h||!o.l?o.h:o.l;if(l.count>=l.tope&&(l=o.l||l,l.count>=l.tope))continue;let c=l.count++,f=Math.sin(a.g),h=Math.cos(a.g),u=a.e;i.m(l.instanceMatrix.array,c,a.x,a.y,a.z,f,h,u);let[p,d,_]=l.at;p.array[c*3]=a.a,p.array[c*3+1]=a.b,p.array[c*3+2]=a.mz,r.set(a.ar),d.array[c*3]=r.r,d.array[c*3+1]=r.g,d.array[c*3+2]=r.b,r.set(a.ab),_.array[c*3]=r.r,_.array[c*3+1]=r.g,_.array[c*3+2]=r.b,this.cosa(this.sombra,a.x,a.y,a.z,0,a.nat?a.col:"#000000",0,a.id==="can"?.8:1);let g=(M,T)=>[a.x+h*M*u+f*T*u,a.z-f*M*u+h*T*u];if(a.mal){let[M,T]=a.sent?g(-.33,.42):a.mv?g(-.3,-.72):g(-.46,.02),S=a.mv&&!a.sent?.52:0,w=a.g+(a.sent?1.57:0);this.cosa(this.maleta,M,a.y,T,w,a.cm,S),this.cosa(this.manija,M,a.y,T,w,null,S)}if(a.mo&&!a.sent){let[M,T]=g(0,-.235);this.cosa(this.morral,M,a.y+o.alto*.715*u,T,a.g,a.cm)}if(a.pal&&o.pal)for(let M of[0,1]){let T=o.pal[a.a*2+M],S=o.pal[a.b*2+M],w=a.mz,b=I=>[0,1,2].map(L=>T[I][L]*(1-w)+S[I][L]*w),x=b(0),E=b(1),[U,P]=g(x[0],x[2]),D=this.paleta,z=D.count;if(z>=40)break;let R=this.vd||(this.vd=[new j,new j(0,1,0),new Rn,new j(1,1,1),new we,new j]);R[0].set(h*E[0]+f*E[2],E[1],-f*E[0]+h*E[2]).normalize(),R[2].setFromUnitVectors(R[1],R[0]),R[5].set(U,a.y+x[1]*u,P),R[4].compose(R[5],R[2],R[3]),R[4].toArray(D.instanceMatrix.array,z*16),D.setColorAt(z,this.c.set("#ffffff")),D.count=z+1}let m=W1[a.a];if(m!==void 0&&a.h&&o.mano.length&&a.id!=="sen"){let M=o.mano[m],T=o.mano[m+1],[S,w]=g((M[0]+T[0])/2,(M[2]+T[2])/2+.06);this.cosa(this.cel,S,a.y+(M[1]+T[1])/2*u+.07,w,a.g,a.per?"#e8eaed":"#101215",-.75,a.per?1.7:1)}if(a.q>=0&&this.n<this.max){let M=this.n++;this.px[M*3]=a.x,this.px[M*3+1]=a.y,this.px[M*3+2]=a.z,this.quien[M]=a.q}}for(let a of this.todas){if(a.visible=a.count>0,!a.count)continue;let o=(l,c)=>{l.clearUpdateRanges(),l.addUpdateRange(0,c),l.needsUpdate=!0};if(o(a.instanceMatrix,a.count*16),a.at)for(let l of a.at)o(l,a.count*3);else o(a.instanceColor,a.count*3)}}};var lu=78,rc=.12,ci={r0:[1.6,-12,0],r1:[50.85,-11.8,0],r2:[127.5,-11,0],r3:[149,-11,0],l0:[1.6,12.15,0],l1:[50.85,12.1,0],l2:[127.5,11.4,0],l3:[149,11.4,0],t0:[1.6,0,0],p0:[6.9,0,0],p1:[20.4,.4,0],s0:[34.8,4.1,1],s1:[37,4.1,1],s2:[98.6,4.1,1],h:[37,.4,1],e0:[32.6,.4,1],n0:[34.8,-4,1],n1:[37,-4.5,1],n2:[98.6,-4.3,1],c3:[130.5,-3.8,1],e:[149,-3.6,1]},qd=[["r0","r1"],["r1","r2"],["r2","r3"],["l0","l1"],["l1","l2"],["l2","l3"],["r0","t0"],["t0","l0"],["r1","l1"],["r2","l2"],["t0","p0"],["p0","p1"],["p1","e0"],["e0","h"],["s0","s1"],["s1","s2"],["s1","h"],["h","n1"],["n0","n1"],["n1","n2"],["s2","n2"],["n2","c3"],["c3","e"],["e","r3"],["e","l3"]],Yd=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],(i[2]-t[2])*4),ac=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Yd(i[e-1],i[e]);return t},ka=Object.keys(ci),kn={};for(let i of ka){kn[i]={};for(let t of ka)kn[i][t]=i===t?[0,i]:[1e9,null]}for(let[i,t]of qd){let e=Yd(ci[i],ci[t])+(ci[i][2]!==ci[t][2]&&(i==="e"||t==="e")?20:0);kn[i][t]=[e,t],kn[t][i]=[e,i]}for(let i of ka)for(let t of ka)for(let e of ka)kn[t][i][0]+kn[i][e][0]<kn[t][e][0]&&(kn[t][e]=[kn[t][i][0]+kn[i][e][0],kn[t][i][1]]);var q1=(i,t)=>{let e=[ci[i]];for(;i!==t;)i=kn[i][t][1],e.push(ci[i]);return e};function za(i,t,e,n){let s=null;for(let[r,a]of qd){let o=ci[r],l=ci[a];if(o[2]!==e||l[2]!==e)continue;let c=l[0]-o[0],f=l[1]-o[1],h=Math.max(0,Math.min(1,((i-o[0])*c+(t-o[1])*f)/(c*c+f*f))),u=[o[0]+c*h,o[1]+f*h,e],p=Math.hypot(u[0]-i,u[1]-t);(!s||p<s.l)&&(s={l:p,a:r,b:a,q:u})}return{x:i,z:t,f:e,g:n,a:s.a,b:s.b,ap:s.l>.05?[s.q,[i,t,e]]:[[i,t,e]]}}function oc(i,t){let e=[...i.ap].reverse();if(i.a===t.a&&i.b===t.b){let r=[...e,...t.ap];return{P:r,l:ac(r)}}let n=null;for(let r of[i.a,i.b])for(let a of[t.a,t.b]){let o=ac([e[e.length-1],ci[r]])+kn[r][a][0]+ac([ci[a],t.ap[0]]);(!n||o<n.l)&&(n={l:o,i:r,j:a})}let s=[...e,...q1(n.i,n.j),...t.ap];return{P:s,l:ac(s)}}var Xd={A16:[34.8,-2.4],A17:[38.4,-2.4],A22:[38.4,3.2],A23:[34.8,5.2],A13:[48.1,-5.2],A10:[82,-5.2]},cc={};{let i=(t,e,n,s,r)=>{cc[t]=za(s,r,e,Math.atan2(n.x-s,n.z-r))};for(let t in Qe){let e=Qe[t],n=Math.min(e.a/2-.45,2.2);e.e==="x"?i(t,0,e,e.x+1,e.z+(e.z<0?n:-n)):i(t,0,e,e.x+n,e.z+(e.z<0?-1:1))}for(let t in Xd)i(t,1,Ne[t],...Xd[t]);i("PA",0,sn.PA,6.5,4.7),i("PB",0,sn.PB,6.5,1.6)}var Y1=[[0,0],[-1.2,.6],[-3,0],[-1.7,-.25]],lc=class{constructor(t,e,n){this.S=[],this.E={},this.R=[],this.J=t;for(let h of n)this.E[h]=[{h:-1e9,ab:1}];let s=t.map(h=>({...h,j:h,p:1,pre:[]})),r=e.map(h=>{let u=h.nodos?nc(h,0,!1):ou(h,0),p={r:1,c:h,dur:u.dur,lo:h.t0+.1,hi:h.t1-u.dur-.3,pre:[]};return h.nodos||(p.B=za(...u.puerta,1)),p});for(let h of r){h.pt=[];for(let u of s)h.c.puertas.includes(u.id)&&(!u.ab&&u.t>=h.c.t0-5.01&&u.t<=h.c.t1+.01?(h.pre.push(u),u.lo0!==void 0&&(u.lo=Math.min(u.lo,Math.max(u.lo0,h.c.t0))),u.hi=Math.min(u.hi,Math.max(u.lo,h.hi-.5)),h.pt.push(u),u.pr=1):u.ab&&u.t>=h.c.t0&&u.t<=h.c.t1+5&&(u.pre.push(h),h.hi=Math.min(h.hi,u.hi-h.dur-.3),h.pt.push(u),u.pr=1))}let a={};for(let h of[...s].sort((u,p)=>u.t-p.t||u.ab-p.ab))a[h.id]&&h.pre.push(a[h.id]),a[h.id]=h;let o=[...s,...r],l=-60,c=za(147,-3.7,1,-Math.PI/2);this.S.push({t0:-1e9,t1:-60,c:ki([[148,-3.6,1,0,0],[147,-3.7,1,0,0]]),q:1});let f=h=>{if(h.p)return cc[h.id];if(h.B)return h.B;let u=nc(h.c,0,!1).cabos.map(_=>za(_[0],_[1],0,0)),p=oc(c,u[0]).l,d=oc(c,u[1]).l;return h.inv=d<p,u[h.inv?1:0]};for(;o.length;){let h=o.filter(T=>T.pre.every(S=>S.h!==void 0));h.length||(h=o);for(let T of h)T.m=f(T),T.v=T.m===c?{l:0}:oc(c,T.m),T.d=T.v.l/lu;let u=Math.min(...h.map(T=>T.lo-T.d));u>l&&(l=u);let p=h.filter(T=>T.lo-T.d<=l+1e-6),d=p.reduce((T,S)=>S.hi<T.hi?S:T),_=d,g=l+d.d>d.hi?p.filter(T=>T.hi<=d.hi+3):0;if(g)_=g.reduce((T,S)=>S.d<T.d?S:T);else for(let T of[...p].sort((S,w)=>S.d-w.d)){if(T===d||T.d>=_.d&&_!==d)break;if(Math.max(l+T.d,T.lo)+(T.dur||rc)+(T.m===d.m?0:oc(T.m,d.m).l/lu)<=d.hi){_=T;break}}let m=l+_.d;_.v.P&&_.v.l>.05&&this.S.push({t0:l,t1:m,c:ki(_.v.P.map(T=>[T[0],T[1],T[2],0,0])),B:_.m,x:_});let M=Math.max(m,_.lo);if(_.sale=l,_.p)this.S.push({t0:m,t1:M+rc,B:_.m,x:_,desde:M}),_.h=M+rc,_.j.h=M+rc/2,(this.E[_.id]=this.E[_.id]||[]).push({h:_.j.h,ab:_.ab}),l=_.h,c=_.m;else{let T=_.c.nodos?nc(_.c,M,_.inv):ou(_.c,M);this.S.push({t0:m,t1:M,B:_.m,x:_}),this.S.push({t0:M,t1:M+T.dur,r:T,x:_}),_.h=M+T.dur,_.rev=T,l=_.h,c=_.c.nodos?za(T.sale[0],T.sale[1],0,0):_.m}o=o.filter(T=>T!==_)}for(let h in this.E)this.E[h].sort((u,p)=>u.h-p.h);for(let h of r){let u=h.c,p=h.pt.filter(M=>!M.ab),d=h.pt.filter(M=>M.ab),_=h.rev.ini,g=_+h.dur,m=Math.max(g,...d.map(M=>M.h));this.R.push({...u,ini:_,listo:g,dur:h.dur,desde:Math.min(h.sale,...p.map(M=>M.sale)),hasta:m,cierra:p.map(M=>({id:M.id,h:M.h})).sort((M,T)=>M.h-T.h),abre:d.map(M=>({id:M.id,h:M.h})).sort((M,T)=>M.h-T.h),tarde:Math.max(0,m-u.t1),fase:M=>M<_?0:M<g?1:M<m?2:3})}this.R.sort((h,u)=>h.t0-u.t0)}abierta(t,e){let n=0;for(let s of this.E[t]||[]){if(s.h>e)break;n=s.ab}return!!n}seg(t){let e=this.S,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t0<=t?n=r:s=r-1}return n}pos(t,e,n){let s=this.seg(e),r=this.S[s],a=.07;if(this.en(s,t,e,n),t&&s&&e<r.t0+a){let o={};this.en(s-1,t,r.t0-1e-6,o);let l=(e-r.t0)/a,c=Math.hypot(n.x-o.x,n.z-o.z);c>.15&&(n.x=o.x+(n.x-o.x)*l,n.z=o.z+(n.z-o.z)*l,n.f=o.f+(n.f-o.f)*l,n.m||(n.m=1,n.s=c*l))}return!0}en(t,e,n,s){let r=this.S[t];if(s.sent=0,s.h=0,r.r){r.r.pos(e,Math.min(n,r.t1-1e-6),s),n>=r.t1&&(s.m=0);return}let a=r,o=t;for(;!a.c&&!a.r&&o;)a=this.S[--o];if(a.r)a.r.pos(e,a.t1-1e-6,s),s.m=0,s.pose=24;else{let l=a.c.L,c=a===r?Math.min(l,(n-r.t0)*lu):l,[f,h]=Y1[e],u=Math.max(0,c+f);Es(a.c,u,0,s),h&&(s.x+=Math.cos(s.g)*h,s.z-=Math.sin(s.g)*h),s.s=u,s.m=c<l&&n<r.t1&&u>0?1:0,s.pose=24}!e&&r.B&&!r.c&&r.B.g!==void 0&&(s.g=r.B.g,r.desde!==void 0&&n>=r.desde&&n<r.t1&&(s.pose=25)),!e&&r.c&&n>=r.t1&&r.B&&(s.g=r.B.g||s.g)}salta(t){let e=this.seg(t),n=r=>r.x&&(r.x.r||r.x.pr);if(n(this.S[e])&&t<this.S[e].t1+.05)return t;let s=this.S.slice(e+1).find(n);return s?s.t0:null}hace(t){let e=this.seg(t),n=this.S[e],s=n.x;return!s||t>=n.t1?null:s.p?{va:!!n.c,id:s.id,ab:s.ab}:{va:!n.r,proc:s.c}}};var hi=72,$d={};for(let i in Be)$d[i]=Nd(Be[i]);var $1=/A33\d|A34\d|A35\d|B7[5678]\d|B78/,wr=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},hc=class{constructor(t){this.api=t,this.k="",this.V=[],this.R=[],this.lista={}}arma(){let{api:t}=this,e=t.st(),n=t.firma();if(n===this.k)return!1;this.k=n,this.eq=new lc(this.cambios(),t.procesos(),[]),this.R=this.eq.R,this.lista={};for(let s of this.R)s.nodos||(this.lista[s.b.i]=s.listo);return this.V=e.acc.map((s,r)=>this.vuelo(s,r)).filter(Boolean),!0}cambios(){let{api:t}=this,[e,n]=t.dia(),s=[],r=t.st().acc.filter(h=>h.acc==="emb"),a=t.procesos().filter(h=>!h.nodos).map(h=>({id:t.PRSALA[h.k],t0:h.t0,t1:h.t1})).filter(h=>!r.some(u=>u.ini<h.t1&&u.ini+u.dur>h.t0&&t.reglaEsc(u).ab.includes(h.id))),o=h=>{let u=t.rutear(h),p=new Set;if(h>=e&&h<n){for(let _ of u.abiertas)Qe[_]&&p.add(_);for(let _ of u.esc)Ne[_]&&p.add(_);let d=t.puntaSala(h);d.abre.A&&p.add("PA"),d.abre.B&&p.add("PB");for(let _ of a)h>=_.t0&&h+4.9<_.t1&&p.delete(_.id)}return p},l=new Set,c=null,f={};for(let h=e;h<=n;h+=5){let u=o(h),p=t.rutear(h);for(let d of l)u.has(d)||s.push({id:d,ab:0,t:h,lo:h,lo0:f[d],hi:h+3});for(let d of u)if(!l.has(d)){let _=t.PUERTA[d],g=sn[d]||c&&((c.cierre||{})[d]||_&&[_.a,_.b].some(m=>c.dueno[m]&&p.dueno[m]&&c.dueno[m]!==p.dueno[m])||Ne[d]&&t.st().acc.some(m=>m.acc==="emb"&&m.ini<h&&m.ini+m.dur>=h&&(t.reglaEsc(m).ce||[]).includes(d)));s.push({id:d,ab:1,t:h,lo:g?h:h-4,hi:h})}for(let d of p.rutas)if(d.ok)for(let _ of d.puertas)f[_]=h+5;for(let d of r)if(d.ini<=h&&d.ini+d.dur>h)for(let _ of t.reglaEsc(d).ab)f[_]=h+5;l=u,c=p}return s}habil(t,e,n){let s=-1e9;for(let r of t){let a=this.ult(r,n);a&&a.ab&&(s=Math.max(s,a.h))}if(e){for(let r of this.eq.J)if(!r.ab&&r.t<=n&&r.t>n-5){let a=this.api.PUERTA[r.id];a&&(e.includes(a.a)||e.includes(a.b))&&(s=Math.max(s,r.h))}}return s}ult(t,e){let n=null;for(let s of this.eq.J)s.id===t&&s.t<=e&&(n=s);return n}revisiones(t){return this.R.filter(e=>t>=e.desde&&t<e.hasta+.4)}vuelo(t,e){let{api:n}=this,s=(t.v||"").match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),r=$1.test(t.v||""),a=r?240:150,o=t.ini+t.dur,l=t.acc==="des",c={a:t,i:e,ancho:r,N:a,fin:o,llega:l,c:t.tipo+(l?"D":"E"),nom:(t.v||"").split(" · ")[0].replace("?","").trim()||"sin número",al:s?s[1]:"",semilla:e*37%997};if(l&&t.bus)return c.N=0,c.remoto=!0,c;let f=[];for(let h=Math.floor(t.ini/5)*5;h<o;h+=5)f.push(h);if(l){let h={};c.tr=f.map(g=>{let m=n.rutear(g).rutas.find(T=>T.a.i===e);if(!m||!m.ok)return{t:g,ok:!1,aun:!m};let M=m.pasos.join();return{t:g,ok:!0,hab:this.habil(m.puertas,m.nodos,g),puertas:m.puertas,pasos:m.pasos,c:h[M]=h[M]||this.des(t,r,m)}});let u=c.tr.find(g=>g.ok);c.base=u?u.c:this.des(t,r,{nodos:["R3"],pasos:[]});let p=c.base.c.L/hi,d=Math.max(2,Math.min(a/14,t.dur-p-1.5));c.T0=g=>t.ini+.6+d*(g+wr(c.semilla,g)*.6)/a;let _=0;c.cola=0,c.pax=[];for(let g=0;g<a;g++){let m=c.T0(g),M=Math.max(0,Math.min(c.tr.length-1,Math.floor((m-f[0])/5)));if(c.tr[M]?.ok){let w=c.tr[M],b=Math.max(1,w.c.tope-1-c.cola*.55);w.hab>m+b/(hi*(.86+.3*wr(c.semilla+3,g)))?(c.pax.push({t0:m,c:w.c.c,alto:b,sale:w.hab+c.cola++*.04}),c.hab=Math.max(c.hab||0,w.hab)):c.pax.push({t0:m,c:w.c.c});continue}let T=c.tr.slice(M).find(w=>w.ok),S=_++;c.pax.push({t0:m,c:(T?T.c:c.base).c,alto:Math.max(1,(T?T.c:c.base).tope-1-S*.55),sale:T?T.t+S*.05:1/0})}c.espera=_}else{let h=t.psn,u=h==="19"||h==="20",p=Be[u?"P":h];c.S=p,c.L=$d[u?"P":h],c.ing=ki(tc(h,t.tipo)),c.cruza=Ud(c.ing.P),c.ab={};for(let P of p.bl)c.ab[P.a]=ki(Fd(h,r,t.bus,P.a));let d=t.dur,_=Object.values(c.ab)[0].L/hi,g=n.abordaIni(t);if(u){let P=Math.floor(g/5)*5,D=Math.max(...[P,P+5].map(z=>this.habil([h==="19"?"PA":"PB",...h==="19"?["B7"]:[]],["H","T","P","L0"],z)));D>g&&D<g+30&&(g=D+.1)}let m=Math.max(o-2-_,g+1.5),M=this.lista[e],T=Math.max(t.ini-Math.min(c.ing.L/hi,6),M===void 0?-1/0:M+.3-(c.ing.L-14)/(hi*1.16),...n.reglaEsc(t).ab.map(P=>{let D=this.ult(P,Math.floor(t.ini/5)*5),z=Ne[P],R=z&&D&&D.ab?c.ing.P.findIndex(I=>Math.hypot(I[0]-z.x,I[1]-z.z)<.4):-1;return R>0?D.h+.1-c.ing.S[R]/(hi*1.16):-1/0})),S=Math.max(T+2,g+(m-g)*.35-c.ing.L/hi*.6);c.iniAb=g;let w=n.reglaEsc(t).ab,b=w.find(P=>(n.st().danos||{})[P]==="c"),x=1/0;if(b){let P=Ne[b],D=c.ing.P.findIndex(z=>Math.hypot(z[0]-P.x,z[1]-P.z)<.4);D>0&&(x=c.ing.S[D]-1)}c.roto=x<1/0?b:null;let E=u&&!t.bus&&f.every(P=>{let D=n.rutear(P).rutas.find(z=>z.a.i===e);return D&&!D.ok});c.sinCam=E;let U=e*53%c.L.sillas;c.pax=[];for(let P=0;P<a;P++){let D=c.L[P<c.L.sillas?(P+U)%c.L.sillas:Math.min(c.L.length-1,P)],z=T+(S-T)*(P+wr(c.semilla,P))/a,R=c.ab[D[4]],I=R.P[0],L=c.ing.P[c.ing.P.length-1],X=Math.hypot(D[0]-L[0],D[4]-L[1]),O=Math.abs(D[1]-D[4]),nt=Math.abs(D[2]-D[0]),J=Math.hypot(D[0]-I[0],D[4]-I[1]),et=wr(c.semilla+5,P);c.entro=Math.max(c.entro||0,z+c.ing.L/(hi*.86)+.2);let at=g+(m-g)*et-(nt+O+J)/hi;at=Math.max(at,z+(c.ing.L+X+O+nt)/hi+.3),c.pax.push({ta:z,tb:E?1/0:at,l:D,ab:R,g:I,u:L,d1:X,d2:O,d3:nt,e1:J,alto:x-P*.45})}}return c}des(t,e,n){let{P:s,tope:r}=Dd(t.psn,e,n.nodos,n.pasos),a=ki(s);return{c:a,tope:a.S[r]}}pos(t,e,n,s){let r=t.pax[e];if(!r)return!1;let a=wr(t.semilla+9,e)*2-1,o=hi*(.86+.3*wr(t.semilla+3,e));if(s.sent=0,s.m=1,s.banca=r.l?r.l[5]:0,t.llega){if(n<r.t0||n>t.fin+4)return!1;let u=(n-r.t0)*o;if(r.alto!==void 0)if(n<r.sale){if(u>=r.alto&&(u=r.alto,s.m=0),n>t.fin)return!1}else u=r.alto+(n-r.sale)*o;return u>=r.c.L?(s.fin=1,!1):(Es(r.c,u,a,s),s.s=u,!0)}if(n<r.ta||n>t.fin)return!1;let l=(n-r.ta)*o,c=r.l;if(r.alto<1/0){let u=Math.max(1,r.alto);return l>=u&&(l=u,s.m=0),Es(t.ing,l,a,s),s.s=l,!0}if(l<t.ing.L)return Es(t.ing,l,a,s),s.s=l,!0;let f=t.S.f;if(s.f=f,s.h=0,n<r.tb){let u=l-t.ing.L;if(s.s=l,u<r.d1){let p=u/r.d1;return s.x=r.u[0]+(c[0]-r.u[0])*p,s.z=r.u[1]+(c[4]-r.u[1])*p+a*.35*Math.sin(p*3.1416),s.g=Math.atan2(c[0]-r.u[0],c[4]-r.u[1]),!0}return u-=r.d1,u<r.d2?(s.x=c[0],s.z=c[4]+(c[1]-c[4])*u/r.d2,s.g=c[1]>c[4]?0:Math.PI,!0):(s.m=0,s.x=c[2],s.z=c[1],s.sent=c[5],s.g=c[5]?c[3]>0?Math.PI/2:-Math.PI/2:c[3],!0)}let h=(n-r.tb)*o;if(s.s=h,h<r.d3+r.d2)return h=Math.max(0,h-r.d3),s.x=c[0],s.z=c[1]+(c[4]-c[1])*(r.d2?h/r.d2:1),s.g=c[1]>c[4]?Math.PI:0,!0;if(h-=r.d3+r.d2,h<r.e1){let u=h/r.e1;return s.x=c[0]+(r.g[0]-c[0])*u,s.z=c[4]+(r.g[1]-c[4])*u,s.g=Math.atan2(r.g[0]-c[0],r.g[1]-c[4]),!0}return h-=r.e1,h>=r.ab.L?(s.fin=1,!1):(Es(r.ab,h,a,s),s.s=h,!0)}cuenta(t,e){if(e<t.a.ini-8)return{ya:0,va:0};if(e>=t.fin+4)return{ya:t.pax?t.N-(t.llega?this.sinSalir(t):t.roto||t.sinCam?t.N:0):0,va:0};let n=0,s=0,r={};for(let a=0;a<t.N;a++)r.fin=0,this.pos(t,a,e,r)?s++:r.fin&&n++;return{ya:n,va:s}}sinSalir(t){return t.pax.filter(e=>e.sale===1/0).length}enEscena(t){return this.V.filter(e=>t>=e.a.ini-6&&t<e.fin+4)}};var Gn=4.7+4,j1=.27,jd=.5,Z1={R3:"Pasillo a migración, final",R2:"Pasillo a migración",R1:"Pasillo 22–27, centro",R0:"Pasillo 22–27, punta",T:"Punta, puente 20",P:"Punta, puente 19",L0:"Pasillo 19–11, punta",L1:"Pasillo 19–11, centro",L2:"Pasillo a llegadas nacionales",L3:"Pasillo a llegadas nacionales, final",H:"Sala C7/B7"},Jd={22:"Sala C8/B6",24:"Sala C9/B5",27:"Sala B3",17:"Sala C6/B8",15:"Sala C5",P:"Sala C7/B7"},Er={...Qe,...sn,...Ne,...Tn,...Ln},Zd=i=>!!(Ne[i]||Tn[i]||Ln[i]),ss=(i,t,e,n,s,r)=>({x0:Math.min(i,t),x1:Math.max(i,t),z0:Math.min(e,n),z1:Math.max(e,n),n:r,en(a,o){return a>=this.x0&&a<=this.x1&&o>=this.z0&&o<=this.z1?s:null}}),uc=(i,t,e,n,s=.2)=>{let r=t[0]-i[0],a=t[2]-i[2],o=Math.hypot(r,a)||1;return{n,en(l,c){let f=l-i[0],h=c-i[2],u=(f*r+h*a)/o;return u<-s||u>o+s||Math.abs(f*a-h*r)/o>e?null:i[1]+(t[1]-i[1])*Math.max(0,Math.min(1,u/o))}}},J1=(i,t,e,n,s)=>({n:s,en(r,a){return Math.hypot(r-i,a-e)<n?t:null}}),dc=(()=>{let i=[["Entrada a las salas, lado nacional",148.5,Gn,11.6,-Math.PI/2],["Entrada a las salas, lado internacional",148.5,Gn,-3.6,-Math.PI/2]];for(let t of["P","22","24","27","17","15"]){let e=Be[t].bl[0];i.push([Jd[t],e.x0-1.4,Be[t].f?Gn:4.7,e.a,Math.PI/2])}for(let t in fe){let e=fe[t],n=e.fijo[0],s=e.s?[e.x,e.s*16.5]:[1.6,0];i.push(["Puente de la "+t,n[0],4.7-(e.fijo.length>1?.2:.5),n[1],Math.atan2(s[0]-n[0],s[1]-n[1])])}return i.push(["Pasillo, junto a migración",146,4.7,-11,-Math.PI/2],["Pasillo, junto a llegadas nacionales",146,4.7,11.4,-Math.PI/2]),i})(),fc=class{constructor(t){this.E=t;let e=this.S=[];e.push(ss(0,150,-14.3,14.3,4.7,"4"),ss(31.8,150,-14.3,14.3,Gn,"8"),ss(22,31.8,-14.3,-.3,Gn,"8"),ss(22,31.8,2.4,14.3,Gn,"8"),ss(0,22,-14.3,-1.2,Gn,"8"));for(let n of[.4,1.7])e.push(uc([31.6,Gn,n],[22.6,4.7,n],.42,"Escalera de la sala C7/B7",.25));for(let n in fe){let s=fe[n],r=s.s,a=s.r,o=[s.s?[s.x,4.7,r*(s.r?18.7:14.3)]:[0,4.7,0]],l="Puente de la "+n;s.fijo.forEach((d,_)=>o.push([d[0],4.7-(_===s.fijo.length-1?.5:.2),d[1]]));for(let d=1;d<o.length;d++)e.push(uc(o[d-1],o[d],.95,l,.3),J1(o[d][0],o[d][1],o[d][2],d===o.length-1?1.6:1,l));if(!a)continue;let c="Rampa de la "+n,f=(4.7+Gn)/2,h=s.x+a*2.2,u=h+a*ai,p=u+a*2;for(let d of[4.7,Gn])e.push(ss(s.x-(a>0?1.8:2.2),s.x+(a>0?2.2:1.8),r*(14.3-.1),r*18.4,d,d===4.7?l:c));e.push(ss(s.x-1,s.x+1,r*18.3,r*18.9,4.7,l));for(let[d,_]of[[17.6,Gn],[15.5,4.7]])e.push(uc([h,_,r*d],[u,f,r*d],.72,c,.2));e.push(ss(u-a*.1,u+a*1.7,r*14.8,r*18.3,f,c))}}suelo(t,e,n){let s=null,r;for(let a of this.S){let o=a.en(t,e);o!==null&&Math.abs(o-n)<=jd&&(s===null||o>s+.001)&&(s=o,r=a.n)}for(let a in this.E.tele){let o=this.E.tele[a];if(o.k<.9||!o.B)continue;let l=uc(o.E,o.B,.95,"",.1).en(t,e);l!==null&&Math.abs(l-n)<=jd&&(s===null||l>s+.001)&&(s=l,r="Puerta del avión de la "+a)}return s!==null&&(this.n=r),s}cerrada(t){return this.E.puertas[t].ab<.55}choca(t,e,n,s=j1){for(let r of this.E.muros)if(t>r[0]-s&&t<r[1]+s&&e>r[2]-s&&e<r[3]+s&&n+.32<r[5]&&n+1.6>r[4])return 1;for(let r in Er){let a=Er[r],o=Zd(r)?Gn:4.7;if(Math.abs(n-o)>1.2)continue;let l=a.e==="x"?e-a.z:t-a.x,c=a.e==="x"?t-a.x:e-a.z;if(Math.abs(c)>.09+s||Math.abs(l)>a.a/2+s)continue;let f=Math.min(1.05,a.a/2-.15);if(this.cerrada(r))return r;if(Qe[r]&&a.a/2-f>.2&&Math.abs(l)>f-s)return 1}return 0}anda(t,e,n){let s=this.choca(t.x,t.z,t.y),r=(c,f)=>{let h=this.suelo(c,f,t.y);if(h===null)return!1;let u=this.choca(c,f,h);return u&&!s?(u!==1&&(t.tope=u),!1):(t.x=c,t.z=f,t.y=h,t.n=this.n,!0)};t.tope=null;let a=Math.hypot(e,n),o=Math.max(1,Math.ceil(a/.12)),l=0;for(let c=0;c<o;c++){let f=e/o,h=n/o,u=t.x,p=t.z;if(!(r(u+f,p+h)||Math.abs(f)>1e-5&&r(u+f,p)||Math.abs(h)>1e-5&&r(u,p+h)))break;l+=Math.hypot(t.x-u,t.z-p)}return l}cerca(t){let e=null;for(let n in Er){let s=Er[n],r=Zd(n)?Gn:4.7;if(Math.abs(t.y-r)>1.2)continue;let a=s.e==="x",o=Math.max(0,Math.abs(a?t.z-s.z:t.x-s.x)-s.a/2),l=Math.abs(a?t.x-s.x:t.z-s.z),c=Math.hypot(o,l);c<2&&(!e||c<e.q)&&(e={id:n,q:c})}return e&&e.id}lugar(t){if(t.n!=="4"&&t.n!=="8")return{n:t.n||"",k:null};let e=n=>t.x>=n[0]&&t.x<=n[1]&&t.z>=n[2]&&t.z<=n[3];if(t.n==="4"){for(let n of["H","T","P","R0","R1","R2","R3","L0","L1","L2","L3"])if(Oa[n].some(e))return{n:Z1[n],k:n,s:n==="H"?"P":null};return{n:"Nivel 4.70",k:null}}for(let n in Be)if(n!=="P"&&e(Be[n].r))return{n:Jd[n],k:null,s:n};return{n:"Circulación del 8.70",k:null}}};var Kd={nal:["🧳","Pasajero nacional"],int:["🌎","Pasajero internacional"],ins:["🦺","Inspector"]},K1=1.9,Q1=4.6;function Qd(i){let{marco:t,E:e,G:n,cam:s,api:r}=i,a=new fc(e),o=document.createElement("div"),l=!1,c="nal",f=0,h=!1,u=!1,p={},d=null,_=0,g=0,m=null;o.innerHTML=`<div class="v3que" hidden role="dialog" aria-label="Caminar por la terminal"><b>¿Quién quieres ser?</b><div class="v3rol">${Object.entries(Kd).map(([H,[gt,Ut]])=>`<button type="button" data-rol="${H}"><i>${gt}</i>${Ut}</button>`).join("")}</div>
     <label>Empezar en<select>${dc.map((H,gt)=>`<option value="${gt}">${H[0]}</option>`).join("")}</select></label>
     <p></p><div class="v3dos"><button type="button" class="v3b" data-a="no">Cancelar</button><button type="button" class="v3b v3si" data-a="si">Empezar a caminar</button></div></div>
   <div class="v3yo" hidden><span aria-live="polite"></span><button type="button" class="v3b" data-a="ojos"></button><button type="button" class="v3b" data-a="cambia">Cambiar</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3avi" hidden role="status"></div>
   <div class="v3joy" hidden aria-label="Palanca para caminar"><i></i></div>
   <div class="v3man" hidden><button type="button" class="v3b v3pu" data-a="puerta" hidden></button><button type="button" class="v3b" data-a="corre" aria-pressed="false">🏃 Correr</button></div>`;let M=H=>o.querySelector(H),T=M(".v3que"),S=M(".v3yo"),w=M(".v3avi"),b=M(".v3joy"),x=M(".v3man"),E=M(".v3pu");for(;o.firstChild;)i.antes.before(o.firstChild);let U=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0,P=()=>{for(let H of T.querySelectorAll("[data-rol]")){let gt=H.dataset.rol===c;H.classList.toggle("on",gt),H.setAttribute("aria-pressed",gt)}T.querySelector("p").textContent=(c==="ins"?"Puedes abrir y cerrar las puertas que tengas cerca. Es una práctica: no cambia el plan del día y se olvida al salir. ":"Solo pasas por las puertas que estén abiertas a esa hora. ")+(U?"Camina con la palanca y desliza el dedo para mirar.":"Camina con W, A, S y D o las flechas, mira arrastrando con el ratón, corre con Mayús y usa la E para las puertas.")},D=()=>{P(),T.hidden=!1};T.onclick=H=>{let gt=H.target.closest("button");gt&&(gt.dataset.rol?(c=gt.dataset.rol,P()):(T.hidden=!0,gt.dataset.a==="si"&&(f=+T.querySelector("select").value,I())))};let z=H=>H==="PA"||H==="PB"?(r.puntaSala(i.t()).tipo==="nal"?"C7":"B7")+H[1]:H,R=(H,gt)=>{w.textContent=H,w.hidden=!H,w.classList.toggle("mal",!!gt),g=performance.now()};function I(){let H=l;i.entra(H),l=!0;let[gt,Ut,Nt,Yt,Vt]=dc[f],Pt=null;for(let Kt=0;Kt<4&&!Pt;Kt+=.3)for(let jt=0;jt<6.28&&!Pt;jt+=Kt?.5:7){let Qt=Ut+Math.sin(jt)*Kt,ge=Yt+Math.cos(jt)*Kt,xe=a.suelo(Qt,ge,Nt);xe!==null&&!a.choca(Qt,ge,xe)&&(Pt=[Qt,xe,ge])}Pt=Pt||[Ut,Nt,Yt],a.suelo(Pt[0],Pt[2],Pt[1]),m={x:Pt[0],y:Pt[1],z:Pt[2],n:a.n,cy:Pt[1],g:Vt,mira:Vt,inc:-.1,s:0,m:!1,d:3.1,huella:[]},p={},d=null,u=!1,t.classList.add("pie"),S.hidden=x.hidden=!1,b.hidden=!U,J.x=J.y=0,X(),R(""),ie(!0),i.ensucia(),t.focus({preventScroll:!0})}function L(){if(T.hidden=!0,!l)return!1;l=!1,t.classList.remove("pie"),S.hidden=x.hidden=b.hidden=w.hidden=!0;for(let H in p)Ln[H]&&(e.puertas[H].quiere=0);return p={},mt.clear(),m=null,i.sale(),!0}let X=()=>{S.querySelector("[data-a=ojos]").textContent=h?"🧍 Desde atrás":"👁 Mis ojos";let H=x.querySelector("[data-a=corre]");H.classList.toggle("on",u),H.setAttribute("aria-pressed",u)};function O(){if(!d||c!=="ins")return;let H=d;if((r.st().danos||{})[H]){R(`${z(H)} está dañada: no se puede mover.`,1);return}let Ut=!e.puertas[H].quiere;p[H]=Ut,e.puertas[H].quiere=Ut?1:0,i.puertas(),R(Tn[H]||Ln[H]?`${Ut?"Abriste":"Cerraste"} ${z(H)}.`:`${Ut?"Abriste":"Cerraste"} ${z(H)}. ${i.plan(H)===Ut?"Así la pide el plan a esta hora.":`A esta hora el plan la pide ${Ut?"cerrada":"abierta"}.`}`,!(Tn[H]||Ln[H])&&i.plan(H)!==Ut),ie(!0),i.ensucia()}let nt=H=>{H==="sale"&&i.fuera(),H==="cambia"&&D(),H==="ojos"&&(h=!h,X()),H==="corre"&&(u=!u,X()),H==="puerta"&&O(),i.ensucia()};S.onclick=x.onclick=H=>{let gt=H.target.closest("button")?.dataset.a;gt&&nt(gt)};let J={x:0,y:0,id:null},et=b.firstChild,at=H=>{let gt=b.getBoundingClientRect(),Ut=gt.width*.36,Nt=(H.clientX-gt.left-gt.width/2)/Ut,Yt=(H.clientY-gt.top-gt.height/2)/Ut,Vt=Math.hypot(Nt,Yt);Vt>1&&(Nt/=Vt,Yt/=Vt),J.x=Nt,J.y=Yt,et.style.transform=`translate(${Nt*Ut}px,${Yt*Ut}px)`},ft=H=>{H.pointerId===J.id&&(J.x=J.y=0,J.id=null,et.style.transform="")};b.addEventListener("pointerdown",H=>{H.preventDefault(),J.id=H.pointerId,b.setPointerCapture(H.pointerId),at(H)}),b.addEventListener("pointermove",H=>{H.pointerId===J.id&&at(H)}),b.addEventListener("pointerup",ft),b.addEventListener("pointercancel",ft),b.addEventListener("contextmenu",H=>H.preventDefault());let xt=null,ut=i.cv;ut.addEventListener("pointerdown",H=>{l&&!xt&&(xt={id:H.pointerId,x:H.clientX,y:H.clientY},ut.setPointerCapture(H.pointerId))}),ut.addEventListener("pointermove",H=>{if(!l||!xt||H.pointerId!==xt.id)return;let gt=H.pointerType==="mouse"?.0042:.0062;m.mira-=(H.clientX-xt.x)*gt,m.inc=Math.max(-1,Math.min(.75,m.inc-(H.clientY-xt.y)*gt*.7)),xt.x=H.clientX,xt.y=H.clientY,i.ensucia()});for(let H of["pointerup","pointercancel"])ut.addEventListener(H,gt=>{xt&&gt.pointerId===xt.id&&(xt=null)});let mt=new Set,Et={KeyW:1,KeyA:1,KeyS:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1};addEventListener("keydown",H=>{!l||!T.hidden||/^(SELECT|TEXTAREA)$/.test(H.target.tagName)||H.ctrlKey||H.metaKey||H.altKey||(H.code==="KeyE"&&!H.repeat&&(O(),H.preventDefault()),Et[H.code]&&(mt.add(H.code),H.preventDefault(),H.stopPropagation()))},!0),addEventListener("keyup",H=>mt.delete(H.code)),addEventListener("blur",()=>mt.clear());function Lt(H){if(!l)return;let gt=Pt=>mt.has(Pt)?1:0,Ut=gt("KeyW")+gt("ArrowUp")-gt("KeyS")-gt("ArrowDown")-J.y,Nt=gt("KeyD")-gt("KeyA")+J.x,Yt=gt("ArrowRight")-gt("ArrowLeft");Yt&&(m.mira-=Yt*2*H,i.ensucia());let Vt=Math.hypot(Ut,Nt);if(m.m=!1,Vt>.12){Vt>1&&(Ut/=Vt,Nt/=Vt,Vt=1),m.mira-=J.x*Math.abs(J.x)*1.25*H;let Pt=Math.sin(m.mira),Kt=Math.cos(m.mira),jt=(u||gt("ShiftLeft")||gt("ShiftRight")?Q1:K1)*H,Qt=(Pt*Ut-Kt*Nt)*jt,ge=(Kt*Ut+Pt*Nt)*jt,xe=a.anda(m,Qt,ge),De=Math.atan2(Qt,ge),Q=Math.atan2(Math.sin(De-m.g),Math.cos(De-m.g));if(m.g+=Q*(1-Math.exp(-H*11)),m.s+=xe,m.m=xe>jt*.12,m.m){let W=m.huella;(!W.length||m.s-W[W.length-1].s>.15)&&W.push({x:m.x,y:m.y,z:m.z,s:m.s}),W.length>20&&W.shift()}m.tope&&R(c==="ins"?`${z(m.tope)} está cerrada. Puedes abrirla.`:`${z(m.tope)} está cerrada: por aquí no puedes pasar.`,1),i.ensucia()}Math.abs(m.cy-m.y)>.002&&(m.cy+=(m.y-m.cy)*(1-Math.exp(-H*12)),i.ensucia()),St(H),performance.now()-g>3500&&!w.hidden&&R(""),ie()}function St(H){let gt=Math.sin(m.mira),Ut=Math.cos(m.mira),Nt=Math.cos(m.inc),Yt=Math.sin(m.inc),Vt=m.cy+1.6,Pt=0;if(!h){for(Pt=.3;Pt<3.3;Pt+=.15){let jt=m.x-gt*Pt*Nt,Qt=m.z-Ut*Pt*Nt,ge=Math.max(m.cy+.35,Vt+.25-Yt*Pt);if(a.choca(jt,Qt,ge-.9,.13)||ge>m.cy+3.1)break}Pt=Math.max(0,Pt-.2),Pt=Pt>m.d?Math.min(Pt,m.d+H*4):Pt}m.d=Pt,Math.abs((m.du??-1)-Pt)>.004&&(m.du=Pt,i.ensucia()),s.position.set(m.x-gt*Pt*Nt+(Pt?0:gt*.12),Pt?Math.max(m.cy+.35,Vt+Math.min(.25,Pt*.2)-Yt*Pt):Vt,m.z-Ut*Pt*Nt+(Pt?0:Ut*.12)),s.lookAt(s.position.x+gt*Nt,s.position.y+Yt,s.position.z+Ut*Nt)}function qt(){if(!l)return;let H={x:m.x,z:m.z,f:0,h:m.y-4.7,g:m.g,m:m.m,s:m.s,pose:24};if(!h&&m.d>.65)if(c==="ins")n.ponE("ins",H,Cs[0][1]);else{n.ponE(c==="nal"?"m1":"f1",H,{ar:c==="nal"?"#f2b632":"#d9486e",ab:"#26364f",col:"#ffd21f"});let gt=n.L[n.L.length-1];gt.mal=!0,gt.mv=m.m,gt.cm="#20466e",m.m&&(gt.a+=12,gt.b+=12)}if(c==="ins"){let gt=null;for(let Ut of m.huella)m.s-Ut.s>=1&&(gt=Ut);if(gt){let Ut=m.huella.indexOf(gt),Nt=m.huella[Ut+1]||gt,Yt=Nt.s>gt.s?Math.min(1,(m.s-1-gt.s)/(Nt.s-gt.s)):0,Vt=gt.y+(Nt.y-gt.y)*Yt,Pt=gt.x+(Nt.x-gt.x)*Yt,Kt=gt.z+(Nt.z-gt.z)*Yt,jt=Math.atan2(m.x-Pt,m.z-Kt),Qt=0;for(let ge of[1.15,.9,.65,-1.15,-.9]){let xe=Pt+Math.cos(jt)*ge,De=Kt-Math.sin(jt)*ge;if(a.suelo(xe,De,Vt)!==null&&!a.choca(xe,De,Vt)){Qt=ge;break}}m.lado=(m.lado??Qt)+(Qt-(m.lado??Qt))*.12,Pt+=Math.cos(jt)*m.lado,Kt-=Math.sin(jt)*m.lado,n.ponE("seg",{x:Pt,z:Kt,f:0,h:Vt-4.7,g:jt,m:m.m,s:m.s+.5,pose:24},Cs[1][1])}}}function ie(H){let gt=performance.now();if(!H&&gt-_<180)return;_=gt;let Ut=a.lugar(m),Nt=m.y>4.7+3.8?"nivel 8.70":m.y>4.7+.3?"entre niveles":"nivel 4.70",Yt=a.cerca(m),Vt=`${Kd[c][0]} ${Ut.n} · ${Nt}`;if(c==="ins"){let jt=i.toca();jt&&(Vt+=` · Ahora el plan pide: ${jt}`)}let Pt=S.firstChild;Pt.textContent!==Vt&&(Pt.textContent=Vt),d=Yt;let Kt=Yt&&e.puertas[Yt].quiere;if(E.hidden=!Yt,Yt){let jt=c==="ins"?`${Kt?"Cerrar":"Abrir"} ${z(Yt)}`:`${z(Yt)}: ${Kt?"abierta":"cerrada"}`;E.textContent!==jt&&(E.textContent=jt),E.disabled=c!=="ins",E.classList.toggle("mal",c!=="ins"&&!Kt)}if(c!=="ins"){let jt=i.uso(Ut);jt&&jt!==c?m.av!==Ut.n&&(m.av=Ut.n,R(`A esta hora aquí van pasajeros ${jt==="nal"?"nacionales":"internacionales"}. Un pasajero ${c==="nal"?"nacional":"internacional"} no debería estar en este lugar.`,1),g+=2500):m.av=null}}return{tactil:U,get on(){return l},get rol(){return c},get mias(){return p},pide:D,sale:L,paso:Lt,dibuja:qt,pideOn:()=>!T.hidden,M:a,TODAS:Er,INICIOS:dc,get yo(){return m},pon(H,gt,Ut){c=H,f=gt,h=!!Ut,I()},accion:nt,mPal:J}}var tp=[["real","Edificio"],["todo","Dos niveles"],["470","4.70"],["870","8.70"]],tv=[["gen","Vista general"],["planta","Desde arriba"],["punta","Punta: puentes 19, 20 y 22"],["migra","Pasillo a migración"],["nal","Pasillo nacional"],["salaP","Dentro de la sala C7/B7"],["s22","Dentro de la sala C8/B6"],["s24","Dentro de la sala C9/B5"],["s27","Dentro de la sala B3"],["s17","Dentro de la sala C6/B8"],["s15","Dentro de la sala C5"],["esc","Esclusas A16, A17, A22 y A23"],["plat","Plataforma: 19 y 20"],["plat2","Plataforma: 22, 24 y 27"],["plat3","Plataforma: 17 y 15"]],ep=[[1,"Tiempo real"],[5,"×5"],[15,"×15"],[60,"×60"],[300,"×300"]];function ev(i,t){let e=B=>i.querySelector(B),n=t.esc;i.innerHTML=`<div class="v3m" tabindex="-1"><canvas aria-label="Modelo 3D del swing gate con los pasajeros a la hora elegida"></canvas>
   <div class="v3t"><div class="seg v3vis" role="group" aria-label="Qué se ve">${tp.map(([B,$])=>`<button type="button" data-k="${B}">${$}</button>`).join("")}</div>
    <select class="v3cam" aria-label="Cámara">${tv.map(([B,$])=>`<option value="${B}">${$}</option>`).join("")}<option value="libre" hidden>Cámara libre</option></select>
    <button type="button" class="v3b v3cam2">🚶 Caminar</button><button type="button" class="v3b v3full" aria-label="Pantalla completa" title="Pantalla completa">⛶</button></div>
   <div class="v3al" hidden role="status"></div>
   <div class="v3seg" hidden><span></span><button type="button" class="v3b" data-a="ojo">👁 Sus ojos</button><button type="button" class="v3b" data-a="fuera">🏢 Desde afuera</button><button type="button" class="v3b" data-a="otro">Otro pasajero</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3p"><label class="v3tr" hidden><span>Sólido</span><input type="range" min="0" max="100" step="1" aria-label="Transparencia del edificio"><span>Transparente</span></label><div class="v3ley">${[["nalD","Desemb. nal"],["nalE","Emb. nal"],["intD","Desemb. int"],["intE","Emb. int"]].map(([B,$])=>`<span><i style="background:var(--${B})"></i>${$}</span>`).join("")}</div><div class="v3f" aria-label="Vuelos a esta hora"></div>
    <div class="v3r"><button type="button" class="btn v3play" aria-label="Mover a los pasajeros">▶</button><b class="v3h">00:00</b><input type="range" class="v3ra" min="0" max="1440" step="1" aria-label="Hora"><select class="v3vel" aria-label="Velocidad">${ep.map(([B,$])=>`<option value="${B}">${$}</option>`).join("")}</select></div></div></div>
   <div class="v3inf"></div>`;let s=e("canvas"),r=e(".v3m"),a=matchMedia("(pointer:coarse)").matches,o=new ql({canvas:s,antialias:!0,powerPreference:"high-performance"});o.toneMapping=Sa,o.toneMappingExposure=.92;let l=Math.min(devicePixelRatio||1,a?1.6:2);o.setPixelRatio(l);let c=kd(o),f=new sc(c.S,2e3,a?26:70),h=new hc(t),u=new Sn(48,1,.12,700),p=new Zl(u,s);p.screenSpacePanning=!1,p.enableDamping=!0,p.dampingFactor=.12,p.maxPolarAngle=1.566,p.minDistance=1.5,p.maxDistance=260,p.zoomToCursor=!a,p.touches={ONE:ii.PAN,TWO:ii.DOLLY_ROTATE},p.mouseButtons={LEFT:Yn.PAN,MIDDLE:Yn.DOLLY,RIGHT:Yn.ROTATE};let d=t.st().t,_=15,g=!1,m="real",M=0,T=!0,S=1,w=1,b=null,x=0,E=70,U={},P=!0,D=0,z=-1,R="gen",I=null,L=0,X="todo",O=new Ql(c.S,ws()),nt=new ec(c,O,f);o.shadowMap.enabled=!0,o.shadowMap.type=_s,o.shadowMap.autoUpdate=!1;{let B=c.sol;B.castShadow=!0,B.shadow.mapSize.set(a?1024:2048,a?1024:2048);let $=B.shadow.camera;$.left=-115,$.right=125,$.top=105,$.bottom=-105,$.near=5,$.far=420,B.shadow.bias=-6e-4,B.shadow.normalBias=.06,B.target.position.set(65,0,0)}try{let B=JSON.parse(localStorage.getItem("swing3D")||"null");B&&(B.v===2&&tp.some($=>$[0]===B.vista)&&(m=B.vista),B.trans>=0&&B.trans<=100&&(E=+B.trans),ep.some($=>$[0]===B.vel)&&(_=B.vel))}catch{}let J=()=>{try{localStorage.setItem("swing3D",JSON.stringify({v:2,vista:m,vel:_,trans:E}))}catch{}},et=document.createElement("i");et.style.display="none",i.append(et);let at=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function ft(){for(let B of["nalD","nalE","intD","intE","ok","bad","warn"]){et.style.color=`var(--${B})`,at.clearRect(0,0,1,1),at.fillStyle=getComputedStyle(et).color,at.fillRect(0,0,1,1);let $=at.getImageData(0,0,1,1).data;U[B]="#"+[$[0],$[1],$[2]].map(ct=>ct.toString(16).padStart(2,"0")).join("")}}ft();let xt=B=>{let $=/--(\w+)/.exec(B||"");return $?U[$[1]]:null},ut=()=>4.7+4+M,mt=(B,$,ct=!0)=>{I={p0:u.position.clone(),m0:p.target.clone(),p1:new j(...B),m1:new j(...$),k:ct?0:1},T=!0},Et=()=>w>S*1.05;function Lt(B,$){R=B,e(".v3cam").value=B,Qt(!0);let ct=B[0]==="s"&&B!=="salaP"||B==="esc";(["migra","nal","salaP"].includes(B)||ct||B.startsWith("plat"))&&St("real",!0),B==="planta"&&m==="todo"&&St("470",!0);let _t=m,Tt=_t==="870"?ut():4.7,zt=Et();if(B==="gen"&&_t==="real")zt?mt([-74,64,78],[56,2,4],$):mt([-34,46,88],[44,1,4],$);else if(B==="gen")zt?mt([_t==="todo"?-62:-48,_t==="todo"?78:62,8],[62,_t==="todo"?6:Tt,0],$):mt([56,_t==="todo"?86:74,_t==="todo"?104:88],[60,_t==="todo"?7:Tt,_t==="todo"?4:6],$);else if(B==="planta")zt?mt([72.5,218,0],[73,Tt,0],$):mt([73,S/w>1.6?128:170,.5],[73,Tt,0],$);else if(B==="punta")mt([-34,36,38],[10,4.7,0],$);else if(B==="migra")mt([57,4.7+2.2,-9.2],[74,4.7+1.4,-11.6],$);else if(B==="nal")mt([25,4.7+2.2,11],[42,4.7+1.4,12.4],$);else if(B==="salaP")mt([34.6,4.7+2.4,8.6],[8,4.7+.6,-2],$);else if(B==="esc")mt([44.5,ut()+7.5,9.5],[35.5,ut(),0],$);else if(B==="plat")zt?mt([12,13,98],[-24,2,42],$):mt([6,7.5,72],[-26,3,22],$);else if(B==="plat2")mt([4,13,-86],[62,3,-34],$);else if(B==="plat3")mt([-4,12,84],[56,3,38],$);else{let Pe=Be[B.slice(1)],Ee=fe[B.slice(1)].s,Se=(Pe.bl[0].x0+Pe.bl[0].x1)/2,be=Pe.g<Se?1:-1;mt([Pe.g+be*20,ut()+2.7,Ee*7.6],[Pe.g,ut()+1,Ee*13],$)}}function St(B,$){m=B;let ct=B==="todo"?13:0;ct!==M&&(M=ct,c.G87.position.y=4.7+4+M,c.rampas(M)),c.G47.visible=B!=="870",c.G87.visible=B!=="470",c.GP.visible=!0,c.letras.visible=!0,c.CA.C.visible=c.CA.Q.visible=B==="real";for(let _t of e(".v3vis").children)_t.classList.toggle("on",_t.dataset.k===B);for(let _t in c.rot){let Tt=c.rot[_t],zt=Tt.userData;Tt.visible=B==="real"?_t[0]==="P"&&!sn[_t]:B==="todo"&&_t!=="A18"&&_t!=="A21"||B!=="todo"&&(_t[0]==="P"?!0:B==="870"?zt.f===1:zt.f===0),Tt.position.set(zt.x,4.7+zt.h+zt.f*(4+M),zt.z)}T=!0,z=-1,$||(J(),Lt(["gen","planta"].includes(R)?R:"gen",!0))}let qt=e(".v3tr"),ie=e(".v3tr input");ie.value=E,ie.oninput=()=>{E=+ie.value,T=!0},ie.onchange=J,e(".v3vis").onclick=B=>{let $=B.target.closest("button");$&&(Qt(),St($.dataset.k))},e(".v3cam").onchange=B=>Lt(B.target.value,!0),p.addEventListener("start",()=>{I=null,b||(R="libre",e(".v3cam").value="libre")}),p.addEventListener("change",()=>{T=!0}),addEventListener("keydown",B=>{B.key==="Escape"&&(b||Pt.on)&&Qt()});let H={};function gt(B=0){Pt.sale(),b={eq:1,i:"eq",q:B,p:null},I=null,x=0,St("real",!0),p.enabled=!1,e(".v3cam").value="libre",_>5&&tt(5),g||ht(!0),e(".v3seg").hidden=!1,ge(),T=!0,st(!0)}function Ut(B){let $=h.R[B];$&&((d<$.desde||d>=$.hasta)&&(d=$.desde,t.ponT(d,!0)),gt())}function Nt(B,$){let ct=h.V.find(_t=>_t.i===B);if(!(!ct||!ct.N)){if(Pt.sale(),$===void 0){$=-1;let _t=[];for(let Tt=0;Tt<ct.N;Tt++)h.pos(ct,Tt,d,H)&&_t.push([H.m?0:1,H.s||0,Tt]);if(!_t.length)return;_t.sort((Tt,zt)=>Tt[0]-zt[0]||Tt[1]-zt[1]),$=_t[Math.floor(Math.random()*Math.min(_t.length,25))][2]}b={i:B,k:$,p:null},I=null,St("real",!0),p.enabled=!1,e(".v3cam").value="libre",_>5&&tt(5),g||ht(!0),e(".v3seg").hidden=!1,ge(),T=!0,st(!0)}}let Yt=null,Vt=!1,Pt=Qd({marco:r,cv:s,E:c,G:f,cam:u,api:t,antes:e(".v3p"),t:()=>d,ensucia(){T=!0},puertas(){z=-1},fuera(){Qt()},entra(B){B||(Qt(!0),Vt=Pt.tactil&&!k(),Vt&&e(".v3full").click(),I=null,St("real",!0),p.enabled=!1,e(".v3cam").value="libre",Yt=_,tt(1),g||ht(!0),T=!0,z=-1)},sale(){p.enabled=!0,Vt&&k()&&e(".v3full").click(),Vt=!1,Yt&&tt(Yt),Yt=null,T=!0,z=-1},plan:B=>h.eq.abierta(B,d),toca(){let B=h.eq.hace(d);return B?B.id?`${B.ab?"abrir":"cerrar"} ${Kt(B.id)}`:`revisar ${B.proc.nodos?"el pasillo":"la sala "+B.proc.pasa}`:""},uso(B){if(B.s==="P")return h.enEscena(d).find(_t=>!_t.llega&&d<_t.fin&&["19","20"].includes(_t.a.psn))?t.puntaSala(d).tipo:null;if(B.s){let ct=h.enEscena(d).find(_t=>!_t.llega&&d<_t.fin&&_t.a.psn===B.s);return ct?ct.a.tipo:null}let $=B.k&&/--(nal|int)/.exec(t.rutear(d).color[B.k]||"");return $?$[1]:null}}),Kt=B=>B==="PA"||B==="PB"?(t.puntaSala(d).tipo==="nal"?"C7":"B7")+B[1]:B;e(".v3cam2").onclick=()=>Pt.pide();let jt=()=>Pt.on||!!b&&x!==2;function Qt(B){if(Pt.sale()&&!B){St(X==="est"?"todo":"real",!0),Lt("gen",!0),st(!0);return}b&&(b=null,p.enabled=!0,e(".v3seg").hidden=!0,xe.visible=!1,B||(St(X==="est"?"todo":"real",!0),Lt("gen",!0)),st(!0))}e(".v3seg").onclick=B=>{let $=B.target.closest("button")?.dataset.a;if($==="sale"&&Qt(),$==="otro"&&(b.eq?(b.q=((b.q||0)+1)%4,b.p=null,T=!0,st(!0)):Nt(b.i)),$==="ojo"||$==="fuera"){let ct=$==="ojo"?1:2;x=x===ct?0:ct,b.p=null,ge(),T=!0}};function ge(){e(".v3seg [data-a=ojo]").textContent=x===1?"🧍 Desde atrás":"👁 Sus ojos",e(".v3seg [data-a=fuera]").textContent=x===2?"🧍 Desde adentro":"🏢 Desde afuera"}let xe=new ds(new $i({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1,map:(()=>{let B=document.createElement("canvas");B.width=B.height=96;let $=B.getContext("2d");$.fillStyle="#ffd21f",$.strokeStyle="#111827",$.lineWidth=7,$.beginPath(),$.moveTo(48,90),$.lineTo(14,44),$.arc(48,38,34,Math.PI*.95,Math.PI*2.05),$.closePath(),$.fill(),$.stroke(),$.fillStyle="#111827",$.beginPath(),$.arc(48,38,12,0,7),$.fill();let ct=new Ui(B);return ct.colorSpace=Ke,ct})()}));xe.center.set(.5,.05),xe.scale.set(.052,.052,1),xe.renderOrder=12,xe.visible=!1,c.S.add(xe);let De=new j,Q=new j;function W(B){let $=b.eq,ct=$?null:h.V.find(Je=>Je.i===b.i);if(!($?h.eq.pos(b.q||0,d,H):ct&&h.pos(ct,b.k,d,H))){if(ct&&d<ct.fin&&d>ct.a.ini-6){let ve=-1;for(let tn=0;tn<ct.N;tn++)if(h.pos(ct,(tn+b.k)%ct.N,d,H)){ve=(tn+b.k)%ct.N;break}if(ve>=0){b.k=ve,b.p=null;return}}Qt();return}let Tt=4.7+H.h+H.f*(4+M),zt=g?Math.max(1,_*.8):1;if(!b.p)b.g=H.g;else{let Je=Math.atan2(Math.sin(H.g-b.g),Math.cos(H.g-b.g));b.g+=Je*(1-Math.exp(-B*2.4*zt))}let Pe=b.g,Ee=Math.sin(Pe),Se=Math.cos(Pe);if(x===2){let Je=H.z<0?-1:1;(!b.l||Math.abs(H.z)>4)&&(b.l=Je),De.set(H.x-15,Tt+23,H.z+b.l*31),Q.set(H.x,Tt+1,H.z),xe.position.set(H.x,Tt+2,H.z)}else if(x)De.set(H.x+Ee*.15,Tt+(H.sent?1.2:1.62),H.z+Se*.15),Q.set(H.x+Ee*8,Tt+(H.sent?1:1.35),H.z+Se*8);else{let Je=H.sent?-2.7:$?3.9:3.1;De.set(H.x-Ee*Je+Se*.7,Tt+2.25,H.z-Se*Je-Ee*.7),H.sent?(De.y=Tt+1.75,Q.set(H.x,Tt+.85,H.z)):Q.set(H.x+Ee*2.5,Tt+1.25,H.z+Se*2.5)}xe.visible=x===2;let be=b.p?1-Math.exp(-B*(x===2?5:14)*zt):1;u.position.lerp(De,be),p.target.lerp(Q,be),b.p=1,u.lookAt(p.target),T=!0}function tt(B){_=B,e(".v3vel").value=B,J()}function ht(B){let $=t.st().acc;B&&!$.length&&(B=!1);let ct=t.rango();B&&d>=ct[1]&&(d=ct[0]),g=B,e(".v3play").textContent=B?"⏸":"▶",e(".v3play").setAttribute("aria-label",B?"Pausar":"Mover a los pasajeros"),t.boton(B),B||t.ponT(d,!0),T=!0}e(".v3play").onclick=()=>ht(!g),e(".v3vel").onchange=B=>tt(+B.target.value),e(".v3ra").oninput=B=>{d=+B.target.value,t.ponT(d,!1),T=!0,st()},e(".v3ra").onchange=()=>t.ponT(d,!0),tt(_);function q(){let B=t.rutear(d),$=t.st(),ct=$.danos||{},_t=Math.floor(d/5)*5,Tt=(Rt,_e,oe)=>{let de=c.puertas[Rt];Rt in Pt.mias&&(_e=Pt.mias[Rt]),de.quiere=_e?1:0,de.tira.material.color.set(ct[Rt]?U.warn:_e?oe||U.ok:"#c0392b")},zt=h.eq,Pe=h.revisiones(d),Ee=h.enEscena(d).filter(Rt=>!Rt.llega&&d<Rt.fin),Se=X==="est",be=[];for(let Rt=0;Rt<4;Rt++)zt.pos(Rt,d,H)&&H.m&&be.push([H.x,H.z,H.f]);let Je=Rt=>ct[Rt]==="c"||ct[Rt]==="a",ve=(Rt,_e,oe)=>zt.abierta(Rt,d)||!Je(Rt)&&be.some(de=>Math.abs(de[2]-oe)<.1&&Math.hypot(de[0]-_e.x,de[1]-_e.z)<1.5);for(let Rt in Qe){let _e=Rt==="A18"||Rt==="A21",oe=zt.abierta(Rt,d);Tt(Rt,ve(Rt,Qe[Rt],0)),c.ponRot(Rt,Rt+(ct[Rt]?" ✕":$.man[Rt]?" ✋":""),ct[Rt]?U.bad:oe?U.ok:"#ffffff",ct[Rt]||oe?"#fff":_e?"#b91c1c":"#1f2937")}for(let Rt in Ne){let _e=zt.abierta(Rt,d),oe=B.escMal.includes(Rt),de=Ee.find(Cn=>Cn.cruza.includes(Rt)),en=xt(B.escPor[Rt])||(de?U[de.c]:U.ok);Tt(Rt,ve(Rt,Ne[Rt],1),en),c.ponRot(Rt,Rt+(ct[Rt]?" ✕":""),oe||ct[Rt]?U.bad:_e?en:"#ffffff",_e||oe||ct[Rt]?"#fff":"#1f2937")}for(let Rt in Tn)Tt(Rt,!0);for(let Rt of Pe)if(!Rt.nodos&&Rt.fase(d)<2){let _e=t.PRSALA[Rt.k];Tt(_e,ve(_e,Ne[_e],1),U.warn),c.ponRot(_e,_e,U.warn,"#fff")}let tn=t.puntaSala(d),jn=h.R.find(Rt=>Rt.k==="P"&&d>=Rt.t0&&d<Rt.listo),Zn=U[tn.tipo+"E"];for(let[Rt,_e]of[["PA","A"],["PB","B"]]){let oe=zt.abierta(Rt,d),de=(tn.tipo==="nal"?"C7":"B7")+_e;Tt(Rt,ve(Rt,sn[Rt],0),Zn),c.ponSala(Rt,jn?"EN REVISIÓN":de,jn?"#b45309":null),c.ponRot(Rt,de,oe?Zn:"#ffffff",oe?"#fff":"#1f2937")}for(let Rt in c.zonas){let _e=c.zonas[Rt],oe=null;if(Rt[0]==="S"){let de=Ee.find(en=>en.a.psn===Rt.slice(1));de&&(oe=U[de.c])}else oe=xt(B.color[Rt]);if(Se){let de=Pe.find(en=>en.nodos?en.nodos.includes(Rt):Rt===(en.k==="P"?"H":"S"+en.k));oe=de?de.fase(d)<2?U.warn:U.ok:null}_e.visible=!!oe&&m!=="real",oe&&_e.material.color.set(oe)}for(let Rt in Be){let _e=Se?[]:Ee.filter(We=>Rt==="P"?["19","20"].includes(We.a.psn):We.a.psn===Rt),oe=[...new Set(_e.map(We=>t.sala(We.a)))],de=t.PSN[Rt],en=Rt==="P"?"Sala C7 / B7":[de.nal,de.int].filter(Boolean).join(" / "),Cn=oe.length?Rt==="P"?"Sala "+oe[0].slice(0,2):oe.length>1?oe.map(We=>We.slice(0,3)).join(" "):oe[0]:en,Vn=h.R.find(We=>We.k===Rt&&d>=We.t0&&d<Math.max(We.listo+2,We.t1));if(Vn){let We=d>=Vn.listo;c.ponSala(Rt,We?Vn.pasa:"EN REVISIÓN",We?null:"#b45309"),c.ponRot("S"+Rt,We?Vn.pasa+" ✓ lista":"En revisión",We?U.ok:"#b45309","#fff",void 0,1)}else c.ponSala(Rt,Rt==="P"?tn.tipo==="nal"?"C7A · C7B":"B7A · B7B":oe.length?oe[0]:en);Vn||c.ponRot("S"+Rt,Cn,oe.length?U[_e[0].c]:"#ffffff",oe.length?"#fff":"#475569",void 0,oe.length?1.1:.72)}for(let Rt in fe){let _e=t.avion(Rt,d),oe=_e&&h.V.find(de=>de.i===_e.i);c.ponRot("P"+Rt,Rt,oe&&!Se?"#0f172a":"#ffffff",oe&&!Se?"#fff":"#64748b",Se?void 0:oe?oe.nom:"libre")}z=_t}function G(){O.empieza();for(let B in fe){let $=X==="est"?null:t.avion(B,d),ct=$&&h.V.find(zt=>zt.i===$.i),_t=c.ponAvion(B,ct?{ancho:ct.ancho,al:ct.al,tipo:Cd(ct.a.v,ct.ancho)}:null,$?$.entra:0);if(nt.pinta(B,ct?$:null,_t,d),X!=="est"&&h.enEscena(d).some(zt=>!zt.llega&&d<zt.fin&&zt.a.bus&&zt.a.psn===B)){let zt=fe[B],Pe=zt.fijo[zt.fijo.length-1];O.pon("bus",Pe[0]+zt.esc[0]*2.35,Pe[1]+zt.esc[1]*2.35,zt.esc[1],-zt.esc[0])}}O.termina()}let Y=!0,Z=!1;function y(){let B=u.position,$=B.y<4.7+4+4.3&&B.y>4.7-1&&B.x>-1&&B.x<154&&Math.abs(B.z)<19.2;Z=$,c.CA.C.visible=m==="real"&&!($&&!(b&&x===2));let ct=m!=="real"||$&&!(b&&x===2)||jt();qt.hidden!==ct&&(qt.hidden=ct);let _t=m!=="real"?0:b&&x===2?Math.max(.85,E/100):E/100;c.CA.ponTrans(m==="real"&&($||jt())?1:_t),c.ponPisos(m==="real"&&!$&&!jt()?_t:0),Y=m==="real"&&($||_t<.3||jt());for(let Tt in c.rot)m==="real"&&Tt[0]==="P"&&!sn[Tt]&&(c.rot[Tt].material.opacity=1);c.letras.visible=m!=="real"||!$&&!b&&!Pt.on}let v=-1,C=0;function N(){o.shadowMap.enabled&&(C++,!(Math.abs(d-v)<1e-4&&!F)&&(Z&&C%30||a&&g&&C%3||(v=d,F=!1,o.shadowMap.needsUpdate=!0)))}let F=!0;function K(){let B=h.revisiones(d),$=m==="470"?.55:m==="870"?.45:-1;f.empieza(M,m==="470"?_t=>_t<$:m==="870"?_t=>_t>$:()=>!0,u),G(),Pt.dibuja();let ct=null;for(let _t=0;_t<4;_t++)!(Pt.on&&Pt.rol==="ins")&&h.eq.pos(_t,d,H)&&!(x===1&&b&&b.eq&&(b.q||0)===_t)&&(f.ponE(Cs[_t][0],H,{...Cs[_t][1],baja:_t===3&&B.some(Tt=>Tt.fase(d)===1),q:1e7+_t}),_t===2&&(ct=[H.x,H.z,H.f,H.g]),_t===3&&ct&&c.ponCorrea(0,ct,[H.x,H.z,H.f,H.g],M));if(X!=="est")for(let _t of h.enEscena(d)){let Tt=U[_t.c];for(let zt=0;zt<_t.N;zt++)h.pos(_t,zt,d,H)&&!(x===1&&b&&b.i===_t.i&&b.k===zt)&&f.pon(H,_t.semilla,zt,Tt,_t.i,Y)}c.correas(1),f.ms.opacity=m==="real"?.6:.25,f.termina()}function st(B){h.eq||h.arma(),e(".v3h").textContent=t.hhmm(Math.floor(d));let $=e(".v3ra");(document.activeElement!==$||g)&&($.value=d);let ct=performance.now();if(!B&&ct-L<400)return;L=ct;let _t=t.rango();$.min=_t[0],$.max=_t[1];let Tt=t.rutear(d),zt=h.enEscena(d).filter(yt=>yt.remoto?d<yt.fin:!0),Pe=h.revisiones(d),Ee=X==="est"?[]:zt.map(yt=>({v:yt,...yt.remoto?{ya:0,va:0}:h.cuenta(yt,d)})).filter(yt=>yt.v.remoto||yt.va||d<yt.v.fin),Se=yt=>{let A=yt.v;if(A.remoto)return"llega remoto, en bus";if(A.llega){let V=A.tr[Math.max(0,Math.min(A.tr.length-1,Math.floor(d/5)-Math.floor(A.a.ini/5)))];return V&&!V.ok&&d<A.fin?V.aun?"esperan a que abran las puertas":"sin camino: esperan en el puente":`${yt.ya} de ${A.N} ya salieron`}return A.roto?`detenidos en ${A.roto} dañada`:A.sinCam?"sin camino al puente":d<A.iniAb?`${yt.va} de ${A.N} en la sala`:`${yt.ya} de ${A.N} a bordo${A.a.bus?" del bus":""}`},be=e(".v3f"),Je=new Set([...Ee.map(yt=>String(yt.v.i)),"eq",...Pe.map(yt=>"r"+h.R.indexOf(yt))]);for(let yt of[...be.children])Je.has(yt.dataset.i)||yt.remove();for(let yt of[...be.querySelectorAll(".v3n")])yt.remove();let ve=h.eq.hace(d),tn=yt=>yt==="PA"?t.puntaSala(d).tipo==="nal"?"C7A":"B7A":yt==="PB"?t.puntaSala(d).tipo==="nal"?"C7B":"B7B":yt,jn=ve?ve.id?ve.va?`va a ${ve.ab?"abrir":"cerrar"} ${tn(ve.id)}`:`${ve.ab?"abre":"cierra"} ${tn(ve.id)}`:`${ve.va?"va a revisar":"revisa"} ${ve.proc.nodos?"el pasillo":"la sala "+ve.proc.pasa}`:"espera el próximo cambio",Zn=(yt,A,V,dt,ot)=>{let rt=[...be.children].find(Dt=>Dt.dataset.i===yt);return rt||(rt=document.createElement("button"),rt.type="button",rt.dataset.i=yt,rt.title=dt,rt.style.setProperty("--c","var(--warn)"),rt.innerHTML=`${A}<small></small>`),be.children[ot]!==rt&&be.insertBefore(rt,be.children[ot]||null),rt.lastChild.textContent!==V&&(rt.lastChild.textContent=V),rt};if(Zn("eq","<b>🦮 Inspector y seguridad</b>",jn,"Acompañar al inspector",0).classList.toggle("on",!!b?.eq),Pe.forEach((yt,A)=>{let V=yt.fase(d),dt=ve&&(ve.proc===yt||ve.id&&[...yt.cierra,...yt.abre].some(ot=>ot.id===ve.id));Zn("r"+h.R.indexOf(yt),`<b>${yt.nodos?"Pasillo":"Cambio de sala"}</b> ${n(yt.de)} → ${n(yt.pasa)}`,V===0?dt?"cierra las puertas anteriores":"espera al inspector":V===1?`en revisión · termina a las ${t.hhmm(Math.ceil(yt.listo))}`:V===2?"revisado; faltan puertas por abrir":"listo, con el camino habilitado","Acompañar al inspector",A+1)}),!Ee.length&&!Pe.length){let yt=X==="est"&&h.R.filter(A=>A.desde>d).sort((A,V)=>A.desde-V.desde)[0];be.insertAdjacentHTML("beforeend",`<span class="v3n">${X!=="est"?"No hay vuelos a esta hora":yt?`Nada en esterilización. Sigue ${n(yt.de)} → ${n(yt.pasa)}, a las ${t.hhmm(yt.t0)}`:h.R.length?"No quedan procesos de esterilización hoy":"Este día no tiene procesos de esterilización"}</span>`)}if(Ee.forEach((yt,A)=>{let V=yt.v.a,dt=Se(yt),ot=[yt.v.i,yt.v.c,V.psn,yt.v.nom].join("|"),rt=[...be.children].find(Ct=>Ct.dataset.i===String(yt.v.i));if(!rt||rt._id!==ot){let Ct=document.createElement("button");Ct.type="button",Ct.dataset.i=yt.v.i,Ct._id=ot,Ct.title="Acompañar a un pasajero",Ct.style.setProperty("--c",`var(--${yt.v.c})`),Ct.innerHTML=`<b>${yt.v.llega?"🛬":"🛫"} ${n(V.psn)}${yt.v.llega?"":" · "+n(t.sala(V))}</b> ${n(yt.v.nom)}<small></small>`,rt&&rt.replaceWith(Ct),rt=Ct}let Dt=A+Pe.length+1;be.children[Dt]!==rt&&be.insertBefore(rt,be.children[Dt]||null);let Wt=rt.lastChild;Wt.textContent!==dt&&(Wt.textContent=dt),rt.classList.toggle("mal",/sin camino|detenidos/.test(dt)),rt.classList.toggle("on",!!b&&b.i===yt.v.i)}),e(".v3seg [data-a=otro]").textContent=b?.eq?"Otro del equipo":"Otro pasajero",b?.eq)e(".v3seg span").textContent=b.q?`${Cs[b.q][2]} · el inspector ${jn}`:`Inspector · ${jn}`;else if(b){let yt=Ee.find(A=>A.v.i===b.i);yt&&(e(".v3seg span").textContent=`${yt.v.llega?"Desembarca":"Embarca"} · ${yt.v.nom} · ${yt.v.a.tipo==="int"?"internacional":"nacional"}`)}let Rt=Pe.filter(yt=>yt.tarde>.5&&d>=yt.t1&&d<yt.hasta).map(yt=>yt.nodos?`El pasillo (${yt.que}) todavía está en revisión y ya hay un vuelo que lo usa.`:`La sala ${yt.pasa} todavía está en revisión: los pasajeros entran desde las ${t.hhmm(Math.ceil(yt.hasta))}.`),_e=X==="est"?Rt:[...Rt,...Tt.mezcla,...Tt.rutas.filter(yt=>!yt.ok).map(yt=>`La ${yt.a.psn} no tiene camino sin cruzarse: ${yt.a.acc==="des"?"los pasajeros esperan en el puente":"el embarque no puede salir"}.`),...Tt.escMal.map(yt=>(t.st().danos||{})[yt]?`Esclusa ${yt} dañada: un embarque la necesita.`:`Esclusa ${yt} en conflicto: un embarque la pide abierta y otro cerrada.`)],oe=e(".v3al");oe.hidden=!_e.length;let de=_e.map(yt=>`<div>⚠ ${n(yt)}</div>`).join("");oe._h!==de&&(oe._h=de,oe.innerHTML=de);let en={nalD:0,nalE:0,intD:0,intE:0};for(let yt of h.V){if(yt.remoto||d<yt.a.ini-8)continue;let A=Ee.find(V=>V.v===yt);en[yt.c]+=A?A.ya:h.cuenta(yt,d).ya}let Cn=t.proximo(d),Vn={nal:0,int:0};for(let yt of Ee)Vn[yt.v.a.tipo]+=yt.va;let We=(yt,A,V)=>`<div class="v3k" style="--c:var(--${V})"><b>${A.toLocaleString("es-CO")}</b><span>${yt}</span></div>`,pc=[`<div class="v3ks">${We("nacionales que ya desembarcaron",en.nalD,"nalD")}${We("nacionales que ya embarcaron",en.nalE,"nalE")}${We("internacionales que ya llegaron a migración",en.intD,"intD")}${We("internacionales que ya embarcaron",en.intE,"intE")}</div>`,`<p><b>Ahora en los pasillos y salas:</b> ${Vn.nal} nacionales y ${Vn.int} internacionales.</p>`,`<p><b>Próximo cambio de puertas:</b> ${Cn?`${t.hhmm(Cn.t)} · ${[Cn.abre.length?"abrir "+Cn.abre.join(", "):"",Cn.cierra.length?"cerrar "+Cn.cierra.join(", "):""].filter(Boolean).join(" · ")} <button type="button" class="btn suave v3ir" data-t="${Cn.t}">Ver ese momento</button>`:"no hay más cambios en el día."}</p>`,h.R.length?`<details class="v3cs"><summary><b>Procesos de esterilización del día: ${h.R.length}</b></summary><ul>${h.R.map((yt,A)=>`<li><button type="button" class="btn suave v3rv" data-r="${A}">Ver</button><span><b>${t.hhmm(yt.t0)} · ${n(yt.de)} → ${n(yt.pasa)}</b> ${yt.nodos?"Listo":"Lista"} a las ${t.hhmm(Math.ceil(yt.hasta))}${yt.tarde>.5?`, <b class="tar">${Math.ceil(yt.tarde)} min después de la hora de ingreso</b>`:`; el ingreso es a las ${t.hhmm(yt.t1)}`}</span></li>`).join("")}</ul></details>`:"<p>No hay cambios de sala entre nacional e internacional en estos vuelos.</p>"],Rr=e(".v3inf");Rr.children.length||(Rr.innerHTML="<div></div>".repeat(4)),pc.forEach((yt,A)=>{let V=Rr.children[A];if(V._h!==yt){let dt=V.querySelector("details")?.open;V._h=yt,V.innerHTML=yt,dt&&(V.querySelector("details").open=!0)}})}e(".v3f").onclick=B=>{let $=B.target.closest("button");$&&($.dataset.i==="eq"?gt():$.dataset.i[0]==="r"?Ut(+$.dataset.i.slice(1)):Nt(+$.dataset.i))},e(".v3inf").onclick=B=>{let $=B.target.closest(".v3rv");if($){d=h.R[+$.dataset.r].desde,t.ponT(d,!0),Ut(+$.dataset.r),r.scrollIntoView({block:"center",behavior:"smooth"});return}let ct=B.target.closest(".v3ir");ct&&(d=+ct.dataset.t-.4,t.ponT(d,!0),g||ht(!0),T=!0,st(!0))};let it=new ya,lt=new It,vt=null;s.addEventListener("pointerdown",B=>{vt=[B.clientX,B.clientY,performance.now(),B.isPrimary]}),s.addEventListener("pointerup",B=>{if(!vt||!vt[3]||b||Pt.on||Math.hypot(B.clientX-vt[0],B.clientY-vt[1])>7||performance.now()-vt[2]>500)return;let $=s.getBoundingClientRect();lt.set((B.clientX-$.left)/$.width*2-1,1-(B.clientY-$.top)/$.height*2);let ct=new j,_t=null;if(c.letras.visible)for(let Se in c.rot){let be=c.rot[Se];if(!be.visible||!Qe[Se]||be.userData.tapa)continue;ct.copy(be.position).project(u);let Je=(ct.x-lt.x)*$.width/2+be.userData.dx,ve=(ct.y-lt.y)*$.height/2+be.userData.dy,tn=Math.hypot(Je,ve);ct.z<1&&Math.abs(Je)<30&&Math.abs(ve)<20&&(!_t||tn<_t.d)&&(_t={d:tn,k:Se})}if(_t){At(_t.k);return}let Tt=null,zt=f.px;for(let Se=0;Se<f.n;Se++){ct.set(zt[Se*3],zt[Se*3+1]+1.1,zt[Se*3+2]).project(u);let be=Math.hypot((ct.x-lt.x)*$.width/2,(ct.y-lt.y)*$.height/2);ct.z<1&&be<20&&(!Tt||ct.z<Tt.z-5e-4||be<Tt.d&&ct.z<Tt.z+5e-4)&&(Tt={d:be,z:ct.z,q:f.quien[Se]})}if(Tt&&Tt.q>=1e7){gt(Tt.q-1e7);return}if(Tt){Nt(Math.floor(Tt.q/1e3),Tt.q%1e3);return}it.setFromCamera(lt,u);let Pe=Object.values(c.puertas).filter(Se=>Se.G.visible).map(Se=>Se.caja),Ee=it.intersectObjects(Pe)[0];Ee&&Qe[Ee.object.userData.puerta]&&At(Ee.object.userData.puerta)});function At(B){t.ciclar(B),k()&&!document.getElementById("aviso").hidden&&e(".v3full").click()}let k=()=>document.fullscreenElement===r||r.classList.contains("v3todo");e(".v3full").onclick=()=>{k()?(document.fullscreenElement&&document.exitFullscreen(),r.classList.remove("v3todo")):r.requestFullscreen?r.requestFullscreen().catch(()=>r.classList.add("v3todo")):r.classList.add("v3todo"),setTimeout(pt,60)},document.addEventListener("fullscreenchange",()=>setTimeout(pt,60));function pt(){let B=r.clientWidth,$=r.clientHeight;if(!B||!$||B===S&&$===w)return;let ct=Et();S=B,w=$,o.setSize(B,$,!1),u.aspect=B/$,u.updateProjectionMatrix(),T=!0,ct!==Et()&&["gen","planta"].includes(R)&&Lt(R,!1)}new ResizeObserver(pt).observe(r);let Mt=!0;new IntersectionObserver(B=>{Mt=B[0].isIntersecting,T=!0}).observe(r);let wt=new j;function Ot(){let B=w/(2*Math.tan(u.fov*Math.PI/360)),$=[],ct=[],_t=Tt=>sn[Tt]?0:Qe[Tt]||Ne[Tt]?1:Tt[0]==="P"?2:Tt[0]==="S"?3:4;for(let Tt in c.rot){let zt=c.rot[Tt];zt.visible&&(wt.copy(zt.position).project(u),!(wt.z>1)&&$.push({k:Tt,s:zt,x:wt.x*S/2,y:wt.y*w/2,w:zt.scale.x*B,h:zt.scale.y*B,p:_t(Tt),z:wt.z}))}$.sort((Tt,zt)=>Tt.p-zt.p||Tt.z-zt.z);for(let Tt of $){let{w:zt,h:Pe}=Tt,Ee=null;for(let[tn,jn]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2]]){let Zn=tn*(zt*.75+4),Rt=jn*(Pe*.8+3),_e=Tt.x+Zn,oe=Tt.y+Rt;if(!ct.some(de=>Math.abs(de.x-_e)<(de.w+zt)/2-1&&Math.abs(de.y-oe)<(de.h+Pe)/2-1)){Ee=[Zn,Rt,_e,oe];break}}Tt.s.userData.tapa=!Ee;let[Se,be,Je,ve]=Ee||[1e5,0,0,0];Tt.s.userData.dx=Se,Tt.s.userData.dy=be,Tt.s.center.set(.5-Se/zt,.5-be/Pe),Ee&&ct.push({x:Je,y:ve,w:zt,h:Pe})}}let Ft=0;function te(B){requestAnimationFrame(te);let $=Math.min(.1,(B-D)/1e3);D=B,!(!P||!Mt||document.hidden||!i.offsetParent)&&(bt($),g&&($>.05?Ft++:Ft=Math.max(0,Ft-.5),Ft>40&&l>.8&&(l=Math.max(.8,l*.8),o.setPixelRatio(l),o.setSize(S,w,!1),Ft=0,l<1&&o.shadowMap.enabled&&(o.shadowMap.enabled=!1,c.sol.castShadow=!1))))}function bt(B){let $=T;if(g){d+=B*_/60;let _t=t.rango();if(d>=_t[1]&&(d=_t[1],ht(!1)),X==="est"&&g){let Tt=h.eq.salta(d);Tt===null?ht(!1):Tt>d&&(d=Tt,z=-1,b&&(b.p=null))}$=!0}if(h.arma()&&(z=-1,$=!0),I){I.k=Math.min(1,I.k+B/.9);let _t=I.k*I.k*(3-2*I.k);u.position.lerpVectors(I.p0,I.p1,_t),p.target.lerpVectors(I.m0,I.m1,_t),u.lookAt(p.target),I.k>=1&&(I=null),$=!0}if(Pt.on?Pt.paso(B):b?W(B):I||p.update(),c.mueve(B*(g?Math.max(1,Math.min(6,_/4)):1))&&($=!0),!$&&!T)return;T=!1;let ct=Math.floor(d/5)*5;ct!==z||g?(ct!==z&&t.ponT(d,!1),(ct!==z||performance.now()-(q.u||0)>250)&&(q.u=performance.now(),q())):q(),c.hora(d),y(),K(),N(),c.letras.visible&&(u.updateMatrixWorld(),Ot()),o.render(c.S,u),st()}return pt(),St(m,!0),Lt("gen",!1),u.position.copy(I.p1),p.target.copy(I.m1),I=null,f.listo=()=>{T=!0},requestAnimationFrame(te),{sync(){let B=t.st().t;(Math.floor(B)!==Math.floor(d)&&!g||g&&Math.abs(B-d)>1)&&(d=B),T=!0,z=-1,st(!0)},tema(){ft(),T=!0,z=-1},modo(B){B!==X&&(h.arma(),X=B,Qt(!0),e(".v3inf").hidden=B==="est",e(".v3ley").hidden=B==="est",B==="est"&&_>5&&tt(5),T=!0,z=-1,e(".v3f").innerHTML="",St(B==="est"?"todo":"real",!0),Lt("gen",!1),st(!0),pt())},proceso(B){h.arma();let $=h.R.findIndex(ct=>ct.id===B);$<0||(d=h.R[$].desde,t.ponT(d,!0),Ut($))},orden(){return h.arma(),h.eq},ver(B){P=B,!B&&g&&ht(!1),T=!0,B&&setTimeout(pt,30)},play(){ht(!g)},anda:()=>g,prueba:{AN:Pt,EQ:O,PL:nt,set trans(B){E=B,T=!0},set ojo(B){x=B,b&&(b.p=null),T=!0},SALA:Be,api:t,PUESTO:cc,F:h,E:c,G:f,cam:u,ctl:p,render:o,camara:Lt,ponVista:St,seguir:Nt,seguirEq:gt,seguirRev:Ut,paso:bt,ponT(B){d=B,T=!0,z=-1},get t(){return d},o:H}}}window.SG3D={crea:ev};})();

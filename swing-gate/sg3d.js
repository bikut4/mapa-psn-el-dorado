/* Swing gate 3D: archivo armado desde swing-gate/src3d. Incluye three.js r188 (licencia MIT, © three.js authors). */
(()=>{var Vn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Kn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Xu=0,qc=1,qu=2;var ms=1,Yu=2,ur=3,Ji=0,en=1,Ye=2,gs=0,fr=1,Yc=2,Zc=3,jc=4,Zu=5;var _s=100,ju=101,$u=102,Ju=103,Ku=104,Qu=200,tf=201,ef=202,nf=203,$c=204,Jc=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,uf=213,ff=214,xo=0,vo=1,yo=2,Zs=3,Mo=4,So=5,bo=6,To=7,Ko=0,df=1,pf=2,vi=0,Kc=1,Qc=2,th=3,eh=4,nh=5,ih=6,va=7;var sh=300,Ui=301,Ki=302,ya=303,Ma=304,ui=1e3,ci=1001,Ao=1002,We=1003,Qo=1004;var rh=1005;var An=1006,mf=1007;var xs=1008;var En=1009,ah=1010,oh=1011,dr=1012,tl=1013,Qn=1014,mn=1015,ti=1016,el=1017,nl=1018,vs=1020,lh=35902,ch=35899,hh=1021,uh=1022,Un=1023,fi=1026,yi=1027,il=1028,sl=1029,Qi=1030,rl=1031;var al=1033,Sa=33776,ba=33777,Ta=33778,Aa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,fl=37492,dl=37496,pl=37488,ml=37489,wa=37490,gl=37491,_l=37808,xl=37809,vl=37810,yl=37811,Ml=37812,Sl=37813,bl=37814,Tl=37815,Al=37816,wl=37817,El=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,Ea=36285,Fl=36286;var kr=2300,wo=2301,go=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var gf=3200;var Ra=0,_f=1,Fi="",$e="srgb",Gr="srgb-linear",Vr="linear",we="srgb";var _o=7680;var xf=519,vf=512,yf=513,Mf=514,fh=515,Sf=516,bf=517,dh=518,ph=519,mh=35044,ys=35048;var gh="300 es",zn=2e3,js=2001;function Xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qd.Float16Array=Float16Array);function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Hr("canvas");return i.style.display="block",i}var su={},$s=null;function Wr(...i){let t="THREE."+i.shift();$s?$s("log",t,...i):console.log(t,...i)}function Af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Af(i);let t="THREE."+i.shift();if($s)$s("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=Af(i);let t="THREE."+i.shift();if($s)$s("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hi(...i){let t=i.join(" ");t in su||(su[t]=!0,Zt(...i))}function wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ef={[xo]:xo,[yo]:bo,[Mo]:Mo,[Zs]:So,[vo]:vo,[bo]:yo,[To]:To,[So]:Zs},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ru=1234567,Fr=Math.PI/180,Js=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function _h(i,t){return(i%t+t)%t}function Zd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function jd(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function $d(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function Jd(i,t=1){return t-Math.abs(_h(i,t*2)-t)}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ep(i,t){return i+Math.random()*(t-i)}function np(i){return i*(.5-Math.random())}function ip(i){i!==void 0&&(ru=i);let t=ru+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sp(i){return i*Fr}function rp(i){return i*Js}function ap(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function op(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ca(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),f=a((t+n)/2),h=r((t-n)/2),u=a((t-n)/2),p=r((n-t)/2),d=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*f,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*f,o*c);break;case"XZX":i.set(o*f,l*d,l*p,o*c);break;case"YXY":i.set(l*p,o*f,l*d,o*c);break;case"ZYZ":i.set(l*d,l*p,o*f,o*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ms={DEG2RAD:Fr,RAD2DEG:Js,generateUUID:Oi,clamp:ae,euclideanModulo:_h,mapLinear:Zd,inverseLerp:jd,lerp:Or,damp:$d,pingpong:Jd,smoothstep:Kd,smootherstep:Qd,randInt:tp,randFloat:ep,randFloatSpread:np,seededRandom:ip,degToRad:sp,radToDeg:rp,isPowerOfTwo:ap,ceilPowerOfTwo:op,floorPowerOfTwo:Ca,setQuaternionFromProperEuler:lp,normalize:vh,denormalize:xh},Ah=class Ah{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ah.prototype.isVector2=!0;var wt=Ah,wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],d=r[a+2],_=r[a+3];if(h!==_||l!==u||c!==p||f!==d){let m=l*u+c*p+f*d+h*_;m<0&&(u=-u,p=-p,d=-d,_=-_,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,o=Math.sin(o*M)/T,l=l*g+u*o,c=c*g+p*o,f=f*g+d*o,h=h*g+_*o}else{l=l*g+u*o,c=c*g+p*o,f=f*g+d*o,h=h*g+_*o;let M=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=M,c*=M,f*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],h=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+f*h+l*p-c*u,t[e+1]=l*d+f*u+c*h-o*p,t[e+2]=c*d+f*p+o*u-l*h,t[e+3]=f*d-o*h-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),h=o(r/2),u=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*p*d,this._y=c*p*h-u*f*d,this._z=c*f*d+u*p*h,this._w=c*f*h-u*p*d;break;case"YXZ":this._x=u*f*h+c*p*d,this._y=c*p*h-u*f*d,this._z=c*f*d-u*p*h,this._w=c*f*h+u*p*d;break;case"ZXY":this._x=u*f*h-c*p*d,this._y=c*p*h+u*f*d,this._z=c*f*d+u*p*h,this._w=c*f*h-u*p*d;break;case"ZYX":this._x=u*f*h-c*p*d,this._y=c*p*h+u*f*d,this._z=c*f*d-u*p*h,this._w=c*f*h+u*p*d;break;case"YZX":this._x=u*f*h+c*p*d,this._y=c*p*h+u*f*d,this._z=c*f*d-u*p*h,this._w=c*f*h-u*p*d;break;case"XZY":this._x=u*f*h-c*p*d,this._y=c*p*h-u*f*d,this._z=c*f*d+u*p*h,this._w=c*f*h+u*p*d;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},wh=class wh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+l*c+a*h-o*f,this.y=n+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lc.copy(this).projectOnVector(t),this.sub(lc)}reflect(t){return this.sub(lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};wh.prototype.isVector3=!0;var q=wh,lc=new q,au=new wn,Eh=class Eh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],h=n[7],u=n[2],p=n[5],d=n[8],_=s[0],m=s[3],g=s[6],M=s[1],T=s[4],S=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*_+o*M+l*w,r[3]=a*m+o*T+l*b,r[6]=a*g+o*S+l*v,r[1]=c*_+f*M+h*w,r[4]=c*m+f*T+h*b,r[7]=c*g+f*S+h*v,r[2]=u*_+p*M+d*w,r[5]=u*m+p*T+d*b,r[8]=u*g+p*S+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,p=c*r-a*l,d=e*h+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=h*_,t[1]=(s*c-f*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eh.prototype.isMatrix3=!0;var te=Eh,cc=new te,ou=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gr]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:we,toXYZ:ou,fromXYZ:lu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var me=cp();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=Hr("canvas")),Rs.width=t.width,Rs.height=t.height;let s=Rs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hp=0,Ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hc(s[a].image)):r.push(hc(s[a]))}else r=hc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var up=0,uc=new q,pn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=An,a=xs,o=Un,l=En,c=i.DEFAULT_ANISOTROPY,f=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Oi(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ui:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ui:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=sh;pn.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],p=l[5],d=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(p+1)/2,w=(g+1)/2,b=(f+u)/4,v=(h+_)/4,R=(d+m)/4;return T>S&&T>w?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=v/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-d)*(m-d)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(m-d)/M,this.y=(h-_)/M,this.z=(u-f)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Pe=Rh,Ro=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jo=class Jo{constructor(t,e,n,s,r,a,o,l,c,f,h,u,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,h,u,p,d,_,m)}set(t,e,n,s,r,a,o,l,c,f,h,u,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=h,g[14]=u,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*h,d=o*f,_=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,p=l*h,d=c*f,_=c*h;e[0]=u+_*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=p*o-d,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,p=l*h,d=c*f,_=c*h;e[0]=u-_*o,e[4]=-a*h,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*f,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,p=a*h,d=o*f,_=o*h;e[0]=l*f,e[4]=d*c-p,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,d=o*l,_=o*c;e[0]=l*f,e[4]=_-u*h,e[8]=d*h+p,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*h+d,e[10]=u-_*h}else if(t.order==="XZY"){let u=a*l,p=a*c,d=o*l,_=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+_,e[5]=a*f,e[9]=p*h-d,e[2]=d*h-p,e[6]=o*f,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fp,t,dp)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Vi.crossVectors(n,Cn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Vi.crossVectors(n,Cn)),Vi.normalize(),Ba.crossVectors(Cn,Vi),s[0]=Vi.x,s[4]=Ba.x,s[8]=Cn.x,s[1]=Vi.y,s[5]=Ba.y,s[9]=Cn.y,s[2]=Vi.z,s[6]=Ba.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],h=n[5],u=n[9],p=n[13],d=n[2],_=n[6],m=n[10],g=n[14],M=n[3],T=n[7],S=n[11],w=n[15],b=s[0],v=s[4],R=s[8],O=s[12],P=s[1],U=s[5],z=s[9],C=s[13],I=s[2],N=s[6],W=s[10],F=s[14],tt=s[3],$=s[7],J=s[11],it=s[15];return r[0]=a*b+o*P+l*I+c*tt,r[4]=a*v+o*U+l*N+c*$,r[8]=a*R+o*z+l*W+c*J,r[12]=a*O+o*C+l*F+c*it,r[1]=f*b+h*P+u*I+p*tt,r[5]=f*v+h*U+u*N+p*$,r[9]=f*R+h*z+u*W+p*J,r[13]=f*O+h*C+u*F+p*it,r[2]=d*b+_*P+m*I+g*tt,r[6]=d*v+_*U+m*N+g*$,r[10]=d*R+_*z+m*W+g*J,r[14]=d*O+_*C+m*F+g*it,r[3]=M*b+T*P+S*I+w*tt,r[7]=M*v+T*U+S*N+w*$,r[11]=M*R+T*z+S*W+w*J,r[15]=M*O+T*C+S*F+w*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],M=l*p-c*u,T=o*p-c*h,S=o*u-l*h,w=a*p-c*f,b=a*u-l*f,v=a*h-o*f;return e*(_*M-m*T+g*S)-n*(d*M-m*w+g*b)+s*(d*T-_*w+g*v)-r*(d*S-_*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],M=e*o-n*a,T=e*l-s*a,S=e*c-r*a,w=n*l-s*o,b=n*c-r*o,v=s*c-r*l,R=f*_-h*d,O=f*m-u*d,P=f*g-p*d,U=h*m-u*_,z=h*g-p*_,C=u*g-p*m,I=M*C-T*z+S*U+w*P-b*O+v*R;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return t[0]=(o*C-l*z+c*U)*N,t[1]=(s*z-n*C-r*U)*N,t[2]=(_*v-m*b+g*w)*N,t[3]=(u*b-h*v-p*w)*N,t[4]=(l*P-a*C-c*O)*N,t[5]=(e*C-s*P+r*O)*N,t[6]=(m*S-d*v-g*T)*N,t[7]=(f*v-u*S+p*T)*N,t[8]=(a*z-o*P+c*R)*N,t[9]=(n*P-e*z-r*R)*N,t[10]=(d*b-_*S+g*M)*N,t[11]=(h*S-f*b-p*M)*N,t[12]=(o*O-a*U-l*R)*N,t[13]=(e*U-n*O+s*R)*N,t[14]=(_*T-d*w-m*M)*N,t[15]=(f*w-h*T+u*M)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,p=r*f,d=r*h,_=a*f,m=a*h,g=o*h,M=l*c,T=l*f,S=l*h,w=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*w,s[1]=(p+S)*w,s[2]=(d-T)*w,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(u+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(d+T)*v,s[9]=(m-M)*v,s[10]=(1-(u+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,f=1/o,h=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(l)d=r/(a-r),_=a*r/(a-r);else if(o===zn)d=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===js)d=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,f=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(l)d=1/(a-r),_=a/(a-r);else if(o===zn)d=-2/(a-r),_=-(a+r)/(a-r);else if(o===js)d=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jo.prototype.isMatrix4=!0;var ve=Jo,Cs=new q,Yn=new ve,fp=new q(0,0,0),dp=new q(1,1,1),Vi=new q,Ba=new q,Cn=new q,cu=new ve,hu=new wn,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hu.setFromEuler(this),this.setFromQuaternion(hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pp=0,uu=new q,Ps=new wn,Ei=new ve,za=new q,wr=new q,mp=new q,gp=new wn,fu=new q(1,0,0),du=new q(0,1,0),pu=new q(0,0,1),mu={type:"added"},_p={type:"removed"},Is={type:"childadded",child:null},fc={type:"childremoved",child:null},dc=!0,pc=!0,tn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new di,n=new wn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new te}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=pc,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(fu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(pu,t)}translateOnAxis(t,e){return uu.copy(t).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(wr,za,this.up):Ei.lookAt(za,wr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(Ei),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mu),Is.child=t,this.dispatchEvent(Is),Is.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),fc.child=t,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pc=t}};tn.DEFAULT_UP=new q(0,1,0);var qe=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=_h(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mc(a,r,t+1/3),this.g=mc(a,r,t),this.b=mc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return me.workingToColorSpace(yn.copy(this),t),Math.round(ae(yn.r*255,0,255))*65536+Math.round(ae(yn.g*255,0,255))*256+Math.round(ae(yn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=$e){me.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(rs),Zn.s===0&&(Zn.h=rs.h),rs.s===0&&(rs.h=Zn.h);let n=Or(Zn.h,rs.h,e),s=Or(Zn.s,rs.s,e),r=Or(Zn.l,rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Xt;Xt.NAMES=Rf;var qr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new q,Ri=new q,gc=new q,Ci=new q,Ls=new q,Ds=new q,gu=new q,_c=new q,xc=new q,vc=new q,yc=new Pe,Mc=new Pe,Sc=new Pe,er=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ri.subVectors(n,e),gc.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Ri),l=jn.dot(gc),c=Ri.dot(Ri),f=Ri.dot(gc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*f)*u,d=(a*f-o*l)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ci.x),l.addScaledVector(a,Ci.y),l.addScaledVector(o,Ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return yc.setScalar(0),Mc.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(t,e),Mc.fromBufferAttribute(t,n),Sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(Mc,r.y),a.addScaledVector(Sc,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ri.subVectors(t,e),jn.cross(Ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),jn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ls.subVectors(s,n),Ds.subVectors(r,n),_c.subVectors(t,n);let l=Ls.dot(_c),c=Ds.dot(_c);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,s);let f=Ls.dot(xc),h=Ds.dot(xc);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ls,a);vc.subVectors(t,r);let p=Ls.dot(vc),d=Ds.dot(vc);if(d>=0&&p<=d)return e.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Ds,o);let m=f*d-p*h;if(m<=0&&h-f>=0&&p-d>=0)return gu.subVectors(r,s),o=(h-f)/(h-f+(p-d)),e.copy(s).addScaledVector(gu,o);let g=1/(m+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Er),Ga.subVectors(this.max,Er),Ns.subVectors(t.a,Er),Us.subVectors(t.b,Er),Fs.subVectors(t.c,Er),!bc(vp,Ns,Us,Fs,Ga)))return!1;Hi.subVectors(Us,Ns),Wi.subVectors(Fs,Us),as.subVectors(Ns,Fs);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-as.z,as.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,as.z,0,-as.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-as.y,as.x,0];return bc(e,Ns,Us,Fs,Ga)?(Va.crossVectors(Hi,Wi),e=[Va.x,Va.y,Va.z],bc(e,Ns,Us,Fs,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new q,new q,new q,new q,new q,new q,new q,new q],$n=new q,ka=new pi,Ns=new q,Us=new q,Fs=new q,Hi=new q,Wi=new q,as=new q,Er=new q,Ga=new q,Va=new q,os=new q,vp=[1,0,0,0,1,0,0,0,1];function bc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){os.fromArray(i,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=t.dot(os),c=e.dot(os),f=n.dot(os);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ke=new q,Ha=new wt,yp=0,dn=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vh(t,this.array)}};var nr=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ir=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=new pi,Rr=new q,Tc=new q,mi=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Tc)),this.expandByPoint(Rr.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sp=0,Bn=new ve,Ac=new tn,Os=new q,Pn=new pi,Cr=new pi,oi=new q,Wa=new q,Xa=new q,Fe=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xd(t)?ir:nr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Ac.lookAt(t),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wa.addVectors(this.boundingBox.min,Pn.min),Xa.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Wa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wa.addVectors(Pn.min,Cr.min),Xa.addVectors(Pn.max,Cr.max),Pn.expandByPoint(Wa),Pn.expandByPoint(Xa)):(Pn.expandByPoint(Cr.min),Pn.expandByPoint(Cr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)oi.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(t,c),oi.add(Os)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new q,l[O]=new q;let f=new q,h=new q,u=new q,p=new wt,d=new wt,_=new wt,m=new q,g=new q;function M(O,P,U){c[O]=c[P]=c[U]=1,f.fromBufferAttribute(n,O),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,O),d.fromBufferAttribute(r,P),_.fromBufferAttribute(r,U),h.sub(f),u.sub(f),d.sub(p),_.sub(p);let z=1/(d.x*_.y-_.x*d.y);isFinite(z)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(z),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(z),o[O].add(m),o[P].add(m),o[U].add(m),l[O].add(g),l[P].add(g),l[U].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let O=0,P=T.length;O<P;++O){let U=T[O],z=U.start,C=U.count;for(let I=z,N=Math.min(t.count,z+C);I<N;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new q,w=new q,b=new q,v=new q;function R(O){b.fromBufferAttribute(s,O),v.copy(b);let P=o[O];S.copy(P),S.sub(b.multiplyScalar(b.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),w.crossVectors(v,P);let z=w.dot(l[O])<0?-1:1;a.setXYZW(O,S.x,S.y,S.z,z)}for(let O=0,P=n.count;O<P;++O)c[O]&&R(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,f=new q,h=new q;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(f),l.add(f),c.add(f),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),p=0,d=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let g=0;g<f;g++)u[d++]=c[p++]}return new dn(u,f,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,p=h.length;u<p;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mh,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_u(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_u(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _u(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new q,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ol(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new dn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vh(t,this.data.array)}},wc=new q,bp=new q,Tp=new te,In=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Tp.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ap=0,gi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=fr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Jc,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new In().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qi=class extends gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Pr=new q,zs=new q,ks=new q,Gs=new wt,Ir=new wt,Cf=new ve,qa=new q,Lr=new q,Ya=new q,xu=new wt,Ec=new wt,vu=new wt,us=class extends tn{constructor(t=new qi){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new sr(n,3,0,!1)),Bs.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Za(qa.set(-.5,-.5,0),ks,a,zs,s,r),Za(Lr.set(.5,-.5,0),ks,a,zs,s,r),Za(Ya.set(.5,.5,0),ks,a,zs,s,r),xu.set(0,0),Ec.set(1,0),vu.set(1,1);let o=t.ray.intersectTriangle(qa,Lr,Ya,!1,Pr);if(o===null&&(Za(Lr.set(-.5,.5,0),ks,a,zs,s,r),Ec.set(0,1),o=t.ray.intersectTriangle(qa,Ya,Lr,!1,Pr),o===null))return;let l=t.ray.origin.distanceTo(Pr);l<t.near||l>t.far||e.push({distance:l,point:Pr.clone(),uv:er.getInterpolation(Pr,qa,Lr,Ya,xu,Ec,vu,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Za(i,t,e,n,s,r){Gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Gs.x-s*Gs.y,Ir.y=s*Gs.x+r*Gs.y):Ir.copy(Gs),i.copy(t),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(Cf)}var Ii=new q,Rc=new q,ja=new q,$a=new q,fs=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rc.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),$a.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ja),o=$a.dot(this.direction),l=-$a.dot(ja),c=$a.lengthSq(),f=Math.abs(1-a*a),h,u,p,d;if(f>0)if(h=a*l-o,u=a*o-l,d=r*f,h>=0)if(u>=-d)if(u<=d){let _=1/f;h*=_,u*=_,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-d?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=d?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Rc).addScaledVector(ja,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,p=t.z-a.z,d=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,T=n.z-a.z,S=Math.abs(l),w=Math.abs(c),b=Math.abs(f),v,R,O,P,U,z,C,I,N,W,F,tt;if(S>=w&&S>=b?(O=l,z=h,N=d,tt=g,l>=0?(v=c,R=f,P=u,U=p,C=_,I=m,W=M,F=T):(v=f,R=c,P=p,U=u,C=m,I=_,W=T,F=M)):w>=b?(O=c,z=u,N=_,tt=M,c>=0?(v=f,R=l,P=p,U=h,C=m,I=d,W=T,F=g):(v=l,R=f,P=h,U=p,C=d,I=m,W=g,F=T)):(O=f,z=p,N=m,tt=T,f>=0?(v=l,R=c,P=h,U=u,C=d,I=_,W=g,F=M):(v=c,R=l,P=u,U=h,C=_,I=d,W=M,F=g)),O===0)return null;let $=v/O,J=R/O,it=1/O,ht=P-$*z,yt=U-J*z,at=C-$*N,gt=I-J*N,Rt=W-$*tt,It=F-J*tt,Tt=Rt*gt-It*at,Bt=ht*It-yt*Rt,jt=at*yt-gt*ht;if(s){if(Tt<0||Bt<0||jt<0)return null}else if((Tt<0||Bt<0||jt<0)&&(Tt>0||Bt>0||jt>0))return null;let xt=Tt+Bt+jt;if(xt===0)return null;let qt=it*(Tt*z+Bt*N+jt*tt);return(xt>0?qt<0:qt>0)?null:this.at(qt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new ve,ls=new fs,Ja=new mi,Mu=new q,Ka=new q,Qa=new q,to=new q,Su=new q,bu=new q,Tu=new q,eo=new wt,no=new wt,io=new wt,Cc=new Pe,so=new Pe,Au=new q,ro=new q,Qt=class extends tn{constructor(t=new Fe,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){so.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(Cc.fromBufferAttribute(a[c],e),o?so.addScaledVector(Cc,h):so.addScaledVector(Cc.sub(n),h))}n.add(so)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Ja.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Ja,Mu)===null||ls.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),ls.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let m=u[d],g=a[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,w=T;S<w;S+=3){let b=o.getX(S),v=o.getX(S+1),R=o.getX(S+2);s=ao(this,g,t,n,c,f,h,b,v,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let M=o.getX(m),T=o.getX(m+1),S=o.getX(m+2);s=ao(this,a,t,n,c,f,h,M,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=u.length;d<_;d++){let m=u[d],g=a[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=M,w=T;S<w;S+=3){let b=S,v=S+1,R=S+2;s=ao(this,g,t,n,c,f,h,b,v,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let M=m,T=m+1,S=m+2;s=ao(this,a,t,n,c,f,h,M,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function wp(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:i}}function ao(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ka),i.getVertexAttribute("position",l,Qa),i.getVertexAttribute("position",c,to);let f=wp(i,t,e,n,Ka,Qa,to,Au);if(f){let h=new q;er.getBarycoord(Au,Ka,Qa,to,h),s&&(i.getVertexAttribute("uv",o,eo),i.getVertexAttribute("uv",l,no),i.getVertexAttribute("uv",c,io),f.uv=new wt().addScaledVector(eo,h.x).addScaledVector(no,h.y).addScaledVector(io,h.z)),r&&(i.getVertexAttribute("uv1",o,eo),i.getVertexAttribute("uv1",l,no),i.getVertexAttribute("uv1",c,io),f.uv1=new wt().addScaledVector(eo,h.x).addScaledVector(no,h.y).addScaledVector(io,h.z)),a&&(i.getVertexAttribute("normal",o,Su),i.getVertexAttribute("normal",l,bu),i.getVertexAttribute("normal",c,Tu),f.normal=new q().addScaledVector(Su,h.x).addScaledVector(bu,h.y).addScaledVector(Tu,h.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new q,materialIndex:0};er.getNormal(Ka,Qa,to,u.normal),f.face=u,f.barycoord=h}return f}var ds=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,f=We,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new ve,wu=new ve,oo=[],Eu=new pi,Ep=new ve,Dr=new Qt,Nr=new mi,_i=class extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ep)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Eu.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Eu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Nr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),wu.multiplyMatrices(n,Vs),Dr.matrixWorld=wu,Dr.raycast(t,oo);for(let a=0,o=oo.length;a<o;a++){let l=oo[a];l.instanceId=r,l.object=this,e.push(l)}oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,il,mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new mi,Rp=new wt(.5,.5),lo=new q,xi=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],M=r[12],T=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-a,p-f,g-d,w-M).normalize(),s[1].setComponents(c+a,p+f,g+d,w+M).normalize(),s[2].setComponents(c+o,p+h,g+_,w+T).normalize(),s[3].setComponents(c-o,p-h,g-_,w-T).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,g-m,w-S).normalize();else if(s[4].setComponents(c-l,p-u,g-m,w-S).normalize(),e===zn)s[5].setComponents(c+l,p+u,g+m,w+S).normalize();else if(e===js)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=Rp.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ve,Po=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new xi),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Zr=class extends pn{constructor(t=[],e=Ui,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ni=class extends pn{constructor(t,e,n=Qn,s,r,a,o=We,l=We,c,f=fi,h=1){if(f!==fi&&f!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends Ni{constructor(t,e=Qn,n=Ui,s,r,a=We,o=We,l,c=fi){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$r=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ie=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(h,2));function d(_,m,g,M,T,S,w,b,v,R,O){let P=S/v,U=w/R,z=S/2,C=w/2,I=b/2,N=v+1,W=R+1,F=0,tt=0,$=new q;for(let J=0;J<W;J++){let it=J*U-C;for(let ht=0;ht<N;ht++){let yt=ht*P-z;$[_]=yt*M,$[m]=it*T,$[g]=I,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[g]=b>0?1:-1,f.push($.x,$.y,$.z),h.push(ht/v),h.push(1-J/R),F+=1}}for(let J=0;J<R;J++)for(let it=0;it<v;it++){let ht=u+it+N*J,yt=u+it+N*(J+1),at=u+(it+1)+N*(J+1),gt=u+(it+1)+N*J;l.push(ht,yt,gt),l.push(yt,at,gt),tt+=6}o.addGroup(p,tt,O),p+=tt,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Jr=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,f=new wt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],p=[],d=0,_=[],m=n/2,g=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(p,2));function M(){let S=new q,w=new q,b=0,v=(e-t)/n;for(let R=0;R<=r;R++){let O=[],P=R/r,U=P*(e-t)+t;for(let z=0;z<=s;z++){let C=z/s,I=C*l+o,N=Math.sin(I),W=Math.cos(I);w.x=U*N,w.y=-P*n+m,w.z=U*W,h.push(w.x,w.y,w.z),S.set(N,v,W).normalize(),u.push(S.x,S.y,S.z),p.push(C,1-P),O.push(d++)}_.push(O)}for(let R=0;R<s;R++)for(let O=0;O<r;O++){let P=_[O][R],U=_[O+1][R],z=_[O+1][R+1],C=_[O][R+1];(t>0||O!==0)&&(f.push(P,U,C),b+=3),(e>0||O!==r-1)&&(f.push(U,z,C),b+=3)}c.addGroup(g,b,0),g+=b}function T(S){let w=d,b=new wt,v=new q,R=0,O=S===!0?t:e,P=S===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),d++;let U=d;for(let z=0;z<=s;z++){let I=z/s*l+o,N=Math.cos(I),W=Math.sin(I);v.x=O*W,v.y=m*P,v.z=O*N,h.push(v.x,v.y,v.z),u.push(0,P,0),b.x=N*.5+.5,b.y=W*.5*P+.5,p.push(b.x,b.y),d++}for(let z=0;z<s;z++){let C=w+z,I=U+z;S===!0?f.push(I,I+1,C):f.push(I+1,I,C),R+=3}c.addGroup(g,R,S===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new wt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new ve;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*h+this.aX,c=u*h+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Io=class extends rr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Cu=new q,Pu=new q,Pc=new yh,Ic=new yh,Lc=new yh,Lo=class extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(Pu.subVectors(s[0],s[1]).add(s[0]),c=Pu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(f),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),Pc.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,d,_,m),Ic.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,d,_,m),Lc.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,d,_,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),Ic.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),Lc.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return n.set(Pc.calc(l),Ic.calc(l),Lc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Iu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Cp(i,t){let e=1-i;return e*e*t}function Pp(i,t){return 2*(1-i)*i*t}function Ip(i,t){return i*i*t}function Br(i,t,e,n){return Cp(i,t)+Pp(i,e)+Ip(i,n)}function Lp(i,t){let e=1-i;return e*e*e*t}function Dp(i,t){let e=1-i;return 3*e*e*i*t}function Np(i,t){return 3*(1-i)*i*i*t}function Up(i,t){return i*i*i*t}function zr(i,t,e,n,s){return Lp(i,t)+Dp(i,e)+Np(i,n)+Up(i,s)}var Kr=class extends Dn{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends Dn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,s.x,r.x,a.x,o.x),zr(t,s.y,r.y,a.y,o.y),zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qr=class extends Dn{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends Dn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends Dn{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Dn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Br(t,s.x,r.x,a.x),Br(t,s.y,r.y,a.y),Br(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Iu(o,l.x,c.x,f.x,h.x),Iu(o,l.y,c.y,f.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Lo,CubicBezierCurve:Kr,CubicBezierCurve3:Do,EllipseCurve:rr,LineCurve:Qr,LineCurve3:No,QuadraticBezierCurve:ta,QuadraticBezierCurve3:Uo,SplineCurve:ea}),Fo=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},na=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qr(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ta(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Kr(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new rr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ar=class extends na{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new na().fromJSON(s))}return this}};function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,h=l;for(let u=e;u<s;u+=e){let p=i[u],d=i[u+1];p<o&&(o=p),d<l&&(l=d),p>f&&(f=p),d>h&&(h=d)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return ia(r,a,e,o,l,c,0),a}function Pf(i,t,e,n,s){let r;if(s===Kp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Du(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Du(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(ra(r),r=r.next),r}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(or(e,e.next)||He(e.prev,e,e.next)===0)){if(ra(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ia(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Bp(i,n,s,r):Op(i)){t.push(l.i,i.i,c.i),ra(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=zp(ps(i),t),ia(i,t,e,n,s,r,2)):a===2&&kp(i,t,e,n,s,r):ia(ps(i),t,e,n,s,r,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==t;){if(d.x>=f&&d.x<=u&&d.y>=h&&d.y<=p&&Ur(s,o,r,l,a,c,d.x,d.y)&&He(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Bp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(He(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,p=Math.min(o,l,c),d=Math.min(f,h,u),_=Math.max(o,l,c),m=Math.max(f,h,u),g=Bc(p,d,t,e,n),M=Bc(_,m,t,e,n),T=i.prevZ,S=i.nextZ;for(;T&&T.z>=g&&S&&S.z<=M;){if(T.x>=p&&T.x<=_&&T.y>=d&&T.y<=m&&T!==s&&T!==a&&Ur(o,f,l,h,c,u,T.x,T.y)&&He(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=p&&S.x<=_&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&Ur(o,f,l,h,c,u,S.x,S.y)&&He(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=g;){if(T.x>=p&&T.x<=_&&T.y>=d&&T.y<=m&&T!==s&&T!==a&&Ur(o,f,l,h,c,u,T.x,T.y)&&He(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=p&&S.x<=_&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&Ur(o,f,l,h,c,u,S.x,S.y)&&He(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!or(n,s)&&Lf(n,e,e.next,s)&&sa(n,s)&&sa(s,n)&&(t.push(n.i,e.i,s.i),ra(e),ra(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function kp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jp(a,o)){let l=Df(a,o);a=ps(a,a.next),l=ps(l,l.next),ia(a,t,e,n,s,r,0),ia(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zp(c))}s.sort(Vp);for(let r=0;r<s.length;r++)e=Hp(s[r],e);return e}function Vp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hp(i,t){let e=Wp(i,t);if(!e)return t;let n=Df(e,i);return ps(n,n.next),ps(e,e.next)}function Wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(or(i,e))return e;do{if(or(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&If(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);sa(e,i)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&Xp(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function Xp(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function If(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ur(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&If(i,t,e,n,s,r,a,o)}function jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$p(i,t)&&(sa(i,t)&&sa(t,i)&&Jp(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||or(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function or(i,t){return i.x===t.x&&i.y===t.y}function Lf(i,t,e,n){let s=ho(He(i,t,e)),r=ho(He(i,t,n)),a=ho(He(e,n,i)),o=ho(He(e,n,t));return!!(s!==r&&a!==o||s===0&&co(i,e,t)||r===0&&co(i,n,t)||a===0&&co(e,i,n)||o===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function $p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function sa(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}function Jp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Df(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Du(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ra(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var kc=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nu(t),Uu(n,t);let a=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Uu(n,e[l]);let o=kc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Uu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kn=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,p=[],d=[],_=[],m=[];for(let g=0;g<f;g++){let M=g*u-a;for(let T=0;T<c;T++){let S=T*h-r;d.push(S,-M,0),_.push(0,0,1),m.push(T/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let T=M+c*g,S=M+c*(g+1),w=M+1+c*(g+1),b=M+1+c*g;p.push(T,S,b),p.push(S,w,b)}this.setIndex(p),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var aa=class i extends Fe{constructor(t=new ar([new wt(0,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let f=0;f<t.length;f++)c(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(r,3)),this.setAttribute("uv",new ie(a,2));function c(f){let h=s.length/3,u=f.extractPoints(e),p=u.shape,d=u.holes;Ys.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let M=d[m];Ys.isClockWise(M)===!0&&(d[m]=M.reverse())}let _=Ys.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let M=d[m];p=p.concat(M)}for(let m=0,g=p.length;m<g;m++){let M=p[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=_.length;m<g;m++){let M=_[m],T=M[0]+h,S=M[1]+h,w=M[2]+h;n.push(T,S,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Qp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Qp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var oa=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new q,u=new q,p=[],d=[],_=[],m=[];for(let g=0;g<=n;g++){let M=[],T=g/n,S=a+T*o,w=t*Math.cos(S),b=Math.sqrt(t*t-w*w),v=0;g===0&&a===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){let O=R/e,P=s+O*r;h.x=-b*Math.cos(P),h.y=w,h.z=b*Math.sin(P),d.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(O+v,1-T),M.push(c++)}f.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let T=f[g][M+1],S=f[g][M],w=f[g+1][M],b=f[g+1][M+1];(g!==0||a>0)&&p.push(T,S,b),(g!==n-1||l<Math.PI)&&p.push(S,w,b)}this.setIndex(p),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fu(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ss(i[e]);for(let s in n)t[s]=n[s]}return t}function Fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Nf={clone:Ss,merge:Sn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ee=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var la=class extends gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Ko,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bo=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Zi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-n;break;case Oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*n-e;break;case Oc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,m=_*d,g=-u*m+2*u*_-u*d,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*d+1,T=(-1-p)*m+(1.5+p)*_+.5*d,S=p*m-p*_;for(let w=0;w!==o;++w)r[w]=g*a[f+w]+M*a[c+w]+T*a[l+w]+S*a[h+w];return r}},Go=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},Vo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends Zi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let d=(n-e)/(s-e),_=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*d;return r}let u=o*2,p=t-1;for(let d=0;d!==o;++d){let _=a[c+d],m=a[l+d],g=p*u+d*2,M=h[g],T=h[g+1],S=t*u+d*2,w=f[S],b=f[S+1],v=sm(n,e,M,w,s);r[d]=Uf(v,_,T,b,m)}return r}};function Uf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function im(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function sm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Uf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=im(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),uo(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Nc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;uo(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;uo(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let d=0;d!==n;++d){let _=e[h+d];if(_!==e[u+d]||_!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=wo;var ji=class extends Nn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=kr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="number";var qo=class extends Zi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Nn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=kr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new Zo,jo=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ha=class extends lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Dc=new ve,zu=new q,ku=new q,ua=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xi,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fo=new q,po=new wn,li=new q,fa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(fo,po,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new q,Gu=new wt,Vu=new wt,Mn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Gu,Vu),e.subVectors(Vu,Gu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gc=class extends ua{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},da=class extends lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},pa=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends ua{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ga=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ws=-90,Xs=1,cr=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Ws,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},$o=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",rm=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",am="[^"+Sh.replace("\\.","")+"]",om=/((?:WC+[\/:])*)/.source.replace("WC",bh),lm=/(WCOD+)?/.source.replace("WCOD",am),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),um=new RegExp("^"+om+lm+cm+hm+"$"),fm=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rm,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(n)||mo.includes(e.objectIndex)||mo.includes(s)||mo.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Hc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k1=new Float32Array(1);var Hu=new ve,_a=class{constructor(t,e,n=0,s=1/0){this.ray=new fs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Wu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(Wu),n}};function Wu(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Wc(r[a],t,e,!0)}}var hr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ch=class Ch{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var Xc=Ch;var xa=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Th(i,t,e,n){let s=dm(n);switch(e){case hh:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case fl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case wa:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ea:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case En:case ah:return{byteLength:1,components:1};case dr:case oh:case ti:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case Qn:case tl:case mn:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xm(i){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,f,h),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,f){let h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let _=u[p],m=u[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){let m=u[d];i.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,Mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ANISOTROPY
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,_0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ng=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ig=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform float backgroundBlurriness;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,wg=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,qg=`uniform float size;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:Mm,alphamap_pars_fragment:Sm,alphatest_fragment:bm,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Rm,begin_vertex:Cm,beginnormal_vertex:Pm,bsdfs:Im,iridescence_fragment:Lm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Fm,clipping_planes_vertex:Om,color_fragment:Bm,color_pars_fragment:zm,color_pars_vertex:km,color_vertex:Gm,common:Vm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:jm,envmap_fragment:$m,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:x0,lights_fragment_end:v0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:S0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:w0,map_particle_fragment:E0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:k0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:Z0,project_vertex:j0,dithering_fragment:$0,dithering_pars_fragment:J0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ng,shadowmask_pars_fragment:ig,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:ug,transmission_fragment:fg,transmission_pars_fragment:dg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:_g,background_vert:xg,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:Mg,cube_vert:Sg,cube_frag:bg,depth_vert:Tg,depth_frag:Ag,distance_vert:wg,distance_frag:Eg,equirect_vert:Rg,equirect_frag:Cg,linedashed_vert:Pg,linedashed_frag:Ig,meshbasic_vert:Lg,meshbasic_frag:Dg,meshlambert_vert:Ng,meshlambert_frag:Ug,meshmatcap_vert:Fg,meshmatcap_frag:Og,meshnormal_vert:Bg,meshnormal_frag:zg,meshphong_vert:kg,meshphong_frag:Gg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Wg,meshtoon_frag:Xg,points_vert:qg,points_frag:Yg,shadow_vert:Zg,shadow_frag:jg,sprite_vert:$g,sprite_frag:Jg},La=class extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:gs});r.uniforms.tEquirect.value=e;let a=new Qt(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=An),new cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cr(1,10,null),this._boxMesh=new Qt(new Ie(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gl(i,t,e){return new La(i,{minFilter:xs,generateMipmaps:t,type:ti,colorSpace:Gr,depthBuffer:e})}function gr(i,t,e){return new Gn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:en,blending:gs,depthTest:!1,depthWrite:!1})}function Of(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kg=256,zf=256,Qg=512,Lh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ca(6/r),16),Kg),o=Math.min(2*a,zf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gl(a,!1,!1),n.texture.minFilter=An);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t_());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===Ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ca(s),zf),Qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t_(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Si={basic:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Sn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Sn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Sn([Nt.points,Nt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Sn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Sn([Nt.common,Nt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Sn([Nt.sprite,Nt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Sn([Nt.common,Nt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Sn([Nt.lights,Nt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Si.physical={uniforms:Sn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Bl={r:0,b:0,g:0},e_=new ve,rd=new te;rd.set(-1,0,0,0,1,0,0,0,1);function n_(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,p=new WeakMap,d=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ui||v===Ki||v===ya||v===Ma)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,v=p.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(w,v));let R=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==R){let O=b.image;if(!(O&&(b.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;d===null&&(d=new Lh(i)),v.renderTarget=d.fromTexture(b,R,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=R}return v.renderTarget.texture}function g(w){let b=!1,v=_(w);v===null?T(a,o):v&&v.isColor&&(T(v,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(w,b){let v=_(b);v&&v.isCubeTexture?(c===void 0&&(c=new Qt(new Ie(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ss(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,O,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=me.getTransfer(v.colorSpace)!==we,(f!==v||h!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Qt(new kn(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ss(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=me.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function T(w,b){w.getRGB(Bl,Mh(i)),e.buffers.color.setClear(Bl.r,Bl.g,Bl.b,b,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,T(a,o)},render:g,addToRenderList:M,dispose:S}}function i_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,z,C,I,N){let W=!1,F=h(U,I,C,z);r!==F&&(r=F,c(r.object)),W=p(U,I,C,N),W&&d(U,I,C,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(U,z,C,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function f(U){return i.deleteVertexArray(U)}function h(U,z,C,I){let N=I.wireframe===!0,W=n[z.id];W===void 0&&(W={},n[z.id]=W);let F=U.isInstancedMesh===!0?U.id:0,tt=W[F];tt===void 0&&(tt={},W[F]=tt);let $=tt[C.id];$===void 0&&($={},tt[C.id]=$);let J=$[N];return J===void 0&&(J=u(l()),$[N]=J),J}function u(U){let z=[],C=[],I=[];for(let N=0;N<e;N++)z[N]=0,C[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:C,attributeDivisors:I,object:U,attributes:{},index:null}}function p(U,z,C,I){let N=r.attributes,W=z.attributes,F=0,tt=C.getAttributes();for(let $ in tt)if(tt[$].location>=0){let it=N[$],ht=W[$];if(ht===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function d(U,z,C,I){let N={},W=z.attributes,F=0,tt=C.getAttributes();for(let $ in tt)if(tt[$].location>=0){let it=W[$];it===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(it=U.instanceColor));let ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),N[$]=ht,F++}r.attributes=N,r.attributesNum=F,r.index=I}function _(){let U=r.newAttributes;for(let z=0,C=U.length;z<C;z++)U[z]=0}function m(U){g(U,0)}function g(U,z){let C=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;C[U]=1,I[U]===0&&(i.enableVertexAttribArray(U),I[U]=1),N[U]!==z&&(i.vertexAttribDivisor(U,z),N[U]=z)}function M(){let U=r.newAttributes,z=r.enabledAttributes;for(let C=0,I=z.length;C<I;C++)z[C]!==U[C]&&(i.disableVertexAttribArray(C),z[C]=0)}function T(U,z,C,I,N,W,F){F===!0?i.vertexAttribIPointer(U,z,C,N,W):i.vertexAttribPointer(U,z,C,I,N,W)}function S(U,z,C,I){_();let N=I.attributes,W=C.getAttributes(),F=z.defaultAttributeValues;for(let tt in W){let $=W[tt];if($.location>=0){let J=N[tt];if(J===void 0&&(tt==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),tt==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let it=J.normalized,ht=J.itemSize,yt=t.get(J);if(yt===void 0)continue;let at=yt.buffer,gt=yt.type,Rt=yt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||J.gpuType===tl;if(J.isInterleavedBufferAttribute){let Tt=J.data,Bt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,jt=J.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let xt=0;xt<$.locationSize;xt++)g($.location+xt,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let xt=0;xt<$.locationSize;xt++)m($.location+xt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let xt=0;xt<$.locationSize;xt++)T($.location+xt,ht/$.locationSize,gt,it,Bt*Rt,(jt+ht/$.locationSize*xt)*Rt,It)}else{if(J.isInstancedBufferAttribute){for(let Tt=0;Tt<$.locationSize;Tt++)g($.location+Tt,J.meshPerAttribute);U.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Tt=0;Tt<$.locationSize;Tt++)m($.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Tt=0;Tt<$.locationSize;Tt++)T($.location+Tt,ht/$.locationSize,gt,it,ht*Rt,ht/$.locationSize*Tt*Rt,It)}}else if(F!==void 0){let it=F[tt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv($.location,it);break;case 3:i.vertexAttrib3fv($.location,it);break;case 4:i.vertexAttrib4fv($.location,it);break;default:i.vertexAttrib1fv($.location,it)}}}}M()}function w(){O();for(let U in n){let z=n[U];for(let C in z){let I=z[C];for(let N in I){let W=I[N];for(let F in W)f(W[F].object),delete W[F];delete I[N]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let C in z){let I=z[C];for(let N in I){let W=I[N];for(let F in W)f(W[F].object),delete W[F];delete I[N]}}delete n[U.id]}function v(U){for(let z in n){let C=n[z];for(let I in C){let N=C[I];if(N[U.id]===void 0)continue;let W=N[U.id];for(let F in W)f(W[F].object),delete W[F];delete N[U.id]}}}function R(U){for(let z in n){let C=n[z],I=U.isInstancedMesh===!0?U.id:0,N=C[I];if(N!==void 0){for(let W in N){let F=N[W];for(let tt in F)f(F[tt].object),delete F[tt];delete N[W]}delete C[I],Object.keys(C).length===0&&delete n[z]}}}function O(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:O,resetDefaultState:P,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:R,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function s_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Un&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let R=v===ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==En&&v!==mn&&!R&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Zt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:w,samples:b}}function a_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new In,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,p){let d=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!m)r?f(null):c();else{let M=r?0:n,T=M*4,S=g.clippingState||null;l.value=S,S=f(d,u,T,p);for(let w=0;w!==T;++w)S[w]=e[w];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,p,d){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let g=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=p;T!==_;++T,S+=4)a.copy(h[T]).applyMatrix4(M,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var kf=256,o_=3,l_=20,ad=256,od=16,c_=3,h_=new q,u_=new Xt,mr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=h_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(u_));let m=new cr(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,Ca(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===Ki?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gl(t,!1,!1),n=Math.log2(t)-o_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=d_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function f_(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function d_(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function p_(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function m_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ya||p===Ma)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let _=new La(d.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===ya||p===Ma,_=p===Ui||p===Ki;if(d||_){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new mr(i)),m=d?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return d&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new mr(i)),m=d?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,p){return p===ya?u.mapping=Ui:p===Ma&&(u.mapping=Ki),u}function l(u){let p=0,d=6;for(let _=0;_<d;_++)u[_]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function g_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function __(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function f(d){let _=d.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function h(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,T=m.count>=65535?ir:nr,S=new T(Math.ceil(M/3)*6,1),w=S.array;if(_!==null){let v=_.array;g=_.version;for(let R=0,O=0;R<M;R+=3){let P=v[R+0],U=v[R+1],z=v[R+2];w[O++]=P,w[O++]=U,w[O++]=U,w[O++]=z,w[O++]=z,w[O++]=P}}else{g=m.version;for(let v=0,R=0;v<M;v+=3){let O=v+0,P=v+1,U=v+2;w[R++]=O,w[R++]=P,w[R++]=P,w[R++]=U,w[R++]=U,w[R++]=O}}S.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,S)}function u(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function x_(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),e.update(u,n,p))}function f(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function v_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y_(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==h){let O=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",O)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let b=new Float32Array(S*w*4*h),v=new Xr(b,S,w,h);v.type=mn,v.needsUpdate=!0;let R=T*4;for(let P=0;P<h;P++){let U=m[P],z=g[P],C=M[P],I=S*w*4*P;for(let N=0;N<U.count;N++){let W=N*R;p===!0&&(s.fromBufferAttribute(U,N),b[I+W+0]=s.x,b[I+W+1]=s.y,b[I+W+2]=s.z,b[I+W+3]=0),d===!0&&(s.fromBufferAttribute(z,N),b[I+W+4]=s.x,b[I+W+5]=s.y,b[I+W+6]=s.z,b[I+W+7]=0),_===!0&&(s.fromBufferAttribute(C,N),b[I+W+8]=s.x,b[I+W+9]=s.y,b[I+W+10]=s.z,b[I+W+11]=C.itemSize===4?s.w:1)}}u={count:h,texture:v,size:new wt(S,w)},n.set(o,u),o.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function M_(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var S_={[Kc]:"LINEAR_TONE_MAPPING",[Qc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function b_(i,t,e,n,s,r){let a=new Ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Fe;f.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ie([0,2,0,0,2,0],2));let h=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qt(f,h),p=new pa(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,M=null,T=[],S=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let R=0;R<T.length;R++){let O=T[R];O.setSize&&O.setSize(b,v)}},this.setEffects=function(b){T=b,S=T.length>0&&T[0].isRenderPass===!0;let v=a.width,R=a.height;T.length>0&&o===null&&(o=new Ln(v,R,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(v,R,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&T.some(P=>P.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&c===null&&(c=new Ni(v,R),r===!0&&(c.format=yi,c.type=vs)),a.dispose(),a.depthTexture=O?c:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let P=0;P<T.length;P++){let U=T[P];U.setSize&&U.setSize(v,R),O&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===vi&&T.length===0)return!1;if(M=v,v!==null){let R=v.width,O=v.height;(a.width!==R||a.height!==O)&&this.setSize(R,O)}return S===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return S},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),R=(v-w)/1e3;w=v;let O=a,P=o;for(let U=0;U<T.length;U++){let z=T[U];z.enabled!==!1&&(z.render(b,P,O,R),z.needsSwap!==!1&&(O=P,P=P===o?l:o))}if(d!==b.outputColorSpace||_!==b.toneMapping){d=b.outputColorSpace,_=b.toneMapping,h.defines={},me.getTransfer(d)===we&&(h.defines.SRGB_TRANSFER="");let U=S_[_];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=O.texture,b.setRenderTarget(M),b.render(u,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var ld=new pn,cd=new Ni(1,1),hd=new jr(1),ud=new Xr,fd=new Co,dd=new Zr,Gf=[],Vf=[],Hf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),sn(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),sn(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),sn(e,n)}}function I_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=ph,i.needsUpdate=!0),i}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(cd):r=ld,e.setTexture2D(t||r,s)}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||fd,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(hd):r=dd,e.setTextureCube(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function H_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return w_;case 35666:return E_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function W_(i,t){i.uniform1fv(this.addr,t)}function X_(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function q_(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Y_(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Z_(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function j_(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $_(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J_(i,t){i.uniform1iv(this.addr,t)}function K_(i,t){i.uniform2iv(this.addr,t)}function Q_(i,t){i.uniform3iv(this.addr,t)}function tx(i,t){i.uniform4iv(this.addr,t)}function ex(i,t){i.uniform1uiv(this.addr,t)}function nx(i,t){i.uniform2uiv(this.addr,t)}function ix(i,t){i.uniform3uiv(this.addr,t)}function sx(i,t){i.uniform4uiv(this.addr,t)}function rx(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(cd):a=ld;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ax(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||fd,r[a])}function ox(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(hd):a=dd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function lx(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ud,r[a])}function cx(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return Z_;case 35675:return j_;case 35676:return $_;case 5124:case 35670:return J_;case 35667:case 35671:return K_;case 35668:case 35672:return Q_;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function qf(i,t){i.seq.push(t),i.map[t.id]=t}function hx(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qf(e,c===void 0?new Dh(o,i,t):new Nh(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Uh(o),qf(e,h)),e=h}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ux=37297,fx=0;function dx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zf=new te;function px(i){me._getMatrix(Zf,me.workingColorSpace,i);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(i.getShaderSource(t),o)}else return r}function mx(i,t){let e=px(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[Kc]:"Linear",[Qc]:"Reinhard",[th]:"Cineon",[eh]:"ACESFilmic",[ih]:"AgX",[va]:"Neutral",[nh]:"Custom"};function _x(i,t){let e=gx[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new q;function xx(){me.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function yx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ia(i){return i!==""}function $f(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(Sx,bx)}function bx(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var Tx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(Tx,Ax)}function Ax(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wx={[ms]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Ex(i){return wx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[Ki]:"ENVMAP_MODE_REFRACTION"};function Cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Px={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function Ix(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Px[i.combine]||"ENVMAP_BLENDING_NONE"}function Lx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ex(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Cx(e),h=Ix(e),u=vx(e),p=yx(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ia).join(`
`),m.length>0&&(m+=`
`)):(_=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?oe.tonemapping_pars_fragment:"",e.toneMapping!==vi?_x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Fh(a),a=$f(a,e),a=Jf(a,e),o=Fh(o),o=$f(o,e),o=Jf(o,e),a=Kf(a),o=Kf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+_+a,T=g+m+o,S=Yf(s,s.VERTEX_SHADER,M),w=Yf(s,s.FRAGMENT_SHADER,T);s.attachShader(d,S),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(w)||"",I=U.trim(),N=z.trim(),W=C.trim(),F=!0,tt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,w);else{let $=jf(s,S,"vertex"),J=jf(s,w,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+$+`
`+J)}else I!==""?Zt("WebGLProgram: Program Info Log:",I):(N===""||W==="")&&(tt=!1);tt&&(P.diagnostics={runnable:F,programLog:I,vertexShader:{log:N,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(S),s.deleteShader(w),v=new pr(s,d),R=Mx(s,d)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let R;this.getAttributes=function(){return R===void 0&&b(this),R};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(d,ux)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=w,this}var Dx=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bh(t),e.set(t,n)),n}},Bh=class{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}};function Nx(i){return i===Qi||i===wa||i===Ea}function Ux(i,t,e,n,s,r){let a=new Qs,o=new Oh,l=new Set,c=[],f=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,R,O,P,U,z){let C=P.fog,I=U.geometry,N=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||N,W),tt=u[v.type],$=n.precision;v.precision!==null&&($=n.getMaxPrecision(v.precision),$!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=J!==void 0?J.length:0,ht=0;I.morphAttributes.position!==void 0&&(ht=1),I.morphAttributes.normal!==void 0&&(ht=2),I.morphAttributes.color!==void 0&&(ht=3);let yt,at,gt,Rt;if(tt){let bt=Si[tt];yt=bt.vertexShader,at=bt.fragmentShader}else{yt=v.vertexShader,at=v.fragmentShader;let bt=o.getVertexShaderStage(v),Ut=o.getFragmentShaderStage(v);o.update(v,bt,Ut),gt=bt.id,Rt=Ut.id}let It=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Bt=U.isInstancedMesh===!0,jt=U.isBatchedMesh===!0,xt=!!v.map,qt=!!v.matcap,ee=!!F,Vt=ee&&F.isPMREMTexture===!0,de=!!v.aoMap,ne=!!v.lightMap,ue=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,Ge=!!v.displacementMap,Me=!!v.emissiveMap,Le=!!v.metalnessMap,De=!!v.roughnessMap,Y=v.anisotropy>0,E=v.clearcoat>0,dt=v.diffuseRoughness>0,ot=v.dispersion>0,ft=v.retroreflectivity>0,j=v.iridescence>0,V=v.sheen>0,X=v.transmission>0,K=Y&&!!v.anisotropyMap,y=E&&!!v.clearcoatMap,x=E&&!!v.clearcoatNormalMap,L=E&&!!v.clearcoatRoughnessMap,H=dt&&!!v.diffuseRoughnessMap,k=j&&!!v.iridescenceMap,et=j&&!!v.iridescenceThicknessMap,pt=V&&!!v.sheenColorMap,nt=V&&!!v.sheenRoughnessMap,ut=!!v.specularMap,At=!!v.specularColorMap,Pt=!!v.specularIntensityMap,B=X&&!!v.transmissionMap,mt=X&&!!v.thicknessMap,Mt=!!v.gradientMap,D=!!v.alphaMap,G=v.alphaTest>0,rt=!!v.alphaHash,_t=!!v.extensions,Q=vi;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Q=i.toneMapping);let St=Vt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ct={shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:yt,fragmentShader:at,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:Rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:jt,batchingColor:jt&&U._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&U.instanceColor!==null,instancingMorph:Bt&&U.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xt,matcap:qt,envMap:ee,envMapMode:ee&&F.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?St.length-1:null,envMapSize:Vt?St[0].width:null,aoMap:de,lightMap:ne,bumpMap:ue,normalMap:fe,displacementMap:Ge,emissiveMap:Me,normalMapObjectSpace:fe&&v.normalMapType===_f,normalMapTangentSpace:fe&&v.normalMapType===Ra,packedNormalMap:fe&&v.normalMapType===Ra&&Nx(v.normalMap.format),metalnessMap:Le,roughnessMap:De,anisotropy:Y,anisotropyMap:K,clearcoat:E,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:L,diffuseRoughness:dt,diffuseRoughnessMap:H,dispersion:ot,retroreflection:ft,iridescence:j,iridescenceMap:k,iridescenceThicknessMap:et,sheen:V,sheenColorMap:pt,sheenRoughnessMap:nt,specularMap:ut,specularColorMap:At,specularIntensityMap:Pt,transmission:X,transmissionMap:B,thicknessMap:mt,gradientMap:Mt,opaque:v.transparent===!1&&v.blending===fr&&v.alphaToCoverage===!1,alphaMap:D,alphaTest:G,alphaHash:rt,combine:v.combine,mapUv:xt&&p(v.map.channel),aoMapUv:de&&p(v.aoMap.channel),lightMapUv:ne&&p(v.lightMap.channel),bumpMapUv:ue&&p(v.bumpMap.channel),normalMapUv:fe&&p(v.normalMap.channel),displacementMapUv:Ge&&p(v.displacementMap.channel),emissiveMapUv:Me&&p(v.emissiveMap.channel),metalnessMapUv:Le&&p(v.metalnessMap.channel),roughnessMapUv:De&&p(v.roughnessMap.channel),anisotropyMapUv:K&&p(v.anisotropyMap.channel),clearcoatMapUv:y&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:k&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(v.sheenRoughnessMap.channel),specularMapUv:ut&&p(v.specularMap.channel),specularColorMapUv:At&&p(v.specularColorMap.channel),specularIntensityMapUv:Pt&&p(v.specularIntensityMap.channel),transmissionMapUv:B&&p(v.transmissionMap.channel),thicknessMapUv:mt&&p(v.thicknessMap.channel),alphaMapUv:D&&p(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(fe||Y),vertexNormals:!!I.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!I.attributes.uv&&(xt||D),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||I.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ht,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Q,decodeVideoTexture:xt&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:Me&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ye,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&v.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function _(v){let R=[];if(v.shaderID?R.push(v.shaderID):(R.push(v.customVertexShaderID),R.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)R.push(O),R.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(m(R,v),g(R,v)),R.push(v.customProgramCacheKey),R.join()}function m(v,R){v.push(R.precision),v.push(R.outputColorSpace),v.push(R.envMapMode),v.push(R.envMapPMREM),v.push(R.envMapMaxLod),v.push(R.envMapSize),v.push(R.mapUv),v.push(R.alphaMapUv),v.push(R.lightMapUv),v.push(R.aoMapUv),v.push(R.bumpMapUv),v.push(R.normalMapUv),v.push(R.displacementMapUv),v.push(R.emissiveMapUv),v.push(R.metalnessMapUv),v.push(R.roughnessMapUv),v.push(R.anisotropyMapUv),v.push(R.clearcoatMapUv),v.push(R.clearcoatNormalMapUv),v.push(R.clearcoatRoughnessMapUv),v.push(R.diffuseRoughnessMapUv),v.push(R.iridescenceMapUv),v.push(R.iridescenceThicknessMapUv),v.push(R.sheenColorMapUv),v.push(R.sheenRoughnessMapUv),v.push(R.specularMapUv),v.push(R.specularColorMapUv),v.push(R.specularIntensityMapUv),v.push(R.transmissionMapUv),v.push(R.thicknessMapUv),v.push(R.combine),v.push(R.fogExp2),v.push(R.sizeAttenuation),v.push(R.morphTargetsCount),v.push(R.numSunLights),v.push(R.numDirLights),v.push(R.numPointLights),v.push(R.numSpotLights),v.push(R.numSpotLightMaps),v.push(R.numHemiLights),v.push(R.numRectAreaLights),v.push(R.numSunLightShadows),v.push(R.numDirLightShadows),v.push(R.numPointLightShadows),v.push(R.numSpotLightShadows),v.push(R.numSpotLightShadowsWithMaps),v.push(R.numLightProbeGrids),v.push(R.shadowMapType),v.push(R.toneMapping),v.push(R.numClippingPlanes),v.push(R.numClipIntersection),v.push(R.depthPacking)}function g(v,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let R=u[v.type],O;if(R){let P=Si[R];O=Nf.clone(P.uniforms)}else O=v.uniforms;return O}function T(v,R){let O=f.get(R);return O!==void 0?++O.usedTimes:(O=new Lx(i,R,v,s),c.push(O),f.set(R,O)),O}function S(v){if(--v.usedTimes===0){let R=c.indexOf(v);c[R]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:b}}function Fx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ed(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,_,m,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=d,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,p,d,_,m,g,M){M.reversedDepth===!0&&(m=-m);let T=o(u,p,d,_,m,g);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):e.push(T)}function c(u,p,d,_,m,g){let M=o(u,p,d,_,m,g);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function f(u,p){e.length>1&&e.sort(u||Ox),n.length>1&&n.sort(p||td),s.length>1&&s.sort(p||td)}function h(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function Bx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ed,i.set(n,[a])):s>=r.length?(a=new ed,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function zx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new Xt};break;case"SpotLight":e={position:new q,direction:new q,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function kx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gx=0;function Vx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hx(i){let t=new zx,e=kx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new ve,a=new ve;function o(c){let f=0,h=0,u=0,p=0,d=0,_=0,m=0,g=0,M=0,T=0,S=0,w=0,b=0,v=0,R=0,O=0;c.sort(Vx);for(let U=0,z=c.length;U<z;U++){let C=c[U],I=C.color,N=C.intensity,W=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Qi?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=I.r*N,h+=I.g*N,u+=I.b*N;else if(C.isSunLight){let tt=t.get(C);if(tt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[d]=J,n.sunShadowMap[d]=F;let it=$.getViewportCount();for(let ht=0;ht<it;ht++)n.sunShadowMatrix[_+ht]=$.getMatrix(ht),n.sunShadowCascade[_+ht]=$._cascadeData[ht];_+=it,d++}n.sun[p]=tt,p++}else if(C.isDirectionalLight){let tt=t.get(C);if(tt.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=tt,m++}else if(C.isSpotLight){let tt=t.get(C);tt.position.setFromMatrixPosition(C.matrixWorld),tt.color.copy(I).multiplyScalar(N),tt.distance=W,tt.coneCos=Math.cos(C.angle),tt.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),tt.decay=C.decay,n.spot[M]=tt;let $=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,$.updateMatrices(C),C.castShadow&&O++),n.spotLightMatrix[M]=$.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=F,v++}M++}else if(C.isRectAreaLight){let tt=t.get(C);tt.color.copy(I).multiplyScalar(N),tt.halfWidth.set(C.width*.5,0,0),tt.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=tt,T++}else if(C.isPointLight){let tt=t.get(C);if(tt.color.copy(C.color).multiplyScalar(C.intensity),tt.distance=C.distance,tt.decay=C.decay,C.castShadow){let $=C.shadow,J=e.get(C);J.shadowIntensity=$.intensity,J.shadowBias=$.bias,J.shadowNormalBias=$.normalBias,J.shadowRadius=$.radius,J.shadowMapSize=$.mapSize,J.shadowCameraNear=$.camera.near,J.shadowCameraFar=$.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=tt,g++}else if(C.isHemisphereLight){let tt=t.get(C);tt.skyColor.copy(C.color).multiplyScalar(N),tt.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[S]=tt,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==T||P.hemiLength!==S||P.numSunShadows!==d||P.numDirectionalShadows!==w||P.numPointShadows!==b||P.numSpotShadows!==v||P.numSpotMaps!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+R-O,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=O,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=T,P.hemiLength=S,P.numSunShadows=d,P.numDirectionalShadows=w,P.numPointShadows=b,P.numSpotShadows=v,P.numSpotMaps=R,n.version=Gx++)}function l(c,f){let h=0,u=0,p=0,d=0,_=0,m=0,g=f.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let w=n.sun[h];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),h++}else if(S.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(S.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function nd(i){let t=new Hx(i),e=[],n=[],s=[];function r(h){f.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nd(i),t.set(s,[o])):r>=a.length?(o=new nd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Yx=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Zx=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],id=new ve,Pa=new q,Ih=new q;function jx(i,t,e){let n=new xi,s=new wt,r=new wt,a=new Pe,o=new Bo,l=new zo,c={},f=e.maxTextureSize,h={[Ji]:en,[en]:Ji,[Ye]:Ye},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new Fe;d.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qt(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ms;let g=this.type;this.render=function(b,v,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Yu&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ms);let O=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(gs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=b.length;I<N;I++){let W=b[I],F=W.shadow;if(F===void 0){Zt("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let tt=F.getFrameExtents();s.multiply(tt),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/tt.x),s.x=r.x*tt.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/tt.y),s.y=r.y*tt.y,F.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=$,F.map===null||C===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===ur){if(W.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ln(s.x,s.y,{format:Qi,type:ti,minFilter:An,magFilter:An,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new Ni(s.x,s.y,mn),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=fi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=We,F.map.depthTexture.magFilter=We}else W.isPointLight?(F.map=new La(s.x),F.map.depthTexture=new jr(s.x,Qn)):(F.map=new Ln(s.x,s.y),F.map.depthTexture=new Ni(s.x,s.y,Qn)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=fi,this.type===ms?(F.map.depthTexture.compareFunction=$?dh:fh,F.map.depthTexture.minFilter=An,F.map.depthTexture.magFilter=An):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=We,F.map.depthTexture.magFilter=We);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,R);let it=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:R.layers;for(let ht=0;ht<J;ht++){let yt=F.getCamera(ht);if(W.isPointLight){let at=F.camera,gt=F.matrix,Rt=W.distance||at.far;Rt!==at.far&&(at.far=Rt,at.updateProjectionMatrix()),Pa.setFromMatrixPosition(W.matrixWorld),at.position.copy(Pa),Ih.copy(at.position),Ih.add(Yx[ht]),at.up.copy(Zx[ht]),at.lookAt(Ih),at.updateMatrixWorld(),gt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),id.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),F._frustum.setFromProjectionMatrix(id,at.coordinateSystem,at.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(F.map),i.clear());let at=F.getViewport(ht);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),z.viewport(a)}n=F.getFrustum(ht),S(v,R,yt,W,it,this.type)}F.isPointLightShadow!==!0&&this.type===ur&&M(F,R),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(O,P,U)};function M(b,v){let R=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ln(s.x,s.y,{format:Qi,type:ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,R,u,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,R,p,_,null)}function T(b,v,R,O){let P=null,U=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)P=U;else if(P=R.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=P.uuid,C=v.uuid,I=c[z];I===void 0&&(I={},c[z]=I);let N=I[C];N===void 0&&(N=P.clone(),I[C]=N,v.addEventListener("dispose",w)),P=N}if(P.visible=v.visible,P.wireframe=v.wireframe,O===ur?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let z=i.properties.get(P);z.light=R}return P}function S(b,v,R,O,P,U){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let I=t.update(b),N=b.material;if(Array.isArray(N)){let W=I.groups;for(let F=0,tt=W.length;F<tt;F++){let $=W[F],J=N[$.materialIndex];if(J&&J.visible){let it=T(b,J,O,U);b.onBeforeShadow(i,b,v,R,I,it,$),i.renderBufferDirect(R,null,I,it,b,$),b.onAfterShadow(i,b,v,R,I,it,$)}}}else if(N.visible){let W=T(b,N,O,U);b.onBeforeShadow(i,b,v,R,I,W,null),i.renderBufferDirect(R,null,I,W,b,null),b.onAfterShadow(i,b,v,R,I,W,null)}}let C=b.children;for(let I=0,N=C.length;I<N;I++)S(C[I],v,R,O,P,U)}function w(b){b.target.removeEventListener("dispose",w);for(let R in c){let O=c[R],P=b.target.uuid;P in O&&(O[P].dispose(),delete O[P])}}}function $x(i,t){function e(){let B=!1,mt=new Pe,Mt=null,D=new Pe(0,0,0,0);return{setMask:function(G){Mt!==G&&!B&&(i.colorMask(G,G,G,G),Mt=G)},setLocked:function(G){B=G},setClear:function(G,rt,_t,Q,St){St===!0&&(G*=Q,rt*=Q,_t*=Q),mt.set(G,rt,_t,Q),D.equals(mt)===!1&&(i.clearColor(G,rt,_t,Q),D.copy(mt))},reset:function(){B=!1,Mt=null,D.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,Mt=null,D=null,G=null;return{setReversed:function(rt){if(mt!==rt){let _t=t.get("EXT_clip_control");rt?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),mt=rt;let Q=G;G=null,this.setClear(Q)}},getReversed:function(){return mt},setTest:function(rt){rt?Tt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(rt){Mt!==rt&&!B&&(i.depthMask(rt),Mt=rt)},setFunc:function(rt){if(mt&&(rt=Ef[rt]),D!==rt){switch(rt){case xo:i.depthFunc(i.NEVER);break;case vo:i.depthFunc(i.ALWAYS);break;case yo:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Mo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=rt}},setLocked:function(rt){B=rt},setClear:function(rt){G!==rt&&(G=rt,mt&&(rt=1-rt),i.clearDepth(rt))},reset:function(){B=!1,Mt=null,D=null,G=null,mt=!1}}}function s(){let B=!1,mt=null,Mt=null,D=null,G=null,rt=null,_t=null,Q=null,St=null;return{setTest:function(Ct){B||(Ct?Tt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Ct){mt!==Ct&&!B&&(i.stencilMask(Ct),mt=Ct)},setFunc:function(Ct,bt,Ut){(Mt!==Ct||D!==bt||G!==Ut)&&(i.stencilFunc(Ct,bt,Ut),Mt=Ct,D=bt,G=Ut)},setOp:function(Ct,bt,Ut){(rt!==Ct||_t!==bt||Q!==Ut)&&(i.stencilOp(Ct,bt,Ut),rt=Ct,_t=bt,Q=Ut)},setLocked:function(Ct){B=Ct},setClear:function(Ct){St!==Ct&&(i.clearStencil(Ct),St=Ct)},reset:function(){B=!1,mt=null,Mt=null,D=null,G=null,rt=null,_t=null,Q=null,St=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},h={},u={},p=new WeakMap,d=[],_=null,m=!1,g=null,M=null,T=null,S=null,w=null,b=null,v=null,R=new Xt(0,0,0),O=0,P=!1,U=null,z=null,C=null,I=null,N=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,tt=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec($)[1]),F=tt>=1):$.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=tt>=2);let J=null,it={},ht=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),at=new Pe().fromArray(ht),gt=new Pe().fromArray(yt);function Rt(B,mt,Mt,D){let G=new Uint8Array(4),rt=i.createTexture();i.bindTexture(B,rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<Mt;_t++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(mt+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return rt}let It={};It[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(Zs),fe(!1),Ge(qc),Tt(i.CULL_FACE),ne(gs);function Tt(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function Bt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function jt(B,mt){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===mt&&u[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),u[i.DRAW_FRAMEBUFFER]=mt,u[i.READ_FRAMEBUFFER]=mt,!0):u[B]===mt?!1:(i.bindFramebuffer(B,mt),u[B]=mt,!0)}function xt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function qt(B,mt){let Mt=d,D=!1;if(B){Mt=p.get(mt),Mt===void 0&&(Mt=[],p.set(mt,Mt));let G=B.textures;if(Mt.length!==G.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,_t=G.length;rt<_t;rt++)Mt[rt]=i.COLOR_ATTACHMENT0+rt;Mt.length=G.length,D=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,D=!0);D&&i.drawBuffers(Mt)}function ee(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let Vt={[_s]:i.FUNC_ADD,[ju]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};Vt[Ju]=i.MIN,Vt[Ku]=i.MAX;let de={[Qu]:i.ZERO,[tf]:i.ONE,[ef]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[lf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[sf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[Jc]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[rf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(B,mt,Mt,D,G,rt,_t,Q,St,Ct){if(B===gs){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(Tt(i.BLEND),m=!0),B!==Zu){if(B!==g||Ct!==P){if((M!==_s||w!==_s)&&(i.blendEquation(i.FUNC_ADD),M=_s,w=_s),Ct)switch(B){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",B);break}else switch(B){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",B);break}T=null,S=null,b=null,v=null,R.set(0,0,0),O=0,g=B,P=Ct}return}G=G||mt,rt=rt||Mt,_t=_t||D,(mt!==M||G!==w)&&(i.blendEquationSeparate(Vt[mt],Vt[G]),M=mt,w=G),(Mt!==T||D!==S||rt!==b||_t!==v)&&(i.blendFuncSeparate(de[Mt],de[D],de[rt],de[_t]),T=Mt,S=D,b=rt,v=_t),(Q.equals(R)===!1||St!==O)&&(i.blendColor(Q.r,Q.g,Q.b,St),R.copy(Q),O=St),g=B,P=!1}function ue(B,mt){B.side===Ye?Bt(i.CULL_FACE):Tt(i.CULL_FACE);let Mt=B.side===en;mt&&(Mt=!Mt),fe(Mt),B.blending===fr&&B.transparent===!1?ne(gs):ne(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let D=B.stencilWrite;o.setTest(D),D&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Le(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function Ge(B){B!==Xu?(Tt(i.CULL_FACE),B!==z&&(B===qc?i.cullFace(i.BACK):B===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),z=B}function Me(B){B!==C&&(F&&i.lineWidth(B),C=B)}function Le(B,mt,Mt){B?(Tt(i.POLYGON_OFFSET_FILL),(I!==mt||N!==Mt)&&(I=mt,N=Mt,a.getReversed()&&(mt=-mt,Mt=-Mt),i.polygonOffset(mt,Mt))):Bt(i.POLYGON_OFFSET_FILL)}function De(B){B?Tt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Y(B){B===void 0&&(B=i.TEXTURE0+W-1),J!==B&&(i.activeTexture(B),J=B)}function E(B,mt,Mt){Mt===void 0&&(J===null?Mt=i.TEXTURE0+W-1:Mt=J);let D=it[Mt];D===void 0&&(D={type:void 0,texture:void 0},it[Mt]=D),(D.type!==B||D.texture!==mt)&&(J!==Mt&&(i.activeTexture(Mt),J=Mt),i.bindTexture(B,mt||It[B]),D.type=B,D.texture=mt)}function dt(){let B=it[J];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function j(){try{i.texSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function V(){try{i.texSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function y(){try{i.texStorage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function x(){try{i.texStorage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function L(){try{i.texImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function H(){try{i.texImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function k(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function et(B,mt){h[B]!==mt&&(i.pixelStorei(B,mt),h[B]=mt)}function pt(B){at.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),at.copy(B))}function nt(B){gt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),gt.copy(B))}function ut(B,mt){let Mt=c.get(mt);Mt===void 0&&(Mt=new WeakMap,c.set(mt,Mt));let D=Mt.get(B);D===void 0&&(D=i.getUniformBlockIndex(mt,B.name),i.uniformBlockBinding(mt,D,D),Mt.set(B,D))}function At(B,mt,Mt){let G=c.get(mt).get(B);l[G]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,G,Mt),l[G]=Mt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},h={},J=null,it={},u={},l={},p=new WeakMap,d=[],_=null,m=!1,g=null,M=null,T=null,S=null,w=null,b=null,v=null,R=new Xt(0,0,0),O=0,P=!1,U=null,z=null,C=null,I=null,N=null,at.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Bt,bindFramebuffer:jt,getBoundFramebuffer:xt,drawBuffers:qt,useProgram:ee,setBlending:ne,setMaterial:ue,setFlipSided:fe,setCullFace:Ge,setLineWidth:Me,setPolygonOffset:Le,setScissorTest:De,activeTexture:Y,bindTexture:E,unbindTexture:dt,compressedTexImage2D:ot,compressedTexImage3D:ft,texImage2D:L,texImage3D:H,pixelStorei:et,getParameter:k,updateUBOMapping:ut,uniformBlockBinding:At,texStorage2D:y,texStorage3D:x,texSubImage2D:j,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:K,scissor:pt,viewport:nt,reset:Pt}}function Jx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new wt,f=new WeakMap,h=new Set,u,p=new WeakMap,d=new Set,_=new FinalizationRegistry(y=>d.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return m?new OffscreenCanvas(y,x):Hr("canvas")}function M(y,x,L){let H=1,k=K(y);if((k.width>L||k.height>L)&&(H=L/Math.max(k.width,k.height)),H<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let et=Math.floor(H*k.width),pt=Math.floor(H*k.height);u===void 0&&(u=g(et,pt));let nt=x?g(et,pt):u;return nt.width=et,nt.height=pt,nt.getContext("2d").drawImage(y,0,0,et,pt),Zt("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+et+"x"+pt+")."),nt}else return"data"in y&&Zt("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),y;return y}function T(y){return y.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function S(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,x,L,H,k,et=!1){if(y!==null){if(i[y]!==void 0)return i[y];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let pt;H&&(pt=t.get("EXT_texture_norm16"),pt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=x;if(x===i.RED&&(L===i.FLOAT&&(nt=i.R32F),L===i.HALF_FLOAT&&(nt=i.R16F),L===i.UNSIGNED_BYTE&&(nt=i.R8),L===i.UNSIGNED_SHORT&&pt&&(nt=pt.R16_EXT),L===i.SHORT&&pt&&(nt=pt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(nt=i.R8UI),L===i.UNSIGNED_SHORT&&(nt=i.R16UI),L===i.UNSIGNED_INT&&(nt=i.R32UI),L===i.BYTE&&(nt=i.R8I),L===i.SHORT&&(nt=i.R16I),L===i.INT&&(nt=i.R32I)),x===i.RG&&(L===i.FLOAT&&(nt=i.RG32F),L===i.HALF_FLOAT&&(nt=i.RG16F),L===i.UNSIGNED_BYTE&&(nt=i.RG8),L===i.UNSIGNED_SHORT&&pt&&(nt=pt.RG16_EXT),L===i.SHORT&&pt&&(nt=pt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(nt=i.RG8UI),L===i.UNSIGNED_SHORT&&(nt=i.RG16UI),L===i.UNSIGNED_INT&&(nt=i.RG32UI),L===i.BYTE&&(nt=i.RG8I),L===i.SHORT&&(nt=i.RG16I),L===i.INT&&(nt=i.RG32I)),x===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),L===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),L===i.UNSIGNED_INT&&(nt=i.RGB32UI),L===i.BYTE&&(nt=i.RGB8I),L===i.SHORT&&(nt=i.RGB16I),L===i.INT&&(nt=i.RGB32I)),x===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),L===i.UNSIGNED_INT&&(nt=i.RGBA32UI),L===i.BYTE&&(nt=i.RGBA8I),L===i.SHORT&&(nt=i.RGBA16I),L===i.INT&&(nt=i.RGBA32I)),x===i.RGB&&(L===i.UNSIGNED_SHORT&&pt&&(nt=pt.RGB16_EXT),L===i.SHORT&&pt&&(nt=pt.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),x===i.RGBA){let ut=et?Vr:me.getTransfer(k);L===i.FLOAT&&(nt=i.RGBA32F),L===i.HALF_FLOAT&&(nt=i.RGBA16F),L===i.UNSIGNED_BYTE&&(nt=ut===we?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&pt&&(nt=pt.RGBA16_EXT),L===i.SHORT&&pt&&(nt=pt.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(y,x){let L;return y?x===null||x===Qn||x===vs?L=i.DEPTH24_STENCIL8:x===mn?L=i.DEPTH32F_STENCIL8:x===dr&&(L=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Qn||x===vs?L=i.DEPTH_COMPONENT24:x===mn?L=i.DEPTH_COMPONENT32F:x===dr&&(L=i.DEPTH_COMPONENT16),L}function R(y,x){return T(y)===!0||y.isFramebufferTexture&&y.minFilter!==We&&y.minFilter!==An?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function O(y){let x=new WeakRef(y);n.get(y).__ref=x,d.add(x),_.register(y,x,x)}function P(y){let x=n.get(y).__ref;x!==void 0&&(d.delete(x),_.unregister(x))}function U(y){C(y.target)}function z(y){I(y.target)}function C(y){y.removeEventListener("dispose",U),P(y),W(y),y.isVideoTexture&&f.delete(y),y.isHTMLTexture&&h.delete(y)}function I(y){y.removeEventListener("dispose",z),P(y),tt(y)}function N(){for(let y of d){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?I(x):C(x))}d.clear(),h.clear()}function W(y){let x=n.get(y);if(x.__webglInit===void 0)return;let L=y.source,H=p.get(L);if(H){let k=H[x.__cacheKey];k.usedTimes--,k.usedTimes===0&&F(y),Object.keys(H).length===0&&p.delete(L)}n.remove(y)}function F(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let L=y.source,H=p.get(L);delete H[x.__cacheKey],a.memory.textures--}function tt(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let L=y.depthTexture;if(L&&L.renderTarget===y&&C(L),y.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(x.__webglFramebuffer[k]))for(let et=0;et<x.__webglFramebuffer[k].length;et++)i.deleteFramebuffer(x.__webglFramebuffer[k][et]);else i.deleteFramebuffer(x.__webglFramebuffer[k]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[k])}else{if(Array.isArray(x.__webglFramebuffer))for(let k=0;k<x.__webglFramebuffer.length;k++)i.deleteFramebuffer(x.__webglFramebuffer[k]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let k=0;k<x.__webglColorRenderbuffer.length;k++)x.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[k]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let H=y.textures;for(let k=0,et=H.length;k<et;k++){let pt=n.get(H[k]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(H[k])}n.remove(y)}let $=0;function J(){$=0}function it(){return $}function ht(y){$=y}function yt(){let y=$;return y>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,y}function at(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function gt(y,x){let L=n.get(y);if(y.isVideoTexture&&V(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&L.__version!==y.version){let H=y.image;if(H===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(L,y,x);return}}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+x)}function Rt(y,x){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){ne(L,y,x);return}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+x)}function It(y,x){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){ne(L,y,x);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+x)}function Tt(y,x){let L=n.get(y);if(y.version>0&&L.__version!==y.version){ue(L,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+x)}let Bt={[ui]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Ao]:i.MIRRORED_REPEAT},jt={[We]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[rh]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[mf]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},xt={[vf]:i.NEVER,[ph]:i.ALWAYS,[yf]:i.LESS,[fh]:i.LEQUAL,[Mf]:i.EQUAL,[dh]:i.GEQUAL,[Sf]:i.GREATER,[bf]:i.NOTEQUAL};function qt(y,x){let L=x.magFilter,H=x.minFilter;if(x.type===mn&&x.format!==fi&&x.format!==yi&&t.has("OES_texture_float_linear")===!1&&((L!==We||H!==We&&H!==Qo)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=We,H=H!==We&&H!==An&&x.mipmaps.length>0?Qo:We),i.texParameteri(y,i.TEXTURE_WRAP_S,Bt[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Bt[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Bt[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,jt[L]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,jt[H]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,xt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===We||x.minFilter!==rh&&x.minFilter!==xs||x.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(y,x){let L=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",U),O(x));let H=x.source,k=p.get(H);k===void 0&&(k={},p.set(H,k));let et=at(x);if(et!==y.__cacheKey){k[et]===void 0&&(k[et]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),k[et].usedTimes++;let pt=k[y.__cacheKey];pt!==void 0&&(k[y.__cacheKey].usedTimes--,pt.usedTimes===0&&F(x)),y.__cacheKey=et,y.__webglTexture=k[et].texture}return L}function Vt(y,x,L){return Math.floor(Math.floor(y/L)/x)}function de(y,x,L,H){let et=y.updateRanges;if(et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,L,H,x.data);else{et.sort((Pt,B)=>Pt.start-B.start);let pt=0;for(let Pt=1;Pt<et.length;Pt++){let B=et[pt],mt=et[Pt],Mt=B.start+B.count,D=Vt(mt.start,x.width,4),G=Vt(B.start,x.width,4);mt.start<=Mt+1&&D===G&&Vt(mt.start+mt.count-1,x.width,4)===D?B.count=Math.max(B.count,mt.start+mt.count-B.start):(++pt,et[pt]=mt)}et.length=pt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Pt=0,B=et.length;Pt<B;Pt++){let mt=et[Pt],Mt=Math.floor(mt.start/4),D=Math.ceil(mt.count/4),G=Mt%x.width,rt=Math.floor(Mt/x.width),_t=D,Q=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,G),e.pixelStorei(i.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(i.TEXTURE_2D,0,G,rt,_t,Q,L,H,x.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function ne(y,x,L){let H=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(H=i.TEXTURE_3D);let k=ee(y,x),et=x.source;e.bindTexture(H,y.__webglTexture,i.TEXTURE0+L);let pt=n.get(et);if(et.version!==pt.__version||k===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let Q=me.getPrimaries(me.workingColorSpace),St=x.colorSpace===Fi?null:me.getPrimaries(x.colorSpace),Ct=x.colorSpace===Fi||Q===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ut=M(x.image,!1,s.maxTextureSize);ut=X(x,ut);let At=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),B=b(x.internalFormat,At,Pt,x.normalized,x.colorSpace,x.isVideoTexture);qt(H,x);let mt,Mt=x.mipmaps,D=x.isVideoTexture!==!0,G=pt.__version===void 0||k===!0,rt=et.dataReady,_t=R(x,ut);if(x.isDepthTexture)B=v(x.format===yi,x.type),G&&(D?e.texStorage2D(i.TEXTURE_2D,1,B,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,B,ut.width,ut.height,0,At,Pt,null));else if(x.isDataTexture)if(Mt.length>0){D&&G&&e.texStorage2D(i.TEXTURE_2D,_t,B,Mt[0].width,Mt[0].height);for(let Q=0,St=Mt.length;Q<St;Q++)mt=Mt[Q],D?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,mt.width,mt.height,At,Pt,mt.data):e.texImage2D(i.TEXTURE_2D,Q,B,mt.width,mt.height,0,At,Pt,mt.data);x.generateMipmaps=!1}else D?(G&&e.texStorage2D(i.TEXTURE_2D,_t,B,ut.width,ut.height),rt&&de(x,ut,At,Pt)):e.texImage2D(i.TEXTURE_2D,0,B,ut.width,ut.height,0,At,Pt,ut.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){D&&G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,B,Mt[0].width,Mt[0].height,ut.depth);for(let Q=0,St=Mt.length;Q<St;Q++)if(mt=Mt[Q],x.format!==Un)if(At!==null)if(D){if(rt)if(x.layerUpdates.size>0){let Ct=Th(mt.width,mt.height,x.format,x.type);for(let bt of x.layerUpdates){let Ut=mt.data.subarray(bt*Ct/mt.data.BYTES_PER_ELEMENT,(bt+1)*Ct/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,bt,mt.width,mt.height,1,At,Ut)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,mt.width,mt.height,ut.depth,At,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,B,mt.width,mt.height,ut.depth,0,mt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,mt.width,mt.height,ut.depth,At,Pt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,B,mt.width,mt.height,ut.depth,0,At,Pt,mt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{D&&G&&e.texStorage2D(i.TEXTURE_2D,_t,B,Mt[0].width,Mt[0].height);for(let Q=0,St=Mt.length;Q<St;Q++)mt=Mt[Q],x.format!==Un?At!==null?D?rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,mt.width,mt.height,At,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,B,mt.width,mt.height,0,mt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,mt.width,mt.height,At,Pt,mt.data):e.texImage2D(i.TEXTURE_2D,Q,B,mt.width,mt.height,0,At,Pt,mt.data)}else if(x.isDataArrayTexture)if(D){if(G&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,B,ut.width,ut.height,ut.depth),rt)if(x.layerUpdates.size>0){let Q=Th(ut.width,ut.height,x.format,x.type);for(let St of x.layerUpdates){let Ct=ut.data.subarray(St*Q/ut.data.BYTES_PER_ELEMENT,(St+1)*Q/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,St,ut.width,ut.height,1,At,Pt,Ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,Pt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ut.width,ut.height,ut.depth,0,At,Pt,ut.data);else if(x.isData3DTexture)D?(G&&e.texStorage3D(i.TEXTURE_3D,_t,B,ut.width,ut.height,ut.depth),rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,Pt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,B,ut.width,ut.height,ut.depth,0,At,Pt,ut.data);else if(x.isFramebufferTexture){if(G)if(D)e.texStorage2D(i.TEXTURE_2D,_t,B,ut.width,ut.height);else{let Q=ut.width,St=ut.height;for(let Ct=0;Ct<_t;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,B,Q,St,0,At,Pt,null),Q>>=1,St>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Q=i.canvas;if(Q.getAttribute("content")!=="drawable"&&Q.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Q){Q.appendChild(ut),h.add(x),Q.onpaint=Ut=>{let Wt=Ut.changedElements;for(let Ae of h)Wt.includes(Ae.image)&&(Ae.needsUpdate=!0)},Q.requestPaint();return}let St;try{St=Q.getElementImageDefaultSize(ut)}catch(Ut){if(Ut.name!=="InvalidStateError")throw Ut;Q.requestPaint();return}let Ct=Math.ceil(St.width),bt=Math.ceil(St.height);if(Ct===0||bt===0)return;(G||y.__width!==Ct||y.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Ct,y.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:Ct,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(D&&G){let Q=K(Mt[0]);e.texStorage2D(i.TEXTURE_2D,_t,B,Q.width,Q.height)}for(let Q=0,St=Mt.length;Q<St;Q++)mt=Mt[Q],D?rt&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At,Pt,mt):e.texImage2D(i.TEXTURE_2D,Q,B,At,Pt,mt);x.generateMipmaps=!1}else if(D){if(G){let Q=K(ut);e.texStorage2D(i.TEXTURE_2D,_t,B,Q.width,Q.height)}rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Pt,ut)}else e.texImage2D(i.TEXTURE_2D,0,B,At,Pt,ut);T(x)&&x.mipmapsAutoUpdate===!0&&S(H),pt.__version=et.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function ue(y,x,L){if(x.image.length!==6)return;let H=ee(y,x),k=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+L);let et=n.get(k);if(k.version!==et.__version||H===!0){e.activeTexture(i.TEXTURE0+L);let pt=me.getPrimaries(me.workingColorSpace),nt=x.colorSpace===Fi?null:me.getPrimaries(x.colorSpace),ut=x.colorSpace===Fi||pt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let At=x.isCompressedTexture||x.image[0].isCompressedTexture,Pt=x.image[0]&&x.image[0].isDataTexture,B=[];for(let bt=0;bt<6;bt++)!At&&!Pt?B[bt]=M(x.image[bt],!0,s.maxCubemapSize):B[bt]=Pt?x.image[bt].image:x.image[bt],B[bt]=X(x,B[bt]);let mt=B[0],Mt=r.convert(x.format,x.colorSpace),D=r.convert(x.type),G=b(x.internalFormat,Mt,D,x.normalized,x.colorSpace),rt=x.isVideoTexture!==!0,_t=et.__version===void 0||H===!0,Q=k.dataReady,St=R(x,mt);qt(i.TEXTURE_CUBE_MAP,x);let Ct;if(x.isDepthTexture){if(G=v(x.format===yi,x.type),_t)if(rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,G,mt.width,mt.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,G,mt.width,mt.height,0,Mt,D,null)}else if(At){rt&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,G,mt.width,mt.height);for(let bt=0;bt<6;bt++){Ct=B[bt].mipmaps;for(let Ut=0;Ut<Ct.length;Ut++){let Wt=Ct[Ut];x.format!==Un?Mt!==null?rt?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,0,0,Wt.width,Wt.height,Mt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,G,Wt.width,Wt.height,0,Wt.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,0,0,Wt.width,Wt.height,Mt,D,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut,G,Wt.width,Wt.height,0,Mt,D,Wt.data)}}}else{if(Ct=x.mipmaps,rt&&_t){Ct.length>0&&St++;let bt=K(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,G,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Pt){rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,B[bt].width,B[bt].height,Mt,D,B[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,G,B[bt].width,B[bt].height,0,Mt,D,B[bt].data);for(let Ut=0;Ut<Ct.length;Ut++){let Ae=Ct[Ut].image[bt].image;rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,0,0,Ae.width,Ae.height,Mt,D,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,G,Ae.width,Ae.height,0,Mt,D,Ae.data)}}else{rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Mt,D,B[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,G,Mt,D,B[bt]);for(let Ut=0;Ut<Ct.length;Ut++){let Wt=Ct[Ut];rt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,0,0,Mt,D,Wt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ut+1,G,Mt,D,Wt.image[bt])}}}T(x)&&x.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),et.__version=k.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function fe(y,x,L,H,k,et){let pt=r.convert(L.format,L.colorSpace),nt=r.convert(L.type),ut=b(L.internalFormat,pt,nt,L.normalized,L.colorSpace),At=n.get(x),Pt=n.get(L);if(Pt.__renderTarget=x,!At.__hasExternalTextures){let B=Math.max(1,x.width>>et),mt=Math.max(1,x.height>>et);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,et,ut,B,mt,x.depth,0,pt,nt,null):e.texImage2D(k,et,ut,B,mt,0,pt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),j(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,k,Pt.__webglTexture,0,ft(x)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,k,Pt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(y,x,L){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let H=x.depthTexture,k=H&&H.isDepthTexture?H.type:null,et=v(x.stencilBuffer,k),pt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;j(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(x),et,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(x),et,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,et,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,y)}else{let H=x.textures;for(let k=0;k<H.length;k++){let et=H[k],pt=r.convert(et.format,et.colorSpace),nt=r.convert(et.type),ut=b(et.internalFormat,pt,nt,et.normalized,et.colorSpace);j(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(x),ut,x.width,x.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(x),ut,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ut,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(y,x,L){let H=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(x.depthTexture);k.__renderTarget=x;let et=H?x.depthTexture.image[0]:x.depthTexture.image;(!k.__webglTexture||et.width!==x.width||et.height!==x.height)&&(et.width=x.width,et.height=x.height,x.depthTexture.needsUpdate=!0),H?Tt(x.depthTexture,0):gt(x.depthTexture,0);let pt=k.__webglTexture,nt=ft(x),ut=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,At=x.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fi)j(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ut,pt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,At,ut,pt,0);else if(x.depthTexture.format===yi)j(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,ut,pt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,At,ut,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(y){let x=n.get(y),L=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let H=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),H){let k=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,H.removeEventListener("dispose",k)};H.addEventListener("dispose",k),x.__depthDisposeCallback=k}x.__boundDepthTexture=H}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(L)for(let H=0;H<6;H++)Me(x.__webglFramebuffer[H],y,H);else y.texture.mipmaps.length>0?Me(x.__webglFramebuffer[0],y,0):Me(x.__webglFramebuffer,y,0);else if(L){x.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[H]),x.__webglDepthbuffer[H]===void 0)x.__webglDepthbuffer[H]=i.createRenderbuffer(),Ge(x.__webglDepthbuffer[H],y,!1);else{let k=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,et)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ge(x.__webglDepthbuffer,y,!1);else{let k=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(y,x,L){let H=n.get(y);x!==void 0&&fe(H.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Le(y)}function Y(y){let x=y.texture,L=n.get(y),H=n.get(x);y.addEventListener("dispose",z),O(y);let k=y.textures,et=y.isWebGLCubeRenderTarget===!0,pt=k.length>1;if(pt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=x.version,a.memory.textures++),et){L.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(x.mipmaps.length>0){L.__webglFramebuffer[nt]=[];for(let ut=0;ut<x.mipmaps.length;ut++)L.__webglFramebuffer[nt][ut]=i.createFramebuffer()}else L.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(x.mipmaps.length>0){L.__webglFramebuffer=[];for(let nt=0;nt<x.mipmaps.length;nt++)L.__webglFramebuffer[nt]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(pt)for(let nt=0,ut=k.length;nt<ut;nt++){let At=n.get(k[nt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&j(y)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let nt=0;nt<k.length;nt++){let ut=k[nt];L.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[nt]);let At=r.convert(ut.format,ut.colorSpace),Pt=r.convert(ut.type),B=b(ut.internalFormat,At,Pt,ut.normalized,ut.colorSpace,y.isXRRenderTarget===!0),mt=ft(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,B,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,L.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(L.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),qt(i.TEXTURE_CUBE_MAP,x);for(let nt=0;nt<6;nt++)if(x.mipmaps.length>0)for(let ut=0;ut<x.mipmaps.length;ut++)fe(L.__webglFramebuffer[nt][ut],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,ut);else fe(L.__webglFramebuffer[nt],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(x)?S(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let nt=0,ut=k.length;nt<ut;nt++){let At=k[nt],Pt=n.get(At),B=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(B=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Pt.__webglTexture),qt(B,At),fe(L.__webglFramebuffer,y,At,i.COLOR_ATTACHMENT0+nt,B,0),T(At)&&S(B)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(nt=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,H.__webglTexture),qt(nt,x),x.mipmaps.length>0)for(let ut=0;ut<x.mipmaps.length;ut++)fe(L.__webglFramebuffer[ut],y,x,i.COLOR_ATTACHMENT0,nt,ut);else fe(L.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,nt,0);T(x)?S(nt):x.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&Le(y)}function E(y){let x=y.textures;for(let L=0,H=x.length;L<H;L++){let k=x[L];if(T(k)&&k.mipmapsAutoUpdate===!0){let et=w(y),pt=n.get(k).__webglTexture;e.bindTexture(et,pt),S(et),e.unbindTexture()}}}let dt=[];function ot(y){if(y.samples>0){if(j(y)===!1){let x=y.textures,L=y.width,H=y.height,k=i.COLOR_BUFFER_BIT,et=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(y),nt=x.length>1;if(nt)for(let At=0;At<x.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let At=0;At<x.length;At++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[At]);let Pt=n.get(x[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,L,H,0,0,L,H,k,i.NEAREST),l===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+At),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&dt.push(et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let At=0;At<x.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,pt.__webglColorRenderbuffer[At]);let Pt=n.get(x[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function ft(y){return Math.min(s.maxSamples,y.samples)}function j(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function V(y){let x=a.render.frame;f.get(y)!==x&&(f.set(y,x),y.update())}function X(y,x){let L=y.colorSpace,H=y.format,k=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||L!==Gr&&L!==Fi&&(me.getTransfer(L)===we?(H!==Un||k!==En)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",L)),x}function K(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=yt,this.resetTextureUnits=J,this.getTextureUnits=it,this.setTextureUnits=ht,this.setTexture2D=gt,this.setTexture2DArray=Rt,this.setTexture3D=It,this.setTextureCube=Tt,this.rebindTextures=De,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=j,this.dispose=N}function Kx(i,t){function e(n,s=Fi){let r,a=me.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ah)return i.BYTE;if(n===oh)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===Un)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===Ta||n===Aa)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===fl||n===dl||n===pl||n===ml||n===wa||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===fl)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wa)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===Tl||n===Al||n===wl||n===El||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Ul||n===Ea||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:Qx,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new zh,g={},M=e.getContextAttributes(),T=null,S=null,w=[],b=[],v=new wt,R=null,O=null,P=new Mn;P.viewport=new Pe;let U=new Mn;U.viewport=new Pe;let z=[P,U],C=new $o,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let gt=w[at];return gt===void 0&&(gt=new tr,w[at]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(at){let gt=w[at];return gt===void 0&&(gt=new tr,w[at]=gt),gt.getGripSpace()},this.getHand=function(at){let gt=w[at];return gt===void 0&&(gt=new tr,w[at]=gt),gt.getHandSpace()};function W(at){let gt=b.indexOf(at.inputSource);if(gt===-1)return;let Rt=w[gt];Rt!==void 0&&(Rt.update(at.inputSource,at.frame,c||a),Rt.dispatchEvent({type:at.type,data:at.inputSource}))}function F(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",tt);for(let at=0;at<w.length;at++){let gt=b[at];gt!==null&&(b[at]=null,w[at].disconnect(gt))}I=null,N=null,m.reset();for(let at in g)delete g[at];if(t.setRenderTarget(T),p=null,u=null,h=null,s=null,S=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(v.width,v.height,!1),O!==null){let at=O.camera;at.fov=O.fov,at.zoom=O.zoom,at.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",F),s.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,It=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?yi:fi,It=M.stencil?vs:Qn);let Bt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Ln(u.textureWidth,u.textureHeight,{format:Un,type:En,depthTexture:new Ni(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ln(p.framebufferWidth,p.framebufferHeight,{format:Un,type:En,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(at){for(let gt=0;gt<at.removed.length;gt++){let Rt=at.removed[gt],It=b.indexOf(Rt);It>=0&&(b[It]=null,w[It].disconnect(Rt))}for(let gt=0;gt<at.added.length;gt++){let Rt=at.added[gt],It=b.indexOf(Rt);if(It===-1){for(let Bt=0;Bt<w.length;Bt++)if(Bt>=b.length){b.push(Rt),It=Bt;break}else if(b[Bt]===null){b[Bt]=Rt,It=Bt;break}if(It===-1)break}let Tt=w[It];Tt&&Tt.connect(Rt)}}function $(at,gt){gt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(gt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let gt=at.near,Rt=at.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),C.near=U.near=P.near=gt,C.far=U.far=P.far=Rt,(I!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),I=C.near,N=C.far),C.layers.mask=at.layers.mask|6,P.layers.mask=C.layers.mask&-5,U.layers.mask=C.layers.mask&-3;let It=at.parent,Tt=C.cameras;$(C,It);for(let Bt=0;Bt<Tt.length;Bt++)$(Tt[Bt],It);C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrixInverse.copy(P.projectionMatrixInverse),O===null&&at.isPerspectiveCamera&&(O={camera:at,fov:at.fov,zoom:at.zoom}),J(at,C,It)};function J(at,gt,Rt){Rt===null?at.matrix.copy(gt.matrixWorld):(at.matrix.copy(Rt.matrixWorld),at.matrix.invert(),at.matrix.multiply(gt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(gt.projectionMatrix),at.projectionMatrixInverse.copy(gt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=Js*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(at){return g[at]};let it=null;function ht(at,gt){if(f=gt.getViewerPose(c||a),d=gt,f!==null){let Rt=f.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let It=!1;Rt.length!==C.cameras.length&&(C.cameras.length=0,It=!0);for(let xt=0;xt<Rt.length;xt++){let qt=Rt[xt],ee=null;if(p!==null)ee=p.getViewport(qt);else{let de=h.getViewSubImage(u,qt);ee=de.viewport,xt===0&&(t.setRenderTargetTextures(S,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(S))}let Vt=z[xt];Vt===void 0&&(Vt=new Mn,Vt.layers.enable(xt),Vt.viewport=new Pe,z[xt]=Vt),Vt.matrix.fromArray(qt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(qt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ee.x,ee.y,ee.width,ee.height),xt===0&&(C.matrix.copy(Vt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),It===!0&&C.cameras.push(Vt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let xt=h.getDepthInformation(Rt[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let xt=0;xt<Rt.length;xt++){let qt=Rt[xt].camera;if(qt){let ee=g[qt];ee||(ee=new $r,g[qt]=ee);let Vt=h.getCameraImage(qt);ee.sourceTexture=Vt}}}}for(let Rt=0;Rt<w.length;Rt++){let It=b[Rt],Tt=w[Rt];It!==null&&Tt!==void 0&&Tt.update(It,gt,c||a)}it&&it(at,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),d=null}let yt=new sd;yt.setAnimationLoop(ht),this.setAnimationLoop=function(at){it=at},this.dispose=function(){}}},e1=new ve,pd=new te;pd.set(-1,0,0,0,1,0,0,0,1);function n1(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),T=M.envMap,S=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(e1.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i1(i,t,e,n){let s={},r={};function a(M,T){let S=T.program;n.uniformBlockBinding(M,S,s[M.id])}function o(M,T){let S=s[M.id];S===void 0&&(d(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let w=T.program;n.updateUBOMapping(M,w);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=i.createBuffer(),S=M.__size,w=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,v=S.length;b<v;b++){let R=S[b];if(Array.isArray(R))for(let O=0,P=R.length;O<P;O++)f(R[O],b,O,w);else f(R,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,T,S,w){if(u(M,T,S,w)===!0){let b=M.__offset,v=M.value;if(Array.isArray(v)){let R=0;for(let O=0;O<v.length;O++){let P=v[O],U=_(P,!0);h(P,M.__data,R),R+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function h(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function u(M,T,S,w){let b=M.value,v=T+"_"+S;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let R=w[v],O=!1;for(let P=0;P<b.length;P++)p(b[P],R,P)===!0&&(O=!0);return O}return p(b,w,v)}function p(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let w=T[S];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function d(M){let T=M.uniforms,S=0,w=16;for(let v=0,R=T.length;v<R;v++){let O=Array.isArray(T[v])?T[v]:[T[v]];for(let P=0,U=O.length;P<U;P++){let z=O[P],C=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(T[v])||Array.isArray(z.value),N=S;for(let F=0,tt=C.length;F<tt;F++){let $=C[F],J=_($,I),it=S%w,ht=it%J.boundary,yt=it+ht;S+=ht,yt!==0&&w-yt<J.storage&&(S+=w-yt),F===0&&(N=S),S+=J.storage}let W=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new W((S-N)/Float32Array.BYTES_PER_ELEMENT),z.__offset=N}}let b=S%w;return b>0&&(S+=w-b),M.__size=S,M.__cache={},this}function _(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function r1(){return Mi===null&&(Mi=new ds(s1,16,16,Qi,ti),Mi.name="DFG_LUT",Mi.minFilter=An,Mi.magFilter=An,Mi.wrapS=ci,Mi.wrapT=ci,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Vl=class{constructor(t={}){let{canvas:e=Tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=En}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let _=p,m=new Set([al,rl,sl]),g=new Set([En,Qn,dr,vs,el,nl]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],R=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,z=null,C=null,I=null,N=null;this._outputColorSpace=$e;let W=0,F=0,tt=null,$=-1,J=null,it=new Pe,ht=new Pe,yt=null,at=new Xt(0),gt=0,Rt=e.width,It=e.height,Tt=1,Bt=null,jt=null,xt=new Pe(0,0,Rt,It),qt=new Pe(0,0,Rt,It),ee=!1,Vt=new xi,de=new Po,ne=!1,ue=!1,fe=new ve,Ge=new q,Me=new Pe,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Y(){return tt===null?Tt:1}let E=n;function dt(A,Z){return e.getContext(A,Z)}let ot,ft,j,V,X,K,y,x,L,H,k,et,pt,nt,ut,At,Pt,B,mt,Mt,D,G,rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",St,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",bt,!1),E===null){let Z="webgl2";if(E=dt(Z,A),E===null)throw dt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(A){throw e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Yt("WebGLRenderer: "+A.message),A}function _t(){ot=new g_(E),ot.init(),D=new Kx(E,ot),ft=new r_(E,ot,t,D),j=new $x(E,ot),ft.reversedDepthBuffer&&u&&j.buffers.depth.setReversed(!0),C=E.createFramebuffer(),I=E.createFramebuffer(),N=E.createFramebuffer(),V=new v_(E),X=new Fx,K=new Jx(E,ot,j,X,ft,D,V),y=new m_(P),x=new xm(E),G=new i_(E,x),L=new __(E,x,V,G),H=new M_(E,L,x,G,V),B=new y_(E,ft,K),ut=new a_(X),k=new Ux(P,y,ot,ft,G,ut),et=new n1(P,X),pt=new Bx,nt=new Wx(ot),Pt=new n_(P,y,j,H,d,l),At=new jx(P,H,ft),rt=new i1(E,V,ft,j),mt=new s_(E,ot,V),Mt=new x_(E,ot,V),V.programs=k.programs,P.capabilities=ft,P.extensions=ot,P.properties=X,P.renderLists=pt,P.shadowMap=At,P.state=j,P.info=V}_!==En&&(O=new b_(_,e.width,e.height,o,s,r));let Q=new kh(P,E);this.xr=Q,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(A){A===void 0||A===Tt||(Tt=A,this.setSize(Rt,It,!1))},this.getSize=function(A){return A.set(Rt,It)},this.setSize=function(A,Z,ct=!0){if(Q.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=A,It=Z,e.width=Math.floor(A*Tt),e.height=Math.floor(Z*Tt),ct===!0&&(e.style.width=A+"px",e.style.height=Z+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(Rt*Tt,It*Tt).floor()},this.setDrawingBufferSize=function(A,Z,ct){Rt=A,It=Z,Tt=ct,e.width=Math.floor(A*ct),e.height=Math.floor(Z*ct),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,A,Z)},this.setEffects=function(A){if(_===En){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Z=0;Z<A.length;Z++)if(A[Z].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,Z,ct,st){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,Z,ct,st),j.viewport(it.copy(xt).multiplyScalar(Y()).round())},this.getScissor=function(A){return A.copy(qt)},this.setScissor=function(A,Z,ct,st){A.isVector4?qt.set(A.x,A.y,A.z,A.w):qt.set(A,Z,ct,st),j.scissor(ht.copy(qt).multiplyScalar(Y()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){j.setScissorTest(ee=A)},this.setOpaqueSort=function(A){Bt=A},this.setTransparentSort=function(A){jt=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,ct=!0){let st=0;if(A){let lt=!1;if(tt!==null){let Lt=tt.texture.format;lt=m.has(Lt)}if(lt){let Lt=tt.texture.type,zt=g.has(Lt),Dt=Pt.getClearColor(),Ft=Pt.getClearAlpha(),Ht=Dt.r,$t=Dt.g,pe=Dt.b;zt?(M[0]=Ht,M[1]=$t,M[2]=pe,M[3]=Ft,E.clearBufferuiv(E.COLOR,0,M)):(T[0]=Ht,T[1]=$t,T[2]=pe,T[3]=Ft,E.clearBufferiv(E.COLOR,0,T))}else st|=E.COLOR_BUFFER_BIT}Z&&(st|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&E.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",St,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),O!==null&&O.dispose(),Pt.dispose(),pt.dispose(),nt.dispose(),K.dispose(),X.dispose(),y.dispose(),H.dispose(),L.dispose(),G.dispose(),rt.dispose(),k.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Wn),Q.removeEventListener("sessionend",Et),re.stop()};function St(A){A.preventDefault(),Wr("WebGLRenderer: Context Lost."),U=!0}function Ct(){Wr("WebGLRenderer: Context Restored."),U=!1;let A=V.autoReset,Z=At.enabled,ct=At.autoUpdate,st=At.needsUpdate,lt=At.type;_t(),V.autoReset=A,At.enabled=Z,At.autoUpdate=ct,At.needsUpdate=st,At.type=lt}function bt(A){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ut(A){let Z=A.target;Z.removeEventListener("dispose",Ut),Wt(Z)}function Wt(A){Ae(A),X.remove(A)}function Ae(A){let Z=X.get(A).programs;Z!==void 0&&(Z.forEach(function(ct){k.releaseProgram(ct)}),(A.isShaderMaterial||A.isNodeMaterial)&&k.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,ct,st,lt,Lt){Z===null&&(Z=Le);let zt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Dt=Re(A,Z,ct,st,lt);j.setMaterial(st,zt);let Ft=ct.index,Ht=1;if(st.wireframe===!0){if(Ft=L.getWireframeAttribute(ct),Ft===void 0)return;Ht=2}let $t=ct.drawRange,pe=ct.attributes.position,Gt=$t.start*Ht,ce=($t.start+$t.count)*Ht;Lt!==null&&(Gt=Math.max(Gt,Lt.start*Ht),ce=Math.min(ce,(Lt.start+Lt.count)*Ht)),Ft!==null?(Gt=Math.max(Gt,0),ce=Math.min(ce,Ft.count)):pe!=null&&(Gt=Math.max(Gt,0),ce=Math.min(ce,pe.count));let Xe=ce-Gt;if(Xe<0||Xe===1/0)return;G.setup(lt,st,Dt,ct,Ft);let Ue,Ce=mt;if(Ft!==null&&(Ue=x.get(Ft),Ce=Mt,Ce.setIndex(Ue)),lt.isMesh)st.wireframe===!0?(j.setLineWidth(st.wireframeLinewidth*Y()),Ce.setMode(E.LINES)):Ce.setMode(E.TRIANGLES);else if(lt.isLine){let _n=st.linewidth;_n===void 0&&(_n=1),j.setLineWidth(_n*Y()),lt.isLineSegments?Ce.setMode(E.LINES):lt.isLineLoop?Ce.setMode(E.LINE_LOOP):Ce.setMode(E.LINE_STRIP)}else lt.isPoints?Ce.setMode(E.POINTS):lt.isSprite&&Ce.setMode(E.TRIANGLES);if(lt.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Ce.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let _n=lt._multiDrawStarts,kt=lt._multiDrawCounts,bn=lt._multiDrawCount,be=Ft?x.get(Ft).bytesPerElement:1,is=X.get(st).currentProgram.getUniforms();for(let xn=0;xn<bn;xn++)is.setValue(E,"_gl_DrawID",xn),Ce.render(_n[xn]/be,kt[xn])}else if(lt.isInstancedMesh)Ce.renderInstances(Gt,Xe,lt.count);else if(ct.isInstancedBufferGeometry){let _n=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,kt=Math.min(ct.instanceCount,_n);Ce.renderInstances(Gt,Xe,kt)}else Ce.render(Gt,Xe)};function Se(A,Z,ct,st){z!==null&&A.isNodeMaterial&&z.setObject(st,A),ne===!0&&ut.setState(A,ct,!1),A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=en,A.needsUpdate=!0,ns(A,Z,st),A.side=Ji,A.needsUpdate=!0,ns(A,Z,st),A.side=Ye):ns(A,Z,st)}this.compile=function(A,Z,ct=null){ct===null&&(ct=A),z!==null&&z.renderStart(A,Z,ct),b=nt.get(ct),b.init(Z),R.push(b),ct.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Z.layers)&&(b.pushLight(lt),lt.castShadow&&b.pushShadow(lt))}),A!==ct&&A.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Z.layers)&&(b.pushLight(lt),lt.castShadow&&b.pushShadow(lt))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),ue=this.localClippingEnabled,ne=ut.init(this.clippingPlanes,ue),ne===!0&&ut.setGlobalState(this.clippingPlanes,Z),z!==null&&At.render(b.state.shadowsArray,ct,Z);let st=new Set;return A.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Lt=lt.material;if(Lt)if(Array.isArray(Lt))for(let zt=0;zt<Lt.length;zt++){let Dt=Lt[zt];Se(Dt,ct,Z,lt),st.add(Dt)}else Se(Lt,ct,Z,lt),st.add(Lt)}),b=R.pop(),z!==null&&z.renderEnd(),st},this.compileAsync=function(A,Z,ct=null){let st=this.compile(A,Z,ct);return new Promise(lt=>{function Lt(){if(st.forEach(function(zt){let Ft=X.get(zt).currentProgram;(Ft===void 0||Ft.isReady())&&st.delete(zt)}),st.size===0){lt(A);return}setTimeout(Lt,10)}ot.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Je=null;function ri(A){Je&&Je(A)}function Wn(){re.stop()}function Et(){re.start()}let re=new sd;re.setAnimationLoop(ri),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(A){Je=A,Q.setAnimationLoop(A),A===null?re.stop():re.start()},Q.addEventListener("sessionstart",Wn),Q.addEventListener("sessionend",Et),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(A,Z);let ct=Q.enabled===!0&&Q.isPresenting===!0,st=O!==null&&(tt===null||ct)&&O.begin(P,tt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(Z),Z=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,Z,tt),b=nt.get(A,R.length),b.init(Z),b.state.textureUnits=K.getTextureUnits(),R.push(b),fe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?de.setFromArrayCamera(Z):Vt.setFromProjectionMatrix(fe,zn,Z.reversedDepth),ue=this.localClippingEnabled,ne=ut.init(this.clippingPlanes,ue),w=pt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){let zt=P.xr.getDepthSensingMesh();zt!==null&&Kt(zt,Z,-1/0,P.sortObjects)}Kt(A,Z,0,P.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),P.sortObjects===!0&&w.sort(Bt,jt),De=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,De&&Pt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&ut.beginShadows();let lt=b.state.shadowsArray;if(At.render(lt,A,Z),ne===!0&&ut.endShadows(),(st&&O.hasRenderPass())===!1){let zt=w.opaque,Dt=w.transmissive;if(b.setupLights(),Z.isArrayCamera){let Ft=Z.cameras;if(Dt.length>0)for(let Ht=0,$t=Ft.length;Ht<$t;Ht++){let pe=Ft[Ht];je(zt,Dt,A,pe)}De&&Pt.render(A);for(let Ht=0,$t=Ft.length;Ht<$t;Ht++){let pe=Ft[Ht];ge(w,A,pe,pe.viewport)}}else Dt.length>0&&je(zt,Dt,A,Z),De&&Pt.render(A),ge(w,A,Z)}tt!==null&&F===0&&(K.updateMultisampleRenderTarget(tt),K.updateRenderTargetMipmap(tt)),st&&O.end(P),A.isScene===!0&&A.onAfterRender(P,A,Z),G.resetDefaultState(),$=-1,J=null,R.pop(),R.length>0?(b=R[R.length-1],K.setTextureUnits(b.state.textureUnits),ne===!0&&ut.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,z!==null&&z.renderEnd()};function Kt(A,Z,ct,st){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)ct=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let zt=Z.isArrayCamera?de:Vt;if(!A.frustumCulled||A.intersectsFrustum(zt)){st&&Me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(fe);let Dt=H.update(A),Ft=A.material;Ft.visible&&w.push(A,Dt,Ft,ct,Me.z,null,Z)}}else if(A.isMesh||A.isLine||A.isPoints){let zt=Z.isArrayCamera?de:Vt;if(!A.frustumCulled||A.intersectsFrustum(zt)){let Dt=H.update(A),Ft=A.material;if(st&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Me.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Me.copy(Dt.boundingSphere.center)),Me.applyMatrix4(A.matrixWorld).applyMatrix4(fe)),Array.isArray(Ft)){let Ht=Dt.groups;for(let $t=0,pe=Ht.length;$t<pe;$t++){let Gt=Ht[$t],ce=Ft[Gt.materialIndex];ce&&ce.visible&&w.push(A,Dt,ce,ct,Me.z,Gt,Z)}}else Ft.visible&&w.push(A,Dt,Ft,ct,Me.z,null,Z)}}}let Lt=A.children;for(let zt=0,Dt=Lt.length;zt<Dt;zt++)Kt(Lt[zt],Z,ct,st)}function ge(A,Z,ct,st){let{opaque:lt,transmissive:Lt,transparent:zt}=A;b.setupLightsView(ct),ne===!0&&ut.setGlobalState(P.clippingPlanes,ct),st&&j.viewport(it.copy(st)),lt.length>0&&gn(lt,Z,ct),Lt.length>0&&gn(Lt,Z,ct),zt.length>0&&gn(zt,Z,ct),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function je(A,Z,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[st.id]===void 0){let Gt=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[st.id]=new Ln(1,1,{generateMipmaps:!0,type:Gt?ti:En,minFilter:xs,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Lt=b.state.transmissionRenderTarget[st.id],zt=st.viewport||it;Lt.setSize(zt.z*P.transmissionResolutionScale,zt.w*P.transmissionResolutionScale);let Dt=P.getRenderTarget(),Ft=P.getActiveCubeFace(),Ht=P.getActiveMipmapLevel();P.setRenderTarget(Lt),P.getClearColor(at),gt=P.getClearAlpha(),gt<1&&P.setClearColor(16777215,.5),P.clear(),De&&Pt.render(ct);let $t=P.toneMapping;P.toneMapping=vi;let pe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),b.setupLightsView(st),ne===!0&&ut.setGlobalState(P.clippingPlanes,st),gn(A,ct,st),K.updateMultisampleRenderTarget(Lt),K.updateRenderTargetMipmap(Lt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let ce=0,Xe=Z.length;ce<Xe;ce++){let Ue=Z[ce],{object:Ce,geometry:_n,material:kt,group:bn}=Ue;if(kt.side===Ye&&Ce.layers.test(st.layers)){let be=kt.side;kt.side=en,kt.needsUpdate=!0,On(Ce,ct,st,_n,kt,bn),kt.side=be,kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(K.updateMultisampleRenderTarget(Lt),K.updateRenderTargetMipmap(Lt))}P.setRenderTarget(Dt,Ft,Ht),P.setClearColor(at,gt),pe!==void 0&&(st.viewport=pe),P.toneMapping=$t}function gn(A,Z,ct){let st=Z.isScene===!0?Z.overrideMaterial:null;for(let lt=0,Lt=A.length;lt<Lt;lt++){let zt=A[lt],{object:Dt,geometry:Ft,group:Ht}=zt,$t=zt.material;$t.allowOverride===!0&&st!==null&&($t=st),Dt.layers.test(ct.layers)&&On(Dt,Z,ct,Ft,$t,Ht)}}function On(A,Z,ct,st,lt,Lt){z!==null&&lt.isNodeMaterial&&z.setObject(A,lt),A.onBeforeRender(P,Z,ct,st,lt,Lt),A.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),lt.onBeforeRender(P,Z,ct,st,A,Lt),lt.transparent===!0&&lt.side===Ye&&lt.forceSinglePass===!1?(lt.side=en,lt.needsUpdate=!0,P.renderBufferDirect(ct,Z,st,lt,A,Lt),lt.side=Ji,lt.needsUpdate=!0,P.renderBufferDirect(ct,Z,st,lt,A,Lt),lt.side=Ye):P.renderBufferDirect(ct,Z,st,lt,A,Lt),A.onAfterRender(P,Z,ct,st,lt,Lt)}function Ve(A){let Z=0;for(let ct of A)ct.texture!==null&&Z++;return Z}function ns(A,Z,ct){Z.isScene!==!0&&(Z=Le);let st=X.get(A),lt=b.state.lights,Lt=b.state.shadowsArray,zt=lt.state.version,Dt=k.getParameters(A,lt.state,Lt,Z,ct,b.state.lightProbeGridArray),Ft=k.getProgramCacheKey(Dt),Ht=st.programs;st.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Z.environment:null,st.fog=Z.fog;let $t=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;st.envMap=y.get(A.envMap||st.environment,$t),st.envMapRotation=st.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",Ut),Ht=new Map,st.programs=Ht,st.programVariants=new Map);let pe=Ht.get(Ft);if(pe!==void 0){if(st.currentProgram===pe&&st.lightsStateVersion===zt)return le(A,Dt),pe}else Dt.uniforms=k.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,ct,Dt),A.onBeforeCompile(Dt,P),pe=k.acquireProgram(Dt,Ft),Ht.set(Ft,pe),st.uniforms=Dt.uniforms;let Gt=st.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Gt.clippingPlanes=ut.uniform),le(A,Dt),st.needsLights=wi(A),st.lightsStateVersion=zt,st.needsLights&&(Gt.ambientLightColor.value=lt.state.ambient,Gt.sunLights.value=lt.state.sun,Gt.sunLightShadows.value=lt.state.sunShadow,Gt.directionalLights.value=lt.state.directional,Gt.directionalLightShadows.value=lt.state.directionalShadow,Gt.spotLights.value=lt.state.spot,Gt.spotLightShadows.value=lt.state.spotShadow,Gt.rectAreaLights.value=lt.state.rectArea,Gt.ltc_1.value=lt.state.rectAreaLTC1,Gt.ltc_2.value=lt.state.rectAreaLTC2,Gt.pointLights.value=lt.state.point,Gt.pointLightShadows.value=lt.state.pointShadow,Gt.hemisphereLights.value=lt.state.hemi,Gt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Gt.sunShadowCascade.value=lt.state.sunShadowCascade,Gt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Gt.spotLightMatrix.value=lt.state.spotLightMatrix,Gt.spotLightMap.value=lt.state.spotLightMap,Gt.pointShadowMatrix.value=lt.state.pointShadowMatrix),st.numLightProbeGrids=Ve(b.state.lightProbeGridArray),st.currentProgram=pe,st.uniformsList=null,pe}function Ar(A,Z,ct,st,lt){let Lt=X.get(A),zt=Lt.currentProgram.id+","+st+","+lt,Dt=Lt.programVariants.get(zt);return Dt===void 0?(Dt=ns(A,Z,ct),Lt.programVariants.set(zt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=st,Lt.toneMapping=lt),Dt}function vt(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=pr.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function le(A,Z){let ct=X.get(A);ct.outputColorSpace=Z.outputColorSpace,ct.batching=Z.batching,ct.batchingColor=Z.batchingColor,ct.instancing=Z.instancing,ct.instancingColor=Z.instancingColor,ct.instancingMorph=Z.instancingMorph,ct.skinning=Z.skinning,ct.morphTargets=Z.morphTargets,ct.morphNormals=Z.morphNormals,ct.morphColors=Z.morphColors,ct.morphTargetsCount=Z.morphTargetsCount,ct.numClippingPlanes=Z.numClippingPlanes,ct.numIntersection=Z.numClipIntersection,ct.vertexAlphas=Z.vertexAlphas,ct.vertexTangents=Z.vertexTangents,ct.toneMapping=Z.toneMapping}function Re(A,Z,ct,st,lt){Z.isScene!==!0&&(Z=Le),K.resetTextureUnits();let Lt=Z.fog,zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Z.environment:null,Dt=tt===null?P.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:me.workingColorSpace,Ft=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,Ht=y.get(st.envMap||zt,Ft),$t=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pe=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Gt=!!ct.morphAttributes.position,ce=!!ct.morphAttributes.normal,Xe=!!ct.morphAttributes.color,Ue=vi;st.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ue=P.toneMapping);let Ce=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,_n=Ce!==void 0?Ce.length:0,kt=X.get(st),bn=b.state.lights;if(ne===!0&&(ue===!0||A!==J)){let Oe=A===J&&st.id===$;ut.setState(st,A,Oe)}let be=!1,is=!1;st.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==bn.state.version||lt.isBatchedMesh&&kt.batching===!1||!lt.isBatchedMesh&&kt.batching===!0||lt.isBatchedMesh&&kt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&kt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&kt.instancing===!1||!lt.isInstancedMesh&&kt.instancing===!0||lt.isSkinnedMesh&&kt.skinning===!1||!lt.isSkinnedMesh&&kt.skinning===!0||lt.isInstancedMesh&&kt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&kt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&kt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&kt.instancingMorph===!1&&lt.morphTexture!==null||kt.envMap!==Ht||st.fog===!0&&kt.fog!==Lt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ut.numPlanes||kt.numIntersection!==ut.numIntersection)||kt.vertexAlphas!==$t||kt.vertexTangents!==pe||kt.morphTargets!==Gt||kt.morphNormals!==ce||kt.morphColors!==Xe||kt.morphTargetsCount!==_n||kt.numLightProbeGrids!==Ve(b.state.lightProbeGridArray)?be=!0:(kt.outputColorSpace!==Dt||kt.toneMapping!==Ue)&&(is=!0):(be=!0,kt.__version=st.version);let xn=kt.currentProgram;(be===!0||is===!0)&&(xn=is===!0?Ar(st,Z,lt,Dt,Ue):ns(st,Z,lt),z&&st.isNodeMaterial&&z.onUpdateProgram(st,xn,kt));let Oa=!1,Gi=!1,ss=!1,xe=xn.getUniforms(),ln=kt.uniforms;if(j.useProgram(xn.program)&&(Oa=!0,Gi=!0,ss=!0),st.id!==$&&($=st.id,Gi=!0),Oa||J!==A){j.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xe.setValue(E,"projectionMatrix",A.projectionMatrix),xe.setValue(E,"viewMatrix",A.matrixWorldInverse);let Qe=xe.map.cameraPosition;Qe!==void 0&&Qe.setValue(E,Ge.setFromMatrixPosition(A.matrixWorld)),ft.logarithmicDepthBuffer&&xe.setValue(E,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&xe.setValue(E,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,Gi=!0,ss=!0)}if(kt.needsLights&&(bn.state.sunShadowMap.length>0&&xe.setValue(E,"sunShadowMap",bn.state.sunShadowMap,K),bn.state.directionalShadowMap.length>0&&xe.setValue(E,"directionalShadowMap",bn.state.directionalShadowMap,K),bn.state.spotShadowMap.length>0&&xe.setValue(E,"spotShadowMap",bn.state.spotShadowMap,K),bn.state.pointShadowMap.length>0&&xe.setValue(E,"pointShadowMap",bn.state.pointShadowMap,K)),lt.isSkinnedMesh){xe.setOptional(E,lt,"bindMatrix"),xe.setOptional(E,lt,"bindMatrixInverse");let Oe=lt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),xe.setValue(E,"boneTexture",Oe.boneTexture,K))}lt.isBatchedMesh&&(xe.setOptional(E,lt,"batchingTexture"),xe.setValue(E,"batchingTexture",lt._matricesTexture,K),xe.setOptional(E,lt,"batchingIdTexture"),xe.setValue(E,"batchingIdTexture",lt._indirectTexture,K),xe.setOptional(E,lt,"batchingColorTexture"),lt._colorsTexture!==null&&xe.setValue(E,"batchingColorTexture",lt._colorsTexture,K));let qn=ct.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&B.update(lt,ct,xn),(Gi||kt.receiveShadow!==lt.receiveShadow)&&(kt.receiveShadow=lt.receiveShadow,xe.setValue(E,"receiveShadow",lt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Z.environment!==null&&(ln.envMapIntensity.value=Z.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=r1()),Gi){if(xe.setValue(E,"toneMappingExposure",P.toneMappingExposure),kt.needsLights&&Xn(ln,ss),Lt&&st.fog===!0&&et.refreshFogUniforms(ln,Lt),et.refreshMaterialUniforms(ln,st,Tt,It,b.state.transmissionRenderTarget[A.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Oe=S,Qe=0;for(let ai of b.state.lightProbeGridArray)ai.texture!==null&&(Oe.textures[Qe]=ai.texture,Oe.min[Qe]=ai.boundingBox.min,Oe.max[Qe]=ai.boundingBox.max,Oe.resolution[Qe]=ai.resolution,Oe.intensity[Qe]=ai.intensity,Qe++);for(let ai in Oe)Oe[ai].length=Qe;ln.probesSH.value=Oe.textures,ln.probesMin.value=Oe.min,ln.probesMax.value=Oe.max,ln.probesResolution.value=Oe.resolution,ln.probesIntensity.value=Oe.intensity}pr.upload(E,vt(kt),ln,K)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(pr.upload(E,vt(kt),ln,K),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&xe.setValue(E,"center",lt.center),xe.setValue(E,"modelViewMatrix",lt.modelViewMatrix),xe.setValue(E,"normalMatrix",lt.normalMatrix),xe.setValue(E,"modelMatrix",lt.matrixWorld),st.uniformsGroups!==void 0){let Oe=st.uniformsGroups;for(let Qe=0,ai=Oe.length;Qe<ai;Qe++){let iu=Oe[Qe];rt.update(iu,xn),rt.bind(iu,xn)}}return xn}function Xn(A,Z){A.ambientLightColor.needsUpdate=Z,A.sunLights.needsUpdate=Z,A.sunLightShadows.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function wi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(A,Z,ct){let st=X.get(A);st.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),X.get(A.texture).__webglTexture=Z,X.get(A.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){let ct=X.get(A);ct.__webglFramebuffer=Z,ct.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,ct=0){tt=A,W=Z,F=ct;let st=null,lt=!1,Lt=!1;if(A){let Dt=X.get(A);if(Dt.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(E.FRAMEBUFFER,Dt.__webglFramebuffer),it.copy(A.viewport),ht.copy(A.scissor),yt=A.scissorTest,j.viewport(it),j.scissor(ht),j.setScissorTest(yt),$=-1;return}else if(Dt.__webglFramebuffer===void 0)K.setupRenderTarget(A);else if(Dt.__hasExternalTextures)K.rebindTextures(A,X.get(A.texture).__webglTexture,X.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $t=A.depthTexture;if(Dt.__boundDepthTexture!==$t){if($t!==null&&X.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(A)}}let Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Lt=!0);let Ht=X.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ht[Z])?st=Ht[Z][ct]:st=Ht[Z],lt=!0):A.samples>0&&K.useMultisampledRTT(A)===!1?st=X.get(A).__webglMultisampledFramebuffer:Array.isArray(Ht)?st=Ht[ct]:st=Ht,it.copy(A.viewport),ht.copy(A.scissor),yt=A.scissorTest}else it.copy(xt).multiplyScalar(Tt).round(),ht.copy(qt).multiplyScalar(Tt).round(),yt=ee;if(ct!==0&&(st=C),j.bindFramebuffer(E.FRAMEBUFFER,st)&&j.drawBuffers(A,st),j.viewport(it),j.scissor(ht),j.setScissorTest(yt),lt){let Dt=X.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Dt.__webglTexture,ct)}else if(Lt){let Dt=Z;for(let Ft=0;Ft<A.textures.length;Ft++){let Ht=X.get(A.textures[Ft]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ft,Ht.__webglTexture,ct,Dt)}}else if(A!==null&&ct!==0){let Dt=X.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Dt.__webglTexture,ct)}$=-1};function Ne(A){let Z=X.get(A);return(Z.__readFormat!==A.format||Z.__readType!==A.type)&&(Z.__readFormat=A.format,Z.__readType=A.type,Z.__formatReadable=ft.textureFormatReadable(A.format),Z.__typeReadable=ft.textureTypeReadable(A.type)),Z}this.readRenderTargetPixels=function(A,Z,ct,st,lt,Lt,zt,Dt=0){if(!(A&&A.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Ht=j.getBoundFramebuffer(E.READ_FRAMEBUFFER);j.bindFramebuffer(E.READ_FRAMEBUFFER,Ft);try{let $t=A.textures[Dt],pe=$t.format,Gt=$t.type;A.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Dt);let ce=Ne($t);if(ce.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-st&&ct>=0&&ct<=A.height-lt&&E.readPixels(Z,ct,st,lt,D.convert(pe),D.convert(Gt),Lt)}finally{j.bindFramebuffer(E.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,Z,ct,st,lt,Lt,zt,Dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=X.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&zt!==void 0&&(Ft=Ft[zt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(Z>=0&&Z<=A.width-st&&ct>=0&&ct<=A.height-lt){let Ht=j.getBoundFramebuffer(E.READ_FRAMEBUFFER);j.bindFramebuffer(E.READ_FRAMEBUFFER,Ft);let $t=A.textures[Dt],pe=$t.format,Gt=$t.type;A.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+Dt);let ce=Ne($t);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Xe),E.bufferData(E.PIXEL_PACK_BUFFER,Lt.byteLength,E.STREAM_READ),E.readPixels(Z,ct,st,lt,D.convert(pe),D.convert(Gt),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),j.bindFramebuffer(E.READ_FRAMEBUFFER,Ht);let Ue=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await wf(E,Ue,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Xe),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Lt),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Xe),E.deleteSync(Ue),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,ct=0){let st=Math.pow(2,-ct),lt=Math.floor(A.image.width*st),Lt=Math.floor(A.image.height*st),zt=Z!==null?Z.x:0,Dt=Z!==null?Z.y:0;K.setTexture2D(A,0),j.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,ct,0,0,zt,Dt,lt,Lt),j.unbindTexture()},this.copyTextureToTexture=function(A,Z,ct=null,st=null,lt=0,Lt=0){let zt,Dt,Ft,Ht,$t,pe,Gt,ce,Xe,Ue=A.isCompressedTexture?A.mipmaps[Lt]:A.image;if(ct!==null)zt=ct.max.x-ct.min.x,Dt=ct.max.y-ct.min.y,Ft=ct.isBox3?ct.max.z-ct.min.z:1,Ht=ct.min.x,$t=ct.min.y,pe=ct.isBox3?ct.min.z:0;else{let xe=Math.pow(2,-lt);zt=Math.floor(A.width*xe),Dt=Math.floor(A.height*xe),A.isDataArrayTexture?Ft=Ue.depth:A.isData3DTexture?Ft=Math.floor(Ue.depth*xe):Ft=1,Ht=0,$t=0,pe=0}st!==null?(Gt=st.x,ce=st.y,Xe=st.z):(Gt=0,ce=0,Xe=0);let Ce=D.convert(Z.format),_n=D.convert(Z.type),kt;Z.isData3DTexture?(K.setTexture3D(Z,0),kt=E.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(K.setTexture2DArray(Z,0),kt=E.TEXTURE_2D_ARRAY):(K.setTexture2D(Z,0),kt=E.TEXTURE_2D),j.activeTexture(E.TEXTURE0),j.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,Z.flipY),j.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),j.pixelStorei(E.UNPACK_ALIGNMENT,Z.unpackAlignment);let bn=j.getParameter(E.UNPACK_ROW_LENGTH),be=j.getParameter(E.UNPACK_IMAGE_HEIGHT),is=j.getParameter(E.UNPACK_SKIP_PIXELS),xn=j.getParameter(E.UNPACK_SKIP_ROWS),Oa=j.getParameter(E.UNPACK_SKIP_IMAGES);j.pixelStorei(E.UNPACK_ROW_LENGTH,Ue.width),j.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ue.height),j.pixelStorei(E.UNPACK_SKIP_PIXELS,Ht),j.pixelStorei(E.UNPACK_SKIP_ROWS,$t),j.pixelStorei(E.UNPACK_SKIP_IMAGES,pe);let Gi=A.isDataArrayTexture||A.isData3DTexture,ss=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){let xe=X.get(A),ln=X.get(Z),qn=X.get(xe.__renderTarget),Oe=X.get(ln.__renderTarget);j.bindFramebuffer(E.READ_FRAMEBUFFER,qn.__webglFramebuffer),j.bindFramebuffer(E.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Qe=0;Qe<Ft;Qe++)Gi&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X.get(A).__webglTexture,lt,pe+Qe),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,X.get(Z).__webglTexture,Lt,Xe+Qe)),E.blitFramebuffer(Ht,$t,Ht+zt,$t+Dt,Gt,ce,Gt+zt,ce+Dt,E.DEPTH_BUFFER_BIT,E.NEAREST);j.bindFramebuffer(E.READ_FRAMEBUFFER,null),j.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(lt!==0||A.isRenderTargetTexture||X.has(A)){let xe=X.get(A),ln=X.get(Z);j.bindFramebuffer(E.READ_FRAMEBUFFER,I),j.bindFramebuffer(E.DRAW_FRAMEBUFFER,N);for(let qn=0;qn<Ft;qn++)Gi?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,xe.__webglTexture,lt,pe+qn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,xe.__webglTexture,lt),ss?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ln.__webglTexture,Lt,Xe+qn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ln.__webglTexture,Lt),lt!==0?E.blitFramebuffer(Ht,$t,Ht+zt,$t+Dt,Gt,ce,Gt+zt,ce+Dt,E.COLOR_BUFFER_BIT,E.NEAREST):ss?E.copyTexSubImage3D(kt,Lt,Gt,ce,Xe+qn,Ht,$t,zt,Dt):E.copyTexSubImage2D(kt,Lt,Gt,ce,Ht,$t,zt,Dt);j.bindFramebuffer(E.READ_FRAMEBUFFER,null),j.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ss?A.isDataTexture||A.isData3DTexture?E.texSubImage3D(kt,Lt,Gt,ce,Xe,zt,Dt,Ft,Ce,_n,Ue.data):Z.isCompressedArrayTexture?E.compressedTexSubImage3D(kt,Lt,Gt,ce,Xe,Ue.width,Ue.height,Ft,Ce,Ue.data):E.texSubImage3D(kt,Lt,Gt,ce,Xe,zt,Dt,Ft,Ce,_n,Ue):A.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Lt,Gt,ce,zt,Dt,Ce,_n,Ue.data):A.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Lt,Gt,ce,Ue.width,Ue.height,Ce,Ue.data):E.texSubImage2D(E.TEXTURE_2D,Lt,Gt,ce,zt,Dt,Ce,_n,Ue);j.pixelStorei(E.UNPACK_ROW_LENGTH,bn),j.pixelStorei(E.UNPACK_IMAGE_HEIGHT,be),j.pixelStorei(E.UNPACK_SKIP_PIXELS,is),j.pixelStorei(E.UNPACK_SKIP_ROWS,xn),j.pixelStorei(E.UNPACK_SKIP_IMAGES,Oa),Lt===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&E.generateMipmap(kt),j.unbindTexture()},this.initRenderTarget=function(A){X.get(A).__webglFramebuffer===void 0&&K.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?K.setTextureCube(A,0):A.isData3DTexture?K.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?K.setTexture2DArray(A,0):K.setTexture2D(A,0),j.unbindTexture()},this.resetState=function(){W=0,F=0,tt=null,j.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var md={type:"change"},Vh={type:"start"},_d={type:"end"},Xl=new fs,gd=new In,a1=Math.cos(70*Ms.DEG2RAD),rn=new q,Rn=2*Math.PI,Te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gh=1e-6,ql=class extends xa{constructor(t,e=null){super(t,e),this.state=Te.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vn.ROTATE,MIDDLE:Vn.DOLLY,RIGHT:Vn.PAN},this.touches={ONE:Kn.ROTATE,TWO:Kn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new wn,this._lastTargetPosition=new q,this._quat=new wn().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hr,this._sphericalDelta=new hr,this._scale=1,this._panOffset=new q,this._rotateStart=new wt,this._rotateEnd=new wt,this._rotateDelta=new wt,this._panStart=new wt,this._panEnd=new wt,this._panDelta=new wt,this._dollyStart=new wt,this._dollyEnd=new wt,this._dollyDelta=new wt,this._dollyDirection=new q,this._mouse=new wt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l1.bind(this),this._onPointerDown=o1.bind(this),this._onPointerUp=c1.bind(this),this._onContextMenu=g1.bind(this),this._onMouseWheel=f1.bind(this),this._onKeyDown=d1.bind(this),this._onTouchStart=p1.bind(this),this._onTouchMove=m1.bind(this),this._onMouseDown=h1.bind(this),this._onMouseMove=u1.bind(this),this._interceptControlDown=_1.bind(this),this._interceptControlUp=x1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(md),this.update(),this.state=Te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;rn.copy(e).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===Te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Rn:n>Math.PI&&(n-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),e.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=rn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new q(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new q(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xl.origin.copy(this.object.position),Xl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xl.direction))<a1?this.object.lookAt(this.target):(gd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xl.intersectPlane(gd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gh||this._lastTargetPosition.distanceToSquared(this.target)>Gh?(this.dispatchEvent(md),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Rn/60*this.autoRotateSpeed*t:Rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){rn.setFromMatrixColumn(e,0),rn.multiplyScalar(-t),this._panOffset.add(rn)}_panUp(t,e){this.screenSpacePanning===!0?rn.setFromMatrixColumn(e,1):(rn.setFromMatrixColumn(e,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(t),this._panOffset.add(rn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;rn.copy(s).sub(this.target);let r=rn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new wt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function o1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function l1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function c1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_d),this.state=Te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function h1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Te.DOLLY;break;case Vn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}break;case Vn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Te.PAN}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Vh)}function u1(i){switch(this.state){case Te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function f1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Te.NONE||(i.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_d))}function d1(i){this.enabled!==!1&&this._handleKeyDown(i)}function p1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Kn.ROTATE:if(this.enableRotate===!1){this.state=Te.NONE;break}this._handleTouchStartRotate(i),this.state=Te.TOUCH_ROTATE;break;case Kn.PAN:if(this.enablePan===!1){this.state=Te.NONE;break}this._handleTouchStartPan(i),this.state=Te.TOUCH_PAN;break;default:this.state=Te.NONE}break;case 2:switch(this.touches.TWO){case Kn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Te.TOUCH_DOLLY_PAN;break;case Kn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Te.TOUCH_DOLLY_ROTATE;break;default:this.state=Te.NONE}break;default:this.state=Te.NONE}this.state!==Te.NONE&&this.dispatchEvent(Vh)}function m1(i){switch(this._trackPointer(i),this.state){case Te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Te.NONE}}function g1(i){this.enabled!==!1&&i.preventDefault()}function _1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function x1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ts(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Fe;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let h=i[f],u=0,p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(h.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0,h=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)h.push(p.getX(d)+f);f+=i[u].attributes.position.count}l.setIndex(h)}for(let f in r){let h=xd(r[f]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,h)}for(let f in a){let h=a[f][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<h;++u){let p=[];for(let _=0;_<a[f].length;++_)p.push(a[f][_][u]);let d=xd(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(d)}}}return l}function xd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=f.isInterleavedBufferAttribute?mn:f.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new dn(a,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let h=l/e;for(let u=0,p=f.count;u<p;u++)for(let d=0;d<e;d++){let _=f.getComponent(u,d);o.setComponent(u+h,d,_)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var v1=new Float64Array(1),VM=new Int32Array(v1.buffer);var Yl=class extends hs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ie;t.deleteAttribute("uv");let e=new Ee({side:en}),n=new Ee,s=new da(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new _i(t,n,6),o=new tn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qt(t,xr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qt(t,xr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new Qt(t,xr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let h=new Qt(t,xr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let u=new Qt(t,xr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new Qt(t,xr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xr(i){return new la({color:0,emissive:16777215,emissiveIntensity:i})}var vd=(i,t,e)=>Math.max(t,Math.min(e,i)),y1=Math.PI/180,Jt={mate:0,fus:1,ala:2,cola:3,motor:4,caucho:5,vidrio:6,muro:7,techo:8,luz:9,lamina:10,acero:11,aspa:17},Da=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Zl=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},yd={0:[.55,.05,0],1:[.3,.08,0],2:[.42,.2,0],3:[.32,.05,0],4:[.3,.08,0],5:[.92,0,0],6:[.1,.35,0],7:[.8,0,0],8:[.85,0,0],9:[.5,0,1.4],10:[.42,.3,0],11:[.32,.65,0],17:[.5,.1,0]};function Md(){let i=[],t=[],e=[],n=[],s={P:i,N:t,C:e,I:n,get n(){return i.length/3},v(r,a,o){return i.push(r[0],r[1],r[2]),t.push(a[0],a[1],a[2]),e.push(o[0],o[1],o[2],o[3]||0),i.length/3-1},cara(r,a,o,l,c,f){let h=Zl(Da([a[0]-r[0],a[1]-r[1],a[2]-r[2]],[o[0]-r[0],o[1]-r[1],o[2]-r[2]]));h[0]*f[0]+h[1]*f[1]+h[2]*f[2]<0&&(h=[-h[0],-h[1],-h[2]]);let u=s.v(r,h,c);s.v(a,h,c),s.v(o,h,c),n.push(u,u+1,u+2),l&&(s.v(l,h,c),n.push(u,u+2,u+3))},reja(r,a,o,l,c,f,h){let u=[];for(let _=0;_<=a;_++)for(let m=0;m<=o;m++)u.push(r(_,m));let p=(_,m)=>u[(f?(_+a)%a:vd(_,0,a))*(o+1)+(h?(m+o)%o:vd(m,0,o))],d=s.n;for(let _=0;_<=a;_++)for(let m=0;m<=o;m++){let g=u[_*(o+1)+m],M=p(_-1,m),T=p(_+1,m),S=p(_,m-1),w=p(_,m+1),b=Da([T[0]-M[0],T[1]-M[1],T[2]-M[2]],[w[0]-S[0],w[1]-S[1],w[2]-S[2]]),v=c(g,_,m);Math.hypot(...b)<1e-7&&(b=v),b=Zl(b),b[0]*v[0]+b[1]*v[1]+b[2]*v[2]<0&&(b=[-b[0],-b[1],-b[2]]),s.v(g,b,typeof l=="function"?l(_,m):l)}for(let _=0;_<a;_++)for(let m=0;m<o;m++){let g=d+_*(o+1)+m;n.push(g,g+1,g+o+2,g,g+o+2,g+o+1)}},caja(r,a,o,l,c,f,h,u){let p=(d,_,m)=>[d,_,m];s.cara(p(r,o,c),p(a,o,c),p(a,l,c),p(r,l,c),h,[0,0,-1]),s.cara(p(r,o,f),p(a,o,f),p(a,l,f),p(r,l,f),h,[0,0,1]),s.cara(p(r,o,c),p(r,o,f),p(r,l,f),p(r,l,c),h,[-1,0,0]),s.cara(p(a,o,c),p(a,o,f),p(a,l,f),p(a,l,c),h,[1,0,0]),s.cara(p(r,l,c),p(a,l,c),p(a,l,f),p(r,l,f),u||h,[0,1,0]),s.cara(p(r,o,c),p(a,o,c),p(a,o,f),p(r,o,f),h,[0,-1,0])},rueda(r,a,o,l,c,f=14){s.reja((h,u)=>{let p=h/f*2*Math.PI,d=[[.55,-.5],[.93,-.5],[1,-.32],[1,.32],[.93,.5],[.55,.5]][u];return[r+d[1]*c,a+Math.sin(p)*l*d[0],o+Math.cos(p)*l*d[0]]},f,5,[.05,.05,.055,Jt.caucho],(h,u,p)=>[p<2?-1:p>3?1:0,h[1]-a,h[2]-o],1);for(let h of[-1,1]){let u=s.v([r+h*c*.3,a,o],[h,0,0],[.6,.62,.65,Jt.acero]);for(let p=0;p<=f;p++){let d=p/f*2*Math.PI;s.v([r+h*c*.48,a+Math.sin(d)*l*.56,o+Math.cos(d)*l*.56],[h,0,0],[.5,.52,.55,Jt.acero]),p&&n.push(u,u+p,u+p+1)}}},barra(r,a,o,l,c,f=8){let h=Zl([a[0]-r[0],a[1]-r[1],a[2]-r[2]]),u=Zl(Da(h,Math.abs(h[1])>.9?[1,0,0]:[0,1,0])),p=Da(h,u);s.reja((d,_)=>{let m=d/f*2*Math.PI,g=_?a:r,M=_?l:o;return[0,1,2].map(T=>g[T]+(u[T]*Math.cos(m)+p[T]*Math.sin(m))*M)},f,1,c,d=>{let _=(d[0]-r[0])*h[0]+(d[1]-r[1])*h[1]+(d[2]-r[2])*h[2];return[0,1,2].map(m=>d[m]-r[m]-h[m]*_)},1)},cinta(r,a,o,l=0){let c=[0,1,0];for(let f=0;f<r.length;f++){let h=r[f],u=r[f+1];if(u){let p=Math.hypot(u[0]-h[0],u[1]-h[1]);if(!p)continue;let d=-(u[1]-h[1])/p*a/2,_=(u[0]-h[0])/p*a/2;s.cara([h[0]+d,l,h[1]+_],[u[0]+d,l,u[1]+_],[u[0]-d,l,u[1]-_],[h[0]-d,l,h[1]-_],o,c)}if(f&&u){let p=s.v([h[0],l,h[1]],c,o);for(let d=0;d<=8;d++){let _=d*Math.PI/4;s.v([h[0]+Math.cos(_)*a/2,l,h[1]+Math.sin(_)*a/2],c,o),d&&n.push(p,p+d,p+d+1)}}}}};return s}var M1=[[/^(31|32)[0-9NQ]|^CS2/,1.98],[/^73|^7M|^75|^72/,1.88],[/^76/,2.52],[/^77/,3.1],[/^78/,2.88],[/^3[34]/,2.82],[/^35/,2.98],[/^74/,3.25],[/^388/,3.6],[/^M1F/,3],[/^M8|^100|^70M/,1.66],[/^E[79]0/,1.5],[/^CR/,1.35],[/^ER|^EM2/,1.14],[/^AT|^DH[47T]/,1.42]];function Sd(i,t,e){let n=Md(),s=i.l,r=i.b,a=M1.find(V=>V[0].test(t)),o=i.w||(a?a[1]:Math.max(.75,s*.05)),l=i.high,c=s<18,f=i.yc||(l?o+(c?.8:1.05):o*1.62+(c?.25:.5)),h=e?32:14,u=[.86,.87,.88,Jt.fus],p=[.56,.58,.61,Jt.ala],d=[.86,.87,.88,Jt.motor],_=[.55,.57,.6,Jt.acero],m=[.04,.045,.05,Jt.mate],g=Math.min(3.3*o,s*.2),M=Math.min(6.4*o,s*.36),T=[],S=e?[0,.004,.018,.045,.085,.14,.21,.3,.4,.52,.66,.82,1]:[0,.02,.09,.22,.45,1],w=e?[.12,.26,.4,.54,.68,.8,.9,.97,1]:[.3,.6,.85,1];for(let V of S)T.push([-s/2+V*g,V,0]);for(let V of[.33,.66])T.push([-s/2+g+(s-g-M)*V,1,0]);T.push([s/2-M,1,0]);for(let V of w)T.push([s/2-M+V*M,1,V]);let b=([V,X,K])=>{if(X<1){let y=Math.sqrt(1-(1-X)**2),x=-.24*o,L=Math.min(1,X*1.02),H=x+(o-x)*(.62*Math.pow(y,1.05)+.38*L*L*(3-2*L)),k=x-(o+x)*Math.pow(y,.92);return[V,o*Math.pow(y,1.06),H,k]}return[V,o*(1-.94*Math.pow(K,1.75)),o*(1-.1*K*K),-o+Math.pow(K,1.45)*o*1.78]},v=T.map(b);n.reja((V,X)=>{let[K,y,x,L]=v[V],H=X/h*2*Math.PI-Math.PI/2,k=(x+L)/2,et=(x-L)/2;return[Math.cos(H)*y,f+k+Math.sin(H)*et,K]},v.length-1,h,u,(V,X,K)=>{let y=K/h*2*Math.PI-Math.PI/2;return[Math.cos(y),Math.sin(y),X<2?-3+X*2:0]},0,1),n.fus=[v.length,h+1],e&&(n.barra([0,f+o*.78,s/2-.05],[0,f+o*.8,s/2+.25],o*.1,o*.08,m,8),l||n.reja((V,X)=>{let K=V/8,y=Math.PI+X/10*Math.PI,x=Math.sin(K*Math.PI);return[Math.cos(y)*o*(.98+.12*Math.sqrt(x)),f-o*.3+Math.sin(y)*o*(.7+.16*Math.sqrt(x))*Math.min(1,.55+x),-s*.17+K*s*.27]},8,10,p,V=>[V[0],V[1]-f,0]));let R=e?18:8,O=(V,X,K,y)=>{if(n.reja((L,H)=>{let[k,et,pt,nt,ut]=V[L],At=H/R*2*Math.PI,Pt=.5*(1+Math.cos(At)),B=5*ut*nt*(.2969*Math.sqrt(Pt)-.126*Pt-.3516*Pt*Pt+.2843*Pt*Pt*Pt-.1036*Pt**4)*(Math.sin(At)>=0?1:-1)+(K?0:nt*.02*4*Pt*(1-Pt));return K?[B,k,pt+Pt*nt]:[y*k-(et.n||0)*B*y,(et.y??et)+B*(1-(et.n||0)*.6),pt+Pt*nt]},V.length-1,R,X,(L,H,k)=>{let et=k/R*2*Math.PI,pt=Math.sin(et)>=0?1:-1,nt=Math.cos(et);return K?[pt,0,nt*.1]:[0,pt,nt*.1]},0,1),V[V.length-1][3]>.3&&!K){let L=n.n}},P=Math.tan((i.sw||27)*y1),U=r/2,z=l?-s*.075:-s*.215,C=l?f+o*.86:f-o*.6,I=l?.02:.095,N=l?r*.092:r*.185,W=l?r*.09:r*.108,F=l?r*.052:r*.04,tt=l?.45:.37,$=V=>l?z+(V>tt?(V-tt)*U*.06:0):z+V*U*P,J=V=>V<tt?N+(W-N)*V/tt:W+(F-W)*(V-tt)/(1-tt),it=V=>C+V*U*I+(l?0:V*V*U*.03),ht=e?[0,.12,tt,.55,.75,.9,.965]:[0,tt,.965],yt=ht.map(V=>[V*U,it(V),$(V),J(V),l?.15:.135-.035*V]),at=!l&&!i.nose&&s>17&&!/^(73[2-9F]|72|M8|100|70M|ER|CR19)/.test(t),gt=at?Math.min(2.6,r*.062):0,Rt=it(.965),It=$(.965),Tt=J(.965);at?yt.push([U*.985,{y:Rt+gt*.12,n:.4},It+gt*.25,Tt*.86,.09],[U*.996,{y:Rt+gt*.45,n:.95},It+gt*.55,Tt*.62,.08],[U,{y:Rt+gt,n:1},It+gt*.98,Tt*.34,.07]):yt.push([U*.99,it(.99),$(.99)+Tt*.12,Tt*.7,.08],[U,it(1),$(1)+Tt*.3,Tt*.3,.05]);for(let V of[1,-1])O(yt,X=>at&&X>=yt.length-2?[1,1,1,Jt.cola]:p,0,V);if(e&&!l&&!i.nose&&s>25)for(let V of[1,-1])for(let X of[.2,.44,.62]){let K=V*X*U,y=it(X)-J(X)*.045,x=$(X)+J(X)*.62,L=J(X)*.62;n.reja((H,k)=>{let et=H/6,pt=k/8*2*Math.PI,nt=Math.sin(et*Math.PI)**.6*r*.0062;return[K+Math.cos(pt)*nt,y-nt*.6+Math.sin(pt)*nt*1.5,x+et*L]},6,8,p,H=>[H[0]-K,H[1]-y,0],0,1)}let Bt=i.rear||l,jt=l?r*.145:s>60?s*.142:s*.158,xt=f+o*.72,qt=l?r*.15:s*.158,ee=l?s*.3:s*.485-qt*1.28,Vt=Bt?.62:.8,de=[1,1,1,Jt.cola];O([[xt-o*.3,0,ee-qt*.12,qt*1.15,.1],[xt+jt*.12,0,ee+jt*.12*Vt,qt*.98,.1],[xt+jt*.55,0,ee+jt*.55*Vt,qt*.7,.095],[xt+jt*.96,0,ee+jt*.96*Vt,qt*.42,.09],[xt+jt,0,ee+jt*Vt+qt*.05,qt*.3,.03]],de,1),e&&n.cara([.06,f+o*.93,ee-qt*.75],[.06,f+o*.9,ee+qt*.1],[.03,xt+jt*.14,ee+jt*.14*Vt+qt*.02],null,de,[1,0,0]);let ne=l?r*.15:Bt?r*.17:r*.178,ue=l?r*.062:s*.098,fe=Bt?ee+jt*Vt-ue*.05:s*.5-ue*1.75,Ge=Bt?xt+jt*.97:f+o*.42;for(let V of[1,-1])O([[0,Ge,fe,ue,.1],[ne*.5,Ge+ne*.045,fe+ne*.5*(Bt?.35:.62),ue*.72,.1],[ne*.96,Ge+ne*.09,fe+ne*.96*(Bt?.35:.62),ue*.42,.09],[ne,Ge+ne*.095,fe+ne*(Bt?.35:.62)+ue*.08,ue*.28,.04]],Bt?p:[.8,.81,.82,Jt.ala],0,V);let Me=(V,X,K,y,x,L=e?24:10)=>n.reja((H,k)=>{let et=k/L*2*Math.PI;return[V+Math.cos(et)*y[H][1],X+Math.sin(et)*y[H][1],K+y[H][0]]},y.length-1,L,x,(H,k)=>{let et=y[Math.max(0,k-1)],pt=y[Math.min(y.length-1,k+1)],nt=pt[0]-et[0],ut=pt[1]-et[1],At=Math.hypot(H[0]-V,H[1]-X)||1,Pt=nt<0?-1:1;return[(H[0]-V)/At*Math.abs(nt)*Pt,(H[1]-X)/At*Math.abs(nt)*Pt,-ut*Pt]},0,1),Le=(V,X,K,y,x)=>{Me(V,X,K,[[x*.3,y*.8],[x*.06,y*.8],[0,y*.86]],[.32,.33,.35,Jt.mate]),Me(V,X,K,[[0,y*.86],[-x*.012,y*.91],[x*.015,y*.965]],[.8,.81,.83,Jt.acero]),Me(V,X,K,[[x*.015,y*.965],[x*.16,y],[x*.4,y*.99],[x*.66,y*.86],[x*.74,y*.8]],d),Me(V,X,K,[[x*.66,y*.62],[x*.8,y*.52],[x*.92,y*.42]],_),Me(V,X,K,[[x*.86,y*.3],[x*1.02,y*.04]],[.3,.29,.28,Jt.acero]);let L=n.v([V,X,K+x*.22],[0,0,-1],m),H=e?24:10;for(let k=0;k<=H;k++){let et=k/H*2*Math.PI;n.v([V+Math.cos(et)*y*.8,X+Math.sin(et)*y*.8,K+x*.22],[0,0,-1],m),k&&n.I.push(L,L+k,L+k+1)}if(e){for(let k=0;k<20;k++){let et=k/20*2*Math.PI,pt=et+.2;n.cara([V+Math.cos(et)*y*.24,X+Math.sin(et)*y*.24,K+x*.17],[V+Math.cos(et)*y*.79,X+Math.sin(et)*y*.79,K+x*.17],[V+Math.cos(pt)*y*.79,X+Math.sin(pt)*y*.79,K+x*.21],[V+Math.cos(pt)*y*.24,X+Math.sin(pt)*y*.24,K+x*.21],[.26,.27,.29,Jt.acero],[-Math.sin(et)*.5,Math.cos(et)*.5,-1])}Me(V,X,K,[[x*.07,.02],[x*.12,y*.15],[x*.18,y*.25]],[.1,.1,.11,Jt.mate],12)}Me(V,X,K,[[x*.72,y*.8],[x*.72,y*.55]],m)},De=(V,X,K,y)=>{for(let x=0;x<6;x++){let L=x*Math.PI/3,H=Math.cos(L),k=Math.sin(L),et=y*.075;n.cara([V+H*y*.12-k*et,X+k*y*.12+H*et,K-.06],[V+H*y*.12+k*et,X+k*y*.12-H*et,K+.06],[V+H*y+k*et,X+k*y-H*et,K+.03],[V+H*y-k*et,X+k*y+H*et,K-.03],[.1,.1,.11,Jt.aspa],[0,0,-1])}Me(V,X,K,[[-y*.22,.01],[-y*.1,y*.1],[y*.06,y*.13]],[.7,.71,.73,Jt.acero],10)};if(i.rear){let V=Math.max(.45,s*.021),X=s*.125,K=f+o*.42,y=o+V*1.22,x=s*.5-M*.86;for(let L of[1,-1])Le(L*y,K,x,V,X),n.caja(Math.min(L*o*.6,L*(y-V*.8)),Math.max(L*o*.6,L*(y-V*.8)),K-.1,K+.1,x+X*.25,x+X*.75,p)}else if(!i.nose)for(let V of i.epos||[.33])for(let X of[1,-1]){let K=X*V*U;if(i.prop){let y=Math.max(.42,r*.021),x=l?it(V)-y*.55:it(V)+.05,L=$(V)-r*.085,H=r*.072;Me(K,x,L,[[0,y*.5],[.25,y*.82],[r*.05,y],[r*.13,y*.95],[r*.185,y*.35]],d,14),De(K,x,L,H)}else{let y=r*.0325*(i.epos&&i.epos.length>1?.8:1),x=y*3.9,L=Math.max(y+.5,it(V)-y*1.28),H=$(V)-x*.56;Le(K,L,H,y,x);let k=.14,et=it(V)+J(V)*.02;for(let pt of[k,-k])n.cara([K+pt,L+y*.92,H+x*.16],[K+pt,L+y*.7,H+x*.72],[K+pt,et-J(V)*.05,$(V)+J(V)*.55],[K+pt,et,$(V)+J(V)*.03],p,[pt,0,0]);n.cara([K+k,L+y*.92,H+x*.16],[K-k,L+y*.92,H+x*.16],[K-k,et,$(V)+J(V)*.03],[K+k,et,$(V)+J(V)*.03],p,[0,1,-.3])}}i.nose&&De(0,f,-s/2-.1,r*.085),i.rear3&&Le(0,xt+jt*.3,s*.27,s*.026,s*.15);let Y=n.I.length,E=r>45,dt=c?.28:E?.62:.52,ot=-s/2+Math.min(5.2,s*.135),ft=-s*.005,j=l?o*1.35:Math.max(o*1.25,r*.105);n.barra([0,f-o*.6,ot+.1],[0,dt*.8,ot],.13,.09,_,8);for(let V of[1,-1])n.rueda(V*dt*.55,dt*.72,ot,dt*.72,dt*.42,e?14:8);for(let V of[1,-1]){let X=V*j;n.barra([V*(l?o*.8:j*.98),l?f-o*.5:it(j/U)-.1,ft-.1],[X,dt,ft],.17,.13,_,8),e&&n.barra([V*o*.5,l?f-o*.7:C,ft],[X,dt*1.9,ft],.08,.08,_,6);let K=E?s>70&&/^77|^74|^388/.test(t)?[-1.45,0,1.45]:[-.75,.75]:[0];E&&n.barra([X,dt,ft+K[0]],[X,dt,ft+K[K.length-1]],.13,.13,_,6);for(let y of K)for(let x of[1,-1])n.rueda(X+x*dt*.75,dt,ft+y,dt,dt*.72,e?16:8)}return{g:n,n0:Y,ojo:[f+o*.4,s/2-o*1.15],yc:f,r:o,L:s,B:r,pta:[-o*.98,f-o*.42,-s/2+(c?o*2.6:Math.min(o*2.5,6.6))],ala:[$(.33),it(.33)],nz:g/o,co:M}}var es={};{let i=[.86,.6,.05,Jt.mate],t=[.86,.87,.88,Jt.mate],e=[.06,.065,.07,Jt.mate],n=[.1,.16,.2,Jt.vidrio],s=[.42,.44,.47,Jt.mate],r=[.1,.28,.55,Jt.mate],a=[.66,.68,.7,Jt.lamina],o=[.65,.1,.08,Jt.mate],l=(h,u)=>{let p=Md();u(p),es[h]=p},c=(h,u,p,d=.45,_=.3)=>{for(let m of[u,-u])for(let g of p)h.rueda(m,d,g,d,_,10)},f=(h,u,p,d,_,m,g)=>{h.caja(-u,u,p,p+(d-p)*.45,_,m,g),h.caja(-u*.96,u*.96,p+(d-p)*.45,d-.08,_+.12,m-.05,n),h.caja(-u,u,d-.08,d,_+.05,m,g)};l("tractor",h=>{h.caja(-1.35,1.35,.35,1.15,-2.9,2.9,i),h.caja(-1.2,1.2,1.15,1.35,-2.7,.6,s),f(h,1,1.15,2.15,.8,2.3,i),c(h,1.2,[-1.9,1.9],.55,.4),h.caja(-.9,.9,.7,.9,2.9,2.98,e),h.caja(-.12,.12,2.15,2.35,1.4,1.6,[1,.5,0,Jt.luz])}),l("barra",h=>{h.barra([0,.55,-2.1],[0,.5,2.1],.09,.09,o,6),h.caja(-.35,.35,.4,.65,-2.3,-2.05,i),c(h,.3,[.4],.18,.12)}),l("banda",h=>{h.caja(-1,1,.4,1.1,-3.2,2.6,t),f(h,.5,1.1,1.9,1.4,2.5,t),c(h,.9,[-2.1,1.7],.42,.3),h.cara([-.5,3.1,-4.6],[.5,3.1,-4.6],[.5,1,3.6],[-.5,1,3.6],e,[0,1,.3]);for(let u of[.52,-.52])h.barra([u,3.2,-4.6],[u,1.1,3.6],.08,.08,i,6)}),l("carros",h=>{h.caja(-.75,.75,.35,1,-6.6,-4.4,i),f(h,.65,1,1.8,-5.3,-4.4,i),c(h,.65,[-6,-4.9],.36,.25);for(let u=0;u<3;u++){let p=-3.6+u*3.3;h.caja(-.8,.8,.45,.6,p,p+2.7,s),h.caja(-.78,.78,.6,1.85,p+.1,p+2.6,[.5,.53,.57,Jt.lamina]),h.caja(-.82,.82,1.85,1.95,p,p+2.7,r),c(h,.68,[p+.4,p+2.2],.25,.16),h.barra([0,.45,p-.7],[0,.45,p],.05,.05,e,5)}}),l("mula",h=>{h.caja(-.75,.75,.35,1,-1.35,1.15,i),f(h,.65,1,1.85,-.2,1.1,i),c(h,.65,[-.85,.65],.36,.25)}),l("carreta",h=>{h.caja(-.8,.8,.45,.6,-1.35,1.35,s),h.caja(-.78,.78,.6,1.85,-1.25,1.25,[.5,.53,.57,Jt.lamina]),h.caja(-.82,.82,1.85,1.95,-1.35,1.35,r),c(h,.68,[-.95,.95],.25,.16),h.barra([0,.45,-2],[0,.45,-1.35],.05,.05,e,5)}),l("dolly",h=>{h.caja(-1.3,1.3,.35,.55,-1.7,1.7,s),h.caja(-1.2,1.2,.55,2.55,-1.55,1.5,[.7,.72,.75,Jt.lamina]),c(h,1.1,[-1.2,1.2],.26,.18),h.barra([0,.45,-2.4],[0,.45,-1.7],.05,.05,e,5)}),l("gasolina",h=>{f(h,1.2,.75,2.75,-4.6,-2.7,t),h.reja((u,p)=>{let d=p/14*2*Math.PI;return[Math.cos(d)*1.22,2+Math.sin(d)*.95,-2.4+u*6.6]},1,14,t,u=>[u[0],u[1]-2,0],0,1);for(let u of[-2.4,4.2])h.caja(-1.05,1.05,1.3,2.7,u-.03,u+.03,t);h.caja(-1.23,1.23,1.75,2,-1.5,3.4,o),h.caja(-1.1,1.1,.7,1.05,-4.4,4.2,e),c(h,1.05,[-3.8,1.6,2.9],.5,.35)}),l("comida",h=>{f(h,1.15,.7,2.5,-4.2,-2.5,t),h.caja(-1.1,1.1,.65,.9,-4,3.2,e),c(h,1,[-3.3,1.9],.48,.32);for(let u of[.8,-.8])h.barra([u,1,-1.4],[u,2.9,2.4],.09,.09,s,5),h.barra([u,1,2.4],[u,2.9,-1.4],.09,.09,s,5);h.caja(-1.2,1.2,2.9,5,-2.2,3.1,[.8,.82,.84,Jt.lamina]),h.caja(-1.1,1.1,2.8,2.95,-3.6,-2.2,s)}),l("planta",h=>{h.caja(-.8,.8,.5,1.7,-1.5,1.4,i),h.caja(-.81,.81,.8,1.4,-1.2,.2,s),c(h,.7,[-1,.9],.32,.2),h.barra([0,.5,-1.5],[0,.4,-2.6],.05,.05,e,5)}),l("escalera",h=>{h.caja(-1,1,.45,1,-2.6,3.6,t),f(h,.95,1,2,2.5,3.6,t),c(h,.9,[-1.6,2.8],.42,.3);for(let u=0;u<14;u++)h.caja(-.75,.75,1+u*.18,1.12+u*.18,2.2-u*.32,2.55-u*.32,s);for(let u of[.8,-.8])h.cara([u,1.05,2.5],[u,2,2.5],[u,4.55,-2.2],[u,3.6,-2.2],a,[u,0,0]);h.caja(-.85,.85,3.4,3.55,-3.6,-2.1,s);for(let u of[.85,-.85])h.caja(u-.03,u+.03,3.55,4.6,-3.6,-2.1,a)}),l("bus",h=>{h.caja(-1.45,1.45,.35,1.15,-6.8,6.8,r),h.caja(-1.43,1.43,1.15,2.55,-6.78,6.78,n),h.caja(-1.45,1.45,2.55,3.05,-6.8,6.8,t);for(let u=-6.8;u<6.9;u+=2.26)for(let p of[1.44,-1.44])h.caja(p-.03,p+.03,1.15,2.55,u-.09,u+.09,t);c(h,1.25,[-4.2,4.1],.5,.35)}),l("cargador",h=>{h.caja(-1.7,1.7,.4,.95,-4.4,4.6,i),h.caja(-1.75,1.75,3,3.25,-4.7,-2.4,s),h.caja(-1.7,1.7,2.95,3.15,-1.9,4.4,s);for(let u of[1.45,-1.45])h.barra([u,.95,-1.6],[u,2.95,3.6],.12,.12,i,5),h.barra([u,.95,3.6],[u,2.95,-1.6],.12,.12,i,5),h.barra([u,.95,-3.5],[u,3,-3.5],.14,.14,i,5);f(h,.5,3.25,4.7,-4.4,-3.4,t),c(h,1.5,[-3.2,3.2],.5,.4),h.caja(-1.35,1.35,3.15,5.1,-1.2,1.9,[.72,.74,.76,Jt.lamina])}),l("contenedor",h=>{for(let u=0;u<2;u++){let p=-3.6+u*3.8;h.caja(-1.3,1.3,.35,.55,p,p+3.4,s),h.caja(-1.2,1.2,.55,2.55,p+.15,p+3.2,[.7,.72,.75,Jt.lamina]),c(h,1.1,[p+.5,p+2.9],.26,.18)}}),l("persona",h=>{for(let u of[.1,-.1])h.caja(u-.075,u+.075,0,.82,-.08,.08,[.06,.08,.14,Jt.mate]);h.caja(-.22,.22,.8,1.42,-.13,.13,[.75,.95,.1,Jt.mate]),h.caja(-.225,.225,1.02,1.1,-.135,.135,[.9,.9,.9,Jt.mate]);for(let u of[.27,-.27])h.caja(u-.05,u+.05,.8,1.4,-.07,.07,[.95,.42,.04,Jt.mate]);h.reja((u,p)=>{let d=u/8*2*Math.PI,_=(p/4-.5)*Math.PI;return[Math.cos(d)*Math.cos(_)*.12,1.58+Math.sin(_)*.14,Math.sin(d)*Math.cos(_)*.12]},8,4,[.92,.92,.9,Jt.mate],u=>[u[0],u[1]-1.58,u[2]],1)}),l("cono",h=>{h.caja(-.18,.18,0,.04,-.18,.18,e),h.barra([0,.04,0],[0,.7,0],.13,.03,[.95,.25,.03,Jt.mate],8),h.barra([0,.36,0],[0,.5,0],.092,.065,[.92,.92,.92,Jt.mate],8)}),l("tunel",h=>{let u=[.74,.76,.78,Jt.lamina];h.caja(-1.5,1.5,-.25,.05,-1,0,s);for(let p of[1.5,-1.5])h.cara([p,.05,-1],[p,.05,0],[p,.95,0],[p,.95,-1],u,[p,0,0]),h.cara([p*.97,.95,-1],[p*.97,.95,0],[p*.97,2.15,0],[p*.97,2.15,-1],n,[p,0,0]),h.cara([p,2.15,-1],[p,2.15,0],[p,2.7,0],[p,2.7,-1],u,[p,0,0]);h.cara([-1.55,2.7,-1],[1.55,2.7,-1],[1.55,2.7,0],[-1.55,2.7,0],[.8,.82,.84,Jt.lamina],[0,1,0]),h.cara([-1.5,-.25,-1],[1.5,-.25,-1],[1.5,-.25,0],[-1.5,-.25,0],s,[0,-1,0])}),l("cabina",h=>{let u=[.78,.8,.82,Jt.lamina];h.reja((d,_)=>{let m=d/12*2*Math.PI;return[Math.cos(m)*1.95,_?2.85:-.25,Math.sin(m)*1.95]},12,1,u,d=>[d[0],0,d[2]],1);let p=h.v([0,3.05,0],[0,1,0],u);for(let d=0;d<=12;d++){let _=d/12*2*Math.PI;h.v([Math.cos(_)*1.95,2.85,Math.sin(_)*1.95],[0,1,0],u),d&&h.I.push(p,p+d,p+d+1)}h.caja(-1.55,1.55,-.2,2.65,-2.6,-1.4,e),h.caja(-1.35,1.35,0,2.5,-2.66,-2.55,[.85,.7,.45,Jt.luz])}),l("pata",h=>{h.caja(-1.2,-.95,0,1,-.15,.15,s),h.caja(.95,1.2,0,1,-.15,.15,s)}),l("bogie",h=>{h.caja(-1.3,1.3,.45,.75,-.3,.3,i);for(let u of[.95,-.95])h.rueda(u,.45,0,.45,.35,12)}),l("rotonda",h=>{h.reja((p,d)=>{let _=p/14*2*Math.PI;return[Math.cos(_)*2.3,d?7.9:4,Math.sin(_)*2.3]},14,1,[.8,.82,.84,Jt.lamina],p=>[p[0],0,p[2]],1);let u=h.v([0,8.2,0],[0,1,0],a);for(let p=0;p<=14;p++){let d=p/14*2*Math.PI;h.v([Math.cos(d)*2.3,7.9,Math.sin(d)*2.3],[0,1,0],a),p&&h.I.push(u,u+p,u+p+1)}h.barra([0,0,0],[0,4.1,0],.75,.75,[.6,.61,.62,Jt.muro],10)})}function Ts(i={}){let t=new Ee({vertexColors:!0,side:Ye,...i});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aca;varying vec3 vAca;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAca=aca;`),e.fragmentShader=`varying vec3 vAca;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vAca.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAca.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vAca.z;")},t.customProgramCacheKey=()=>"mundo",t}function bi(i,t=()=>!0,e,n){let s=[],r=[],a=[],o=[],l=[],c=[],f=new Map,h=e||((_,m,g)=>[_,m,g]),u=_=>{let m=f.get(_);return m!==void 0||(m=s.length/3,f.set(_,m),s.push(...h(i.P[_*3],i.P[_*3+1],i.P[_*3+2])),r.push(...h(i.N[_*3],i.N[_*3+1],i.N[_*3+2],1)),a.push(i.C[_*4],i.C[_*4+1],i.C[_*4+2]),o.push(...yd[i.C[_*4+3]]||yd[0]),n&&l.push(...n(_))),m};for(let _=0;_<i.I.length;_+=3){let m=i.I[_],g=i.I[_+1],M=i.I[_+2];if(!t(i.C[m*4+3],m))continue;m=u(m),g=u(g),M=u(M);let T=[s[g*3]-s[m*3],s[g*3+1]-s[m*3+1],s[g*3+2]-s[m*3+2]],S=[s[M*3]-s[m*3],s[M*3+1]-s[m*3+1],s[M*3+2]-s[m*3+2]],w=Da(T,S);w[0]*(r[m*3]+r[g*3]+r[M*3])+w[1]*(r[m*3+1]+r[g*3+1]+r[M*3+1])+w[2]*(r[m*3+2]+r[g*3+2]+r[M*3+2])<0?c.push(m,M,g):c.push(m,g,M)}let p=new Fe,d=(_,m,g)=>p.setAttribute(_,new ie(m,g));return d("position",s,3),d("normal",r,3),d("color",a,3),d("aca",o,3),n&&d("uv",l,2),p.setIndex(c),p}var jl=class{constructor(t,e,n=16){this.m={};for(let s in es){let r=new _i(bi(es[s]),e,s==="cono"?90:n);r.frustumCulled=!1,r.count=0,r.castShadow=s!=="cono",r.instanceMatrix.setUsage(ys),t.add(r),this.m[s]=r}}empieza(){for(let t in this.m)this.m[t].count=0}pon(t,e,n,s,r,a=0){let o=this.m[t],l=o.count;if(l>=o.instanceMatrix.count)return;let c=Math.hypot(s,r)||1,f=-s/c,h=-r/c,u=o.instanceMatrix.array,p=l*16;u[p]=h,u[p+1]=0,u[p+2]=-f,u[p+3]=0,u[p+4]=0,u[p+5]=1,u[p+6]=0,u[p+7]=0,u[p+8]=f,u[p+9]=0,u[p+10]=h,u[p+11]=0,u[p+12]=e,u[p+13]=a,u[p+14]=n,u[p+15]=1,o.count=l+1}termina(){for(let t in this.m){let e=this.m[t];e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}};var qh={LA:["LATAM","#2a0f87","#e4003b"],"4C":["LATAM","#2a0f87","#e4003b"],AV:["avianca","#d3222a","#d3222a"],JA:["JetSMART","#0e2a5c","#e4002b"],P5:["Wingo","#5a2d91","#5a2d91"],CM:["Copa Airlines","#14509f","#14509f"],DL:["DELTA","#0b1f3f","#a71930"],LH:["Lufthansa","#0b2359","#0b2359"],UX:["AirEuropa","#1f6fb2","#1f6fb2"],DM:["arajet","#5b2a86","#e2527a"],VE:["CLIC","#0c8f6e","#0c8f6e"],"9R":["SATENA","#1a4f8b","#1a4f8b"],AA:["American","#5f6b76","#0d5aa7"],UA:["UNITED","#0b3b8c","#0b3b8c"],IB:["IBERIA","#c8102e","#c8102e"],AF:["AIRFRANCE","#0b2359","#0b2359"],KL:["KLM","#00a1de","#00a1de"],AM:["AEROMEXICO","#0b2343","#0b2343"],TK:["TURKISH","#c70a0c","#c70a0c"],AC:["AIR CANADA","#111","#d22630"],NK:["spirit","#222","#f5d000"],B6:["jetBlue","#003876","#003876"]},Hh={};function S1(i,t,e,n){let s=(qh[i]?i:"")+e;if(Hh[s])return Hh[s];let r=2048,a=512,o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d"),[c,f,h]=qh[i]||["","#5a6672","#5a6672"];l.fillStyle="#f5f6f7",l.fillRect(0,0,r,a),l.fillStyle="#cfd4d8",l.fillRect(0,0,r,a*.1),l.fillRect(0,a*.9,r,a*.1);let u=d=>Math.asin(Math.max(-1,Math.min(1,d/n)))/(2*Math.PI)+.25;for(let d of[0,1]){l.save(),d&&(l.translate(r,0),l.rotate(Math.PI),l.translate(0,-a));let _=d?M=>r-M*r:M=>M*r,m=M=>a-M*a;l.fillStyle=h,l.beginPath(),[[.8,u(-n*.95)],[.9,.5],[1,.5],[1,0],[.86,0]].forEach(([M,T],S)=>l[S?"lineTo":"moveTo"](_(M),m(T))),l.fill(),l.fillStyle="#17202b";for(let M=t?.11:.15;M<(t?.83:.8);M+=.53/e*(t?1.05:1)){let T=_(M);l.beginPath(),l.roundRect(T-3.4,m(u(n*.36)),6.8,(u(n*.36)-u(n*.15))*a,3),l.fill()}l.strokeStyle="#8b939b",l.lineWidth=2;for(let M of t?[7/e,.33,.62,.85]:[5/e,.84]){let T=1/e*r;l.strokeRect(_(M)-T/2,m(u(n*.62)),T,(u(n*.62)-u(-n*.3))*a)}if(c){l.fillStyle=f,l.textBaseline="middle",l.textAlign="left";let M=Math.min(.34,c.length*.034)*r,T=.115*a;l.font=`700 ${T}px system-ui,sans-serif`;let S=l.measureText(c).width,w=d?_(t?.16:.185)-M:_(t?.16:.185);l.save(),l.translate(w,m(u(n*.66))),l.scale(M/S,1),l.fillText(c,0,0),l.restore()}l.fillStyle="#10161e";for(let M of[[[.0165,.493],[.0285,.493],[.0305,.425],[.0205,.42]],[[.0215,.412],[.0315,.417],[.0365,.372],[.028,.362]],[[.0295,.357],[.0375,.366],[.0425,.35],[.0365,.338]]])l.beginPath(),M.forEach(([T,S],w)=>l[w?"lineTo":"moveTo"](_(T),m(S))),l.closePath(),l.fill();l.restore()}let p=new Di(o);return p.colorSpace=$e,p.anisotropy=8,Hh[s]=p}var b1={A319:["319",33.8,35.8,25,.33],A320:["320",37.6,35.8,25,.33],A321:["321",44.5,35.8,25,.33],B737:["73H",39.5,34.3,25,.31],B7M8:["7M8",39.5,35.9,25,.31],B788:["788",56.7,60.1,32,.35],B789:["789",62.8,60.1,32,.35],A332:["332",58.8,60.3,30,.33],A333:["333",63.7,60.3,30,.33],A359:["359",66.8,64.8,31,.34],B763:["763",54.9,47.6,31,.33],B772:["772",63.7,60.9,31,.33]};function bd(i,t){let e=(i||"").toUpperCase(),n=/\bA ?(319|320|321|332|333|359)/.exec(e);return n?"A"+n[1]:/A33\d/.test(e)?"A332":/A35\d/.test(e)?"A359":/787-?(9|10)|B789/.test(e)?"B789":/787|B78/.test(e)?"B788":/B76|767/.test(e)?"B763":/B77|777/.test(e)?"B772":/MAX|7M8/.test(e)?"B7M8":/B73|737/.test(e)?"B737":t?"B788":"A320"}var Wh={},Xh=null;function T1(i){if(Wh[i])return Wh[i];let[t,e,n,s,r]=b1[i],a=e>50,o=a?5.4:3.95,l=Sd({l:e,b:n,sw:s,epos:[r],yc:o},t,1),c=l.g,[f,h]=c.fus,u=(d,_,m,g)=>g?[-d,_,-m]:[-d,_,-m-e/2],p=d=>d===Jt.cola;return Wh[i]={l:e,b:n,r:l.r,yc:o,ancho:a,fus:bi(c,(d,_)=>_<f*h,u,d=>[(c.P[d*3+2]+e/2)/e,1-d%h/(h-1)]),cola:bi(c,(d,_)=>_>=f*h&&p(d),u),res:bi(c,(d,_)=>_>=f*h&&!p(d),u)}}function Td(i){let t=T1(i),e=new qe,{l:n,r:s,ancho:r}=t;Xh=Xh||Ts();let a=new Ee({color:"#fff",roughness:.3,metalness:.06}),o=new Ee({color:"#5a6672",roughness:.32,side:Ye});for(let[l,c]of[[t.fus,a],[t.cola,o],[t.res,Xh]]){let f=new Qt(l,c);f.castShadow=!0,f.matrixAutoUpdate=!1,e.add(f)}return e.userData={tipo:i,r:s,l:n,b:t.b,ancho:r,p:r?7:5,ponAero(l){e.userData.al!==l&&(e.userData.al=l,a.map=S1(l,r,n,s),a.needsUpdate=!0,o.color.set((qh[l]||[])[2]||"#5a6672"))}},e.userData.ponAero(""),e}var _e={22:{x:5.8,s:-1,r:1,fijo:[[6.4,-30.2],[-22,-39.7]],D:[-28,-39],f:[.707,.707],esc:[4,-5.5]},24:{x:44.4,s:-1,r:1,fijo:[[44.4,-37.5]],D:[37,-43],f:[0,1],esc:[7,0]},27:{x:132,s:-1,r:-1,fijo:[[132,-39.5]],D:[124.5,-45],f:[0,1],esc:[7,0]},17:{x:28.5,s:1,r:1,fijo:[[28.5,36]],D:[36,41.5],f:[0,-1],esc:[-7,0]},15:{x:94.4,s:1,r:1,fijo:[[94.4,34]],D:[102,40],f:[0,-1],esc:[-7,0]},19:{x:5.8,s:1,r:0,fijo:[[6.4,33],[-8.5,33]],D:[-14,53],f:[1,0],esc:[0,-7]},20:{x:0,s:0,r:0,fijo:[[-21,0]],D:[-26.5,5],f:[1,0],esc:[0,-7]}},Bi=26,un={B6:{x:1.6,z:-6,e:"z",a:3.2},B7:{x:1.6,z:7.6,e:"z",a:3.2},B5:{x:40.5,z:-11.95,e:"x",a:4.7},B3:{x:55.4,z:-11.15,e:"x",a:6.3},B1:{x:143.3,z:-11,e:"x",a:6.6},B8:{x:23.3,z:12.15,e:"x",a:4.3},B9:{x:55.4,z:11.3,e:"x",a:6},B10:{x:132.5,z:11.4,e:"x",a:5.8},B4:{x:50.85,z:-.7,e:"z",a:5.3},B2:{x:127.5,z:6.1,e:"z",a:7},A21:{x:36,z:-9.6,e:"z",a:1.8},A18:{x:36,z:10,e:"z",a:1.8}},ze={A16:{x:33.8,z:-3.9,e:"x",a:2.2},A17:{x:37,z:-1.6,e:"z",a:2.2},A22:{x:37,z:2.4,e:"z",a:2.2},A23:{x:33.8,z:4.1,e:"x",a:2.8},A13:{x:46.8,z:-5.9,e:"z",a:2.4},A10:{x:80.7,z:-5.9,e:"z",a:2.4}},Ti={A24:{x:47.3,z:5.8,e:"z",a:2.4},A20:{x:95,z:5.8,e:"z",a:2.4},A1:{x:129.8,z:-6.8,e:"z",a:2.4},A12:{x:49.5,z:-4.75,e:"x",a:2.2},A28:{x:82,z:5.8,e:"z",a:2.4}},As={A14:{x:33.8,z:-12.9,e:"x",a:1.8},A15:{x:33.8,z:-7.2,e:"x",a:1.8},A7:{x:88.6,z:-7.6,e:"x",a:1.8},A8:{x:88.6,z:-12.9,e:"x",a:1.8}},yr={x:5.1,A:[4.9,7.6],B:[-1.35,1.35]},fn={PA:{x:5.1,z:6.25,e:"x",a:2.6},PB:{x:5.1,z:0,e:"x",a:2.6}},Yh={T:[[0,3.2,-6,2.2]],P:[[0,3.2,2.2,7.6]],R0:[[0,3.2,-14.3,-6],[3.2,40.5,-14.3,-9.6]],R1:[[40.5,55.4,-14.3,-9.6],[48.2,53.5,-9.6,-.7]],R2:[[55.4,92,-14.3,-8],[92,124,-14.3,-5.3],[124,143.3,-14.3,-7.7],[124,131,-7.7,6.1]],R3:[[143.3,150,-14.3,-7.7]],L0:[[0,3.2,7.6,14.3],[3.2,23.3,10,14.3]],L1:[[23.3,55.4,10,14.3],[48.2,53.5,-.7,10]],L2:[[55.4,92,8.3,14.3],[92,124,7.1,14.3],[124,132.5,8.5,14.3],[124,131,6.1,8.5]],L3:[[132.5,150,8.5,14.3]],H:[[3.2,36,-9.6,10]]},Ad={R:[[0,-12],[38,-12],[56,-11.2],[89,-11.2],[93,-12.4],[122,-12.4],[126,-11],[150,-11]],L:[[0,12.15],[52,12.15],[57,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[150,11.4]]},vr=(i,t)=>{let e=Ad[i];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let s=e[n-1],r=e[n];return s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])}return e[e.length-1][1]};function A1(i,t,e){let n=[[t,vr(i,t),0,0,1.3]],s=Ad[i].filter(r=>r[0]>Math.min(t,e)+.5&&r[0]<Math.max(t,e)-.5);e<t&&s.reverse();for(let r of s)n.push([r[0],r[1],0,0,1.3]);return n.push([e,vr(i,e),0,0,1.3]),n}function wd(i,t){let e=_e[i],n=t?-.1:-1.25,s=e.fijo,r=e.s*16.5,a=[];a.push([e.D[0],e.D[1],0,n,.25]);for(let o=s.length-1;o>=0;o--)a.push([s[o][0],s[o][1],0,o===s.length-1?n*.45:n*.2,.7]);return e.s?a.push([e.x,r,0,0,.7],[e.x,e.s*14.3,0,0,.6]):a.push([0,0,0,0,.6]),a}function Ed(i,t,e,n){let s=wd(i,t),r=s.length,a,o=_e[i];o.s?(a={s:o.s<0?"R":"L",x:o.x},s.push([o.x,vr(a.s,o.x),0,0,1])):(a={s:"T",x:1.6},s.push([1.6,0,0,0,.5]));let l=c=>{let f=A1(a.s,a.x,c);f.shift(),s.push(...f),a.x=c};for(let c of n){let f=un[c];if(f)if(c==="B6"||c==="B7"){let h=c==="B6"?"R":"L";a.s==="T"?(s.push([f.x,f.z,0,0,.8],[1.6,vr(h,1.6),0,0,1]),a={s:h,x:1.6}):(l(1.6),s.push([f.x,f.z,0,0,.8]),a={s:"T",x:1.6})}else if(f.e==="z"){l(f.x);let h=a.s==="R"?"L":"R";s.push([f.x,f.z,0,0,.85],[f.x,vr(h,f.x),0,0,1.2]),a={s:h,x:f.x}}else l(f.x),s[s.length-1][1]=f.z,s[s.length-1][4]=.85}return a.s==="T"&&(a={s:e[e.length-1]==="R3"?"R":"L",x:1.6},s.push([1.6,vr(a.s,1.6),0,0,1])),l(150),{P:s,tope:r-1}}var Ze={22:{f:1,r:[.3,33.6,-14,-1.7],bl:[{a:-3.4,x0:10.5,x1:31.5,z0:-12.6,z1:-5.2}],g:5.8},24:{f:1,r:[34.1,88.4,-14,-6.1],bl:[{a:-7.1,x0:50,x1:87,z0:-12.9,z1:-8.6}],g:44.4},27:{f:1,r:[88.8,143,-14,-7],bl:[{a:-8,x0:92,x1:126,z0:-12.9,z1:-9.4}],g:132},17:{f:1,r:[22.1,61.8,6,14],bl:[{a:7,x0:35,x1:60,z0:8.5,z1:12.9}],g:28.5},15:{f:1,r:[62.2,97,6,14],bl:[{a:7,x0:64.5,x1:88,z0:8.5,z1:12.9}],g:94.4},P:{f:0,r:[3.3,35.9,-9.5,9.9],bl:[{a:-2.3,x0:8,x1:34.5,z0:-8.7,z1:-3.8},{a:3,x0:8,x1:34.5,z0:4.5,z1:9.2}],g:5}},Mr=3.3;function Rd(i){let t=[];for(let r of i.bl)for(let a=r.x0;a<=r.x1+.01;a+=Mr)for(let o of[-1,1])for(let l=r.z0;l<=r.z1+.01;l+=.62)t.push([a+o*1.15,l,a+o*.42,o,r.a,1]);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=t.length-1;r>0;r--){let a=Math.floor(n()*(r+1));[t[r],t[a]]=[t[a],t[r]]}let s=t.length;for(let r=0;r<160;r++){let a=i.bl[r%i.bl.length],o=a.x0-1.4+n()*(a.x1-a.x0),l=(n()-.5)*1.3;t.push([o,a.a+l,o,n()*6.28,a.a,0])}return t.sillas=s,t}var he=(i,t,e=1)=>[i,t,1,0,e];function $l(i,t){let e=[he(150,11.6,1.6),he(99,11.6,1.4),he(99,4.1,1)],n=[he(150,-3.6,1.8),he(103,-3.6,1.4),he(97,-4.8,.7)];if(i==="27")return[he(150,-3.6,1.8),he(129.8,-3.6,1),he(129.8,-6.8,.7),he(129.8,-8,.4)];if(i==="15")return[...e,he(95,4.1,.8),he(95,5.8,.7),he(95,7,.4)];let s=t==="nal"?e:[he(150,-3.6,1.8),he(98.6,-3.6,1.2),he(98.6,4.1,1)],r=[...s,he(37,4.1,.7),he(37,2.4,.6)];if(i==="17")return t==="nal"?[...e,he(33.8,4.1,.8),he(31.5,4.1,.5),he(31.5,7,.4)]:[...s,he(47.3,4.1,.7),he(47.3,5.8,.7),he(47.3,7,.4)];let a=t==="nal"?[...r,he(37,-1.6,.6)]:[...n,he(49.5,-4.75,.6)];return i==="22"?[...a,he(37,t==="nal"?-3.9:-4.3,.6),he(33.8,-3.9,.6),he(32.6,-3.9,.4)]:i==="24"?t==="nal"?[...a,he(37,-4.6,.6),he(46.8,-4.6,.6),he(46.8,-5.9,.7),he(46.8,-7.1,.4)]:[...n,he(80.7,-4.8,.7),he(80.7,-5.9,.7),he(80.7,-7.1,.4)]:[...r,he(37,.4,.4),he(32.6,.4,.3),[22.6,.4,0,0,.3],[20.4,.4,0,0,.4]]}var Cd=i=>{let t={...ze,...Ti};return Object.keys(t).filter(e=>i.some(n=>n[2]>.9&&Math.hypot(n[0]-t[e].x,n[1]-t[e].z)<.3))};function Pd(i,t,e,n){let s=_e[i],r=[];if(i==="20")r.push([6.9,n,0,0,.4],[6.9,0,0,0,.4],[5.1,0,0,0,.5],[1.6,0,0,0,.6]);else if(i==="19")r.push([6.9,n,0,0,.4],[6.9,6.25,0,0,.4],[5.1,6.25,0,0,.5],[1.6,6.25,0,0,.6],[1.6,7.6,0,0,.8],[1.6,12.15,0,0,1],[5.8,12.15,0,0,.8]);else{let o=s.x,l=s.s,c=s.r,f=h=>l*h;r.push([o,n+l*.6,1,0,.3],[o,f(12),1,0,.35],[o,f(14.3),1,0,.5],[o,f(17.6),1,0,.6],[o+c*2.2,f(17.6),1,0,.6],[o+c*(2.2+Bi),f(17.6),.5,0,.6],[o+c*(3.6+Bi),f(17.6),.5,0,.4],[o+c*(3.6+Bi),f(15.5),.5,0,.4],[o+c*(2.2+Bi),f(15.5),.5,0,.6],[o+c*2.2,f(15.5),0,0,.6])}let a=wd(i,t).reverse();if(s.r&&a.splice(0,1),e){let o=s.fijo[s.fijo.length-1],[l,c]=s.esc;a.pop(),a.push([o[0]+l*.25,o[1]+c*.25,0,-.6,.4],[o[0]+l*1.5,o[1]+c*1.5,0,-4.7,.4],[o[0]+l*2,o[1]+c*2,0,-4.7,.4])}return r.push(...a),r}function zi(i){let t=i.length,e=new Float32Array(t),n=[],s=(r,a)=>{let o=a[0]-r[0],l=a[1]-r[1],c=Math.hypot(o,l)||1;return[o/c,l/c]};for(let r=1;r<t;r++)e[r]=e[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1],(i[r][2]-i[r-1][2])*4+i[r][3]-i[r-1][3]);for(let r=0;r<t;r++){let a=r?s(i[r-1],i[r]):s(i[0],i[1]),o=r<t-1?s(i[r],i[r+1]):a,l=-(a[1]+o[1]),c=a[0]+o[0],f=Math.hypot(l,c);if(f<.3)l=-a[1],c=a[0];else{let h=Math.max(.6,f/2);l=l/f/h,c=c/f/h}n.push([l*i[r][4],c*i[r][4]])}return{P:i,S:e,O:n,L:e[t-1]}}function ws(i,t,e,n){let{P:s,S:r,O:a}=i,o=1,l=s.length;for(t=Math.max(0,Math.min(i.L,t));o<l-1&&r[o]<t;)o++;let c=s[o-1],f=s[o],h=r[o]>r[o-1]?(t-r[o-1])/(r[o]-r[o-1]):0,u=a[o-1],p=a[o],d=c[0]+u[0]*e,_=c[1]+u[1]*e,m=f[0]+p[0]*e,g=f[1]+p[1]*e;return n.x=d+(m-d)*h,n.z=_+(g-_)*h,n.f=c[2]+(f[2]-c[2])*h,n.h=c[3]+(f[3]-c[3])*h,n.g=Math.atan2(m-d,g-_),n}var ei=13.15,ke=14.05,w1=[[150,-14.3],[158,-26.8],[672.1,-35.1],[912.2,-35.6],[912.5,-6],[858,-4.4],[858,8.4],[759.3,9],[685.6,-3.5],[600.7,9.5],[589.6,31.1],[589.6,66.4],[406.6,67.1],[396.3,68.1],[387.2,72.9],[377.5,83.3],[372.5,94.9],[373,187.7],[314.9,188.8],[315.5,238.1],[354.8,237.4],[357,329.9],[247.8,332.2],[-6.3,332.9],[-7,293.9],[64.3,291.3],[226.7,289.7],[242.2,286.3],[255.7,279.6],[265.2,272.2],[272.4,265.3],[277.5,257.1],[282.9,245.6],[285.7,234.1],[285.3,159.8],[287.3,82.7],[285.9,64.6],[283.8,54.5],[280.4,47.1],[275.5,39.2],[268.5,31.7],[260.8,25.2],[252.7,19.7],[243.3,15.1],[228.3,14.3],[150,14.3]];function Id(i,t,e,n,s){let r=new qe,a=new i;s.add(r);let o=(C,I={})=>new Ee({color:C,roughness:.5,...I}),l=C=>(C.wrapS=C.wrapT=ui,C),c=l(t(64,64,(C,I)=>{let N=C.createLinearGradient(0,0,I,0);N.addColorStop(0,"#c9ccce"),N.addColorStop(.12,"#f3f4f4"),N.addColorStop(.5,"#eceeee"),N.addColorStop(.88,"#f3f4f4"),N.addColorStop(1,"#b9bdc0"),C.fillStyle=N,C.fillRect(0,0,I,I)})),f=l(t(256,256,(C,I)=>{C.fillStyle="#d3d5d5",C.fillRect(0,0,I,I);for(let N=0;N<900;N++){let W=180+Math.random()*50|0;C.fillStyle=`rgba(${W},${W},${W},.18)`,C.fillRect(Math.random()*I,Math.random()*I,3,14)}C.fillStyle="#a9adaf";for(let N=0;N<8;N++)C.fillRect(N*32,0,2,I);C.fillRect(0,0,I,2)})),h={blanco:o("#eef0f0",{roughness:.42,metalness:.12}),lamina:o("#ffffff",{map:c,roughness:.42,metalness:.2}),techo:o("#ffffff",{map:f,roughness:.75}),alero:o("#dfe1e1",{roughness:.8}),vid:o("#24435a",{roughness:.07,metalness:.55,emissive:"#ffdca6",emissiveIntensity:0}),aire:o("#b4b9bb",{roughness:.6,metalness:.25}),rej:o("#4b5155",{roughness:.8}),puenteV:Ts()},u={vid:h.vid.clone(),blanco:h.blanco.clone(),techo:h.techo.clone(),muro:o("#a9acad",{roughness:.85})},p=(C,I,N,W,F,tt,$,J=1)=>{let it=new Ie(Math.abs(N-I),Math.abs(F-W),Math.abs($-tt));it.translate((I+N)/2,(W+F)/2,(tt+$)/2);let ht=it.attributes.position,yt=it.attributes.normal,at=it.attributes.uv;for(let gt=0;gt<ht.count;gt++){let Rt=Math.abs(yt.getX(gt))>.5?ht.getZ(gt):ht.getX(gt),It=Math.abs(yt.getY(gt))>.5?ht.getZ(gt):ht.getY(gt);at.setXY(gt,Rt/J,It/J)}a.pon(C,it)},d=4.7,_=4.7+4;for(let C of[-1,1]){let I=(N,W)=>C<0?[-W,-N]:[N,W];for(let[N,W]of[[d-.62,d+.12],[_-1,_+.12]])p(h.blanco,-.35,150,N,W,...I(14.3,14.3+.38));for(let[N,W]of[[d+.12,_-1],[_+.12,ei]])p(h.vid,0,150,N,W,...I(14.3+.07,14.3+.13));for(let N=0;N<=150;N+=3.8)if(!Object.values(_e).some(W=>W.s===C&&Math.abs(W.x-N)<1.9))for(let[W,F]of[[d+.12,_-1],[_+.12,ei]])p(h.blanco,N-.05,N+.05,W,F,...I(14.3+.13,14.3+.3));p(h.blanco,-2,150,ei,ke,...I(14.3+1.5,14.3+2)),p(h.alero,-2,150,ei,ei+.08,...I(14.3-.2,14.3+1.9))}for(let[C,I]of[[d-.62,d+.12],[_-1,_+.12]])p(h.blanco,-.4,0,C,I,-14.3-.38,14.3+.38);for(let[C,I]of[[d+.12,_-1],[_+.12,ei]]){p(h.vid,-.13,-.07,C,I,-14.3,C<_?-1.35:14.3),C<_&&p(h.vid,-.13,-.07,C,I,1.35,14.3);for(let N=-14.3;N<=14.3;N+=3.575)(Math.abs(N)>1.5||C>_)&&p(h.blanco,-.3,-.13,C,I,N-.05,N+.05)}p(h.blanco,-2,-1.5,ei,ke,-14.3-2,14.3+2),p(h.alero,-2,.2,ei,ei+.08,-14.3,14.3),p(h.techo,-1.6,150,ke-.25,ke-.12,-14.3-1.6,14.3+1.6,6);for(let C=9;C<136;C+=18)p(h.blanco,C,C+13,ke-.12,ke+.55,-1.5,1.5),p(h.vid,C+.25,C+12.75,ke+.55,ke+.72,-1.25,1.25);[[14,-8,5],[33,8.5,4],[41,8.5,3],[58,-9,6],[76,8,5],[87,-8.5,3.4],[104,8.6,6],[121,-8.4,5],[134,8.2,3.6]].forEach(([C,I,N])=>{p(h.aire,C,C+N,ke-.1,ke+1.5,I-1.3,I+1.3),p(h.rej,C+.3,C+N-.3,ke+.3,ke+1.2,I-1.33,I+1.33);for(let W=C+1;W<C+N-.6;W+=1.7){let F=new hn(.6,.6,.18,14);F.translate(W,ke+1.58,I),a.pon(h.rej,F)}});for(let C of[-5.2,5.2])p(h.aire,6,142,ke-.1,ke+.22,C-.3,C+.3);for(let C in _e){let I=_e[C];if(!I.r)continue;let N=I.s,W=I.r>0?I.x-2.3:I.x-Bi-4.5,F=I.r>0?I.x+Bi+4.5:I.x+2.3,tt=(J,it)=>N<0?[-it,-J]:[J,it],$=19;for(let[J,it,ht]of[[h.lamina,d-.9,d+.75],[h.vid,d+.75,d+2.1],[h.lamina,d+2.1,_+.75],[h.vid,_+.75,_+2.1],[h.lamina,_+2.1,_+3]]){p(J,W,F,it,ht,...tt($-.12,$));for(let yt of[W,F])p(J,yt-(yt===F?.12:0),yt+(yt===W?.12:0),it,ht,...tt(14.3+.4,$))}p(h.blanco,W-.2,F+.2,_+3,_+3.2,...tt(14.3+.35,$+.25)),p(h.alero,W,F,d-.95,d-.88,...tt(14.3+.35,$))}let m=(C,I,N,W,F,tt,$)=>{let J=N[0]-I[0],it=N[2]-I[2],ht=Math.hypot(J,it)||1,yt=new Ie(F-W,$-tt,ht),at=yt.attributes.uv,gt=yt.attributes.position,Rt=yt.attributes.normal;for(let It=0;It<gt.count;It++)at.setXY(It,gt.getZ(It)*1.4,gt.getY(It));yt.translate((W+F)/2,(tt+$)/2,0),yt.rotateX(-Math.atan2(N[1]-I[1],ht)),yt.rotateY(Math.atan2(J,it)),yt.translate((I[0]+N[0])/2,(I[1]+N[1])/2,(I[2]+N[2])/2),a.pon(C,yt)},g=(C,I,N,W)=>{let F=bi(es[C]),tt=new Qt(F,h.puenteV);return tt.position.set(I,N,W),tt.castShadow=!0,r.add(tt),tt};for(let C in _e){let I=_e[C],N=[I.s?[I.x,4.7,I.s*(I.r?18.9:14.3+.3)]:[-.3,4.7,0]];I.fijo.forEach((F,tt)=>N.push([F[0],4.7-(tt===I.fijo.length-1?.5:.2),F[1]]));for(let F=1;F<N.length;F++){let tt=N[F-1],$=N[F];for(let J of[-1,1]){let it=J<0?[-1.5,-1.4]:[1.4,1.5];m(h.lamina,tt,$,...it,-.4,.85),m(h.vid,tt,$,...it,.85,2.05),m(h.lamina,tt,$,...it,2.05,2.8)}m(h.blanco,tt,$,-1.62,1.62,2.8,2.95),m(h.alero,tt,$,-1.5,1.5,-.55,-.4)}let W=N[N.length-1];g("rotonda",W[0],W[1]-4.25,W[2]),N.length>2&&g("rotonda",N[1][0],N[1][1]-4.25,N[1][2]).scale.set(.86,.985,.86)}a.a(r);for(let C of r.children)C.castShadow=!1,C.renderOrder=3;let M={},T=bi(es.tunel,void 0,(C,I,N)=>[-C,I,-N]),S=bi(es.cabina),w=bi(es.bogie);for(let C in _e){let I=new Qt(T,h.puenteV),N=new Qt(T,h.puenteV),W=new Qt(S,h.puenteV),F=new Qt(w,b());I.renderOrder=N.renderOrder=W.renderOrder=3;for(let tt of[I,N,W,F])tt.castShadow=!0;r.add(I,N,W),n.add(F),M[C]={t:I,t2:N,c:W,r:F}}function b(){return b.m=b.m||Ts()}function v(C,I,N,W){let F=M[C],tt=[W[1],-W[0]],$=[N[0]+tt[0]*2.62,N[1],N[2]+tt[1]*2.62],J=$[0]-I[0],it=$[1]-I[1],ht=$[2]-I[2],yt=Math.hypot(J,ht),at=Math.hypot(yt,it),gt=Math.atan2(J,ht),Rt=-Math.atan2(it,yt),It=.52;F.t.position.set(...I),F.t.rotation.set(Rt,gt,0,"YXZ"),F.t.scale.set(1.04,1.05,at*(It+.06)),F.t2.position.set(I[0]+J*It,I[1]+it*It,I[2]+ht*It),F.t2.rotation.set(Rt,gt,0,"YXZ"),F.t2.scale.set(.92,.96,at*(1-It)),F.c.position.set(...$),F.c.rotation.y=Math.atan2(tt[0],tt[1]),F.r.position.set(I[0]+J*.74,0,I[2]+ht*.74),F.r.rotation.y=gt}let R=new Qt(new Ie(152,ke,14.3*2+3.6),new cn({colorWrite:!1,depthWrite:!1}));R.position.set(150/2-1,ke/2,0),R.castShadow=!0,s.add(R);let O=new qe;s.add(O);{let C=w1,I=new ar(C.map(ht=>new wt(ht[0],-ht[1]))),N=new i,W=(ht,yt,at,gt)=>C.forEach((Rt,It)=>{if(It===C.length-1)return;let Tt=C[(It+1)%C.length],Bt=Tt[0]-Rt[0],jt=Tt[1]-Rt[1],xt=Math.hypot(Bt,jt),qt=jt/xt*yt,ee=-Bt/xt*yt,Vt=[Rt[0]+qt,Rt[1]+ee],de=[Tt[0]+qt,Tt[1]+ee],ne=new Fe,ue=[Vt[0],at,Vt[1],de[0],at,de[1],de[0],gt,de[1],Vt[0],at,Vt[1],de[0],gt,de[1],Vt[0],gt,Vt[1]];ne.setAttribute("position",new ie(ue,3)),ne.setAttribute("uv",new ie([0,0,xt/6,0,xt/6,1,0,0,xt/6,1,0,1],2)),ne.computeVertexNormals(),N.pon(ht,ne)});for(let ht in u)u[ht].side=Ye;W(u.muro,0,0,d-.6),W(u.blanco,.35,d-.6,d+.12),W(u.vid,.1,d+.12,_-1),W(u.blanco,.35,_-1,_+.12),W(u.vid,.1,_+.12,ei),W(u.blanco,1.9,ei,ke);let F=new aa(I);F.rotateX(-Math.PI/2),F.translate(0,ke-.1,0);let tt=F.attributes.uv,$=F.attributes.position;for(let ht=0;ht<tt.count;ht++)tt.setXY(ht,$.getX(ht)/6,$.getZ(ht)/6);N.pon(u.techo,F);let J=[[300,20],[366,20],[366,300],[300,300]],it=(ht,yt,at,gt,Rt,It,Tt)=>N.caja(ht,yt,at,gt,Rt,It,Tt);it(u.vid,300,366,ke,20.4,-22,308),it(u.blanco,297,369,20.4,21.8,-25,311),it(u.vid,420,900,ke,17.6,-26,-4),it(u.blanco,418,902,17.6,18.8,-28,-2);for(let ht=165;ht<290;ht+=18)it(u.vid,ht,ht+13,ke,ke+.7,-8,-5);for(let ht=30;ht<290;ht+=24)it(u.vid,308,358,21.8,22.8,ht,ht+3);for(let ht=20;ht<240;ht+=18)it(u.vid,ht,ht+13,ke,ke+.7,309,312);N.a(O)}let P={blanco:.1,lamina:.05,techo:.035,alero:0,vid:.03,aire:.05,rej:.03,puenteV:.1},U=-1;function z(C){if(C!==U){U=C;for(let I in P){let N=h[I],W=Math.pow(1-C,1.35)*(1-P[I])+P[I],F=C>.01;N.transparent!==F&&(N.transparent=F,N.needsUpdate=!0),N.opacity=I==="vid"?W*.86+0:W,I==="vid"&&!N.transparent&&(N.transparent=!0,N.needsUpdate=!0),N.depthWrite=!F,N.visible=N.opacity>.004}}}return z(0),{C:r,Q:O,ponTrans:z,ponTunel:v,noche(C){h.vid.emissiveIntensity=.55*C,u.vid.emissiveIntensity=.6*C},som:R}}var E1=280,Jh={22:[-8,-7,0,-1,-1,0],24:[14,-25,1,0,0,-1],27:[84,-25,1,0,0,-1],17:[48,25,1,0,0,1],15:[113,25,1,0,0,1],19:[11,41,0,1,-1,0],20:[-8,9,0,1,-1,0]},Ld=[["tractor",0],["banda",4],["planta",7.4],["comida",11],["gasolina",14.8],["carros",18.2]],jh=Math.hypot,$h=(i,t,e)=>Math.max(t,Math.min(e,i));function R1(i){for(let e=0;e<3;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1],o=jh(a[0]-r[0],a[1]-r[1]),l=Math.min(.25,5/(o||1));s&&n.push([r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l]),s<i.length-2&&n.push([a[0]-(a[0]-r[0])*l,a[1]-(a[1]-r[1])*l])}n.push(i[i.length-1]),i=n}let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+jh(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{P:i,S:t,L:t[t.length-1]}}function Zh(i,t){t=$h(t,0,i.L);let e=1;for(;e<i.S.length-1&&i.S[e]<t;)e++;let n=i.P[e-1],s=i.P[e],r=(t-i.S[e-1])/(i.S[e]-i.S[e-1]||1),a=jh(s[0]-n[0],s[1]-n[1])||1;return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,(s[0]-n[0])/a,(s[1]-n[1])/a]}var Jl=class{constructor(t,e,n){this.E=t,this.EQ=e,this.G=n,this.c={},this.o={}}puesto(t,e){let n=Jh[t],s=Ld.find(a=>a[0]===e)[1],r=e==="carros"?2:e==="gasolina"?-.5:0;return[n[0]+n[2]*s-n[4]*r,n[1]+n[3]*s-n[5]*r,n[4],n[5]]}tarea(t,e,n){let s=e.userData,r=t+s.tipo+n;if(this.c[r])return this.c[r];let a=_e[t],o=a.f,l=[o[1],-o[0]],c=s.o,f=(T,S)=>[c[0]+o[0]*T+l[0]*S,c[1]+o[1]*T+l[1]*S],h=s.r,u=s.b/2,p=this.puesto(t,n[0]==="b"&&n!=="banda"?"banda":n.replace("2","")),d,_=[],m,g=s.ancho;if(n==="tractor")d=[...f(2.6,0),-o[0],-o[1]],m=f(15,0);else if(n==="planta")d=[...f(3,-5.4),-o[0],-o[1]],m=f(11,-7);else if(n==="comida")d=[...f(-s.p,-(h+4.4)),l[0],l[1]],m=f(-s.p+1.5,-(h+15));else if(n==="banda")d=[...f(-s.l*.31,-(h+4.7)),l[0],l[1]],m=f(-s.l*.31+3,-(h+15));else if(n==="carros")d=[...f(-s.l*.31-1.5,-(h+10)),-o[0],-o[1]],m=f(-s.l*.31+17,-(h+11));else{let T=Math.max(h+13.2,.6*u),S=-(s.l*.285+T*.55);d=[...f(S,-T),-o[0],-o[1]],m=f(S+17,-T-1)}let M=R1([[p[0],p[1]],[p[0]+p[2]*8,p[1]+p[3]*8],..._,m,[d[0],d[1]]]);return this.c[r]={P:d,c:M,S:p}}mueve(t,e,n,s,r=1){let a=t.c.L/(E1*r);if(e<=n-a||e>=s+a)return[...t.S,0];if(e<n)return[...Zh(t.c,(1-(n-e)/a)*t.c.L),1];if(e<=s)return[...t.P,2];let o=t.c.L-(e-s)/a*t.c.L,l=Zh(t.c,o),c=t.c.L-o,f=$h((c-7)/6,0,1),h=Math.atan2(l[2],l[3]),u=h+Math.PI*f*f*(3-2*f);return[l[0],l[1],Math.sin(u),Math.cos(u),1]}pinta(t,e,n,s){let{EQ:r,G:a}=this,o=(J,it)=>r.pon(J,it[0],it[1],it[2],it[3]);if(!e||!n){for(let[J]of Ld)o(J,this.puesto(t,J));return}let l=n.userData,c=_e[t],f=c.f,h=[f[1],-f[0]],u=(1-e.entra)*70,p=l.o,d=(J,it)=>[p[0]+f[0]*J+h[0]*it,p[1]+f[1]*J+h[1]*it],_=l.r,m=l.b/2,g=e.llega===null?-1e9:e.llega+2.6,M=e.sale,T=M-g>95,S=(J,it,ht)=>{let yt=g+J,at=Math.min(M-it,1e8);return T?s<g+ht+8?[yt,g+ht]:e.emb?[M-it-ht+4,at]:[1e8,1e9]:at-yt>3?[yt,at]:[yt,yt+Math.max(2,M-yt-3)]},w=(J,it,ht)=>{let yt=this.tarea(t,n,J),at=this.mueve(yt,s,it[0],it[1],ht);return o(J.replace("2",""),at),at},b=S(1.3,6,24),v=S(1.8,6.5,22),R=S(1,4.6,25),O=S(3.5,14,18),P=e.emb?T?[M-34,M-17]:[Math.max(g+5,M-34),Math.max(g+12,M-15)]:[1e8,1e9],U=w("banda",b),z=w("carros",v);w("planta",R),w("comida",O);let C=w("gasolina",P),I=this.tarea(t,n,"tractor");if(e.emb&&s>M-9&&s<M+3){let J=M+2.55;if(s<M)o("tractor",this.mueve(I,s,M-6,1e9));else if(s<J){let it=d(2.6-u,0);r.pon("tractor",it[0],it[1],-f[0],-f[1])}else{let it=d(2.6-u,0),ht=Zh(I.c,I.c.L*(1-(s-J)/.45)),yt=$h((s-J)/.45,0,1);r.pon("tractor",it[0]*(1-yt)+ht[0]*yt,it[1]*(1-yt)+ht[1]*yt,ht[2]*-1*(1-yt)-ht[2]*yt,-ht[3])}if(s>M-6&&s<J){let it=d(-2.4-u,0);r.pon("barra",it[0],it[1],f[0],f[1])}}else o("tractor",I.S);if(s>g+.9&&s<M-2)for(let[J,it]of[[2.2,0],[-l.l*.5,m+1.4],[-l.l*.5,-m-1.4],[-l.l*.3,m*.36],[-l.l*.3,-m*.36],[-l.l-1.5,1.6],[-l.l-1.5,-1.6]]){let ht=d(J,it);r.pon("cono",ht[0],ht[1],1,0)}let N=J=>Math.atan2(J[0],J[1]),W=(J,it,ht={})=>{let yt=this.o;yt.x=J[0],yt.z=J[1],yt.f=0,yt.h=-4.68,yt.g=N(it),yt.m=0,yt.s=0,yt.pose=24,yt.pose2=0,yt.mz=0,Object.assign(yt,ht),a.ponE("sen",yt,{ar:ht.ar||"#24364f",ab:"#24364f",col:"#111827",pal:ht.pal})},F=[-f[0],-f[1]],tt=s<g+1.5&&s>g-5,$=e.emb&&s>M-3&&s<M+3;if(tt){let J=e.entra>.985,it=(Math.sin(s*60*2.4)+1)/2,ht=d(8.5,0);W(ht,F,J?s<g+.5?{pose:30,pal:1}:{pose:24,pal:1}:{pose:28,pose2:29,mz:it,pal:1})}for(let J of[-1,1])if(s<g+.8&&s>g-5||$){let it=d(-l.l*.46-u,J*(m+2.2)),ht=u>.3&&u<69.7;W(it,$&&!ht?[-h[0]*J,-h[1]*J]:$?F:f,ht?{m:1,s:u*1}:{pose:31,pal:1})}if($){let J=u>.3&&u<69.7,it=d(4.5-u,2.6);W(it,F,J?{m:1,s:u}:{})}if(U[4]===2){let J=d(-l.l*.31+1.9,-(_+7.6));W(J,[-h[0],-h[1]]);let it=s*60%14/14,ht=it<.5?it*2:2-it*2,yt=d(-l.l*.31-1.9,-(_+7+ht*1.9));W(yt,it<.5?[-h[0],-h[1]]:h,{m:1,s:ht*1.9})}if(C[4]===2){let J=[C[0]+h[0]*2.1,C[1]+h[1]*2.1];W(J,[-h[0],-h[1]],{ar:"#7a2e1f"})}}};function Dd(i,t,e,n){let s=S=>(S.wrapS=S.wrapT=ui,S),r=(()=>{let S=77;return()=>(S=S*16807%2147483647)/2147483647})(),a=s(t(1024,1024,(S,w)=>{S.fillStyle="#96989a",S.fillRect(0,0,w,w);for(let b=0;b<4;b++)for(let v=0;v<4;v++){let R=142+r()*18|0;S.fillStyle=`rgb(${R},${R+1},${R})`,S.fillRect(b*256,v*256,256,256)}for(let b=0;b<26e3;b++){let v=110+r()*80|0;S.fillStyle=`rgba(${v},${v},${v},.16)`,S.fillRect(r()*w,r()*w,2.4,2.4)}for(let b=0;b<26;b++){let v=r()*w,R=r()*w,O=20+r()*90,P=S.createRadialGradient(v,R,2,v,R,O);P.addColorStop(0,`rgba(60,58,54,${.05+r()*.09})`),P.addColorStop(1,"rgba(60,58,54,0)"),S.fillStyle=P,S.fillRect(v-O,R-O,O*2,O*2)}S.strokeStyle="rgba(58,60,62,.75)",S.lineWidth=2.4;for(let b=0;b<=4;b++)S.beginPath(),S.moveTo(b*256,0),S.lineTo(b*256,w),S.moveTo(0,b*256),S.lineTo(w,b*256),S.stroke()}));a.anisotropy=8;let o=(S,w={})=>new Ee({color:S,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...w}),l={piso:new Ee({map:a,roughness:.93}),am:o("#e9b90c"),ne:o("#17191b",{polygonOffsetFactor:-1}),bl:o("#eef0f0"),ro:o("#c4261d"),via:o("#63676b",{polygonOffsetFactor:-1})},c=new i,f=-190,h=420;c.losa(l.piso,f,h,-210,292,0,30);let d=(S,w,b,v,R=.012)=>{let O=b[0]-w[0],P=b[1]-w[1],U=Math.hypot(O,P)||1,z=-P/U*v/2,C=O/U*v/2,I=[[w[0]+z,w[1]+C],[b[0]+z,b[1]+C],[b[0]-z,b[1]-C],[w[0]-z,w[1]-C]],N=new Fe,W=[0,1,2,0,2,3].flatMap(F=>[I[F][0],R,I[F][1]]);N.setAttribute("position",new ie(W,3)),N.setAttribute("normal",new ie([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),N.setAttribute("uv",new ie(new Float32Array(12),2)),c.pon(S,N)},_=(S,w,b,v,R)=>{for(let O=0;O<w.length-(v?0:1);O++)d(S,w[O],w[(O+1)%w.length],b,R)},m=(S,w,b,v,R,O)=>{let P=Math.hypot(b[0]-w[0],b[1]-w[1]);for(let U=0;U<P;U+=R+O){let z=Math.min(P,U+R),C=I=>[w[0]+(b[0]-w[0])*I/P,w[1]+(b[1]-w[1])*I/P];d(S,C(U),C(z),v)}};for(let S in _e){let w=_e[S],b=w.f,v=[b[1],-b[0]],R=2.15,O=[w.D[0]-v[0]*R+b[0]*5,w.D[1]-v[1]*R+b[1]*5],P=(F,tt)=>[O[0]+b[0]*F+v[0]*tt,O[1]+b[1]*F+v[1]*tt];d(l.ne,P(1,0),P(-105,0),.55,.008),d(l.am,P(1,0),P(-105,0),.22,.014);for(let[F,tt]of[[-5.1,1.7],[-7.1,1.7]])d(l.ne,P(F,-tt-.1),P(F,tt+.1),.62,.009),d(l.bl,P(F,-tt),P(F,tt),.36,.015);let U=[[6,-5],[6,5],[-3,8.5],[-13,20.5],[-31,33],[-44,33],[-44,13],[-66,11],[-66,-11],[-44,-13],[-44,-33],[-31,-33],[-13,-20.5],[-3,-8.5]].map(F=>P(...F));for(let F=0;F<U.length;F++)d(l.bl,U[F],U[(F+1)%U.length],.34,.009),d(l.ro,U[F],U[(F+1)%U.length],.18,.014);let z=t(256,160,(F,tt,$)=>{F.fillStyle="#17191b",F.fillRect(0,0,tt,$),F.fillStyle="#f2c118",F.font="800 128px system-ui,sans-serif",F.textAlign="center",F.textBaseline="middle",F.fillText(S,tt/2,$/2+6)}),C=new Qt(new kn(4.6,2.9),new Ee({map:z,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));C.rotation.set(-Math.PI/2,0,Math.atan2(b[0],b[1])+Math.PI,"YXZ"),C.rotation.set(-Math.PI/2,Math.atan2(-b[0],-b[1])+Math.PI,0,"YXZ");let I=P(-68,4.2);C.position.set(I[0],.016,I[1]),C.receiveShadow=!0,n.add(C);let N=Jh[S],W=(F,tt)=>[N[0]+N[2]*F+N[4]*tt,N[1]+N[3]*F+N[5]*tt];_(l.bl,[W(-2.4,6),W(20.6,6),W(20.6,-9.6),W(-2.4,-9.6)],.14,1);for(let F of[2,5.6,9.2,12.9,16.5])d(l.bl,W(F,6),W(F,-9.6),.1)}for(let S of[-1,1]){let w=S*17.4;d(l.via,[3,w],[225,w],4.6,.006);for(let b of[-2.3,2.3])d(l.bl,[3,w+b],[225,w+b],.14);m(l.bl,[3,w],[225,w],.12,2,3)}for(let S of[-128,132])d(l.ne,[f,S],[h,S],.6,.008),d(l.am,[f,S],[h,S],.24,.014);c.a(n);for(let S of n.children)S.receiveShadow=!0;{let S=new i,w=new Ee({roughness:.85,map:s(t(256,128,(P,U,z)=>{P.fillStyle="#a5a8a9",P.fillRect(0,0,U,z);for(let C=0;C<1800;C++){let I=140+r()*50|0;P.fillStyle=`rgba(${I},${I},${I},.25)`,P.fillRect(r()*U,r()*z,2,2)}P.fillStyle="rgba(70,74,77,.5)";for(let C=0;C<U;C+=64)P.fillRect(C,0,1.6,z);P.fillRect(0,z*.5,U,1.6)}))}),b=new Ee({roughness:.55,metalness:.3,map:s(t(64,128,(P,U,z)=>{for(let C=0;C<z;C+=8)P.fillStyle="#c3c8cb",P.fillRect(0,C,U,8),P.fillStyle="#8e9598",P.fillRect(0,C+6,U,2)}))}),v=o("#e2a90f"),R=new Ee({color:"#7e8689",metalness:.5,roughness:.45}),O=(P,U,z,C,I,N,W,F)=>{let tt=new Ie(z-U,I-C,W-N);tt.translate((U+z)/2,(C+I)/2,(N+W)/2);let $=tt.attributes.position,J=tt.attributes.normal,it=tt.attributes.uv;for(let ht=0;ht<$.count;ht++)it.setXY(ht,(Math.abs(J.getX(ht))>.5?$.getZ(ht):$.getX(ht))/F,$.getY(ht)/F);S.pon(P,tt)};O(w,1,150,0,4.7-.5,-12.6,12.6,8);for(let P of[-1,1])for(let U=0,z=5;z<144;z+=9.2,U++){let C=(I,N)=>P<0?[-N,-I]:[I,N];if(U%3!==2){O(b,z,z+4.2,0,3.5,...C(12.6,12.68),2),O(R,z-.12,z,0,3.62,...C(12.6,12.75),2),O(R,z+4.2,z+4.32,0,3.62,...C(12.6,12.75),2),O(R,z-.12,z+4.32,3.5,3.64,...C(12.6,12.75),2);for(let I of[-.5,4.7]){let N=new hn(.09,.09,1.05,8);N.translate(z+I,.52,P*13.5),S.pon(v,N)}}else O(e.oscuro,z,z+1,0,2.15,...C(12.6,12.66),2),O(e.vidrio,z+1.8,z+4.4,1.2,2.3,...C(12.6,12.66),2),O(e.oscuro,z+1.75,z+4.45,1.15,2.35,...C(12.58,12.62),2);O(e.lampara,z+1.2,z+2.8,3.86,3.94,...C(12.6,12.95),2)}for(let P of[-1,1])for(let U of[3.98,4.1]){let z=new hn(.05,.05,146,6);z.rotateZ(Math.PI/2),z.translate(150/2,U,P*12.8),S.pon(R,z)}for(let P=4;P<150;P+=9.2)for(let U of[-1,1])S.cil(e.col,P-1.9,U*13.9,.3,0,4.7-.5,12);S.a(n)}let g=new cn({color:"#fff6df",toneMapped:!1}),M=new i,T=new Ee({color:"#9aa1a5",metalness:.5,roughness:.5});for(let[S,w]of[[18,-32],[72,-33],[62,31],[-14,-14.5],[160,-34],[160,34]]){let b=new hn(.16,.34,24,10);b.translate(S,12,w),M.pon(T,b),M.caja(T,S-1.7,S+1.7,23.6,23.9,w-.25,w+.25);for(let v=-1;v<=1;v++)for(let R of[-1,1])M.caja(g,S+v*1.1-.35,S+v*1.1+.35,23.9,24.4,w+R*.3-.08,w+R*.3+.08);M.cil(l.am,S,w,.62,0,.9,12)}return M.a(n),{foco:g}}var ni=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Di(n);return s.colorSpace=$e,s.anisotropy=4,s},Es=i=>(i.wrapS=i.wrapT=ui,i),on=(()=>{let i=11;return()=>(i=i*16807%2147483647)/2147483647})();function C1(){let i=Es(ni(512,512,(l,c)=>{l.fillStyle="#b5b0a2",l.fillRect(0,0,c,c);for(let f=0;f<4;f++)for(let h=0;h<4;h++){let u=212+on()*9|0;l.fillStyle=`rgb(${u},${u-4},${u-15})`,l.fillRect(f*128+1,h*128+1,126,126)}for(let f=0;f<5200;f++){let h=on()>.5?245:165;l.fillStyle=`rgba(${h},${h-3},${h-12},.22)`,l.fillRect(on()*c,on()*c,1.6,1.6)}})),t=[[64,64],[320,192],[192,448]],e=Es(ni(512,512,(l,c)=>{l.fillStyle="#63625f",l.fillRect(0,0,c,c);for(let f=0;f<4;f++)for(let h=0;h<4;h++){let u=92+on()*9|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*128+3,h*128+3,122,122)}l.strokeStyle="#8b8a86",l.lineWidth=2;for(let f=0;f<=4;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,c),l.moveTo(0,f*128),l.lineTo(c,f*128),l.stroke();for(let[f,h]of t)l.fillStyle="#d8d6d0",l.beginPath(),l.arc(f,h,17,0,7),l.fill()})),n=Es(ni(512,512,(l,c)=>{l.fillStyle="#2b2a28",l.fillRect(0,0,c,c);for(let[f,h]of t){let u=l.createRadialGradient(f,h,8,f,h,44);u.addColorStop(0,"rgba(255,240,214,.55)"),u.addColorStop(1,"rgba(255,240,214,0)"),l.fillStyle=u,l.fillRect(f-44,h-44,88,88),l.fillStyle="#fff6e6",l.beginPath(),l.arc(f,h,14,0,7),l.fill()}})),s=Es(ni(256,256,(l,c)=>{l.fillStyle="#c9a566",l.fillRect(0,0,c,c);for(let f=0;f<420;f++)l.fillStyle=on()>.5?"rgba(238,208,150,.25)":"rgba(140,102,48,.2)",l.fillRect(on()*c,on()*c,1.5,20+on()*60);l.strokeStyle="#7d5f30",l.lineWidth=4;for(let f=0;f<=2;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,c),l.moveTo(0,f*128),l.lineTo(c,f*128),l.stroke()})),r=Es(ni(256,256,(l,c)=>{for(let f=0;f<4;f++)for(let h=0;h<4;h++){let u=((f+h)%2?88:118)+on()*10|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*64,h*64,64,64)}for(let f=0;f<2600;f++){let h=70+on()*80|0;l.fillStyle=`rgba(${h},${h},${h},.3)`,l.fillRect(on()*c,on()*c,2,2)}})),a=Es(ni(128,128,(l,c)=>{l.fillStyle="#a3a39e",l.fillRect(0,0,c,c);for(let f=0;f<2600;f++){let h=110+on()*110|0;l.fillStyle=`rgba(${h},${h},${h-4},.4)`,l.fillRect(on()*c,on()*c,1.4,1.4)}})),o=Es(ni(256,256,(l,c)=>{l.fillStyle="#74797e",l.fillRect(0,0,c,c);for(let f=0;f<2600;f++){let h=95+on()*50|0;l.fillStyle=`rgba(${h},${h},${h},.35)`,l.fillRect(on()*c,on()*c,2,2)}l.strokeStyle="#666b70",l.lineWidth=2,l.strokeRect(0,0,c,c)}));return{piso:i,cielo:e,luz:n,concreto:o,veta:s,tapete:r,grano:a}}function Kh(i,t,e="#fff",n=256,s=128,r){return ni(n,s,a=>{a.fillStyle=t,a.fillRect(0,0,n,s),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let o=s*(r?.5:.7);a.font=`800 ${o}px system-ui,sans-serif`;let l=a.measureText(i).width;if(l>n*.9&&(o*=n*.9/l,a.font=`800 ${o}px system-ui,sans-serif`),a.fillText(i,n/2,s*(r?.36:.53)),r){let c=s*.22;a.font=`600 ${c}px system-ui,sans-serif`;let f=a.measureText(r).width;f>n*.92&&(c*=n*.92/f,a.font=`600 ${c}px system-ui,sans-serif`),a.fillText(r,n/2,s*.76)}})}var Ai=class{constructor(){this.m=new Map}pon(t,e){e.index&&(e=e.toNonIndexed());for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e)}caja(t,e,n,s,r,a,o){let l=new Ie(Math.abs(n-e),Math.abs(r-s),Math.abs(o-a));l.translate((e+n)/2,(s+r)/2,(a+o)/2),this.pon(t,l)}losa(t,e,n,s,r,a,o=3.6,l){let c=new Fe,f=l?-1:1,h=[[e,s],[e,r],[n,r],[e,s],[n,r],[n,s]];l&&h.reverse(),c.setAttribute("position",new ie(h.flatMap(u=>[u[0],a,u[1]]),3)),c.setAttribute("normal",new ie(h.flatMap(()=>[0,f,0]),3)),c.setAttribute("uv",new ie(h.flatMap(u=>[u[0]/o,u[1]/o]),2)),this.pon(t,c)}cil(t,e,n,s,r,a,o=14){let l=new hn(s,s,a-r,o);l.translate(e,(r+a)/2,n),this.pon(t,l)}a(t){for(let[e,n]of this.m){let s=new Qt(ts(n),e);s.matrixAutoUpdate=!1,e.transparent&&(s.renderOrder=2),t.add(s)}return t}};function Nd(i){let t=new hs,e=C1(),n=(Y,E={})=>new Ee({color:Y,roughness:.7,metalness:0,...E}),s=new mr(i);t.environment=s.fromScene(new Yl,.04).texture,t.environmentIntensity=.45,s.dispose();let r={piso:n("#c4c2ba",{map:e.piso,roughness:.16,metalness:.05}),cielo:n("#ffffff",{map:e.cielo,emissive:"#ffffff",emissiveMap:e.luz,emissiveIntensity:.9,roughness:.5}),losa:n("#79828b"),muro:n("#d2d0c8"),tapa:n("#7f8b97"),aluminio:n("#8e99a3",{metalness:.7,roughness:.35}),oscuro:n("#30363c",{metalness:.4,roughness:.5}),col:n("#ffffff",{map:e.grano,roughness:.7}),base:n("#e4e3de",{roughness:.4}),veta:n("#ffffff",{map:e.veta,emissive:"#c9a566",emissiveIntensity:.16,roughness:.55}),lampara:new cn({color:"#fff3dc",toneMapped:!1}),tapete:n("#ffffff",{map:e.tapete,roughness:.95}),silla:n("#23282e",{roughness:.55}),madera:n("#33465f",{roughness:.4}),vidrio:new Ee({color:"#b9d8e6",transparent:!0,opacity:.17,roughness:.06,metalness:.1,depthWrite:!1,side:Ye}),vsala:new Ee({color:"#d7eaf2",transparent:!0,opacity:.26,roughness:.08,depthWrite:!1,side:Ye}),concreto:n("#ffffff",{map:e.concreto,roughness:.95}),raya:n("#e8c21b",{roughness:.8}),puente:n("#d5dade",{metalness:.25,roughness:.5}),alfombra:n("#46525e",{roughness:.95}),local:n("#5a5048",{emissive:"#ffd9a0",emissiveIntensity:.22}),goma:n("#1c1f23",{roughness:.9}),avion:n("#f4f6f8",{roughness:.3,metalness:.1}),motor:n("#c9ced3",{metalness:.6,roughness:.3}),bus:n("#f2f4f6",{roughness:.35})},a=new ma("#fff4e2",2);a.position.set(40,90,60),t.add(a,a.target),a.target.position.set(75,0,0);let o=new ha("#dfeefb","#8d8a85",1.1);t.add(o);let l=new qe,c=new qe,f=new qe,h=new qe,u=new qe;t.add(l,c,f,h,u),c.position.y=4.7,f.position.y=4.7+4;let p=Dd(Ai,ni,r,l),d=Id(Ai,ni,r,l,t),_=3.1;{let Y=new Ai,E=_;Y.caja(r.losa,0,150,-.5,-.02,-14.3,14.3),Y.losa(r.piso,0,150,-14.3,14.3,0),Y.losa(r.cielo,0,150,-14.3,14.3,E,4.8,!0),S(Y,r,E);let dt=(y,x,L,H)=>{Y.caja(r.muro,y,x,0,E-.04,L,H),Y.losa(r.tapa,y,x,L,H,E-.02)};dt(36.1,48.2,-9.6,-1.8),dt(36.1,48.2,3.2,10),dt(39.2,48.2,-1.8,3.2),dt(53.5,92,-8,8.3),dt(131,150,-7.7,8.5);for(let[y,x,L,H]of[[92,-5.3,124,-5.3],[92,7.1,124,7.1],[124,-5.3,124,7.1]])Y.caja(r.vsala,y-.05,L+.05,0,E,x-.05,H+.05);Y.losa(r.alfombra,92.2,123.8,-5.1,6.9,.02),M(Y,97,117,4.8,0,-3.2,1.3);for(let y of[-9.4,9.1]){Y.caja(r.goma,93,121,0,.05,y-.6,y+.6);for(let x of[-.75,.75])Y.caja(r.vsala,93,121,.05,.95,y+x-.02,y+x+.02),Y.caja(r.oscuro,92.6,121.4,.93,1.02,y+x-.05,y+x+.05)}let ot=(y,x,L,H)=>{Y.caja(r.vsala,y,x,.05,E-.05,L,H),Y.caja(r.aluminio,y,x,0,.12,L-.03,H+.03),Y.caja(r.aluminio,y,x,E-.15,E,L-.03,H+.03)};ot(3.2,35,-9.65,-9.55),ot(3.2,35,9.95,10.05);let[ft,j]=yr.A,[V,X]=yr.B,K=yr.x;for(let[y,x]of[[-9.6,V],[X,ft],[j,10]])ot(3.15,3.25,y,x);for(let y of[V,X,ft,j])ot(3.2,K,y-.05,y+.05);for(let[y,x]of[yr.A,yr.B])Y.caja(r.oscuro,3.2,K+.12,2.42,2.5,y,x);for(let y=6;y<35;y+=3.2)for(let x of[-9.6,10])Y.caja(r.aluminio,y-.04,y+.04,0,E,x-.05,x+.05);T(Y,r,E,1),w(Y,r,E),b(Y,r,Ze.P);for(let y of[-2.9,3.1])Y.caja(r.madera,5.4,6.1,0,1.05,y-.75,y+.75);M(Y,31.6,22.6,.4,4,0,1.1),M(Y,31.6,22.6,1.7,4,0,1.1,1),Y.a(c)}let m=4.4,g={...r};for(let Y of["losa","piso","muro","tapa","local","alfombra","tapete"])g[Y]=r[Y].clone();{let Y=g,E=new Ai,dt=m,ot=3,ft=[[22,150,-14.3,14.3],[0,22,-14.3,-1.2]];for(let[y,x,L,H]of ft)if(y===22){E.caja(Y.losa,31.8,x,-.5,-.02,L,H),E.losa(Y.piso,31.8,x,L,H,0);for(let k of[[L,-.3],[2.4,H]])E.caja(Y.losa,22,31.8,-.5,-.02,k[0],k[1]),E.losa(Y.piso,22,31.8,k[0],k[1],0)}else E.caja(Y.losa,y,x,-.5,-.02,L,H),E.losa(Y.piso,y,x,L,H,0);E.losa(Y.cielo,0,150,-14.3,14.3,dt,4.8,!0),S(E,Y,dt);let j=(y,x,L,H,k=ot)=>{E.caja(Y.vsala,y,x,.05,k,L,H),E.caja(Y.aluminio,y,x,0,.1,L-.03,H+.03),E.caja(Y.aluminio,y,x,k-.08,k+.04,L-.03,H+.03)},V=(y,x,L,H=[])=>{let k=y;for(let[et,pt]of[...H].sort((nt,ut)=>nt[0]-ut[0]))j(k,et-pt/2,L-.05,L+.05),k=et+pt/2;j(k,x,L-.05,L+.05)},X=(y,x,L,H=[])=>{let k=x;for(let[et,pt]of[...H].sort((nt,ut)=>nt[0]-ut[0]))j(y-.05,y+.05,k,et-pt/2),k=et+pt/2;j(y-.05,y+.05,k,L)};j(0,22,-1.25,-1.15,1.1),j(21.95,22.05,2.4,14.3,1.1),j(22,31.8,-.35,-.25,1.1),j(22,33.8,2.35,2.45),j(21.95,22.05,-1.2,2.4,1.1),V(0,39.7,-1.6,[[ze.A17.x,2.2]]),X(33.8,-14.3,-1.6,[[ze.A16.z,2.2],[As.A15.z,1.8],[As.A14.z,1.8]]),V(33.8,39.7,2.4,[[ze.A22.x,2.2]]),X(33.8,2.4,5.8,[[ze.A23.z,2.8]]),V(33.8,88.6,-5.9,[[ze.A13.x,2.4],[ze.A10.x,2.4]]),X(88.6,-14.3,-5.9,[[As.A7.z,1.8],[As.A8.z,1.8]]),V(88.6,143,-6.8,[[Ti.A1.x,2.4]]),X(143,-14.3,-6.8),V(33.8,97,5.8,[[Ti.A24.x,2.4],[Ti.A20.x,2.4],[Ti.A28.x,2.4]]),X(62,5.8,14.3),X(97,5.8,14.3);let K=(y,x,L,H,k=Y.muro,et=ot)=>{E.caja(k,y,x,0,et-.02,L,H),E.losa(Y.tapa,y,x,L,H,et)};K(39.7,91.8,-3.6,2.4),K(100.5,121,-.6,8.6,Y.local),K(123,144,-.6,8.6,Y.local);for(let[y,x]of[[101,120.5],[123.5,143.5]])for(let L of[-.66,8.66])E.caja(Y.aluminio,y,x,2.4,2.9,L-.04,L+.04);T(E,Y,dt,0),w(E,Y,dt);for(let y in Ze)if(y!=="P"){b(E,Y,Ze[y]);let x=Ze[y],L=_e[y].s;for(let H of[-1.9,1.9])E.caja(Y.madera,x.g+H-.6,x.g+H+.6,0,1.04,L*11.6-.3,L*11.6+.3),E.caja(Y.muro,x.g+H-.66,x.g+H+.66,1.04,1.1,L*11.6-.36,L*11.6+.36),E.caja(Y.oscuro,x.g+H-.22,x.g+H+.22,1.12,1.42,L*11.6-.02,L*11.6+.02);E.caja(Y.oscuro,x.g-1.2,x.g+1.2,2.55,2.62,L*11.6-.05,L*11.6+.05)}E.a(f)}function M(Y,E,dt,ot,ft,j,V,X){let K=Math.round(Math.abs(j-ft)/.18),y=X?r.tapa:r.goma;for(let H=0;H<K;H++){let k=E+(dt-E)*H/K,et=E+(dt-E)*(H+1)/K,pt=ft+(j-ft)*(H+.5)/K;Y.caja(y,k,et,pt-.3,pt,ot-V/2,ot+V/2)}let x=Math.hypot(dt-E,j-ft),L=Math.atan2(j-ft,dt-E);for(let H of[-1,1]){let k=new Ie(x,.9,.05);k.rotateZ(L),k.translate((E+dt)/2,(ft+j)/2+.4,ot+H*(V/2+.04)),Y.pon(X?r.vsala:r.aluminio,k)}}function T(Y,E,dt,ot){let ft=Object.values(_e).filter(X=>ot||X.r);for(let X of[-1,1]){let K=0;for(let y of ft.filter(x=>x.s===X).sort((x,L)=>x.x-L.x))j(K,y.x-1.3,X),K=y.x+1.3,Y.caja(E.aluminio,y.x-1.35,y.x+1.35,2.5,2.62,X*14.3-.08,X*14.3+.08);j(K,150,X)}function j(X,K,y){Y.caja(E.vidrio,X,K,.1,dt,y*14.3-.03,y*14.3+.03);for(let x=Math.ceil(X/1.9)*1.9;x<K;x+=1.9)Y.caja(E.aluminio,x-.035,x+.035,0,dt,y*14.3-.06,y*14.3+.06);for(let x of[.08,1.1,...dt>4?[1.95,2.8,3.65]:[2.1],dt-.06])Y.caja(E.aluminio,X,K,x-.035,x+.035,y*14.3-.05,y*14.3+.05)}let V=ot?[[-14.3,-1.3],[1.3,14.3]]:[[-14.3,14.3]];for(let[X,K]of V){Y.caja(E.vidrio,-.03,.03,.1,dt,X,K);for(let y=X;y<=K;y+=1.9)Y.caja(E.aluminio,-.06,.06,0,dt,y-.035,y+.035);Y.caja(E.aluminio,-.05,.05,1.07,1.13,X,K)}}function S(Y,E,dt){for(let ot=8.9;ot<150;ot+=8.9){Y.losa(E.veta,ot-.6,ot+.6,-14.3,14.3,dt-.015,1.2,!0);for(let ft=-14.3+1.6;ft<14.3-1.6;ft+=2.6)Y.losa(E.lampara,ot+.18,ot+.42,ft,ft+1.25,dt-.03,1,!0)}}function w(Y,E,dt){let ot=14.3-.65;for(let ft=8.9;ft<150;ft+=8.9)for(let j of[-1,1])if(!Object.values(_e).some(V=>V.s===j&&Math.abs(V.x-ft)<1.75)){Y.cil(E.col,ft,j*ot,.36,1.1,dt,16),Y.cil(E.base,ft,j*ot,.39,0,1.1,16);for(let V=1.75;V<dt-.3;V+=1.15)for(let X of[-1,1]){let x=new hn(.03,.03,Math.hypot(1.5,.6),6);x.rotateZ(Math.PI/2),x.rotateY(-Math.atan2(j*.6,X*1.5)),x.translate(ft+X*1.5/2,V,j*(ot+.6/2)),Y.pon(E.aluminio,x)}}}function b(Y,E,dt){for(let ot of dt.bl)Y.losa(E.tapete,ot.x0-1.1,ot.x1+1.1,ot.z0-.7,ot.z1+.7,.012,2.4);for(let ot of dt.bl)for(let ft=ot.x0;ft<=ot.x1+.01;ft+=Mr){Y.caja(E.aluminio,ft-.04,ft+.04,.3,.38,ot.z0-.3,ot.z1+.3);for(let j=ot.z0;j<=ot.z1+.01;j+=.62)for(let V of[-1,1]){Y.caja(E.silla,ft+V*.17,ft+V*.63,.4,.46,j-.26,j+.26);let X=new Ie(.05,.5,.52);X.rotateZ(V*.16),X.translate(ft+V*.12,.7,j),Y.pon(E.silla,X)}for(let j of[ot.z0,(ot.z0+ot.z1)/2,ot.z1])Y.caja(E.aluminio,ft-.35,ft+.35,0,.05,j-.04,j+.04),Y.caja(E.aluminio,ft-.03,ft+.03,0,.35,j-.03,j+.03)}}let v=new qe;t.add(v);let R={};function O(Y,E,dt,ot,ft,j=.12,V=0){let X=ot[0]-dt[0],K=ot[2]-dt[2],y=Math.hypot(X,K)||1,x=-K/y*ft,L=X/y*ft,H=[[dt,1],[dt,-1],[ot,-1],[ot,1]].map(([k,et])=>[k[0]+x*et,k[1]+V,k[2]+L*et]);P(Y,E,H,j)}function P(Y,E,dt,ot){let ft=[],j=(K,y,x,L)=>ft.push(...K,...y,...x,...K,...x,...L),V=dt.map(K=>[K[0],K[1]-ot,K[2]]);j(dt[3],dt[2],dt[1],dt[0]),j(V[0],V[1],V[2],V[3]);for(let K=0;K<4;K++){let y=(K+1)%4;j(dt[K],dt[y],V[y],V[K])}let X=new Fe;X.setAttribute("position",new ie(ft,3)),X.setAttribute("uv",new ie(new Float32Array(ft.length/3*2),2)),X.computeVertexNormals(),Y.pon(E,X)}function U(Y,E,dt,ot,ft){let j=dt[0]-E[0],V=dt[2]-E[2],X=Math.hypot(j,V)||1,K=-V/X*ot,y=j/X*ot;for(let x of[-1,1]){let L=[E[0]+K*x,E[1],E[2]+y*x],H=[dt[0]+K*x,dt[1],dt[2]+y*x],k=new Fe,et=[L,H,[H[0],H[1]+ft,H[2]],L,[H[0],H[1]+ft,H[2]],[L[0],L[1]+ft,L[2]]];k.setAttribute("position",new ie(et.flat(),3)),k.setAttribute("uv",new ie(new Float32Array(12),2)),k.computeVertexNormals(),Y.pon(r.vidrio,k);let pt=Math.max(1,Math.round(X/2.4));for(let nt=0;nt<=pt;nt++){let ut=nt/pt,At=L[0]+(H[0]-L[0])*ut,Pt=L[1]+(H[1]-L[1])*ut,B=L[2]+(H[2]-L[2])*ut;Y.caja(r.aluminio,At-.04,At+.04,Pt,Pt+ft,B-.04,B+.04)}for(let nt of[1,ft]){let ut=new Ie(.05,.05,Math.hypot(X,dt[1]-E[1]));ut.rotateX(-Math.atan2(dt[1]-E[1],X)),ut.rotateY(Math.atan2(j,V)),ut.translate((L[0]+H[0])/2,(L[1]+H[1])/2+nt,(L[2]+H[2])/2),Y.pon(r.aluminio,ut)}}}function z(Y){for(let ft of[...h.children])ft.geometry.dispose(),h.remove(ft);let E=new Ai,dt=4.7+4+Y,ot=4.7+(4+Y)/2;for(let ft in _e){let j=_e[ft];if(!j.r)continue;let V=j.r,X=j.s,K=j.x+V*2.2,y=K+V*Bi,x=y+V*2;for(let[L]of[[4.7],[dt]]){E.caja(r.alfombra,j.x-2.1,j.x+2.1,L-.2,L+.01,X*14.3,X*18.7),E.caja(r.vidrio,j.x-2.1,j.x-2.05,L,L+2.6,X*14.3,X*18.7),L!==4.7&&E.caja(r.vidrio,j.x-2.1,j.x+2.1,L,L+2.6,X*18.65,X*18.7);for(let H of[[-2.1,18.7],[2.1,18.7]])E.caja(r.aluminio,j.x+H[0]-.06,j.x+H[0]+.06,L,L+2.6,X*H[1]-.06,X*H[1]+.06)}for(let[L,H,k]of[[17.6,dt,ot],[15.5,4.7,ot]]){let et=[K-V*.1,H,X*L],pt=[y,k,X*L];O(E,r.alfombra,et,pt,.98,.18),U(E,et,pt,.98,2.3)}E.caja(r.alfombra,y,x,ot-.18,ot,X*14.5,X*18.6),E.caja(r.vidrio,x-.05,x,ot,ot+2.3,X*14.5,X*18.6);for(let L of[y,(K+y)/2])E.cil(r.aluminio,L,X*16.55,.16,0,L===y?ot-.18:4.7+(ot-4.7)/2-.2,8)}E.a(h)}{let Y=new Ai;for(let E in _e){let dt=_e[E],ot=[dt.s?[dt.x,4.7,dt.s*(dt.r?18.7:14.3)]:[0,4.7,0]];dt.fijo.forEach((k,et)=>ot.push([k[0],4.7-(et===dt.fijo.length-1?.5:.2),k[1]]));for(let k=1;k<ot.length;k++){O(Y,r.alfombra,ot[k-1],ot[k],1.25,.35),U(Y,ot[k-1],ot[k],1.25,2.5);let et=ot[k];Y.cil(r.aluminio,et[0],et[2],.28,0,et[1]-.3,10)}let ft=ot[ot.length-1];Y.cil(r.puente,ft[0],ft[2],1.9,ft[1]-.35,ft[1],20);let[j,V]=dt.esc,X=22;for(let k=0;k<X;k++){let et=.25+1.25*(k+.5)/X,pt=(4.7-.6)*(1-(k+.5)/X),nt=new Ie(1.3,.06,.34);nt.rotateY(Math.atan2(j,V)),nt.translate(ft[0]+j*et,pt,ft[2]+V*et),Y.pon(r.aluminio,nt)}let K=new qe,y=new Ai;y.caja(r.puente,-1.35,1.35,-.3,0,0,1),y.caja(r.vidrio,-1.35,-1.3,0,2.3,0,1),y.caja(r.vidrio,1.3,1.35,0,2.3,0,1);for(let k of[0,.33,.66,1])for(let et of[-1.32,1.32])y.caja(r.aluminio,et-.05,et+.05,0,2.35,k-.012,k+.012);y.a(K);let x=new Qt(new hn(1.9,1.9,.3,18),r.puente),L=new Qt(new hn(.22,.3,1,8),r.aluminio),H=new tn;v.add(K,x,L,H),R[E]={t:K,cab:x,pata:L,rue:H,E:ft,k:-1}}Y.a(v)}function C(Y,E,dt){let ot=R[Y],ft=_e[Y],j=E+(dt?10:0);if(ot.k===j)return;ot.k=j;let V=4.7+(dt?-.1:-1.25),X=ot.E,K=.35+.65*E,y=[X[0]+(ft.D[0]-X[0])*K,X[1]+(V-X[1])*E,X[2]+(ft.D[1]-X[2])*K],x=y[0]-X[0],L=y[2]-X[2],H=Math.hypot(x,L);ot.t.position.set(...X),ot.t.rotation.set(-Math.atan2(y[1]-X[1],H),Math.atan2(x,L),0,"YXZ"),ot.t.scale.z=Math.hypot(H,y[1]-X[1]);let k=[ft.f[1],-ft.f[0]];ot.cab.position.set(y[0]+k[0]*2.62,y[1]-.17,y[2]+k[1]*2.62),d.ponTunel(Y,X,y,ft.f),ot.cab.rotation.y=Math.atan2(x,L);let et=[X[0]+x*.72,X[2]+L*.72],pt=X[1]+(y[1]-X[1])*.72;ot.pata.position.set(et[0],pt/2,et[1]),ot.pata.scale.y=pt-.4,ot.rue.position.set(et[0],.45,et[1]),ot.rue.rotation.y=Math.atan2(x,L)}let I={},N=(Y,E,dt,ot=.025)=>{let ft=dt.map(([V,X,K,y])=>{let x=new kn(X-V,y-K);return x.rotateX(-Math.PI/2),x.translate((V+X)/2,ot,(K+y)/2),x}),j=new Qt(ts(ft),new cn({toneMapped:!1,color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}));j.visible=!1,j.renderOrder=1,Y.add(j),I[E]=j};for(let Y in Yh)N(c,Y,Yh[Y]);for(let Y in Ze)Y!=="P"&&N(f,"S"+Y,[Ze[Y].r]);let W={};function F(Y,E,dt,ot,ft){let j=new qe,V=Y===c?2.2:2.6,X=Math.min(1.05,dt.a/2-.15),K=dt.a/2-X,y=new Ai;for(let k of[-1,1])K>.2&&!ot&&y.caja(r.vsala,k*X,k*dt.a/2,.05,V,-.04,.04),y.caja(r.aluminio,k*X-.06,k*X+.06,0,V,-.08,.08);y.caja(r.aluminio,-dt.a/2,dt.a/2,V,V+.1,-.08,.08),y.a(j);let x=new Qt(new Ie(X*2+.1,.12,.2),new cn({toneMapped:!1,color:"#888"}));x.position.y=V+.16,j.add(x);let L=[-1,1].map(k=>{let et=new qe;et.position.x=k*X;let pt=new Qt(new Ie(X-.03,V-.1,.05),new Ee({color:"#cfe6ee",transparent:!0,opacity:.42,roughness:.08,depthWrite:!1}));pt.position.set(-k*(X-.03)/2,V/2,0),pt.renderOrder=2;let nt=new Qt(new Ie(.05,.9,.14),r.oscuro);nt.position.set(-k*(X-.18),1.1,0);let ut=new Qt(new Ie(X-.03,.12,.07),r.aluminio);return ut.position.set(-k*(X-.03)/2,.08,0),et.add(pt,nt,ut),j.add(et),{e:et,s:k,h:pt}});if(!ft){let k=Y===c?.44:.55,et=Kh(E,"#1b2430"),pt=new Qt(new kn(k*2,k),new cn({toneMapped:!1,map:et}));pt.position.set(0,V+.27+k/2,.03);let nt=pt.clone();nt.rotation.y=Math.PI,nt.position.z=-.03,j.add(pt,nt)}j.position.set(dt.x,0,dt.z),dt.e==="x"&&(j.rotation.y=Math.PI/2),Y.add(j);let H=new Qt(new Ie(dt.a,3.4,1.4),new cn({toneMapped:!1,visible:!1}));H.position.y=1.7,H.userData.puerta=E,j.add(H),W[E]={g:j,hojas:L,tira:x,caja:H,ab:0,quiere:0,G:Y}}for(let Y in un)F(c,Y,un[Y]);for(let Y in ze)F(f,Y,ze[Y],1);for(let Y in Ti)F(f,Y,Ti[Y],1);for(let Y in As)F(f,Y,As[Y],1);for(let Y in fn)F(c,Y,fn[Y],1,1);function tt(Y){let E=!1;for(let dt in W){let ot=W[dt];if(ot.ab!==ot.quiere){let ft=ot.quiere-ot.ab;ot.ab=Math.abs(ft)<.02?ot.quiere:ot.ab+Math.sign(ft)*Math.min(Math.abs(ft),Y*1.6),E=!0;for(let j of ot.hojas)j.e.rotation.y=j.s*-1.45*ot.ab}}return E}let $={},J=Y=>Y[0]==="B"?"#1457b8":"#e8710a";function it(Y,E,dt,ot,ft,j,V=2.4,X=1.2){let K=new Qt(new kn(V,X),new cn({toneMapped:!1}));K.position.set(dt,ot,ft),K.rotation.y=j,E.add(K);let y=new Qt(K.geometry,K.material);y.position.set(dt-Math.sin(j)*.03,ot,ft-Math.cos(j)*.03),y.rotation.y=j+Math.PI,E.add(y),($[Y]=$[Y]||{l:[],t:null}).l.push(K)}for(let Y in Ze)if(Y!=="P"){let E=_e[Y].s;it(Y,f,Ze[Y].g,3.25,E*11.6,E<0?0:Math.PI)}it("PA",c,5.2,2.74,fn.PA.z,Math.PI/2,1.5,.5),it("PB",c,5.2,2.74,fn.PB.z,Math.PI/2,1.5,.5),it("P",c,20.5,2.6,.4,Math.PI/2,2,.8);function ht(Y,E,dt){let ot=$[Y];if(!ot||ot.t===E)return;ot.t=E;let ft=Kh(E||"—",dt||(E?E.includes("/")?"#4b5563":J(E):"#4b5563"),"#fff",256,128);for(let j of ot.l)j.material.map?.dispose(),j.material.map=ft,j.material.needsUpdate=!0}for(let[Y,E,dt,ot]of[[-11,"Migración","#1457b8","Llegadas internacionales"],[11.4,"Llegadas nacionales","#e8710a","Salida y equipaje"]]){let ft=new Qt(new kn(5.4,1.1),new cn({toneMapped:!1,map:Kh(E,dt,"#fff",640,130,ot),side:Ye}));ft.position.set(149.6,2.5,Y),ft.rotation.y=-Math.PI/2,c.add(ft)}let yt={};function at(Y,E,dt,ot,ft,j=1){let V=new us(new qi({toneMapped:!1,sizeAttenuation:!1,depthTest:!1,transparent:!0}));return V.userData={k:Y,f:ot,h:ft,x:E,z:dt,tam:j},V.renderOrder=9,u.add(V),yt[Y]=V,V}function gt(Y,E,dt,ot,ft,j){let V=yt[Y],X=[E,dt,ot,ft,j].join("|");if(j&&(V.userData.tam=j),V.userData.kk===X)return;V.userData.kk=X,V.material.map?.dispose();let K=Math.max(150,E.length*46+44,(ft||"").length*17+30),y=ft?120:84;V.material.map=ni(K,y,x=>{x.fillStyle=dt,x.beginPath(),x.roundRect(2,2,K-4,y-4,22),x.fill(),x.lineWidth=4,x.strokeStyle="rgba(255,255,255,.85)",x.stroke(),x.fillStyle=ot,x.textAlign="center",x.textBaseline="middle",x.font="800 56px system-ui,sans-serif",x.fillText(E,K/2,ft?42:y/2+3),ft&&(x.font="600 28px system-ui,sans-serif",x.fillText(ft,K/2,92))}),V.material.needsUpdate=!0,V.userData.w=K,V.userData.h2=y,V.scale.set(K*34e-5*V.userData.tam,y*34e-5*V.userData.tam,1)}for(let Y in un)at(Y,un[Y].x,un[Y].z,0,4.1);for(let Y in ze)at(Y,ze[Y].x,ze[Y].z,1,3.9);for(let Y in fn)at(Y,fn[Y].x,fn[Y].z,0,3.6,.9);for(let Y in _e){let E=_e[Y];at("P"+Y,E.D[0]-E.f[0]*3,E.D[1]-E.f[1]*3,0,7,1.15)}for(let Y in Ze){let E=Ze[Y].r;at("S"+Y,Y==="P"?14:(E[0]+E[1])/2,Y==="P"?-6:(E[2]+E[3])/2,Ze[Y].f,2.6,1.1)}at("mig",146,-11,0,3.8,.9),at("lln",146,11.4,0,3.8,.9),gt("mig","Migración","#1457b8","#fff"),gt("lln","Llegadas nal.","#b45309","#fff");let Rt={};function It(Y,E,dt){let ot=Rt[Y]=Rt[Y]||{},ft=_e[Y],j=null;for(let V in ot)ot[V].visible=!1;if(E){let V=ot[E.tipo];if(!V){V=ot[E.tipo]=Td(E.tipo),l.add(V),V.rotation.y=Math.atan2(ft.f[0],ft.f[1]);let K=V.userData.r+.15,y=ft.f[1],x=-ft.f[0];V.userData.o=[ft.D[0]-y*K+ft.f[0]*V.userData.p,ft.D[1]-x*K+ft.f[1]*V.userData.p]}let X=(1-dt)*70;V.visible=!0,V.position.set(V.userData.o[0]-ft.f[0]*X,0,V.userData.o[1]-ft.f[1]*X),V.userData.ponAero(E.al),j=V}return C(Y,E?Math.max(0,(dt-.98)/.02):0,E&&E.ancho),j}z(0);let Tt=[0,1].map(()=>{let Y=new Qt(new hn(.012,.012,1,5),r.goma);return Y.visible=!1,t.add(Y),Y}),Bt=new q,jt=new q,xt=new q(0,1,0);function qt(Y,E,dt,ot){let ft=V=>4.7+V*(4+ot);Bt.set(E[0]-Math.cos(E[3])*.22,ft(E[2])+.86,E[1]+Math.sin(E[3])*.22),jt.set(dt[0]+Math.sin(dt[3])*.06,ft(dt[2])+.47,dt[1]+Math.cos(dt[3])*.06);let j=Tt[Y];j.visible=Bt.distanceTo(jt)<3,j.position.lerpVectors(Bt,jt,.5),j.scale.y=Bt.distanceTo(jt),j.quaternion.setFromUnitVectors(xt,jt.sub(Bt).normalize())}let ee=Y=>{for(let E=Y;E<2;E++)Tt[E].visible=!1},Vt=new Xt("#bcd7ea"),de=new Xt("#0c1522"),ne=new Xt("#e9a877");t.background=new Xt;let ue=new Qt(new oa(600,24,12),new Gn({side:en,depthWrite:!1,uniforms:{h:{value:new Xt},c:{value:new Xt}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 h,c;void main(){float y=clamp(normalize(d).y,0.,1.);gl_FragColor=vec4(mix(h,c,pow(y,.6)),1.);
#include <colorspace_fragment>
}`}));ue.frustumCulled=!1,ue.renderOrder=-10,t.add(ue);let fe=new Xt("#3f86c6"),Ge=new Xt("#04070e");t.fog=new qr("#fff",190,420);function Me(Y){let E=(Y/60%24+24)%24,dt=Ms.smoothstep(E,5.4,6.6)*(1-Ms.smoothstep(E,17.5,18.7)),ot=4*dt*(1-dt);t.background.copy(de).lerp(Vt,dt).lerp(ne,ot*.5),t.fog.color.copy(t.background),ue.material.uniforms.h.value.copy(t.background),ue.material.uniforms.c.value.copy(Ge).lerp(fe,dt),a.intensity=.2+1.9*dt,o.intensity=.55+.35*dt,t.environmentIntensity=.4+.2*dt,r.cielo.emissiveIntensity=1.25-.45*dt,a.position.set(75+Math.cos((E-6)/12*Math.PI)*110,40+80*dt,62),d.noche(1-dt),p.foco.color.set(dt>.6?"#8d9296":"#fff6df")}let Le=-1;function De(Y){if(Y===Le)return;Le=Y;let E={piso:.1,losa:.04,muro:.22,tapa:.1,local:.2,alfombra:.3,tapete:.35};for(let dt in E){let ot=g[dt],ft=Y>.01;ot.transparent!==ft&&(ot.transparent=ft,ot.needsUpdate=!0),ot.opacity=1-Y*(1-E[dt]),ot.depthWrite=!ft}}return{S:t,G0:l,G47:c,G87:f,GR:h,GP:v,letras:u,zonas:I,puertas:W,mueve:tt,ponSala:ht,ponRot:gt,rot:yt,ponAvion:It,ponCorrea:qt,correas:ee,rampas:z,CA:d,ponPisos:De,sol:a,hora:Me,M:r,H4:_,H8:m}}var Sr=70,Ud=38,tu=46;function Qh(i,t){let e=Math.round((i.x1-i.x0)/Mr),n=[];for(let a=0;a<e;a++)n.push(i.x0+(a+.5)*Mr);t&&n.reverse();let s=Math.abs(i.z0-i.a)>Math.abs(i.z1-i.a)?i.z0-.5:i.z1+.5,r=[];return n.forEach((a,o)=>{let l=o%2===0;r.push([a,l?i.a:s],[a,l?s:i.a])}),n.length%2&&r.push([n[n.length-1],i.a]),r}var br=class{constructor(t,e,n={}){this.id=t,this.c=zi(e.map(s=>[s[0],s[1],s[2]??n.f??1,s[3]||0,0])),this.T=[],this.o=n,this.t=0,this.s=0}espera(t,e){return t>0&&(this.T.push([this.t,this.t+t,this.s,this.s,e||24]),this.t+=t),this}hasta(t,e){if(t=Math.min(this.c.L,t),t>this.s){let n=(t-this.s)/e;this.T.push([this.t,this.t+n,this.s,t,0]),this.t+=n,this.s=t}return this}s2(t){return this.c.S[t]}punto(t,e){let{P:n,S:s,L:r}=this.c;t=Math.max(0,Math.min(r,t));let a=1,o=n.length-1;for(;a<o;){let h=a+o>>1;s[h]<t?a=h+1:o=h}let l=n[a-1],c=n[a],f=s[a]>s[a-1]?(t-s[a-1])/(s[a]-s[a-1]):0;return e.x=l[0]+(c[0]-l[0])*f,e.z=l[1]+(c[1]-l[1])*f,e.f=l[2]+(c[2]-l[2])*f,e.h=0,e}en(t,e,n=0,s=0){let r=this.T;if(!r.length||t<r[0][0]||t>=r[r.length-1][1])return!1;let a=0;for(;a<r.length-1&&t>=r[a][1];)a++;let[o,l,c,f,h]=r[a],u=c+(f-c)*(l>o?(t-o)/(l-o):0)+n,p={},d={};this.punto(u-.45,p),this.punto(u+.45,d),this.punto(u,e);let _=d.x-p.x,m=d.z-p.z,g=Math.hypot(_,m);return e.g=g>.05?Math.atan2(_,m):0,s&&g>.05&&(e.x+=m/g*s,e.z-=_/g*s),e.s=u,e.m=f>c?1:0,e.pose=h,e.sent=0,!0}},Od=(i,t)=>(e,n,s)=>e===0?t.en(n,s):e===1?t.en(n,s,-1.2,.6):e===2?i.en(n,s,-1.6,0):i.en(n,s,-.3,-.25);function eu(i,t){let e=i.k,n=Ze[e],s=e==="P",r=n.f,a=$l(s?"20":e,"nal").slice(-3).map(S=>[S[0],S[1],S[2],0]);e==="17"&&a.unshift([35,4.1,1,0]);let o=a.length,[l,c]=a[o-1],f;if(s){let[S,w]=n.bl;f=[[20.4,S.a],[S.x1,S.a],...Qh(S,!0),[6.8,S.a],[6.8,w.a],...Qh(w,!1),[w.x1,w.a],[20.4,w.a]]}else{let S=n.bl[0],w=l>(S.x0+S.x1)/2;f=[[w?S.x1:S.x0,S.a],...Qh(S,w),[n.g,S.a]]}let h=[...a].reverse(),u=S=>[...a,...S.map(w=>[w[0],w[1],r]),...h],p=new br("guia",u(f)),d=s?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{let S=n.bl[0],w=[],b=l>(S.x0+S.x1)/2,v=b?S.x1:S.x0,R=b?S.x0:S.x1;for(let O=0;O<=4;O++)w.push([v+(R-v)*O/4,S.a]);return w.push([n.g,S.a],[n.g,S.a+Math.sign(S.z0-S.a||1)*1.2],[n.g,S.a],[(n.g+l)/2,S.a]),w})(),_=new br("ins",u(d)),m=p.s2(o-1);p.t=_.t=t,p.hasta(m,Sr).hasta(p.s2(o-1+f.length),tu),_.hasta(m,Sr),d.forEach((S,w)=>{_.hasta(_.s2(o+w),Ud),_.espera(w===d.length-1?0:w===d.length-3?.5:.28,w===d.length-3?25:24)}),_.hasta(_.s2(o+d.length),Ud);let g=p.s2(o+f.length)-1.4,M=Math.max(p.t+(g-p.s)/Sr,_.t);p.hasta(g,Sr),_.espera(M-_.t+.4,25),p.espera(_.t-p.t),p.hasta(p.c.L,Sr),_.hasta(_.c.L,Sr);let T=Math.max(p.t,_.t);return _.espera(T-_.t,24),p.espera(T-p.t,24),{ini:t,dur:T-t,puerta:[a[0][0],a[0][1]],pos:Od(p,_)}}var Fd=[["R2",[[142,-11.2],[126,-11],[122,-12.4],[93,-12.4],[89,-11.2],[56.8,-11.2]]],["R1",[[54.4,-11.4],[42,-12]]],["R0",[[39,-12],[3.4,-12],[1.6,-10.5],[1.6,-7.4]]],["T",[[1.6,-4.6],[1.6,1.5]]],["P",[[1.6,2.8],[1.6,6.2]]],["L0",[[1.6,9],[3.4,12],[22,12.1]]],["L1",[[24.6,12.1],[54,11.8]]],["L2",[[56.8,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[131,11.4]]]];function Kl(i,t,e){let n=Fd.map((u,p)=>i.nodos.includes(u[0])?p:-1).filter(u=>u>=0),s=Fd.slice(Math.min(...n),Math.max(...n)+1).flatMap(u=>u[1]),r=[s[0],s[s.length-1]],a=e?[...s].reverse():s,o=a.map(u=>[u[0],u[1],0]),l=new br("guia",o),c=new br("ins",o),f=c.c.L,h=Math.max(1,Math.round(f/16));l.t=c.t=t;for(let u=1;u<=h;u++)c.hasta(f*u/h,tu),u<h&&c.espera(.05,24);return l.hasta(f-1.2,tu*.95),c.espera(Math.max(0,l.t-c.t)+.35,25),l.espera(c.t-l.t),{ini:t,dur:c.t-t,cabos:r,sale:a[a.length-1],pos:Od(l,c)}}var Ql=[["ins",{ar:"#e9edf2",ab:"#1f2a3d"},"Inspector"],["seg",{ar:"#1d2b4a",ab:"#1d2b4a"},"Seguridad"],["seg",{ar:"#4a5138",ab:"#4a5138"},"Guía canino"],["can",{},"Canino"]];var Na=new q;function Hn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Na.copy(t),Na[n]=0,Na.normalize();let c=.5*a/(a+o),f=1-Na.angleTo(i)/l;return Math.sign(Na[e])===1?f*c:o/(a+o)+c+c*(1-f)}var tc=class i extends Ie{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new q,c=new q,f=new q(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=h.length/6,_=new q,m=.5/a;for(let g=0,M=0;g<h.length;g+=3,M+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=f.x*Math.sign(l.x)+c.x*r,h[g+1]=f.y*Math.sign(l.y)+c.y*r,h[g+2]=f.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:_.set(1,0,0),p[M+0]=Hn(_,c,"z","y",r,n),p[M+1]=1-Hn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[M+0]=1-Hn(_,c,"z","y",r,n),p[M+1]=1-Hn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[M+0]=1-Hn(_,c,"x","z",r,t),p[M+1]=Hn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[M+0]=1-Hn(_,c,"x","z",r,t),p[M+1]=1-Hn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[M+0]=1-Hn(_,c,"x","y",r,t),p[M+1]=1-Hn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[M+0]=Hn(_,c,"x","y",r,t),p[M+1]=1-Hn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var P1=["#e4e1da","#2f4a6d","#7a2e34","#3f5f4a","#8f989f","#24282e","#b98f57","#5c7fa3","#6b5876","#a9503a","#cfd4d9","#394b3a","#7c8792","#8a664a"],Bd=["#262b35","#3a3f47","#2d3648","#4a4640","#5a2a35"],I1=["#2c3e57","#1f2937","#4b4a45","#33415c","#5b6470","#6d6456","#22262c"],L1=["#15181c","#7c2230","#20466e","#5d6368","#2f5a49","#b98330"],ki=(i,t)=>{let e=atob(i),n=e.length,s=new Uint8Array(n);for(let r=0;r<n;r++)s[r]=e.charCodeAt(r);return new t(s.buffer)},D1={25:4,27:6},N1=`uniform highp sampler2D uG;attribute vec3 hueso;attribute vec3 peso;attribute float parte;attribute vec3 iPose;attribute vec3 iAr;attribute vec3 iAb;varying vec3 vTinte;
mat3x4 filas(int b,int p){return mat3x4(texelFetch(uG,ivec2(b*3,p),0),texelFetch(uG,ivec2(b*3+1,p),0),texelFetch(uG,ivec2(b*3+2,p),0));}
mat3x4 pose(int p){return filas(int(hueso.x+.5),p)*peso.x+filas(int(hueso.y+.5),p)*peso.y+filas(int(hueso.z+.5),p)*peso.z;}`,ec=class i{constructor(t,e=1800,n=60){let s=window.SG3DG;this.max=e,this.cerca=n,this.S=t,this.c=new Xt,this.per={},this.todas=[];for(let h of s.g){let u=ki(h.G,Float32Array),p=h.nb,d=new ds(u,p*3,u.length/(p*12),Un,mn);d.needsUpdate=!0;let _=this.per[h.id]={id:h.id,mano:h.mano,alto:h.alto},m=h.id==="can"?4:h.id==="sen"?36:h.id.length>2?6:0,g=m||Math.min(n,40);_.pal=h.pal,_.h=this.malla(h.h,d,h.t,h.id==="sen"?14:g),h.l&&(_.l=this.malla(h.l,d,null,m||e>>1))}this.pas=s.g.filter(h=>h.id.length===2).map(h=>h.id);let r=(h,u,p)=>{let d=new _i(h,u,p);return d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(ys),d.setColorAt(0,new Xt("#fff")),t.add(d),this.todas.push(d),d},a=(h={})=>new Ee({roughness:.55,...h}),o=[],l=(h,u,p,d,_,m,g=.03,M=2)=>{let T=new tc(h,u,p,M,Math.min(g,h/2.01,u/2.01,p/2.01));T.translate(d,_,m),o.push(T)};l(.36,.54,.22,0,.35,0,.05,3);for(let h of[-.11,-.037,.037,.11])l(.026,.46,.236,h,.35,0,.012,1);this.maleta=r(ts(o),a({roughness:.42}),e>>1),o.length=0;for(let h of[-.13,.13])for(let u of[-.07,.07]){let p=new hn(.035,.035,.03,8).toNonIndexed();p.rotateZ(Math.PI/2),p.translate(h,.035,u),o.push(p)}for(let h of[-.09,.09])l(.016,.4,.016,h,.82,-.08,.004,1);l(.21,.03,.03,0,1.02,-.08,.012,1),this.manija=r(ts(o.map(h=>h.index?h.toNonIndexed():h)),a({color:"#2b2f35",metalness:.4}),e>>1),o.length=0,l(.29,.44,.15,0,0,0,.06,3),l(.22,.2,.06,0,-.08,-.09,.03,2),this.morral=r(ts(o),a({roughness:.9}),e>>1),o.length=0,l(.075,.15,.012,0,0,0,.006,1),this.cel=r(ts(o),a({color:"#101215",roughness:.2,emissive:"#5b7fa8",emissiveIntensity:.25}),e>>2);let c=new hn(.036,.024,.46,8);c.translate(0,.2,0),this.paleta=r(c,new Ee({color:"#ff5a14",emissive:"#ff4a08",emissiveIntensity:1.1,roughness:.4}),40);let f=new Jr(.36,16);f.rotateX(-Math.PI/2),f.translate(0,.03,0),this.sombra=r(f,this.ms=new cn({transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}),e+12),this.sombra.renderOrder=1,this.quien=[],this.px=new Float32Array(e*3),this.fr=new xi,this.mm=new ve,this.es=new mi(new q,1.1)}malla(t,e,n,s){let r=new ga,a=(d,_,m,g)=>r.setAttribute(d,new dn(_,m,g)),o=ki(t.p,Int16Array),l=ki(t.nn,Int8Array),c=new Float32Array(o.length),f=ki(t.w,Uint8Array);for(let d=0;d<c.length;d++)c[d]=o[d]/8e3;a("position",c,3);let h=new Float32Array(l.length);for(let d=0;d<h.length;d++)h[d]=l[d]/127;a("normal",h,3),a("hueso",new Float32Array(ki(t.b,Uint8Array)),3),a("peso",new Float32Array(f).map(d=>d/255),3),a("parte",new Float32Array(ki(t.m,Uint8Array)),1),r.setIndex(new dn(ki(t.f,Uint16Array),1));let u=new Ee({roughness:.78,side:Ye,alphaTest:n?.45:0});if(t.uv){a("uv",ki(t.uv,Uint16Array),2,!0);let d=new pn;d.flipY=!1,d.colorSpace=$e,d.anisotropy=4;let _=new Image;_.onload=()=>{d.image=_,d.needsUpdate=!0,this.listo&&this.listo()},_.src="data:image/webp;base64,"+n,u.map=d}else{let d=ki(t.c,Uint8Array);a("color",new Float32Array(d).map(_=>Math.pow(_/255,2.2)),3),u.vertexColors=!0}u.onBeforeCompile=d=>{d.uniforms.uG={value:e},d.vertexShader=N1+`
`+d.vertexShader.replace("#include <beginnormal_vertex>","mat3x4 G0=pose(int(iPose.x+.5));if(iPose.z>.01)G0=G0*(1.-iPose.z)+pose(int(iPose.y+.5))*iPose.z;vec3 objectNormal=vec4(normal,0.)*G0;vTinte=parte>.5&&parte<1.5?iAr:parte>1.5&&parte<2.5?iAb:vec3(1.);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*G0;"),d.fragmentShader=`varying vec3 vTinte;
`+d.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTinte;`)};let p=new _i(r,u,s);return p.frustumCulled=!1,p.count=0,p.instanceMatrix.setUsage(ys),p.at=["iPose","iAr","iAb"].map(d=>{let _=new Yi(new Float32Array(s*3),3);return _.setUsage(ys),r.setAttribute(d,_),_}),p.tope=s,this.S.add(p),this.todas.push(p),p}empieza(t,e,n,s={}){this.n=0,this.off=t,this.filtro=e,this.L=[],this.cam=n,this.tr=s,n.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let r of this.todas)r.count=0}static m(t,e,n,s,r,a,o,l,c=0){let f=e*16,h=Math.sin(c),u=Math.cos(c);t[f]=o*l,t[f+1]=0,t[f+2]=-a*l,t[f+3]=0,t[f+4]=a*h*l,t[f+5]=u*l,t[f+6]=o*h*l,t[f+7]=0,t[f+8]=a*u*l,t[f+9]=-h*l,t[f+10]=o*u*l,t[f+11]=0,t[f+12]=n,t[f+13]=s,t[f+14]=r,t[f+15]=1}cosa(t,e,n,s,r,a,o=0,l=1){let c=t.count;c>=t.instanceMatrix.count||(i.m(t.instanceMatrix.array,c,e,n,s,Math.sin(r),Math.cos(r),l,o),a&&t.setColorAt(c,this.c.set(a)),t.count=c+1)}pon(t,e,n,s,r,a){if(!this.filtro(t.f))return;let o=4.7+t.h+t.f*(4+this.off);if(this.es.center.set(t.x,o+.9,t.z),!this.fr.intersectsSphere(this.es))return;let l=Math.sin(e*13.7+n*7.31)*43758.5,c=l-Math.floor(l),f=c*97.3%1,h=c*31.7%1,u=c*53.9%1,p=this.pas,d=p[f*p.length|0];t.banca&&(d==="f2"||d==="f3")&&(d=u>.5?"f1":"f4");let _=h>.45,m=!_||u>.6?u>.45:!1,g,M=0,T=0;if(t.sent)g=m?27:26;else if(!t.m)g=m?25:24;else{let b=((t.s/1.42+c)%1+1)%1*12;g=Math.floor(b),T=b-g,M=(g+1)%12,_&&(g+=12,M+=12)}let S,w;d==="m2"||d==="f2"?(S=Bd[c*89%5|0],w=u>.5?S:Bd[h*5|0]):(S=P1[(c*89|0)%14],w=I1[(c*61|0)%7]),a||(S=s),this.L.push({id:d,x:t.x,y:o,z:t.z,g:t.g,e:.96+c*.07,a:g,b:M,mz:T,ar:S,ab:w,d:this.cam.position.distanceToSquared(this.es.center),col:s,nat:a,mal:_,cm:L1[f*47%6|0],mo:!_&&u>.3||_&&u>.85,sent:t.sent,mv:t.m,q:r*1e3+n})}ponE(t,e,{ar:n="#fff",ab:s="#fff",baja:r=0,col:a="#111827",q:o=-1,pal:l=0}={}){if(!this.filtro(e.f))return;let c=4.7+e.h+e.f*(4+this.off),f=t==="can",h,u=0,p=0,d=(e.s/(f?.62:1.42)%1+1)%1*12;e.m?(h=Math.floor(d),p=d-h,u=(h+1)%12,f&&r&&(h+=12,u+=12)):(h=e.pose||(f&&r?25:24),e.pose2&&(u=e.pose2,p=e.mz)),this.es.center.set(e.x,c+.9,e.z),this.L.push({id:t,x:e.x,y:c,z:e.z,g:e.g,e:1,a:h,b:u,mz:p,ar:n,ab:s,d:this.cam.position.distanceToSquared(this.es.center)*.2,col:a,nat:!0,q:o,per:t!=="sen",pal:l})}termina(){let t=this.L,e=676,n=t.filter(a=>a.d<e||a.per);n.length>this.cerca&&n.sort((a,o)=>a.d-o.d);let s=Math.min(n.length,this.cerca);for(let a=0;a<s;a++)n[a].h=1;let r=this.c;for(let a of t){let o=this.per[a.id],l=a.h||!o.l?o.h:o.l;if(l.count>=l.tope&&(l=o.l||l,l.count>=l.tope))continue;let c=l.count++,f=Math.sin(a.g),h=Math.cos(a.g),u=a.e;i.m(l.instanceMatrix.array,c,a.x,a.y,a.z,f,h,u);let[p,d,_]=l.at;p.array[c*3]=a.a,p.array[c*3+1]=a.b,p.array[c*3+2]=a.mz,r.set(a.ar),d.array[c*3]=r.r,d.array[c*3+1]=r.g,d.array[c*3+2]=r.b,r.set(a.ab),_.array[c*3]=r.r,_.array[c*3+1]=r.g,_.array[c*3+2]=r.b,this.cosa(this.sombra,a.x,a.y,a.z,0,a.nat?a.col:"#000000",0,a.id==="can"?.8:1);let m=(M,T)=>[a.x+h*M*u+f*T*u,a.z-f*M*u+h*T*u];if(a.mal){let[M,T]=a.sent?m(-.33,.42):a.mv?m(-.3,-.72):m(-.46,.02),S=a.mv&&!a.sent?.52:0,w=a.g+(a.sent?1.57:0);this.cosa(this.maleta,M,a.y,T,w,a.cm,S),this.cosa(this.manija,M,a.y,T,w,null,S)}if(a.mo&&!a.sent){let[M,T]=m(0,-.235);this.cosa(this.morral,M,a.y+o.alto*.715*u,T,a.g,a.cm)}if(a.pal&&o.pal)for(let M of[0,1]){let T=o.pal[a.a*2+M],S=o.pal[a.b*2+M],w=a.mz,b=I=>[0,1,2].map(N=>T[I][N]*(1-w)+S[I][N]*w),v=b(0),R=b(1),[O,P]=m(v[0],v[2]),U=this.paleta,z=U.count;if(z>=40)break;let C=this.vd||(this.vd=[new q,new q(0,1,0),new wn,new q(1,1,1),new ve,new q]);C[0].set(h*R[0]+f*R[2],R[1],-f*R[0]+h*R[2]).normalize(),C[2].setFromUnitVectors(C[1],C[0]),C[5].set(O,a.y+v[1]*u,P),C[4].compose(C[5],C[2],C[3]),C[4].toArray(U.instanceMatrix.array,z*16),U.setColorAt(z,this.c.set("#ffffff")),U.count=z+1}let g=D1[a.a];if(g!==void 0&&a.h&&o.mano.length&&a.id!=="sen"){let M=o.mano[g],T=o.mano[g+1],[S,w]=m((M[0]+T[0])/2,(M[2]+T[2])/2+.06);this.cosa(this.cel,S,a.y+(M[1]+T[1])/2*u+.07,w,a.g,a.per?"#e8eaed":"#101215",-.75,a.per?1.7:1)}if(a.q>=0&&this.n<this.max){let M=this.n++;this.px[M*3]=a.x,this.px[M*3+1]=a.y,this.px[M*3+2]=a.z,this.quien[M]=a.q}}for(let a of this.todas){if(a.visible=a.count>0,!a.count)continue;let o=(l,c)=>{l.clearUpdateRanges(),l.addUpdateRange(0,c),l.needsUpdate=!0};if(o(a.instanceMatrix,a.count*16),a.at)for(let l of a.at)o(l,a.count*3);else o(a.instanceColor,a.count*3)}}};var nu=78,nc=.12,ii={r0:[1.6,-12,0],r1:[50.85,-11.8,0],r2:[127.5,-11,0],r3:[149,-11,0],l0:[1.6,12.15,0],l1:[50.85,12.1,0],l2:[127.5,11.4,0],l3:[149,11.4,0],t0:[1.6,0,0],p0:[6.9,0,0],p1:[20.4,.4,0],s0:[34.8,4.1,1],s1:[37,4.1,1],s2:[98.6,4.1,1],h:[37,.4,1],e0:[32.6,.4,1],n0:[34.8,-4,1],n1:[37,-4.5,1],n2:[98.6,-4.3,1],c3:[130.5,-3.8,1],e:[149,-3.6,1]},kd=[["r0","r1"],["r1","r2"],["r2","r3"],["l0","l1"],["l1","l2"],["l2","l3"],["r0","t0"],["t0","l0"],["r1","l1"],["r2","l2"],["t0","p0"],["p0","p1"],["p1","e0"],["e0","h"],["s0","s1"],["s1","s2"],["s1","h"],["h","n1"],["n0","n1"],["n1","n2"],["s2","n2"],["n2","c3"],["c3","e"],["e","r3"],["e","l3"]],Gd=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],(i[2]-t[2])*4),ic=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Gd(i[e-1],i[e]);return t},Fa=Object.keys(ii),Fn={};for(let i of Fa){Fn[i]={};for(let t of Fa)Fn[i][t]=i===t?[0,i]:[1e9,null]}for(let[i,t]of kd){let e=Gd(ii[i],ii[t])+(ii[i][2]!==ii[t][2]&&(i==="e"||t==="e")?20:0);Fn[i][t]=[e,t],Fn[t][i]=[e,i]}for(let i of Fa)for(let t of Fa)for(let e of Fa)Fn[t][i][0]+Fn[i][e][0]<Fn[t][e][0]&&(Fn[t][e]=[Fn[t][i][0]+Fn[i][e][0],Fn[t][i][1]]);var U1=(i,t)=>{let e=[ii[i]];for(;i!==t;)i=Fn[i][t][1],e.push(ii[i]);return e};function Ua(i,t,e,n){let s=null;for(let[r,a]of kd){let o=ii[r],l=ii[a];if(o[2]!==e||l[2]!==e)continue;let c=l[0]-o[0],f=l[1]-o[1],h=Math.max(0,Math.min(1,((i-o[0])*c+(t-o[1])*f)/(c*c+f*f))),u=[o[0]+c*h,o[1]+f*h,e],p=Math.hypot(u[0]-i,u[1]-t);(!s||p<s.l)&&(s={l:p,a:r,b:a,q:u})}return{x:i,z:t,f:e,g:n,a:s.a,b:s.b,ap:s.l>.05?[s.q,[i,t,e]]:[[i,t,e]]}}function sc(i,t){let e=[...i.ap].reverse();if(i.a===t.a&&i.b===t.b){let r=[...e,...t.ap];return{P:r,l:ic(r)}}let n=null;for(let r of[i.a,i.b])for(let a of[t.a,t.b]){let o=ic([e[e.length-1],ii[r]])+Fn[r][a][0]+ic([ii[a],t.ap[0]]);(!n||o<n.l)&&(n={l:o,i:r,j:a})}let s=[...e,...U1(n.i,n.j),...t.ap];return{P:s,l:ic(s)}}var zd={A16:[34.8,-2.4],A17:[38.4,-2.4],A22:[38.4,3.2],A23:[34.8,5.2],A13:[48.1,-5.2],A10:[82,-5.2]},ac={};{let i=(t,e,n,s,r)=>{ac[t]=Ua(s,r,e,Math.atan2(n.x-s,n.z-r))};for(let t in un){let e=un[t],n=Math.min(e.a/2-.45,2.2);e.e==="x"?i(t,0,e,e.x+1,e.z+(e.z<0?n:-n)):i(t,0,e,e.x+n,e.z+(e.z<0?-1:1))}for(let t in zd)i(t,1,ze[t],...zd[t]);i("PA",0,fn.PA,6.5,4.7),i("PB",0,fn.PB,6.5,1.6)}var F1=[[0,0],[-1.2,.6],[-3,0],[-1.7,-.25]],rc=class{constructor(t,e,n){this.S=[],this.E={},this.R=[],this.J=t;for(let h of n)this.E[h]=[{h:-1e9,ab:1}];let s=t.map(h=>({...h,j:h,p:1,pre:[]})),r=e.map(h=>{let u=h.nodos?Kl(h,0,!1):eu(h,0),p={r:1,c:h,dur:u.dur,lo:h.t0+.1,hi:h.t1-u.dur-.3,pre:[]};return h.nodos||(p.B=Ua(...u.puerta,1)),p});for(let h of r){h.pt=[];for(let u of s)h.c.puertas.includes(u.id)&&(!u.ab&&u.t>=h.c.t0-5.01&&u.t<=h.c.t1+.01?(h.pre.push(u),u.lo0!==void 0&&(u.lo=Math.min(u.lo,Math.max(u.lo0,h.c.t0))),u.hi=Math.min(u.hi,Math.max(u.lo,h.hi-.5)),h.pt.push(u),u.pr=1):u.ab&&u.t>=h.c.t0&&u.t<=h.c.t1+5&&(u.pre.push(h),h.hi=Math.min(h.hi,u.hi-h.dur-.3),h.pt.push(u),u.pr=1))}let a={};for(let h of[...s].sort((u,p)=>u.t-p.t||u.ab-p.ab))a[h.id]&&h.pre.push(a[h.id]),a[h.id]=h;let o=[...s,...r],l=-60,c=Ua(147,-3.7,1,-Math.PI/2);this.S.push({t0:-1e9,t1:-60,c:zi([[148,-3.6,1,0,0],[147,-3.7,1,0,0]]),q:1});let f=h=>{if(h.p)return ac[h.id];if(h.B)return h.B;let u=Kl(h.c,0,!1).cabos.map(_=>Ua(_[0],_[1],0,0)),p=sc(c,u[0]).l,d=sc(c,u[1]).l;return h.inv=d<p,u[h.inv?1:0]};for(;o.length;){let h=o.filter(T=>T.pre.every(S=>S.h!==void 0));h.length||(h=o);for(let T of h)T.m=f(T),T.v=T.m===c?{l:0}:sc(c,T.m),T.d=T.v.l/nu;let u=Math.min(...h.map(T=>T.lo-T.d));u>l&&(l=u);let p=h.filter(T=>T.lo-T.d<=l+1e-6),d=p.reduce((T,S)=>S.hi<T.hi?S:T),_=d,m=l+d.d>d.hi?p.filter(T=>T.hi<=d.hi+3):0;if(m)_=m.reduce((T,S)=>S.d<T.d?S:T);else for(let T of[...p].sort((S,w)=>S.d-w.d)){if(T===d||T.d>=_.d&&_!==d)break;if(Math.max(l+T.d,T.lo)+(T.dur||nc)+(T.m===d.m?0:sc(T.m,d.m).l/nu)<=d.hi){_=T;break}}let g=l+_.d;_.v.P&&_.v.l>.05&&this.S.push({t0:l,t1:g,c:zi(_.v.P.map(T=>[T[0],T[1],T[2],0,0])),B:_.m,x:_});let M=Math.max(g,_.lo);if(_.sale=l,_.p)this.S.push({t0:g,t1:M+nc,B:_.m,x:_,desde:M}),_.h=M+nc,_.j.h=M+nc/2,(this.E[_.id]=this.E[_.id]||[]).push({h:_.j.h,ab:_.ab}),l=_.h,c=_.m;else{let T=_.c.nodos?Kl(_.c,M,_.inv):eu(_.c,M);this.S.push({t0:g,t1:M,B:_.m,x:_}),this.S.push({t0:M,t1:M+T.dur,r:T,x:_}),_.h=M+T.dur,_.rev=T,l=_.h,c=_.c.nodos?Ua(T.sale[0],T.sale[1],0,0):_.m}o=o.filter(T=>T!==_)}for(let h in this.E)this.E[h].sort((u,p)=>u.h-p.h);for(let h of r){let u=h.c,p=h.pt.filter(M=>!M.ab),d=h.pt.filter(M=>M.ab),_=h.rev.ini,m=_+h.dur,g=Math.max(m,...d.map(M=>M.h));this.R.push({...u,ini:_,listo:m,dur:h.dur,desde:Math.min(h.sale,...p.map(M=>M.sale)),hasta:g,cierra:p.map(M=>({id:M.id,h:M.h})).sort((M,T)=>M.h-T.h),abre:d.map(M=>({id:M.id,h:M.h})).sort((M,T)=>M.h-T.h),tarde:Math.max(0,g-u.t1),fase:M=>M<_?0:M<m?1:M<g?2:3})}this.R.sort((h,u)=>h.t0-u.t0)}abierta(t,e){let n=0;for(let s of this.E[t]||[]){if(s.h>e)break;n=s.ab}return!!n}seg(t){let e=this.S,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t0<=t?n=r:s=r-1}return n}pos(t,e,n){let s=this.seg(e),r=this.S[s],a=.07;if(this.en(s,t,e,n),t&&s&&e<r.t0+a){let o={};this.en(s-1,t,r.t0-1e-6,o);let l=(e-r.t0)/a,c=Math.hypot(n.x-o.x,n.z-o.z);c>.15&&(n.x=o.x+(n.x-o.x)*l,n.z=o.z+(n.z-o.z)*l,n.f=o.f+(n.f-o.f)*l,n.m||(n.m=1,n.s=c*l))}return!0}en(t,e,n,s){let r=this.S[t];if(s.sent=0,s.h=0,r.r){r.r.pos(e,Math.min(n,r.t1-1e-6),s),n>=r.t1&&(s.m=0);return}let a=r,o=t;for(;!a.c&&!a.r&&o;)a=this.S[--o];if(a.r)a.r.pos(e,a.t1-1e-6,s),s.m=0,s.pose=24;else{let l=a.c.L,c=a===r?Math.min(l,(n-r.t0)*nu):l,[f,h]=F1[e],u=Math.max(0,c+f);ws(a.c,u,0,s),h&&(s.x+=Math.cos(s.g)*h,s.z-=Math.sin(s.g)*h),s.s=u,s.m=c<l&&n<r.t1&&u>0?1:0,s.pose=24}!e&&r.B&&!r.c&&r.B.g!==void 0&&(s.g=r.B.g,r.desde!==void 0&&n>=r.desde&&n<r.t1&&(s.pose=25)),!e&&r.c&&n>=r.t1&&r.B&&(s.g=r.B.g||s.g)}salta(t){let e=this.seg(t),n=r=>r.x&&(r.x.r||r.x.pr);if(n(this.S[e])&&t<this.S[e].t1+.05)return t;let s=this.S.slice(e+1).find(n);return s?s.t0:null}hace(t){let e=this.seg(t),n=this.S[e],s=n.x;return!s||t>=n.t1?null:s.p?{va:!!n.c,id:s.id,ab:s.ab}:{va:!n.r,proc:s.c}}};var si=72,Vd={};for(let i in Ze)Vd[i]=Rd(Ze[i]);var O1=/A33\d|A34\d|A35\d|B7[5678]\d|B78/,Tr=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},oc=class{constructor(t){this.api=t,this.k="",this.V=[],this.R=[],this.lista={}}arma(){let{api:t}=this,e=t.st(),n=t.firma();if(n===this.k)return!1;this.k=n,this.eq=new rc(this.cambios(),t.procesos(),[]),this.R=this.eq.R,this.lista={};for(let s of this.R)s.nodos||(this.lista[s.b.i]=s.listo);return this.V=e.acc.map((s,r)=>this.vuelo(s,r)).filter(Boolean),!0}cambios(){let{api:t}=this,[e,n]=t.dia(),s=[],r=t.st().acc.filter(h=>h.acc==="emb"),a=t.procesos().filter(h=>!h.nodos).map(h=>({id:t.PRSALA[h.k],t0:h.t0,t1:h.t1})).filter(h=>!r.some(u=>u.ini<h.t1&&u.ini+u.dur>h.t0&&t.reglaEsc(u).ab.includes(h.id))),o=h=>{let u=t.rutear(h),p=new Set;if(h>=e&&h<n){for(let _ of u.abiertas)un[_]&&p.add(_);for(let _ of u.esc)ze[_]&&p.add(_);let d=t.puntaSala(h);d.abre.A&&p.add("PA"),d.abre.B&&p.add("PB");for(let _ of a)h>=_.t0&&h+4.9<_.t1&&p.delete(_.id)}return p},l=new Set,c=null,f={};for(let h=e;h<=n;h+=5){let u=o(h),p=t.rutear(h);for(let d of l)u.has(d)||s.push({id:d,ab:0,t:h,lo:h,lo0:f[d],hi:h+3});for(let d of u)if(!l.has(d)){let _=t.PUERTA[d],m=fn[d]||c&&((c.cierre||{})[d]||_&&[_.a,_.b].some(g=>c.dueno[g]&&p.dueno[g]&&c.dueno[g]!==p.dueno[g])||ze[d]&&t.st().acc.some(g=>g.acc==="emb"&&g.ini<h&&g.ini+g.dur>=h&&(t.reglaEsc(g).ce||[]).includes(d)));s.push({id:d,ab:1,t:h,lo:m?h:h-4,hi:h})}for(let d of p.rutas)if(d.ok)for(let _ of d.puertas)f[_]=h+5;for(let d of r)if(d.ini<=h&&d.ini+d.dur>h)for(let _ of t.reglaEsc(d).ab)f[_]=h+5;l=u,c=p}return s}habil(t,e,n){let s=-1e9;for(let r of t){let a=this.ult(r,n);a&&a.ab&&(s=Math.max(s,a.h))}if(e){for(let r of this.eq.J)if(!r.ab&&r.t<=n&&r.t>n-5){let a=this.api.PUERTA[r.id];a&&(e.includes(a.a)||e.includes(a.b))&&(s=Math.max(s,r.h))}}return s}ult(t,e){let n=null;for(let s of this.eq.J)s.id===t&&s.t<=e&&(n=s);return n}revisiones(t){return this.R.filter(e=>t>=e.desde&&t<e.hasta+.4)}vuelo(t,e){let{api:n}=this,s=(t.v||"").match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),r=O1.test(t.v||""),a=r?240:150,o=t.ini+t.dur,l=t.acc==="des",c={a:t,i:e,ancho:r,N:a,fin:o,llega:l,c:t.tipo+(l?"D":"E"),nom:(t.v||"").split(" · ")[0].replace("?","").trim()||"sin número",al:s?s[1]:"",semilla:e*37%997};if(l&&t.bus)return c.N=0,c.remoto=!0,c;let f=[];for(let h=Math.floor(t.ini/5)*5;h<o;h+=5)f.push(h);if(l){let h={};c.tr=f.map(m=>{let g=n.rutear(m).rutas.find(T=>T.a.i===e);if(!g||!g.ok)return{t:m,ok:!1,aun:!g};let M=g.pasos.join();return{t:m,ok:!0,hab:this.habil(g.puertas,g.nodos,m),puertas:g.puertas,pasos:g.pasos,c:h[M]=h[M]||this.des(t,r,g)}});let u=c.tr.find(m=>m.ok);c.base=u?u.c:this.des(t,r,{nodos:["R3"],pasos:[]});let p=c.base.c.L/si,d=Math.max(2,Math.min(a/14,t.dur-p-1.5));c.T0=m=>t.ini+.6+d*(m+Tr(c.semilla,m)*.6)/a;let _=0;c.cola=0,c.pax=[];for(let m=0;m<a;m++){let g=c.T0(m),M=Math.max(0,Math.min(c.tr.length-1,Math.floor((g-f[0])/5)));if(c.tr[M]?.ok){let w=c.tr[M],b=Math.max(1,w.c.tope-1-c.cola*.55);w.hab>g+b/(si*(.86+.3*Tr(c.semilla+3,m)))?(c.pax.push({t0:g,c:w.c.c,alto:b,sale:w.hab+c.cola++*.04}),c.hab=Math.max(c.hab||0,w.hab)):c.pax.push({t0:g,c:w.c.c});continue}let T=c.tr.slice(M).find(w=>w.ok),S=_++;c.pax.push({t0:g,c:(T?T.c:c.base).c,alto:Math.max(1,(T?T.c:c.base).tope-1-S*.55),sale:T?T.t+S*.05:1/0})}c.espera=_}else{let h=t.psn,u=h==="19"||h==="20",p=Ze[u?"P":h];c.S=p,c.L=Vd[u?"P":h],c.ing=zi($l(h,t.tipo)),c.cruza=Cd(c.ing.P),c.ab={};for(let P of p.bl)c.ab[P.a]=zi(Pd(h,r,t.bus,P.a));let d=t.dur,_=Object.values(c.ab)[0].L/si,m=n.abordaIni(t);if(u){let P=Math.floor(m/5)*5,U=Math.max(...[P,P+5].map(z=>this.habil([h==="19"?"PA":"PB",...h==="19"?["B7"]:[]],["H","T","P","L0"],z)));U>m&&U<m+30&&(m=U+.1)}let g=Math.max(o-2-_,m+1.5),M=this.lista[e],T=Math.max(t.ini-Math.min(c.ing.L/si,6),M===void 0?-1/0:M+.3-(c.ing.L-14)/(si*1.16),...n.reglaEsc(t).ab.map(P=>{let U=this.ult(P,Math.floor(t.ini/5)*5),z=ze[P],C=z&&U&&U.ab?c.ing.P.findIndex(I=>Math.hypot(I[0]-z.x,I[1]-z.z)<.4):-1;return C>0?U.h+.1-c.ing.S[C]/(si*1.16):-1/0})),S=Math.max(T+2,m+(g-m)*.35-c.ing.L/si*.6);c.iniAb=m;let w=n.reglaEsc(t).ab,b=w.find(P=>(n.st().danos||{})[P]==="c"),v=1/0;if(b){let P=ze[b],U=c.ing.P.findIndex(z=>Math.hypot(z[0]-P.x,z[1]-P.z)<.4);U>0&&(v=c.ing.S[U]-1)}c.roto=v<1/0?b:null;let R=u&&!t.bus&&f.every(P=>{let U=n.rutear(P).rutas.find(z=>z.a.i===e);return U&&!U.ok});c.sinCam=R;let O=e*53%c.L.sillas;c.pax=[];for(let P=0;P<a;P++){let U=c.L[P<c.L.sillas?(P+O)%c.L.sillas:Math.min(c.L.length-1,P)],z=T+(S-T)*(P+Tr(c.semilla,P))/a,C=c.ab[U[4]],I=C.P[0],N=c.ing.P[c.ing.P.length-1],W=Math.hypot(U[0]-N[0],U[4]-N[1]),F=Math.abs(U[1]-U[4]),tt=Math.abs(U[2]-U[0]),$=Math.hypot(U[0]-I[0],U[4]-I[1]),J=Tr(c.semilla+5,P);c.entro=Math.max(c.entro||0,z+c.ing.L/(si*.86)+.2);let it=m+(g-m)*J-(tt+F+$)/si;it=Math.max(it,z+(c.ing.L+W+F+tt)/si+.3),c.pax.push({ta:z,tb:R?1/0:it,l:U,ab:C,g:I,u:N,d1:W,d2:F,d3:tt,e1:$,alto:v-P*.45})}}return c}des(t,e,n){let{P:s,tope:r}=Ed(t.psn,e,n.nodos,n.pasos),a=zi(s);return{c:a,tope:a.S[r]}}pos(t,e,n,s){let r=t.pax[e];if(!r)return!1;let a=Tr(t.semilla+9,e)*2-1,o=si*(.86+.3*Tr(t.semilla+3,e));if(s.sent=0,s.m=1,s.banca=r.l?r.l[5]:0,t.llega){if(n<r.t0||n>t.fin+4)return!1;let u=(n-r.t0)*o;if(r.alto!==void 0)if(n<r.sale){if(u>=r.alto&&(u=r.alto,s.m=0),n>t.fin)return!1}else u=r.alto+(n-r.sale)*o;return u>=r.c.L?(s.fin=1,!1):(ws(r.c,u,a,s),s.s=u,!0)}if(n<r.ta||n>t.fin)return!1;let l=(n-r.ta)*o,c=r.l;if(r.alto<1/0){let u=Math.max(1,r.alto);return l>=u&&(l=u,s.m=0),ws(t.ing,l,a,s),s.s=l,!0}if(l<t.ing.L)return ws(t.ing,l,a,s),s.s=l,!0;let f=t.S.f;if(s.f=f,s.h=0,n<r.tb){let u=l-t.ing.L;if(s.s=l,u<r.d1){let p=u/r.d1;return s.x=r.u[0]+(c[0]-r.u[0])*p,s.z=r.u[1]+(c[4]-r.u[1])*p+a*.35*Math.sin(p*3.1416),s.g=Math.atan2(c[0]-r.u[0],c[4]-r.u[1]),!0}return u-=r.d1,u<r.d2?(s.x=c[0],s.z=c[4]+(c[1]-c[4])*u/r.d2,s.g=c[1]>c[4]?0:Math.PI,!0):(s.m=0,s.x=c[2],s.z=c[1],s.sent=c[5],s.g=c[5]?c[3]>0?Math.PI/2:-Math.PI/2:c[3],!0)}let h=(n-r.tb)*o;if(s.s=h,h<r.d3+r.d2)return h=Math.max(0,h-r.d3),s.x=c[0],s.z=c[1]+(c[4]-c[1])*(r.d2?h/r.d2:1),s.g=c[1]>c[4]?Math.PI:0,!0;if(h-=r.d3+r.d2,h<r.e1){let u=h/r.e1;return s.x=c[0]+(r.g[0]-c[0])*u,s.z=c[4]+(r.g[1]-c[4])*u,s.g=Math.atan2(r.g[0]-c[0],r.g[1]-c[4]),!0}return h-=r.e1,h>=r.ab.L?(s.fin=1,!1):(ws(r.ab,h,a,s),s.s=h,!0)}cuenta(t,e){if(e<t.a.ini-8)return{ya:0,va:0};if(e>=t.fin+4)return{ya:t.pax?t.N-(t.llega?this.sinSalir(t):t.roto||t.sinCam?t.N:0):0,va:0};let n=0,s=0,r={};for(let a=0;a<t.N;a++)r.fin=0,this.pos(t,a,e,r)?s++:r.fin&&n++;return{ya:n,va:s}}sinSalir(t){return t.pax.filter(e=>e.sale===1/0).length}enEscena(t){return this.V.filter(e=>t>=e.a.ini-6&&t<e.fin+4)}};var Hd=[["real","Edificio"],["todo","Dos niveles"],["470","4.70"],["870","8.70"]],B1=[["gen","Vista general"],["planta","Desde arriba"],["punta","Punta: puentes 19, 20 y 22"],["migra","Pasillo a migración"],["nal","Pasillo nacional"],["salaP","Dentro de la sala C7/B7"],["s22","Dentro de la sala C8/B6"],["s24","Dentro de la sala C9/B5"],["s27","Dentro de la sala B3"],["s17","Dentro de la sala C6/B8"],["s15","Dentro de la sala C5"],["esc","Esclusas A16, A17, A22 y A23"],["plat","Plataforma: 19 y 20"],["plat2","Plataforma: 22, 24 y 27"],["plat3","Plataforma: 17 y 15"]],Wd=[[1,"Tiempo real"],[5,"×5"],[15,"×15"],[60,"×60"],[300,"×300"]];function z1(i,t){let e=D=>i.querySelector(D),n=t.esc;i.innerHTML=`<div class="v3m" tabindex="-1"><canvas aria-label="Modelo 3D del swing gate con los pasajeros a la hora elegida"></canvas>
   <div class="v3t"><div class="seg v3vis" role="group" aria-label="Qué se ve">${Hd.map(([D,G])=>`<button type="button" data-k="${D}">${G}</button>`).join("")}</div>
    <select class="v3cam" aria-label="Cámara">${B1.map(([D,G])=>`<option value="${D}">${G}</option>`).join("")}<option value="libre" hidden>Cámara libre</option></select>
    <button type="button" class="v3b v3full" aria-label="Pantalla completa" title="Pantalla completa">⛶</button></div>
   <div class="v3al" hidden role="status"></div>
   <div class="v3seg" hidden><span></span><button type="button" class="v3b" data-a="ojo">👁 Sus ojos</button><button type="button" class="v3b" data-a="fuera">🏢 Desde afuera</button><button type="button" class="v3b" data-a="otro">Otro pasajero</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3p"><label class="v3tr" hidden><span>Sólido</span><input type="range" min="0" max="100" step="1" aria-label="Transparencia del edificio"><span>Transparente</span></label><div class="v3ley">${[["nalD","Desemb. nal"],["nalE","Emb. nal"],["intD","Desemb. int"],["intE","Emb. int"]].map(([D,G])=>`<span><i style="background:var(--${D})"></i>${G}</span>`).join("")}</div><div class="v3f" aria-label="Vuelos a esta hora"></div>
    <div class="v3r"><button type="button" class="btn v3play" aria-label="Mover a los pasajeros">▶</button><b class="v3h">00:00</b><input type="range" class="v3ra" min="0" max="1440" step="1" aria-label="Hora"><select class="v3vel" aria-label="Velocidad">${Wd.map(([D,G])=>`<option value="${D}">${G}</option>`).join("")}</select></div></div></div>
   <div class="v3inf"></div>`;let s=e("canvas"),r=e(".v3m"),a=matchMedia("(pointer:coarse)").matches,o=new Vl({canvas:s,antialias:!0,powerPreference:"high-performance"});o.toneMapping=va,o.toneMappingExposure=.92;let l=Math.min(devicePixelRatio||1,a?1.6:2);o.setPixelRatio(l);let c=Nd(o),f=new ec(c.S,2e3,a?26:70),h=new oc(t),u=new Mn(48,1,.12,700),p=new ql(u,s);p.screenSpacePanning=!1,p.enableDamping=!0,p.dampingFactor=.12,p.maxPolarAngle=1.566,p.minDistance=1.5,p.maxDistance=260,p.zoomToCursor=!a,p.touches={ONE:Kn.PAN,TWO:Kn.DOLLY_ROTATE},p.mouseButtons={LEFT:Vn.PAN,MIDDLE:Vn.DOLLY,RIGHT:Vn.ROTATE};let d=t.st().t,_=15,m=!1,g="real",M=0,T=!0,S=1,w=1,b=null,v=0,R=70,O={},P=!0,U=0,z=-1,C="gen",I=null,N=0,W="todo",F=new jl(c.S,Ts()),tt=new Jl(c,F,f);o.shadowMap.enabled=!0,o.shadowMap.type=ms,o.shadowMap.autoUpdate=!1;{let D=c.sol;D.castShadow=!0,D.shadow.mapSize.set(a?1024:2048,a?1024:2048);let G=D.shadow.camera;G.left=-115,G.right=125,G.top=105,G.bottom=-105,G.near=5,G.far=420,D.shadow.bias=-6e-4,D.shadow.normalBias=.06,D.target.position.set(65,0,0)}try{let D=JSON.parse(localStorage.getItem("swing3D")||"null");D&&(D.v===2&&Hd.some(G=>G[0]===D.vista)&&(g=D.vista),D.trans>=0&&D.trans<=100&&(R=+D.trans),Wd.some(G=>G[0]===D.vel)&&(_=D.vel))}catch{}let $=()=>{try{localStorage.setItem("swing3D",JSON.stringify({v:2,vista:g,vel:_,trans:R}))}catch{}},J=document.createElement("i");J.style.display="none",i.append(J);let it=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function ht(){for(let D of["nalD","nalE","intD","intE","ok","bad","warn"]){J.style.color=`var(--${D})`,it.clearRect(0,0,1,1),it.fillStyle=getComputedStyle(J).color,it.fillRect(0,0,1,1);let G=it.getImageData(0,0,1,1).data;O[D]="#"+[G[0],G[1],G[2]].map(rt=>rt.toString(16).padStart(2,"0")).join("")}}ht();let yt=D=>{let G=/--(\w+)/.exec(D||"");return G?O[G[1]]:null},at=()=>4.7+4+M,gt=(D,G,rt=!0)=>{I={p0:u.position.clone(),m0:p.target.clone(),p1:new q(...D),m1:new q(...G),k:rt?0:1},T=!0},Rt=()=>w>S*1.05;function It(D,G){C=D,e(".v3cam").value=D,de(!0);let rt=D[0]==="s"&&D!=="salaP"||D==="esc";(["migra","nal","salaP"].includes(D)||rt||D.startsWith("plat"))&&Tt("real",!0),D==="planta"&&g==="todo"&&Tt("470",!0);let _t=g,Q=_t==="870"?at():4.7,St=Rt();if(D==="gen"&&_t==="real")St?gt([-74,64,78],[56,2,4],G):gt([-34,46,88],[44,1,4],G);else if(D==="gen")St?gt([_t==="todo"?-62:-48,_t==="todo"?78:62,8],[62,_t==="todo"?6:Q,0],G):gt([56,_t==="todo"?86:74,_t==="todo"?104:88],[60,_t==="todo"?7:Q,_t==="todo"?4:6],G);else if(D==="planta")St?gt([72.5,218,0],[73,Q,0],G):gt([73,S/w>1.6?128:170,.5],[73,Q,0],G);else if(D==="punta")gt([-34,36,38],[10,4.7,0],G);else if(D==="migra")gt([57,4.7+2.2,-9.2],[74,4.7+1.4,-11.6],G);else if(D==="nal")gt([25,4.7+2.2,11],[42,4.7+1.4,12.4],G);else if(D==="salaP")gt([34.6,4.7+2.4,8.6],[8,4.7+.6,-2],G);else if(D==="esc")gt([44.5,at()+7.5,9.5],[35.5,at(),0],G);else if(D==="plat")St?gt([12,13,98],[-24,2,42],G):gt([6,7.5,72],[-26,3,22],G);else if(D==="plat2")gt([4,13,-86],[62,3,-34],G);else if(D==="plat3")gt([-4,12,84],[56,3,38],G);else{let Ct=Ze[D.slice(1)],bt=_e[D.slice(1)].s,Ut=(Ct.bl[0].x0+Ct.bl[0].x1)/2,Wt=Ct.g<Ut?1:-1;gt([Ct.g+Wt*20,at()+2.7,bt*7.6],[Ct.g,at()+1,bt*13],G)}}function Tt(D,G){g=D;let rt=D==="todo"?13:0;rt!==M&&(M=rt,c.G87.position.y=4.7+4+M,c.rampas(M)),c.G47.visible=D!=="870",c.G87.visible=D!=="470",c.GP.visible=!0,c.letras.visible=!0,c.CA.C.visible=c.CA.Q.visible=D==="real";for(let _t of e(".v3vis").children)_t.classList.toggle("on",_t.dataset.k===D);for(let _t in c.rot){let Q=c.rot[_t],St=Q.userData;Q.visible=D==="real"?_t[0]==="P"&&!fn[_t]:D==="todo"&&_t!=="A18"&&_t!=="A21"||D!=="todo"&&(_t[0]==="P"?!0:D==="870"?St.f===1:St.f===0),Q.position.set(St.x,4.7+St.h+St.f*(4+M),St.z)}T=!0,z=-1,G||($(),It(["gen","planta"].includes(C)?C:"gen",!0))}let Bt=e(".v3tr"),jt=e(".v3tr input");jt.value=R,jt.oninput=()=>{R=+jt.value,T=!0},jt.onchange=$,e(".v3vis").onclick=D=>{let G=D.target.closest("button");G&&(de(),Tt(G.dataset.k))},e(".v3cam").onchange=D=>It(D.target.value,!0),p.addEventListener("start",()=>{I=null,b||(C="libre",e(".v3cam").value="libre")}),p.addEventListener("change",()=>{T=!0}),addEventListener("keydown",D=>{D.key==="Escape"&&b&&de()});let xt={};function qt(D=0){b={eq:1,i:"eq",q:D,p:null},I=null,v=0,Tt("real",!0),p.enabled=!1,e(".v3cam").value="libre",_>5&&Le(5),m||De(!0),e(".v3seg").hidden=!1,ne(),T=!0,x(!0)}function ee(D){let G=h.R[D];G&&((d<G.desde||d>=G.hasta)&&(d=G.desde,t.ponT(d,!0)),qt())}function Vt(D,G){let rt=h.V.find(_t=>_t.i===D);if(!(!rt||!rt.N)){if(G===void 0){G=-1;let _t=[];for(let Q=0;Q<rt.N;Q++)h.pos(rt,Q,d,xt)&&_t.push([xt.m?0:1,xt.s||0,Q]);if(!_t.length)return;_t.sort((Q,St)=>Q[0]-St[0]||Q[1]-St[1]),G=_t[Math.floor(Math.random()*Math.min(_t.length,25))][2]}b={i:D,k:G,p:null},I=null,Tt("real",!0),p.enabled=!1,e(".v3cam").value="libre",_>5&&Le(5),m||De(!0),e(".v3seg").hidden=!1,ne(),T=!0,x(!0)}}function de(D){b&&(b=null,p.enabled=!0,e(".v3seg").hidden=!0,ue.visible=!1,D||(Tt(W==="est"?"todo":"real",!0),It("gen",!0)),x(!0))}e(".v3seg").onclick=D=>{let G=D.target.closest("button")?.dataset.a;if(G==="sale"&&de(),G==="otro"&&(b.eq?(b.q=((b.q||0)+1)%4,b.p=null,T=!0,x(!0)):Vt(b.i)),G==="ojo"||G==="fuera"){let rt=G==="ojo"?1:2;v=v===rt?0:rt,b.p=null,ne(),T=!0}};function ne(){e(".v3seg [data-a=ojo]").textContent=v===1?"🧍 Desde atrás":"👁 Sus ojos",e(".v3seg [data-a=fuera]").textContent=v===2?"🧍 Desde adentro":"🏢 Desde afuera"}let ue=new us(new qi({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1,map:(()=>{let D=document.createElement("canvas");D.width=D.height=96;let G=D.getContext("2d");G.fillStyle="#ffd21f",G.strokeStyle="#111827",G.lineWidth=7,G.beginPath(),G.moveTo(48,90),G.lineTo(14,44),G.arc(48,38,34,Math.PI*.95,Math.PI*2.05),G.closePath(),G.fill(),G.stroke(),G.fillStyle="#111827",G.beginPath(),G.arc(48,38,12,0,7),G.fill();let rt=new Di(D);return rt.colorSpace=$e,rt})()}));ue.center.set(.5,.05),ue.scale.set(.052,.052,1),ue.renderOrder=12,ue.visible=!1,c.S.add(ue);let fe=new q,Ge=new q;function Me(D){let G=b.eq,rt=G?null:h.V.find(Ae=>Ae.i===b.i);if(!(G?h.eq.pos(b.q||0,d,xt):rt&&h.pos(rt,b.k,d,xt))){if(rt&&d<rt.fin&&d>rt.a.ini-6){let Se=-1;for(let Je=0;Je<rt.N;Je++)if(h.pos(rt,(Je+b.k)%rt.N,d,xt)){Se=(Je+b.k)%rt.N;break}if(Se>=0){b.k=Se,b.p=null;return}}de();return}let Q=4.7+xt.h+xt.f*(4+M),St=m?Math.max(1,_*.8):1;if(!b.p)b.g=xt.g;else{let Ae=Math.atan2(Math.sin(xt.g-b.g),Math.cos(xt.g-b.g));b.g+=Ae*(1-Math.exp(-D*2.4*St))}let Ct=b.g,bt=Math.sin(Ct),Ut=Math.cos(Ct);if(v===2){let Ae=xt.z<0?-1:1;(!b.l||Math.abs(xt.z)>4)&&(b.l=Ae),fe.set(xt.x-15,Q+23,xt.z+b.l*31),Ge.set(xt.x,Q+1,xt.z),ue.position.set(xt.x,Q+2,xt.z)}else if(v)fe.set(xt.x+bt*.15,Q+(xt.sent?1.2:1.62),xt.z+Ut*.15),Ge.set(xt.x+bt*8,Q+(xt.sent?1:1.35),xt.z+Ut*8);else{let Ae=xt.sent?-2.7:G?3.9:3.1;fe.set(xt.x-bt*Ae+Ut*.7,Q+2.25,xt.z-Ut*Ae-bt*.7),xt.sent?(fe.y=Q+1.75,Ge.set(xt.x,Q+.85,xt.z)):Ge.set(xt.x+bt*2.5,Q+1.25,xt.z+Ut*2.5)}ue.visible=v===2;let Wt=b.p?1-Math.exp(-D*(v===2?5:14)*St):1;u.position.lerp(fe,Wt),p.target.lerp(Ge,Wt),b.p=1,u.lookAt(p.target),T=!0}function Le(D){_=D,e(".v3vel").value=D,$()}function De(D){let G=t.st().acc;D&&!G.length&&(D=!1);let rt=t.rango();D&&d>=rt[1]&&(d=rt[0]),m=D,e(".v3play").textContent=D?"⏸":"▶",e(".v3play").setAttribute("aria-label",D?"Pausar":"Mover a los pasajeros"),t.boton(D),D||t.ponT(d,!0),T=!0}e(".v3play").onclick=()=>De(!m),e(".v3vel").onchange=D=>Le(+D.target.value),e(".v3ra").oninput=D=>{d=+D.target.value,t.ponT(d,!1),T=!0,x()},e(".v3ra").onchange=()=>t.ponT(d,!0),Le(_);function Y(){let D=t.rutear(d),G=t.st(),rt=G.danos||{},_t=Math.floor(d/5)*5,Q=(Et,re,Kt)=>{let ge=c.puertas[Et];ge.quiere=re?1:0,ge.tira.material.color.set(rt[Et]?O.warn:re?Kt||O.ok:"#c0392b")},St=h.eq,Ct=h.revisiones(d),bt=h.enEscena(d).filter(Et=>!Et.llega&&d<Et.fin),Ut=W==="est",Wt=[];for(let Et=0;Et<4;Et++)St.pos(Et,d,xt)&&xt.m&&Wt.push([xt.x,xt.z,xt.f]);let Ae=Et=>rt[Et]==="c"||rt[Et]==="a",Se=(Et,re,Kt)=>St.abierta(Et,d)||!Ae(Et)&&Wt.some(ge=>Math.abs(ge[2]-Kt)<.1&&Math.hypot(ge[0]-re.x,ge[1]-re.z)<1.5);for(let Et in un){let re=Et==="A18"||Et==="A21",Kt=St.abierta(Et,d);Q(Et,Se(Et,un[Et],0)),c.ponRot(Et,Et+(rt[Et]?" ✕":G.man[Et]?" ✋":""),rt[Et]?O.bad:Kt?O.ok:"#ffffff",rt[Et]||Kt?"#fff":re?"#b91c1c":"#1f2937")}for(let Et in ze){let re=St.abierta(Et,d),Kt=D.escMal.includes(Et),ge=bt.find(gn=>gn.cruza.includes(Et)),je=yt(D.escPor[Et])||(ge?O[ge.c]:O.ok);Q(Et,Se(Et,ze[Et],1),je),c.ponRot(Et,Et+(rt[Et]?" ✕":""),Kt||rt[Et]?O.bad:re?je:"#ffffff",re||Kt||rt[Et]?"#fff":"#1f2937")}for(let Et in Ti)Q(Et,!0);for(let Et of Ct)if(!Et.nodos&&Et.fase(d)<2){let re=t.PRSALA[Et.k];Q(re,Se(re,ze[re],1),O.warn),c.ponRot(re,re,O.warn,"#fff")}let Je=t.puntaSala(d),ri=h.R.find(Et=>Et.k==="P"&&d>=Et.t0&&d<Et.listo),Wn=O[Je.tipo+"E"];for(let[Et,re]of[["PA","A"],["PB","B"]]){let Kt=St.abierta(Et,d),ge=(Je.tipo==="nal"?"C7":"B7")+re;Q(Et,Se(Et,fn[Et],0),Wn),c.ponSala(Et,ri?"EN REVISIÓN":ge,ri?"#b45309":null),c.ponRot(Et,ge,Kt?Wn:"#ffffff",Kt?"#fff":"#1f2937")}for(let Et in c.zonas){let re=c.zonas[Et],Kt=null;if(Et[0]==="S"){let ge=bt.find(je=>je.a.psn===Et.slice(1));ge&&(Kt=O[ge.c])}else Kt=yt(D.color[Et]);if(Ut){let ge=Ct.find(je=>je.nodos?je.nodos.includes(Et):Et===(je.k==="P"?"H":"S"+je.k));Kt=ge?ge.fase(d)<2?O.warn:O.ok:null}re.visible=!!Kt&&g!=="real",Kt&&re.material.color.set(Kt)}for(let Et in Ze){let re=Ut?[]:bt.filter(Ve=>Et==="P"?["19","20"].includes(Ve.a.psn):Ve.a.psn===Et),Kt=[...new Set(re.map(Ve=>t.sala(Ve.a)))],ge=t.PSN[Et],je=Et==="P"?"Sala C7 / B7":[ge.nal,ge.int].filter(Boolean).join(" / "),gn=Kt.length?Et==="P"?"Sala "+Kt[0].slice(0,2):Kt.length>1?Kt.map(Ve=>Ve.slice(0,3)).join(" "):Kt[0]:je,On=h.R.find(Ve=>Ve.k===Et&&d>=Ve.t0&&d<Math.max(Ve.listo+2,Ve.t1));if(On){let Ve=d>=On.listo;c.ponSala(Et,Ve?On.pasa:"EN REVISIÓN",Ve?null:"#b45309"),c.ponRot("S"+Et,Ve?On.pasa+" ✓ lista":"En revisión",Ve?O.ok:"#b45309","#fff",void 0,1)}else c.ponSala(Et,Et==="P"?Je.tipo==="nal"?"C7A · C7B":"B7A · B7B":Kt.length?Kt[0]:je);On||c.ponRot("S"+Et,gn,Kt.length?O[re[0].c]:"#ffffff",Kt.length?"#fff":"#475569",void 0,Kt.length?1.1:.72)}for(let Et in _e){let re=t.avion(Et,d),Kt=re&&h.V.find(ge=>ge.i===re.i);c.ponRot("P"+Et,Et,Kt&&!Ut?"#0f172a":"#ffffff",Kt&&!Ut?"#fff":"#64748b",Ut?void 0:Kt?Kt.nom:"libre")}z=_t}function E(){F.empieza();for(let D in _e){let G=W==="est"?null:t.avion(D,d),rt=G&&h.V.find(St=>St.i===G.i),_t=c.ponAvion(D,rt?{ancho:rt.ancho,al:rt.al,tipo:bd(rt.a.v,rt.ancho)}:null,G?G.entra:0);if(tt.pinta(D,rt?G:null,_t,d),W!=="est"&&h.enEscena(d).some(St=>!St.llega&&d<St.fin&&St.a.bus&&St.a.psn===D)){let St=_e[D],Ct=St.fijo[St.fijo.length-1];F.pon("bus",Ct[0]+St.esc[0]*2.35,Ct[1]+St.esc[1]*2.35,St.esc[1],-St.esc[0])}}F.termina()}let dt=!0,ot=!1;function ft(){let D=u.position,G=D.y<4.7+4+4.3&&D.y>4.7-1&&D.x>-1&&D.x<154&&Math.abs(D.z)<19.2;ot=G,c.CA.C.visible=g==="real"&&!(G&&!(b&&v===2));let rt=g!=="real"||G&&!(b&&v===2)||!!b&&v!==2;Bt.hidden!==rt&&(Bt.hidden=rt);let _t=g!=="real"?0:b&&v===2?Math.max(.85,R/100):R/100;c.CA.ponTrans(g==="real"&&(G||b&&v!==2)?1:_t),c.ponPisos(g==="real"&&!G&&!(b&&v!==2)?_t:0),dt=g==="real"&&(G||_t<.3||b&&v!==2);for(let Q in c.rot)g==="real"&&Q[0]==="P"&&!fn[Q]&&(c.rot[Q].material.opacity=1);c.letras.visible=g!=="real"||!G&&!b}let j=-1,V=0;function X(){o.shadowMap.enabled&&(V++,!(Math.abs(d-j)<1e-4&&!K)&&(ot&&V%30||a&&m&&V%3||(j=d,K=!1,o.shadowMap.needsUpdate=!0)))}let K=!0;function y(){let D=h.revisiones(d),G=g==="470"?.55:g==="870"?.45:-1;f.empieza(M,g==="470"?_t=>_t<G:g==="870"?_t=>_t>G:()=>!0,u),E();let rt=null;for(let _t=0;_t<4;_t++)h.eq.pos(_t,d,xt)&&!(v===1&&b&&b.eq&&(b.q||0)===_t)&&(f.ponE(Ql[_t][0],xt,{...Ql[_t][1],baja:_t===3&&D.some(Q=>Q.fase(d)===1),q:1e7+_t}),_t===2&&(rt=[xt.x,xt.z,xt.f,xt.g]),_t===3&&rt&&c.ponCorrea(0,rt,[xt.x,xt.z,xt.f,xt.g],M));if(W!=="est")for(let _t of h.enEscena(d)){let Q=O[_t.c];for(let St=0;St<_t.N;St++)h.pos(_t,St,d,xt)&&!(v===1&&b&&b.i===_t.i&&b.k===St)&&f.pon(xt,_t.semilla,St,Q,_t.i,dt)}c.correas(1),f.ms.opacity=g==="real"?.6:.25,f.termina()}function x(D){h.eq||h.arma(),e(".v3h").textContent=t.hhmm(Math.floor(d));let G=e(".v3ra");(document.activeElement!==G||m)&&(G.value=d);let rt=performance.now();if(!D&&rt-N<400)return;N=rt;let _t=t.rango();G.min=_t[0],G.max=_t[1];let Q=t.rutear(d),St=h.enEscena(d).filter(vt=>vt.remoto?d<vt.fin:!0),Ct=h.revisiones(d),bt=W==="est"?[]:St.map(vt=>({v:vt,...vt.remoto?{ya:0,va:0}:h.cuenta(vt,d)})).filter(vt=>vt.v.remoto||vt.va||d<vt.v.fin),Ut=vt=>{let le=vt.v;if(le.remoto)return"llega remoto, en bus";if(le.llega){let Re=le.tr[Math.max(0,Math.min(le.tr.length-1,Math.floor(d/5)-Math.floor(le.a.ini/5)))];return Re&&!Re.ok&&d<le.fin?Re.aun?"esperan a que abran las puertas":"sin camino: esperan en el puente":`${vt.ya} de ${le.N} ya salieron`}return le.roto?`detenidos en ${le.roto} dañada`:le.sinCam?"sin camino al puente":d<le.iniAb?`${vt.va} de ${le.N} en la sala`:`${vt.ya} de ${le.N} a bordo${le.a.bus?" del bus":""}`},Wt=e(".v3f"),Ae=new Set([...bt.map(vt=>String(vt.v.i)),"eq",...Ct.map(vt=>"r"+h.R.indexOf(vt))]);for(let vt of[...Wt.children])Ae.has(vt.dataset.i)||vt.remove();for(let vt of[...Wt.querySelectorAll(".v3n")])vt.remove();let Se=h.eq.hace(d),Je=vt=>vt==="PA"?t.puntaSala(d).tipo==="nal"?"C7A":"B7A":vt==="PB"?t.puntaSala(d).tipo==="nal"?"C7B":"B7B":vt,ri=Se?Se.id?Se.va?`va a ${Se.ab?"abrir":"cerrar"} ${Je(Se.id)}`:`${Se.ab?"abre":"cierra"} ${Je(Se.id)}`:`${Se.va?"va a revisar":"revisa"} ${Se.proc.nodos?"el pasillo":"la sala "+Se.proc.pasa}`:"espera el próximo cambio",Wn=(vt,le,Re,Xn,wi)=>{let Ne=[...Wt.children].find(A=>A.dataset.i===vt);return Ne||(Ne=document.createElement("button"),Ne.type="button",Ne.dataset.i=vt,Ne.title=Xn,Ne.style.setProperty("--c","var(--warn)"),Ne.innerHTML=`${le}<small></small>`),Wt.children[wi]!==Ne&&Wt.insertBefore(Ne,Wt.children[wi]||null),Ne.lastChild.textContent!==Re&&(Ne.lastChild.textContent=Re),Ne};if(Wn("eq","<b>🦮 Inspector y seguridad</b>",ri,"Acompañar al inspector",0).classList.toggle("on",!!b?.eq),Ct.forEach((vt,le)=>{let Re=vt.fase(d),Xn=Se&&(Se.proc===vt||Se.id&&[...vt.cierra,...vt.abre].some(wi=>wi.id===Se.id));Wn("r"+h.R.indexOf(vt),`<b>${vt.nodos?"Pasillo":"Cambio de sala"}</b> ${n(vt.de)} → ${n(vt.pasa)}`,Re===0?Xn?"cierra las puertas anteriores":"espera al inspector":Re===1?`en revisión · termina a las ${t.hhmm(Math.ceil(vt.listo))}`:Re===2?"revisado; faltan puertas por abrir":"listo, con el camino habilitado","Acompañar al inspector",le+1)}),!bt.length&&!Ct.length){let vt=W==="est"&&h.R.filter(le=>le.desde>d).sort((le,Re)=>le.desde-Re.desde)[0];Wt.insertAdjacentHTML("beforeend",`<span class="v3n">${W!=="est"?"No hay vuelos a esta hora":vt?`Nada en esterilización. Sigue ${n(vt.de)} → ${n(vt.pasa)}, a las ${t.hhmm(vt.t0)}`:h.R.length?"No quedan procesos de esterilización hoy":"Este día no tiene procesos de esterilización"}</span>`)}if(bt.forEach((vt,le)=>{let Re=vt.v.a,Xn=Ut(vt),wi=[vt.v.i,vt.v.c,Re.psn,vt.v.nom].join("|"),Ne=[...Wt.children].find(ct=>ct.dataset.i===String(vt.v.i));if(!Ne||Ne._id!==wi){let ct=document.createElement("button");ct.type="button",ct.dataset.i=vt.v.i,ct._id=wi,ct.title="Acompañar a un pasajero",ct.style.setProperty("--c",`var(--${vt.v.c})`),ct.innerHTML=`<b>${vt.v.llega?"🛬":"🛫"} ${n(Re.psn)}${vt.v.llega?"":" · "+n(t.sala(Re))}</b> ${n(vt.v.nom)}<small></small>`,Ne&&Ne.replaceWith(ct),Ne=ct}let A=le+Ct.length+1;Wt.children[A]!==Ne&&Wt.insertBefore(Ne,Wt.children[A]||null);let Z=Ne.lastChild;Z.textContent!==Xn&&(Z.textContent=Xn),Ne.classList.toggle("mal",/sin camino|detenidos/.test(Xn)),Ne.classList.toggle("on",!!b&&b.i===vt.v.i)}),e(".v3seg [data-a=otro]").textContent=b?.eq?"Otro del equipo":"Otro pasajero",b?.eq)e(".v3seg span").textContent=b.q?`${Ql[b.q][2]} · el inspector ${ri}`:`Inspector · ${ri}`;else if(b){let vt=bt.find(le=>le.v.i===b.i);vt&&(e(".v3seg span").textContent=`${vt.v.llega?"Desembarca":"Embarca"} · ${vt.v.nom} · ${vt.v.a.tipo==="int"?"internacional":"nacional"}`)}let Et=Ct.filter(vt=>vt.tarde>.5&&d>=vt.t1&&d<vt.hasta).map(vt=>vt.nodos?`El pasillo (${vt.que}) todavía está en revisión y ya hay un vuelo que lo usa.`:`La sala ${vt.pasa} todavía está en revisión: los pasajeros entran desde las ${t.hhmm(Math.ceil(vt.hasta))}.`),re=W==="est"?Et:[...Et,...Q.mezcla,...Q.rutas.filter(vt=>!vt.ok).map(vt=>`La ${vt.a.psn} no tiene camino sin cruzarse: ${vt.a.acc==="des"?"los pasajeros esperan en el puente":"el embarque no puede salir"}.`),...Q.escMal.map(vt=>(t.st().danos||{})[vt]?`Esclusa ${vt} dañada: un embarque la necesita.`:`Esclusa ${vt} en conflicto: un embarque la pide abierta y otro cerrada.`)],Kt=e(".v3al");Kt.hidden=!re.length;let ge=re.map(vt=>`<div>⚠ ${n(vt)}</div>`).join("");Kt._h!==ge&&(Kt._h=ge,Kt.innerHTML=ge);let je={nalD:0,nalE:0,intD:0,intE:0};for(let vt of h.V){if(vt.remoto||d<vt.a.ini-8)continue;let le=bt.find(Re=>Re.v===vt);je[vt.c]+=le?le.ya:h.cuenta(vt,d).ya}let gn=t.proximo(d),On={nal:0,int:0};for(let vt of bt)On[vt.v.a.tipo]+=vt.va;let Ve=(vt,le,Re)=>`<div class="v3k" style="--c:var(--${Re})"><b>${le.toLocaleString("es-CO")}</b><span>${vt}</span></div>`,ns=[`<div class="v3ks">${Ve("nacionales que ya desembarcaron",je.nalD,"nalD")}${Ve("nacionales que ya embarcaron",je.nalE,"nalE")}${Ve("internacionales que ya llegaron a migración",je.intD,"intD")}${Ve("internacionales que ya embarcaron",je.intE,"intE")}</div>`,`<p><b>Ahora en los pasillos y salas:</b> ${On.nal} nacionales y ${On.int} internacionales.</p>`,`<p><b>Próximo cambio de puertas:</b> ${gn?`${t.hhmm(gn.t)} · ${[gn.abre.length?"abrir "+gn.abre.join(", "):"",gn.cierra.length?"cerrar "+gn.cierra.join(", "):""].filter(Boolean).join(" · ")} <button type="button" class="btn suave v3ir" data-t="${gn.t}">Ver ese momento</button>`:"no hay más cambios en el día."}</p>`,h.R.length?`<details class="v3cs"><summary><b>Procesos de esterilización del día: ${h.R.length}</b></summary><ul>${h.R.map((vt,le)=>`<li><button type="button" class="btn suave v3rv" data-r="${le}">Ver</button><span><b>${t.hhmm(vt.t0)} · ${n(vt.de)} → ${n(vt.pasa)}</b> ${vt.nodos?"Listo":"Lista"} a las ${t.hhmm(Math.ceil(vt.hasta))}${vt.tarde>.5?`, <b class="tar">${Math.ceil(vt.tarde)} min después de la hora de ingreso</b>`:`; el ingreso es a las ${t.hhmm(vt.t1)}`}</span></li>`).join("")}</ul></details>`:"<p>No hay cambios de sala entre nacional e internacional en estos vuelos.</p>"],Ar=e(".v3inf");Ar.children.length||(Ar.innerHTML="<div></div>".repeat(4)),ns.forEach((vt,le)=>{let Re=Ar.children[le];if(Re._h!==vt){let Xn=Re.querySelector("details")?.open;Re._h=vt,Re.innerHTML=vt,Xn&&(Re.querySelector("details").open=!0)}})}e(".v3f").onclick=D=>{let G=D.target.closest("button");G&&(G.dataset.i==="eq"?qt():G.dataset.i[0]==="r"?ee(+G.dataset.i.slice(1)):Vt(+G.dataset.i))},e(".v3inf").onclick=D=>{let G=D.target.closest(".v3rv");if(G){d=h.R[+G.dataset.r].desde,t.ponT(d,!0),ee(+G.dataset.r),r.scrollIntoView({block:"center",behavior:"smooth"});return}let rt=D.target.closest(".v3ir");rt&&(d=+rt.dataset.t-.4,t.ponT(d,!0),m||De(!0),T=!0,x(!0))};let L=new _a,H=new wt,k=null;s.addEventListener("pointerdown",D=>{k=[D.clientX,D.clientY,performance.now(),D.isPrimary]}),s.addEventListener("pointerup",D=>{if(!k||!k[3]||b||Math.hypot(D.clientX-k[0],D.clientY-k[1])>7||performance.now()-k[2]>500)return;let G=s.getBoundingClientRect();H.set((D.clientX-G.left)/G.width*2-1,1-(D.clientY-G.top)/G.height*2);let rt=new q,_t=null;if(c.letras.visible)for(let Ut in c.rot){let Wt=c.rot[Ut];if(!Wt.visible||!un[Ut]||Wt.userData.tapa)continue;rt.copy(Wt.position).project(u);let Ae=(rt.x-H.x)*G.width/2+Wt.userData.dx,Se=(rt.y-H.y)*G.height/2+Wt.userData.dy,Je=Math.hypot(Ae,Se);rt.z<1&&Math.abs(Ae)<30&&Math.abs(Se)<20&&(!_t||Je<_t.d)&&(_t={d:Je,k:Ut})}if(_t){et(_t.k);return}let Q=null,St=f.px;for(let Ut=0;Ut<f.n;Ut++){rt.set(St[Ut*3],St[Ut*3+1]+1.1,St[Ut*3+2]).project(u);let Wt=Math.hypot((rt.x-H.x)*G.width/2,(rt.y-H.y)*G.height/2);rt.z<1&&Wt<20&&(!Q||rt.z<Q.z-5e-4||Wt<Q.d&&rt.z<Q.z+5e-4)&&(Q={d:Wt,z:rt.z,q:f.quien[Ut]})}if(Q&&Q.q>=1e7){qt(Q.q-1e7);return}if(Q){Vt(Math.floor(Q.q/1e3),Q.q%1e3);return}L.setFromCamera(H,u);let Ct=Object.values(c.puertas).filter(Ut=>Ut.G.visible).map(Ut=>Ut.caja),bt=L.intersectObjects(Ct)[0];bt&&un[bt.object.userData.puerta]&&et(bt.object.userData.puerta)});function et(D){t.ciclar(D),pt()&&!document.getElementById("aviso").hidden&&e(".v3full").click()}let pt=()=>document.fullscreenElement===r||r.classList.contains("v3todo");e(".v3full").onclick=()=>{pt()?(document.fullscreenElement&&document.exitFullscreen(),r.classList.remove("v3todo")):r.requestFullscreen?r.requestFullscreen().catch(()=>r.classList.add("v3todo")):r.classList.add("v3todo"),setTimeout(nt,60)},document.addEventListener("fullscreenchange",()=>setTimeout(nt,60));function nt(){let D=r.clientWidth,G=r.clientHeight;if(!D||!G||D===S&&G===w)return;let rt=Rt();S=D,w=G,o.setSize(D,G,!1),u.aspect=D/G,u.updateProjectionMatrix(),T=!0,rt!==Rt()&&["gen","planta"].includes(C)&&It(C,!1)}new ResizeObserver(nt).observe(r);let ut=!0;new IntersectionObserver(D=>{ut=D[0].isIntersecting,T=!0}).observe(r);let At=new q;function Pt(){let D=w/(2*Math.tan(u.fov*Math.PI/360)),G=[],rt=[],_t=Q=>fn[Q]?0:un[Q]||ze[Q]?1:Q[0]==="P"?2:Q[0]==="S"?3:4;for(let Q in c.rot){let St=c.rot[Q];St.visible&&(At.copy(St.position).project(u),!(At.z>1)&&G.push({k:Q,s:St,x:At.x*S/2,y:At.y*w/2,w:St.scale.x*D,h:St.scale.y*D,p:_t(Q),z:At.z}))}G.sort((Q,St)=>Q.p-St.p||Q.z-St.z);for(let Q of G){let{w:St,h:Ct}=Q,bt=null;for(let[Je,ri]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2]]){let Wn=Je*(St*.75+4),Et=ri*(Ct*.8+3),re=Q.x+Wn,Kt=Q.y+Et;if(!rt.some(ge=>Math.abs(ge.x-re)<(ge.w+St)/2-1&&Math.abs(ge.y-Kt)<(ge.h+Ct)/2-1)){bt=[Wn,Et,re,Kt];break}}Q.s.userData.tapa=!bt;let[Ut,Wt,Ae,Se]=bt||[1e5,0,0,0];Q.s.userData.dx=Ut,Q.s.userData.dy=Wt,Q.s.center.set(.5-Ut/St,.5-Wt/Ct),bt&&rt.push({x:Ae,y:Se,w:St,h:Ct})}}let B=0;function mt(D){requestAnimationFrame(mt);let G=Math.min(.1,(D-U)/1e3);U=D,!(!P||!ut||document.hidden||!i.offsetParent)&&(Mt(G),m&&(G>.05?B++:B=Math.max(0,B-.5),B>40&&l>.8&&(l=Math.max(.8,l*.8),o.setPixelRatio(l),o.setSize(S,w,!1),B=0,l<1&&o.shadowMap.enabled&&(o.shadowMap.enabled=!1,c.sol.castShadow=!1))))}function Mt(D){let G=T;if(m){d+=D*_/60;let _t=t.rango();if(d>=_t[1]&&(d=_t[1],De(!1)),W==="est"&&m){let Q=h.eq.salta(d);Q===null?De(!1):Q>d&&(d=Q,z=-1,b&&(b.p=null))}G=!0}if(h.arma()&&(z=-1,G=!0),I){I.k=Math.min(1,I.k+D/.9);let _t=I.k*I.k*(3-2*I.k);u.position.lerpVectors(I.p0,I.p1,_t),p.target.lerpVectors(I.m0,I.m1,_t),u.lookAt(p.target),I.k>=1&&(I=null),G=!0}if(b?Me(D):I||p.update(),c.mueve(D*(m?Math.max(1,Math.min(6,_/4)):1))&&(G=!0),!G&&!T)return;T=!1;let rt=Math.floor(d/5)*5;rt!==z||m?(rt!==z&&t.ponT(d,!1),(rt!==z||performance.now()-(Y.u||0)>250)&&(Y.u=performance.now(),Y())):Y(),c.hora(d),ft(),y(),X(),c.letras.visible&&(u.updateMatrixWorld(),Pt()),o.render(c.S,u),x()}return nt(),Tt(g,!0),It("gen",!1),u.position.copy(I.p1),p.target.copy(I.m1),I=null,f.listo=()=>{T=!0},requestAnimationFrame(mt),{sync(){let D=t.st().t;(Math.floor(D)!==Math.floor(d)&&!m||m&&Math.abs(D-d)>1)&&(d=D),T=!0,z=-1,x(!0)},tema(){ht(),T=!0,z=-1},modo(D){D!==W&&(h.arma(),W=D,de(!0),e(".v3inf").hidden=D==="est",e(".v3ley").hidden=D==="est",D==="est"&&_>5&&Le(5),T=!0,z=-1,e(".v3f").innerHTML="",Tt(D==="est"?"todo":"real",!0),It("gen",!1),x(!0),nt())},proceso(D){h.arma();let G=h.R.findIndex(rt=>rt.id===D);G<0||(d=h.R[G].desde,t.ponT(d,!0),ee(G))},orden(){return h.arma(),h.eq},ver(D){P=D,!D&&m&&De(!1),T=!0,D&&setTimeout(nt,30)},play(){De(!m)},anda:()=>m,prueba:{EQ:F,PL:tt,set trans(D){R=D,T=!0},set ojo(D){v=D,b&&(b.p=null),T=!0},SALA:Ze,api:t,PUESTO:ac,F:h,E:c,G:f,cam:u,ctl:p,render:o,camara:It,ponVista:Tt,seguir:Vt,seguirEq:qt,seguirRev:ee,paso:Mt,ponT(D){d=D,T=!0,z=-1},get t(){return d},o:xt}}}window.SG3D={crea:z1};})();

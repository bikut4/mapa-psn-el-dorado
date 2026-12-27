/* Swing gate 3D: archivo armado desde swing-gate/src3d. Incluye three.js r188 (licencia MIT, © three.js authors). */
(()=>{var ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uf=0,fh=1,ff=2;var Es=1,df=2,br=3,ls=0,un=1,qe=2,Rs=0,Sr=1,dh=2,ph=3,mh=4,pf=5;var Cs=100,mf=101,gf=102,_f=103,xf=104,vf=200,yf=201,Mf=202,bf=203,gh=204,_h=205,Sf=206,Tf=207,Af=208,wf=209,Ef=210,Rf=211,Cf=212,Pf=213,If=214,Uo=0,Fo=1,Oo=2,rr=3,Bo=4,zo=5,ko=6,Go=7,ml=0,Lf=1,Df=2,Pi=0,xh=1,vh=2,yh=3,Mh=4,bh=5,Sh=6,Pa=7;var Th=300,Wi=301,cs=302,Ia=303,La=304,bi=1e3,yi=1001,Vo=1002,en=1003,gl=1004;var Ah=1005;var Un=1006,Nf=1007;var Ps=1008;var kn=1009,wh=1010,Eh=1011,Tr=1012,_l=1013,ui=1014,Tn=1015,fi=1016,xl=1017,vl=1018,Is=1020,Rh=35902,Ch=35899,Ph=1021,Ih=1022,$n=1023,Si=1026,Ii=1027,yl=1028,Ml=1029,hs=1030,bl=1031;var Sl=1033,Da=33776,Na=33777,Ua=33778,Fa=33779,Tl=35840,Al=35841,wl=35842,El=35843,Rl=36196,Cl=37492,Pl=37496,Il=37488,Ll=37489,Oa=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,zl=37813,kl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,$l=36492,jl=36494,Zl=36495,Jl=36283,Kl=36284,Ba=36285,Ql=36286;var Jr=2300,Ho=2301,Do=2302,th=2303,eh=2400,nh=2401,ih=2402;var Uf=3200;var za=0,Ff=1,Xi="",Qe="srgb",Kr="srgb-linear",Qr="linear",Be="srgb";var No=7680;var Of=519,Bf=512,zf=513,kf=514,Lh=515,Gf=516,Vf=517,Dh=518,Nh=519,Uh=35044,Ls=35048;var Fh="300 es",Kn=2e3,ar=2001;function Ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wp.Float16Array=Float16Array);function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=ta("canvas");return i.style.display="block",i}var Su={},or=null;function ea(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function Wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Wf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=Wf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Mi(...i){let t=i.join(" ");t in Su||(Su[t]=!0,oe(...i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var qf={[Uo]:Uo,[Oo]:ko,[Bo]:Bo,[rr]:zo,[Fo]:Fo,[ko]:Oo,[Go]:Go,[zo]:rr},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,Yr=Math.PI/180,lr=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Oh(i,t){return(i%t+t)%t}function Rp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cp(i,t,e){return i!==t?(e-i)/(t-i):0}function $r(i,t,e){return(1-e)*i+e*t}function Pp(i,t,e,n){return $r(i,t,1-Math.exp(-e*n))}function Ip(i,t=1){return t-Math.abs(Oh(i,t*2)-t)}function Lp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Up(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function Op(i){i!==void 0&&(Tu=i);let t=Tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bp(i){return i*Yr}function zp(i){return i*lr}function kp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),u=a((t+n)/2),c=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*c,l*f,o*h);break;case"YZY":i.set(l*f,o*u,l*c,o*h);break;case"ZXZ":i.set(l*c,l*f,o*u,o*h);break;case"XZX":i.set(o*u,l*p,l*d,o*h);break;case"YXY":i.set(l*d,o*u,l*p,o*h);break;case"ZYZ":i.set(l*p,l*d,o*u,o*h);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=tc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ds={DEG2RAD:Yr,RAD2DEG:lr,generateUUID:qi,clamp:xe,euclideanModulo:Oh,mapLinear:Rp,inverseLerp:Cp,lerp:$r,damp:Pp,pingpong:Ip,smoothstep:Lp,smootherstep:Dp,randInt:Np,randFloat:Up,randFloatSpread:Fp,seededRandom:Op,degToRad:Bp,radToDeg:zp,isPowerOfTwo:kp,ceilPowerOfTwo:Gp,floorPowerOfTwo:ka,setQuaternionFromProperEuler:Vp,normalize:zh,denormalize:Bh},Xh=class Xh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;var Ft=Xh,Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],c=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(c!==_||l!==f||h!==d||u!==p){let m=l*f+h*d+u*p+c*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),A=Math.sin(S);g=Math.sin(g*S)/A,o=Math.sin(o*S)/A,l=l*g+f*o,h=h*g+d*o,u=u*g+p*o,c=c*g+_*o}else{l=l*g+f*o,h=h*g+d*o,u=u*g+p*o,c=c*g+_*o;let S=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=S,h*=S,u*=S,c*=S}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],c=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*c+l*d-h*f,t[e+1]=l*p+u*f+h*c-o*d,t[e+2]=h*p+u*d+o*f-l*c,t[e+3]=u*p-o*c-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),c=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"YXZ":this._x=f*u*c+h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"ZXY":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c-f*d*p;break;case"ZYX":this._x=f*u*c-h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c+f*d*p;break;case"YZX":this._x=f*u*c+h*d*p,this._y=h*d*c+f*u*p,this._z=h*u*p-f*d*c,this._w=h*u*c-f*d*p;break;case"XZY":this._x=f*u*c-h*d*p,this._y=h*d*c-f*u*p,this._z=h*u*p+f*d*c,this._w=h*u*c+f*d*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],c=e[10],f=n+o+c;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>c){let d=2*Math.sqrt(1+n-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-n-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+c-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,e=Math.sin(e*h)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qh=class qh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),c=2*(r*n-a*e);return this.x=e+l*h+a*c-o*u,this.y=n+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;var Z=qh,Rc=new Z,Au=new Fn,Yh=class Yh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],c=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],S=s[1],A=s[4],y=s[7],M=s[2],T=s[5],x=s[8];return r[0]=a*_+o*S+l*M,r[3]=a*m+o*A+l*T,r[6]=a*g+o*y+l*x,r[1]=h*_+u*S+c*M,r[4]=h*m+u*A+c*T,r[7]=h*g+u*y+c*x,r[2]=f*_+d*S+p*M,r[5]=f*m+d*A+p*T,r[8]=f*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,p=e*c+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=c*_,t[1]=(s*h-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;var pe=Yh,Cc=new pe,wu=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Be&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Be&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:wu,fromXYZ:Eu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var we=Hp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=ta("canvas")),zs.width=t.width,zs.height=t.height;let s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wp=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var Xp=0,Ic=new Z,Sn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yi,s=yi,r=Un,a=Ps,o=$n,l=kn,h=i.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=qi(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Th;Sn.DEFAULT_ANISOTROPY=1;var $h=class $h{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+_)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,y=(d+1)/2,M=(g+1)/2,T=(u+f)/4,x=(c+_)/4,E=(p+m)/4;return A>y&&A>M?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=x/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=E/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=x/r,s=E/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-p)*(m-p)+(c-_)*(c-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(c-_)/S,this.z=(f-u)/S,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;var He=$h,Xo=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},na=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pl=class pl{constructor(t,e,n,s,r,a,o,l,h,u,c,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,c,f,d,p,_,m)}set(t,e,n,s,r,a,o,l,h,u,c,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=u,g[10]=c,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*c,p=o*u,_=o*c;e[0]=l*u,e[4]=-l*c,e[8]=h,e[1]=d+p*h,e[5]=f-_*h,e[9]=-o*l,e[2]=_-f*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,d=l*c,p=h*u,_=h*c;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,d=l*c,p=h*u,_=h*c;e[0]=f-_*o,e[4]=-a*c,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,d=a*c,p=o*u,_=o*c;e[0]=l*u,e[4]=p*h-d,e[8]=f*h+_,e[1]=l*c,e[5]=_*h+f,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,p=o*l,_=o*h;e[0]=l*u,e[4]=_-f*c,e[8]=p*c+d,e[1]=c,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=d*c+p,e[10]=f-_*c}else if(t.order==="XZY"){let f=a*l,d=a*h,p=o*l,_=o*h;e[0]=l*u,e[4]=-c,e[8]=h*u,e[1]=f*c+_,e[5]=a*u,e[9]=d*c-p,e[2]=p*c-d,e[6]=o*u,e[10]=_*c+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qp,t,Yp)}lookAt(t,e,n){let s=this.elements;return Vn.subVectors(t,e),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ts.crossVectors(n,Vn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ts.crossVectors(n,Vn)),ts.normalize(),eo.crossVectors(Vn,ts),s[0]=ts.x,s[4]=eo.x,s[8]=Vn.x,s[1]=ts.y,s[5]=eo.y,s[9]=Vn.y,s[2]=ts.z,s[6]=eo.z,s[10]=Vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],c=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],S=n[3],A=n[7],y=n[11],M=n[15],T=s[0],x=s[4],E=s[8],L=s[12],I=s[1],N=s[5],U=s[9],R=s[13],P=s[2],D=s[6],q=s[10],F=s[14],tt=s[3],J=s[7],et=s[11],lt=s[15];return r[0]=a*T+o*I+l*P+h*tt,r[4]=a*x+o*N+l*D+h*J,r[8]=a*E+o*U+l*q+h*et,r[12]=a*L+o*R+l*F+h*lt,r[1]=u*T+c*I+f*P+d*tt,r[5]=u*x+c*N+f*D+d*J,r[9]=u*E+c*U+f*q+d*et,r[13]=u*L+c*R+f*F+d*lt,r[2]=p*T+_*I+m*P+g*tt,r[6]=p*x+_*N+m*D+g*J,r[10]=p*E+_*U+m*q+g*et,r[14]=p*L+_*R+m*F+g*lt,r[3]=S*T+A*I+y*P+M*tt,r[7]=S*x+A*N+y*D+M*J,r[11]=S*E+A*U+y*q+M*et,r[15]=S*L+A*R+y*F+M*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],S=l*d-h*f,A=o*d-h*c,y=o*f-l*c,M=a*d-h*u,T=a*f-l*u,x=a*c-o*u;return e*(_*S-m*A+g*y)-n*(p*S-m*M+g*T)+s*(p*A-_*M+g*x)-r*(p*y-_*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],u=t[10];return e*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],S=e*o-n*a,A=e*l-s*a,y=e*h-r*a,M=n*l-s*o,T=n*h-r*o,x=s*h-r*l,E=u*_-c*p,L=u*m-f*p,I=u*g-d*p,N=c*m-f*_,U=c*g-d*_,R=f*g-d*m,P=S*R-A*U+y*N+M*I-T*L+x*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return t[0]=(o*R-l*U+h*N)*D,t[1]=(s*U-n*R-r*N)*D,t[2]=(_*x-m*T+g*M)*D,t[3]=(f*T-c*x-d*M)*D,t[4]=(l*I-a*R-h*L)*D,t[5]=(e*R-s*I+r*L)*D,t[6]=(m*y-p*x-g*A)*D,t[7]=(u*x-f*y+d*A)*D,t[8]=(a*U-o*I+h*E)*D,t[9]=(n*I-e*U-r*E)*D,t[10]=(p*T-_*y+g*S)*D,t[11]=(c*y-u*T-d*S)*D,t[12]=(o*L-a*N-l*E)*D,t[13]=(e*N-n*L+s*E)*D,t[14]=(_*A-p*M-m*S)*D,t[15]=(u*M-c*A+f*S)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,p=r*c,_=a*u,m=a*c,g=o*c,S=l*h,A=l*u,y=l*c,M=n.x,T=n.y,x=n.z;return s[0]=(1-(_+g))*M,s[1]=(d+y)*M,s[2]=(p-A)*M,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+g))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(p+A)*x,s[9]=(m-S)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),l=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let h=1/a,u=1/o,c=1/l;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=c,si.elements[9]*=c,si.elements[10]*=c,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Kn,l=!1){let h=this.elements,u=2*r/(e-t),c=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Kn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ar)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Kn,l=!1){let h=this.elements,u=2/(e-t),c=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Kn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ar)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};pl.prototype.isMatrix4=!0;var Ie=pl,ks=new Z,si=new Ie,qp=new Z(0,0,0),Yp=new Z(1,1,1),ts=new Z,eo=new Z,Vn=new Z,Ru=new Ie,Cu=new Fn,Ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$p=0,Pu=new Z,Gs=new Fn,Fi=new Ie,no=new Z,Or=new Z,jp=new Z,Zp=new Fn,Iu=new Z(1,0,0),Lu=new Z(0,1,0),Du=new Z(0,0,1),Nu={type:"added"},Jp={type:"removed"},Vs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Dc=!0,Nc=!0,ln=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Ti,n=new Fn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new pe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Dc,this.matrixWorldAutoUpdate=Nc,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(Iu,t)}rotateY(t){return this.rotateOnAxis(Lu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Pu.copy(t).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Iu,t)}translateY(t){return this.translateOnAxis(Lu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Or,no,this.up):Fi.lookAt(no,Or,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),c=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc=t}};ln.DEFAULT_UP=new Z(0,1,0);var an=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(h,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new an;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Uc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Oh(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Uc(a,r,t+1/3),this.g=Uc(a,r,t),this.b=Uc(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return we.workingToColorSpace(Cn.copy(this),t),Math.round(xe(Cn.r*255,0,255))*65536+Math.round(xe(Cn.g*255,0,255))*256+Math.round(xe(Cn.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Qe){we.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(xs),ri.s===0&&(ri.h=xs.h),xs.s===0&&(xs.h=ri.h);let n=$r(ri.h,xs.h,e),s=$r(ri.s,xs.s,e),r=$r(ri.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new re;re.NAMES=Yf;var ia=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ss=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ai=new Z,Oi=new Z,Fc=new Z,Bi=new Z,Hs=new Z,Ws=new Z,Uu=new Z,Oc=new Z,Bc=new Z,zc=new Z,kc=new He,Gc=new He,Vc=new He,fr=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Oi.subVectors(n,e),Fc.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Oi),l=ai.dot(Fc),h=Oi.dot(Oi),u=Oi.dot(Fc),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let f=1/c,d=(h*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(a,Bi.y),l.addScaledVector(o,Bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return kc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),kc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(kc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Oi.subVectors(t,e),ai.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ws.subVectors(r,n),Oc.subVectors(t,n);let l=Hs.dot(Oc),h=Ws.dot(Oc);if(l<=0&&h<=0)return e.copy(n);Bc.subVectors(t,s);let u=Hs.dot(Bc),c=Ws.dot(Bc);if(u>=0&&c<=u)return e.copy(s);let f=l*c-u*h;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Hs,a);zc.subVectors(t,r);let d=Hs.dot(zc),p=Ws.dot(zc);if(p>=0&&d<=p)return e.copy(r);let _=d*h-l*p;if(_<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(Ws,o);let m=u*p-d*c;if(m<=0&&c-u>=0&&d-p>=0)return Uu.subVectors(r,s),o=(c-u)/(c-u+(d-p)),e.copy(s).addScaledVector(Uu,o);let g=1/(m+_+f);return a=_*g,o=f*g,e.copy(n).addScaledVector(Hs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,oi):oi.fromBufferAttribute(r,a),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),so.subVectors(this.max,Br),Xs.subVectors(t.a,Br),qs.subVectors(t.b,Br),Ys.subVectors(t.c,Br),!Hc(Qp,Xs,qs,Ys,so)))return!1;es.subVectors(qs,Xs),ns.subVectors(Ys,qs),vs.subVectors(Xs,Ys);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-vs.z,vs.y,es.z,0,-es.x,ns.z,0,-ns.x,vs.z,0,-vs.x,-es.y,es.x,0,-ns.y,ns.x,0,-vs.y,vs.x,0];return Hc(e,Xs,qs,Ys,so)?(ro.crossVectors(es,ns),e=[ro.x,ro.y,ro.z],Hc(e,Xs,qs,Ys,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],oi=new Z,io=new Ai,Xs=new Z,qs=new Z,Ys=new Z,es=new Z,ns=new Z,vs=new Z,Br=new Z,so=new Z,ro=new Z,ys=new Z,Qp=[1,0,0,0,1,0,0,0,1];function Hc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),h=e.dot(ys),u=n.dot(ys);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var cn=new Z,ao=new Ft,tm=0,bn=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?tc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zh(t,this.array)}};var dr=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=new Ai,zr=new Z,Wc=new Z,wi=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):em.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Wc)),this.expandByPoint(zr.copy(t.center).sub(Wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nm=0,Jn=new Ie,Xc=new ln,$s=new Z,Hn=new Ai,kr=new Ai,xi=new Z,oo=new Z,lo=new Z,Ge=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ap(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return Xc.lookAt(t),Xc.updateMatrix(),this.applyMatrix4(Xc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(oo.addVectors(this.boundingBox.min,Hn.min),lo.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(oo),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(oo.addVectors(Hn.min,kr.min),lo.addVectors(Hn.max,kr.max),Hn.expandByPoint(oo),Hn.expandByPoint(lo)):(Hn.expandByPoint(kr.min),Hn.expandByPoint(kr.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)xi.fromBufferAttribute(o,h),l&&($s.fromBufferAttribute(t,h),xi.add($s)),s=Math.max(s,n.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new Z,l[L]=new Z;let u=new Z,c=new Z,f=new Z,d=new Ft,p=new Ft,_=new Ft,m=new Z,g=new Z;function S(L,I,N){h[L]=h[I]=h[N]=1,u.fromBufferAttribute(n,L),c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,N),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,I),_.fromBufferAttribute(r,N),c.sub(u),f.sub(u),p.sub(d),_.sub(d);let U=1/(p.x*_.y-_.x*p.y);isFinite(U)&&(m.copy(c).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(U),g.copy(f).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(U),o[L].add(m),o[I].add(m),o[N].add(m),l[L].add(g),l[I].add(g),l[N].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let L=0,I=A.length;L<I;++L){let N=A[L],U=N.start,R=N.count;for(let P=U,D=Math.min(t.count,U+R);P<D;P+=3)S(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new Z,M=new Z,T=new Z,x=new Z;function E(L){T.fromBufferAttribute(s,L),x.copy(T);let I=o[L];y.copy(I),y.sub(T.multiplyScalar(T.dot(I))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),M.crossVectors(x,I);let U=M.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,I=n.count;L<I;++L)h[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,h=new Z,u=new Z,c=new Z;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(u),l.add(u),h.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xi.fromBufferAttribute(t,e),xi.normalize(),t.setXYZ(e,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let g=0;g<u;g++)f[p++]=h[d++]}return new bn(f,u,c)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){let f=h[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){let d=h[c];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Nn=new Z,mr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?tc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zh(t,this.data.array)}},qc=new Z,im=new Z,sm=new pe,Wn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qc.subVectors(n,e).cross(im.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sm.getNormalMatrix(t),s=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rm=0,Ei=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=Sr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=_h,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=No,this.stencilZFail=No,this.stencilZPass=No,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ri=class extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Gr=new Z,Zs=new Z,Js=new Z,Ks=new Ft,Vr=new Ft,$f=new Ie,co=new Z,Hr=new Z,ho=new Z,Ou=new Ft,Yc=new Ft,Bu=new Ft,Vi=class extends ln{constructor(t=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new mr(n,3,0,!1)),js.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),$f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(co.set(-.5,-.5,0),Js,a,Zs,s,r),uo(Hr.set(.5,-.5,0),Js,a,Zs,s,r),uo(ho.set(.5,.5,0),Js,a,Zs,s,r),Ou.set(0,0),Yc.set(1,0),Bu.set(1,1);let o=t.ray.intersectTriangle(co,Hr,ho,!1,Gr);if(o===null&&(uo(Hr.set(-.5,.5,0),Js,a,Zs,s,r),Yc.set(0,1),o=t.ray.intersectTriangle(co,ho,Hr,!1,Gr),o===null))return;let l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:fr.getInterpolation(Gr,co,Hr,ho,Ou,Yc,Bu,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function uo(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*Ks.x-s*Ks.y,Vr.y=s*Ks.x+r*Ks.y):Vr.copy(Ks),i.copy(t),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4($f)}var ki=new Z,$c=new Z,fo=new Z,po=new Z,Ts=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$c.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub($c);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fo),o=po.dot(this.direction),l=-po.dot(fo),h=po.lengthSq(),u=Math.abs(1-a*a),c,f,d,p;if(u>0)if(c=a*l-o,f=a*o-l,p=r*u,c>=0)if(f>=-p)if(f<=p){let _=1/u;c*=_,f*=_,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-p?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=p?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy($c).addScaledVector(fo,f),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-f.z)*c,l=(t.max.z-f.z)*c):(o=(t.max.z-f.z)*c,l=(t.min.z-f.z)*c),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,g=n.x-a.x,S=n.y-a.y,A=n.z-a.z,y=Math.abs(l),M=Math.abs(h),T=Math.abs(u),x,E,L,I,N,U,R,P,D,q,F,tt;if(y>=M&&y>=T?(L=l,U=c,D=p,tt=g,l>=0?(x=h,E=u,I=f,N=d,R=_,P=m,q=S,F=A):(x=u,E=h,I=d,N=f,R=m,P=_,q=A,F=S)):M>=T?(L=h,U=f,D=_,tt=S,h>=0?(x=u,E=l,I=d,N=c,R=m,P=p,q=A,F=g):(x=l,E=u,I=c,N=d,R=p,P=m,q=g,F=A)):(L=u,U=d,D=m,tt=A,u>=0?(x=l,E=h,I=c,N=f,R=p,P=_,q=g,F=S):(x=h,E=l,I=f,N=c,R=_,P=p,q=S,F=g)),L===0)return null;let J=x/L,et=E/L,lt=1/L,ut=I-J*U,Tt=N-et*U,dt=R-J*D,yt=P-et*D,It=q-J*tt,Nt=F-et*tt,Rt=It*yt-Nt*dt,Zt=ut*Nt-Tt*It,le=dt*Tt-yt*ut;if(s){if(Rt<0||Zt<0||le<0)return null}else if((Rt<0||Zt<0||le<0)&&(Rt>0||Zt>0||le>0))return null;let vt=Rt+Zt+le;if(vt===0)return null;let $t=lt*(Rt*U+Zt*D+le*tt);return(vt>0?$t<0:$t>0)?null:this.at($t/vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zu=new Ie,Ms=new Ts,mo=new wi,ku=new Z,go=new Z,_o=new Z,xo=new Z,Gu=new Z,Vu=new Z,Hu=new Z,vo=new Ft,yo=new Ft,Mo=new Ft,jc=new He,bo=new He,Wu=new Z,So=new Z,he=class extends ln{constructor(t=new Ge,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){bo.setScalar(0);for(let h=0,u=a.length;h<u;h++){let c=l[h];c!==0&&(jc.fromBufferAttribute(a[h],e),o?bo.addScaledVector(jc,c):bo.addScaledVector(jc.sub(n),c))}n.add(bo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(mo.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(mo,ku)===null||Ms.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(zu.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,M=A;y<M;y+=3){let T=o.getX(y),x=o.getX(y+1),E=o.getX(y+2);s=To(this,g,t,n,h,u,c,T,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let S=o.getX(m),A=o.getX(m+1),y=o.getX(m+2);s=To(this,a,t,n,h,u,c,S,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=a[m.materialIndex],S=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,M=A;y<M;y+=3){let T=y,x=y+1,E=y+2;s=To(this,g,t,n,h,u,c,T,x,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let S=m,A=m+1,y=m+2;s=To(this,a,t,n,h,u,c,S,A,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function am(i,t,e,n,s,r,a,o){let l;if(t.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;So.copy(o),So.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(So);return h<e.near||h>e.far?null:{distance:h,point:So.clone(),object:i}}function To(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,go),i.getVertexAttribute("position",l,_o),i.getVertexAttribute("position",h,xo);let u=am(i,t,e,n,go,_o,xo,Wu);if(u){let c=new Z;fr.getBarycoord(Wu,go,_o,xo,c),s&&(i.getVertexAttribute("uv",o,vo),i.getVertexAttribute("uv",l,yo),i.getVertexAttribute("uv",h,Mo),u.uv=new Ft().addScaledVector(vo,c.x).addScaledVector(yo,c.y).addScaledVector(Mo,c.z)),r&&(i.getVertexAttribute("uv1",o,vo),i.getVertexAttribute("uv1",l,yo),i.getVertexAttribute("uv1",h,Mo),u.uv1=new Ft().addScaledVector(vo,c.x).addScaledVector(yo,c.y).addScaledVector(Mo,c.z)),a&&(i.getVertexAttribute("normal",o,Gu),i.getVertexAttribute("normal",l,Vu),i.getVertexAttribute("normal",h,Hu),u.normal=new Z().addScaledVector(Gu,c.x).addScaledVector(Vu,c.y).addScaledVector(Hu,c.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new Z,materialIndex:0};fr.getNormal(go,_o,xo,f.normal),u.face=f,u.barycoord=c}return u}var As=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=en,u=en,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Ie,Xu=new Ie,Ao=[],qu=new Ai,om=new Ie,Wr=new he,Xr=new wi,Qn=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),qu.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Xr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Xu.multiplyMatrices(n,Qs),Wr.matrixWorld=Xu,Wr.raycast(t,Ao);for(let a=0,o=Ao.length;a<o;a++){let l=Ao[a];l.instanceId=r,l.object=this,e.push(l)}Ao.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(s*this.count),s,this.count,yl,Tn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},bs=new wi,lm=new Ft(.5,.5),wo=new Z,Ci=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],S=r[12],A=r[13],y=r[14],M=r[15];if(s[0].setComponents(h-a,d-u,g-p,M-S).normalize(),s[1].setComponents(h+a,d+u,g+p,M+S).normalize(),s[2].setComponents(h+o,d+c,g+_,M+A).normalize(),s[3].setComponents(h-o,d-c,g-_,M-A).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(h-l,d-f,g-m,M-y).normalize();else if(s[4].setComponents(h-l,d-f,g-m,M-y).normalize(),e===Kn)s[5].setComponents(h+l,d+f,g+m,M+y).normalize();else if(e===ar)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=lm.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new Ie,Yo=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ci),n[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ra=class extends Sn{constructor(t=[],e=Wi,n,s,r,a,o,l,h,u){super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ci=class extends Sn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends Sn{constructor(t,e,n=ui,s,r,a,o=en,l=en,h,u=Si,c=1){if(u!==Si&&u!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:c};super(f,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},aa=class extends Hi{constructor(t,e=ui,n=Wi,s,r,a=en,o=en,l,h=Si){let u={width:t,height:t,depth:1},c=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oa=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},We=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],c=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(c,2));function p(_,m,g,S,A,y,M,T,x,E,L){let I=y/x,N=M/E,U=y/2,R=M/2,P=T/2,D=x+1,q=E+1,F=0,tt=0,J=new Z;for(let et=0;et<q;et++){let lt=et*N-R;for(let ut=0;ut<D;ut++){let Tt=ut*I-U;J[_]=Tt*S,J[m]=lt*A,J[g]=P,h.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[g]=T>0?1:-1,u.push(J.x,J.y,J.z),c.push(ut/x),c.push(1-et/E),F+=1}}for(let et=0;et<E;et++)for(let lt=0;lt<x;lt++){let ut=f+lt+D*et,Tt=f+lt+D*(et+1),dt=f+(lt+1)+D*(et+1),yt=f+(lt+1)+D*et;l.push(ut,Tt,yt),l.push(Tt,dt,yt),tt+=6}o.addGroup(d,tt,L),d+=tt,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var la=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new Z,u=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,f=3;c<=e;c++,f+=3){let d=n+c/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],c=[],f=[],d=[],p=0,_=[],m=n/2,g=0;S(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function S(){let y=new Z,M=new Z,T=0,x=(e-t)/n;for(let E=0;E<=r;E++){let L=[],I=E/r,N=I*(e-t)+t;for(let U=0;U<=s;U++){let R=U/s,P=R*l+o,D=Math.sin(P),q=Math.cos(P);M.x=N*D,M.y=-I*n+m,M.z=N*q,c.push(M.x,M.y,M.z),y.set(D,x,q).normalize(),f.push(y.x,y.y,y.z),d.push(R,1-I),L.push(p++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let I=_[L][E],N=_[L+1][E],U=_[L+1][E+1],R=_[L][E+1];(t>0||L!==0)&&(u.push(I,N,R),T+=3),(e>0||L!==r-1)&&(u.push(N,U,R),T+=3)}h.addGroup(g,T,0),g+=T}function A(y){let M=p,T=new Ft,x=new Z,E=0,L=y===!0?t:e,I=y===!0?1:-1;for(let U=1;U<=s;U++)c.push(0,m*I,0),f.push(0,I,0),d.push(.5,.5),p++;let N=p;for(let U=0;U<=s;U++){let P=U/s*l+o,D=Math.cos(P),q=Math.sin(P);x.x=L*q,x.y=m*I,x.z=L*D,c.push(x.x,x.y,x.z),f.push(0,I,0),T.x=D*.5+.5,T.y=q*.5*I+.5,d.push(T.x,T.y),p++}for(let U=0;U<s;U++){let R=M+U,P=N+U;y===!0?u.push(P,P+1,R):u.push(P+1,P,R),E+=3}h.addGroup(g,E,y===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new Ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new Z)}r[0]=new Z,a[0]=new Z;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),c=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),c=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*u-d*c+this.aX,h=f*c+d*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$o=class extends gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,c){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+c)+(l-o)/c;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $u=new Z,ju=new Z,Zc=new kh,Jc=new kh,Kc=new kh,jo=class extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(ju.subVectors(s[0],s[1]).add(s[0]),h=ju);let c=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:($u.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$u),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),_=Math.pow(c.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Zc.initNonuniformCatmullRom(h.x,c.x,f.x,u.x,p,_,m),Jc.initNonuniformCatmullRom(h.y,c.y,f.y,u.y,p,_,m),Kc.initNonuniformCatmullRom(h.z,c.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Zc.initCatmullRom(h.x,c.x,f.x,u.x,this.tension),Jc.initCatmullRom(h.y,c.y,f.y,u.y,this.tension),Kc.initCatmullRom(h.z,c.z,f.z,u.z,this.tension));return n.set(Zc.calc(l),Jc.calc(l),Kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function cm(i,t){let e=1-i;return e*e*t}function hm(i,t){return 2*(1-i)*i*t}function um(i,t){return i*i*t}function jr(i,t,e,n){return cm(i,t)+hm(i,e)+um(i,n)}function fm(i,t){let e=1-i;return e*e*e*t}function dm(i,t){let e=1-i;return 3*e*e*i*t}function pm(i,t){return 3*(1-i)*i*i*t}function mm(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return fm(i,t)+dm(i,e)+pm(i,n)+mm(i,s)}var ca=class extends qn{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends qn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends qn{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends qn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends qn{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends qn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(Zu(o,l.x,h.x,u.x,c.x),Zu(o,l.y,h.y,u.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:jo,CubicBezierCurve:ca,CubicBezierCurve3:Zo,EllipseCurve:gr,LineCurve:ha,LineCurve3:Jo,QuadraticBezierCurve:ua,QuadraticBezierCurve3:Ko,SplineCurve:fa}),Qo=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},da=class extends Qo{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ca(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new gr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_r=class extends da{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new da().fromJSON(s))}return this}};function gm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Mm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,c=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>c&&(c=p)}h=Math.max(u-o,c-l),h=h!==0?32767/h:0}return pa(r,a,e,o,l,h,0),a}function jf(i,t,e,n,s){let r;if(s===Lm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ku(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ku(a/n|0,i[a],i[a+1],r);return r&&xr(r,r.next)&&(ga(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||tn(e.prev,e,e.next)===0)){if(ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?xm(i,n,s,r):_m(i)){t.push(l.i,i.i,h.i),ga(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=vm(ws(i),t),pa(i,t,e,n,s,r,2)):a===2&&ym(i,t,e,n,s,r):pa(ws(i),t,e,n,s,r,1);break}}}function _m(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,u=Math.min(s,r,a),c=Math.min(o,l,h),f=Math.max(s,r,a),d=Math.max(o,l,h),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=c&&p.y<=d&&qr(s,o,r,l,a,h,p.x,p.y)&&tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function xm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,c=r.y,f=a.y,d=Math.min(o,l,h),p=Math.min(u,c,f),_=Math.max(o,l,h),m=Math.max(u,c,f),g=sh(d,p,t,e,n),S=sh(_,m,t,e,n),A=i.prevZ,y=i.nextZ;for(;A&&A.z>=g&&y&&y.z<=S;){if(A.x>=d&&A.x<=_&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&qr(o,u,l,c,h,f,A.x,A.y)&&tn(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&qr(o,u,l,c,h,f,y.x,y.y)&&tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=g;){if(A.x>=d&&A.x<=_&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&qr(o,u,l,c,h,f,A.x,A.y)&&tn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&qr(o,u,l,c,h,f,y.x,y.y)&&tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xr(n,s)&&Jf(n,e,e.next,s)&&ma(n,s)&&ma(s,n)&&(t.push(n.i,e.i,s.i),ga(e),ga(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function ym(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let l=Kf(a,o);a=ws(a,a.next),l=ws(l,l.next),pa(a,t,e,n,s,r,0),pa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Mm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=jf(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Rm(h))}s.sort(bm);for(let r=0;r<s.length;r++)e=Sm(s[r],e);return e}function bm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sm(i,t){let e=Tm(i,t);if(!e)return t;let n=Kf(e,i);return ws(n,n.next),ws(e,e.next)}function Tm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let c=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=n&&c>r&&(r=c,a=e.x<e.next.x?e:e.next,c===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zf(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let c=Math.abs(s-e.y)/(n-e.x);ma(e,i)&&(c<u||c===u&&(e.x>a.x||e.x===a.x&&Am(a,e)))&&(a=e,u=c)}e=e.next}while(e!==o);return a}function Am(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function wm(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Em(s)}function Em(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function qr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Zf(i,t,e,n,s,r,a,o)}function Cm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pm(i,t)&&(ma(i,t)&&ma(t,i)&&Im(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||xr(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function Jf(i,t,e,n){let s=Ro(tn(i,t,e)),r=Ro(tn(i,t,n)),a=Ro(tn(e,n,i)),o=Ro(tn(e,n,t));return!!(s!==r&&a!==o||s===0&&Eo(i,e,t)||r===0&&Eo(i,n,t)||a===0&&Eo(e,i,n)||o===0&&Eo(e,t,n))}function Eo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ro(i){return i>0?1:i<0?-1:0}function Pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ma(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Im(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kf(i,t){let e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ku(i,t,e,n){let s=rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ah=class{static triangulate(t,e,n=2){return gm(t,e,n)}},sr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qu(t),tf(n,t);let a=t.length;e.forEach(Qu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,tf(n,e[l]);let o=ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var zn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,c=t/o,f=e/l,d=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let S=g*f-a;for(let A=0;A<h;A++){let y=A*c-r;p.push(y,-S,0),_.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let A=S+h*g,y=S+h*(g+1),M=S+1+h*(g+1),T=S+1+h*g;d.push(A,y,T),d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _a=class i extends Ge{constructor(t=new _r([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(a,2));function h(u){let c=s.length/3,f=u.extractPoints(e),d=f.shape,p=f.holes;sr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let S=p[m];sr.isClockWise(S)===!0&&(p[m]=S.reverse())}let _=sr.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let S=p[m];d=d.concat(S)}for(let m=0,g=d.length;m<g;m++){let S=d[m];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let m=0,g=_.length;m<g;m++){let S=_[m],A=S[0]+c,y=S[1]+c,M=S[2]+c;n.push(A,y,M),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Dm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Dm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xa=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],c=new Z,f=new Z,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let S=[],A=g/n,y=a+A*o,M=t*Math.cos(y),T=Math.sqrt(t*t-M*M),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let L=E/e,I=s+L*r;c.x=-T*Math.cos(I),c.y=M,c.z=T*Math.sin(I),p.push(c.x,c.y,c.z),f.copy(c).normalize(),_.push(f.x,f.y,f.z),m.push(L+x,1-A),S.push(h++)}u.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let A=u[g][S+1],y=u[g][S],M=u[g+1][S],T=u[g+1][S+1];(g!==0||a>0)&&d.push(A,y,T),(g!==n-1||l<Math.PI)&&d.push(y,M,T)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ef(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Qf={clone:Ns,merge:In},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var va=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=za,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-n;break;case ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,l=2*n-e;break;case ih:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,c=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,A=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+S*a[h+M]+A*a[l+M]+y*a[c+M];return r}},sl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),c=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*c+a[l+f]*u;return r}},rl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},al=class extends rs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this.inTangents,c=this.outTangents;if(!u||!c){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*_+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[h+p],m=a[l+p],g=d*f+p*2,S=c[g],A=c[g+1],y=t*f+p*2,M=u[y],T=u[y+1],x=Bm(n,e,S,M,s);r[p]=td(x,_,A,T,m)}return r}};function td(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Om(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=td(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Om(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Co(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ho:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Co(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Co(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ep(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){ae("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let c=o*n,f=c-n,d=c+n;for(let p=0;p!==n;++p){let _=e[c+p];if(_!==e[f+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ho;var as=class extends Yn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Jr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};ol.prototype.ValueTypeName="color";var ll=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="number";var cl=class extends rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)Fn.slerpFlat(r,0,a,h-o,a,h,l);return r}},ya=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Yn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Jr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="vector";var ul=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){let c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new ul,fl=class{constructor(t){this.manager=t!==void 0?t:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qc=new Ie,rf=new Z,af=new Z,ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ci,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Po=new Z,Io=new Fn,vi=new Z,Sa=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Po,Io,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Po,Io,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new Z,of=new Ft,lf=new Ft,Pn=class extends Sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,of,lf),e.subVectors(lf,of)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oh=class extends ba{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Ta=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new oh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Aa=class extends Sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends ba{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ea=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var er=-90,nr=1,yr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new Pn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new Pn(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new Pn(er,nr,t,e);o.layers=this.layers,this.add(o);let l=new Pn(er,nr,t,e);l.layers=this.layers,this.add(l);let h=new Pn(er,nr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,c=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(c,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",zm=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",km="[^"+Vh.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),Vm=/(WCOD+)?/.source.replace("WCOD",km),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Xm=new RegExp("^"+Gm+Vm+Hm+Wm+"$"),qm=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],ch=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(e.objectIndex)||Lo.includes(s)||Lo.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=ch;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wv=new Float32Array(1);var cf=new Ie,Ra=class{constructor(t,e,n=0,s=1/0){this.ray=new Ts(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(t,e=!0,n=[]){return hh(t,this,n,e),n.sort(hf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hh(t[s],this,n,e);return n.sort(hf),n}};function hf(i,t){return i.distance-t.distance}function hh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)hh(r[a],t,e,!0)}}var Mr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jh=class jh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};jh.prototype.isMatrix2=!0;var uh=jh;var Ca=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wh(i,t,e,n){let s=Ym(n);switch(e){case Ph:return i*t;case yl:return i*t/s.components*s.byteLength;case Ml:return i*t/s.components*s.byteLength;case hs:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case Ih:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Da:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case El:return Math.max(i,16)*Math.max(t,8)/4;case Tl:case wl:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:case Il:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Oa:case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $l:case jl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case kn:case wh:return{byteLength:1,components:1};case Tr:case Eh:case fi:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case ui:case _l:case Tn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Km(i){let t=new WeakMap;function e(l,h){let u=l.array,c=l.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,u,c),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,u){let c=h.array,f=h.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,c);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let _=f[d],m=f[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let m=f[p];i.bufferSubData(u,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b0=`#define PI 3.141592653589793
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
} // validated`,S0=`vec3 transformedNormal = objectNormal;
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
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ANISOTROPY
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,Z0=`uniform sampler2D dfgLUT;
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
}`,J0=`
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform float backgroundBlurriness;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`#include <common>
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
}`,r_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,o_=`#define DISTANCE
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
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,M_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:a0,batching_pars_vertex:o0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:_0,color_fragment:x0,color_pars_fragment:v0,color_pars_vertex:y0,color_vertex:M0,common:b0,defaultnormal_vertex:S0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:w0,emissivemap_pars_fragment:E0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:P0,envmap_common_pars_fragment:I0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:V0,lights_pars_begin:H0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:$0,lights_physical_fragment:j0,lights_physical_pars_fragment:Z0,lights_fragment_begin:J0,lights_fragment_maps:K0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:_g,normal_pars_fragment:xg,normal_pars_vertex:vg,normal_vertex:yg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:Tg,iridescence_pars_fragment:Ag,opaque_fragment:wg,packing:Eg,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Pg,dithering_pars_fragment:Ig,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:Hg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:$g,uv_pars_vertex:jg,uv_vertex:Zg,worldpos_vertex:Jg,background_vert:Kg,background_frag:Qg,backgroundCube_vert:t_,backgroundCube_frag:e_,cube_vert:n_,cube_frag:i_,depth_vert:s_,depth_frag:r_,distance_vert:a_,distance_frag:o_,equirect_vert:l_,equirect_frag:c_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:__,meshnormal_vert:x_,meshnormal_frag:v_,meshphong_vert:y_,meshphong_frag:M_,meshphysical_vert:b_,meshphysical_frag:S_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:w_,points_frag:E_,shadow_vert:R_,shadow_frag:C_,sprite_vert:P_,sprite_frag:I_},Ha=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new We(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Rs});r.uniforms.tEquirect.value=e;let a=new he(s,r),o=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Un),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new he(new We(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new Ha(i,{minFilter:Ps,generateMipmaps:t,type:fi,colorSpace:Kr,depthBuffer:e})}function Er(i,t,e){return new ti({name:i,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:e,side:un,blending:Rs,depthTest:!1,depthWrite:!1})}function nd(i){return Er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(i){return Er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L_=256,sd=256,D_=512,Kh=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ka(6/r),16),L_),o=Math.min(2*a,sd),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sc(a,!1,!1),n.texture.minFilter=Un);let c=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=N_());let f=this._blurMaterial.uniforms;return f.envMap.value=c.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(c.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Wi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ka(s),sd),D_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function N_(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Di={basic:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:In([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:In([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:In([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:In([Ht.points,Ht.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:In([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:In([Ht.common,Ht.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:In([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:In([Ht.sprite,Ht.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:In([Ht.common,Ht.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:In([Ht.lights,Ht.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Di.physical={uniforms:In([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};var ec={r:0,b:0,g:0},U_=new Ie,Td=new pe;Td.set(-1,0,0,0,1,0,0,0,1);function F_(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,h,u=null,c=0,f=null,d=new WeakMap,p=null;function _(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Wi||x===cs||x===Ia||x===La)&&M.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(M):T=t.get(T)}return T}function m(M){let T=M.background,x=d.get(M);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(M,x));let E=M.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==E){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Kh(i)),x.renderTarget=p.fromTexture(T,E,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(M){let T=!1,x=_(M);x===null?A(a,o):x&&x.isColor&&(A(x,1),T=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,T){let x=_(T);x&&x.isCubeTexture?(h===void 0&&(h=new he(new We(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ns(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Td),h.material.toneMapped=we.getTransfer(x.colorSpace)!==Be,(u!==x||c!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,c=x.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new he(new zn(2,2),new ti({name:"BackgroundMaterial",uniforms:Ns(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=we.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||c!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,c=x.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function A(M,T){M.getRGB(ec,Gh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,T,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,A(a,o)},render:g,addToRenderList:S,dispose:y}}function O_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(N,U,R,P,D){let q=!1,F=c(N,P,R,U);r!==F&&(r=F,h(r.object)),q=d(N,P,R,D),q&&p(N,P,R,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(N,U,R,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function c(N,U,R,P){let D=P.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let F=N.isInstancedMesh===!0?N.id:0,tt=q[F];tt===void 0&&(tt={},q[F]=tt);let J=tt[R.id];J===void 0&&(J={},tt[R.id]=J);let et=J[D];return et===void 0&&(et=f(l()),J[D]=et),et}function f(N){let U=[],R=[],P=[];for(let D=0;D<e;D++)U[D]=0,R[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:R,attributeDivisors:P,object:N,attributes:{},index:null}}function d(N,U,R,P){let D=r.attributes,q=U.attributes,F=0,tt=R.getAttributes();for(let J in tt)if(tt[J].location>=0){let lt=D[J],ut=q[J];if(ut===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor)),lt===void 0||lt.attribute!==ut||ut&&lt.data!==ut.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function p(N,U,R,P){let D={},q=U.attributes,F=0,tt=R.getAttributes();for(let J in tt)if(tt[J].location>=0){let lt=q[J];lt===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(lt=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(lt=N.instanceColor));let ut={};ut.attribute=lt,lt&&lt.data&&(ut.data=lt.data),D[J]=ut,F++}r.attributes=D,r.attributesNum=F,r.index=P}function _(){let N=r.newAttributes;for(let U=0,R=N.length;U<R;U++)N[U]=0}function m(N){g(N,0)}function g(N,U){let R=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;R[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),D[N]!==U&&(i.vertexAttribDivisor(N,U),D[N]=U)}function S(){let N=r.newAttributes,U=r.enabledAttributes;for(let R=0,P=U.length;R<P;R++)U[R]!==N[R]&&(i.disableVertexAttribArray(R),U[R]=0)}function A(N,U,R,P,D,q,F){F===!0?i.vertexAttribIPointer(N,U,R,D,q):i.vertexAttribPointer(N,U,R,P,D,q)}function y(N,U,R,P){_();let D=P.attributes,q=R.getAttributes(),F=U.defaultAttributeValues;for(let tt in q){let J=q[tt];if(J.location>=0){let et=D[tt];if(et===void 0&&(tt==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),tt==="instanceColor"&&N.instanceColor&&(et=N.instanceColor)),et!==void 0){let lt=et.normalized,ut=et.itemSize,Tt=t.get(et);if(Tt===void 0)continue;let dt=Tt.buffer,yt=Tt.type,It=Tt.bytesPerElement,Nt=yt===i.INT||yt===i.UNSIGNED_INT||et.gpuType===_l;if(et.isInterleavedBufferAttribute){let Rt=et.data,Zt=Rt.isInterleavedBuffer===!0?Rt.stride:Rt.itemSize,le=et.offset;if(Rt.isInstancedInterleavedBuffer||Rt.isInstancedBufferAttribute){for(let vt=0;vt<J.locationSize;vt++)g(J.location+vt,Rt.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let vt=0;vt<J.locationSize;vt++)m(J.location+vt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let vt=0;vt<J.locationSize;vt++)A(J.location+vt,ut/J.locationSize,yt,lt,Zt*It,(le+ut/J.locationSize*vt)*It,Nt)}else{if(et.isInstancedBufferAttribute){for(let Rt=0;Rt<J.locationSize;Rt++)g(J.location+Rt,et.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Rt=0;Rt<J.locationSize;Rt++)m(J.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Rt=0;Rt<J.locationSize;Rt++)A(J.location+Rt,ut/J.locationSize,yt,lt,ut*It,ut/J.locationSize*Rt*It,Nt)}}else if(F!==void 0){let lt=F[tt];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(J.location,lt);break;case 3:i.vertexAttrib3fv(J.location,lt);break;case 4:i.vertexAttrib4fv(J.location,lt);break;default:i.vertexAttrib1fv(J.location,lt)}}}}S()}function M(){L();for(let N in n){let U=n[N];for(let R in U){let P=U[R];for(let D in P){let q=P[D];for(let F in q)u(q[F].object),delete q[F];delete P[D]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let R in U){let P=U[R];for(let D in P){let q=P[D];for(let F in q)u(q[F].object),delete q[F];delete P[D]}}delete n[N.id]}function x(N){for(let U in n){let R=n[U];for(let P in R){let D=R[P];if(D[N.id]===void 0)continue;let q=D[N.id];for(let F in q)u(q[F].object),delete q[F];delete D[N.id]}}}function E(N){for(let U in n){let R=n[U],P=N.isInstancedMesh===!0?N.id:0,D=R[P];if(D!==void 0){for(let q in D){let F=D[q];for(let tt in F)u(F[tt].object),delete F[tt];delete D[q]}delete R[P],Object.keys(R).length===0&&delete n[U]}}}function L(){I(),a=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function B_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let d=0;d<u;d++)f+=h[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function z_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==$n&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==kn&&x!==Tn&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(oe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:y,maxSamples:M,samples:T}}function k_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){let d=c.length!==0||f||n!==0||s;return s=f,n=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){e=u(c,f,0)},this.setState=function(c,f,d){let p=c.clippingPlanes,_=c.clipIntersection,m=c.clipShadows,g=i.get(c);if(!s||p===null||p.length===0||r&&!m)r?u(null):h();else{let S=r?0:n,A=S*4,y=g.clippingState||null;l.value=y,y=u(p,f,A,d);for(let M=0;M!==A;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(c,f,d,p){let _=c!==null?c.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,y=d;A!==_;++A,y+=4)a.copy(c[A]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var rd=256,G_=3,V_=20,Ad=256,wd=16,H_=3,W_=new Z,X_=new re,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=W_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(X_));let m=new yr(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=c,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(rd,ka(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===cs?this._setSize(t.image.length===0?rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-G_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q_(),this._integrationMaterial=Y_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-H_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ad*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function q_(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ad}u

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
	`)}function Y_(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function $_(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V_}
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
	`)}function j_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ia||d===La)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Ha(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",h),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ia||d===La,_=d===Wi||d===cs;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let S=f.image;return p&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new wr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,d){return d===Ia?f.mapping=Wi:d===La&&(f.mapping=cs),f}function l(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function Z_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function c(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.count:m.count-1,A=m.count>=65535?pr:dr,y=new A(Math.ceil(S/3)*6,1),M=y.array;if(_!==null){let x=_.array;g=_.version;for(let E=0,L=0;E<S;E+=3){let I=x[E+0],N=x[E+1],U=x[E+2];M[L++]=I,M[L++]=N,M[L++]=N,M[L++]=U,M[L++]=U,M[L++]=I}}else{g=m.version;for(let x=0,E=0;x<S;x+=3){let L=x+0,I=x+1,N=x+2;M[E++]=L,M[E++]=I,M[E++]=I,M[E++]=N,M[E++]=N,M[E++]=L}}y.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&c(p)}else c(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:h,update:u,getWireframeAttribute:f,dispose:d}}function K_(i,t,e){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,f){i.drawElements(n,f,r,c*a),e.update(f,n,1)}function h(c,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,c*a,d),e.update(f,n,d))}function u(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,c,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Q_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,t,e){let n=new WeakMap,s=new He;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==c){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),_===!0&&(A=3);let y=o.attributes.position.count*A,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*M*4*c),x=new na(T,y,M,c);x.type=Tn,x.needsUpdate=!0;let E=A*4;for(let I=0;I<c;I++){let N=m[I],U=g[I],R=S[I],P=y*M*4*I;for(let D=0;D<N.count;D++){let q=D*E;d===!0&&(s.fromBufferAttribute(N,D),T[P+q+0]=s.x,T[P+q+1]=s.y,T[P+q+2]=s.z,T[P+q+3]=0),p===!0&&(s.fromBufferAttribute(U,D),T[P+q+4]=s.x,T[P+q+5]=s.y,T[P+q+6]=s.z,T[P+q+7]=0),_===!0&&(s.fromBufferAttribute(R,D),T[P+q+8]=s.x,T[P+q+9]=s.y,T[P+q+10]=s.z,T[P+q+11]=R.itemSize===4?s.w:1)}}f={count:c,texture:x,size:new Ft(y,M)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function e1(i,t,e,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,c=h.geometry,f=t.get(h,c);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var n1={[xh]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[Pa]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function i1(i,t,e,n,s,r){let a=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new Ge;u.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ge([0,2,0,0,2,0],2));let c=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(u,c),d=new Aa(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,S=null,A=[],y=!1,M=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let E=0;E<A.length;E++){let L=A[E];L.setSize&&L.setSize(T,x)}},this.setEffects=function(T){A=T,y=A.length>0&&A[0].isRenderPass===!0;let x=a.width,E=a.height;A.length>0&&o===null&&(o=new Xn(x,E,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Xn(x,E,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(I=>I.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Hi(x,E),r===!0&&(h.format=Ii,h.type=Is)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let I=0;I<A.length;I++){let N=A[I];N.setSize&&N.setSize(x,E),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(T,x){if(m||T.toneMapping===Pi&&A.length===0)return!1;if(S=x,x!==null){let E=x.width,L=x.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Pi,!0},this.hasRenderPass=function(){return y},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),E=(x-M)/1e3;M=x;let L=a,I=o;for(let N=0;N<A.length;N++){let U=A[N];U.enabled!==!1&&(U.render(T,I,L,E),U.needsSwap!==!1&&(L=I,I=I===o?l:o))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,c.defines={},we.getTransfer(p)===Be&&(c.defines.SRGB_TRANSFER="");let N=n1[_];N&&(c.defines[N]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(S),T.render(f,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),c.dispose()}}var Ed=new Sn,Rd=new Hi(1,1),Cd=new aa(1),Pd=new na,Id=new qo,Ld=new ra,ad=[],od=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function Rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ad[s];if(r===void 0&&(r=new Float32Array(s),ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=od[t];e===void 0&&(e=new Int32Array(t),od[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),dn(e,n)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),dn(e,n)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),dn(e,n)}}function u1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(Rd):r=Ed,e.setTexture2D(t||r,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(Cd):r=Ld,e.setTextureCube(t||r,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pd,s)}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return l1;case 35675:return c1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return _1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}function T1(i,t){i.uniform1fv(this.addr,t)}function A1(i,t){let e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function w1(i,t){let e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function E1(i,t){let e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function R1(i,t){let e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C1(i,t){let e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P1(i,t){let e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I1(i,t){i.uniform1iv(this.addr,t)}function L1(i,t){i.uniform2iv(this.addr,t)}function D1(i,t){i.uniform3iv(this.addr,t)}function N1(i,t){i.uniform4iv(this.addr,t)}function U1(i,t){i.uniform1uiv(this.addr,t)}function F1(i,t){i.uniform2uiv(this.addr,t)}function O1(i,t){i.uniform3uiv(this.addr,t)}function B1(i,t){i.uniform4uiv(this.addr,t)}function z1(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oc(Rd):a=Ed;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k1(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function G1(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oc(Cd):a=Ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function V1(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Pd,r[a])}function H1(i){switch(i){case 5126:return T1;case 35664:return A1;case 35665:return w1;case 35666:return E1;case 35674:return R1;case 35675:return C1;case 35676:return P1;case 5124:case 35670:return I1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return V1}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S1(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function ud(i,t){i.seq.push(t),i.map[t.id]=t}function W1(i,t,e){let n=i.name,s=n.length;for(Zh.lastIndex=0;;){let r=Zh.exec(n),a=Zh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){ud(e,h===void 0?new Qh(o,i,t):new tu(o,i,t));break}else{let c=e.map[o];c===void 0&&(c=new eu(o),ud(e,c)),e=c}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);W1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X1=37297,q1=0;function Y1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dd=new pe;function $1(i){we._getMatrix(dd,we.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y1(i.getShaderSource(t),o)}else return r}function j1(i,t){let e=$1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[xh]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[Mh]:"ACESFilmic",[Sh]:"AgX",[Pa]:"Neutral",[bh]:"Custom"};function J1(i,t){let e=Z1[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new Z;function K1(){we.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Va(i){return i!==""}function md(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(nx,ix)}function ix(i,t){let e=ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ax={[Es]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[cs]:"ENVMAP_MODE_REFRACTION"};function cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hx={[ml]:"ENVMAP_BLENDING_MULTIPLY",[Lf]:"ENVMAP_BLENDING_MIX",[Df]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hx[i.combine]||"ENVMAP_BLENDING_NONE"}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ox(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cx(e),c=ux(e),f=Q1(e),d=tx(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Va).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(_=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?ve.tonemapping_pars_fragment:"",e.toneMapping!==Pi?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=nu(a),a=md(a,e),a=gd(a,e),o=nu(o),o=md(o,e),o=gd(o,e),a=_d(a),o=_d(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+a,A=g+m+o,y=fd(s,s.VERTEX_SHADER,S),M=fd(s,s.FRAGMENT_SHADER,A);s.attachShader(p,y),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(M)||"",P=N.trim(),D=U.trim(),q=R.trim(),F=!0,tt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,M);else{let J=pd(s,y,"vertex"),et=pd(s,M,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+J+`
`+et)}else P!==""?oe("WebGLProgram: Program Info Log:",P):(D===""||q==="")&&(tt=!1);tt&&(I.diagnostics={runnable:F,programLog:P,vertexShader:{log:D,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(y),s.deleteShader(M),x=new Ar(s,p),E=ex(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,X1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=M,this}var dx=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function px(i){return i===hs||i===Oa||i===Ba}function mx(i,t,e,n,s,r){let a=new hr,o=new iu,l=new Set,h=[],u=new Map,c=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,L,I,N,U){let R=I.fog,P=N.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||D,q),tt=f[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&oe("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let et=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,lt=et!==void 0?et.length:0,ut=0;P.morphAttributes.position!==void 0&&(ut=1),P.morphAttributes.normal!==void 0&&(ut=2),P.morphAttributes.color!==void 0&&(ut=3);let Tt,dt,yt,It;if(tt){let ot=Di[tt];Tt=ot.vertexShader,dt=ot.fragmentShader}else{Tt=x.vertexShader,dt=x.fragmentShader;let ot=o.getVertexShaderStage(x),gt=o.getFragmentShaderStage(x);o.update(x,ot,gt),yt=ot.id,It=gt.id}let Nt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Zt=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,vt=!!x.map,$t=!!x.matcap,ce=!!F,te=ce&&F.isPMREMTexture===!0,be=!!x.aoMap,de=!!x.lightMap,Oe=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,ke=!!x.displacementMap,_e=!!x.emissiveMap,Ye=!!x.metalnessMap,Re=!!x.roughnessMap,Le=x.anisotropy>0,K=x.clearcoat>0,W=x.diffuseRoughness>0,Q=x.dispersion>0,ft=x.retroreflectivity>0,$=x.iridescence>0,B=x.sheen>0,Y=x.transmission>0,j=Le&&!!x.anisotropyMap,b=K&&!!x.clearcoatMap,v=K&&!!x.clearcoatNormalMap,C=K&&!!x.clearcoatRoughnessMap,z=W&&!!x.diffuseRoughnessMap,V=$&&!!x.iridescenceMap,it=$&&!!x.iridescenceThicknessMap,at=B&&!!x.sheenColorMap,st=B&&!!x.sheenRoughnessMap,ht=!!x.specularMap,St=!!x.specularColorMap,Lt=!!x.specularIntensityMap,G=Y&&!!x.transmissionMap,_t=Y&&!!x.thicknessMap,Et=!!x.gradientMap,Dt=!!x.alphaMap,zt=x.alphaTest>0,Ot=!!x.alphaHash,ne=!!x.extensions,At=Pi;x.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(At=i.toneMapping);let O=te?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,X={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:Tt,fragmentShader:dt,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:It,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&N.instanceColor!==null,instancingMorph:Zt&&N.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:vt,matcap:$t,envMap:ce,envMapMode:ce&&F.mapping,envMapPMREM:te,envMapMaxLod:te?O.length-1:null,envMapSize:te?O[0].width:null,aoMap:be,lightMap:de,bumpMap:Oe,normalMap:qt,displacementMap:ke,emissiveMap:_e,normalMapObjectSpace:qt&&x.normalMapType===Ff,normalMapTangentSpace:qt&&x.normalMapType===za,packedNormalMap:qt&&x.normalMapType===za&&px(x.normalMap.format),metalnessMap:Ye,roughnessMap:Re,anisotropy:Le,anisotropyMap:j,clearcoat:K,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:C,diffuseRoughness:W,diffuseRoughnessMap:z,dispersion:Q,retroreflection:ft,iridescence:$,iridescenceMap:V,iridescenceThicknessMap:it,sheen:B,sheenColorMap:at,sheenRoughnessMap:st,specularMap:ht,specularColorMap:St,specularIntensityMap:Lt,transmission:Y,transmissionMap:G,thicknessMap:_t,gradientMap:Et,opaque:x.transparent===!1&&x.blending===Sr&&x.alphaToCoverage===!1,alphaMap:Dt,alphaTest:zt,alphaHash:Ot,combine:x.combine,mapUv:vt&&d(x.map.channel),aoMapUv:be&&d(x.aoMap.channel),lightMapUv:de&&d(x.lightMap.channel),bumpMapUv:Oe&&d(x.bumpMap.channel),normalMapUv:qt&&d(x.normalMap.channel),displacementMapUv:ke&&d(x.displacementMap.channel),emissiveMapUv:_e&&d(x.emissiveMap.channel),metalnessMapUv:Ye&&d(x.metalnessMap.channel),roughnessMapUv:Re&&d(x.roughnessMap.channel),anisotropyMapUv:j&&d(x.anisotropyMap.channel),clearcoatMapUv:b&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:V&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:it&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:at&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:st&&d(x.sheenRoughnessMap.channel),specularMapUv:ht&&d(x.specularMap.channel),specularColorMapUv:St&&d(x.specularColorMap.channel),specularIntensityMapUv:Lt&&d(x.specularIntensityMap.channel),transmissionMapUv:G&&d(x.transmissionMap.channel),thicknessMapUv:_t&&d(x.thicknessMap.channel),alphaMapUv:Dt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(qt||Le),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(vt||Dt),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ut,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ot=>ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:vt&&x.map.isVideoTexture===!0&&we.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:_e&&x.emissiveMap.isVideoTexture===!0&&we.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qe,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return X.vertexUv1s=l.has(1),X.vertexUv2s=l.has(2),X.vertexUv3s=l.has(3),l.clear(),X}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let E=f[x.type],L;if(E){let I=Di[E];L=Qf.clone(I.uniforms)}else L=x.uniforms;return L}function A(x,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new fx(i,E,x,s),h.push(L),u.set(E,L)),L}function y(x){if(--x.usedTimes===0){let E=h.indexOf(x);h[E]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:A,releaseProgram:y,releaseShaderCache:M,programs:h,dispose:T}}function gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _x(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,m,g){let S=i[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=p,S.materialVariant=a(f),S.groupOrder=_,S.renderOrder=f.renderOrder,S.z=m,S.group=g),t++,S}function l(f,d,p,_,m,g,S){S.reversedDepth===!0&&(m=-m);let A=o(f,d,p,_,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function h(f,d,p,_,m,g){let S=o(f,d,p,_,m,g);p.transmission>0?n.unshift(S):p.transparent===!0?s.unshift(S):e.unshift(S)}function u(f,d){e.length>1&&e.sort(f||_x),n.length>1&&n.sort(d||vd),s.length>1&&s.sort(d||vd)}function c(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:c,sort:u}}function xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yd,i.set(n,[a])):s>=r.length?(a=new yd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new re};break;case"SpotLight":e={position:new Z,direction:new Z,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sx(i){let t=new vx,e=yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new Ie,a=new Ie;function o(h){let u=0,c=0,f=0,d=0,p=0,_=0,m=0,g=0,S=0,A=0,y=0,M=0,T=0,x=0,E=0,L=0;h.sort(bx);for(let N=0,U=h.length;N<U;N++){let R=h[N],P=R.color,D=R.intensity,q=R.distance,F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===hs?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=P.r*D,c+=P.g*D,f+=P.b*D;else if(R.isSunLight){let tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[p]=et,n.sunShadowMap[p]=F;let lt=J.getViewportCount();for(let ut=0;ut<lt;ut++)n.sunShadowMatrix[_+ut]=J.getMatrix(ut),n.sunShadowCascade[_+ut]=J._cascadeData[ut];_+=lt,p++}n.sun[d]=tt,d++}else if(R.isDirectionalLight){let tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=tt,m++}else if(R.isSpotLight){let tt=t.get(R);tt.position.setFromMatrixPosition(R.matrixWorld),tt.color.copy(P).multiplyScalar(D),tt.distance=q,tt.coneCos=Math.cos(R.angle),tt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),tt.decay=R.decay,n.spot[S]=tt;let J=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,J.updateMatrices(R),R.castShadow&&L++),n.spotLightMatrix[S]=J.matrix,R.castShadow){let et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,n.spotShadow[S]=et,n.spotShadowMap[S]=F,x++}S++}else if(R.isRectAreaLight){let tt=t.get(R);tt.color.copy(P).multiplyScalar(D),tt.halfWidth.set(R.width*.5,0,0),tt.halfHeight.set(0,R.height*.5,0),n.rectArea[A]=tt,A++}else if(R.isPointLight){let tt=t.get(R);if(tt.color.copy(R.color).multiplyScalar(R.intensity),tt.distance=R.distance,tt.decay=R.decay,R.castShadow){let J=R.shadow,et=e.get(R);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=tt,g++}else if(R.isHemisphereLight){let tt=t.get(R);tt.skyColor.copy(R.color).multiplyScalar(D),tt.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[y]=tt,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==S||I.rectAreaLength!==A||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==M||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=S,n.rectArea.length=A,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=S,I.rectAreaLength=A,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=M,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=E,n.version=Mx++)}function l(h,u){let c=0,f=0,d=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let S=0,A=h.length;S<A;S++){let y=h[S];if(y.isSunLight){let M=n.sun[c];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),c++}else if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Md(i){let t=new Sx(i),e=[],n=[],s=[];function r(c){u.camera=c,e.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):e.push(c)}function o(c){n.push(c)}function l(){t.setup(e),s.sort((c,f)=>c.priority-f.priority||c.id-f.id)}function h(c){t.setupView(e,c)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Tx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Md(i),t.set(s,[o])):r>=a.length?(o=new Md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ex=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],Rx=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],bd=new Ie,Ga=new Z,Jh=new Z;function Cx(i,t,e){let n=new Ci,s=new Ft,r=new Ft,a=new He,o=new el,l=new nl,h={},u=e.maxTextureSize,c={[ls]:un,[un]:ls,[qe]:qe},f=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Ax,fragmentShader:wx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let g=this.type;this.render=function(T,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===df&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Rs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=T.length;P<D;P++){let q=T[P],F=q.shadow;if(F===void 0){oe("WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let tt=F.getFrameExtents();s.multiply(tt),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/tt.x),s.x=r.x*tt.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/tt.y),s.y=r.y*tt.y,F.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=J,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===br){if(q.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Xn(s.x,s.y,{format:hs,type:fi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),F.map.texture.name=q.name+".shadowMap",F.map.depthTexture=new Hi(s.x,s.y,Tn),F.map.depthTexture.name=q.name+".shadowMapDepth",F.map.depthTexture.format=Si,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=en,F.map.depthTexture.magFilter=en}else q.isPointLight?(F.map=new Ha(s.x),F.map.depthTexture=new aa(s.x,ui)):(F.map=new Xn(s.x,s.y),F.map.depthTexture=new Hi(s.x,s.y,ui)),F.map.depthTexture.name=q.name+".shadowMap",F.map.depthTexture.format=Si,this.type===Es?(F.map.depthTexture.compareFunction=J?Dh:Lh,F.map.depthTexture.minFilter=Un,F.map.depthTexture.magFilter=Un):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=en,F.map.depthTexture.magFilter=en);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let et=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();q.isPointLight!==!0&&F.updateMatrices(q,E);let lt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:E.layers;for(let ut=0;ut<et;ut++){let Tt=F.getCamera(ut);if(q.isPointLight){let dt=F.camera,yt=F.matrix,It=q.distance||dt.far;It!==dt.far&&(dt.far=It,dt.updateProjectionMatrix()),Ga.setFromMatrixPosition(q.matrixWorld),dt.position.copy(Ga),Jh.copy(dt.position),Jh.add(Ex[ut]),dt.up.copy(Rx[ut]),dt.lookAt(Jh),dt.updateMatrixWorld(),yt.makeTranslation(-Ga.x,-Ga.y,-Ga.z),bd.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),F._frustum.setFromProjectionMatrix(bd,dt.coordinateSystem,dt.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(F.map),i.clear());let dt=F.getViewport(ut);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),U.viewport(a)}n=F.getFrustum(ut),y(x,E,Tt,q,lt,this.type)}F.isPointLightShadow!==!0&&this.type===br&&S(F,E),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,I,N)};function S(T,x){let E=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Xn(s.x,s.y,{format:hs,type:fi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,E,d,_,null)}function A(T,x,E,L){let I=null,N=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)I=N;else if(I=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=I.uuid,R=x.uuid,P=h[U];P===void 0&&(P={},h[U]=P);let D=P[R];D===void 0&&(D=I.clone(),P[R]=D,x.addEventListener("dispose",M)),I=D}if(I.visible=x.visible,I.wireframe=x.wireframe,L===br?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:c[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=E}return I}function y(T,x,E,L,I,N){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===br)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let P=t.update(T),D=T.material;if(Array.isArray(D)){let q=P.groups;for(let F=0,tt=q.length;F<tt;F++){let J=q[F],et=D[J.materialIndex];if(et&&et.visible){let lt=A(T,et,L,N);T.onBeforeShadow(i,T,x,E,P,lt,J),i.renderBufferDirect(E,null,P,lt,T,J),T.onAfterShadow(i,T,x,E,P,lt,J)}}}else if(D.visible){let q=A(T,D,L,N);T.onBeforeShadow(i,T,x,E,P,q,null),i.renderBufferDirect(E,null,P,q,T,null),T.onAfterShadow(i,T,x,E,P,q,null)}}let R=T.children;for(let P=0,D=R.length;P<D;P++)y(R[P],x,E,L,I,N)}function M(T){T.target.removeEventListener("dispose",M);for(let E in h){let L=h[E],I=T.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function Px(i,t){function e(){let G=!1,_t=new He,Et=null,Dt=new He(0,0,0,0);return{setMask:function(zt){Et!==zt&&!G&&(i.colorMask(zt,zt,zt,zt),Et=zt)},setLocked:function(zt){G=zt},setClear:function(zt,Ot,ne,At,O){O===!0&&(zt*=At,Ot*=At,ne*=At),_t.set(zt,Ot,ne,At),Dt.equals(_t)===!1&&(i.clearColor(zt,Ot,ne,At),Dt.copy(_t))},reset:function(){G=!1,Et=null,Dt.set(-1,0,0,0)}}}function n(){let G=!1,_t=!1,Et=null,Dt=null,zt=null;return{setReversed:function(Ot){if(_t!==Ot){let ne=t.get("EXT_clip_control");Ot?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),_t=Ot;let At=zt;zt=null,this.setClear(At)}},getReversed:function(){return _t},setTest:function(Ot){Ot?Rt(i.DEPTH_TEST):Zt(i.DEPTH_TEST)},setMask:function(Ot){Et!==Ot&&!G&&(i.depthMask(Ot),Et=Ot)},setFunc:function(Ot){if(_t&&(Ot=qf[Ot]),Dt!==Ot){switch(Ot){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=Ot}},setLocked:function(Ot){G=Ot},setClear:function(Ot){zt!==Ot&&(zt=Ot,_t&&(Ot=1-Ot),i.clearDepth(Ot))},reset:function(){G=!1,Et=null,Dt=null,zt=null,_t=!1}}}function s(){let G=!1,_t=null,Et=null,Dt=null,zt=null,Ot=null,ne=null,At=null,O=null;return{setTest:function(X){G||(X?Rt(i.STENCIL_TEST):Zt(i.STENCIL_TEST))},setMask:function(X){_t!==X&&!G&&(i.stencilMask(X),_t=X)},setFunc:function(X,ot,gt){(Et!==X||Dt!==ot||zt!==gt)&&(i.stencilFunc(X,ot,gt),Et=X,Dt=ot,zt=gt)},setOp:function(X,ot,gt){(Ot!==X||ne!==ot||At!==gt)&&(i.stencilOp(X,ot,gt),Ot=X,ne=ot,At=gt)},setLocked:function(X){G=X},setClear:function(X){O!==X&&(i.clearStencil(X),O=X)},reset:function(){G=!1,_t=null,Et=null,Dt=null,zt=null,Ot=null,ne=null,At=null,O=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,u={},c={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,S=null,A=null,y=null,M=null,T=null,x=null,E=new re(0,0,0),L=0,I=!1,N=null,U=null,R=null,P=null,D=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,tt=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(J)[1]),F=tt>=1):J.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),F=tt>=2);let et=null,lt={},ut=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),dt=new He().fromArray(ut),yt=new He().fromArray(Tt);function It(G,_t,Et,Dt){let zt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(G,Ot),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<Et;ne++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(_t+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ot}let Nt={};Nt[i.TEXTURE_2D]=It(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=It(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=It(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=It(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Rt(i.DEPTH_TEST),a.setFunc(rr),qt(!1),ke(fh),Rt(i.CULL_FACE),de(Rs);function Rt(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Zt(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function le(G,_t){return G===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===_t&&f[i.READ_FRAMEBUFFER]===_t?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_t),f[i.DRAW_FRAMEBUFFER]=_t,f[i.READ_FRAMEBUFFER]=_t,!0):f[G]===_t?!1:(i.bindFramebuffer(G,_t),f[G]=_t,!0)}function vt(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),f[G]||null}function $t(G,_t){let Et=p,Dt=!1;if(G){Et=d.get(_t),Et===void 0&&(Et=[],d.set(_t,Et));let zt=G.textures;if(Et.length!==zt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,ne=zt.length;Ot<ne;Ot++)Et[Ot]=i.COLOR_ATTACHMENT0+Ot;Et.length=zt.length,Dt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(Et)}function ce(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let te={[Cs]:i.FUNC_ADD,[mf]:i.FUNC_SUBTRACT,[gf]:i.FUNC_REVERSE_SUBTRACT};te[_f]=i.MIN,te[xf]=i.MAX;let be={[vf]:i.ZERO,[yf]:i.ONE,[Mf]:i.SRC_COLOR,[gh]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Sf]:i.DST_ALPHA,[bf]:i.ONE_MINUS_SRC_COLOR,[_h]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[Cf]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[If]:i.ONE_MINUS_CONSTANT_ALPHA};function de(G,_t,Et,Dt,zt,Ot,ne,At,O,X){if(G===Rs){m===!0&&(Zt(i.BLEND),m=!1);return}if(m===!1&&(Rt(i.BLEND),m=!0),G!==pf){if(G!==g||X!==I){if((S!==Cs||M!==Cs)&&(i.blendEquation(i.FUNC_ADD),S=Cs,M=Cs),X)switch(G){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",G);break}else switch(G){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ph:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",G);break}A=null,y=null,T=null,x=null,E.set(0,0,0),L=0,g=G,I=X}return}zt=zt||_t,Ot=Ot||Et,ne=ne||Dt,(_t!==S||zt!==M)&&(i.blendEquationSeparate(te[_t],te[zt]),S=_t,M=zt),(Et!==A||Dt!==y||Ot!==T||ne!==x)&&(i.blendFuncSeparate(be[Et],be[Dt],be[Ot],be[ne]),A=Et,y=Dt,T=Ot,x=ne),(At.equals(E)===!1||O!==L)&&(i.blendColor(At.r,At.g,At.b,O),E.copy(At),L=O),g=G,I=!1}function Oe(G,_t){G.side===qe?Zt(i.CULL_FACE):Rt(i.CULL_FACE);let Et=G.side===un;_t&&(Et=!Et),qt(Et),G.blending===Sr&&G.transparent===!1?de(Rs):de(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Dt=G.stencilWrite;o.setTest(Dt),Dt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ye(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Rt(i.SAMPLE_ALPHA_TO_COVERAGE):Zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(G){N!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),N=G)}function ke(G){G!==uf?(Rt(i.CULL_FACE),G!==U&&(G===fh?i.cullFace(i.BACK):G===ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Zt(i.CULL_FACE),U=G}function _e(G){G!==R&&(F&&i.lineWidth(G),R=G)}function Ye(G,_t,Et){G?(Rt(i.POLYGON_OFFSET_FILL),(P!==_t||D!==Et)&&(P=_t,D=Et,a.getReversed()&&(_t=-_t,Et=-Et),i.polygonOffset(_t,Et))):Zt(i.POLYGON_OFFSET_FILL)}function Re(G){G?Rt(i.SCISSOR_TEST):Zt(i.SCISSOR_TEST)}function Le(G){G===void 0&&(G=i.TEXTURE0+q-1),et!==G&&(i.activeTexture(G),et=G)}function K(G,_t,Et){Et===void 0&&(et===null?Et=i.TEXTURE0+q-1:Et=et);let Dt=lt[Et];Dt===void 0&&(Dt={type:void 0,texture:void 0},lt[Et]=Dt),(Dt.type!==G||Dt.texture!==_t)&&(et!==Et&&(i.activeTexture(Et),et=Et),i.bindTexture(G,_t||Nt[G]),Dt.type=G,Dt.texture=_t)}function W(){let G=lt[et];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function $(){try{i.texSubImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function B(){try{i.texSubImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function b(){try{i.texStorage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function v(){try{i.texStorage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function C(){try{i.texImage2D(...arguments)}catch(G){ae("WebGLState:",G)}}function z(){try{i.texImage3D(...arguments)}catch(G){ae("WebGLState:",G)}}function V(G){return c[G]!==void 0?c[G]:i.getParameter(G)}function it(G,_t){c[G]!==_t&&(i.pixelStorei(G,_t),c[G]=_t)}function at(G){dt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),dt.copy(G))}function st(G){yt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),yt.copy(G))}function ht(G,_t){let Et=h.get(_t);Et===void 0&&(Et=new WeakMap,h.set(_t,Et));let Dt=Et.get(G);Dt===void 0&&(Dt=i.getUniformBlockIndex(_t,G.name),i.uniformBlockBinding(_t,Dt,Dt),Et.set(G,Dt))}function St(G,_t,Et){let zt=h.get(_t).get(G);l[zt]!==Et&&(i.bindBufferBase(i.UNIFORM_BUFFER,zt,Et),l[zt]=Et)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},c={},et=null,lt={},f={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,S=null,A=null,y=null,M=null,T=null,x=null,E=new re(0,0,0),L=0,I=!1,N=null,U=null,R=null,P=null,D=null,dt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Rt,disable:Zt,bindFramebuffer:le,getBoundFramebuffer:vt,drawBuffers:$t,useProgram:ce,setBlending:de,setMaterial:Oe,setFlipSided:qt,setCullFace:ke,setLineWidth:_e,setPolygonOffset:Ye,setScissorTest:Re,activeTexture:Le,bindTexture:K,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:ft,texImage2D:C,texImage3D:z,pixelStorei:it,getParameter:V,updateUBOMapping:ht,uniformBlockBinding:St,texStorage2D:b,texStorage3D:v,texSubImage2D:$,texSubImage3D:B,compressedTexSubImage2D:Y,compressedTexSubImage3D:j,scissor:at,viewport:st,reset:Lt}}function Ix(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ft,u=new WeakMap,c=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(b=>p.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,v){return m?new OffscreenCanvas(b,v):ta("canvas")}function S(b,v,C){let z=1,V=j(b);if((V.width>C||V.height>C)&&(z=C/Math.max(V.width,V.height)),z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let it=Math.floor(z*V.width),at=Math.floor(z*V.height);f===void 0&&(f=g(it,at));let st=v?g(it,at):f;return st.width=it,st.height=at,st.getContext("2d").drawImage(b,0,0,it,at),oe("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+it+"x"+at+")."),st}else return"data"in b&&oe("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),b;return b}function A(b){return b.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function y(b){i.generateMipmap(b)}function M(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,v,C,z,V,it=!1){if(b!==null){if(i[b]!==void 0)return i[b];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let at;z&&(at=t.get("EXT_texture_norm16"),at||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=v;if(v===i.RED&&(C===i.FLOAT&&(st=i.R32F),C===i.HALF_FLOAT&&(st=i.R16F),C===i.UNSIGNED_BYTE&&(st=i.R8),C===i.UNSIGNED_SHORT&&at&&(st=at.R16_EXT),C===i.SHORT&&at&&(st=at.R16_SNORM_EXT)),v===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(st=i.R8UI),C===i.UNSIGNED_SHORT&&(st=i.R16UI),C===i.UNSIGNED_INT&&(st=i.R32UI),C===i.BYTE&&(st=i.R8I),C===i.SHORT&&(st=i.R16I),C===i.INT&&(st=i.R32I)),v===i.RG&&(C===i.FLOAT&&(st=i.RG32F),C===i.HALF_FLOAT&&(st=i.RG16F),C===i.UNSIGNED_BYTE&&(st=i.RG8),C===i.UNSIGNED_SHORT&&at&&(st=at.RG16_EXT),C===i.SHORT&&at&&(st=at.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(st=i.RG8UI),C===i.UNSIGNED_SHORT&&(st=i.RG16UI),C===i.UNSIGNED_INT&&(st=i.RG32UI),C===i.BYTE&&(st=i.RG8I),C===i.SHORT&&(st=i.RG16I),C===i.INT&&(st=i.RG32I)),v===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(st=i.RGB8UI),C===i.UNSIGNED_SHORT&&(st=i.RGB16UI),C===i.UNSIGNED_INT&&(st=i.RGB32UI),C===i.BYTE&&(st=i.RGB8I),C===i.SHORT&&(st=i.RGB16I),C===i.INT&&(st=i.RGB32I)),v===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),C===i.UNSIGNED_INT&&(st=i.RGBA32UI),C===i.BYTE&&(st=i.RGBA8I),C===i.SHORT&&(st=i.RGBA16I),C===i.INT&&(st=i.RGBA32I)),v===i.RGB&&(C===i.UNSIGNED_SHORT&&at&&(st=at.RGB16_EXT),C===i.SHORT&&at&&(st=at.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),v===i.RGBA){let ht=it?Qr:we.getTransfer(V);C===i.FLOAT&&(st=i.RGBA32F),C===i.HALF_FLOAT&&(st=i.RGBA16F),C===i.UNSIGNED_BYTE&&(st=ht===Be?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&at&&(st=at.RGBA16_EXT),C===i.SHORT&&at&&(st=at.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(b,v){let C;return b?v===null||v===ui||v===Is?C=i.DEPTH24_STENCIL8:v===Tn?C=i.DEPTH32F_STENCIL8:v===Tr&&(C=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===Is?C=i.DEPTH_COMPONENT24:v===Tn?C=i.DEPTH_COMPONENT32F:v===Tr&&(C=i.DEPTH_COMPONENT16),C}function E(b,v){return A(b)===!0||b.isFramebufferTexture&&b.minFilter!==en&&b.minFilter!==Un?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function L(b){let v=new WeakRef(b);n.get(b).__ref=v,p.add(v),_.register(b,v,v)}function I(b){let v=n.get(b).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function N(b){R(b.target)}function U(b){P(b.target)}function R(b){b.removeEventListener("dispose",N),I(b),q(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&c.delete(b)}function P(b){b.removeEventListener("dispose",U),I(b),tt(b)}function D(){for(let b of p){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):R(v))}p.clear(),c.clear()}function q(b){let v=n.get(b);if(v.__webglInit===void 0)return;let C=b.source,z=d.get(C);if(z){let V=z[v.__cacheKey];V.usedTimes--,V.usedTimes===0&&F(b),Object.keys(z).length===0&&d.delete(C)}n.remove(b)}function F(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let C=b.source,z=d.get(C);delete z[v.__cacheKey],a.memory.textures--}function tt(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let C=b.depthTexture;if(C&&C.renderTarget===b&&R(C),b.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let it=0;it<v.__webglFramebuffer[V].length;it++)i.deleteFramebuffer(v.__webglFramebuffer[V][it]);else i.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)i.deleteFramebuffer(v.__webglFramebuffer[V]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=b.textures;for(let V=0,it=z.length;V<it;V++){let at=n.get(z[V]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(z[V])}n.remove(b)}let J=0;function et(){J=0}function lt(){return J}function ut(b){J=b}function Tt(){let b=J;return b>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,b}function dt(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function yt(b,v){let C=n.get(b);if(b.isVideoTexture&&B(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&C.__version!==b.version){let z=b.image;if(z===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{de(C,b,v);return}}else b.isExternalTexture&&(C.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+v)}function It(b,v){let C=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&C.__version!==b.version){de(C,b,v);return}else b.isExternalTexture&&(C.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+v)}function Nt(b,v){let C=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&C.__version!==b.version){de(C,b,v);return}e.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+v)}function Rt(b,v){let C=n.get(b);if(b.version>0&&C.__version!==b.version){Oe(C,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+v)}let Zt={[bi]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},le={[en]:i.NEAREST,[gl]:i.NEAREST_MIPMAP_NEAREST,[Ah]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Nf]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},vt={[Bf]:i.NEVER,[Nh]:i.ALWAYS,[zf]:i.LESS,[Lh]:i.LEQUAL,[kf]:i.EQUAL,[Dh]:i.GEQUAL,[Gf]:i.GREATER,[Vf]:i.NOTEQUAL};function $t(b,v){let C=v.magFilter,z=v.minFilter;if(v.type===Tn&&v.format!==Si&&v.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((C!==en||z!==en&&z!==gl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=en,z=z!==en&&z!==Un&&v.mipmaps.length>0?gl:en),i.texParameteri(b,i.TEXTURE_WRAP_S,Zt[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Zt[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Zt[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,le[C]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,le[z]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Ah&&v.minFilter!==Ps||v.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ce(b,v){let C=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",N),L(v));let z=v.source,V=d.get(z);V===void 0&&(V={},d.set(z,V));let it=dt(v);if(it!==b.__cacheKey){V[it]===void 0&&(V[it]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,C=!0),V[it].usedTimes++;let at=V[b.__cacheKey];at!==void 0&&(V[b.__cacheKey].usedTimes--,at.usedTimes===0&&F(v)),b.__cacheKey=it,b.__webglTexture=V[it].texture}return C}function te(b,v,C){return Math.floor(Math.floor(b/C)/v)}function be(b,v,C,z){let it=b.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,C,z,v.data);else{it.sort((Lt,G)=>Lt.start-G.start);let at=0;for(let Lt=1;Lt<it.length;Lt++){let G=it[at],_t=it[Lt],Et=G.start+G.count,Dt=te(_t.start,v.width,4),zt=te(G.start,v.width,4);_t.start<=Et+1&&Dt===zt&&te(_t.start+_t.count-1,v.width,4)===Dt?G.count=Math.max(G.count,_t.start+_t.count-G.start):(++at,it[at]=_t)}it.length=at+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Lt=0,G=it.length;Lt<G;Lt++){let _t=it[Lt],Et=Math.floor(_t.start/4),Dt=Math.ceil(_t.count/4),zt=Et%v.width,Ot=Math.floor(Et/v.width),ne=Dt,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(i.TEXTURE_2D,0,zt,Ot,ne,At,C,z,v.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function de(b,v,C){let z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=i.TEXTURE_3D);let V=ce(b,v),it=v.source;e.bindTexture(z,b.__webglTexture,i.TEXTURE0+C);let at=n.get(it);if(it.version!==at.__version||V===!0){if(e.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let At=we.getPrimaries(we.workingColorSpace),O=v.colorSpace===Xi?null:we.getPrimaries(v.colorSpace),X=v.colorSpace===Xi||At===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ht=S(v.image,!1,s.maxTextureSize);ht=Y(v,ht);let St=r.convert(v.format,v.colorSpace),Lt=r.convert(v.type),G=T(v.internalFormat,St,Lt,v.normalized,v.colorSpace,v.isVideoTexture);$t(z,v);let _t,Et=v.mipmaps,Dt=v.isVideoTexture!==!0,zt=at.__version===void 0||V===!0,Ot=it.dataReady,ne=E(v,ht);if(v.isDepthTexture)G=x(v.format===Ii,v.type),zt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,G,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,G,ht.width,ht.height,0,St,Lt,null));else if(v.isDataTexture)if(Et.length>0){Dt&&zt&&e.texStorage2D(i.TEXTURE_2D,ne,G,Et[0].width,Et[0].height);for(let At=0,O=Et.length;At<O;At++)_t=Et[At],Dt?Ot&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,_t.width,_t.height,St,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,At,G,_t.width,_t.height,0,St,Lt,_t.data);v.generateMipmaps=!1}else Dt?(zt&&e.texStorage2D(i.TEXTURE_2D,ne,G,ht.width,ht.height),Ot&&be(v,ht,St,Lt)):e.texImage2D(i.TEXTURE_2D,0,G,ht.width,ht.height,0,St,Lt,ht.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Dt&&zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,G,Et[0].width,Et[0].height,ht.depth);for(let At=0,O=Et.length;At<O;At++)if(_t=Et[At],v.format!==$n)if(St!==null)if(Dt){if(Ot)if(v.layerUpdates.size>0){let X=Wh(_t.width,_t.height,v.format,v.type);for(let ot of v.layerUpdates){let gt=_t.data.subarray(ot*X/_t.data.BYTES_PER_ELEMENT,(ot+1)*X/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,ot,_t.width,_t.height,1,St,gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,_t.width,_t.height,ht.depth,St,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,G,_t.width,_t.height,ht.depth,0,_t.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,_t.width,_t.height,ht.depth,St,Lt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,G,_t.width,_t.height,ht.depth,0,St,Lt,_t.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Dt&&zt&&e.texStorage2D(i.TEXTURE_2D,ne,G,Et[0].width,Et[0].height);for(let At=0,O=Et.length;At<O;At++)_t=Et[At],v.format!==$n?St!==null?Dt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,_t.width,_t.height,St,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,At,G,_t.width,_t.height,0,_t.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Ot&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,_t.width,_t.height,St,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,At,G,_t.width,_t.height,0,St,Lt,_t.data)}else if(v.isDataArrayTexture)if(Dt){if(zt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,G,ht.width,ht.height,ht.depth),Ot)if(v.layerUpdates.size>0){let At=Wh(ht.width,ht.height,v.format,v.type);for(let O of v.layerUpdates){let X=ht.data.subarray(O*At/ht.data.BYTES_PER_ELEMENT,(O+1)*At/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,ht.width,ht.height,1,St,Lt,X)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,St,Lt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ht.width,ht.height,ht.depth,0,St,Lt,ht.data);else if(v.isData3DTexture)Dt?(zt&&e.texStorage3D(i.TEXTURE_3D,ne,G,ht.width,ht.height,ht.depth),Ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,St,Lt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,G,ht.width,ht.height,ht.depth,0,St,Lt,ht.data);else if(v.isFramebufferTexture){if(zt)if(Dt)e.texStorage2D(i.TEXTURE_2D,ne,G,ht.width,ht.height);else{let At=ht.width,O=ht.height;for(let X=0;X<ne;X++)e.texImage2D(i.TEXTURE_2D,X,G,At,O,0,St,Lt,null),At>>=1,O>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let At=i.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==At){At.appendChild(ht),c.add(v),At.onpaint=gt=>{let wt=gt.changedElements;for(let kt of c)wt.includes(kt.image)&&(kt.needsUpdate=!0)},At.requestPaint();return}let O;try{O=At.getElementImageDefaultSize(ht)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;At.requestPaint();return}let X=Math.ceil(O.width),ot=Math.ceil(O.height);if(X===0||ot===0)return;(zt||b.__width!==X||b.__height!==ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,X,ot,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=X,b.__height=ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:X,height:ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Dt&&zt){let At=j(Et[0]);e.texStorage2D(i.TEXTURE_2D,ne,G,At.width,At.height)}for(let At=0,O=Et.length;At<O;At++)_t=Et[At],Dt?Ot&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,St,Lt,_t):e.texImage2D(i.TEXTURE_2D,At,G,St,Lt,_t);v.generateMipmaps=!1}else if(Dt){if(zt){let At=j(ht);e.texStorage2D(i.TEXTURE_2D,ne,G,At.width,At.height)}Ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Lt,ht)}else e.texImage2D(i.TEXTURE_2D,0,G,St,Lt,ht);A(v)&&v.mipmapsAutoUpdate===!0&&y(z),at.__version=it.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Oe(b,v,C){if(v.image.length!==6)return;let z=ce(b,v),V=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+C);let it=n.get(V);if(V.version!==it.__version||z===!0){e.activeTexture(i.TEXTURE0+C);let at=we.getPrimaries(we.workingColorSpace),st=v.colorSpace===Xi?null:we.getPrimaries(v.colorSpace),ht=v.colorSpace===Xi||at===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let St=v.isCompressedTexture||v.image[0].isCompressedTexture,Lt=v.image[0]&&v.image[0].isDataTexture,G=[];for(let ot=0;ot<6;ot++)!St&&!Lt?G[ot]=S(v.image[ot],!0,s.maxCubemapSize):G[ot]=Lt?v.image[ot].image:v.image[ot],G[ot]=Y(v,G[ot]);let _t=G[0],Et=r.convert(v.format,v.colorSpace),Dt=r.convert(v.type),zt=T(v.internalFormat,Et,Dt,v.normalized,v.colorSpace),Ot=v.isVideoTexture!==!0,ne=it.__version===void 0||z===!0,At=V.dataReady,O=E(v,_t);$t(i.TEXTURE_CUBE_MAP,v);let X;if(v.isDepthTexture){if(zt=x(v.format===Ii,v.type),ne)if(Ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,zt,_t.width,_t.height);else for(let ot=0;ot<6;ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,_t.width,_t.height,0,Et,Dt,null)}else if(St){Ot&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,O,zt,_t.width,_t.height);for(let ot=0;ot<6;ot++){X=G[ot].mipmaps;for(let gt=0;gt<X.length;gt++){let wt=X[gt];v.format!==$n?Et!==null?Ot?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt,0,0,wt.width,wt.height,Et,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt,zt,wt.width,wt.height,0,wt.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt,0,0,wt.width,wt.height,Et,Dt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt,zt,wt.width,wt.height,0,Et,Dt,wt.data)}}}else{if(X=v.mipmaps,Ot&&ne){X.length>0&&O++;let ot=j(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,O,zt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Lt){Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,G[ot].width,G[ot].height,Et,Dt,G[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,G[ot].width,G[ot].height,0,Et,Dt,G[ot].data);for(let gt=0;gt<X.length;gt++){let kt=X[gt].image[ot].image;Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt+1,0,0,kt.width,kt.height,Et,Dt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt+1,zt,kt.width,kt.height,0,Et,Dt,kt.data)}}else{Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et,Dt,G[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,zt,Et,Dt,G[ot]);for(let gt=0;gt<X.length;gt++){let wt=X[gt];Ot?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt+1,0,0,Et,Dt,wt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,gt+1,zt,Et,Dt,wt.image[ot])}}}A(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),it.__version=V.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function qt(b,v,C,z,V,it){let at=r.convert(C.format,C.colorSpace),st=r.convert(C.type),ht=T(C.internalFormat,at,st,C.normalized,C.colorSpace),St=n.get(v),Lt=n.get(C);if(Lt.__renderTarget=v,!St.__hasExternalTextures){let G=Math.max(1,v.width>>it),_t=Math.max(1,v.height>>it);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,it,ht,G,_t,v.depth,0,at,st,null):e.texImage2D(V,it,ht,G,_t,0,at,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),$(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,V,Lt.__webglTexture,0,ft(v)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,V,Lt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(b,v,C){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let z=v.depthTexture,V=z&&z.isDepthTexture?z.type:null,it=x(v.stencilBuffer,V),at=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(v),it,v.width,v.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(v),it,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,it,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,b)}else{let z=v.textures;for(let V=0;V<z.length;V++){let it=z[V],at=r.convert(it.format,it.colorSpace),st=r.convert(it.type),ht=T(it.internalFormat,at,st,it.normalized,it.colorSpace);$(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(v),ht,v.width,v.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(v),ht,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ht,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(b,v,C){let z=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=n.get(v.depthTexture);V.__renderTarget=v;let it=z?v.depthTexture.image[0]:v.depthTexture.image;(!V.__webglTexture||it.width!==v.width||it.height!==v.height)&&(it.width=v.width,it.height=v.height,v.depthTexture.needsUpdate=!0),z?Rt(v.depthTexture,0):yt(v.depthTexture,0);let at=V.__webglTexture,st=ft(v),ht=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,St=v.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Si)$(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ht,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,ht,at,0);else if(v.depthTexture.format===Ii)$(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ht,at,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,St,ht,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(b){let v=n.get(b),C=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let z=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),z){let V=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,z.removeEventListener("dispose",V)};z.addEventListener("dispose",V),v.__depthDisposeCallback=V}v.__boundDepthTexture=z}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(C)for(let z=0;z<6;z++)_e(v.__webglFramebuffer[z],b,z);else b.texture.mipmaps.length>0?_e(v.__webglFramebuffer[0],b,0):_e(v.__webglFramebuffer,b,0);else if(C){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]===void 0)v.__webglDepthbuffer[z]=i.createRenderbuffer(),ke(v.__webglDepthbuffer[z],b,!1);else{let V=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,it)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ke(v.__webglDepthbuffer,b,!1);else{let V=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(b,v,C){let z=n.get(b);v!==void 0&&qt(z.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Ye(b)}function Le(b){let v=b.texture,C=n.get(b),z=n.get(v);b.addEventListener("dispose",U),L(b);let V=b.textures,it=b.isWebGLCubeRenderTarget===!0,at=V.length>1;if(at||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=v.version,a.memory.textures++),it){C.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps.length>0){C.__webglFramebuffer[st]=[];for(let ht=0;ht<v.mipmaps.length;ht++)C.__webglFramebuffer[st][ht]=i.createFramebuffer()}else C.__webglFramebuffer[st]=i.createFramebuffer()}else{if(v.mipmaps.length>0){C.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)C.__webglFramebuffer[st]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(at)for(let st=0,ht=V.length;st<ht;st++){let St=n.get(V[st]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&$(b)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let st=0;st<V.length;st++){let ht=V[st];C.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[st]);let St=r.convert(ht.format,ht.colorSpace),Lt=r.convert(ht.type),G=T(ht.internalFormat,St,Lt,ht.normalized,ht.colorSpace,b.isXRRenderTarget===!0),_t=ft(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,G,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,C.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(C.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),$t(i.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)qt(C.__webglFramebuffer[st][ht],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht);else qt(C.__webglFramebuffer[st],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);A(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(at){for(let st=0,ht=V.length;st<ht;st++){let St=V[st],Lt=n.get(St),G=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(G=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,Lt.__webglTexture),$t(G,St),qt(C.__webglFramebuffer,b,St,i.COLOR_ATTACHMENT0+st,G,0),A(St)&&y(G)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(st=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,z.__webglTexture),$t(st,v),v.mipmaps.length>0)for(let ht=0;ht<v.mipmaps.length;ht++)qt(C.__webglFramebuffer[ht],b,v,i.COLOR_ATTACHMENT0,st,ht);else qt(C.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,st,0);A(v)?y(st):v.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Ye(b)}function K(b){let v=b.textures;for(let C=0,z=v.length;C<z;C++){let V=v[C];if(A(V)&&V.mipmapsAutoUpdate===!0){let it=M(b),at=n.get(V).__webglTexture;e.bindTexture(it,at),y(it),e.unbindTexture()}}}let W=[];function Q(b){if(b.samples>0){if($(b)===!1){let v=b.textures,C=b.width,z=b.height,V=i.COLOR_BUFFER_BIT,it=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(b),st=v.length>1;if(st)for(let St=0;St<v.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let St=0;St<v.length;St++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[St]);let Lt=n.get(v[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,C,z,0,0,C,z,V,i.NEAREST),l===!0&&(W.length=0,W.push(i.COLOR_ATTACHMENT0+St),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&W.push(it),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<v.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,at.__webglColorRenderbuffer[St]);let Lt=n.get(v[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ft(b){return Math.min(s.maxSamples,b.samples)}function $(b){let v=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function B(b){let v=a.render.frame;u.get(b)!==v&&(u.set(b,v),b.update())}function Y(b,v){let C=b.colorSpace,z=b.format,V=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||C!==Kr&&C!==Xi&&(we.getTransfer(C)===Be?(z!==$n||V!==kn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",C)),v}function j(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(h.width=b.naturalWidth||b.width,h.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(h.width=b.displayWidth,h.height=b.displayHeight):(h.width=b.width,h.height=b.height),h}this.allocateTextureUnit=Tt,this.resetTextureUnits=et,this.getTextureUnits=lt,this.setTextureUnits=ut,this.setTexture2D=yt,this.setTexture2DArray=It,this.setTexture3D=Nt,this.setTextureCube=Rt,this.rebindTextures=Re,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=$,this.dispose=D}function Lx(i,t){function e(n,s=Xi){let r,a=we.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Eh)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===_l)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Ih)return i.RGB;if(n===$n)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===yl)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===hs)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Da||n===Na||n===Ua||n===Fa)if(a===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tl||n===Al||n===wl||n===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Oa||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ol)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===jl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$l)return a===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===Ba||n===Ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:Dx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new ru,g={},S=e.getContextAttributes(),A=null,y=null,M=[],T=[],x=new Ft,E=null,L=null,I=new Pn;I.viewport=new He;let N=new Pn;N.viewport=new He;let U=[I,N],R=new dl,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let yt=M[dt];return yt===void 0&&(yt=new ur,M[dt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(dt){let yt=M[dt];return yt===void 0&&(yt=new ur,M[dt]=yt),yt.getGripSpace()},this.getHand=function(dt){let yt=M[dt];return yt===void 0&&(yt=new ur,M[dt]=yt),yt.getHandSpace()};function q(dt){let yt=T.indexOf(dt.inputSource);if(yt===-1)return;let It=M[yt];It!==void 0&&(It.update(dt.inputSource,dt.frame,h||a),It.dispatchEvent({type:dt.type,data:dt.inputSource}))}function F(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",tt);for(let dt=0;dt<M.length;dt++){let yt=T[dt];yt!==null&&(T[dt]=null,M[dt].disconnect(yt))}P=null,D=null,m.reset();for(let dt in g)delete g[dt];if(t.setRenderTarget(A),d=null,f=null,c=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),L!==null){let dt=L.camera;dt.fov=L.fov,dt.zoom=L.zoom,dt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){o=dt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(dt){h=dt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",F),s.addEventListener("inputsourceschange",tt),S.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Nt=null,Rt=null;S.depth&&(Rt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=S.stencil?Ii:Si,Nt=S.stencil?Is:ui);let Zt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xn(f.textureWidth,f.textureHeight,{format:$n,type:kn,depthTexture:new Hi(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let It={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,It),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(dt){for(let yt=0;yt<dt.removed.length;yt++){let It=dt.removed[yt],Nt=T.indexOf(It);Nt>=0&&(T[Nt]=null,M[Nt].disconnect(It))}for(let yt=0;yt<dt.added.length;yt++){let It=dt.added[yt],Nt=T.indexOf(It);if(Nt===-1){for(let Zt=0;Zt<M.length;Zt++)if(Zt>=T.length){T.push(It),Nt=Zt;break}else if(T[Zt]===null){T[Zt]=It,Nt=Zt;break}if(Nt===-1)break}let Rt=M[Nt];Rt&&Rt.connect(It)}}function J(dt,yt){yt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(yt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let yt=dt.near,It=dt.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(It=m.depthFar)),R.near=N.near=I.near=yt,R.far=N.far=I.far=It,(P!==R.near||D!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,D=R.far),R.layers.mask=dt.layers.mask|6,I.layers.mask=R.layers.mask&-5,N.layers.mask=R.layers.mask&-3;let Nt=dt.parent,Rt=R.cameras;J(R,Nt);for(let Zt=0;Zt<Rt.length;Zt++)J(Rt[Zt],Nt);R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&dt.isPerspectiveCamera&&(L={camera:dt,fov:dt.fov,zoom:dt.zoom}),et(dt,R,Nt)};function et(dt,yt,It){It===null?dt.matrix.copy(yt.matrixWorld):(dt.matrix.copy(It.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(yt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(yt.projectionMatrix),dt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=lr*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(dt){l=dt,f!==null&&(f.fixedFoveation=dt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=dt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(dt){return g[dt]};let lt=null;function ut(dt,yt){if(u=yt.getViewerPose(h||a),p=yt,u!==null){let It=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Nt=!1;It.length!==R.cameras.length&&(R.cameras.length=0,Nt=!0);for(let vt=0;vt<It.length;vt++){let $t=It[vt],ce=null;if(d!==null)ce=d.getViewport($t);else{let be=c.getViewSubImage(f,$t);ce=be.viewport,vt===0&&(t.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(y))}let te=U[vt];te===void 0&&(te=new Pn,te.layers.enable(vt),te.viewport=new He,U[vt]=te),te.matrix.fromArray($t.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray($t.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ce.x,ce.y,ce.width,ce.height),vt===0&&(R.matrix.copy(te.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Nt===!0&&R.cameras.push(te)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=n.getBinding();let vt=c.getDepthInformation(It[0]);vt&&vt.isValid&&vt.texture&&m.init(vt,s.renderState)}if(Rt&&Rt.includes("camera-access")&&_){t.state.unbindTexture(),c=n.getBinding();for(let vt=0;vt<It.length;vt++){let $t=It[vt].camera;if($t){let ce=g[$t];ce||(ce=new oa,g[$t]=ce);let te=c.getCameraImage($t);ce.sourceTexture=te}}}}for(let It=0;It<M.length;It++){let Nt=T[It],Rt=M[It];Nt!==null&&Rt!==void 0&&Rt.update(Nt,yt,h||a)}lt&&lt(dt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Tt=new Sd;Tt.setAnimationLoop(ut),this.setAnimationLoop=function(dt){lt=dt},this.dispose=function(){}}},Ux=new Ie,Dd=new pe;Dd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,A,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),c(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,A):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=t.get(g),A=S.envMap,y=S.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,t,e,n){let s={},r={};function a(S,A){let y=A.program;n.uniformBlockBinding(S,y,s[S.id])}function o(S,A){let y=s[S.id];y===void 0&&(p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",m));let M=A.program;n.updateUBOMapping(S,M);let T=t.render.frame;r[S.id]!==T&&(h(S),r[S.id]=T)}function l(S){let A=i.createBuffer(),y=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(S){let A=s[S.id],y=S.uniforms,M=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,x=y.length;T<x;T++){let E=y[T];if(Array.isArray(E))for(let L=0,I=E.length;L<I;L++)u(E[L],T,L,M);else u(E,T,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,A,y,M){if(f(S,A,y,M)===!0){let T=S.__offset,x=S.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){let I=x[L],N=_(I,!0);c(I,S.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else c(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,S.__data)}}function c(S,A,y){typeof S=="number"||typeof S=="boolean"?A[y]=S:S.isMatrix3?(A[y]=S.elements[0],A[y+1]=S.elements[1],A[y+2]=S.elements[2],A[y+3]=0,A[y+4]=S.elements[3],A[y+5]=S.elements[4],A[y+6]=S.elements[5],A[y+7]=0,A[y+8]=S.elements[6],A[y+9]=S.elements[7],A[y+10]=S.elements[8],A[y+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-y),y):S.toArray(A,y)}function f(S,A,y,M){let T=S.value,x=A+"_"+y;if(Array.isArray(T)){M[x]===void 0&&(M[x]=[]);let E=M[x],L=!1;for(let I=0;I<T.length;I++)d(T[I],E,I)===!0&&(L=!0);return L}return d(T,M,x)}function d(S,A,y){if(A[y]===void 0)return typeof S=="number"||typeof S=="boolean"?A[y]=S:ArrayBuffer.isView(S)?A[y]=S.slice():A[y]=S.clone(),!0;{let M=A[y];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return A[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(M.equals(S)===!1)return M.copy(S),!0}}return!1}function p(S){let A=S.uniforms,y=0,M=16;for(let x=0,E=A.length;x<E;x++){let L=Array.isArray(A[x])?A[x]:[A[x]];for(let I=0,N=L.length;I<N;I++){let U=L[I],R=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(A[x])||Array.isArray(U.value),D=y;for(let F=0,tt=R.length;F<tt;F++){let J=R[F],et=_(J,P),lt=y%M,ut=lt%et.boundary,Tt=lt+ut;y+=ut,Tt!==0&&M-Tt<et.storage&&(y+=M-Tt),F===0&&(D=y),y+=et.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((y-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let T=y%M;return T>0&&(y+=M-T),S.__size=y,S.__cache={},this}function _(S,A){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){let A=S.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}var Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function zx(){return Li===null&&(Li=new As(Bx,16,16,hs,fi),Li.name="DFG_LUT",Li.minFilter=Un,Li.magFilter=Un,Li.wrapS=yi,Li.wrapT=yi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var rc=class{constructor(t={}){let{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1,outputBufferType:d=kn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Sl,bl,Ml]),g=new Set([kn,ui,Tr,Is,xl,vl]),S=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,x=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,U=null,R=null,P=null,D=null;this._outputColorSpace=Qe;let q=0,F=0,tt=null,J=-1,et=null,lt=new He,ut=new He,Tt=null,dt=new re(0),yt=0,It=e.width,Nt=e.height,Rt=1,Zt=null,le=null,vt=new He(0,0,It,Nt),$t=new He(0,0,It,Nt),ce=!1,te=new Ci,be=new Yo,de=!1,Oe=!1,qt=new Ie,ke=new Z,_e=new He,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Le(){return tt===null?Rt:1}let K=n;function W(w,H){return e.getContext(w,H)}let Q,ft,$,B,Y,j,b,v,C,z,V,it,at,st,ht,St,Lt,G,_t,Et,Dt,zt,Ot;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",X,!1),e.addEventListener("webglcontextcreationerror",ot,!1),K===null){let H="webgl2";if(K=W(H,w),K===null)throw W(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(w){throw e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ae("WebGLRenderer: "+w.message),w}function ne(){Q=new Z_(K),Q.init(),Dt=new Lx(K,Q),ft=new z_(K,Q,t,Dt),$=new Px(K,Q),ft.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),R=K.createFramebuffer(),P=K.createFramebuffer(),D=K.createFramebuffer(),B=new Q_(K),Y=new gx,j=new Ix(K,Q,$,Y,ft,Dt,B),b=new j_(I),v=new Km(K),zt=new O_(K,v),C=new J_(K,v,B,zt),z=new e1(K,C,v,zt,B),G=new t1(K,ft,j),ht=new k_(Y),V=new mx(I,b,Q,ft,zt,ht),it=new Fx(I,Y),at=new xx,st=new Tx(Q),Lt=new F_(I,b,$,z,p,l),St=new Cx(I,z,ft),Ot=new Ox(K,B,ft,$),_t=new B_(K,Q,B),Et=new K_(K,Q,B),B.programs=V.programs,I.capabilities=ft,I.extensions=Q,I.properties=Y,I.renderLists=at,I.shadowMap=St,I.state=$,I.info=B}_!==kn&&(L=new i1(_,e.width,e.height,o,s,r));let At=new au(I,K);this.xr=At,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Rt},this.setPixelRatio=function(w){w===void 0||w===Rt||(Rt=w,this.setSize(It,Nt,!1))},this.getSize=function(w){return w.set(It,Nt)},this.setSize=function(w,H,pt=!0){if(At.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}It=w,Nt=H,e.width=Math.floor(w*Rt),e.height=Math.floor(H*Rt),pt===!0&&(e.style.width=w+"px",e.style.height=H+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(It*Rt,Nt*Rt).floor()},this.setDrawingBufferSize=function(w,H,pt){It=w,Nt=H,Rt=pt,e.width=Math.floor(w*pt),e.height=Math.floor(H*pt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(_===kn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(lt)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,H,pt,ct){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,H,pt,ct),$.viewport(lt.copy(vt).multiplyScalar(Le()).round())},this.getScissor=function(w){return w.copy($t)},this.setScissor=function(w,H,pt,ct){w.isVector4?$t.set(w.x,w.y,w.z,w.w):$t.set(w,H,pt,ct),$.scissor(ut.copy($t).multiplyScalar(Le()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){$.setScissorTest(ce=w)},this.setOpaqueSort=function(w){Zt=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,pt=!0){let ct=0;if(w){let rt=!1;if(tt!==null){let Bt=tt.texture.format;rt=m.has(Bt)}if(rt){let Bt=tt.texture.type,Jt=g.has(Bt),Ut=Lt.getClearColor(),Xt=Lt.getClearAlpha(),se=Ut.r,ue=Ut.g,Ae=Ut.b;Jt?(S[0]=se,S[1]=ue,S[2]=Ae,S[3]=Xt,K.clearBufferuiv(K.COLOR,0,S)):(A[0]=se,A[1]=ue,A[2]=Ae,A[3]=Xt,K.clearBufferiv(K.COLOR,0,A))}else ct|=K.COLOR_BUFFER_BIT}H&&(ct|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ct|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&K.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",X,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),L!==null&&L.dispose(),Lt.dispose(),at.dispose(),st.dispose(),j.dispose(),Y.dispose(),b.dispose(),z.dispose(),C.dispose(),zt.dispose(),Ot.dispose(),V.dispose(),At.dispose(),At.removeEventListener("sessionstart",xt),At.removeEventListener("sessionend",bt),Pt.stop()};function O(w){w.preventDefault(),ea("WebGLRenderer: Context Lost."),N=!0}function X(){ea("WebGLRenderer: Context Restored."),N=!1;let w=B.autoReset,H=St.enabled,pt=St.autoUpdate,ct=St.needsUpdate,rt=St.type;ne(),B.autoReset=w,St.enabled=H,St.autoUpdate=pt,St.needsUpdate=ct,St.type=rt}function ot(w){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){let H=w.target;H.removeEventListener("dispose",gt),wt(H)}function wt(w){kt(w),Y.remove(w)}function kt(w){let H=Y.get(w).programs;H!==void 0&&(H.forEach(function(pt){V.releaseProgram(pt)}),(w.isShaderMaterial||w.isNodeMaterial)&&V.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,pt,ct,rt,Bt){H===null&&(H=Ye);let Jt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ut=Kt(w,H,pt,ct,rt);$.setMaterial(ct,Jt);let Xt=pt.index,se=1;if(ct.wireframe===!0){if(Xt=C.getWireframeAttribute(pt),Xt===void 0)return;se=2}let ue=pt.drawRange,Ae=pt.attributes.position,ee=ue.start*se,ye=(ue.start+ue.count)*se;Bt!==null&&(ee=Math.max(ee,Bt.start*se),ye=Math.min(ye,(Bt.start+Bt.count)*se)),Xt!==null?(ee=Math.max(ee,0),ye=Math.min(ye,Xt.count)):Ae!=null&&(ee=Math.max(ee,0),ye=Math.min(ye,Ae.count));let rn=ye-ee;if(rn<0||rn===1/0)return;zt.setup(rt,ct,Ut,pt,Xt);let Xe,Ve=_t;if(Xt!==null&&(Xe=v.get(Xt),Ve=Et,Ve.setIndex(Xe)),rt.isMesh)ct.wireframe===!0?($.setLineWidth(ct.wireframeLinewidth*Le()),Ve.setMode(K.LINES)):Ve.setMode(K.TRIANGLES);else if(rt.isLine){let wn=ct.linewidth;wn===void 0&&(wn=1),$.setLineWidth(wn*Le()),rt.isLineSegments?Ve.setMode(K.LINES):rt.isLineLoop?Ve.setMode(K.LINE_LOOP):Ve.setMode(K.LINE_STRIP)}else rt.isPoints?Ve.setMode(K.POINTS):rt.isSprite&&Ve.setMode(K.TRIANGLES);if(rt.isBatchedMesh)if(Q.get("WEBGL_multi_draw"))Ve.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let wn=rt._multiDrawStarts,Qt=rt._multiDrawCounts,Dn=rt._multiDrawCount,Ne=Xt?v.get(Xt).bytesPerElement:1,gs=Y.get(ct).currentProgram.getUniforms();for(let En=0;En<Dn;En++)gs.setValue(K,"_gl_DrawID",En),Ve.render(wn[En]/Ne,Qt[En])}else if(rt.isInstancedMesh)Ve.renderInstances(ee,rn,rt.count);else if(pt.isInstancedBufferGeometry){let wn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Qt=Math.min(pt.instanceCount,wn);Ve.renderInstances(ee,rn,Qt)}else Ve.render(ee,rn)};function Te(w,H,pt,ct){U!==null&&w.isNodeMaterial&&U.setObject(ct,w),de===!0&&ht.setState(w,pt,!1),w.transparent===!0&&w.side===qe&&w.forceSinglePass===!1?(w.side=un,w.needsUpdate=!0,ie(w,H,ct),w.side=ls,w.needsUpdate=!0,ie(w,H,ct),w.side=qe):ie(w,H,ct)}this.compile=function(w,H,pt=null){pt===null&&(pt=w),U!==null&&U.renderStart(w,H,pt),T=st.get(pt),T.init(H),E.push(T),pt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(H.layers)&&(T.pushLight(rt),rt.castShadow&&T.pushShadow(rt))}),w!==pt&&w.traverseVisible(function(rt){rt.isLight&&rt.layers.test(H.layers)&&(T.pushLight(rt),rt.castShadow&&T.pushShadow(rt))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Oe=this.localClippingEnabled,de=ht.init(this.clippingPlanes,Oe),de===!0&&ht.setGlobalState(this.clippingPlanes,H),U!==null&&St.render(T.state.shadowsArray,pt,H);let ct=new Set;return w.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Bt=rt.material;if(Bt)if(Array.isArray(Bt))for(let Jt=0;Jt<Bt.length;Jt++){let Ut=Bt[Jt];Te(Ut,pt,H,rt),ct.add(Ut)}else Te(Bt,pt,H,rt),ct.add(Bt)}),T=E.pop(),U!==null&&U.renderEnd(),ct},this.compileAsync=function(w,H,pt=null){let ct=this.compile(w,H,pt);return new Promise(rt=>{function Bt(){if(ct.forEach(function(Jt){let Xt=Y.get(Jt).currentProgram;(Xt===void 0||Xt.isReady())&&ct.delete(Jt)}),ct.size===0){rt(w);return}setTimeout(Bt,10)}Q.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let k=null;function nt(w){k&&k(w)}function xt(){Pt.stop()}function bt(){Pt.start()}let Pt=new Sd;Pt.setAnimationLoop(nt),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(w){k=w,At.setAnimationLoop(w),w===null?Pt.stop():Pt.start()},At.addEventListener("sessionstart",xt),At.addEventListener("sessionend",bt),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(w,H);let pt=At.enabled===!0&&At.isPresenting===!0,ct=L!==null&&(tt===null||pt)&&L.begin(I,tt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(H),H=At.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,H,tt),T=st.get(w,E.length),T.init(H),T.state.textureUnits=j.getTextureUnits(),E.push(T),qt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?be.setFromArrayCamera(H):te.setFromProjectionMatrix(qt,Kn,H.reversedDepth),Oe=this.localClippingEnabled,de=ht.init(this.clippingPlanes,Oe),M=at.get(w,x.length),M.init(),x.push(M),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let Jt=I.xr.getDepthSensingMesh();Jt!==null&&Ct(Jt,H,-1/0,I.sortObjects)}Ct(w,H,0,I.sortObjects),M.finish(),U!==null&&U.updateLights(T.state.lightsArray),I.sortObjects===!0&&M.sort(Zt,le),Re=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Re&&Lt.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),de===!0&&ht.beginShadows();let rt=T.state.shadowsArray;if(St.render(rt,w,H),de===!0&&ht.endShadows(),(ct&&L.hasRenderPass())===!1){let Jt=M.opaque,Ut=M.transmissive;if(T.setupLights(),H.isArrayCamera){let Xt=H.cameras;if(Ut.length>0)for(let se=0,ue=Xt.length;se<ue;se++){let Ae=Xt[se];Se(Jt,Ut,w,Ae)}Re&&Lt.render(w);for(let se=0,ue=Xt.length;se<ue;se++){let Ae=Xt[se];jt(M,w,Ae,Ae.viewport)}}else Ut.length>0&&Se(Jt,Ut,w,H),Re&&Lt.render(w),jt(M,w,H)}tt!==null&&F===0&&(j.updateMultisampleRenderTarget(tt),j.updateRenderTargetMipmap(tt)),ct&&L.end(I),w.isScene===!0&&w.onAfterRender(I,w,H),zt.resetDefaultState(),J=-1,et=null,E.pop(),E.length>0?(T=E[E.length-1],j.setTextureUnits(T.state.textureUnits),de===!0&&ht.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function Ct(w,H,pt,ct){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)pt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Jt=H.isArrayCamera?be:te;if(!w.frustumCulled||w.intersectsFrustum(Jt)){ct&&_e.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qt);let Ut=z.update(w),Xt=w.material;Xt.visible&&M.push(w,Ut,Xt,pt,_e.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let Jt=H.isArrayCamera?be:te;if(!w.frustumCulled||w.intersectsFrustum(Jt)){let Ut=z.update(w),Xt=w.material;if(ct&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),_e.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),_e.copy(Ut.boundingSphere.center)),_e.applyMatrix4(w.matrixWorld).applyMatrix4(qt)),Array.isArray(Xt)){let se=Ut.groups;for(let ue=0,Ae=se.length;ue<Ae;ue++){let ee=se[ue],ye=Xt[ee.materialIndex];ye&&ye.visible&&M.push(w,Ut,ye,pt,_e.z,ee,H)}}else Xt.visible&&M.push(w,Ut,Xt,pt,_e.z,null,H)}}}let Bt=w.children;for(let Jt=0,Ut=Bt.length;Jt<Ut;Jt++)Ct(Bt[Jt],H,pt,ct)}function jt(w,H,pt,ct){let{opaque:rt,transmissive:Bt,transparent:Jt}=w;T.setupLightsView(pt),de===!0&&ht.setGlobalState(I.clippingPlanes,pt),ct&&$.viewport(lt.copy(ct)),rt.length>0&&mt(rt,H,pt),Bt.length>0&&mt(Bt,H,pt),Jt.length>0&&mt(Jt,H,pt),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Se(w,H,pt,ct){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ct.id]===void 0){let ee=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ct.id]=new Xn(1,1,{generateMipmaps:!0,type:ee?fi:kn,minFilter:Ps,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Bt=T.state.transmissionRenderTarget[ct.id],Jt=ct.viewport||lt;Bt.setSize(Jt.z*I.transmissionResolutionScale,Jt.w*I.transmissionResolutionScale);let Ut=I.getRenderTarget(),Xt=I.getActiveCubeFace(),se=I.getActiveMipmapLevel();I.setRenderTarget(Bt),I.getClearColor(dt),yt=I.getClearAlpha(),yt<1&&I.setClearColor(16777215,.5),I.clear(),Re&&Lt.render(pt);let ue=I.toneMapping;I.toneMapping=Pi;let Ae=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),T.setupLightsView(ct),de===!0&&ht.setGlobalState(I.clippingPlanes,ct),mt(w,pt,ct),j.updateMultisampleRenderTarget(Bt),j.updateRenderTargetMipmap(Bt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ye=0,rn=H.length;ye<rn;ye++){let Xe=H[ye],{object:Ve,geometry:wn,material:Qt,group:Dn}=Xe;if(Qt.side===qe&&Ve.layers.test(ct.layers)){let Ne=Qt.side;Qt.side=un,Qt.needsUpdate=!0,Wt(Ve,pt,ct,wn,Qt,Dn),Qt.side=Ne,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(j.updateMultisampleRenderTarget(Bt),j.updateRenderTargetMipmap(Bt))}I.setRenderTarget(Ut,Xt,se),I.setClearColor(dt,yt),Ae!==void 0&&(ct.viewport=Ae),I.toneMapping=ue}function mt(w,H,pt){let ct=H.isScene===!0?H.overrideMaterial:null;for(let rt=0,Bt=w.length;rt<Bt;rt++){let Jt=w[rt],{object:Ut,geometry:Xt,group:se}=Jt,ue=Jt.material;ue.allowOverride===!0&&ct!==null&&(ue=ct),Ut.layers.test(pt.layers)&&Wt(Ut,H,pt,Xt,ue,se)}}function Wt(w,H,pt,ct,rt,Bt){U!==null&&rt.isNodeMaterial&&U.setObject(w,rt),w.onBeforeRender(I,H,pt,ct,rt,Bt),w.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),rt.onBeforeRender(I,H,pt,ct,w,Bt),rt.transparent===!0&&rt.side===qe&&rt.forceSinglePass===!1?(rt.side=un,rt.needsUpdate=!0,I.renderBufferDirect(pt,H,ct,rt,w,Bt),rt.side=ls,rt.needsUpdate=!0,I.renderBufferDirect(pt,H,ct,rt,w,Bt),rt.side=qe):I.renderBufferDirect(pt,H,ct,rt,w,Bt),w.onAfterRender(I,H,pt,ct,rt,Bt)}function Yt(w){let H=0;for(let pt of w)pt.texture!==null&&H++;return H}function ie(w,H,pt){H.isScene!==!0&&(H=Ye);let ct=Y.get(w),rt=T.state.lights,Bt=T.state.shadowsArray,Jt=rt.state.version,Ut=V.getParameters(w,rt.state,Bt,H,pt,T.state.lightProbeGridArray),Xt=V.getProgramCacheKey(Ut),se=ct.programs;ct.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,ct.fog=H.fog;let ue=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ct.envMap=b.get(w.envMap||ct.environment,ue),ct.envMapRotation=ct.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,se===void 0&&(w.addEventListener("dispose",gt),se=new Map,ct.programs=se,ct.programVariants=new Map);let Ae=se.get(Xt);if(Ae!==void 0){if(ct.currentProgram===Ae&&ct.lightsStateVersion===Jt)return xn(w,Ut),Ae}else Ut.uniforms=V.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,pt,Ut),w.onBeforeCompile(Ut,I),Ae=V.acquireProgram(Ut,Xt),se.set(Xt,Ae),ct.uniforms=Ut.uniforms;let ee=ct.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ee.clippingPlanes=ht.uniform),xn(w,Ut),ct.needsLights=Ki(w),ct.lightsStateVersion=Jt,ct.needsLights&&(ee.ambientLightColor.value=rt.state.ambient,ee.sunLights.value=rt.state.sun,ee.sunLightShadows.value=rt.state.sunShadow,ee.directionalLights.value=rt.state.directional,ee.directionalLightShadows.value=rt.state.directionalShadow,ee.spotLights.value=rt.state.spot,ee.spotLightShadows.value=rt.state.spotShadow,ee.rectAreaLights.value=rt.state.rectArea,ee.ltc_1.value=rt.state.rectAreaLTC1,ee.ltc_2.value=rt.state.rectAreaLTC2,ee.pointLights.value=rt.state.point,ee.pointLightShadows.value=rt.state.pointShadow,ee.hemisphereLights.value=rt.state.hemi,ee.sunShadowMatrix.value=rt.state.sunShadowMatrix,ee.sunShadowCascade.value=rt.state.sunShadowCascade,ee.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ee.spotLightMatrix.value=rt.state.spotLightMatrix,ee.spotLightMap.value=rt.state.spotLightMap,ee.pointShadowMatrix.value=rt.state.pointShadowMatrix),ct.numLightProbeGrids=Yt(T.state.lightProbeGridArray),ct.currentProgram=Ae,ct.uniformsList=null,Ae}function Ce(w,H,pt,ct,rt){let Bt=Y.get(w),Jt=Bt.currentProgram.id+","+ct+","+rt,Ut=Bt.programVariants.get(Jt);return Ut===void 0?(Ut=ie(w,H,pt),Bt.programVariants.set(Jt,Ut)):(Bt.currentProgram=Ut,Bt.uniformsList=null,Bt.outputColorSpace=ct,Bt.toneMapping=rt),Ut}function $e(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Ar.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function xn(w,H){let pt=Y.get(w);pt.outputColorSpace=H.outputColorSpace,pt.batching=H.batching,pt.batchingColor=H.batchingColor,pt.instancing=H.instancing,pt.instancingColor=H.instancingColor,pt.instancingMorph=H.instancingMorph,pt.skinning=H.skinning,pt.morphTargets=H.morphTargets,pt.morphNormals=H.morphNormals,pt.morphColors=H.morphColors,pt.morphTargetsCount=H.morphTargetsCount,pt.numClippingPlanes=H.numClippingPlanes,pt.numIntersection=H.numClipIntersection,pt.vertexAlphas=H.vertexAlphas,pt.vertexTangents=H.vertexTangents,pt.toneMapping=H.toneMapping}function Kt(w,H,pt,ct,rt){H.isScene!==!0&&(H=Ye),j.resetTextureUnits();let Bt=H.fog,Jt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?H.environment:null,Ut=tt===null?I.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:we.workingColorSpace,Xt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,se=b.get(ct.envMap||Jt,Xt),ue=ct.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Ae=!!pt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),ee=!!pt.morphAttributes.position,ye=!!pt.morphAttributes.normal,rn=!!pt.morphAttributes.color,Xe=Pi;ct.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Xe=I.toneMapping);let Ve=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,wn=Ve!==void 0?Ve.length:0,Qt=Y.get(ct),Dn=T.state.lights;if(de===!0&&(Oe===!0||w!==et)){let je=w===et&&ct.id===J;ht.setState(ct,w,je)}let Ne=!1,gs=!1;ct.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Dn.state.version||rt.isBatchedMesh&&Qt.batching===!1||!rt.isBatchedMesh&&Qt.batching===!0||rt.isBatchedMesh&&Qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&Qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&Qt.instancing===!1||!rt.isInstancedMesh&&Qt.instancing===!0||rt.isSkinnedMesh&&Qt.skinning===!1||!rt.isSkinnedMesh&&Qt.skinning===!0||rt.isInstancedMesh&&Qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&Qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&Qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&Qt.instancingMorph===!1&&rt.morphTexture!==null||Qt.envMap!==se||ct.fog===!0&&Qt.fog!==Bt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ht.numPlanes||Qt.numIntersection!==ht.numIntersection)||Qt.vertexAlphas!==ue||Qt.vertexTangents!==Ae||Qt.morphTargets!==ee||Qt.morphNormals!==ye||Qt.morphColors!==rn||Qt.morphTargetsCount!==wn||Qt.numLightProbeGrids!==Yt(T.state.lightProbeGridArray)?Ne=!0:(Qt.outputColorSpace!==Ut||Qt.toneMapping!==Xe)&&(gs=!0):(Ne=!0,Qt.__version=ct.version);let En=Qt.currentProgram;(Ne===!0||gs===!0)&&(En=gs===!0?Ce(ct,H,rt,Ut,Xe):ie(ct,H,rt),U&&ct.isNodeMaterial&&U.onUpdateProgram(ct,En,Qt));let to=!1,Qi=!1,_s=!1,Pe=En.getUniforms(),yn=Qt.uniforms;if($.useProgram(En.program)&&(to=!0,Qi=!0,_s=!0),ct.id!==J&&(J=ct.id,Qi=!0),to||et!==w){$.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Pe.setValue(K,"projectionMatrix",w.projectionMatrix),Pe.setValue(K,"viewMatrix",w.matrixWorldInverse);let hn=Pe.map.cameraPosition;hn!==void 0&&hn.setValue(K,ke.setFromMatrixPosition(w.matrixWorld)),ft.logarithmicDepthBuffer&&Pe.setValue(K,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Pe.setValue(K,"isOrthographic",w.isOrthographicCamera===!0),et!==w&&(et=w,Qi=!0,_s=!0)}if(Qt.needsLights&&(Dn.state.sunShadowMap.length>0&&Pe.setValue(K,"sunShadowMap",Dn.state.sunShadowMap,j),Dn.state.directionalShadowMap.length>0&&Pe.setValue(K,"directionalShadowMap",Dn.state.directionalShadowMap,j),Dn.state.spotShadowMap.length>0&&Pe.setValue(K,"spotShadowMap",Dn.state.spotShadowMap,j),Dn.state.pointShadowMap.length>0&&Pe.setValue(K,"pointShadowMap",Dn.state.pointShadowMap,j)),rt.isSkinnedMesh){Pe.setOptional(K,rt,"bindMatrix"),Pe.setOptional(K,rt,"bindMatrixInverse");let je=rt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Pe.setValue(K,"boneTexture",je.boneTexture,j))}rt.isBatchedMesh&&(Pe.setOptional(K,rt,"batchingTexture"),Pe.setValue(K,"batchingTexture",rt._matricesTexture,j),Pe.setOptional(K,rt,"batchingIdTexture"),Pe.setValue(K,"batchingIdTexture",rt._indirectTexture,j),Pe.setOptional(K,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Pe.setValue(K,"batchingColorTexture",rt._colorsTexture,j));let ii=pt.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&G.update(rt,pt,En),(Qi||Qt.receiveShadow!==rt.receiveShadow)&&(Qt.receiveShadow=rt.receiveShadow,Pe.setValue(K,"receiveShadow",rt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=zx()),Qi){if(Pe.setValue(K,"toneMappingExposure",I.toneMappingExposure),Qt.needsLights&&vn(yn,_s),Bt&&ct.fog===!0&&it.refreshFogUniforms(yn,Bt),it.refreshMaterialUniforms(yn,ct,Rt,Nt,T.state.transmissionRenderTarget[w.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let je=y,hn=0;for(let _i of T.state.lightProbeGridArray)_i.texture!==null&&(je.textures[hn]=_i.texture,je.min[hn]=_i.boundingBox.min,je.max[hn]=_i.boundingBox.max,je.resolution[hn]=_i.resolution,je.intensity[hn]=_i.intensity,hn++);for(let _i in je)je[_i].length=hn;yn.probesSH.value=je.textures,yn.probesMin.value=je.min,yn.probesMax.value=je.max,yn.probesResolution.value=je.resolution,yn.probesIntensity.value=je.intensity}Ar.upload(K,$e(Qt),yn,j)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Ar.upload(K,$e(Qt),yn,j),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Pe.setValue(K,"center",rt.center),Pe.setValue(K,"modelViewMatrix",rt.modelViewMatrix),Pe.setValue(K,"normalMatrix",rt.normalMatrix),Pe.setValue(K,"modelMatrix",rt.matrixWorld),ct.uniformsGroups!==void 0){let je=ct.uniformsGroups;for(let hn=0,_i=je.length;hn<_i;hn++){let bu=je[hn];Ot.update(bu,En),Ot.bind(bu,En)}}return En}function vn(w,H){w.ambientLightColor.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Ki(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(w,H,pt){let ct=Y.get(w);ct.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Y.get(w.texture).__webglTexture=H,Y.get(w.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:pt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let pt=Y.get(w);pt.__webglFramebuffer=H,pt.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,pt=0){tt=w,q=H,F=pt;let ct=null,rt=!1,Bt=!1;if(w){let Ut=Y.get(w);if(Ut.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(K.FRAMEBUFFER,Ut.__webglFramebuffer),lt.copy(w.viewport),ut.copy(w.scissor),Tt=w.scissorTest,$.viewport(lt),$.scissor(ut),$.setScissorTest(Tt),J=-1;return}else if(Ut.__webglFramebuffer===void 0)j.setupRenderTarget(w);else if(Ut.__hasExternalTextures)j.rebindTextures(w,Y.get(w.texture).__webglTexture,Y.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ue=w.depthTexture;if(Ut.__boundDepthTexture!==ue){if(ue!==null&&Y.has(ue)&&(w.width!==ue.image.width||w.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Bt=!0);let se=Y.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[H])?ct=se[H][pt]:ct=se[H],rt=!0):w.samples>0&&j.useMultisampledRTT(w)===!1?ct=Y.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?ct=se[pt]:ct=se,lt.copy(w.viewport),ut.copy(w.scissor),Tt=w.scissorTest}else lt.copy(vt).multiplyScalar(Rt).round(),ut.copy($t).multiplyScalar(Rt).round(),Tt=ce;if(pt!==0&&(ct=R),$.bindFramebuffer(K.FRAMEBUFFER,ct)&&$.drawBuffers(w,ct),$.viewport(lt),$.scissor(ut),$.setScissorTest(Tt),rt){let Ut=Y.get(w.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ut.__webglTexture,pt)}else if(Bt){let Ut=H;for(let Xt=0;Xt<w.textures.length;Xt++){let se=Y.get(w.textures[Xt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Xt,se.__webglTexture,pt,Ut)}}else if(w!==null&&pt!==0){let Ut=Y.get(w.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ut.__webglTexture,pt)}J=-1};function Mt(w){let H=Y.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=ft.textureFormatReadable(w.format),H.__typeReadable=ft.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,pt,ct,rt,Bt,Jt,Ut=0){if(!(w&&w.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Jt!==void 0&&(Xt=Xt[Jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let se=$.getBoundFramebuffer(K.READ_FRAMEBUFFER);$.bindFramebuffer(K.READ_FRAMEBUFFER,Xt);try{let ue=w.textures[Ut],Ae=ue.format,ee=ue.type;w.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ut);let ye=Mt(ue);if(ye.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-ct&&pt>=0&&pt<=w.height-rt&&K.readPixels(H,pt,ct,rt,Dt.convert(Ae),Dt.convert(ee),Bt)}finally{$.bindFramebuffer(K.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(w,H,pt,ct,rt,Bt,Jt,Ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Y.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Jt!==void 0&&(Xt=Xt[Jt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(H>=0&&H<=w.width-ct&&pt>=0&&pt<=w.height-rt){let se=$.getBoundFramebuffer(K.READ_FRAMEBUFFER);$.bindFramebuffer(K.READ_FRAMEBUFFER,Xt);let ue=w.textures[Ut],Ae=ue.format,ee=ue.type;w.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ut);let ye=Mt(ue);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,rn),K.bufferData(K.PIXEL_PACK_BUFFER,Bt.byteLength,K.STREAM_READ),K.readPixels(H,pt,ct,rt,Dt.convert(Ae),Dt.convert(ee),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(K.READ_FRAMEBUFFER,se);let Xe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Xf(K,Xe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,rn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Bt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(rn),K.deleteSync(Xe),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,pt=0){let ct=Math.pow(2,-pt),rt=Math.floor(w.image.width*ct),Bt=Math.floor(w.image.height*ct),Jt=H!==null?H.x:0,Ut=H!==null?H.y:0;j.setTexture2D(w,0),$.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,pt,0,0,Jt,Ut,rt,Bt),$.unbindTexture()},this.copyTextureToTexture=function(w,H,pt=null,ct=null,rt=0,Bt=0){let Jt,Ut,Xt,se,ue,Ae,ee,ye,rn,Xe=w.isCompressedTexture?w.mipmaps[Bt]:w.image;if(pt!==null)Jt=pt.max.x-pt.min.x,Ut=pt.max.y-pt.min.y,Xt=pt.isBox3?pt.max.z-pt.min.z:1,se=pt.min.x,ue=pt.min.y,Ae=pt.isBox3?pt.min.z:0;else{let Pe=Math.pow(2,-rt);Jt=Math.floor(w.width*Pe),Ut=Math.floor(w.height*Pe),w.isDataArrayTexture?Xt=Xe.depth:w.isData3DTexture?Xt=Math.floor(Xe.depth*Pe):Xt=1,se=0,ue=0,Ae=0}ct!==null?(ee=ct.x,ye=ct.y,rn=ct.z):(ee=0,ye=0,rn=0);let Ve=Dt.convert(H.format),wn=Dt.convert(H.type),Qt;H.isData3DTexture?(j.setTexture3D(H,0),Qt=K.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(j.setTexture2DArray(H,0),Qt=K.TEXTURE_2D_ARRAY):(j.setTexture2D(H,0),Qt=K.TEXTURE_2D),$.activeTexture(K.TEXTURE0),$.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,H.flipY),$.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),$.pixelStorei(K.UNPACK_ALIGNMENT,H.unpackAlignment);let Dn=$.getParameter(K.UNPACK_ROW_LENGTH),Ne=$.getParameter(K.UNPACK_IMAGE_HEIGHT),gs=$.getParameter(K.UNPACK_SKIP_PIXELS),En=$.getParameter(K.UNPACK_SKIP_ROWS),to=$.getParameter(K.UNPACK_SKIP_IMAGES);$.pixelStorei(K.UNPACK_ROW_LENGTH,Xe.width),$.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Xe.height),$.pixelStorei(K.UNPACK_SKIP_PIXELS,se),$.pixelStorei(K.UNPACK_SKIP_ROWS,ue),$.pixelStorei(K.UNPACK_SKIP_IMAGES,Ae);let Qi=w.isDataArrayTexture||w.isData3DTexture,_s=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let Pe=Y.get(w),yn=Y.get(H),ii=Y.get(Pe.__renderTarget),je=Y.get(yn.__renderTarget);$.bindFramebuffer(K.READ_FRAMEBUFFER,ii.__webglFramebuffer),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let hn=0;hn<Xt;hn++)Qi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Y.get(w).__webglTexture,rt,Ae+hn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Y.get(H).__webglTexture,Bt,rn+hn)),K.blitFramebuffer(se,ue,se+Jt,ue+Ut,ee,ye,ee+Jt,ye+Ut,K.DEPTH_BUFFER_BIT,K.NEAREST);$.bindFramebuffer(K.READ_FRAMEBUFFER,null),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(rt!==0||w.isRenderTargetTexture||Y.has(w)){let Pe=Y.get(w),yn=Y.get(H);$.bindFramebuffer(K.READ_FRAMEBUFFER,P),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,D);for(let ii=0;ii<Xt;ii++)Qi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Pe.__webglTexture,rt,Ae+ii):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Pe.__webglTexture,rt),_s?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,yn.__webglTexture,Bt,rn+ii):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,yn.__webglTexture,Bt),rt!==0?K.blitFramebuffer(se,ue,se+Jt,ue+Ut,ee,ye,ee+Jt,ye+Ut,K.COLOR_BUFFER_BIT,K.NEAREST):_s?K.copyTexSubImage3D(Qt,Bt,ee,ye,rn+ii,se,ue,Jt,Ut):K.copyTexSubImage2D(Qt,Bt,ee,ye,se,ue,Jt,Ut);$.bindFramebuffer(K.READ_FRAMEBUFFER,null),$.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else _s?w.isDataTexture||w.isData3DTexture?K.texSubImage3D(Qt,Bt,ee,ye,rn,Jt,Ut,Xt,Ve,wn,Xe.data):H.isCompressedArrayTexture?K.compressedTexSubImage3D(Qt,Bt,ee,ye,rn,Xe.width,Xe.height,Xt,Ve,Xe.data):K.texSubImage3D(Qt,Bt,ee,ye,rn,Jt,Ut,Xt,Ve,wn,Xe):w.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Bt,ee,ye,Jt,Ut,Ve,wn,Xe.data):w.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Bt,ee,ye,Xe.width,Xe.height,Ve,Xe.data):K.texSubImage2D(K.TEXTURE_2D,Bt,ee,ye,Jt,Ut,Ve,wn,Xe);$.pixelStorei(K.UNPACK_ROW_LENGTH,Dn),$.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ne),$.pixelStorei(K.UNPACK_SKIP_PIXELS,gs),$.pixelStorei(K.UNPACK_SKIP_ROWS,En),$.pixelStorei(K.UNPACK_SKIP_IMAGES,to),Bt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&K.generateMipmap(Qt),$.unbindTexture()},this.initRenderTarget=function(w){Y.get(w).__webglFramebuffer===void 0&&j.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?j.setTextureCube(w,0):w.isData3DTexture?j.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?j.setTexture2DArray(w,0):j.setTexture2D(w,0),$.unbindTexture()},this.resetState=function(){q=0,F=0,tt=null,$.reset(),zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Nd={type:"change"},lu={type:"start"},Fd={type:"end"},lc=new Ts,Ud=new Wn,kx=Math.cos(70*Ds.DEG2RAD),pn=new Z,Gn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ou=1e-6,cc=class extends Ca{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ei.ROTATE,MIDDLE:ei.DOLLY,RIGHT:ei.PAN},this.touches={ONE:hi.ROTATE,TWO:hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new Fn,this._lastTargetPosition=new Z,this._quat=new Fn().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new Z,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new Z,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Vx.bind(this),this._onPointerDown=Gx.bind(this),this._onPointerUp=Hx.bind(this),this._onContextMenu=Zx.bind(this),this._onMouseWheel=qx.bind(this),this._onKeyDown=Yx.bind(this),this._onTouchStart=$x.bind(this),this._onTouchMove=jx.bind(this),this._onMouseDown=Wx.bind(this),this._onMouseMove=Xx.bind(this),this._interceptControlDown=Jx.bind(this),this._interceptControlUp=Kx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Nd),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;pn.copy(e).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=pn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new Z(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new Z(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(lc.origin.copy(this.object.position),lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lc.direction))<kx?this.object.lookAt(this.target):(Ud.setFromNormalAndCoplanarPoint(this.object.up,this.target),lc.intersectPlane(Ud,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ou||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ou||this._lastTargetPosition.distanceToSquared(this.target)>ou?(this.dispatchEvent(Nd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Gn/60*this.autoRotateSpeed*t:Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pn.setFromMatrixColumn(e,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,e){this.screenSpacePanning===!0?pn.setFromMatrixColumn(e,1):(pn.setFromMatrixColumn(e,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Gx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Vx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Hx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fd),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Wx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ue.DOLLY;break;case ei.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}break;case ei.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(lu)}function Xx(i){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function qx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(i.preventDefault(),this.dispatchEvent(lu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Fd))}function Yx(i){this.enabled!==!1&&this._handleKeyDown(i)}function $x(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hi.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(i),this.state=Ue.TOUCH_ROTATE;break;case hi.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(i),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ue.TOUCH_DOLLY_PAN;break;case hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(lu)}function jx(i){switch(this._trackPointer(i),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ue.NONE}}function Zx(i){this.enabled!==!1&&i.preventDefault()}function Jx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Kx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function us(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let h=0;for(let u=0;u<i.length;++u){let c=i[u],f=0,d=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in c.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in c.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(c.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,u),h+=p}}if(e){let u=0,c=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)c.push(d.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(c)}for(let u in r){let c=Od(r[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,c)}for(let u in a){let c=a[u][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<c;++f){let d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);let p=Od(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Od(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let c=u.isInterleavedBufferAttribute?Tn:u.gpuType;if(s===-1&&(s=c),s!==c)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new bn(a,e,n),l=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute){let c=l/e;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<e;p++){let _=u.getComponent(f,p);o.setComponent(f+c,p,_)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Qx=new Float64Array(1),Rb=new Int32Array(Qx.buffer);var hc=class extends Ss{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new We;t.deleteAttribute("uv");let e=new ze({side:un}),n=new ze,s=new Ta(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new he(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Qn(t,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new he(t,Cr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new he(t,Cr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let u=new he(t,Cr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let c=new he(t,Cr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let f=new he(t,Cr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new he(t,Cr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Cr(i){return new va({color:0,emissive:16777215,emissiveIntensity:i})}var Bd=(i,t,e)=>Math.max(t,Math.min(e,i)),tv=Math.PI/180,fe={mate:0,fus:1,ala:2,cola:3,motor:4,caucho:5,vidrio:6,muro:7,techo:8,luz:9,lamina:10,acero:11,aspa:17},Wa=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],uc=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},zd={0:[.55,.05,0],1:[.3,.08,0],2:[.42,.2,0],3:[.32,.05,0],4:[.3,.08,0],5:[.92,0,0],6:[.1,.35,0],7:[.8,0,0],8:[.85,0,0],9:[.5,0,1.4],10:[.42,.3,0],11:[.32,.65,0],17:[.5,.1,0]};function kd(){let i=[],t=[],e=[],n=[],s={P:i,N:t,C:e,I:n,get n(){return i.length/3},v(r,a,o){return i.push(r[0],r[1],r[2]),t.push(a[0],a[1],a[2]),e.push(o[0],o[1],o[2],o[3]||0),i.length/3-1},cara(r,a,o,l,h,u){let c=uc(Wa([a[0]-r[0],a[1]-r[1],a[2]-r[2]],[o[0]-r[0],o[1]-r[1],o[2]-r[2]]));c[0]*u[0]+c[1]*u[1]+c[2]*u[2]<0&&(c=[-c[0],-c[1],-c[2]]);let f=s.v(r,c,h);s.v(a,c,h),s.v(o,c,h),n.push(f,f+1,f+2),l&&(s.v(l,c,h),n.push(f,f+2,f+3))},reja(r,a,o,l,h,u,c){let f=[];for(let _=0;_<=a;_++)for(let m=0;m<=o;m++)f.push(r(_,m));let d=(_,m)=>f[(u?(_+a)%a:Bd(_,0,a))*(o+1)+(c?(m+o)%o:Bd(m,0,o))],p=s.n;for(let _=0;_<=a;_++)for(let m=0;m<=o;m++){let g=f[_*(o+1)+m],S=d(_-1,m),A=d(_+1,m),y=d(_,m-1),M=d(_,m+1),T=Wa([A[0]-S[0],A[1]-S[1],A[2]-S[2]],[M[0]-y[0],M[1]-y[1],M[2]-y[2]]),x=h(g,_,m);Math.hypot(...T)<1e-7&&(T=x),T=uc(T),T[0]*x[0]+T[1]*x[1]+T[2]*x[2]<0&&(T=[-T[0],-T[1],-T[2]]),s.v(g,T,typeof l=="function"?l(_,m):l)}for(let _=0;_<a;_++)for(let m=0;m<o;m++){let g=p+_*(o+1)+m;n.push(g,g+1,g+o+2,g,g+o+2,g+o+1)}},caja(r,a,o,l,h,u,c,f){let d=(p,_,m)=>[p,_,m];s.cara(d(r,o,h),d(a,o,h),d(a,l,h),d(r,l,h),c,[0,0,-1]),s.cara(d(r,o,u),d(a,o,u),d(a,l,u),d(r,l,u),c,[0,0,1]),s.cara(d(r,o,h),d(r,o,u),d(r,l,u),d(r,l,h),c,[-1,0,0]),s.cara(d(a,o,h),d(a,o,u),d(a,l,u),d(a,l,h),c,[1,0,0]),s.cara(d(r,l,h),d(a,l,h),d(a,l,u),d(r,l,u),f||c,[0,1,0]),s.cara(d(r,o,h),d(a,o,h),d(a,o,u),d(r,o,u),c,[0,-1,0])},rueda(r,a,o,l,h,u=14){s.reja((c,f)=>{let d=c/u*2*Math.PI,p=[[.55,-.5],[.93,-.5],[1,-.32],[1,.32],[.93,.5],[.55,.5]][f];return[r+p[1]*h,a+Math.sin(d)*l*p[0],o+Math.cos(d)*l*p[0]]},u,5,[.05,.05,.055,fe.caucho],(c,f,d)=>[d<2?-1:d>3?1:0,c[1]-a,c[2]-o],1);for(let c of[-1,1]){let f=s.v([r+c*h*.3,a,o],[c,0,0],[.6,.62,.65,fe.acero]);for(let d=0;d<=u;d++){let p=d/u*2*Math.PI;s.v([r+c*h*.48,a+Math.sin(p)*l*.56,o+Math.cos(p)*l*.56],[c,0,0],[.5,.52,.55,fe.acero]),d&&n.push(f,f+d,f+d+1)}}},barra(r,a,o,l,h,u=8){let c=uc([a[0]-r[0],a[1]-r[1],a[2]-r[2]]),f=uc(Wa(c,Math.abs(c[1])>.9?[1,0,0]:[0,1,0])),d=Wa(c,f);s.reja((p,_)=>{let m=p/u*2*Math.PI,g=_?a:r,S=_?l:o;return[0,1,2].map(A=>g[A]+(f[A]*Math.cos(m)+d[A]*Math.sin(m))*S)},u,1,h,p=>{let _=(p[0]-r[0])*c[0]+(p[1]-r[1])*c[1]+(p[2]-r[2])*c[2];return[0,1,2].map(m=>p[m]-r[m]-c[m]*_)},1)},cinta(r,a,o,l=0){let h=[0,1,0];for(let u=0;u<r.length;u++){let c=r[u],f=r[u+1];if(f){let d=Math.hypot(f[0]-c[0],f[1]-c[1]);if(!d)continue;let p=-(f[1]-c[1])/d*a/2,_=(f[0]-c[0])/d*a/2;s.cara([c[0]+p,l,c[1]+_],[f[0]+p,l,f[1]+_],[f[0]-p,l,f[1]-_],[c[0]-p,l,c[1]-_],o,h)}if(u&&f){let d=s.v([c[0],l,c[1]],h,o);for(let p=0;p<=8;p++){let _=p*Math.PI/4;s.v([c[0]+Math.cos(_)*a/2,l,c[1]+Math.sin(_)*a/2],h,o),p&&n.push(d,d+p,d+p+1)}}}}};return s}var ev=[[/^(31|32)[0-9NQ]|^CS2/,1.98],[/^73|^7M|^75|^72/,1.88],[/^76/,2.52],[/^77/,3.1],[/^78/,2.88],[/^3[34]/,2.82],[/^35/,2.98],[/^74/,3.25],[/^388/,3.6],[/^M1F/,3],[/^M8|^100|^70M/,1.66],[/^E[79]0/,1.5],[/^CR/,1.35],[/^ER|^EM2/,1.14],[/^AT|^DH[47T]/,1.42]];function Gd(i,t,e){let n=kd(),s=i.l,r=i.b,a=ev.find(B=>B[0].test(t)),o=i.w||(a?a[1]:Math.max(.75,s*.05)),l=i.high,h=s<18,u=i.yc||(l?o+(h?.8:1.05):o*1.62+(h?.25:.5)),c=e?32:14,f=[.86,.87,.88,fe.fus],d=[.56,.58,.61,fe.ala],p=[.86,.87,.88,fe.motor],_=[.55,.57,.6,fe.acero],m=[.04,.045,.05,fe.mate],g=Math.min(3.3*o,s*.2),S=Math.min(6.4*o,s*.36),A=[],y=e?[0,.004,.018,.045,.085,.14,.21,.3,.4,.52,.66,.82,1]:[0,.02,.09,.22,.45,1],M=e?[.12,.26,.4,.54,.68,.8,.9,.97,1]:[.3,.6,.85,1];for(let B of y)A.push([-s/2+B*g,B,0]);for(let B of[.33,.66])A.push([-s/2+g+(s-g-S)*B,1,0]);A.push([s/2-S,1,0]);for(let B of M)A.push([s/2-S+B*S,1,B]);let T=([B,Y,j])=>{if(Y<1){let b=Math.sqrt(1-(1-Y)**2),v=-.24*o,C=Math.min(1,Y*1.02),z=v+(o-v)*(.62*Math.pow(b,1.05)+.38*C*C*(3-2*C)),V=v-(o+v)*Math.pow(b,.92);return[B,o*Math.pow(b,1.06),z,V]}return[B,o*(1-.94*Math.pow(j,1.75)),o*(1-.1*j*j),-o+Math.pow(j,1.45)*o*1.78]},x=A.map(T);n.reja((B,Y)=>{let[j,b,v,C]=x[B],z=Y/c*2*Math.PI-Math.PI/2,V=(v+C)/2,it=(v-C)/2;return[Math.cos(z)*b,u+V+Math.sin(z)*it,j]},x.length-1,c,f,(B,Y,j)=>{let b=j/c*2*Math.PI-Math.PI/2;return[Math.cos(b),Math.sin(b),Y<2?-3+Y*2:0]},0,1),n.fus=[x.length,c+1],e&&(n.barra([0,u+o*.78,s/2-.05],[0,u+o*.8,s/2+.25],o*.1,o*.08,m,8),l||n.reja((B,Y)=>{let j=B/8,b=Math.PI+Y/10*Math.PI,v=Math.sin(j*Math.PI);return[Math.cos(b)*o*(.98+.12*Math.sqrt(v)),u-o*.3+Math.sin(b)*o*(.7+.16*Math.sqrt(v))*Math.min(1,.55+v),-s*.17+j*s*.27]},8,10,d,B=>[B[0],B[1]-u,0]));let E=e?18:8,L=(B,Y,j,b)=>{if(n.reja((C,z)=>{let[V,it,at,st,ht]=B[C],St=z/E*2*Math.PI,Lt=.5*(1+Math.cos(St)),G=5*ht*st*(.2969*Math.sqrt(Lt)-.126*Lt-.3516*Lt*Lt+.2843*Lt*Lt*Lt-.1036*Lt**4)*(Math.sin(St)>=0?1:-1)+(j?0:st*.02*4*Lt*(1-Lt));return j?[G,V,at+Lt*st]:[b*V-(it.n||0)*G*b,(it.y??it)+G*(1-(it.n||0)*.6),at+Lt*st]},B.length-1,E,Y,(C,z,V)=>{let it=V/E*2*Math.PI,at=Math.sin(it)>=0?1:-1,st=Math.cos(it);return j?[at,0,st*.1]:[0,at,st*.1]},0,1),B[B.length-1][3]>.3&&!j){let C=n.n}},I=Math.tan((i.sw||27)*tv),N=r/2,U=l?-s*.075:-s*.215,R=l?u+o*.86:u-o*.6,P=l?.02:.095,D=l?r*.092:r*.185,q=l?r*.09:r*.108,F=l?r*.052:r*.04,tt=l?.45:.37,J=B=>l?U+(B>tt?(B-tt)*N*.06:0):U+B*N*I,et=B=>B<tt?D+(q-D)*B/tt:q+(F-q)*(B-tt)/(1-tt),lt=B=>R+B*N*P+(l?0:B*B*N*.03),ut=e?[0,.12,tt,.55,.75,.9,.965]:[0,tt,.965],Tt=ut.map(B=>[B*N,lt(B),J(B),et(B),l?.15:.135-.035*B]),dt=!l&&!i.nose&&s>17&&!/^(73[2-9F]|72|M8|100|70M|ER|CR19)/.test(t),yt=dt?Math.min(2.6,r*.062):0,It=lt(.965),Nt=J(.965),Rt=et(.965);dt?Tt.push([N*.985,{y:It+yt*.12,n:.4},Nt+yt*.25,Rt*.86,.09],[N*.996,{y:It+yt*.45,n:.95},Nt+yt*.55,Rt*.62,.08],[N,{y:It+yt,n:1},Nt+yt*.98,Rt*.34,.07]):Tt.push([N*.99,lt(.99),J(.99)+Rt*.12,Rt*.7,.08],[N,lt(1),J(1)+Rt*.3,Rt*.3,.05]);for(let B of[1,-1])L(Tt,Y=>dt&&Y>=Tt.length-2?[1,1,1,fe.cola]:d,0,B);if(e&&!l&&!i.nose&&s>25)for(let B of[1,-1])for(let Y of[.2,.44,.62]){let j=B*Y*N,b=lt(Y)-et(Y)*.045,v=J(Y)+et(Y)*.62,C=et(Y)*.62;n.reja((z,V)=>{let it=z/6,at=V/8*2*Math.PI,st=Math.sin(it*Math.PI)**.6*r*.0062;return[j+Math.cos(at)*st,b-st*.6+Math.sin(at)*st*1.5,v+it*C]},6,8,d,z=>[z[0]-j,z[1]-b,0],0,1)}let Zt=i.rear||l,le=l?r*.145:s>60?s*.142:s*.158,vt=u+o*.72,$t=l?r*.15:s*.158,ce=l?s*.3:s*.485-$t*1.28,te=Zt?.62:.8,be=[1,1,1,fe.cola];L([[vt-o*.3,0,ce-$t*.12,$t*1.15,.1],[vt+le*.12,0,ce+le*.12*te,$t*.98,.1],[vt+le*.55,0,ce+le*.55*te,$t*.7,.095],[vt+le*.96,0,ce+le*.96*te,$t*.42,.09],[vt+le,0,ce+le*te+$t*.05,$t*.3,.03]],be,1),e&&n.cara([.06,u+o*.93,ce-$t*.75],[.06,u+o*.9,ce+$t*.1],[.03,vt+le*.14,ce+le*.14*te+$t*.02],null,be,[1,0,0]);let de=l?r*.15:Zt?r*.17:r*.178,Oe=l?r*.062:s*.098,qt=Zt?ce+le*te-Oe*.05:s*.5-Oe*1.75,ke=Zt?vt+le*.97:u+o*.42;for(let B of[1,-1])L([[0,ke,qt,Oe,.1],[de*.5,ke+de*.045,qt+de*.5*(Zt?.35:.62),Oe*.72,.1],[de*.96,ke+de*.09,qt+de*.96*(Zt?.35:.62),Oe*.42,.09],[de,ke+de*.095,qt+de*(Zt?.35:.62)+Oe*.08,Oe*.28,.04]],Zt?d:[.8,.81,.82,fe.ala],0,B);let _e=(B,Y,j,b,v,C=e?24:10)=>n.reja((z,V)=>{let it=V/C*2*Math.PI;return[B+Math.cos(it)*b[z][1],Y+Math.sin(it)*b[z][1],j+b[z][0]]},b.length-1,C,v,(z,V)=>{let it=b[Math.max(0,V-1)],at=b[Math.min(b.length-1,V+1)],st=at[0]-it[0],ht=at[1]-it[1],St=Math.hypot(z[0]-B,z[1]-Y)||1,Lt=st<0?-1:1;return[(z[0]-B)/St*Math.abs(st)*Lt,(z[1]-Y)/St*Math.abs(st)*Lt,-ht*Lt]},0,1),Ye=(B,Y,j,b,v)=>{_e(B,Y,j,[[v*.3,b*.8],[v*.06,b*.8],[0,b*.86]],[.32,.33,.35,fe.mate]),_e(B,Y,j,[[0,b*.86],[-v*.012,b*.91],[v*.015,b*.965]],[.8,.81,.83,fe.acero]),_e(B,Y,j,[[v*.015,b*.965],[v*.16,b],[v*.4,b*.99],[v*.66,b*.86],[v*.74,b*.8]],p),_e(B,Y,j,[[v*.66,b*.62],[v*.8,b*.52],[v*.92,b*.42]],_),_e(B,Y,j,[[v*.86,b*.3],[v*1.02,b*.04]],[.3,.29,.28,fe.acero]);let C=n.v([B,Y,j+v*.22],[0,0,-1],m),z=e?24:10;for(let V=0;V<=z;V++){let it=V/z*2*Math.PI;n.v([B+Math.cos(it)*b*.8,Y+Math.sin(it)*b*.8,j+v*.22],[0,0,-1],m),V&&n.I.push(C,C+V,C+V+1)}if(e){for(let V=0;V<20;V++){let it=V/20*2*Math.PI,at=it+.2;n.cara([B+Math.cos(it)*b*.24,Y+Math.sin(it)*b*.24,j+v*.17],[B+Math.cos(it)*b*.79,Y+Math.sin(it)*b*.79,j+v*.17],[B+Math.cos(at)*b*.79,Y+Math.sin(at)*b*.79,j+v*.21],[B+Math.cos(at)*b*.24,Y+Math.sin(at)*b*.24,j+v*.21],[.26,.27,.29,fe.acero],[-Math.sin(it)*.5,Math.cos(it)*.5,-1])}_e(B,Y,j,[[v*.07,.02],[v*.12,b*.15],[v*.18,b*.25]],[.1,.1,.11,fe.mate],12)}_e(B,Y,j,[[v*.72,b*.8],[v*.72,b*.55]],m)},Re=(B,Y,j,b)=>{for(let v=0;v<6;v++){let C=v*Math.PI/3,z=Math.cos(C),V=Math.sin(C),it=b*.075;n.cara([B+z*b*.12-V*it,Y+V*b*.12+z*it,j-.06],[B+z*b*.12+V*it,Y+V*b*.12-z*it,j+.06],[B+z*b+V*it,Y+V*b-z*it,j+.03],[B+z*b-V*it,Y+V*b+z*it,j-.03],[.1,.1,.11,fe.aspa],[0,0,-1])}_e(B,Y,j,[[-b*.22,.01],[-b*.1,b*.1],[b*.06,b*.13]],[.7,.71,.73,fe.acero],10)};if(i.rear){let B=Math.max(.45,s*.021),Y=s*.125,j=u+o*.42,b=o+B*1.22,v=s*.5-S*.86;for(let C of[1,-1])Ye(C*b,j,v,B,Y),n.caja(Math.min(C*o*.6,C*(b-B*.8)),Math.max(C*o*.6,C*(b-B*.8)),j-.1,j+.1,v+Y*.25,v+Y*.75,d)}else if(!i.nose)for(let B of i.epos||[.33])for(let Y of[1,-1]){let j=Y*B*N;if(i.prop){let b=Math.max(.42,r*.021),v=l?lt(B)-b*.55:lt(B)+.05,C=J(B)-r*.085,z=r*.072;_e(j,v,C,[[0,b*.5],[.25,b*.82],[r*.05,b],[r*.13,b*.95],[r*.185,b*.35]],p,14),Re(j,v,C,z)}else{let b=r*.0325*(i.epos&&i.epos.length>1?.8:1),v=b*3.9,C=Math.max(b+.5,lt(B)-b*1.28),z=J(B)-v*.56;Ye(j,C,z,b,v);let V=.14,it=lt(B)+et(B)*.02;for(let at of[V,-V])n.cara([j+at,C+b*.92,z+v*.16],[j+at,C+b*.7,z+v*.72],[j+at,it-et(B)*.05,J(B)+et(B)*.55],[j+at,it,J(B)+et(B)*.03],d,[at,0,0]);n.cara([j+V,C+b*.92,z+v*.16],[j-V,C+b*.92,z+v*.16],[j-V,it,J(B)+et(B)*.03],[j+V,it,J(B)+et(B)*.03],d,[0,1,-.3])}}i.nose&&Re(0,u,-s/2-.1,r*.085),i.rear3&&Ye(0,vt+le*.3,s*.27,s*.026,s*.15);let Le=n.I.length,K=r>45,W=h?.28:K?.62:.52,Q=-s/2+Math.min(5.2,s*.135),ft=-s*.005,$=l?o*1.35:Math.max(o*1.25,r*.105);n.barra([0,u-o*.6,Q+.1],[0,W*.8,Q],.13,.09,_,8);for(let B of[1,-1])n.rueda(B*W*.55,W*.72,Q,W*.72,W*.42,e?14:8);for(let B of[1,-1]){let Y=B*$;n.barra([B*(l?o*.8:$*.98),l?u-o*.5:lt($/N)-.1,ft-.1],[Y,W,ft],.17,.13,_,8),e&&n.barra([B*o*.5,l?u-o*.7:R,ft],[Y,W*1.9,ft],.08,.08,_,6);let j=K?s>70&&/^77|^74|^388/.test(t)?[-1.45,0,1.45]:[-.75,.75]:[0];K&&n.barra([Y,W,ft+j[0]],[Y,W,ft+j[j.length-1]],.13,.13,_,6);for(let b of j)for(let v of[1,-1])n.rueda(Y+v*W*.75,W,ft+b,W,W*.72,e?16:8)}return{g:n,n0:Le,ojo:[u+o*.4,s/2-o*1.15],yc:u,r:o,L:s,B:r,pta:[-o*.98,u-o*.42,-s/2+(h?o*2.6:Math.min(o*2.5,6.6))],ala:[J(.33),lt(.33)],nz:g/o,co:S}}var fs={};{let i=[.86,.6,.05,fe.mate],t=[.86,.87,.88,fe.mate],e=[.06,.065,.07,fe.mate],n=[.1,.16,.2,fe.vidrio],s=[.42,.44,.47,fe.mate],r=[.1,.28,.55,fe.mate],a=[.66,.68,.7,fe.lamina],o=[.65,.1,.08,fe.mate],l=(c,f)=>{let d=kd();f(d),fs[c]=d},h=(c,f,d,p=.45,_=.3)=>{for(let m of[f,-f])for(let g of d)c.rueda(m,p,g,p,_,10)},u=(c,f,d,p,_,m,g)=>{c.caja(-f,f,d,d+(p-d)*.45,_,m,g),c.caja(-f*.96,f*.96,d+(p-d)*.45,p-.08,_+.12,m-.05,n),c.caja(-f,f,p-.08,p,_+.05,m,g)};l("tractor",c=>{c.caja(-1.35,1.35,.35,1.15,-2.9,2.9,i),c.caja(-1.2,1.2,1.15,1.35,-2.7,.6,s),u(c,1,1.15,2.15,.8,2.3,i),h(c,1.2,[-1.9,1.9],.55,.4),c.caja(-.9,.9,.7,.9,2.9,2.98,e),c.caja(-.12,.12,2.15,2.35,1.4,1.6,[1,.5,0,fe.luz])}),l("barra",c=>{c.barra([0,.55,-2.1],[0,.5,2.1],.09,.09,o,6),c.caja(-.35,.35,.4,.65,-2.3,-2.05,i),h(c,.3,[.4],.18,.12)}),l("banda",c=>{c.caja(-1,1,.4,1.1,-3.2,2.6,t),u(c,.5,1.1,1.9,1.4,2.5,t),h(c,.9,[-2.1,1.7],.42,.3),c.cara([-.5,3.1,-4.6],[.5,3.1,-4.6],[.5,1,3.6],[-.5,1,3.6],e,[0,1,.3]);for(let f of[.52,-.52])c.barra([f,3.2,-4.6],[f,1.1,3.6],.08,.08,i,6)}),l("carros",c=>{c.caja(-.75,.75,.35,1,-6.6,-4.4,i),u(c,.65,1,1.8,-5.3,-4.4,i),h(c,.65,[-6,-4.9],.36,.25);for(let f=0;f<3;f++){let d=-3.6+f*3.3;c.caja(-.8,.8,.45,.6,d,d+2.7,s),c.caja(-.78,.78,.6,1.85,d+.1,d+2.6,[.5,.53,.57,fe.lamina]),c.caja(-.82,.82,1.85,1.95,d,d+2.7,r),h(c,.68,[d+.4,d+2.2],.25,.16),c.barra([0,.45,d-.7],[0,.45,d],.05,.05,e,5)}}),l("mula",c=>{c.caja(-.75,.75,.35,1,-1.35,1.15,i),u(c,.65,1,1.85,-.2,1.1,i),h(c,.65,[-.85,.65],.36,.25)}),l("carreta",c=>{c.caja(-.8,.8,.45,.6,-1.35,1.35,s),c.caja(-.78,.78,.6,1.85,-1.25,1.25,[.5,.53,.57,fe.lamina]),c.caja(-.82,.82,1.85,1.95,-1.35,1.35,r),h(c,.68,[-.95,.95],.25,.16),c.barra([0,.45,-2],[0,.45,-1.35],.05,.05,e,5)}),l("dolly",c=>{c.caja(-1.3,1.3,.35,.55,-1.7,1.7,s),c.caja(-1.2,1.2,.55,2.55,-1.55,1.5,[.7,.72,.75,fe.lamina]),h(c,1.1,[-1.2,1.2],.26,.18),c.barra([0,.45,-2.4],[0,.45,-1.7],.05,.05,e,5)}),l("gasolina",c=>{u(c,1.2,.75,2.75,-4.6,-2.7,t),c.reja((f,d)=>{let p=d/14*2*Math.PI;return[Math.cos(p)*1.22,2+Math.sin(p)*.95,-2.4+f*6.6]},1,14,t,f=>[f[0],f[1]-2,0],0,1);for(let f of[-2.4,4.2])c.caja(-1.05,1.05,1.3,2.7,f-.03,f+.03,t);c.caja(-1.23,1.23,1.75,2,-1.5,3.4,o),c.caja(-1.1,1.1,.7,1.05,-4.4,4.2,e),h(c,1.05,[-3.8,1.6,2.9],.5,.35)}),l("comida",c=>{u(c,1.15,.7,2.5,-4.2,-2.5,t),c.caja(-1.1,1.1,.65,.9,-4,3.2,e),h(c,1,[-3.3,1.9],.48,.32);for(let f of[.8,-.8])c.barra([f,1,-1.4],[f,2.9,2.4],.09,.09,s,5),c.barra([f,1,2.4],[f,2.9,-1.4],.09,.09,s,5);c.caja(-1.2,1.2,2.9,5,-2.2,3.1,[.8,.82,.84,fe.lamina]),c.caja(-1.1,1.1,2.8,2.95,-3.6,-2.2,s)}),l("planta",c=>{c.caja(-.8,.8,.5,1.7,-1.5,1.4,i),c.caja(-.81,.81,.8,1.4,-1.2,.2,s),h(c,.7,[-1,.9],.32,.2),c.barra([0,.5,-1.5],[0,.4,-2.6],.05,.05,e,5)}),l("escalera",c=>{c.caja(-1,1,.45,1,-2.6,3.6,t),u(c,.95,1,2,2.5,3.6,t),h(c,.9,[-1.6,2.8],.42,.3);for(let f=0;f<14;f++)c.caja(-.75,.75,1+f*.18,1.12+f*.18,2.2-f*.32,2.55-f*.32,s);for(let f of[.8,-.8])c.cara([f,1.05,2.5],[f,2,2.5],[f,4.55,-2.2],[f,3.6,-2.2],a,[f,0,0]);c.caja(-.85,.85,3.4,3.55,-3.6,-2.1,s);for(let f of[.85,-.85])c.caja(f-.03,f+.03,3.55,4.6,-3.6,-2.1,a)}),l("bus",c=>{c.caja(-1.45,1.45,.35,1.15,-6.8,6.8,r),c.caja(-1.43,1.43,1.15,2.55,-6.78,6.78,n),c.caja(-1.45,1.45,2.55,3.05,-6.8,6.8,t);for(let f=-6.8;f<6.9;f+=2.26)for(let d of[1.44,-1.44])c.caja(d-.03,d+.03,1.15,2.55,f-.09,f+.09,t);h(c,1.25,[-4.2,4.1],.5,.35)}),l("cargador",c=>{c.caja(-1.7,1.7,.4,.95,-4.4,4.6,i),c.caja(-1.75,1.75,3,3.25,-4.7,-2.4,s),c.caja(-1.7,1.7,2.95,3.15,-1.9,4.4,s);for(let f of[1.45,-1.45])c.barra([f,.95,-1.6],[f,2.95,3.6],.12,.12,i,5),c.barra([f,.95,3.6],[f,2.95,-1.6],.12,.12,i,5),c.barra([f,.95,-3.5],[f,3,-3.5],.14,.14,i,5);u(c,.5,3.25,4.7,-4.4,-3.4,t),h(c,1.5,[-3.2,3.2],.5,.4),c.caja(-1.35,1.35,3.15,5.1,-1.2,1.9,[.72,.74,.76,fe.lamina])}),l("contenedor",c=>{for(let f=0;f<2;f++){let d=-3.6+f*3.8;c.caja(-1.3,1.3,.35,.55,d,d+3.4,s),c.caja(-1.2,1.2,.55,2.55,d+.15,d+3.2,[.7,.72,.75,fe.lamina]),h(c,1.1,[d+.5,d+2.9],.26,.18)}}),l("persona",c=>{for(let f of[.1,-.1])c.caja(f-.075,f+.075,0,.82,-.08,.08,[.06,.08,.14,fe.mate]);c.caja(-.22,.22,.8,1.42,-.13,.13,[.75,.95,.1,fe.mate]),c.caja(-.225,.225,1.02,1.1,-.135,.135,[.9,.9,.9,fe.mate]);for(let f of[.27,-.27])c.caja(f-.05,f+.05,.8,1.4,-.07,.07,[.95,.42,.04,fe.mate]);c.reja((f,d)=>{let p=f/8*2*Math.PI,_=(d/4-.5)*Math.PI;return[Math.cos(p)*Math.cos(_)*.12,1.58+Math.sin(_)*.14,Math.sin(p)*Math.cos(_)*.12]},8,4,[.92,.92,.9,fe.mate],f=>[f[0],f[1]-1.58,f[2]],1)}),l("cono",c=>{c.caja(-.18,.18,0,.04,-.18,.18,e),c.barra([0,.04,0],[0,.7,0],.13,.03,[.95,.25,.03,fe.mate],8),c.barra([0,.36,0],[0,.5,0],.092,.065,[.92,.92,.92,fe.mate],8)}),l("tunel",c=>{let f=[.74,.76,.78,fe.lamina];c.caja(-1.5,1.5,-.25,.05,-1,0,s);for(let d of[1.5,-1.5])c.cara([d,.05,-1],[d,.05,0],[d,.95,0],[d,.95,-1],f,[d,0,0]),c.cara([d*.97,.95,-1],[d*.97,.95,0],[d*.97,2.15,0],[d*.97,2.15,-1],n,[d,0,0]),c.cara([d,2.15,-1],[d,2.15,0],[d,2.7,0],[d,2.7,-1],f,[d,0,0]);c.cara([-1.55,2.7,-1],[1.55,2.7,-1],[1.55,2.7,0],[-1.55,2.7,0],[.8,.82,.84,fe.lamina],[0,1,0]),c.cara([-1.5,-.25,-1],[1.5,-.25,-1],[1.5,-.25,0],[-1.5,-.25,0],s,[0,-1,0])}),l("cabina",c=>{let f=[.78,.8,.82,fe.lamina];c.reja((p,_)=>{let m=p/12*2*Math.PI;return[Math.cos(m)*1.95,_?2.85:-.25,Math.sin(m)*1.95]},12,1,f,p=>[p[0],0,p[2]],1);let d=c.v([0,3.05,0],[0,1,0],f);for(let p=0;p<=12;p++){let _=p/12*2*Math.PI;c.v([Math.cos(_)*1.95,2.85,Math.sin(_)*1.95],[0,1,0],f),p&&c.I.push(d,d+p,d+p+1)}c.caja(-1.55,1.55,-.2,2.65,-2.6,-1.4,e),c.caja(-1.35,1.35,0,2.5,-2.66,-2.55,[.85,.7,.45,fe.luz])}),l("pata",c=>{c.caja(-1.2,-.95,0,1,-.15,.15,s),c.caja(.95,1.2,0,1,-.15,.15,s)}),l("bogie",c=>{c.caja(-1.3,1.3,.45,.75,-.3,.3,i);for(let f of[.95,-.95])c.rueda(f,.45,0,.45,.35,12)}),l("rotonda",c=>{c.reja((d,p)=>{let _=d/14*2*Math.PI;return[Math.cos(_)*2.3,p?7.9:4,Math.sin(_)*2.3]},14,1,[.8,.82,.84,fe.lamina],d=>[d[0],0,d[2]],1);let f=c.v([0,8.2,0],[0,1,0],a);for(let d=0;d<=14;d++){let p=d/14*2*Math.PI;c.v([Math.cos(p)*2.3,7.9,Math.sin(p)*2.3],[0,1,0],a),d&&c.I.push(f,f+d,f+d+1)}c.barra([0,0,0],[0,4.1,0],.75,.75,[.6,.61,.62,fe.muro],10)})}function Us(i={}){let t=new ze({vertexColors:!0,side:qe,...i});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aca;varying vec3 vAca;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAca=aca;`),e.fragmentShader=`varying vec3 vAca;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vAca.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAca.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vAca.z;")},t.customProgramCacheKey=()=>"mundo",t}function Ni(i,t=()=>!0,e,n){let s=[],r=[],a=[],o=[],l=[],h=[],u=new Map,c=e||((_,m,g)=>[_,m,g]),f=_=>{let m=u.get(_);return m!==void 0||(m=s.length/3,u.set(_,m),s.push(...c(i.P[_*3],i.P[_*3+1],i.P[_*3+2])),r.push(...c(i.N[_*3],i.N[_*3+1],i.N[_*3+2],1)),a.push(i.C[_*4],i.C[_*4+1],i.C[_*4+2]),o.push(...zd[i.C[_*4+3]]||zd[0]),n&&l.push(...n(_))),m};for(let _=0;_<i.I.length;_+=3){let m=i.I[_],g=i.I[_+1],S=i.I[_+2];if(!t(i.C[m*4+3],m))continue;m=f(m),g=f(g),S=f(S);let A=[s[g*3]-s[m*3],s[g*3+1]-s[m*3+1],s[g*3+2]-s[m*3+2]],y=[s[S*3]-s[m*3],s[S*3+1]-s[m*3+1],s[S*3+2]-s[m*3+2]],M=Wa(A,y);M[0]*(r[m*3]+r[g*3]+r[S*3])+M[1]*(r[m*3+1]+r[g*3+1]+r[S*3+1])+M[2]*(r[m*3+2]+r[g*3+2]+r[S*3+2])<0?h.push(m,S,g):h.push(m,g,S)}let d=new Ge,p=(_,m,g)=>d.setAttribute(_,new ge(m,g));return p("position",s,3),p("normal",r,3),p("color",a,3),p("aca",o,3),n&&p("uv",l,2),d.setIndex(h),d}var fc=class{constructor(t,e,n=16){this.m={};for(let s in fs){let r=new Qn(Ni(fs[s]),e,s==="cono"?90:n);r.frustumCulled=!1,r.count=0,r.castShadow=s!=="cono",r.instanceMatrix.setUsage(Ls),t.add(r),this.m[s]=r}}empieza(){for(let t in this.m)this.m[t].count=0}pon(t,e,n,s,r,a=0){let o=this.m[t],l=o.count;if(l>=o.instanceMatrix.count)return;let h=Math.hypot(s,r)||1,u=-s/h,c=-r/h,f=o.instanceMatrix.array,d=l*16;f[d]=c,f[d+1]=0,f[d+2]=-u,f[d+3]=0,f[d+4]=0,f[d+5]=1,f[d+6]=0,f[d+7]=0,f[d+8]=u,f[d+9]=0,f[d+10]=c,f[d+11]=0,f[d+12]=e,f[d+13]=a,f[d+14]=n,f[d+15]=1,o.count=l+1}termina(){for(let t in this.m){let e=this.m[t];e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}};var fu={LA:["LATAM","#2a0f87","#e4003b"],"4C":["LATAM","#2a0f87","#e4003b"],AV:["avianca","#d3222a","#d3222a"],JA:["JetSMART","#0e2a5c","#e4002b"],P5:["Wingo","#5a2d91","#5a2d91"],CM:["Copa Airlines","#14509f","#14509f"],DL:["DELTA","#0b1f3f","#a71930"],LH:["Lufthansa","#0b2359","#0b2359"],UX:["AirEuropa","#1f6fb2","#1f6fb2"],DM:["arajet","#5b2a86","#e2527a"],VE:["CLIC","#0c8f6e","#0c8f6e"],"9R":["SATENA","#1a4f8b","#1a4f8b"],AA:["American","#5f6b76","#0d5aa7"],UA:["UNITED","#0b3b8c","#0b3b8c"],IB:["IBERIA","#c8102e","#c8102e"],AF:["AIRFRANCE","#0b2359","#0b2359"],KL:["KLM","#00a1de","#00a1de"],AM:["AEROMEXICO","#0b2343","#0b2343"],TK:["TURKISH","#c70a0c","#c70a0c"],AC:["AIR CANADA","#111","#d22630"],NK:["spirit","#222","#f5d000"],B6:["jetBlue","#003876","#003876"]},cu={};function nv(i,t,e,n){let s=(fu[i]?i:"")+e;if(cu[s])return cu[s];let r=2048,a=512,o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d"),[h,u,c]=fu[i]||["","#5a6672","#5a6672"];l.fillStyle="#f5f6f7",l.fillRect(0,0,r,a),l.fillStyle="#cfd4d8",l.fillRect(0,0,r,a*.1),l.fillRect(0,a*.9,r,a*.1);let f=p=>Math.asin(Math.max(-1,Math.min(1,p/n)))/(2*Math.PI)+.25;for(let p of[0,1]){l.save(),p&&(l.translate(r,0),l.rotate(Math.PI),l.translate(0,-a));let _=p?S=>r-S*r:S=>S*r,m=S=>a-S*a;l.fillStyle=c,l.beginPath(),[[.8,f(-n*.95)],[.9,.5],[1,.5],[1,0],[.86,0]].forEach(([S,A],y)=>l[y?"lineTo":"moveTo"](_(S),m(A))),l.fill(),l.fillStyle="#17202b";for(let S=t?.11:.15;S<(t?.83:.8);S+=.53/e*(t?1.05:1)){let A=_(S);l.beginPath(),l.roundRect(A-3.4,m(f(n*.36)),6.8,(f(n*.36)-f(n*.15))*a,3),l.fill()}l.strokeStyle="#8b939b",l.lineWidth=2;for(let S of t?[7/e,.33,.62,.85]:[5/e,.84]){let A=1/e*r;l.strokeRect(_(S)-A/2,m(f(n*.62)),A,(f(n*.62)-f(-n*.3))*a)}if(h){l.fillStyle=u,l.textBaseline="middle",l.textAlign="left";let S=Math.min(.34,h.length*.034)*r,A=.115*a;l.font=`700 ${A}px system-ui,sans-serif`;let y=l.measureText(h).width,M=p?_(t?.16:.185)-S:_(t?.16:.185);l.save(),l.translate(M,m(f(n*.66))),l.scale(S/y,1),l.fillText(h,0,0),l.restore()}l.fillStyle="#10161e";for(let S of[[[.0165,.493],[.0285,.493],[.0305,.425],[.0205,.42]],[[.0215,.412],[.0315,.417],[.0365,.372],[.028,.362]],[[.0295,.357],[.0375,.366],[.0425,.35],[.0365,.338]]])l.beginPath(),S.forEach(([A,y],M)=>l[M?"lineTo":"moveTo"](_(A),m(y))),l.closePath(),l.fill();l.restore()}let d=new ci(o);return d.colorSpace=Qe,d.anisotropy=8,cu[s]=d}var iv={A319:["319",33.8,35.8,25,.33],A320:["320",37.6,35.8,25,.33],A321:["321",44.5,35.8,25,.33],B737:["73H",39.5,34.3,25,.31],B7M8:["7M8",39.5,35.9,25,.31],B788:["788",56.7,60.1,32,.35],B789:["789",62.8,60.1,32,.35],A332:["332",58.8,60.3,30,.33],A333:["333",63.7,60.3,30,.33],A359:["359",66.8,64.8,31,.34],B763:["763",54.9,47.6,31,.33],B772:["772",63.7,60.9,31,.33]};function Vd(i,t){let e=(i||"").toUpperCase(),n=/\bA ?(319|320|321|332|333|359)/.exec(e);return n?"A"+n[1]:/A33\d/.test(e)?"A332":/A35\d/.test(e)?"A359":/787-?(9|10)|B789/.test(e)?"B789":/787|B78/.test(e)?"B788":/B76|767/.test(e)?"B763":/B77|777/.test(e)?"B772":/MAX|7M8/.test(e)?"B7M8":/B73|737/.test(e)?"B737":t?"B788":"A320"}var hu={},uu=null;function sv(i){if(hu[i])return hu[i];let[t,e,n,s,r]=iv[i],a=e>50,o=a?5.4:3.95,l=Gd({l:e,b:n,sw:s,epos:[r],yc:o},t,1),h=l.g,[u,c]=h.fus,f=(p,_,m,g)=>g?[-p,_,-m]:[-p,_,-m-e/2],d=p=>p===fe.cola;return hu[i]={l:e,b:n,r:l.r,yc:o,ancho:a,fus:Ni(h,(p,_)=>_<u*c,f,p=>[(h.P[p*3+2]+e/2)/e,1-p%c/(c-1)]),cola:Ni(h,(p,_)=>_>=u*c&&d(p),f),res:Ni(h,(p,_)=>_>=u*c&&!d(p),f)}}function Hd(i){let t=sv(i),e=new an,{l:n,r:s,ancho:r}=t;uu=uu||Us();let a=new ze({color:"#fff",roughness:.3,metalness:.06}),o=new ze({color:"#5a6672",roughness:.32,side:qe});for(let[l,h]of[[t.fus,a],[t.cola,o],[t.res,uu]]){let u=new he(l,h);u.castShadow=!0,u.matrixAutoUpdate=!1,e.add(u)}return e.userData={tipo:i,r:s,l:n,b:t.b,ancho:r,p:r?7:5,ponAero(l){e.userData.al!==l&&(e.userData.al=l,a.map=nv(l,r,n,s),a.needsUpdate=!0,o.color.set((fu[l]||[])[2]||"#5a6672"))}},e.userData.ponAero(""),e}var me={22:{x:5.8,s:-1,r:1,fijo:[[6.4,-30.2],[-22,-39.7]],D:[-28,-39],f:[.707,.707],esc:[4,-5.5]},24:{x:44.4,s:-1,r:1,fijo:[[44.4,-37.5]],D:[37,-43],f:[0,1],esc:[7,0]},27:{x:132,s:-1,r:-1,fijo:[[132,-39.5]],D:[124.5,-45],f:[0,1],esc:[7,0]},17:{x:28.5,s:1,r:1,fijo:[[28.5,36]],D:[36,41.5],f:[0,-1],esc:[-7,0]},15:{x:94.4,s:1,r:1,fijo:[[94.4,34]],D:[102,40],f:[0,-1],esc:[-7,0]},19:{x:5.8,s:1,r:0,fijo:[[6.4,33],[-8.5,33]],D:[-14,53],f:[1,0],esc:[0,-7]},20:{x:0,s:0,r:0,fijo:[[-21,0]],D:[-26.5,5],f:[1,0],esc:[0,-7]}},di=26,nn={B6:{x:1.6,z:-6,e:"z",a:3.2},B7:{x:1.6,z:7.6,e:"z",a:3.2},B5:{x:40.5,z:-11.95,e:"x",a:4.7},B3:{x:55.4,z:-11.15,e:"x",a:6.3},B1:{x:143.3,z:-11,e:"x",a:6.6},B8:{x:23.3,z:12.15,e:"x",a:4.3},B9:{x:55.4,z:11.3,e:"x",a:6},B10:{x:132.5,z:11.4,e:"x",a:5.8},B4:{x:50.85,z:-.7,e:"z",a:5.3},B2:{x:127.5,z:6.1,e:"z",a:7},A21:{x:36,z:-9.6,e:"z",a:1.8},A18:{x:36,z:10,e:"z",a:1.8}},De={A16:{x:33.8,z:-3.9,e:"x",a:2.2},A17:{x:37,z:-1.6,e:"z",a:2.2},A22:{x:37,z:2.4,e:"z",a:2.2},A23:{x:33.8,z:4.1,e:"x",a:2.8},A13:{x:46.8,z:-5.9,e:"z",a:2.4},A10:{x:80.7,z:-5.9,e:"z",a:2.4}},On={A24:{x:47.3,z:5.8,e:"z",a:2.4},A20:{x:95,z:5.8,e:"z",a:2.4},A1:{x:129.8,z:-6.8,e:"z",a:2.4},A12:{x:49.5,z:-4.75,e:"x",a:2.2},A28:{x:82,z:5.8,e:"z",a:2.4}},An={A14:{x:33.8,z:-12.9,e:"x",a:1.8},A15:{x:33.8,z:-7.2,e:"x",a:1.8},A7:{x:88.6,z:-7.6,e:"x",a:1.8},A8:{x:88.6,z:-12.9,e:"x",a:1.8}},Ir={x:5.1,A:[4.9,7.6],B:[-1.35,1.35]},sn={PA:{x:5.1,z:6.25,e:"x",a:2.6},PB:{x:5.1,z:0,e:"x",a:2.6}},mn={};for(let i in me){let t=me[i];mn["D"+i]=t.s?{x:t.x,z:t.s*14.3,e:"z",a:2.6,f:0,p:i}:{x:0,z:0,e:"x",a:2.6,f:0,p:i},t.r&&(mn["E"+i]={x:t.x,z:t.s*14.3,e:"z",a:2.6,f:1,p:i})}var Xa={T:[[0,3.2,-6,2.2]],P:[[0,3.2,2.2,7.6]],R0:[[0,3.2,-14.3,-6],[3.2,40.5,-14.3,-9.6]],R1:[[40.5,55.4,-14.3,-9.6],[48.2,53.5,-9.6,-.7]],R2:[[55.4,92,-14.3,-8],[92,124,-14.3,-5.3],[124,143.3,-14.3,-7.7],[124,131,-7.7,6.1]],R3:[[143.3,150,-14.3,-7.7]],L0:[[0,3.2,7.6,14.3],[3.2,23.3,10,14.3]],L1:[[23.3,55.4,10,14.3],[48.2,53.5,-.7,10]],L2:[[55.4,92,8.3,14.3],[92,124,7.1,14.3],[124,132.5,8.5,14.3],[124,131,6.1,8.5]],L3:[[132.5,150,8.5,14.3]],H:[[3.2,39.6,-9.6,10]]},Wd={R:[[0,-12],[38,-12],[56,-11.2],[89,-11.2],[93,-12.4],[122,-12.4],[126,-11],[150,-11]],L:[[0,12.15],[52,12.15],[57,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[150,11.4]]},Pr=(i,t)=>{let e=Wd[i];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let s=e[n-1],r=e[n];return s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])}return e[e.length-1][1]};function rv(i,t,e){let n=[[t,Pr(i,t),0,0,1.3]],s=Wd[i].filter(r=>r[0]>Math.min(t,e)+.5&&r[0]<Math.max(t,e)-.5);e<t&&s.reverse();for(let r of s)n.push([r[0],r[1],0,0,1.3]);return n.push([e,Pr(i,e),0,0,1.3]),n}function Xd(i,t){let e=me[i],n=t?-.1:-1.25,s=e.fijo,r=e.s*16.5,a=[];a.push([e.D[0],e.D[1],0,n,.25]);for(let o=s.length-1;o>=0;o--)a.push([s[o][0],s[o][1],0,o===s.length-1?n*.45:n*.2,.7]);return e.s?a.push([e.x,r,0,0,.7],[e.x,e.s*14.3,0,0,.6]):a.push([0,0,0,0,.6]),a}function qd(i,t,e,n){let s=Xd(i,t),r=s.length,a,o=me[i];o.s?(a={s:o.s<0?"R":"L",x:o.x},s.push([o.x,Pr(a.s,o.x),0,0,1])):(a={s:"T",x:1.6},s.push([1.6,0,0,0,.5]));let l=h=>{let u=rv(a.s,a.x,h);u.shift(),s.push(...u),a.x=h};for(let h of n){let u=nn[h];if(u)if(h==="B6"||h==="B7"){let c=h==="B6"?"R":"L";a.s==="T"?(s.push([u.x,u.z,0,0,.8],[1.6,Pr(c,1.6),0,0,1]),a={s:c,x:1.6}):(l(1.6),s.push([u.x,u.z,0,0,.8]),a={s:"T",x:1.6})}else if(u.e==="z"){l(u.x);let c=a.s==="R"?"L":"R";s.push([u.x,u.z,0,0,.85],[u.x,Pr(c,u.x),0,0,1.2]),a={s:c,x:u.x}}else l(u.x),s[s.length-1][1]=u.z,s[s.length-1][4]=.85}return a.s==="T"&&(a={s:e[e.length-1]==="R3"?"R":"L",x:1.6},s.push([1.6,Pr(a.s,1.6),0,0,1])),l(150),{P:s,tope:r-1}}var Fe={22:{f:1,r:[.3,33.6,-14,-1.7],bl:[{a:-3.4,x0:10.5,x1:31.5,z0:-12.6,z1:-5.2}],g:5.8},24:{f:1,r:[34.1,88.4,-14,-6.1],bl:[{a:-7.1,x0:50,x1:87,z0:-12.9,z1:-8.6}],g:44.4},27:{f:1,r:[88.8,143,-14,-7],bl:[{a:-8,x0:92,x1:126,z0:-12.9,z1:-9.4}],g:132},17:{f:1,r:[22.1,61.8,6,14],bl:[{a:7,x0:35,x1:60,z0:8.5,z1:12.9}],g:28.5},15:{f:1,r:[62.2,97,6,14],bl:[{a:7,x0:64.5,x1:88,z0:8.5,z1:12.9}],g:94.4},P:{f:0,r:[3.3,35.9,-9.5,9.9],bl:[{a:-2.3,x0:8,x1:34.5,z0:-8.7,z1:-3.8},{a:3,x0:8,x1:34.5,z0:4.5,z1:9.2}],g:5}},Lr=3.3;function Yd(i){let t=[];for(let r of i.bl)for(let a=r.x0;a<=r.x1+.01;a+=Lr)for(let o of[-1,1])for(let l=r.z0;l<=r.z1+.01;l+=.62)t.push([a+o*1.15,l,a+o*.42,o,r.a,1]);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=t.length-1;r>0;r--){let a=Math.floor(n()*(r+1));[t[r],t[a]]=[t[a],t[r]]}let s=t.length;for(let r=0;r<160;r++){let a=i.bl[r%i.bl.length],o=a.x0-1.4+n()*(a.x1-a.x0),l=(n()-.5)*1.3;t.push([o,a.a+l,o,n()*6.28,a.a,0])}return t.sillas=s,t}var Me=(i,t,e=1)=>[i,t,1,0,e];function dc(i,t){let e=[Me(150,11.6,1.6),Me(99,11.6,1.4),Me(99,4.1,1)],n=[Me(150,-3.6,1.8),Me(103,-3.6,1.4),Me(97,-4.8,.7)];if(i==="27")return[Me(150,-3.6,1.8),Me(129.8,-3.6,1),Me(129.8,-6.8,.7),Me(129.8,-8,.4)];if(i==="15")return[...e,Me(95,4.1,.8),Me(95,5.8,.7),Me(95,7,.4)];let s=t==="nal"?e:[Me(150,-3.6,1.8),Me(98.6,-3.6,1.2),Me(98.6,4.1,1)],r=[...s,Me(37,4.1,.7),Me(37,2.4,.6)];if(i==="17")return t==="nal"?[...e,Me(33.8,4.1,.8),Me(31.5,4.1,.5),Me(31.5,7,.4)]:[...s,Me(47.3,4.1,.7),Me(47.3,5.8,.7),Me(47.3,7,.4)];let a=t==="nal"?[...r,Me(37,-1.6,.6)]:[...n,Me(49.5,-4.75,.6)];return i==="22"?[...a,Me(37,t==="nal"?-3.9:-4.3,.6),Me(33.8,-3.9,.6),Me(32.6,-3.9,.4)]:i==="24"?t==="nal"?[...a,Me(37,-4.6,.6),Me(46.8,-4.6,.6),Me(46.8,-5.9,.7),Me(46.8,-7.1,.4)]:[...n,Me(80.7,-4.8,.7),Me(80.7,-5.9,.7),Me(80.7,-7.1,.4)]:[...r,Me(37,.4,.4),Me(32.6,.4,.3),[22.6,.4,0,0,.3],[20.4,.4,0,0,.4]]}var $d=i=>{let t={...De,...On};return Object.keys(t).filter(e=>i.some(n=>n[2]>.9&&Math.hypot(n[0]-t[e].x,n[1]-t[e].z)<.3))};function jd(i,t,e,n){let s=me[i],r=[];if(i==="20")r.push([6.9,n,0,0,.4],[6.9,0,0,0,.4],[5.1,0,0,0,.5],[1.6,0,0,0,.6]);else if(i==="19")r.push([6.9,n,0,0,.4],[6.9,6.25,0,0,.4],[5.1,6.25,0,0,.5],[1.6,6.25,0,0,.6],[1.6,7.6,0,0,.8],[1.6,12.15,0,0,1],[5.8,12.15,0,0,.8]);else{let o=s.x,l=s.s,h=s.r,u=c=>l*c;r.push([o,n+l*.6,1,0,.3],[o,u(12),1,0,.35],[o,u(14.3),1,0,.5],[o,u(17.6),1,0,.6],[o+h*2.2,u(17.6),1,0,.6],[o+h*(2.2+di),u(17.6),.5,0,.6],[o+h*(3.6+di),u(17.6),.5,0,.4],[o+h*(3.6+di),u(15.5),.5,0,.4],[o+h*(2.2+di),u(15.5),.5,0,.6],[o+h*2.2,u(15.5),0,0,.6])}let a=Xd(i,t).reverse();if(s.r&&a.splice(0,1),e){let o=s.fijo[s.fijo.length-1],[l,h]=s.esc;a.pop(),a.push([o[0]+l*.25,o[1]+h*.25,0,-.6,.4],[o[0]+l*1.5,o[1]+h*1.5,0,-4.7,.4],[o[0]+l*2,o[1]+h*2,0,-4.7,.4])}return r.push(...a),r}function Ui(i){let t=i.length,e=new Float32Array(t),n=[],s=(r,a)=>{let o=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(o,l)||1;return[o/h,l/h]};for(let r=1;r<t;r++)e[r]=e[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1],(i[r][2]-i[r-1][2])*4+i[r][3]-i[r-1][3]);for(let r=0;r<t;r++){let a=r?s(i[r-1],i[r]):s(i[0],i[1]),o=r<t-1?s(i[r],i[r+1]):a,l=-(a[1]+o[1]),h=a[0]+o[0],u=Math.hypot(l,h);if(u<.3)l=-a[1],h=a[0];else{let c=Math.max(.6,u/2);l=l/u/c,h=h/u/c}n.push([l*i[r][4],h*i[r][4]])}return{P:i,S:e,O:n,L:e[t-1]}}function $i(i,t,e,n){let{P:s,S:r,O:a}=i,o=1,l=s.length;for(t=Math.max(0,Math.min(i.L,t));o<l-1&&r[o]<t;)o++;let h=s[o-1],u=s[o],c=r[o]>r[o-1]?(t-r[o-1])/(r[o]-r[o-1]):0,f=a[o-1],d=a[o],p=h[0]+f[0]*e,_=h[1]+f[1]*e,m=u[0]+d[0]*e,g=u[1]+d[1]*e;return n.x=p+(m-p)*c,n.z=_+(g-_)*c,n.f=h[2]+(u[2]-h[2])*c,n.h=h[3]+(u[3]-h[3])*c,n.g=Math.atan2(m-p,g-_),n}var pi=13.15,Je=14.05,av=[[150,-14.3],[158,-26.8],[672.1,-35.1],[912.2,-35.6],[912.5,-6],[858,-4.4],[858,8.4],[759.3,9],[685.6,-3.5],[600.7,9.5],[589.6,31.1],[589.6,66.4],[406.6,67.1],[396.3,68.1],[387.2,72.9],[377.5,83.3],[372.5,94.9],[373,187.7],[314.9,188.8],[315.5,238.1],[354.8,237.4],[357,329.9],[247.8,332.2],[-6.3,332.9],[-7,293.9],[64.3,291.3],[226.7,289.7],[242.2,286.3],[255.7,279.6],[265.2,272.2],[272.4,265.3],[277.5,257.1],[282.9,245.6],[285.7,234.1],[285.3,159.8],[287.3,82.7],[285.9,64.6],[283.8,54.5],[280.4,47.1],[275.5,39.2],[268.5,31.7],[260.8,25.2],[252.7,19.7],[243.3,15.1],[228.3,14.3],[150,14.3]];function Zd(i,t,e,n,s){let r=new an,a=new i;s.add(r);let o=(R,P={})=>new ze({color:R,roughness:.5,...P}),l=R=>(R.wrapS=R.wrapT=bi,R),h=l(t(64,64,(R,P)=>{let D=R.createLinearGradient(0,0,P,0);D.addColorStop(0,"#c9ccce"),D.addColorStop(.12,"#f3f4f4"),D.addColorStop(.5,"#eceeee"),D.addColorStop(.88,"#f3f4f4"),D.addColorStop(1,"#b9bdc0"),R.fillStyle=D,R.fillRect(0,0,P,P)})),u=l(t(256,256,(R,P)=>{R.fillStyle="#d3d5d5",R.fillRect(0,0,P,P);for(let D=0;D<900;D++){let q=180+Math.random()*50|0;R.fillStyle=`rgba(${q},${q},${q},.18)`,R.fillRect(Math.random()*P,Math.random()*P,3,14)}R.fillStyle="#a9adaf";for(let D=0;D<8;D++)R.fillRect(D*32,0,2,P);R.fillRect(0,0,P,2)})),c={blanco:o("#eef0f0",{roughness:.42,metalness:.12}),lamina:o("#ffffff",{map:h,roughness:.42,metalness:.2}),techo:o("#ffffff",{map:u,roughness:.75}),alero:o("#dfe1e1",{roughness:.8}),vid:o("#24435a",{roughness:.07,metalness:.55,emissive:"#ffdca6",emissiveIntensity:0}),aire:o("#b4b9bb",{roughness:.6,metalness:.25}),rej:o("#4b5155",{roughness:.8}),puenteV:Us()},f={vid:c.vid.clone(),blanco:c.blanco.clone(),techo:c.techo.clone(),muro:o("#a9acad",{roughness:.85})},d=(R,P,D,q,F,tt,J,et=1)=>{let lt=new We(Math.abs(D-P),Math.abs(F-q),Math.abs(J-tt));lt.translate((P+D)/2,(q+F)/2,(tt+J)/2);let ut=lt.attributes.position,Tt=lt.attributes.normal,dt=lt.attributes.uv;for(let yt=0;yt<ut.count;yt++){let It=Math.abs(Tt.getX(yt))>.5?ut.getZ(yt):ut.getX(yt),Nt=Math.abs(Tt.getY(yt))>.5?ut.getZ(yt):ut.getY(yt);dt.setXY(yt,It/et,Nt/et)}a.pon(R,lt)},p=4.7,_=4.7+4;for(let R of[-1,1]){let P=(D,q)=>R<0?[-q,-D]:[D,q];for(let[D,q]of[[p-.62,p+.12],[_-1,_+.12]])d(c.blanco,-.35,150,D,q,...P(14.3,14.3+.38));for(let[D,q]of[[p+.12,_-1],[_+.12,pi]])d(c.vid,0,150,D,q,...P(14.3+.07,14.3+.13));for(let D=0;D<=150;D+=3.8)if(!Object.values(me).some(q=>q.s===R&&Math.abs(q.x-D)<1.9))for(let[q,F]of[[p+.12,_-1],[_+.12,pi]])d(c.blanco,D-.05,D+.05,q,F,...P(14.3+.13,14.3+.3));d(c.blanco,-2,150,pi,Je,...P(14.3+1.5,14.3+2)),d(c.alero,-2,150,pi,pi+.08,...P(14.3-.2,14.3+1.9))}for(let[R,P]of[[p-.62,p+.12],[_-1,_+.12]])d(c.blanco,-.4,0,R,P,-14.3-.38,14.3+.38);for(let[R,P]of[[p+.12,_-1],[_+.12,pi]]){d(c.vid,-.13,-.07,R,P,-14.3,R<_?-1.35:14.3),R<_&&d(c.vid,-.13,-.07,R,P,1.35,14.3);for(let D=-14.3;D<=14.3;D+=3.575)(Math.abs(D)>1.5||R>_)&&d(c.blanco,-.3,-.13,R,P,D-.05,D+.05)}d(c.blanco,-2,-1.5,pi,Je,-14.3-2,14.3+2),d(c.alero,-2,.2,pi,pi+.08,-14.3,14.3),d(c.techo,-1.6,150,Je-.25,Je-.12,-14.3-1.6,14.3+1.6,6);for(let R=9;R<136;R+=18)d(c.blanco,R,R+13,Je-.12,Je+.55,-1.5,1.5),d(c.vid,R+.25,R+12.75,Je+.55,Je+.72,-1.25,1.25);[[14,-8,5],[33,8.5,4],[41,8.5,3],[58,-9,6],[76,8,5],[87,-8.5,3.4],[104,8.6,6],[121,-8.4,5],[134,8.2,3.6]].forEach(([R,P,D])=>{d(c.aire,R,R+D,Je-.1,Je+1.5,P-1.3,P+1.3),d(c.rej,R+.3,R+D-.3,Je+.3,Je+1.2,P-1.33,P+1.33);for(let q=R+1;q<R+D-.6;q+=1.7){let F=new Mn(.6,.6,.18,14);F.translate(q,Je+1.58,P),a.pon(c.rej,F)}});for(let R of[-5.2,5.2])d(c.aire,6,142,Je-.1,Je+.22,R-.3,R+.3);for(let R in me){let P=me[R];if(!P.r)continue;let D=P.s,q=P.r>0?P.x-2.3:P.x-di-4.5,F=P.r>0?P.x+di+4.5:P.x+2.3,tt=(et,lt)=>D<0?[-lt,-et]:[et,lt],J=19;for(let[et,lt,ut]of[[c.lamina,p-.9,p+.75],[c.vid,p+.75,p+2.1],[c.lamina,p+2.1,_+.75],[c.vid,_+.75,_+2.1],[c.lamina,_+2.1,_+3]]){d(et,q,F,lt,ut,...tt(J-.12,J));for(let Tt of[q,F])d(et,Tt-(Tt===F?.12:0),Tt+(Tt===q?.12:0),lt,ut,...tt(14.3+.4,J))}d(c.blanco,q-.2,F+.2,_+3,_+3.2,...tt(14.3+.35,J+.25)),d(c.alero,q,F,p-.95,p-.88,...tt(14.3+.35,J))}let m=(R,P,D,q,F,tt,J)=>{let et=D[0]-P[0],lt=D[2]-P[2],ut=Math.hypot(et,lt)||1,Tt=new We(F-q,J-tt,ut),dt=Tt.attributes.uv,yt=Tt.attributes.position,It=Tt.attributes.normal;for(let Nt=0;Nt<yt.count;Nt++)dt.setXY(Nt,yt.getZ(Nt)*1.4,yt.getY(Nt));Tt.translate((q+F)/2,(tt+J)/2,0),Tt.rotateX(-Math.atan2(D[1]-P[1],ut)),Tt.rotateY(Math.atan2(et,lt)),Tt.translate((P[0]+D[0])/2,(P[1]+D[1])/2,(P[2]+D[2])/2),a.pon(R,Tt)},g=(R,P,D,q)=>{let F=Ni(fs[R]),tt=new he(F,c.puenteV);return tt.position.set(P,D,q),tt.castShadow=!0,r.add(tt),tt};for(let R in me){let P=me[R],D=[P.s?[P.x,4.7,P.s*(P.r?18.9:14.3+.3)]:[-.3,4.7,0]];P.fijo.forEach((F,tt)=>D.push([F[0],4.7-(tt===P.fijo.length-1?.5:.2),F[1]]));for(let F=1;F<D.length;F++){let tt=D[F-1],J=D[F];for(let et of[-1,1]){let lt=et<0?[-1.5,-1.4]:[1.4,1.5];m(c.lamina,tt,J,...lt,-.4,.85),m(c.vid,tt,J,...lt,.85,2.05),m(c.lamina,tt,J,...lt,2.05,2.8)}m(c.blanco,tt,J,-1.62,1.62,2.8,2.95),m(c.alero,tt,J,-1.5,1.5,-.55,-.4)}let q=D[D.length-1];g("rotonda",q[0],q[1]-4.25,q[2]),D.length>2&&g("rotonda",D[1][0],D[1][1]-4.25,D[1][2]).scale.set(.86,.985,.86)}a.a(r);for(let R of r.children)R.castShadow=!1,R.renderOrder=3;let S={},A=Ni(fs.tunel,void 0,(R,P,D)=>[-R,P,-D]),y=Ni(fs.cabina),M=Ni(fs.bogie);for(let R in me){let P=new he(A,c.puenteV),D=new he(A,c.puenteV),q=new he(y,c.puenteV),F=new he(M,T());P.renderOrder=D.renderOrder=q.renderOrder=3;for(let tt of[P,D,q,F])tt.castShadow=!0;r.add(P,D,q),n.add(F),S[R]={t:P,t2:D,c:q,r:F}}function T(){return T.m=T.m||Us()}function x(R,P,D,q){let F=S[R],tt=[q[1],-q[0]],J=[D[0]+tt[0]*2.62,D[1],D[2]+tt[1]*2.62],et=J[0]-P[0],lt=J[1]-P[1],ut=J[2]-P[2],Tt=Math.hypot(et,ut),dt=Math.hypot(Tt,lt),yt=Math.atan2(et,ut),It=-Math.atan2(lt,Tt),Nt=.52;F.t.position.set(...P),F.t.rotation.set(It,yt,0,"YXZ"),F.t.scale.set(1.04,1.05,dt*(Nt+.06)),F.t2.position.set(P[0]+et*Nt,P[1]+lt*Nt,P[2]+ut*Nt),F.t2.rotation.set(It,yt,0,"YXZ"),F.t2.scale.set(.92,.96,dt*(1-Nt)),F.c.position.set(...J),F.c.rotation.y=Math.atan2(tt[0],tt[1]),F.r.position.set(P[0]+et*.74,0,P[2]+ut*.74),F.r.rotation.y=yt}let E=new he(new We(152,Je,14.3*2+3.6),new on({colorWrite:!1,depthWrite:!1}));E.position.set(150/2-1,Je/2,0),E.castShadow=!0,s.add(E);let L=new an;s.add(L);{let R=av,P=new _r(R.map(ut=>new Ft(ut[0],-ut[1]))),D=new i,q=(ut,Tt,dt,yt)=>R.forEach((It,Nt)=>{if(Nt===R.length-1)return;let Rt=R[(Nt+1)%R.length],Zt=Rt[0]-It[0],le=Rt[1]-It[1],vt=Math.hypot(Zt,le),$t=le/vt*Tt,ce=-Zt/vt*Tt,te=[It[0]+$t,It[1]+ce],be=[Rt[0]+$t,Rt[1]+ce],de=new Ge,Oe=[te[0],dt,te[1],be[0],dt,be[1],be[0],yt,be[1],te[0],dt,te[1],be[0],yt,be[1],te[0],yt,te[1]];de.setAttribute("position",new ge(Oe,3)),de.setAttribute("uv",new ge([0,0,vt/6,0,vt/6,1,0,0,vt/6,1,0,1],2)),de.computeVertexNormals(),D.pon(ut,de)});for(let ut in f)f[ut].side=qe;q(f.muro,0,0,p-.6),q(f.blanco,.35,p-.6,p+.12),q(f.vid,.1,p+.12,_-1),q(f.blanco,.35,_-1,_+.12),q(f.vid,.1,_+.12,pi),q(f.blanco,1.9,pi,Je);let F=new _a(P);F.rotateX(-Math.PI/2),F.translate(0,Je-.1,0);let tt=F.attributes.uv,J=F.attributes.position;for(let ut=0;ut<tt.count;ut++)tt.setXY(ut,J.getX(ut)/6,J.getZ(ut)/6);D.pon(f.techo,F);let et=[[300,20],[366,20],[366,300],[300,300]],lt=(ut,Tt,dt,yt,It,Nt,Rt)=>D.caja(ut,Tt,dt,yt,It,Nt,Rt);lt(f.vid,300,366,Je,20.4,-22,308),lt(f.blanco,297,369,20.4,21.8,-25,311),lt(f.vid,420,900,Je,17.6,-26,-4),lt(f.blanco,418,902,17.6,18.8,-28,-2);for(let ut=165;ut<290;ut+=18)lt(f.vid,ut,ut+13,Je,Je+.7,-8,-5);for(let ut=30;ut<290;ut+=24)lt(f.vid,308,358,21.8,22.8,ut,ut+3);for(let ut=20;ut<240;ut+=18)lt(f.vid,ut,ut+13,Je,Je+.7,309,312);D.a(L)}let I={blanco:.1,lamina:.05,techo:.035,alero:0,vid:.03,aire:.05,rej:.03,puenteV:.1},N=-1;function U(R){if(R!==N){N=R;for(let P in I){let D=c[P],q=Math.pow(1-R,1.35)*(1-I[P])+I[P],F=R>.01;D.transparent!==F&&(D.transparent=F,D.needsUpdate=!0),D.opacity=P==="vid"?q*.86+0:q,P==="vid"&&!D.transparent&&(D.transparent=!0,D.needsUpdate=!0),D.depthWrite=!F,D.visible=D.opacity>.004}}}return U(0),{C:r,Q:L,ponTrans:U,ponTunel:x,noche(R){c.vid.emissiveIntensity=.55*R,f.vid.emissiveIntensity=.6*R},som:E}}var ov=280,gu={22:[-8,-7,0,-1,-1,0],24:[14,-25,1,0,0,-1],27:[84,-25,1,0,0,-1],17:[48,25,1,0,0,1],15:[113,25,1,0,0,1],19:[11,41,0,1,-1,0],20:[-8,9,0,1,-1,0]},Jd=[["tractor",0],["banda",4],["planta",7.4],["comida",11],["gasolina",14.8],["carros",18.2]],pu=Math.hypot,mu=(i,t,e)=>Math.max(t,Math.min(e,i));function lv(i){for(let e=0;e<3;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1],o=pu(a[0]-r[0],a[1]-r[1]),l=Math.min(.25,5/(o||1));s&&n.push([r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l]),s<i.length-2&&n.push([a[0]-(a[0]-r[0])*l,a[1]-(a[1]-r[1])*l])}n.push(i[i.length-1]),i=n}let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+pu(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{P:i,S:t,L:t[t.length-1]}}function du(i,t){t=mu(t,0,i.L);let e=1;for(;e<i.S.length-1&&i.S[e]<t;)e++;let n=i.P[e-1],s=i.P[e],r=(t-i.S[e-1])/(i.S[e]-i.S[e-1]||1),a=pu(s[0]-n[0],s[1]-n[1])||1;return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,(s[0]-n[0])/a,(s[1]-n[1])/a]}var pc=class{constructor(t,e,n){this.E=t,this.EQ=e,this.G=n,this.c={},this.o={}}puesto(t,e){let n=gu[t],s=Jd.find(a=>a[0]===e)[1],r=e==="carros"?2:e==="gasolina"?-.5:0;return[n[0]+n[2]*s-n[4]*r,n[1]+n[3]*s-n[5]*r,n[4],n[5]]}tarea(t,e,n){let s=e.userData,r=t+s.tipo+n;if(this.c[r])return this.c[r];let a=me[t],o=a.f,l=[o[1],-o[0]],h=s.o,u=(A,y)=>[h[0]+o[0]*A+l[0]*y,h[1]+o[1]*A+l[1]*y],c=s.r,f=s.b/2,d=this.puesto(t,n[0]==="b"&&n!=="banda"?"banda":n.replace("2","")),p,_=[],m,g=s.ancho;if(n==="tractor")p=[...u(2.6,0),-o[0],-o[1]],m=u(15,0);else if(n==="planta")p=[...u(3,-5.4),-o[0],-o[1]],m=u(11,-7);else if(n==="comida")p=[...u(-s.p,-(c+4.4)),l[0],l[1]],m=u(-s.p+1.5,-(c+15));else if(n==="banda")p=[...u(-s.l*.31,-(c+4.7)),l[0],l[1]],m=u(-s.l*.31+3,-(c+15));else if(n==="carros")p=[...u(-s.l*.31-1.5,-(c+10)),-o[0],-o[1]],m=u(-s.l*.31+17,-(c+11));else{let A=Math.max(c+13.2,.6*f),y=-(s.l*.285+A*.55);p=[...u(y,-A),-o[0],-o[1]],m=u(y+17,-A-1)}let S=lv([[d[0],d[1]],[d[0]+d[2]*8,d[1]+d[3]*8],..._,m,[p[0],p[1]]]);return this.c[r]={P:p,c:S,S:d}}mueve(t,e,n,s,r=1){let a=t.c.L/(ov*r);if(e<=n-a||e>=s+a)return[...t.S,0];if(e<n)return[...du(t.c,(1-(n-e)/a)*t.c.L),1];if(e<=s)return[...t.P,2];let o=t.c.L-(e-s)/a*t.c.L,l=du(t.c,o),h=t.c.L-o,u=mu((h-7)/6,0,1),c=Math.atan2(l[2],l[3]),f=c+Math.PI*u*u*(3-2*u);return[l[0],l[1],Math.sin(f),Math.cos(f),1]}pinta(t,e,n,s){let{EQ:r,G:a}=this,o=(et,lt)=>r.pon(et,lt[0],lt[1],lt[2],lt[3]);if(!e||!n){for(let[et]of Jd)o(et,this.puesto(t,et));return}let l=n.userData,h=me[t],u=h.f,c=[u[1],-u[0]],f=(1-e.entra)*70,d=l.o,p=(et,lt)=>[d[0]+u[0]*et+c[0]*lt,d[1]+u[1]*et+c[1]*lt],_=l.r,m=l.b/2,g=e.llega===null?-1e9:e.llega+2.6,S=e.sale,A=S-g>95,y=(et,lt,ut)=>{let Tt=g+et,dt=Math.min(S-lt,1e8);return A?s<g+ut+8?[Tt,g+ut]:e.emb?[S-lt-ut+4,dt]:[1e8,1e9]:dt-Tt>3?[Tt,dt]:[Tt,Tt+Math.max(2,S-Tt-3)]},M=(et,lt,ut)=>{let Tt=this.tarea(t,n,et),dt=this.mueve(Tt,s,lt[0],lt[1],ut);return o(et.replace("2",""),dt),dt},T=y(1.3,6,24),x=y(1.8,6.5,22),E=y(1,4.6,25),L=y(3.5,14,18),I=e.emb?A?[S-34,S-17]:[Math.max(g+5,S-34),Math.max(g+12,S-15)]:[1e8,1e9],N=M("banda",T),U=M("carros",x);M("planta",E),M("comida",L);let R=M("gasolina",I),P=this.tarea(t,n,"tractor");if(e.emb&&s>S-9&&s<S+3){let et=S+2.55;if(s<S)o("tractor",this.mueve(P,s,S-6,1e9));else if(s<et){let lt=p(2.6-f,0);r.pon("tractor",lt[0],lt[1],-u[0],-u[1])}else{let lt=p(2.6-f,0),ut=du(P.c,P.c.L*(1-(s-et)/.45)),Tt=mu((s-et)/.45,0,1);r.pon("tractor",lt[0]*(1-Tt)+ut[0]*Tt,lt[1]*(1-Tt)+ut[1]*Tt,ut[2]*-1*(1-Tt)-ut[2]*Tt,-ut[3])}if(s>S-6&&s<et){let lt=p(-2.4-f,0);r.pon("barra",lt[0],lt[1],u[0],u[1])}}else o("tractor",P.S);if(s>g+.9&&s<S-2)for(let[et,lt]of[[2.2,0],[-l.l*.5,m+1.4],[-l.l*.5,-m-1.4],[-l.l*.3,m*.36],[-l.l*.3,-m*.36],[-l.l-1.5,1.6],[-l.l-1.5,-1.6]]){let ut=p(et,lt);r.pon("cono",ut[0],ut[1],1,0)}let D=et=>Math.atan2(et[0],et[1]),q=(et,lt,ut={})=>{let Tt=this.o;Tt.x=et[0],Tt.z=et[1],Tt.f=0,Tt.h=-4.68,Tt.g=D(lt),Tt.m=0,Tt.s=0,Tt.pose=24,Tt.pose2=0,Tt.mz=0,Object.assign(Tt,ut),a.ponE("sen",Tt,{ar:ut.ar||"#24364f",ab:"#24364f",col:"#111827",pal:ut.pal})},F=[-u[0],-u[1]],tt=s<g+1.5&&s>g-5,J=e.emb&&s>S-3&&s<S+3;if(tt){let et=e.entra>.985,lt=(Math.sin(s*60*2.4)+1)/2,ut=p(8.5,0);q(ut,F,et?s<g+.5?{pose:30,pal:1}:{pose:24,pal:1}:{pose:28,pose2:29,mz:lt,pal:1})}for(let et of[-1,1])if(s<g+.8&&s>g-5||J){let lt=p(-l.l*.46-f,et*(m+2.2)),ut=f>.3&&f<69.7;q(lt,J&&!ut?[-c[0]*et,-c[1]*et]:J?F:u,ut?{m:1,s:f*1}:{pose:31,pal:1})}if(J){let et=f>.3&&f<69.7,lt=p(4.5-f,2.6);q(lt,F,et?{m:1,s:f}:{})}if(N[4]===2){let et=p(-l.l*.31+1.9,-(_+7.6));q(et,[-c[0],-c[1]]);let lt=s*60%14/14,ut=lt<.5?lt*2:2-lt*2,Tt=p(-l.l*.31-1.9,-(_+7+ut*1.9));q(Tt,lt<.5?[-c[0],-c[1]]:c,{m:1,s:ut*1.9})}if(R[4]===2){let et=[R[0]+c[0]*2.1,R[1]+c[1]*2.1];q(et,[-c[0],-c[1]],{ar:"#7a2e1f"})}}};function Kd(i,t,e,n){let s=y=>(y.wrapS=y.wrapT=bi,y),r=(()=>{let y=77;return()=>(y=y*16807%2147483647)/2147483647})(),a=s(t(1024,1024,(y,M)=>{y.fillStyle="#96989a",y.fillRect(0,0,M,M);for(let T=0;T<4;T++)for(let x=0;x<4;x++){let E=142+r()*18|0;y.fillStyle=`rgb(${E},${E+1},${E})`,y.fillRect(T*256,x*256,256,256)}for(let T=0;T<26e3;T++){let x=110+r()*80|0;y.fillStyle=`rgba(${x},${x},${x},.16)`,y.fillRect(r()*M,r()*M,2.4,2.4)}for(let T=0;T<26;T++){let x=r()*M,E=r()*M,L=20+r()*90,I=y.createRadialGradient(x,E,2,x,E,L);I.addColorStop(0,`rgba(60,58,54,${.05+r()*.09})`),I.addColorStop(1,"rgba(60,58,54,0)"),y.fillStyle=I,y.fillRect(x-L,E-L,L*2,L*2)}y.strokeStyle="rgba(58,60,62,.75)",y.lineWidth=2.4;for(let T=0;T<=4;T++)y.beginPath(),y.moveTo(T*256,0),y.lineTo(T*256,M),y.moveTo(0,T*256),y.lineTo(M,T*256),y.stroke()}));a.anisotropy=8;let o=(y,M={})=>new ze({color:y,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...M}),l={piso:new ze({map:a,roughness:.93}),am:o("#e9b90c"),ne:o("#17191b",{polygonOffsetFactor:-1}),bl:o("#eef0f0"),ro:o("#c4261d"),via:o("#63676b",{polygonOffsetFactor:-1})},h=new i,u=-190,c=420;h.losa(l.piso,u,c,-210,292,0,30);let p=(y,M,T,x,E=.012)=>{let L=T[0]-M[0],I=T[1]-M[1],N=Math.hypot(L,I)||1,U=-I/N*x/2,R=L/N*x/2,P=[[M[0]+U,M[1]+R],[T[0]+U,T[1]+R],[T[0]-U,T[1]-R],[M[0]-U,M[1]-R]],D=new Ge,q=[0,1,2,0,2,3].flatMap(F=>[P[F][0],E,P[F][1]]);D.setAttribute("position",new ge(q,3)),D.setAttribute("normal",new ge([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),D.setAttribute("uv",new ge(new Float32Array(12),2)),h.pon(y,D)},_=(y,M,T,x,E)=>{for(let L=0;L<M.length-(x?0:1);L++)p(y,M[L],M[(L+1)%M.length],T,E)},m=(y,M,T,x,E,L)=>{let I=Math.hypot(T[0]-M[0],T[1]-M[1]);for(let N=0;N<I;N+=E+L){let U=Math.min(I,N+E),R=P=>[M[0]+(T[0]-M[0])*P/I,M[1]+(T[1]-M[1])*P/I];p(y,R(N),R(U),x)}};for(let y in me){let M=me[y],T=M.f,x=[T[1],-T[0]],E=2.15,L=[M.D[0]-x[0]*E+T[0]*5,M.D[1]-x[1]*E+T[1]*5],I=(F,tt)=>[L[0]+T[0]*F+x[0]*tt,L[1]+T[1]*F+x[1]*tt];p(l.ne,I(1,0),I(-105,0),.55,.008),p(l.am,I(1,0),I(-105,0),.22,.014);for(let[F,tt]of[[-5.1,1.7],[-7.1,1.7]])p(l.ne,I(F,-tt-.1),I(F,tt+.1),.62,.009),p(l.bl,I(F,-tt),I(F,tt),.36,.015);let N=[[6,-5],[6,5],[-3,8.5],[-13,20.5],[-31,33],[-44,33],[-44,13],[-66,11],[-66,-11],[-44,-13],[-44,-33],[-31,-33],[-13,-20.5],[-3,-8.5]].map(F=>I(...F));for(let F=0;F<N.length;F++)p(l.bl,N[F],N[(F+1)%N.length],.34,.009),p(l.ro,N[F],N[(F+1)%N.length],.18,.014);let U=t(256,160,(F,tt,J)=>{F.fillStyle="#17191b",F.fillRect(0,0,tt,J),F.fillStyle="#f2c118",F.font="800 128px system-ui,sans-serif",F.textAlign="center",F.textBaseline="middle",F.fillText(y,tt/2,J/2+6)}),R=new he(new zn(4.6,2.9),new ze({map:U,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));R.rotation.set(-Math.PI/2,0,Math.atan2(T[0],T[1])+Math.PI,"YXZ"),R.rotation.set(-Math.PI/2,Math.atan2(-T[0],-T[1])+Math.PI,0,"YXZ");let P=I(-68,4.2);R.position.set(P[0],.016,P[1]),R.receiveShadow=!0,n.add(R);let D=gu[y],q=(F,tt)=>[D[0]+D[2]*F+D[4]*tt,D[1]+D[3]*F+D[5]*tt];_(l.bl,[q(-2.4,6),q(20.6,6),q(20.6,-9.6),q(-2.4,-9.6)],.14,1);for(let F of[2,5.6,9.2,12.9,16.5])p(l.bl,q(F,6),q(F,-9.6),.1)}for(let y of[-1,1]){let M=y*17.4;p(l.via,[3,M],[225,M],4.6,.006);for(let T of[-2.3,2.3])p(l.bl,[3,M+T],[225,M+T],.14);m(l.bl,[3,M],[225,M],.12,2,3)}for(let y of[-128,132])p(l.ne,[u,y],[c,y],.6,.008),p(l.am,[u,y],[c,y],.24,.014);h.a(n);for(let y of n.children)y.receiveShadow=!0;{let y=new i,M=new ze({roughness:.85,map:s(t(256,128,(I,N,U)=>{I.fillStyle="#a5a8a9",I.fillRect(0,0,N,U);for(let R=0;R<1800;R++){let P=140+r()*50|0;I.fillStyle=`rgba(${P},${P},${P},.25)`,I.fillRect(r()*N,r()*U,2,2)}I.fillStyle="rgba(70,74,77,.5)";for(let R=0;R<N;R+=64)I.fillRect(R,0,1.6,U);I.fillRect(0,U*.5,N,1.6)}))}),T=new ze({roughness:.55,metalness:.3,map:s(t(64,128,(I,N,U)=>{for(let R=0;R<U;R+=8)I.fillStyle="#c3c8cb",I.fillRect(0,R,N,8),I.fillStyle="#8e9598",I.fillRect(0,R+6,N,2)}))}),x=o("#e2a90f"),E=new ze({color:"#7e8689",metalness:.5,roughness:.45}),L=(I,N,U,R,P,D,q,F)=>{let tt=new We(U-N,P-R,q-D);tt.translate((N+U)/2,(R+P)/2,(D+q)/2);let J=tt.attributes.position,et=tt.attributes.normal,lt=tt.attributes.uv;for(let ut=0;ut<J.count;ut++)lt.setXY(ut,(Math.abs(et.getX(ut))>.5?J.getZ(ut):J.getX(ut))/F,J.getY(ut)/F);y.pon(I,tt)};L(M,1,150,0,4.7-.5,-12.6,12.6,8);for(let I of[-1,1])for(let N=0,U=5;U<144;U+=9.2,N++){let R=(P,D)=>I<0?[-D,-P]:[P,D];if(N%3!==2){L(T,U,U+4.2,0,3.5,...R(12.6,12.68),2),L(E,U-.12,U,0,3.62,...R(12.6,12.75),2),L(E,U+4.2,U+4.32,0,3.62,...R(12.6,12.75),2),L(E,U-.12,U+4.32,3.5,3.64,...R(12.6,12.75),2);for(let P of[-.5,4.7]){let D=new Mn(.09,.09,1.05,8);D.translate(U+P,.52,I*13.5),y.pon(x,D)}}else L(e.oscuro,U,U+1,0,2.15,...R(12.6,12.66),2),L(e.vidrio,U+1.8,U+4.4,1.2,2.3,...R(12.6,12.66),2),L(e.oscuro,U+1.75,U+4.45,1.15,2.35,...R(12.58,12.62),2);L(e.lampara,U+1.2,U+2.8,3.86,3.94,...R(12.6,12.95),2)}for(let I of[-1,1])for(let N of[3.98,4.1]){let U=new Mn(.05,.05,146,6);U.rotateZ(Math.PI/2),U.translate(150/2,N,I*12.8),y.pon(E,U)}for(let I=4;I<150;I+=9.2)for(let N of[-1,1])y.cil(e.col,I-1.9,N*13.9,.3,0,4.7-.5,12);y.a(n)}let g=new on({color:"#fff6df",toneMapped:!1}),S=new i,A=new ze({color:"#9aa1a5",metalness:.5,roughness:.5});for(let[y,M]of[[18,-32],[72,-33],[62,31],[-14,-14.5],[160,-34],[160,34]]){let T=new Mn(.16,.34,24,10);T.translate(y,12,M),S.pon(A,T),S.caja(A,y-1.7,y+1.7,23.6,23.9,M-.25,M+.25);for(let x=-1;x<=1;x++)for(let E of[-1,1])S.caja(g,y+x*1.1-.35,y+x*1.1+.35,23.9,24.4,M+E*.3-.08,M+E*.3+.08);S.cil(l.am,y,M,.62,0,.9,12)}return S.a(n),{foco:g}}var Qd=[[41.4,-3.6,0,"Baños de la sala C7/B7"],[41.6,5.4,0,"Baños de la sala C7/B7"],[136,-3.5,0,"Baños del pasillo a migración"],[141.8,-3.5,0,"Baños del pasillo a migración"],[48,-2.5,1,"Baños de la circulación internacional"],[48,1.4,1,"Baños de la circulación nacional"],[68.2,-2.5,1,"Baños de la circulación internacional"],[68.2,1.4,1,"Baños de la circulación nacional"]],gn={S1:{x:81.5,z:8.3,e:"z",a:1.7,n:"Hall de escaleras"},S2:{x:89.6,z:-6.2,e:"z",a:1.7,n:"Hall de ascensor"}},ds=.06;function tp(i,t,e){let n={z:(s,r,a,o=e-.04)=>i.caja(t.muro,s,r,0,o,a-ds,a+ds),x:(s,r,a,o=e-.04)=>i.caja(t.muro,s-ds,s+ds,0,o,r,a),zv:(s,r,a,o,l)=>{n.z(s,o,a),n.z(l,r,a),i.caja(t.muro,o,l,2.25,e-.04,a-ds,a+ds)},xv:(s,r,a,o,l)=>{n.x(s,r,o),n.x(s,l,a),i.caja(t.muro,s-ds,s+ds,2.25,e-.04,o,l)},s:(s,r,a,o)=>{i.caja(t.muro,s,r,0,e-.04,a,o),i.losa(t.tapa,s,r,a,o,e-.02)},wc(s,r,a,o){i.caja(t.base,s-.2-Math.abs(o)*.02,s+.2,0,.42,r-.2,r+.2),i.caja(t.base,s-a*.3-(a?.09:.2),s-a*.3+(a?.09:.2),.42,.85,r-o*.3-(o?.09:.2),r-o*.3+(o?.09:.2))},cub(s,r,a,o,l){let h=Math.round((a-r)/1),u=(a-r)/h,c=Math.sign(l-o),f=(d,p,_,m,g,S,A)=>s==="z"?i.caja(A,Math.min(_,m),Math.max(_,m),g,S,d,p):i.caja(A,d,p,g,S,Math.min(_,m),Math.max(_,m));for(let d=0;d<=h;d++)f(r+d*u-.02,r+d*u+.02,o,l,.15,2.05,t.tapa);for(let d=0;d<h;d++){let p=r+d*u;f(p,p+.2,l-.03,l,.15,2.05,t.tapa),f(p+.2,p+u-.05,l-.03,l,.18,1.95,d%3===1?t.puente:t.madera);let _=p+u/2,m=o+c*.42;s==="z"?n.wc(m,_,c,0):n.wc(_,m,0,c)}},lav(s,r,a,o,l){let h=Math.sign(l-o),u=(c,f,d,p,_,m,g)=>s==="z"?i.caja(g,Math.min(d,p),Math.max(d,p),_,m,c,f):i.caja(g,c,f,_,m,Math.min(d,p),Math.max(d,p));u(r,a,o,l,.78,.9,t.oscuro),u(r,a,o,o+h*.02,1.1,2.05,t.espejo);for(let c=r+.45;c<a-.2;c+=.9)u(c-.2,c+.2,o+h*.08,l-h*.06,.9,.94,t.base),u(c-.012,c+.012,o+h*.09,o+h*.12,.94,1.06,t.aluminio),u(c-.012,c+.012,o+h*.09,o+h*.2,1.05,1.07,t.aluminio)},asc(s,r,a,o,l){n.s(s,r,a,o);let h=(a+o)/2;if(l==="x-"||l==="x+"){let u=l==="x-"?s-.03:r+.03;for(let c of[-1,1])i.caja(t.aluminio,u-.02,u+.02,0,2.15,h+(c<0?-.6:.01),h+(c<0?-.01:.6));i.caja(t.oscuro,u-.03,u+.03,2.15,2.4,h-.75,h+.75)}},puerta(s,r,a){a==="z"?i.caja(t.oscuro,s-.5,s+.5,0,2.1,r-.09,r+.09):i.caja(t.oscuro,s-.09,s+.09,0,2.1,r-.5,r+.5)}};return n}function ep(i,t,e){let n={};for(let[s,r,a,o,l,h=1.7]of e){let u=n[s]=n[s]||new on({map:t(s,s==="Baños"?"#1457b8":s==="Comercio"?"#7c5a1e":"#374151","#fff",256,64),toneMapped:!1,side:qe}),c=new he(new zn(h,h/4),u);c.position.set(r,a,o),c.rotation.y=l,i.add(c)}}function np(i,t,e,n,s){let r=tp(i,t,e);for(let a of[-9.6,10])r.z(36.95,48.2,a);r.x(48.14,-9.6,10),r.x(39.6,-9.6,-2.3),r.x(39.6,3.1,10),r.s(44,48.08,-9.54,1.3),r.asc(39.8,42.5,-1.2,1.65,"x-"),r.puerta(48.2,-8.7,"x"),r.puerta(48.2,7.2,"x"),r.zv(39.6,44,-2.3,42.45,43.75),r.lav("z",-9.2,-4.6,39.66,40.2),r.cub("z",-9.5,-3.9,43.95,42.5),r.z(39.6,42.7,3.1),r.zv(39.6,44.4,4.4,41,42.5),r.lav("z",5.9,9.8,39.66,40.2),r.cub("z",5.2,9.9,44.35,42.9),r.s(44.4,45.8,2.8,9.94),r.s(45.8,48.08,5.4,9.94),r.zv(45.8,48.1,2.8,46.6,47.8),r.wc(46.4,4.9,0,-1),r.lav("x",47.2,47.9,5.34,4.95),r.s(53.5,75.5,-8,8.3),r.puerta(53.5,-7,"x"),r.z(75.5,84.4,-8),r.zv(75.5,84.4,8.3,gn.S1.x-.85,gn.S1.x+.85),r.s(82.9,84.4,2,8.24);for(let a of[-3.9,4.3])i.cil(t.col,78.6,a,.3,0,e,14);r.s(84.4,88.2,-8,8.3),r.zv(88.2,92,-6.2,gn.S2.x-.85,gn.S2.x+.85),r.x(91.94,-6.2,2),r.asc(89.3,91.6,-2,1,"x-"),r.s(88.2,92,2,8.3),r.zv(131,143.6,-7.7,138.1,139.9),r.s(131,132.5,-7.64,1.3),r.s(132.5,134.6,-4.3,1.3),r.xv(134.6,-7.7,-4.3,-7.3,-6),r.wc(133.1,-5,0,-1),r.lav("x",133.6,134.4,-4.36,-4.75),r.zv(134.6,138.2,-5.6,135.2,136.6),r.x(134.66,-5.6,1.3),r.lav("z",-3.8,1.1,134.72,135.2),r.cub("z",-4.6,1.2,138.2,136.85),r.s(138.2,139.6,-5.6,1.3),r.zv(139.6,143.6,-5.6,141.2,142.6),r.cub("z",-4.6,1.2,139.6,140.95),r.lav("z",-3.8,1.1,143.5,143.05),r.s(131,150,1.3,8.5),r.s(143.6,150,-7.7,1.3),ep(s,n,[["Baños",39.5,2.45,-1.75,-Math.PI/2,1.05],["Baños",39.5,2.45,2.4,-Math.PI/2,1.3],["Ascensor",39.72,2.62,.22,-Math.PI/2,1.4],["Baños",139,2.55,-7.8,Math.PI,1.7],["Servicio",48.3,2.35,-8.7,Math.PI/2,1],["Servicio",48.3,2.35,7.2,Math.PI/2,1],["Escaleras",gn.S1.x,2.75,8.42,0,1.5],["Ascensor",gn.S2.x,2.75,-6.32,Math.PI,1.5]])}function ip(i,t,e,n,s){let r=tp(i,t,e),a=-3.6,o=2.4,l=-.6;r.s(39.7,42.3,a,o);for(let d of[0,.61])i.caja(t.aluminio,42.32,42.36,0,2.15,-.9+d,-.3+d);i.caja(t.oscuro,42.3,42.38,2.15,2.4,-1.05,.45),r.z(42.3,45.1,a),r.x(45.1,a,o),r.zv(42.3,45.1,o,42.9,44.6),r.puerta(43.7,a,"z");let h=(d,p,_)=>{r.z(d,_,l),r.zv(d,_,a,d+.2,p-.2),r.zv(d,_,o,d+.2,p-.2),r.xv(p,a,l,-3.1,-1.9),r.xv(p,l,o,.75,1.85),r.x(_,a,o),r.x(d,a,o),r.lav("x",p+1.4,_-.4,a+.07,a+.45),r.cub("x",p+2,_-.1,l-.06,l-1.3),r.lav("x",p+1.4,_-.4,o-.07,o-.45),r.cub("x",p+2,_-.1,l+.06,l+1.3)};h(45.1,46.8,60.8),h(65.4,67,82.2),r.s(60.8,62.3,a,o),r.zv(62.3,65.4,a,63.9,65.1),r.zv(62.3,65.4,o,63.9,65.1),r.z(62.3,65.4,l);for(let[d,p]of[[-1.1,-1],[-.1,1]])r.wc(62.9,d,0,p),r.lav("x",63.8,64.7,l+p*.07,l+p*.45);r.s(82.2,91.8,a,o);for(let d of[a,o])r.puerta(86.5,d,"z"),i.caja(t.oscuro,89.9,91.3,2.15,2.4,d-.09,d+.09),i.caja(t.aluminio,90,91.2,0,2.15,d-.08,d+.08);let u=(d,p,_)=>{let m=_<0?-.6:8.6,g=_<0?2.6:5.4,S=(y,M)=>[Math.min(m-_*y,m-_*M),Math.max(m-_*y,m-_*M)],A=(y,M,T,x,E,L,I)=>i.caja(y,M,T,x,E,...S(L,I));for(let y of[d,p])r.x(y,Math.min(m,g),Math.max(m,g),3);A(t.madera,d,p,2.45,3,0,.12),A(t.lampara,d+.2,p-.2,2.4,2.45,.3,.42);for(let y=.25;y<2;y+=.45){A(t.veta,d+.15,p-.15,y,y+.04,2.8,3.15);let M=0;for(let T=d+.3;T<p-.35;T+=.42)A([t.pa,t.pb,t.pc,t.base][(M+++Math.round(y*7))%4],T,T+.28,y+.04,y+.3,2.86,3.08)}if(p-d>4)for(let y=d+1.6;y<p-2.6;y+=3.6)A(t.veta,y,y+1.5,.1,.95,1.35,1.85),A(t.pb,y+.1,y+1.4,.95,1.15,1.42,1.78);A(t.madera,p-.95,p-.1,0,1.05,.5,1.1),A(t.oscuro,p-.65,p-.35,1.05,1.35,.72,.78),f.push(["Comercio",(d+p)/2,2.74,m+_*.08,_<0?Math.PI:0,Math.min(2.4,p-d-.4)])},c=(d,p,_)=>{let[m,g]=_<0?[-.6,2.6]:[5.4,8.6];i.caja(t.muro,d,p,0,2.98,m,g),r.puerta((d+p)/2,_<0?-.6:8.6,"z")},f=[];for(let[d,p]of[[100.5,121],[123,144]])i.caja(t.muro,d,p,0,2.98,2.6,5.4),i.losa(t.tapa,d,p,-.6,8.6,3.02);u(100.5,103.4,-1),u(103.4,106.3,-1),u(106.3,112.4,-1),c(112.4,121,-1),u(100.5,110.8,1),u(110.8,121,1),u(123,127.2,-1),c(127.2,131.6,-1),u(131.6,135.6,-1),c(135.6,138.8,-1),u(138.8,144,-1),u(123,127.2,1),c(127.2,131.6,1),u(131.6,138,1),c(138,144,1);for(let[d,p]of[[45.1,46.8],[65.4,67]]){let _=(d+p)/2;f.push(["Baños",_,2.6,a-.1,Math.PI,1.3],["Baños",_,2.6,o+.1,0,1.3])}f.push(["Accesible",64.5,2.6,a-.1,Math.PI,1.1],["Accesible",64.5,2.6,o+.1,0,1.1],["Ascensor",43.75,2.6,o+.1,0,1.4],["Escaleras",86.5,2.45,a-.12,Math.PI,1.1],["Escaleras",86.5,2.45,o+.12,0,1.1],["Ascensor",90.6,2.6,a-.12,Math.PI,1.2],["Ascensor",90.6,2.6,o+.12,0,1.2]),ep(s,n,f)}var mi=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ci(n);return s.colorSpace=Qe,s.anisotropy=4,s},Fs=i=>(i.wrapS=i.wrapT=bi,i),_n=(()=>{let i=11;return()=>(i=i*16807%2147483647)/2147483647})();function cv(){let i=Fs(mi(512,512,(l,h)=>{l.fillStyle="#b5b0a2",l.fillRect(0,0,h,h);for(let u=0;u<4;u++)for(let c=0;c<4;c++){let f=212+_n()*9|0;l.fillStyle=`rgb(${f},${f-4},${f-15})`,l.fillRect(u*128+1,c*128+1,126,126)}for(let u=0;u<5200;u++){let c=_n()>.5?245:165;l.fillStyle=`rgba(${c},${c-3},${c-12},.22)`,l.fillRect(_n()*h,_n()*h,1.6,1.6)}})),t=[[64,64],[320,192],[192,448]],e=Fs(mi(512,512,(l,h)=>{l.fillStyle="#63625f",l.fillRect(0,0,h,h);for(let u=0;u<4;u++)for(let c=0;c<4;c++){let f=92+_n()*9|0;l.fillStyle=`rgb(${f},${f-1},${f-4})`,l.fillRect(u*128+3,c*128+3,122,122)}l.strokeStyle="#8b8a86",l.lineWidth=2;for(let u=0;u<=4;u++)l.beginPath(),l.moveTo(u*128,0),l.lineTo(u*128,h),l.moveTo(0,u*128),l.lineTo(h,u*128),l.stroke();for(let[u,c]of t)l.fillStyle="#d8d6d0",l.beginPath(),l.arc(u,c,17,0,7),l.fill()})),n=Fs(mi(512,512,(l,h)=>{l.fillStyle="#2b2a28",l.fillRect(0,0,h,h);for(let[u,c]of t){let f=l.createRadialGradient(u,c,8,u,c,44);f.addColorStop(0,"rgba(255,240,214,.55)"),f.addColorStop(1,"rgba(255,240,214,0)"),l.fillStyle=f,l.fillRect(u-44,c-44,88,88),l.fillStyle="#fff6e6",l.beginPath(),l.arc(u,c,14,0,7),l.fill()}})),s=Fs(mi(256,256,(l,h)=>{l.fillStyle="#c9a566",l.fillRect(0,0,h,h);for(let u=0;u<420;u++)l.fillStyle=_n()>.5?"rgba(238,208,150,.25)":"rgba(140,102,48,.2)",l.fillRect(_n()*h,_n()*h,1.5,20+_n()*60);l.strokeStyle="#7d5f30",l.lineWidth=4;for(let u=0;u<=2;u++)l.beginPath(),l.moveTo(u*128,0),l.lineTo(u*128,h),l.moveTo(0,u*128),l.lineTo(h,u*128),l.stroke()})),r=Fs(mi(256,256,(l,h)=>{for(let u=0;u<4;u++)for(let c=0;c<4;c++){let f=((u+c)%2?88:118)+_n()*10|0;l.fillStyle=`rgb(${f},${f-1},${f-4})`,l.fillRect(u*64,c*64,64,64)}for(let u=0;u<2600;u++){let c=70+_n()*80|0;l.fillStyle=`rgba(${c},${c},${c},.3)`,l.fillRect(_n()*h,_n()*h,2,2)}})),a=Fs(mi(128,128,(l,h)=>{l.fillStyle="#a3a39e",l.fillRect(0,0,h,h);for(let u=0;u<2600;u++){let c=110+_n()*110|0;l.fillStyle=`rgba(${c},${c},${c-4},.4)`,l.fillRect(_n()*h,_n()*h,1.4,1.4)}})),o=Fs(mi(256,256,(l,h)=>{l.fillStyle="#74797e",l.fillRect(0,0,h,h);for(let u=0;u<2600;u++){let c=95+_n()*50|0;l.fillStyle=`rgba(${c},${c},${c},.35)`,l.fillRect(_n()*h,_n()*h,2,2)}l.strokeStyle="#666b70",l.lineWidth=2,l.strokeRect(0,0,h,h)}));return{piso:i,cielo:e,luz:n,concreto:o,veta:s,tapete:r,grano:a}}function qa(i,t,e="#fff",n=256,s=128,r){return mi(n,s,a=>{a.fillStyle=t,a.fillRect(0,0,n,s),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let o=s*(r?.5:.7);a.font=`800 ${o}px system-ui,sans-serif`;let l=a.measureText(i).width;if(l>n*.9&&(o*=n*.9/l,a.font=`800 ${o}px system-ui,sans-serif`),a.fillText(i,n/2,s*(r?.36:.53)),r){let h=s*.22;a.font=`600 ${h}px system-ui,sans-serif`;let u=a.measureText(r).width;u>n*.92&&(h*=n*.92/u,a.font=`600 ${h}px system-ui,sans-serif`),a.fillText(r,n/2,s*.76)}})}var ji=class{constructor(){this.m=new Map}pon(t,e){e.index&&(e=e.toNonIndexed());for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e)}caja(t,e,n,s,r,a,o){this.muros&&r>.32&&s<1.7&&this.muros.push([Math.min(e,n),Math.max(e,n),Math.min(a,o),Math.max(a,o),s+this.y,r+this.y]);let l=new We(Math.abs(n-e),Math.abs(r-s),Math.abs(o-a));l.translate((e+n)/2,(s+r)/2,(a+o)/2),this.pon(t,l)}losa(t,e,n,s,r,a,o=3.6,l){let h=new Ge,u=l?-1:1,c=[[e,s],[e,r],[n,r],[e,s],[n,r],[n,s]];l&&c.reverse(),h.setAttribute("position",new ge(c.flatMap(f=>[f[0],a,f[1]]),3)),h.setAttribute("normal",new ge(c.flatMap(()=>[0,u,0]),3)),h.setAttribute("uv",new ge(c.flatMap(f=>[f[0]/o,f[1]/o]),2)),this.pon(t,h)}cil(t,e,n,s,r,a,o=14){this.muros&&this.muros.push([e-s,e+s,n-s,n+s,r+this.y,a+this.y]);let l=new Mn(s,s,a-r,o);l.translate(e,(r+a)/2,n),this.pon(t,l)}a(t){for(let[e,n]of this.m){let s=new he(us(n),e);s.matrixAutoUpdate=!1,e.transparent&&(s.renderOrder=2),t.add(s)}return t}};function sp(i){let t=new Ss,e=cv(),n=(W,Q={})=>new ze({color:W,roughness:.7,metalness:0,...Q}),s=new wr(i);t.environment=s.fromScene(new hc,.04).texture,t.environmentIntensity=.45,s.dispose();let r={piso:n("#c4c2ba",{map:e.piso,roughness:.16,metalness:.05}),cielo:n("#ffffff",{map:e.cielo,emissive:"#ffffff",emissiveMap:e.luz,emissiveIntensity:.9,roughness:.5}),losa:n("#79828b"),muro:n("#d2d0c8"),tapa:n("#7f8b97"),aluminio:n("#8e99a3",{metalness:.7,roughness:.35}),oscuro:n("#30363c",{metalness:.4,roughness:.5}),col:n("#ffffff",{map:e.grano,roughness:.7}),base:n("#e4e3de",{roughness:.4}),veta:n("#ffffff",{map:e.veta,emissive:"#c9a566",emissiveIntensity:.16,roughness:.55}),lampara:new on({color:"#fff3dc",toneMapped:!1}),tapete:n("#ffffff",{map:e.tapete,roughness:.95}),silla:n("#23282e",{roughness:.55}),madera:n("#33465f",{roughness:.4}),vidrio:new ze({color:"#b9d8e6",transparent:!0,opacity:.17,roughness:.06,metalness:.1,depthWrite:!1,side:qe}),vsala:new ze({color:"#d7eaf2",transparent:!0,opacity:.26,roughness:.08,depthWrite:!1,side:qe}),concreto:n("#ffffff",{map:e.concreto,roughness:.95}),raya:n("#e8c21b",{roughness:.8}),puente:n("#d5dade",{metalness:.25,roughness:.5}),alfombra:n("#46525e",{roughness:.95}),local:n("#5a5048",{emissive:"#ffd9a0",emissiveIntensity:.22}),goma:n("#1c1f23",{roughness:.9}),espejo:n("#c9dbe4",{metalness:.95,roughness:.06}),pa:n("#b4483c",{roughness:.5}),pb:n("#d9b45a",{roughness:.5}),pc:n("#3f6f8c",{roughness:.5}),avion:n("#f4f6f8",{roughness:.3,metalness:.1}),motor:n("#c9ced3",{metalness:.6,roughness:.3}),bus:n("#f2f4f6",{roughness:.35})},a=new wa("#fff4e2",2);a.position.set(40,90,60),t.add(a,a.target),a.target.position.set(75,0,0);let o=new Ma("#dfeefb","#8d8a85",1.1);t.add(o);let l=new an,h=new an,u=new an,c=new an,f=new an;t.add(l,h,u,c,f),h.position.y=4.7,u.position.y=4.7+4;let d=Kd(ji,mi,r,l),p=Zd(ji,mi,r,l,t),_=3.1,m=[],g=W=>Object.assign(new ji,{muros:m,y:W});{let W=g(4.7),Q=_;W.caja(r.losa,0,150,-.5,-.02,-14.3,14.3),W.losa(r.piso,0,150,-14.3,14.3,0),W.losa(r.cielo,0,150,-14.3,14.3,Q,4.8,!0),T(W,r,Q),np(W,r,Q,qa,h);for(let[v,C,z,V]of[[92,-5.3,124,-5.3],[92,7.1,124,7.1],[124,-5.3,124,7.1]])W.caja(r.vsala,v-.05,z+.05,0,Q,C-.05,V+.05);W.losa(r.alfombra,92.2,123.8,-5.1,6.9,.02),y(W,97,117,4.8,0,-3.2,1.3);for(let v of[-9.4,9.1]){W.caja(r.goma,93,121,0,.05,v-.6,v+.6);for(let C of[-.75,.75])W.caja(r.vsala,93,121,.05,.95,v+C-.02,v+C+.02),W.caja(r.oscuro,92.6,121.4,.93,1.02,v+C-.05,v+C+.05)}let ft=(v,C,z,V)=>{W.caja(r.vsala,v,C,.05,Q-.05,z,V),W.caja(r.aluminio,v,C,0,.12,z-.03,V+.03),W.caja(r.aluminio,v,C,Q-.15,Q,z-.03,V+.03)};ft(3.2,35,-9.65,-9.55),ft(3.2,35,9.95,10.05);let[$,B]=Ir.A,[Y,j]=Ir.B,b=Ir.x;for(let[v,C]of[[-9.6,Y],[j,$],[B,10]])ft(3.15,3.25,v,C);for(let v of[Y,j,$,B])ft(3.2,b,v-.05,v+.05);for(let[v,C]of[Ir.A,Ir.B])W.caja(r.oscuro,3.2,b+.12,2.42,2.5,v,C);for(let v=6;v<35;v+=3.2)for(let C of[-9.6,10])W.caja(r.aluminio,v-.04,v+.04,0,Q,C-.05,C+.05);M(W,r,Q,1),x(W,r,Q),E(W,r,Fe.P);for(let v of[-2.9,3.1])W.caja(r.madera,5.4,6.1,0,1.05,v-.75,v+.75);y(W,31.6,22.6,.4,4,0,1.1),y(W,31.6,22.6,1.7,4,0,1.1,1),W.a(h)}let S=4.4,A={...r};for(let W of["losa","piso","muro","tapa","local","alfombra","tapete"])A[W]=r[W].clone();{let W=A,Q=g(4.7+4),ft=S,$=3,B=[[22,150,-14.3,14.3],[0,22,-14.3,-1.2]];for(let[v,C,z,V]of B)if(v===22){Q.caja(W.losa,31.8,C,-.5,-.02,z,V),Q.losa(W.piso,31.8,C,z,V,0);for(let it of[[z,-.3],[2.4,V]])Q.caja(W.losa,22,31.8,-.5,-.02,it[0],it[1]),Q.losa(W.piso,22,31.8,it[0],it[1],0)}else Q.caja(W.losa,v,C,-.5,-.02,z,V),Q.losa(W.piso,v,C,z,V,0);Q.losa(W.cielo,0,150,-14.3,14.3,ft,4.8,!0),T(Q,W,ft);let Y=(v,C,z,V,it=$)=>{Q.caja(W.vsala,v,C,.05,it,z,V),Q.caja(W.aluminio,v,C,0,.1,z-.03,V+.03),Q.caja(W.aluminio,v,C,it-.08,it+.04,z-.03,V+.03)},j=(v,C,z,V=[])=>{let it=v;for(let[at,st]of[...V].sort((ht,St)=>ht[0]-St[0]))Y(it,at-st/2,z-.05,z+.05),it=at+st/2;Y(it,C,z-.05,z+.05)},b=(v,C,z,V=[])=>{let it=C;for(let[at,st]of[...V].sort((ht,St)=>ht[0]-St[0]))Y(v-.05,v+.05,it,at-st/2),it=at+st/2;Y(v-.05,v+.05,it,z)};Y(0,22,-1.25,-1.15,1.1),Y(21.95,22.05,2.4,14.3,1.1),Y(22,31.8,-.35,-.25,1.1),Y(22,33.8,2.35,2.45),Y(21.95,22.05,-1.2,2.4,1.1),j(0,39.7,-1.6,[[De.A17.x,2.2]]),b(33.8,-14.3,-1.6,[[De.A16.z,2.2],[An.A15.z,1.8],[An.A14.z,1.8]]),j(33.8,39.7,2.4,[[De.A22.x,2.2]]),b(33.8,2.4,5.8,[[De.A23.z,2.8]]),j(33.8,88.6,-5.9,[[De.A13.x,2.4],[De.A10.x,2.4]]),b(88.6,-14.3,-5.9,[[An.A7.z,1.8],[An.A8.z,1.8]]),j(88.6,143,-6.8,[[On.A1.x,2.4]]),b(143,-14.3,-6.8),j(33.8,97,5.8,[[On.A24.x,2.4],[On.A20.x,2.4],[On.A28.x,2.4]]),b(62,5.8,14.3),b(97,5.8,14.3),ip(Q,W,$,qa,u),M(Q,W,ft,0),x(Q,W,ft);for(let v in Fe)if(v!=="P"){E(Q,W,Fe[v]);let C=Fe[v],z=me[v].s;for(let V of[-1.9,1.9])Q.caja(W.madera,C.g+V-.6,C.g+V+.6,0,1.04,z*11.6-.3,z*11.6+.3),Q.caja(W.muro,C.g+V-.66,C.g+V+.66,1.04,1.1,z*11.6-.36,z*11.6+.36),Q.caja(W.oscuro,C.g+V-.22,C.g+V+.22,1.12,1.42,z*11.6-.02,z*11.6+.02);Q.caja(W.oscuro,C.g-1.2,C.g+1.2,2.55,2.62,z*11.6-.05,z*11.6+.05)}Q.a(u)}function y(W,Q,ft,$,B,Y,j,b){let v=Math.round(Math.abs(Y-B)/.18),C=b?r.tapa:r.goma;for(let it=0;it<v;it++){let at=Q+(ft-Q)*it/v,st=Q+(ft-Q)*(it+1)/v,ht=B+(Y-B)*(it+.5)/v;W.caja(C,at,st,ht-.3,ht,$-j/2,$+j/2)}let z=Math.hypot(ft-Q,Y-B),V=Math.atan2(Y-B,ft-Q);for(let it of[-1,1]){let at=new We(z,.9,.05);at.rotateZ(V),at.translate((Q+ft)/2,(B+Y)/2+.4,$+it*(j/2+.04)),W.pon(b?r.vsala:r.aluminio,at)}}function M(W,Q,ft,$){let B=Object.values(me).filter(b=>$||b.r);for(let b of[-1,1]){let v=0;for(let C of B.filter(z=>z.s===b).sort((z,V)=>z.x-V.x))Y(v,C.x-1.3,b),v=C.x+1.3,W.caja(Q.aluminio,C.x-1.35,C.x+1.35,2.5,2.62,b*14.3-.08,b*14.3+.08);Y(v,150,b)}function Y(b,v,C){W.caja(Q.vidrio,b,v,.1,ft,C*14.3-.03,C*14.3+.03);for(let z=Math.ceil(b/1.9)*1.9;z<v;z+=1.9)W.caja(Q.aluminio,z-.035,z+.035,0,ft,C*14.3-.06,C*14.3+.06);for(let z of[.08,1.1,...ft>4?[1.95,2.8,3.65]:[2.1],ft-.06])W.caja(Q.aluminio,b,v,z-.035,z+.035,C*14.3-.05,C*14.3+.05)}let j=$?[[-14.3,-1.3],[1.3,14.3]]:[[-14.3,14.3]];for(let[b,v]of j){W.caja(Q.vidrio,-.03,.03,.1,ft,b,v);for(let C=b;C<=v;C+=1.9)W.caja(Q.aluminio,-.06,.06,0,ft,C-.035,C+.035);W.caja(Q.aluminio,-.05,.05,1.07,1.13,b,v)}}function T(W,Q,ft){for(let $=8.9;$<150;$+=8.9){W.losa(Q.veta,$-.6,$+.6,-14.3,14.3,ft-.015,1.2,!0);for(let B=-14.3+1.6;B<14.3-1.6;B+=2.6)W.losa(Q.lampara,$+.18,$+.42,B,B+1.25,ft-.03,1,!0)}}function x(W,Q,ft){let $=14.3-.65;for(let B=8.9;B<150;B+=8.9)for(let Y of[-1,1])if(!Object.values(me).some(j=>j.s===Y&&Math.abs(j.x-B)<1.75)){W.cil(Q.col,B,Y*$,.36,1.1,ft,16),W.cil(Q.base,B,Y*$,.39,0,1.1,16);for(let j=1.75;j<ft-.3;j+=1.15)for(let b of[-1,1]){let z=new Mn(.03,.03,Math.hypot(1.5,.6),6);z.rotateZ(Math.PI/2),z.rotateY(-Math.atan2(Y*.6,b*1.5)),z.translate(B+b*1.5/2,j,Y*($+.6/2)),W.pon(Q.aluminio,z)}}}function E(W,Q,ft){for(let $ of ft.bl)W.losa(Q.tapete,$.x0-1.1,$.x1+1.1,$.z0-.7,$.z1+.7,.012,2.4);for(let $ of ft.bl)for(let B=$.x0;B<=$.x1+.01;B+=Lr){W.caja(Q.aluminio,B-.04,B+.04,.3,.38,$.z0-.3,$.z1+.3);for(let Y=$.z0;Y<=$.z1+.01;Y+=.62)for(let j of[-1,1]){W.caja(Q.silla,B+j*.17,B+j*.63,.4,.46,Y-.26,Y+.26);let b=new We(.05,.5,.52);b.rotateZ(j*.16),b.translate(B+j*.12,.7,Y),W.pon(Q.silla,b)}for(let Y of[$.z0,($.z0+$.z1)/2,$.z1])W.caja(Q.aluminio,B-.35,B+.35,0,.05,Y-.04,Y+.04),W.caja(Q.aluminio,B-.03,B+.03,0,.35,Y-.03,Y+.03)}}let L=new an;t.add(L);let I={};function N(W,Q,ft,$,B,Y=.12,j=0){let b=$[0]-ft[0],v=$[2]-ft[2],C=Math.hypot(b,v)||1,z=-v/C*B,V=b/C*B,it=[[ft,1],[ft,-1],[$,-1],[$,1]].map(([at,st])=>[at[0]+z*st,at[1]+j,at[2]+V*st]);U(W,Q,it,Y)}function U(W,Q,ft,$){let B=[],Y=(v,C,z,V)=>B.push(...v,...C,...z,...v,...z,...V),j=ft.map(v=>[v[0],v[1]-$,v[2]]);Y(ft[3],ft[2],ft[1],ft[0]),Y(j[0],j[1],j[2],j[3]);for(let v=0;v<4;v++){let C=(v+1)%4;Y(ft[v],ft[C],j[C],j[v])}let b=new Ge;b.setAttribute("position",new ge(B,3)),b.setAttribute("uv",new ge(new Float32Array(B.length/3*2),2)),b.computeVertexNormals(),W.pon(Q,b)}function R(W,Q,ft,$,B){let Y=ft[0]-Q[0],j=ft[2]-Q[2],b=Math.hypot(Y,j)||1,v=-j/b*$,C=Y/b*$;for(let z of[-1,1]){let V=[Q[0]+v*z,Q[1],Q[2]+C*z],it=[ft[0]+v*z,ft[1],ft[2]+C*z],at=new Ge,st=[V,it,[it[0],it[1]+B,it[2]],V,[it[0],it[1]+B,it[2]],[V[0],V[1]+B,V[2]]];at.setAttribute("position",new ge(st.flat(),3)),at.setAttribute("uv",new ge(new Float32Array(12),2)),at.computeVertexNormals(),W.pon(r.vidrio,at);let ht=Math.max(1,Math.round(b/2.4));for(let St=0;St<=ht;St++){let Lt=St/ht,G=V[0]+(it[0]-V[0])*Lt,_t=V[1]+(it[1]-V[1])*Lt,Et=V[2]+(it[2]-V[2])*Lt;W.caja(r.aluminio,G-.04,G+.04,_t,_t+B,Et-.04,Et+.04)}for(let St of[1,B]){let Lt=new We(.05,.05,Math.hypot(b,ft[1]-Q[1]));Lt.rotateX(-Math.atan2(ft[1]-Q[1],b)),Lt.rotateY(Math.atan2(Y,j)),Lt.translate((V[0]+it[0])/2,(V[1]+it[1])/2+St,(V[2]+it[2])/2),W.pon(r.aluminio,Lt)}}}function P(W){for(let B of[...c.children])B.geometry.dispose(),c.remove(B);let Q=new ji,ft=4.7+4+W,$=4.7+(4+W)/2;for(let B in me){let Y=me[B];if(!Y.r)continue;let j=Y.r,b=Y.s,v=Y.x+j*2.2,C=v+j*di,z=C+j*2;for(let[V]of[[4.7],[ft]]){Q.caja(r.alfombra,Y.x-2.1,Y.x+2.1,V-.2,V+.01,b*14.3,b*18.7),Q.caja(r.vidrio,Y.x-j*2.1,Y.x-j*2.05,V,V+2.6,b*14.3,b*18.7),V!==4.7&&Q.caja(r.vidrio,Y.x-2.1,Y.x+2.1,V,V+2.6,b*18.65,b*18.7);for(let it of[[-2.1,18.7],[2.1,18.7]])Q.caja(r.aluminio,Y.x+it[0]-.06,Y.x+it[0]+.06,V,V+2.6,b*it[1]-.06,b*it[1]+.06)}for(let[V,it,at]of[[17.6,ft,$],[15.5,4.7,$]]){let st=[v-j*.1,it,b*V],ht=[C,at,b*V];N(Q,r.alfombra,st,ht,.98,.18),R(Q,st,ht,.98,2.3)}Q.caja(r.alfombra,C,z,$-.18,$,b*14.5,b*18.6),Q.caja(r.vidrio,z-.05,z,$,$+2.3,b*14.5,b*18.6);for(let V of[C,(v+C)/2])Q.cil(r.aluminio,V,b*16.55,.16,0,V===C?$-.18:4.7+($-4.7)/2-.2,8)}Q.a(c)}{let W=new ji;for(let Q in me){let ft=me[Q],$=[ft.s?[ft.x,4.7,ft.s*(ft.r?18.7:14.3)]:[0,4.7,0]];ft.fijo.forEach((at,st)=>$.push([at[0],4.7-(st===ft.fijo.length-1?.5:.2),at[1]]));for(let at=1;at<$.length;at++){N(W,r.alfombra,$[at-1],$[at],1.25,.35),R(W,$[at-1],$[at],1.25,2.5);let st=$[at];W.cil(r.aluminio,st[0],st[2],.28,0,st[1]-.3,10)}let B=$[$.length-1];W.cil(r.puente,B[0],B[2],1.9,B[1]-.35,B[1],20);let[Y,j]=ft.esc,b=22;for(let at=0;at<b;at++){let st=.25+1.25*(at+.5)/b,ht=(4.7-.6)*(1-(at+.5)/b),St=new We(1.3,.06,.34);St.rotateY(Math.atan2(Y,j)),St.translate(B[0]+Y*st,ht,B[2]+j*st),W.pon(r.aluminio,St)}let v=new an,C=new ji;C.caja(r.puente,-1.35,1.35,-.3,0,0,1),C.caja(r.vidrio,-1.35,-1.3,0,2.3,0,1),C.caja(r.vidrio,1.3,1.35,0,2.3,0,1);for(let at of[0,.33,.66,1])for(let st of[-1.32,1.32])C.caja(r.aluminio,st-.05,st+.05,0,2.35,at-.012,at+.012);C.a(v);let z=new he(new Mn(1.9,1.9,.3,18),r.puente),V=new he(new Mn(.22,.3,1,8),r.aluminio),it=new ln;L.add(v,z,V,it),I[Q]={t:v,cab:z,pata:V,rue:it,E:B,k:-1}}W.a(L)}function D(W,Q,ft){let $=I[W],B=me[W],Y=Q+(ft?10:0);if($.key===Y)return;$.key=Y;let j=4.7+(ft?-.1:-1.25),b=$.E,v=.35+.65*Q,C=[b[0]+(B.D[0]-b[0])*v,b[1]+(j-b[1])*Q,b[2]+(B.D[1]-b[2])*v],z=C[0]-b[0],V=C[2]-b[2],it=Math.hypot(z,V);$.B=C,$.k=Q,$.t.position.set(...b),$.t.rotation.set(-Math.atan2(C[1]-b[1],it),Math.atan2(z,V),0,"YXZ"),$.t.scale.z=Math.hypot(it,C[1]-b[1]);let at=[B.f[1],-B.f[0]];$.cab.position.set(C[0]+at[0]*2.62,C[1]-.17,C[2]+at[1]*2.62),p.ponTunel(W,b,C,B.f),$.cab.rotation.y=Math.atan2(z,V);let st=[b[0]+z*.72,b[2]+V*.72],ht=b[1]+(C[1]-b[1])*.72;$.pata.position.set(st[0],ht/2,st[1]),$.pata.scale.y=ht-.4,$.rue.position.set(st[0],.45,st[1]),$.rue.rotation.y=Math.atan2(z,V)}let q={},F=(W,Q,ft,$=.025)=>{let B=ft.map(([j,b,v,C])=>{let z=new zn(b-j,C-v);return z.rotateX(-Math.PI/2),z.translate((j+b)/2,$,(v+C)/2),z}),Y=new he(us(B),new on({toneMapped:!1,color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}));Y.visible=!1,Y.renderOrder=1,W.add(Y),q[Q]=Y};for(let W in Xa)F(h,W,Xa[W]);for(let W in Fe)W!=="P"&&F(u,"S"+W,[Fe[W].r]);let tt={};function J(W,Q,ft,$,B){let Y=new an,j=W===h?2.2:2.6,b=Math.min(1.05,ft.a/2-.15),v=ft.a/2-b,C=new ji;for(let at of[-1,1])v>.2&&!$&&C.caja(r.vsala,at*b,at*ft.a/2,.05,j,-.04,.04),C.caja(r.aluminio,at*b-.06,at*b+.06,0,j,-.08,.08);C.caja(r.aluminio,-ft.a/2,ft.a/2,j,j+.1,-.08,.08),C.a(Y);let z=new he(new We(b*2+.1,.12,.2),new on({toneMapped:!1,color:"#888"}));z.position.y=j+.16,Y.add(z);let V=[-1,1].map(at=>{let st=new an;st.position.x=at*b;let ht=new he(new We(b-.03,j-.1,.05),new ze({color:"#cfe6ee",transparent:!0,opacity:.42,roughness:.08,depthWrite:!1}));ht.position.set(-at*(b-.03)/2,j/2,0),ht.renderOrder=2;let St=new he(new We(.05,.9,.14),r.oscuro);St.position.set(-at*(b-.18),1.1,0);let Lt=new he(new We(b-.03,.12,.07),r.aluminio);return Lt.position.set(-at*(b-.03)/2,.08,0),st.add(ht,St,Lt),Y.add(st),{e:st,s:at,h:ht}});if(!B){let at=W===h?.44:.55,st=qa(Q,"#1b2430"),ht=new he(new zn(at*2,at),new on({toneMapped:!1,map:st}));ht.position.set(0,j+.27+at/2,.03);let St=ht.clone();St.rotation.y=Math.PI,St.position.z=-.03,Y.add(ht,St)}Y.position.set(ft.x,0,ft.z),ft.e==="x"&&(Y.rotation.y=Math.PI/2),W.add(Y);let it=new he(new We(ft.a,3.4,1.4),new on({toneMapped:!1,visible:!1}));it.position.y=1.7,it.userData.puerta=Q,Y.add(it),tt[Q]={g:Y,hojas:V,tira:z,caja:it,ab:0,quiere:0,G:W}}for(let W in nn)J(h,W,nn[W]);for(let W in De)J(u,W,De[W],1);for(let W in On)J(u,W,On[W],1);for(let W in An)J(u,W,An[W],1);for(let W in sn)J(h,W,sn[W],1,1);for(let W in gn)J(h,W,gn[W],1,1);for(let W in mn)J(mn[W].f?u:h,W,mn[W],1,1);function et(W){let Q=!1;for(let ft in tt){let $=tt[ft];if($.ab!==$.quiere){let B=$.quiere-$.ab;$.ab=Math.abs(B)<.02?$.quiere:$.ab+Math.sign(B)*Math.min(Math.abs(B),W*1.6),Q=!0;for(let Y of $.hojas)Y.e.rotation.y=Y.s*-1.45*$.ab}}return Q}let lt={},ut=W=>W[0]==="B"?"#1457b8":"#e8710a";function Tt(W,Q,ft,$,B,Y,j=2.4,b=1.2){let v=new he(new zn(j,b),new on({toneMapped:!1}));v.position.set(ft,$,B),v.rotation.y=Y,Q.add(v);let C=new he(v.geometry,v.material);C.position.set(ft-Math.sin(Y)*.03,$,B-Math.cos(Y)*.03),C.rotation.y=Y+Math.PI,Q.add(C),(lt[W]=lt[W]||{l:[],t:null}).l.push(v)}for(let W in Fe)if(W!=="P"){let Q=me[W].s;Tt(W,u,Fe[W].g,3.25,Q*11.6,Q<0?0:Math.PI)}Tt("PA",h,5.2,2.74,sn.PA.z,Math.PI/2,1.5,.5),Tt("PB",h,5.2,2.74,sn.PB.z,Math.PI/2,1.5,.5),Tt("P",h,20.5,2.6,.4,Math.PI/2,2,.8);function dt(W,Q,ft){let $=lt[W];if(!$||$.t===Q)return;$.t=Q;let B=qa(Q||"—",ft||(Q?Q.includes("/")?"#4b5563":ut(Q):"#4b5563"),"#fff",256,128);for(let Y of $.l)Y.material.map?.dispose(),Y.material.map=B,Y.material.needsUpdate=!0}for(let[W,Q,ft,$]of[[-11,"Migración","#1457b8","Llegadas internacionales"],[11.4,"Llegadas nacionales","#e8710a","Salida y equipaje"]]){let B=new he(new zn(5.4,1.1),new on({toneMapped:!1,map:qa(Q,ft,"#fff",640,130,$),side:qe}));B.position.set(149.6,2.5,W),B.rotation.y=-Math.PI/2,h.add(B)}let yt={};function It(W,Q,ft,$,B,Y=1){let j=new Vi(new Ri({toneMapped:!1,sizeAttenuation:!1,depthTest:!1,transparent:!0}));return j.userData={k:W,f:$,h:B,x:Q,z:ft,tam:Y},j.renderOrder=9,f.add(j),yt[W]=j,j}function Nt(W,Q,ft,$,B,Y){let j=yt[W],b=[Q,ft,$,B,Y].join("|");if(Y&&(j.userData.tam=Y),j.userData.kk===b)return;j.userData.kk=b,j.material.map?.dispose();let v=Math.max(150,Q.length*46+44,(B||"").length*17+30),C=B?120:84;j.material.map=mi(v,C,z=>{z.fillStyle=ft,z.beginPath(),z.roundRect(2,2,v-4,C-4,22),z.fill(),z.lineWidth=4,z.strokeStyle="rgba(255,255,255,.85)",z.stroke(),z.fillStyle=$,z.textAlign="center",z.textBaseline="middle",z.font="800 56px system-ui,sans-serif",z.fillText(Q,v/2,B?42:C/2+3),B&&(z.font="600 28px system-ui,sans-serif",z.fillText(B,v/2,92))}),j.material.needsUpdate=!0,j.userData.w=v,j.userData.h2=C,j.scale.set(v*34e-5*j.userData.tam,C*34e-5*j.userData.tam,1)}for(let W in nn)It(W,nn[W].x,nn[W].z,0,4.1);for(let W in De)It(W,De[W].x,De[W].z,1,3.9);for(let W in sn)It(W,sn[W].x,sn[W].z,0,3.6,.9);for(let W in me){let Q=me[W];It("P"+W,Q.D[0]-Q.f[0]*3,Q.D[1]-Q.f[1]*3,0,7,1.15)}for(let W in Fe){let Q=Fe[W].r;It("S"+W,W==="P"?14:(Q[0]+Q[1])/2,W==="P"?-6:(Q[2]+Q[3])/2,Fe[W].f,2.6,1.1)}It("mig",146,-11,0,3.8,.9),It("lln",146,11.4,0,3.8,.9),Nt("mig","Migración","#1457b8","#fff"),Nt("lln","Llegadas nal.","#b45309","#fff");let Rt={};function Zt(W,Q,ft){let $=Rt[W]=Rt[W]||{},B=me[W],Y=null;for(let j in $)$[j].visible=!1;if(Q){let j=$[Q.tipo];if(!j){j=$[Q.tipo]=Hd(Q.tipo),l.add(j),j.rotation.y=Math.atan2(B.f[0],B.f[1]);let v=j.userData.r+.15,C=B.f[1],z=-B.f[0];j.userData.o=[B.D[0]-C*v+B.f[0]*j.userData.p,B.D[1]-z*v+B.f[1]*j.userData.p]}let b=(1-ft)*70;j.visible=!0,j.position.set(j.userData.o[0]-B.f[0]*b,0,j.userData.o[1]-B.f[1]*b),j.userData.ponAero(Q.al),Y=j}return D(W,Q?Math.max(0,(ft-.98)/.02):0,Q&&Q.ancho),Y}P(0);let le=[0,1].map(()=>{let W=new he(new Mn(.012,.012,1,5),r.goma);return W.visible=!1,t.add(W),W}),vt=new Z,$t=new Z,ce=new Z(0,1,0);function te(W,Q,ft,$){let B=j=>4.7+j*(4+$);vt.set(Q[0]-Math.cos(Q[3])*.22,B(Q[2])+.86,Q[1]+Math.sin(Q[3])*.22),$t.set(ft[0]+Math.sin(ft[3])*.06,B(ft[2])+.47,ft[1]+Math.cos(ft[3])*.06);let Y=le[W];Y.visible=vt.distanceTo($t)<3,Y.position.lerpVectors(vt,$t,.5),Y.scale.y=vt.distanceTo($t),Y.quaternion.setFromUnitVectors(ce,$t.sub(vt).normalize())}let be=W=>{for(let Q=W;Q<2;Q++)le[Q].visible=!1},de=new re("#bcd7ea"),Oe=new re("#0c1522"),qt=new re("#e9a877");t.background=new re;let ke=new he(new xa(600,24,12),new ti({side:un,depthWrite:!1,uniforms:{h:{value:new re},c:{value:new re}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 h,c;void main(){float y=clamp(normalize(d).y,0.,1.);gl_FragColor=vec4(mix(h,c,pow(y,.6)),1.);
#include <colorspace_fragment>
}`}));ke.frustumCulled=!1,ke.renderOrder=-10,t.add(ke);let _e=new re("#3f86c6"),Ye=new re("#04070e");t.fog=new ia("#fff",190,420);function Re(W){let Q=(W/60%24+24)%24,ft=Ds.smoothstep(Q,5.4,6.6)*(1-Ds.smoothstep(Q,17.5,18.7)),$=4*ft*(1-ft);t.background.copy(Oe).lerp(de,ft).lerp(qt,$*.5),t.fog.color.copy(t.background),ke.material.uniforms.h.value.copy(t.background),ke.material.uniforms.c.value.copy(Ye).lerp(_e,ft),a.intensity=.2+1.9*ft,o.intensity=.55+.35*ft,t.environmentIntensity=.4+.2*ft,r.cielo.emissiveIntensity=1.25-.45*ft,a.position.set(75+Math.cos((Q-6)/12*Math.PI)*110,40+80*ft,62),p.noche(1-ft),d.foco.color.set(ft>.6?"#8d9296":"#fff6df")}let Le=-1;function K(W){if(W===Le)return;Le=W;let Q={piso:.1,losa:.04,muro:.22,tapa:.1,local:.2,alfombra:.3,tapete:.35};for(let ft in Q){let $=A[ft],B=W>.01;$.transparent!==B&&($.transparent=B,$.needsUpdate=!0),$.opacity=1-W*(1-Q[ft]),$.depthWrite=!B}}return{S:t,G0:l,G47:h,G87:u,GR:c,GP:L,letras:f,zonas:q,puertas:tt,mueve:et,ponSala:dt,ponRot:Nt,rot:yt,ponAvion:Zt,ponCorrea:te,correas:be,rampas:P,CA:p,ponPisos:K,sol:a,muros:m,tele:I,hora:Re,M:r,H4:_,H8:S}}var Dr=70,rp=38,xu=46;function _u(i,t){let e=Math.round((i.x1-i.x0)/Lr),n=[];for(let a=0;a<e;a++)n.push(i.x0+(a+.5)*Lr);t&&n.reverse();let s=Math.abs(i.z0-i.a)>Math.abs(i.z1-i.a)?i.z0-.5:i.z1+.5,r=[];return n.forEach((a,o)=>{let l=o%2===0;r.push([a,l?i.a:s],[a,l?s:i.a])}),n.length%2&&r.push([n[n.length-1],i.a]),r}var Nr=class{constructor(t,e,n={}){this.id=t,this.c=Ui(e.map(s=>[s[0],s[1],s[2]??n.f??1,s[3]||0,0])),this.T=[],this.o=n,this.t=0,this.s=0}espera(t,e){return t>0&&(this.T.push([this.t,this.t+t,this.s,this.s,e||24]),this.t+=t),this}hasta(t,e){if(t=Math.min(this.c.L,t),t>this.s){let n=(t-this.s)/e;this.T.push([this.t,this.t+n,this.s,t,0]),this.t+=n,this.s=t}return this}s2(t){return this.c.S[t]}punto(t,e){let{P:n,S:s,L:r}=this.c;t=Math.max(0,Math.min(r,t));let a=1,o=n.length-1;for(;a<o;){let c=a+o>>1;s[c]<t?a=c+1:o=c}let l=n[a-1],h=n[a],u=s[a]>s[a-1]?(t-s[a-1])/(s[a]-s[a-1]):0;return e.x=l[0]+(h[0]-l[0])*u,e.z=l[1]+(h[1]-l[1])*u,e.f=l[2]+(h[2]-l[2])*u,e.h=0,e}en(t,e,n=0,s=0){let r=this.T;if(!r.length||t<r[0][0]||t>=r[r.length-1][1])return!1;let a=0;for(;a<r.length-1&&t>=r[a][1];)a++;let[o,l,h,u,c]=r[a],f=h+(u-h)*(l>o?(t-o)/(l-o):0)+n,d={},p={};this.punto(f-.45,d),this.punto(f+.45,p),this.punto(f,e);let _=p.x-d.x,m=p.z-d.z,g=Math.hypot(_,m);return e.g=g>.05?Math.atan2(_,m):0,s&&g>.05&&(e.x+=m/g*s,e.z-=_/g*s),e.s=f,e.m=u>h?1:0,e.pose=c,e.sent=0,!0}},op=(i,t)=>(e,n,s)=>e===0?t.en(n,s):e===1?t.en(n,s,-1.2,.6):e===2?i.en(n,s,-1.6,0):i.en(n,s,-.3,-.25);function vu(i,t){let e=i.k,n=Fe[e],s=e==="P",r=n.f,a=dc(s?"20":e,"nal").slice(-3).map(y=>[y[0],y[1],y[2],0]);e==="17"&&a.unshift([35,4.1,1,0]);let o=a.length,[l,h]=a[o-1],u;if(s){let[y,M]=n.bl;u=[[20.4,y.a],[y.x1,y.a],..._u(y,!0),[6.8,y.a],[6.8,M.a],..._u(M,!1),[M.x1,M.a],[20.4,M.a]]}else{let y=n.bl[0],M=l>(y.x0+y.x1)/2;u=[[M?y.x1:y.x0,y.a],..._u(y,M),[n.g,y.a]]}let c=[...a].reverse(),f=y=>[...a,...y.map(M=>[M[0],M[1],r]),...c],d=new Nr("guia",f(u)),p=s?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{let y=n.bl[0],M=[],T=l>(y.x0+y.x1)/2,x=T?y.x1:y.x0,E=T?y.x0:y.x1;for(let L=0;L<=4;L++)M.push([x+(E-x)*L/4,y.a]);return M.push([n.g,y.a],[n.g,y.a+Math.sign(y.z0-y.a||1)*1.2],[n.g,y.a],[(n.g+l)/2,y.a]),M})(),_=new Nr("ins",f(p)),m=d.s2(o-1);d.t=_.t=t,d.hasta(m,Dr).hasta(d.s2(o-1+u.length),xu),_.hasta(m,Dr),p.forEach((y,M)=>{_.hasta(_.s2(o+M),rp),_.espera(M===p.length-1?0:M===p.length-3?.5:.28,M===p.length-3?25:24)}),_.hasta(_.s2(o+p.length),rp);let g=d.s2(o+u.length)-1.4,S=Math.max(d.t+(g-d.s)/Dr,_.t);d.hasta(g,Dr),_.espera(S-_.t+.4,25),d.espera(_.t-d.t),d.hasta(d.c.L,Dr),_.hasta(_.c.L,Dr);let A=Math.max(d.t,_.t);return _.espera(A-_.t,24),d.espera(A-d.t,24),{ini:t,dur:A-t,puerta:[a[0][0],a[0][1]],pos:op(d,_)}}var ap=[["R2",[[142,-11.2],[126,-11],[122,-12.4],[93,-12.4],[89,-11.2],[56.8,-11.2]]],["R1",[[54.4,-11.4],[42,-12]]],["R0",[[39,-12],[3.4,-12],[1.6,-10.5],[1.6,-7.4]]],["T",[[1.6,-4.6],[1.6,1.5]]],["P",[[1.6,2.8],[1.6,6.2]]],["L0",[[1.6,9],[3.4,12],[22,12.1]]],["L1",[[24.6,12.1],[54,11.8]]],["L2",[[56.8,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[131,11.4]]]];function Ur(i,t,e){let n=ap.map((f,d)=>i.nodos.includes(f[0])?d:-1).filter(f=>f>=0),s=ap.slice(Math.min(...n),Math.max(...n)+1).flatMap(f=>f[1]),r=[s[0],s[s.length-1]],a=e?[...s].reverse():s,o=a.map(f=>[f[0],f[1],0]),l=new Nr("guia",o),h=new Nr("ins",o),u=h.c.L,c=Math.max(1,Math.round(u/16));l.t=h.t=t;for(let f=1;f<=c;f++)h.hasta(u*f/c,xu),f<c&&h.espera(.05,24);return l.hasta(u-1.2,xu*.95),h.espera(Math.max(0,l.t-h.t)+.35,25),l.espera(h.t-l.t),{ini:t,dur:h.t-t,cabos:r,sale:a[a.length-1],pos:op(l,h)}}var Os=[["ins",{ar:"#e9edf2",ab:"#1f2a3d"},"Inspector"],["seg",{ar:"#1d2b4a",ab:"#1d2b4a"},"Seguridad"],["seg",{ar:"#4a5138",ab:"#4a5138"},"Guía canino"],["can",{},"Canino"]];var Ya=new Z;function ni(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ya.copy(t),Ya[n]=0,Ya.normalize();let h=.5*a/(a+o),u=1-Ya.angleTo(i)/l;return Math.sign(Ya[e])===1?u*h:o/(a+o)+h+h*(1-u)}var mc=class i extends We{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new Z,h=new Z,u=new Z(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,_=new Z,m=.5/a;for(let g=0,S=0;g<c.length;g+=3,S+=2)switch(l.fromArray(c,g),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),c[g+0]=u.x*Math.sign(l.x)+h.x*r,c[g+1]=u.y*Math.sign(l.y)+h.y*r,c[g+2]=u.z*Math.sign(l.z)+h.z*r,f[g+0]=h.x,f[g+1]=h.y,f[g+2]=h.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[S+0]=ni(_,h,"z","y",r,n),d[S+1]=1-ni(_,h,"y","z",r,e);break;case 1:_.set(-1,0,0),d[S+0]=1-ni(_,h,"z","y",r,n),d[S+1]=1-ni(_,h,"y","z",r,e);break;case 2:_.set(0,1,0),d[S+0]=1-ni(_,h,"x","z",r,t),d[S+1]=ni(_,h,"z","x",r,n);break;case 3:_.set(0,-1,0),d[S+0]=1-ni(_,h,"x","z",r,t),d[S+1]=1-ni(_,h,"z","x",r,n);break;case 4:_.set(0,0,1),d[S+0]=1-ni(_,h,"x","y",r,t),d[S+1]=1-ni(_,h,"y","x",r,e);break;case 5:_.set(0,0,-1),d[S+0]=ni(_,h,"x","y",r,t),d[S+1]=1-ni(_,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var hv=["#e4e1da","#2f4a6d","#7a2e34","#3f5f4a","#8f989f","#24282e","#b98f57","#5c7fa3","#6b5876","#a9503a","#cfd4d9","#394b3a","#7c8792","#8a664a"],lp=["#262b35","#3a3f47","#2d3648","#4a4640","#5a2a35"],uv=["#2c3e57","#1f2937","#4b4a45","#33415c","#5b6470","#6d6456","#22262c"],fv=["#15181c","#7c2230","#20466e","#5d6368","#2f5a49","#b98330"],Zi=(i,t)=>{let e=atob(i),n=e.length,s=new Uint8Array(n);for(let r=0;r<n;r++)s[r]=e.charCodeAt(r);return new t(s.buffer)},dv={25:4,27:6},pv=`uniform highp sampler2D uG;attribute vec3 hueso;attribute vec3 peso;attribute float parte;attribute vec3 iPose;attribute vec3 iAr;attribute vec3 iAb;varying vec3 vTinte;
mat3x4 filas(int b,int p){return mat3x4(texelFetch(uG,ivec2(b*3,p),0),texelFetch(uG,ivec2(b*3+1,p),0),texelFetch(uG,ivec2(b*3+2,p),0));}
mat3x4 pose(int p){return filas(int(hueso.x+.5),p)*peso.x+filas(int(hueso.y+.5),p)*peso.y+filas(int(hueso.z+.5),p)*peso.z;}`,gc=class i{constructor(t,e=1800,n=60){let s=window.SG3DG;this.max=e,this.cerca=n,this.S=t,this.c=new re,this.per={},this.todas=[];for(let c of s.g){let f=Zi(c.G,Float32Array),d=c.nb,p=new As(f,d*3,f.length/(d*12),$n,Tn);p.needsUpdate=!0;let _=this.per[c.id]={id:c.id,mano:c.mano,alto:c.alto},m=c.id==="can"?4:c.id==="sen"?36:c.id.length>2?6:0,g=m||Math.min(n,40);_.pal=c.pal,_.h=this.malla(c.h,p,c.t,c.id==="sen"?14:g),c.l&&(_.l=this.malla(c.l,p,null,m||e>>1))}this.pas=s.g.filter(c=>c.id.length===2).map(c=>c.id);let r=(c,f,d)=>{let p=new Qn(c,f,d);return p.frustumCulled=!1,p.count=0,p.instanceMatrix.setUsage(Ls),p.setColorAt(0,new re("#fff")),t.add(p),this.todas.push(p),p},a=(c={})=>new ze({roughness:.55,...c}),o=[],l=(c,f,d,p,_,m,g=.03,S=2)=>{let A=new mc(c,f,d,S,Math.min(g,c/2.01,f/2.01,d/2.01));A.translate(p,_,m),o.push(A)};l(.36,.54,.22,0,.35,0,.05,3);for(let c of[-.11,-.037,.037,.11])l(.026,.46,.236,c,.35,0,.012,1);this.maleta=r(us(o),a({roughness:.42}),e>>1),o.length=0;for(let c of[-.13,.13])for(let f of[-.07,.07]){let d=new Mn(.035,.035,.03,8).toNonIndexed();d.rotateZ(Math.PI/2),d.translate(c,.035,f),o.push(d)}for(let c of[-.09,.09])l(.016,.4,.016,c,.82,-.08,.004,1);l(.21,.03,.03,0,1.02,-.08,.012,1),this.manija=r(us(o.map(c=>c.index?c.toNonIndexed():c)),a({color:"#2b2f35",metalness:.4}),e>>1),o.length=0,l(.29,.44,.15,0,0,0,.06,3),l(.22,.2,.06,0,-.08,-.09,.03,2),this.morral=r(us(o),a({roughness:.9}),e>>1),o.length=0,l(.075,.15,.012,0,0,0,.006,1),this.cel=r(us(o),a({color:"#101215",roughness:.2,emissive:"#5b7fa8",emissiveIntensity:.25}),e>>2);let h=new Mn(.036,.024,.46,8);h.translate(0,.2,0),this.paleta=r(h,new ze({color:"#ff5a14",emissive:"#ff4a08",emissiveIntensity:1.1,roughness:.4}),40);let u=new la(.36,16);u.rotateX(-Math.PI/2),u.translate(0,.03,0),this.sombra=r(u,this.ms=new on({transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}),e+12),this.sombra.renderOrder=1,this.quien=[],this.px=new Float32Array(e*3),this.fr=new Ci,this.mm=new Ie,this.es=new wi(new Z,1.1)}malla(t,e,n,s){let r=new Ea,a=(p,_,m,g)=>r.setAttribute(p,new bn(_,m,g)),o=Zi(t.p,Int16Array),l=Zi(t.nn,Int8Array),h=new Float32Array(o.length),u=Zi(t.w,Uint8Array);for(let p=0;p<h.length;p++)h[p]=o[p]/8e3;a("position",h,3);let c=new Float32Array(l.length);for(let p=0;p<c.length;p++)c[p]=l[p]/127;a("normal",c,3),a("hueso",new Float32Array(Zi(t.b,Uint8Array)),3),a("peso",new Float32Array(u).map(p=>p/255),3),a("parte",new Float32Array(Zi(t.m,Uint8Array)),1),r.setIndex(new bn(Zi(t.f,Uint16Array),1));let f=new ze({roughness:.78,side:qe,alphaTest:n?.45:0});if(t.uv){a("uv",Zi(t.uv,Uint16Array),2,!0);let p=new Sn;p.flipY=!1,p.colorSpace=Qe,p.anisotropy=4;let _=new Image;_.onload=()=>{p.image=_,p.needsUpdate=!0,this.listo&&this.listo()},_.src="data:image/webp;base64,"+n,f.map=p}else{let p=Zi(t.c,Uint8Array);a("color",new Float32Array(p).map(_=>Math.pow(_/255,2.2)),3),f.vertexColors=!0}f.onBeforeCompile=p=>{p.uniforms.uG={value:e},p.vertexShader=pv+`
`+p.vertexShader.replace("#include <beginnormal_vertex>","mat3x4 G0=pose(int(iPose.x+.5));if(iPose.z>.01)G0=G0*(1.-iPose.z)+pose(int(iPose.y+.5))*iPose.z;vec3 objectNormal=vec4(normal,0.)*G0;vTinte=parte>.5&&parte<1.5?iAr:parte>1.5&&parte<2.5?iAb:vec3(1.);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*G0;"),p.fragmentShader=`varying vec3 vTinte;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTinte;`)};let d=new Qn(r,f,s);return d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(Ls),d.at=["iPose","iAr","iAb"].map(p=>{let _=new ss(new Float32Array(s*3),3);return _.setUsage(Ls),r.setAttribute(p,_),_}),d.tope=s,this.S.add(d),this.todas.push(d),d}empieza(t,e,n,s={}){this.n=0,this.off=t,this.filtro=e,this.L=[],this.cam=n,this.tr=s,n.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let r of this.todas)r.count=0}static m(t,e,n,s,r,a,o,l,h=0){let u=e*16,c=Math.sin(h),f=Math.cos(h);t[u]=o*l,t[u+1]=0,t[u+2]=-a*l,t[u+3]=0,t[u+4]=a*c*l,t[u+5]=f*l,t[u+6]=o*c*l,t[u+7]=0,t[u+8]=a*f*l,t[u+9]=-c*l,t[u+10]=o*f*l,t[u+11]=0,t[u+12]=n,t[u+13]=s,t[u+14]=r,t[u+15]=1}cosa(t,e,n,s,r,a,o=0,l=1){let h=t.count;h>=t.instanceMatrix.count||(i.m(t.instanceMatrix.array,h,e,n,s,Math.sin(r),Math.cos(r),l,o),a&&t.setColorAt(h,this.c.set(a)),t.count=h+1)}pon(t,e,n,s,r,a){if(!this.filtro(t.f))return;let o=4.7+t.h+t.f*(4+this.off);if(this.es.center.set(t.x,o+.9,t.z),!this.fr.intersectsSphere(this.es))return;let l=Math.sin(e*13.7+n*7.31)*43758.5,h=l-Math.floor(l),u=h*97.3%1,c=h*31.7%1,f=h*53.9%1,d=this.pas,p=d[u*d.length|0];t.banca&&(p==="f2"||p==="f3")&&(p=f>.5?"f1":"f4");let _=c>.45,m=!_||f>.6?f>.45:!1,g,S=0,A=0;if(t.sent)g=m?27:26;else if(!t.m)g=m?25:24;else{let T=((t.s/1.42+h)%1+1)%1*12;g=Math.floor(T),A=T-g,S=(g+1)%12,_&&(g+=12,S+=12)}let y,M;p==="m2"||p==="f2"?(y=lp[h*89%5|0],M=f>.5?y:lp[c*5|0]):(y=hv[(h*89|0)%14],M=uv[(h*61|0)%7]),a||(y=s),this.L.push({id:p,x:t.x,y:o,z:t.z,g:t.g,e:.96+h*.07,a:g,b:S,mz:A,ar:y,ab:M,d:this.cam.position.distanceToSquared(this.es.center),col:s,nat:a,mal:_,cm:fv[u*47%6|0],mo:!_&&f>.3||_&&f>.85,sent:t.sent,mv:t.m,q:r*1e3+n})}ponE(t,e,{ar:n="#fff",ab:s="#fff",baja:r=0,col:a="#111827",q:o=-1,pal:l=0}={}){if(!this.filtro(e.f))return;let h=4.7+e.h+e.f*(4+this.off),u=t==="can",c,f=0,d=0,p=(e.s/(u?.62:1.42)%1+1)%1*12;e.m?(c=Math.floor(p),d=p-c,f=(c+1)%12,u&&r&&(c+=12,f+=12)):(c=e.pose||(u&&r?25:24),e.pose2&&(f=e.pose2,d=e.mz)),this.es.center.set(e.x,h+.9,e.z),this.L.push({id:t,x:e.x,y:h,z:e.z,g:e.g,e:1,a:c,b:f,mz:d,ar:n,ab:s,d:this.cam.position.distanceToSquared(this.es.center)*.2,col:a,nat:!0,q:o,per:t!=="sen",pal:l})}termina(){let t=this.L,e=676,n=t.filter(a=>a.d<e||a.per);n.length>this.cerca&&n.sort((a,o)=>a.d-o.d);let s=Math.min(n.length,this.cerca);for(let a=0;a<s;a++)n[a].h=1;let r=this.c;for(let a of t){let o=this.per[a.id],l=a.h||!o.l?o.h:o.l;if(l.count>=l.tope&&(l=o.l||l,l.count>=l.tope))continue;let h=l.count++,u=Math.sin(a.g),c=Math.cos(a.g),f=a.e;i.m(l.instanceMatrix.array,h,a.x,a.y,a.z,u,c,f);let[d,p,_]=l.at;d.array[h*3]=a.a,d.array[h*3+1]=a.b,d.array[h*3+2]=a.mz,r.set(a.ar),p.array[h*3]=r.r,p.array[h*3+1]=r.g,p.array[h*3+2]=r.b,r.set(a.ab),_.array[h*3]=r.r,_.array[h*3+1]=r.g,_.array[h*3+2]=r.b,this.cosa(this.sombra,a.x,a.y,a.z,0,a.nat?a.col:"#000000",0,a.id==="can"?.8:1);let m=(S,A)=>[a.x+c*S*f+u*A*f,a.z-u*S*f+c*A*f];if(a.mal){let[S,A]=a.sent?m(-.33,.42):a.mv?m(-.3,-.72):m(-.46,.02),y=a.mv&&!a.sent?.52:0,M=a.g+(a.sent?1.57:0);this.cosa(this.maleta,S,a.y,A,M,a.cm,y),this.cosa(this.manija,S,a.y,A,M,null,y)}if(a.mo&&!a.sent){let[S,A]=m(0,-.235);this.cosa(this.morral,S,a.y+o.alto*.715*f,A,a.g,a.cm)}if(a.pal&&o.pal)for(let S of[0,1]){let A=o.pal[a.a*2+S],y=o.pal[a.b*2+S],M=a.mz,T=P=>[0,1,2].map(D=>A[P][D]*(1-M)+y[P][D]*M),x=T(0),E=T(1),[L,I]=m(x[0],x[2]),N=this.paleta,U=N.count;if(U>=40)break;let R=this.vd||(this.vd=[new Z,new Z(0,1,0),new Fn,new Z(1,1,1),new Ie,new Z]);R[0].set(c*E[0]+u*E[2],E[1],-u*E[0]+c*E[2]).normalize(),R[2].setFromUnitVectors(R[1],R[0]),R[5].set(L,a.y+x[1]*f,I),R[4].compose(R[5],R[2],R[3]),R[4].toArray(N.instanceMatrix.array,U*16),N.setColorAt(U,this.c.set("#ffffff")),N.count=U+1}let g=dv[a.a];if(g!==void 0&&a.h&&o.mano.length&&a.id!=="sen"){let S=o.mano[g],A=o.mano[g+1],[y,M]=m((S[0]+A[0])/2,(S[2]+A[2])/2+.06);this.cosa(this.cel,y,a.y+(S[1]+A[1])/2*f+.07,M,a.g,a.per?"#e8eaed":"#101215",-.75,a.per?1.7:1)}if(a.q>=0&&this.n<this.max){let S=this.n++;this.px[S*3]=a.x,this.px[S*3+1]=a.y,this.px[S*3+2]=a.z,this.quien[S]=a.q}}for(let a of this.todas){if(a.visible=a.count>0,!a.count)continue;let o=(l,h)=>{l.clearUpdateRanges(),l.addUpdateRange(0,h),l.needsUpdate=!0};if(o(a.instanceMatrix,a.count*16),a.at)for(let l of a.at)o(l,a.count*3);else o(a.instanceColor,a.count*3)}}};var yu=78,_c=.12,gi={r0:[1.6,-12,0],r1:[50.85,-11.8,0],r2:[127.5,-11,0],r3:[149,-11,0],l0:[1.6,12.15,0],l1:[50.85,12.1,0],l2:[127.5,11.4,0],l3:[149,11.4,0],t0:[1.6,0,0],p0:[6.9,0,0],p1:[20.4,.4,0],s0:[34.8,4.1,1],s1:[37,4.1,1],s2:[98.6,4.1,1],h:[37,.4,1],e0:[32.6,.4,1],n0:[34.8,-4,1],n1:[37,-4.5,1],n2:[98.6,-4.3,1],c3:[130.5,-3.8,1],e:[149,-3.6,1]},hp=[["r0","r1"],["r1","r2"],["r2","r3"],["l0","l1"],["l1","l2"],["l2","l3"],["r0","t0"],["t0","l0"],["r1","l1"],["r2","l2"],["t0","p0"],["p0","p1"],["p1","e0"],["e0","h"],["s0","s1"],["s1","s2"],["s1","h"],["h","n1"],["n0","n1"],["n1","n2"],["s2","n2"],["n2","c3"],["c3","e"],["e","r3"],["e","l3"]],up=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],(i[2]-t[2])*4),xc=i=>{let t=0;for(let e=1;e<i.length;e++)t+=up(i[e-1],i[e]);return t},ja=Object.keys(gi),jn={};for(let i of ja){jn[i]={};for(let t of ja)jn[i][t]=i===t?[0,i]:[1e9,null]}for(let[i,t]of hp){let e=up(gi[i],gi[t])+(gi[i][2]!==gi[t][2]&&(i==="e"||t==="e")?20:0);jn[i][t]=[e,t],jn[t][i]=[e,i]}for(let i of ja)for(let t of ja)for(let e of ja)jn[t][i][0]+jn[i][e][0]<jn[t][e][0]&&(jn[t][e]=[jn[t][i][0]+jn[i][e][0],jn[t][i][1]]);var mv=(i,t)=>{let e=[gi[i]];for(;i!==t;)i=jn[i][t][1],e.push(gi[i]);return e};function $a(i,t,e,n){let s=null;for(let[r,a]of hp){let o=gi[r],l=gi[a];if(o[2]!==e||l[2]!==e)continue;let h=l[0]-o[0],u=l[1]-o[1],c=Math.max(0,Math.min(1,((i-o[0])*h+(t-o[1])*u)/(h*h+u*u))),f=[o[0]+h*c,o[1]+u*c,e],d=Math.hypot(f[0]-i,f[1]-t);(!s||d<s.l)&&(s={l:d,a:r,b:a,q:f})}return{x:i,z:t,f:e,g:n,a:s.a,b:s.b,ap:s.l>.05?[s.q,[i,t,e]]:[[i,t,e]]}}function vc(i,t){let e=[...i.ap].reverse();if(i.a===t.a&&i.b===t.b){let r=[...e,...t.ap];return{P:r,l:xc(r)}}let n=null;for(let r of[i.a,i.b])for(let a of[t.a,t.b]){let o=xc([e[e.length-1],gi[r]])+jn[r][a][0]+xc([gi[a],t.ap[0]]);(!n||o<n.l)&&(n={l:o,i:r,j:a})}let s=[...e,...mv(n.i,n.j),...t.ap];return{P:s,l:xc(s)}}var cp={A16:[34.8,-2.4],A17:[38.4,-2.4],A22:[38.4,3.2],A23:[34.8,5.2],A13:[48.1,-5.2],A10:[82,-5.2]},Fr={};{let i=(t,e,n,s,r)=>{Fr[t]=$a(s,r,e,Math.atan2(n.x-s,n.z-r))};for(let t in nn){let e=nn[t],n=Math.min(e.a/2-.45,2.2);e.e==="x"?i(t,0,e,e.x+1,e.z+(e.z<0?n:-n)):i(t,0,e,e.x+n,e.z+(e.z<0?-1:1))}for(let t in cp)i(t,1,De[t],...cp[t]);i("PA",0,sn.PA,6.5,4.7),i("PB",0,sn.PB,6.5,1.6)}var gv=[[0,0],[-1.2,.6],[-3,0],[-1.7,-.25]],yc=class{constructor(t,e,n){this.S=[],this.E={},this.R=[],this.J=t;for(let c of n)this.E[c]=[{h:-1e9,ab:1}];let s=t.map(c=>({...c,j:c,p:1,pre:[]})),r=e.map(c=>{let f=c.nodos?Ur(c,0,!1):vu(c,0),d={r:1,c,dur:f.dur,lo:c.t0+.1,hi:c.t1-f.dur-.3,pre:[]};return c.nodos||(d.B=$a(...f.puerta,1)),d});for(let c of r){c.pt=[];for(let f of s)c.c.puertas.includes(f.id)&&(!f.ab&&f.t>=c.c.t0-5.01&&f.t<=c.c.t1+.01?(c.pre.push(f),f.lo0!==void 0&&(f.lo=Math.min(f.lo,Math.max(f.lo0,c.c.t0))),f.hi=Math.min(f.hi,Math.max(f.lo,c.hi-.5)),c.pt.push(f),f.pr=1):f.ab&&f.t>=c.c.t0&&f.t<=c.c.t1+5&&(f.pre.push(c),c.hi=Math.min(c.hi,f.hi-c.dur-.3),c.pt.push(f),f.pr=1))}let a={};for(let c of[...s].sort((f,d)=>f.t-d.t||f.ab-d.ab))a[c.id]&&c.pre.push(a[c.id]),a[c.id]=c;let o=[...s,...r],l=-60,h=$a(147,-3.7,1,-Math.PI/2);this.S.push({t0:-1e9,t1:-60,c:Ui([[148,-3.6,1,0,0],[147,-3.7,1,0,0]]),q:1});let u=c=>{if(c.p)return Fr[c.id];if(c.B)return c.B;let f=Ur(c.c,0,!1).cabos.map(_=>$a(_[0],_[1],0,0)),d=vc(h,f[0]).l,p=vc(h,f[1]).l;return c.inv=p<d,f[c.inv?1:0]};for(;o.length;){let c=o.filter(A=>A.pre.every(y=>y.h!==void 0));c.length||(c=o);for(let A of c)A.m=u(A),A.v=A.m===h?{l:0}:vc(h,A.m),A.d=A.v.l/yu;let f=Math.min(...c.map(A=>A.lo-A.d));f>l&&(l=f);let d=c.filter(A=>A.lo-A.d<=l+1e-6),p=d.reduce((A,y)=>y.hi<A.hi?y:A),_=p,m=l+p.d>p.hi?d.filter(A=>A.hi<=p.hi+3):0;if(m)_=m.reduce((A,y)=>y.d<A.d?y:A);else for(let A of[...d].sort((y,M)=>y.d-M.d)){if(A===p||A.d>=_.d&&_!==p)break;if(Math.max(l+A.d,A.lo)+(A.dur||_c)+(A.m===p.m?0:vc(A.m,p.m).l/yu)<=p.hi){_=A;break}}let g=l+_.d;_.v.P&&_.v.l>.05&&this.S.push({t0:l,t1:g,c:Ui(_.v.P.map(A=>[A[0],A[1],A[2],0,0])),B:_.m,x:_});let S=Math.max(g,_.lo);if(_.sale=l,_.p)this.S.push({t0:g,t1:S+_c,B:_.m,x:_,desde:S}),_.h=S+_c,_.j.h=S+_c/2,(this.E[_.id]=this.E[_.id]||[]).push({h:_.j.h,ab:_.ab}),l=_.h,h=_.m;else{let A=_.c.nodos?Ur(_.c,S,_.inv):vu(_.c,S);this.S.push({t0:g,t1:S,B:_.m,x:_}),this.S.push({t0:S,t1:S+A.dur,r:A,x:_}),_.h=S+A.dur,_.rev=A,l=_.h,h=_.c.nodos?$a(A.sale[0],A.sale[1],0,0):_.m}o=o.filter(A=>A!==_)}for(let c in this.E)this.E[c].sort((f,d)=>f.h-d.h);for(let c of r){let f=c.c,d=c.pt.filter(S=>!S.ab),p=c.pt.filter(S=>S.ab),_=c.rev.ini,m=_+c.dur,g=Math.max(m,...p.map(S=>S.h));this.R.push({...f,ini:_,listo:m,dur:c.dur,desde:Math.min(c.sale,...d.map(S=>S.sale)),hasta:g,cierra:d.map(S=>({id:S.id,h:S.h})).sort((S,A)=>S.h-A.h),abre:p.map(S=>({id:S.id,h:S.h})).sort((S,A)=>S.h-A.h),tarde:Math.max(0,g-f.t1),fase:S=>S<_?0:S<m?1:S<g?2:3})}this.R.sort((c,f)=>c.t0-f.t0)}abierta(t,e){let n=0;for(let s of this.E[t]||[]){if(s.h>e)break;n=s.ab}return!!n}seg(t){let e=this.S,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t0<=t?n=r:s=r-1}return n}pos(t,e,n){let s=this.seg(e),r=this.S[s],a=.07;if(this.en(s,t,e,n),t&&s&&e<r.t0+a){let o={};this.en(s-1,t,r.t0-1e-6,o);let l=(e-r.t0)/a,h=Math.hypot(n.x-o.x,n.z-o.z);h>.15&&(n.x=o.x+(n.x-o.x)*l,n.z=o.z+(n.z-o.z)*l,n.f=o.f+(n.f-o.f)*l,n.m||(n.m=1,n.s=h*l))}return!0}en(t,e,n,s){let r=this.S[t];if(s.sent=0,s.h=0,r.r){r.r.pos(e,Math.min(n,r.t1-1e-6),s),n>=r.t1&&(s.m=0);return}let a=r,o=t;for(;!a.c&&!a.r&&o;)a=this.S[--o];if(a.r)a.r.pos(e,a.t1-1e-6,s),s.m=0,s.pose=24;else{let l=a.c.L,h=a===r?Math.min(l,(n-r.t0)*yu):l,[u,c]=gv[e],f=Math.max(0,h+u);$i(a.c,f,0,s),c&&(s.x+=Math.cos(s.g)*c,s.z-=Math.sin(s.g)*c),s.s=f,s.m=h<l&&n<r.t1&&f>0?1:0,s.pose=24}!e&&r.B&&!r.c&&r.B.g!==void 0&&(s.g=r.B.g,r.desde!==void 0&&n>=r.desde&&n<r.t1&&(s.pose=25)),!e&&r.c&&n>=r.t1&&r.B&&(s.g=r.B.g||s.g)}salta(t){let e=this.seg(t),n=r=>r.x&&(r.x.r||r.x.pr);if(n(this.S[e])&&t<this.S[e].t1+.05)return t;let s=this.S.slice(e+1).find(n);return s?s.t0:null}hace(t){let e=this.seg(t),n=this.S[e],s=n.x;return!s||t>=n.t1?null:s.p?{va:!!n.c,id:s.id,ab:s.ab}:{va:!n.r,proc:s.c}}};var Ln=72,fp={};for(let i in Fe)fp[i]=Yd(Fe[i]);var _v=/A33\d|A34\d|A35\d|B7[5678]\d|B78/,Za=(i,t)=>t>0&&Bn(i+21,t)<.33&&!(t>1&&Bn(i+21,t-1)<.33)?t-1:t,Bn=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Mc=class{constructor(t){this.api=t,this.k="",this.V=[],this.R=[],this.lista={}}arma(){let{api:t}=this,e=t.st(),n=t.firma();if(n===this.k)return!1;this.k=n,this.eq=new yc(this.cambios(),t.procesos(),[]),this.R=this.eq.R,this.lista={};for(let s of this.R)s.nodos||(this.lista[s.b.i]=s.listo);return this.V=e.acc.map((s,r)=>this.vuelo(s,r)).filter(Boolean),!0}cambios(){let{api:t}=this,[e,n]=t.dia(),s=[],r=t.st().acc.filter(c=>c.acc==="emb"),a=t.procesos().filter(c=>!c.nodos).map(c=>({id:t.PRSALA[c.k],t0:c.t0,t1:c.t1})).filter(c=>!r.some(f=>f.ini<c.t1&&f.ini+f.dur>c.t0&&t.reglaEsc(f).ab.includes(c.id))),o=c=>{let f=t.rutear(c),d=new Set;if(c>=e&&c<n){for(let _ of f.abiertas)nn[_]&&d.add(_);for(let _ of f.esc)De[_]&&d.add(_);let p=t.puntaSala(c);p.abre.A&&d.add("PA"),p.abre.B&&d.add("PB");for(let _ of a)c>=_.t0&&c+4.9<_.t1&&d.delete(_.id)}return d},l=new Set,h=null,u={};for(let c=e;c<=n;c+=5){let f=o(c),d=t.rutear(c);for(let p of l)f.has(p)||s.push({id:p,ab:0,t:c,lo:c,lo0:u[p],hi:c+3});for(let p of f)if(!l.has(p)){let _=t.PUERTA[p],m=sn[p]||h&&((h.cierre||{})[p]||_&&[_.a,_.b].some(g=>h.dueno[g]&&d.dueno[g]&&h.dueno[g]!==d.dueno[g])||De[p]&&t.st().acc.some(g=>g.acc==="emb"&&g.ini<c&&g.ini+g.dur>=c&&(t.reglaEsc(g).ce||[]).includes(p)));s.push({id:p,ab:1,t:c,lo:m?c:c-4,hi:c})}for(let p of d.rutas)if(p.ok)for(let _ of p.puertas)u[_]=c+5;for(let p of r)if(p.ini<=c&&p.ini+p.dur>c)for(let _ of t.reglaEsc(p).ab)u[_]=c+5;l=f,h=d}return s}habil(t,e,n){let s=-1e9;for(let r of t){let a=this.ult(r,n);a&&a.ab&&(s=Math.max(s,a.h))}if(e){for(let r of this.eq.J)if(!r.ab&&r.t<=n&&r.t>n-5){let a=this.api.PUERTA[r.id];a&&(e.includes(a.a)||e.includes(a.b))&&(s=Math.max(s,r.h))}}return s}ult(t,e){let n=null;for(let s of this.eq.J)s.id===t&&s.t<=e&&(n=s);return n}revisiones(t){return this.R.filter(e=>t>=e.desde&&t<e.hasta+.4)}vuelo(t,e){let{api:n}=this,s=(t.v||"").match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),r=_v.test(t.v||""),a=r?240:150,o=t.ini+t.dur,l=t.acc==="des",h={a:t,i:e,ancho:r,N:a,fin:o,llega:l,c:t.tipo+(l?"D":"E"),nom:(t.v||"").split(" · ")[0].replace("?","").trim()||"sin número",al:s?s[1]:"",semilla:e*37%997};if(l&&t.bus)return h.N=0,h.remoto=!0,h;let u=[];for(let c=Math.floor(t.ini/5)*5;c<o;c+=5)u.push(c);if(l){let c={};h.tr=u.map(m=>{let g=n.rutear(m).rutas.find(A=>A.a.i===e);if(!g||!g.ok)return{t:m,ok:!1,aun:!g};let S=g.pasos.join();return{t:m,ok:!0,hab:this.habil(g.puertas,g.nodos,m),puertas:g.puertas,pasos:g.pasos,c:c[S]=c[S]||this.des(t,r,g)}});let f=h.tr.find(m=>m.ok);h.base=f?f.c:this.des(t,r,{nodos:["R3"],pasos:[]});let d=h.base.c.L/Ln,p=Math.max(2,Math.min(a/14,t.dur-d-1.5));h.T0=m=>{let g=Za(h.semilla,m);return t.ini+.6+p*(g+Bn(h.semilla,g)*.6)/a+(m-g)*.006};let _=0;h.cola=0,h.pax=[];for(let m=0;m<a;m++){let g=h.T0(m),S=Math.max(0,Math.min(h.tr.length-1,Math.floor((g-u[0])/5)));if(h.tr[S]?.ok){let M=h.tr[S],T=Math.max(1,M.c.tope-1-h.cola*.55);if(M.hab>g+T/(Ln*(.86+.3*Bn(h.semilla+3,m))))h.pax.push({t0:g,c:M.c.c,alto:T,sale:M.hab+h.cola++*.04}),h.hab=Math.max(h.hab||0,M.hab);else{let x={t0:g,c:M.c.c},E=Bn(h.semilla+31,m),L=.25+E*2.2;E<.13&&Za(h.semilla,m)===m&&Za(h.semilla,m+1)===m+1&&g+x.c.L/(Ln*.84)+L<o-.6&&(x.pau={s:M.c.tope+(x.c.L-M.c.tope)*(.15+Bn(h.semilla+32,m)*.6),d:L}),h.pax.push(x)}continue}let A=h.tr.slice(S).find(M=>M.ok),y=_++;h.pax.push({t0:g,c:(A?A.c:h.base).c,alto:Math.max(1,(A?A.c:h.base).tope-1-y*.55),sale:A?A.t+y*.05:1/0})}h.espera=_}else{let c=t.psn,f=c==="19"||c==="20",d=Fe[f?"P":c];h.S=d,h.L=fp[f?"P":c],h.ing=Ui(dc(c,t.tipo)),h.cruza=$d(h.ing.P),h.ab={};for(let N of d.bl)h.ab[N.a]=Ui(jd(c,r,t.bus,N.a));let p=t.dur,_=Object.values(h.ab)[0].L/Ln,m=n.abordaIni(t),g=m;if(f){let N=Math.floor(m/5)*5,U=Math.max(...[N,N+5].map(R=>this.habil([c==="19"?"PA":"PB",...c==="19"?["B7"]:[]],["H","T","P","L0"],R)));U>m&&(U<m+30||U>1e5)&&(m=U+.1),g=U>1e5?g:m}let S=Math.max(o-2-_,m+1.5),A=this.lista[e],y=Math.max(t.ini-Math.min(h.ing.L/Ln,6),A===void 0?-1/0:A+.3-(h.ing.L-14)/(Ln*1.16),...n.reglaEsc(t).ab.map(N=>{let U=this.ult(N,Math.floor(t.ini/5)*5),R=De[N],P=R&&U&&U.ab?h.ing.P.findIndex(D=>Math.hypot(D[0]-R.x,D[1]-R.z)<.4):-1;return P>0?U.h+.1-h.ing.S[P]/(Ln*1.16):-1/0})),M=Math.max(y+2,g+(Math.max(o-2-_,g+1.5)-g)*.35-h.ing.L/Ln*.6);h.iniAb=m;let T=n.reglaEsc(t).ab,x=T.find(N=>(n.st().danos||{})[N]==="c"),E=1/0;if(x){let N=De[x],U=h.ing.P.findIndex(R=>Math.hypot(R[0]-N.x,R[1]-N.z)<.4);U>0&&(E=h.ing.S[U]-1)}h.roto=E<1/0?x:null;let L=f&&!t.bus&&u.every(N=>{let U=n.rutear(N).rutas.find(R=>R.a.i===e);return U&&!U.ok});h.sinCam=L;let I=e*53%h.L.sillas;h.pax=[];for(let N=0;N<a;N++){let U=h.L[N<h.L.sillas?(N+I)%h.L.sillas:Math.min(h.L.length-1,N)],R=Za(h.semilla,N),P=y+(M-y)*(R+Bn(h.semilla,R))/a+(N-R)*.006,D=h.ab[U[4]],q=D.P[0],F=h.ing.P[h.ing.P.length-1],tt=Math.hypot(U[0]-F[0],U[4]-F[1]),J=Math.abs(U[1]-U[4]),et=Math.abs(U[2]-U[0]),lt=Math.hypot(U[0]-q[0],U[4]-q[1]),ut=Bn(h.semilla+5,R);h.entro=Math.max(h.entro||0,P+h.ing.L/(Ln*.86)+.2);let Tt=m+(S-m)*ut-(et+J+lt)/Ln;Tt=Math.max(Tt,P+(h.ing.L+tt+J+et)/Ln+.3),h.pax.push({ta:P,tb:L?1/0:Tt,l:U,ab:D,g:q,u:F,d1:tt,d2:J,d3:et,e1:lt,alto:E-N*.45}),!L&&E===1/0&&U[5]&&this.paseo(h,h.pax[N],N,f)}}return h}paseo(t,e,n,s){let r=Bn(t.semilla+41,n);if(r>.2)return;let a=e.l,o=t.S.f,l=t.S.bl.find(_=>_.a===a[4])||t.S.bl[0],h=[[a[0],a[1]],[a[0],a[4]]];if(s)h.push(...a[4]<0?[[38.4,a[4]],[38.6,-1.75],[43,-1.75],[43.1,-3],[41.4,-3.5],[41.4,-4.6-r*18]]:[[38.4,a[4]],[38.6,2.4],[43.3,2.4],[43.3,3.75],[41.7,3.8],[41.6,5.2],[41.4,6-(r-.2)*17]]);else{let _=l.x0+(l.x1-l.x0)*Bn(t.semilla+42,n);h.push([Math.abs(_-a[0])<4?a[0]+(_<a[0]?-5:5):_,a[4]])}let u=Ui(h.map(_=>[_[0],_[1],o,0,.15])),c=s?1+r*4:.4+r*3,f=2*u.L/(Ln*.8)+c,d=e.ta+(t.ing.L+e.d1+e.d2+e.d3)/(Ln*.8)+1,p=e.tb-1-f-d;p<=0||e.tb>1e5||(e.ps={t:d+p*Bn(t.semilla+43,n),d:c,c:u,b:s})}des(t,e,n){let{P:s,tope:r}=qd(t.psn,e,n.nodos,n.pasos),a=Ui(s);return{c:a,tope:a.S[r]}}pos(t,e,n,s){let r=t.pax[e];if(!r)return!1;let a=Za(t.semilla,e),o=Bn(t.semilla+9,a)*1.7-.85,l=Bn(t.semilla+11,e)*6.28,h=Ln*(.86+.3*Bn(t.semilla+3,a)),u=m=>Math.max(-1,Math.min(1,o+(e-a)*(o>0?-.7:.7)+.24*Math.sin(m*.16+l))),c=m=>m*h+2*Math.sin(m*5.5*(.8+.4*Bn(t.semilla+12,a)));if(s.pose=0,s.sent=0,s.m=1,s.banca=r.l?r.l[5]:0,t.llega){if(n<r.t0||n>t.fin+4)return!1;let m=c(n-r.t0);if(r.pau&&m>r.pau.s){let g=n-r.t0-r.pau.d,S=c(Math.max(0,g));if(S<=r.pau.s)return $i(r.c,r.pau.s,u(r.pau.s)<0?-1:1,s),s.s=r.pau.s,s.m=0,!0;m=S}if(r.alto!==void 0)if(n<r.sale){if(m>=r.alto&&(m=r.alto,s.m=0),n>t.fin)return!1}else m=r.alto+c(n-r.sale);return m>=r.c.L?(s.fin=1,!1):($i(r.c,m,u(m),s),s.s=m,!0)}if(n<r.ta||n>t.fin)return!1;let f=c(n-r.ta),d=r.l;if(r.alto<1/0){let m=Math.max(1,r.alto);return f>=m&&(f=m,s.m=0),$i(t.ing,f,u(f),s),s.s=f,!0}if(f<t.ing.L)return $i(t.ing,f,u(f),s),s.s=f,!0;let p=t.S.f;if(s.f=p,s.h=0,n<r.tb){let m=f-t.ing.L;if(s.s=f,m<r.d1){let g=m/r.d1;return s.x=r.u[0]+(d[0]-r.u[0])*g,s.z=r.u[1]+(d[4]-r.u[1])*g+o*.35*Math.sin(g*3.1416),s.g=Math.atan2(d[0]-r.u[0],d[4]-r.u[1]),!0}if(m-=r.d1,m<r.d2)return s.x=d[0],s.z=d[4]+(d[1]-d[4])*m/r.d2,s.g=d[1]>d[4]?0:Math.PI,!0;if(r.ps&&n>r.ps.t){let g=r.ps,S=g.c.L,A=(n-g.t)*Ln*.8,y=g.d*Ln*.8;if(A<2*S+y){let M=A<S,T=M?A:A<S+y?S:2*S+y-A;return $i(g.c,T,0,s),A>=S+y?s.g+=Math.PI:M||(s.m=0,g.b||(s.g=t.S.bl[0].z0<0?Math.PI:0)),s.s=A,!0}}return s.m=0,s.x=d[2],s.z=d[1],s.sent=d[5],s.g=d[5]?d[3]>0?Math.PI/2:-Math.PI/2:d[3],!0}let _=c(n-r.tb);if(s.s=_,_<r.d3+r.d2)return _=Math.max(0,_-r.d3),s.x=d[0],s.z=d[1]+(d[4]-d[1])*(r.d2?_/r.d2:1),s.g=d[1]>d[4]?Math.PI:0,!0;if(_-=r.d3+r.d2,_<r.e1){let m=_/r.e1;return s.x=d[0]+(r.g[0]-d[0])*m,s.z=d[4]+(r.g[1]-d[4])*m,s.g=Math.atan2(r.g[0]-d[0],r.g[1]-d[4]),!0}return _-=r.e1,_>=r.ab.L?(s.fin=1,!1):($i(r.ab,_,u(_),s),s.s=_,!0)}cuenta(t,e){if(e<t.a.ini-8)return{ya:0,va:0};if(e>=t.fin+4)return{ya:t.pax?t.N-(t.llega?this.sinSalir(t):t.roto||t.sinCam?t.N:0):0,va:0};let n=0,s=0,r={};for(let a=0;a<t.N;a++)r.fin=0,this.pos(t,a,e,r)?s++:r.fin&&n++;return{ya:n,va:s}}sinSalir(t){return t.pax.filter(e=>e.sale===1/0).length}enEscena(t){return this.V.filter(e=>t>=e.a.ini-6&&t<e.fin+4)}};var Zn=4.7+4,dp=.27,pp=.5,xv={R3:"Pasillo a migración, final",R2:"Pasillo a migración",R1:"Pasillo 22–27, centro",R0:"Pasillo 22–27, punta",T:"Punta, puente 20",P:"Punta, puente 19",L0:"Pasillo 19–11, punta",L1:"Pasillo 19–11, centro",L2:"Pasillo a llegadas nacionales",L3:"Pasillo a llegadas nacionales, final",H:"Sala C7/B7"},gp={22:"Sala C8/B6",24:"Sala C9/B5",27:"Sala B3",17:"Sala C6/B8",15:"Sala C5",P:"Sala C7/B7"},Ji={...nn,...sn,...De,...On,...An,...gn,...mn},Ja=i=>!!(De[i]||On[i]||An[i]||mn[i]&&mn[i].f),vv=Object.keys(Ji),ps=(i,t,e,n,s,r)=>({x0:Math.min(i,t),x1:Math.max(i,t),z0:Math.min(e,n),z1:Math.max(e,n),n:r,en(a,o){return a>=this.x0&&a<=this.x1&&o>=this.z0&&o<=this.z1?s:null}}),bc=(i,t,e,n,s=.2)=>{let r=t[0]-i[0],a=t[2]-i[2],o=Math.hypot(r,a)||1;return{n,en(l,h){let u=l-i[0],c=h-i[2],f=(u*r+c*a)/o;return f<-s||f>o+s||Math.abs(u*a-c*r)/o>e?null:i[1]+(t[1]-i[1])*Math.max(0,Math.min(1,f/o))}}},yv=(i,t,e,n,s)=>({n:s,en(r,a){return Math.hypot(r-i,a-e)<n?t:null}}),Tc=(()=>{let i=[["Entrada a las salas, lado nacional",148.5,Zn,11.6,-Math.PI/2],["Entrada a las salas, lado internacional",148.5,Zn,-3.6,-Math.PI/2]];for(let t of["P","22","24","27","17","15"]){let e=Fe[t].bl[0];i.push([gp[t],e.x0-1.4,Fe[t].f?Zn:4.7,e.a,Math.PI/2])}for(let t in me){let e=me[t],n=e.fijo[0],s=e.s?[e.x,e.s*16.5]:[1.6,0];i.push(["Puente de la "+t,n[0],4.7-(e.fijo.length>1?.2:.5),n[1],Math.atan2(s[0]-n[0],s[1]-n[1])])}return i.push(["Pasillo, junto a migración",146,4.7,-11,-Math.PI/2],["Pasillo, junto a llegadas nacionales",146,4.7,11.4,-Math.PI/2]),i})(),Sc=class{constructor(t){this.E=t,this.C=new Map;for(let n of t.muros)for(let s=Math.floor((n[0]-.7)/2);s<=Math.floor((n[1]+.7)/2);s++)for(let r=Math.floor((n[2]-.7)/2);r<=Math.floor((n[3]+.7)/2);r++){let a=s*1e3+r,o=this.C.get(a);o||this.C.set(a,o=[]),o.push(n)}let e=this.S=[];e.push(ps(0,150,-14.3,14.3,4.7,"4"),ps(31.8,150,-14.3,14.3,Zn,"8"),ps(22,31.8,-14.3,-.3,Zn,"8"),ps(22,31.8,2.4,14.3,Zn,"8"),ps(0,22,-14.3,-1.2,Zn,"8"));for(let n of[.4,1.7])e.push(bc([31.6,Zn,n],[22.6,4.7,n],.42,"Escalera de la sala C7/B7",.25));for(let n in me){let s=me[n],r=s.s,a=s.r,o=[s.s?[s.x,4.7,r*(s.r?18.7:14.3)]:[0,4.7,0]],l="Puente de la "+n;s.fijo.forEach((p,_)=>o.push([p[0],4.7-(_===s.fijo.length-1?.5:.2),p[1]]));for(let p=1;p<o.length;p++)e.push(bc(o[p-1],o[p],.95,l,.3),yv(o[p][0],o[p][1],o[p][2],p===o.length-1?1.6:1,l));if(!a)continue;let h="Rampa de la "+n,u=(4.7+Zn)/2,c=s.x+a*2.2,f=c+a*di,d=f+a*2;for(let p of[4.7,Zn])e.push(ps(s.x-(a>0?1.8:2.2),s.x+(a>0?2.2:1.8),r*(14.3-.1),r*18.4,p,p===4.7?l:h));e.push(ps(s.x-1,s.x+1,r*18.3,r*18.9,4.7,l));for(let[p,_]of[[17.6,Zn],[15.5,4.7]])e.push(bc([c,_,r*p],[f,u,r*p],.72,h,.2));e.push(ps(f-a*.1,f+a*1.7,r*14.8,r*18.3,u,h))}}suelo(t,e,n,s){let r=null,a;for(let o of this.S){let l=o.en(t,e);l!==null&&Math.abs(l-n)<=pp&&(r===null||l>r+.001)&&(r=l,a=o.n)}if(!s)for(let o in this.E.tele){let l=this.E.tele[o];if(l.k<.9||!l.B)continue;let h=bc(l.E,l.B,.95,"",.1).en(t,e);h!==null&&Math.abs(h-n)<=pp&&(r===null||h>r+.001)&&(r=h,a="Puerta del avión de la "+o)}return r!==null&&(this.n=a),r}cerrada(t){return this.E.puertas[t].ab<.55}choca(t,e,n,s=dp){if(this.muro(t,e,n,s))return 1;let r=this.fijo(t,e,n,s,!0);return r&&r!==1&&(!this.cerrada(r)||this.libre&&this.libre(r))?0:r}muro(t,e,n,s){let r=this.C.get(Math.floor(t/2)*1e3+Math.floor(e/2));if(r){for(let a of r)if(t>a[0]-s&&t<a[1]+s&&e>a[2]-s&&e<a[3]+s&&n+.32<a[5]&&n+1.6>a[4])return!0}return!1}fijo(t,e,n,s=dp,r){if(!r&&this.muro(t,e,n,s))return 1;for(let a of vv){let o=Ji[a],l=Ja(a)?Zn:4.7;if(Math.abs(n-l)>1.2)continue;let h=o.e==="x"?e-o.z:t-o.x,u=o.e==="x"?t-o.x:e-o.z;if(Math.abs(u)>.09+s||Math.abs(h)>o.a/2+s)continue;let c=Math.min(1.05,o.a/2-.15);return o.a/2-c>.2&&Math.abs(h)>c-s?1:a}return 0}anda(t,e,n){let s=this.choca(t.x,t.z,t.y),r=(h,u)=>{let c=this.suelo(h,u,t.y);if(c===null)return!1;let f=this.choca(h,u,c);return f&&!s?(f!==1&&(t.tope=f),!1):(t.x=h,t.z=u,t.y=c,t.n=this.n,!0)};t.tope=null;let a=Math.hypot(e,n),o=Math.max(1,Math.ceil(a/.12)),l=0;for(let h=0;h<o;h++){let u=e/o,c=n/o,f=t.x,d=t.z;if(!(r(f+u,d+c)||Math.abs(u)>1e-5&&r(f+u,d)||Math.abs(c)>1e-5&&r(f,d+c)))break;l+=Math.hypot(t.x-f,t.z-d)}return l}cerca(t){let e=null;for(let n in Ji){let s=Ji[n],r=Ja(n)?Zn:4.7;if(Math.abs(t.y-r)>1.2)continue;let a=s.e==="x",o=Math.max(0,Math.abs(a?t.z-s.z:t.x-s.x)-s.a/2),l=Math.abs(a?t.x-s.x:t.z-s.z),h=Math.hypot(o,l);h<2&&(!e||h<e.q)&&(e={id:n,q:h})}return e&&e.id}lugar(t){if(t.n!=="4"&&t.n!=="8")return{n:t.n||"",k:null};let e=n=>t.x>=n[0]&&t.x<=n[1]&&t.z>=n[2]&&t.z<=n[3];if(t.n==="4"){for(let n of["H","T","P","R0","R1","R2","R3","L0","L1","L2","L3"])if(Xa[n].some(e))return{n:xv[n],k:n,s:n==="H"?"P":null};return{n:mp(t)||"Nivel 4.70",k:null}}for(let n in Fe)if(n!=="P"&&e(Fe[n].r))return{n:gp[n],k:null,s:n};return{n:mp(t)||(t.x>99&&t.x<144.5&&t.z>-.7&&t.z<8.7?"Comercio":t.z<-3.6?"Circulación internacional del 8.70":t.z>2.4?"Circulación nacional del 8.70":"Circulación del 8.70"),k:null}}},Mv=[["4",39.6,44,-9.6,-2.3,"Baños de la sala C7/B7"],["4",39.6,44.4,4.4,10,"Baños de la sala C7/B7"],["4",45.8,48.2,2.8,5.4,"Baño accesible"],["4",134.6,143.6,-7.7,1.3,"Baños del pasillo a migración"],["4",132.5,134.6,-7.7,-4.3,"Baño accesible"],["4",75.5,84.4,-8,8.3,"Hall de escaleras (servicio)"],["4",88.2,92,-6.2,2,"Hall de ascensor (servicio)"],["8",45.1,60.8,-3.6,2.4,"Baños"],["8",65.4,82.2,-3.6,2.4,"Baños"],["8",62.3,65.4,-3.6,2.4,"Baño accesible"],["8",42.3,45.1,-3.6,2.4,"Hall de ascensor"]],mp=i=>Mv.find(t=>t[0]===i.n&&i.x>t[1]&&i.x<t[2]&&i.z>t[3]&&i.z<t[4])?.[5],_p=i=>mn[i]?`la puerta del puente ${mn[i].p}`+(me[mn[i].p].r?mn[i].f?" (embarque)":" (desembarque)":""):gn[i]?"la puerta de servicio":i;var ms=.5,xp=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Ac=class{constructor(t){this.M=t,this.N=new Map}nodo(t,e,n){let s=this.M.suelo(t*ms,e*ms,n,!0);if(s===null)return null;let r=t+","+e+","+Math.round(s*2),a=this.N.get(r);if(a!==void 0)return a;let o=t*ms,l=e*ms,h=this.M.fijo(o,l,s);return a=h===1?null:{k:r,i:t,j:e,x:o,y:s,z:l,d:h||null,c:this.M.muro(o,l,s,.6)?1.7:1,v:null},this.N.set(r,a),a}vec(t){if(t.v)return t.v;let e=[],n=xp.map(([s,r])=>this.nodo(t.i+s,t.j+r,t.y));for(let s=0;s<8;s++){let r=n[s];if(r){if(s>3){let[a,o]=xp[s];if(!n[a>0?0:1]||!n[o>0?2:3])continue}e.push(r,s>3?ms*1.4142:ms)}}return t.v=e}cerca(t,e,n){let s=null,r=1e9,a=Math.round(t/ms),o=Math.round(n/ms);for(let l=0;l<7&&!s;l++)for(let h=-l;h<=l;h++)for(let u=-l;u<=l;u++){if(Math.max(Math.abs(h),Math.abs(u))!==l)continue;let c=this.nodo(a+h,o+u,e);if(!c)continue;let f=Math.hypot(c.x-t,c.z-n);f<r&&(r=f,s=c)}return s}busca(t,e,n,s){let r=this.cerca(...t),a=e.map(g=>this.cerca(...g)).filter(Boolean);if(!r||!a.length)return null;let o=new Set(a),l=new Map([[r,0]]),h=new Map,u=new Set,c=[[0,r]],f=s?this.franja(s):null,d=f?.5:1,p=g=>Math.min(...a.map(S=>Math.hypot(S.x-g.x,S.z-g.z)+Math.abs(S.y-g.y)*2))*d,_=(g,S)=>{let A=c.push([g,S])-1;for(;A;){let y=A-1>>1;if(c[y][0]<=c[A][0])break;[c[y],c[A]]=[c[A],c[y]],A=y}},m=()=>{let g=c[0],S=c.pop();if(c.length){c[0]=S;let A=0;for(;;){let y=A*2+1;if(y>=c.length||(y+1<c.length&&c[y+1][0]<c[y][0]&&y++,c[y][0]>=c[A][0]))break;[c[y],c[A]]=[c[A],c[y]],A=y}}return g};for(;c.length;){let g=m()[1];if(u.has(g))continue;if(u.add(g),o.has(g)){let y=[];for(let M=g;M;M=h.get(M))y.push(M);return this.alisa(y.reverse())}let S=this.vec(g),A=l.get(g);for(let y=0;y<S.length;y+=2){let M=S[y];if(u.has(M))continue;let T=0;if(M.d&&M.d!==g.d&&(T=n(M.d),T===1/0))continue;let x=A+T+S[y+1]*M.c*(f&&f.has((M.i>>1)+","+(M.j>>1)+","+(M.y>6.7))?.5:1),E=l.get(M);(E===void 0||x<E-1e-9)&&(l.set(M,x),h.set(M,g),_(x+p(M),M))}}return null}franja(t){let e=new Set;for(let n=1;n<t.length;n++){let s=t[n-1],r=t[n],a=Math.hypot(r[0]-s[0],r[1]-s[1]),o=Math.ceil(a)+1;for(let l=0;l<=o;l++){let h=s[0]+(r[0]-s[0])*l/o,u=s[1]+(r[1]-s[1])*l/o,c=s[2]+(r[2]-s[2])*l/o>.5;for(let f of[-1,0,1])for(let d of[-1,0,1])e.add(Math.round(h)+f+","+(Math.round(u)+d)+","+c)}}return e}alisa(t){let e=[t[0]],n=[];for(let a of t)a.d&&n[n.length-1]!==a.d&&n.push(a.d);let s=0;for(;s<t.length-1;){let a=Math.min(t.length-1,s+44);for(;a>s+1&&!this.libre(t[s],t[a]);a=a-s>8?a-4:a-1);e.push(t[a]),s=a}let r=e.map(a=>[a.x,a.y,a.z]);return r.pu=n,r}libre(t,e){let n=Math.hypot(e.x-t.x,e.z-t.z),s=Math.ceil(n/.3),r=t.y;for(let a=1;a<s;a++){let o=a/s,l=t.x+(e.x-t.x)*o,h=t.z+(e.z-t.z)*o,u=this.M.suelo(l,h,r,!0);if(u===null||Math.abs(u-(t.y+(e.y-t.y)*o))>.1||this.M.muro(l,h,u,.42)||this.M.fijo(l,h,u)===1)return!1;r=u}return Math.abs(e.y-r)<.4}},Ka=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][2]-i[e-1][2]);return t};function Ec(i,t){let e={d:1e9};for(let s=1;s<i.length;s++){let r=i[s-1],a=i[s],o=a[0]-r[0],l=a[2]-r[2],h=Math.max(0,Math.min(1,((t.x-r[0])*o+(t.z-r[2])*l)/(o*o+l*l||1))),u=r[1]+(a[1]-r[1])*h,c=Math.hypot(r[0]+o*h-t.x,r[2]+l*h-t.z)+Math.abs(u-t.y);c<e.d-1e-6&&(e={d:c,i:s,p:[r[0]+o*h,u,r[2]+l*h]})}if(!e.i)return 0;let n=[e.p,...i.slice(e.i)];return i.length=0,i.push(...n),e.d}var wc=class{constructor(t,e=90){let n=new Ge,s=.34,r=[[-s,-.3],[0,.12],[0,.42],[-s,0],[s,-.3],[s,0]],a=[[0,1,2],[0,2,3],[4,2,1],[4,5,2]],o=[];for(let l of a)for(let h of l)o.push(r[h][0],0,r[h][1]);n.setAttribute("position",new ge(o,3)),this.m=new Qn(n,new on({toneMapped:!1,side:qe,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),e),this.m.frustumCulled=!1,this.m.renderOrder=3,this.m.count=0,this.max=e,t.add(this.m),this.R=[],this.S=t,this.d=new ln}pinta(t,e){let n=this.m;if(n.count=0,!t||t.length<2){n.visible=!1;return}n.visible=!0,n.material.color.set(e);let r=.55+performance.now()*.0011%1,a=0,o=0,l=this.d;for(let h=1;h<t.length&&a<this.max;h++){let u=t[h-1],c=t[h],f=Math.hypot(c[0]-u[0],c[2]-u[2]);if(f<1e-4)continue;let d=Math.atan2(c[0]-u[0],c[2]-u[2]),p=-Math.atan2(c[1]-u[1],f);for(;r<=o+f&&a<this.max;){let _=(r-o)/f;l.position.set(u[0]+(c[0]-u[0])*_,u[1]+(c[1]-u[1])*_+(Math.abs(p)>.3?.14:.035),u[2]+(c[2]-u[2])*_),l.rotation.set(p,d,0,"YXZ"),l.updateMatrix(),n.setMatrixAt(a++,l.matrix),r+=1}o+=f}n.count=a,n.instanceMatrix.needsUpdate=!0}rotulos(t){for(let e=0;e<Math.max(t.length,this.R.length);e++){let n=this.R[e];n||(n=this.R[e]=new Vi(new Ri({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1})),n.renderOrder=11,n.center.set(.5,0),this.S.add(n));let s=t[e];if(n.visible=!!s,!s)continue;let r=s[0]+s[4];if(n.kk!==r){n.kk=r,n.material.map?.dispose();let o=document.createElement("canvas"),l=o.getContext("2d"),h="700 40px system-ui,sans-serif";l.font=h;let u=Math.ceil(l.measureText(s[0]).width)+44;o.width=u,o.height=84,l.font=h,l.fillStyle=s[4],l.beginPath(),l.roundRect(3,3,u-6,60,18),l.fill(),l.lineWidth=4,l.strokeStyle="#fff",l.stroke(),l.beginPath(),l.moveTo(u/2-10,64),l.lineTo(u/2+10,64),l.lineTo(u/2,82),l.closePath(),l.fillStyle="#fff",l.fill(),l.textAlign="center",l.textBaseline="middle",l.fillText(s[0],u/2,35);let c=new ci(o);c.colorSpace=Qe,n.material.map=c,n.material.needsUpdate=!0,n.r=u/84}let a=e?.034:.044;n.scale.set(a*n.r,a,1),n.position.set(s[1],s[2],s[3])}}};var vp=1e6,Qa=class{constructor(t,e){this.F=t,this.F.k="",t.arma(),this.empieza(e)}empieza(t){let e=this.eq=this.F.eq,n=new Set;this.extra=[],this.L=[];for(let s of e.S){let r=s.x;if(!(!r||n.has(r)))if(n.add(r),r.p)this.L.push({id:r.id,ab:r.ab,j:r.j,h:r.j.h,lo:r.lo,hi:r.hi,m:Fr[r.id]});else{let a=e.R.find(u=>u.id===r.c.id),o=r.c,l=o.nodos?null:Fe[o.k],h=o.nodos?Ur(o,0,r.inv).cabos.map(u=>[u[0],u[1],0]):l.bl.flatMap(u=>[[u.x0+1,u.a,l.f],[u.x1-1,u.a,l.f]]);o.nodos&&r.inv&&h.reverse(),this.L.push({rev:a,h:a.listo,lo:r.lo,hi:a.t1,P:h,v:h.map(()=>0)})}}this.L.sort((s,r)=>s.h-r.h);for(let s of this.L)s.ok=s.h<=t;this.t=t,this.aplica(t)}aplica(t){let e=this.eq,n=this.F;for(let s in e.E)e.E[s]=[];for(let s of this.L)if(s.rev){let r=s.rev,a=e.R.indexOf(r),o=s.ok?s.h:vp,l={...r,listo:o,hasta:o,tarde:s.ok?Math.max(0,o-r.t1):0,fase:h=>s.ok&&h>=o?3:1};a>=0&&(e.R[a]=l),s.rev=l,r.nodos||(n.lista[r.b.i]=o)}else s.j.h=s.ok?s.h:vp,(e.E[s.id]=e.E[s.id]||[]).push({h:s.j.h,ab:s.ab});for(let s of this.extra)(e.E[s.id]=e.E[s.id]||[]).push(s);for(let s in e.E)e.E[s].sort((r,a)=>r.h-a.h);n.R=e.R,this.vuelos(t)}vuelos(t){this.tv=t;let e=this.F;e.api.st().acc.forEach((s,r)=>{s.ini<t+40&&s.ini+s.dur>t-5&&(e.V[r]=e.vuelo(s,r))})}pend(){return this.L.filter(t=>!t.ok)}esta(t,e){return this.eq.abierta(t,e)}maneja(t){return!!(nn[t]||sn[t]||De[t])}mueve(t,e,n){let s=this.L.find(r=>!r.ok&&r.id===t);return s&&!!s.ab===e&&n>=s.lo-.5?(s.ok=1,s.h=n,s.real=1,this.aplica(n),{hecha:s}):(this.extra.push({id:t,ab:e?1:0,h:n}),this.aplica(n),{pronto:s&&!!s.ab===e?s:null})}revisa(t,e){let n=null;if(Math.abs(t-this.t)>3||t<this.t-.2)return this.F.k="",this.F.arma(),this.empieza(t),{salto:1};this.t=t;let s=this.pend()[0];return s&&s.rev&&t>=s.lo-.5&&(s.P.forEach((r,a)=>{!s.v[a]&&Math.hypot(r[0]-e.x,r[1]-e.z)<2.6&&Math.abs((r[2]?8.7:4.7)-e.y)<.8&&(s.v[a]=1,n={punto:s})}),s.v.every(r=>r))?(s.ok=1,s.h=t,this.aplica(t),{hecha:s}):s&&s.id&&t>=s.lo&&this.esta(s.id,t)===!!s.ab?(s.ok=1,s.h=t,this.aplica(t),{hecha:s}):(t-this.tv>5&&this.vuelos(t),n)}sig(t){let e=this.pend();if(!e.length)return null;let n=Math.min(e[0].lo,...e.slice(0,12).map(s=>s.hi-3))-.6;return n>t+2?n:null}};var yp={nal:["🧳","Pasajero nacional"],int:["🌎","Pasajero internacional"],ins:["🦺","Inspector"]},bv=1.9,Sv=4.6,Bs=4.7+4,Mp="#ffd21f",Mu=i=>i[Math.floor(Math.random()*i.length)];function bp(i){let{marco:t,E:e,G:n,F:s,cam:r,api:a}=i,o=new Sc(e),l=new Ac(o),h=new wc(e.S),u=document.createElement("div"),c=!1,f="nal",d="nal",p=0,_=!1,m=!1,g={},S=null,A=0,y=0,M=null,T=null,x=null,E=!1,L=null,I=null,N="",U=null,R=null,P=null,D=new Map,q=0;u.innerHTML=`<div class="v3que" hidden role="dialog" aria-label="Caminar por la terminal"><b>¿Quién quieres ser?</b><div class="v3rol">${Object.entries(yp).map(([k,[nt,xt]])=>`<button type="button" data-rol="${k}"><i>${nt}</i>${xt}</button>`).join("")}</div>
     <label class="v3vu">Tu vuelo<select></select></label>
     <label class="v3in">Empezar en<select>${Tc.map((k,nt)=>`<option value="${nt}">${k[0]}</option>`).join("")}</select></label>
     <p></p><div class="v3dos"><button type="button" class="v3b" data-a="no">Cancelar</button><button type="button" class="v3b v3si" data-a="si">Empezar a caminar</button></div></div>
   <div class="v3yo" hidden><span></span><button type="button" class="v3b" data-a="ojos"></button><button type="button" class="v3b" data-a="bano" aria-pressed="false" title="Ruta al baño más cercano">🚻 Baño</button><button type="button" class="v3b" data-a="cambia">Cambiar</button><button type="button" class="v3b" data-a="sale">✕ Salir</button>
     <div class="v3tar" hidden><div></div><button type="button" class="v3b" data-a="salta" hidden></button></div><div class="v3avi" hidden role="status"></div></div>
   <div class="v3joy" hidden aria-label="Palanca para caminar"><i></i></div>
   <div class="v3man" hidden><button type="button" class="v3b v3ha" data-a="habla" hidden>💬 Hablar</button><button type="button" class="v3b v3pu" data-a="puerta" hidden></button><button type="button" class="v3b" data-a="corre" aria-pressed="false">🏃 Correr</button></div>
   <div class="v3char" hidden role="dialog" aria-label="Conversación"><b></b><p aria-live="polite"></p><div></div></div>`;let F=k=>u.querySelector(k),tt=F(".v3que"),J=F(".v3yo"),et=F(".v3avi"),lt=F(".v3tar"),ut=F(".v3joy"),Tt=F(".v3man"),dt=F(".v3pu"),yt=F(".v3ha"),It=F(".v3char");for(;u.firstChild;)i.antes.before(u.firstChild);let Nt=tt.querySelector(".v3vu select"),Rt=tt.querySelector(".v3in select"),Zt=lt.querySelector("button"),le=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0,vt=k=>a.hhmm(Math.ceil(k-1e-6)),$t=k=>k==="PA"||k==="PB"?(a.puntaSala(i.t()).tipo==="nal"?"C7":"B7")+k[1]:_p(k),ce=k=>k.nom==="sin número"?"vuelo sin número":k.nom;function te(k=d){let nt=i.t(),xt=[];for(let bt of s.V){if(!bt||bt.remoto||bt.a.tipo!==k||bt.sinCam||bt.roto)continue;let Pt=bt.llega?bt.a.ini+1:bt.pax[0].ta;Pt>1e5||(bt.llega?bt.fin-5<nt:bt.fin-7<nt)||xt.push({v:bt,h:Math.max(nt,Pt)})}return xt.sort((bt,Pt)=>bt.h-Pt.h).slice(0,14)}let be=()=>{for(let k of tt.querySelectorAll("[data-rol]")){let nt=k.dataset.rol===d;k.classList.toggle("on",nt),k.setAttribute("aria-pressed",nt)}if(tt.querySelector(".v3vu").hidden=d==="ins",d!=="ins"){T&&(T=null,s.k="",s.arma());let k=te();Nt.innerHTML=k.map(({v:nt,h:xt})=>`<option value="${nt.i}">${a.hhmm(Math.ceil(xt))} · ${nt.llega?"Llegas por la":"Sales por la"} ${nt.a.psn} · ${a.esc(ce(nt))}${nt.llega?"":" · sala "+a.esc(a.sala(nt.a))}</option>`).join("")+'<option value="">Sin vuelo: caminar libre</option>'}de()},de=()=>{let k=d==="ins"||!Nt.value;tt.querySelector(".v3in").hidden=!k,tt.querySelector("p").textContent=(d==="ins"?"En el piso verás la ruta a la puerta que sigue, y arriba el orden de los cambios. Las puertas esperan a que tú las muevas, y los pasajeros también. Es una práctica: no cambia el plan del día. ":k?"Solo pasas por las puertas que estén abiertas a esa hora. ":"Sigue la línea del piso. Solo pasas por las puertas que estén abiertas a esa hora. ")+(le?"Camina con la palanca y desliza el dedo para mirar.":"Camina con W, A, S y D o las flechas, mira arrastrando con el ratón, corre con Mayús, E para las puertas y H para hablar.")};Nt.onchange=de;let Oe=()=>{Ot(),s.arma(),d=f,be(),tt.hidden=!1};tt.onclick=k=>{let nt=k.target.closest("button");nt&&(nt.dataset.rol?(d=nt.dataset.rol,be()):(tt.hidden=!0,nt.dataset.a==="si"&&(p=+Rt.value,f=d,_e(f!=="ins"&&Nt.value!==""?+Nt.value:null))))};let qt=(k,nt,xt=0)=>{et.textContent=k,et.hidden=!k,et.classList.toggle("mal",!!nt),y=performance.now()+xt};function ke(k){if(k.llega){let xt=e.tele[k.a.psn],bt=xt.E,Pt=me[k.a.psn],Ct=Pt.s?[Pt.x,Pt.s*16.5]:[1.6,0];return[0,bt[0],bt[1],bt[2],Math.atan2(Ct[0]-bt[0],Ct[1]-bt[2])]}let nt=k.ing.P[0];return[0,148.5,Bs,nt[1],-Math.PI/2]}function _e(k=null){let nt=c;T&&(s.k="",s.arma(),T=null),i.entra(nt),c=!0,x=null;let xt=Tc[p];if(k!==null){let Wt=te(f).find(Yt=>Yt.v.i===k);Wt&&(x={i:k},Wt.h>i.t()+.05&&i.salta(Wt.h),xt=ke(Wt.v))}let[bt,Pt,Ct,jt,Se]=xt,mt=null;for(let Wt=0;Wt<4&&!mt;Wt+=.3)for(let Yt=0;Yt<6.28&&!mt;Yt+=Wt?.5:7){let ie=Pt+Math.sin(Yt)*Wt,Ce=jt+Math.cos(Yt)*Wt,$e=o.suelo(ie,Ce,Ct);$e!==null&&!o.choca(ie,Ce,$e)&&(mt=[ie,$e,Ce])}mt=mt||[Pt,Ct,jt],o.suelo(mt[0],mt[2],mt[1]),M={x:mt[0],y:mt[1],z:mt[2],n:o.n,cy:mt[1],g:Se,mira:Se,inc:-.1,s:0,m:!1,d:3.1,huella:[]},g={},S=null,m=!1,E=!1,L=null,N="",D.clear(),Ot(),q=i.t(),f==="ins"&&(T=new Qa(s,i.t())),t.classList.add("pie"),J.hidden=Tt.hidden=!1,ut.hidden=!le,B.x=B.y=0,Re(),qt(""),Te(!0),i.ensucia(),t.focus({preventScroll:!0})}function Ye(){if(tt.hidden=!0,!c)return!1;c=!1,t.classList.remove("pie"),J.hidden=Tt.hidden=ut.hidden=et.hidden=lt.hidden=!0,Ot();for(let k in g)(An[k]||gn[k])&&(e.puertas[k].quiere=0);return g={},T&&(T=null,s.k=""),x=null,L=null,h.pinta(null),h.rotulos([]),D.clear(),z.clear(),M=null,i.sale(),!0}let Re=()=>{J.querySelector("[data-a=ojos]").textContent=_?"🧍 Desde atrás":"👁 Mis ojos";for(let[k,nt]of[[Tt.querySelector("[data-a=corre]"),m],[J.querySelector("[data-a=bano]"),E]])k.classList.toggle("on",nt),k.setAttribute("aria-pressed",nt)},Le=k=>T&&T.maneja(k)?T.esta(k,i.t()):k in g?g[k]:An[k]||gn[k]?!1:On[k]?!0:mn[k]?i.puente(k):i.plan(k);function K(){if(!S||f!=="ins")return;let k=S;if((a.st().danos||{})[k]){qt(`${W($t(k))} está dañada: no se puede mover.`,1);return}let xt=!Le(k),bt=xt?"Abriste":"Cerraste";if(!T.maneja(k))g[k]=xt,i.puertas(),qt(`${bt} ${$t(k)}.`);else{let Pt=!xt&&i.pasan(k),Ct=T.mueve(k,xt,i.t());i.puertas(),Ct.hecha?Q(Ct.hecha):Ct.pronto?qt(`${bt} ${$t(k)} antes de tiempo: el plan la pide desde las ${vt(Ct.pronto.lo)}.`,1):qt(`${bt} ${$t(k)}, pero el plan no pide ese cambio ahora.`,1),Pt&&qt(et.textContent+" Todavía hay pasajeros pasando.",1)}N="",Te(!0),i.ensucia()}let W=k=>k[0].toUpperCase()+k.slice(1);function Q(k){let nt=k.h-k.hi,xt=T.pend()[0];qt(`✓ ${k.rev?`${k.rev.nodos?"Pasillo revisado":"Sala "+k.rev.pasa+" revisada"}`:`${k.ab?"Abriste":"Cerraste"} ${$t(k.id)}`}${nt>1?`, ${Math.ceil(nt)} min tarde`:" a tiempo"}.${xt?" Sigue: "+ft(xt)+".":""}`,nt>1,1500),N=""}let ft=k=>k.rev?k.rev.nodos?"revisar el pasillo":"revisar la sala "+k.rev.pasa:`${k.ab?"abrir":"cerrar"} ${$t(k.id)}`,$=k=>{k==="sale"&&i.fuera(),k==="cambia"&&Oe(),k==="ojos"&&(_=!_,Re()),k==="corre"&&(m=!m,Re()),k==="puerta"&&K(),k==="habla"&&zt(),k==="bano"&&(E=!E,N="",Re(),Te(!0)),k==="salta"&&Zt.t&&(i.salta(Zt.t),T&&(T.t=Zt.t),N="",Te(!0)),i.ensucia()};J.onclick=Tt.onclick=k=>{let nt=k.target.closest("button")?.dataset.a;nt&&$(nt)};let B={x:0,y:0,id:null},Y=ut.firstChild,j=k=>{let nt=ut.getBoundingClientRect(),xt=nt.width*.36,bt=(k.clientX-nt.left-nt.width/2)/xt,Pt=(k.clientY-nt.top-nt.height/2)/xt,Ct=Math.hypot(bt,Pt);Ct>1&&(bt/=Ct,Pt/=Ct),B.x=bt,B.y=Pt,Y.style.transform=`translate(${bt*xt}px,${Pt*xt}px)`},b=k=>{k.pointerId===B.id&&(B.x=B.y=0,B.id=null,Y.style.transform="")};ut.addEventListener("pointerdown",k=>{k.preventDefault(),B.id=k.pointerId,ut.setPointerCapture(k.pointerId),j(k)}),ut.addEventListener("pointermove",k=>{k.pointerId===B.id&&j(k)}),ut.addEventListener("pointerup",b),ut.addEventListener("pointercancel",b),ut.addEventListener("contextmenu",k=>k.preventDefault());let v=null,C=i.cv;C.addEventListener("pointerdown",k=>{c&&!v&&(v={id:k.pointerId,x:k.clientX,y:k.clientY},C.setPointerCapture(k.pointerId))}),C.addEventListener("pointermove",k=>{if(!c||!v||k.pointerId!==v.id)return;let nt=k.pointerType==="mouse"?.0042:.0062;M.mira-=(k.clientX-v.x)*nt,M.inc=Math.max(-1,Math.min(.75,M.inc-(k.clientY-v.y)*nt*.7)),v.x=k.clientX,v.y=k.clientY,i.ensucia()});for(let k of["pointerup","pointercancel"])C.addEventListener(k,nt=>{v&&nt.pointerId===v.id&&(v=null)});let z=new Set,V={KeyW:1,KeyA:1,KeyS:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1};addEventListener("keydown",k=>{!c||!tt.hidden||/^(SELECT|TEXTAREA)$/.test(k.target.tagName)||k.ctrlKey||k.metaKey||k.altKey||(k.repeat||(k.code==="KeyE"&&(K(),k.preventDefault()),k.code==="KeyH"&&(zt(),k.preventDefault())),V[k.code]&&(z.add(k.code),k.preventDefault(),k.stopPropagation()))},!0),addEventListener("keyup",k=>z.delete(k.code)),addEventListener("blur",()=>z.clear());function it(k){if(!c)return;let nt=mt=>z.has(mt)?1:0,xt=nt("KeyW")+nt("ArrowUp")-nt("KeyS")-nt("ArrowDown")-B.y,bt=nt("KeyD")-nt("KeyA")+B.x,Pt=nt("ArrowRight")-nt("ArrowLeft");Pt&&(M.mira-=Pt*2*k,i.ensucia());let Ct=Math.hypot(xt,bt);if(M.m=!1,Ct>.12){Ct>1&&(xt/=Ct,bt/=Ct,Ct=1),M.mira-=B.x*Math.abs(B.x)*1.25*k;let mt=Math.sin(M.mira),Wt=Math.cos(M.mira),Yt=(m||nt("ShiftLeft")||nt("ShiftRight")?Sv:bv)*k,ie=(mt*xt-Wt*bt)*Yt,Ce=(Wt*xt+mt*bt)*Yt,$e=o.anda(M,ie,Ce),xn=Math.atan2(ie,Ce),Kt=Math.atan2(Math.sin(xn-M.g),Math.cos(xn-M.g));if(M.g+=Kt*(1-Math.exp(-k*11)),M.s+=$e,M.m=$e>Yt*.12,M.m){let vn=M.huella;(!vn.length||M.s-vn[vn.length-1].s>.15)&&vn.push({x:M.x,y:M.y,z:M.z,s:M.s}),vn.length>20&&vn.shift()}M.tope&&!ot(M.tope)&&qt(f==="ins"?`${W($t(M.tope))} está dañada y no abre.`:`${W($t(M.tope))} está cerrada: por aquí no puedes pasar.`,1),P&&Math.hypot(P.o.x-M.x,P.o.z-M.z)>3.6&&Ot(),i.ensucia()}Math.abs(M.cy-M.y)>.002&&(M.cy+=(M.y-M.cy)*(1-Math.exp(-k*12)),i.ensucia());let jt=i.t(),Se=jt-q;if(q=jt,Math.abs(Se)>2)D.clear();else if(Se>0)for(let[mt,Wt]of D)Wt.q?Wt.d+=Se:(Wt.d-=Se*.35)<=0&&D.delete(mt);if(f==="ins"&&(!T||T.eq!==s.eq)&&(T=new Qa(s,jt)),T){let mt=T.revisa(jt,M);mt&&(mt.hecha&&Q(mt.hecha),mt.punto&&(N=""),i.puertas())}at(k),performance.now()-y>4200&&!et.hidden&&qt(""),Te(),L&&Ec(L,M),h.pinta(L,O())}function at(k){let nt=Math.sin(M.mira),xt=Math.cos(M.mira),bt=Math.cos(M.inc),Pt=Math.sin(M.inc),Ct=M.cy+1.6,jt=0;if(!_){for(jt=.3;jt<3.3;jt+=.15){let mt=M.x-nt*jt*bt,Wt=M.z-xt*jt*bt,Yt=Math.max(M.cy+.35,Ct+.25-Pt*jt);if(o.choca(mt,Wt,Yt-.9,.13)||Yt>M.cy+3.1)break}jt=Math.max(0,jt-.2),jt=jt>M.d?Math.min(jt,M.d+k*4):jt}M.d=jt,Math.abs((M.du??-1)-jt)>.004&&(M.du=jt,i.ensucia()),r.position.set(M.x-nt*jt*bt+(jt?0:nt*.12),jt?Math.max(M.cy+.35,Ct+Math.min(.25,jt*.2)-Pt*jt):Ct,M.z-xt*jt*bt+(jt?0:xt*.12)),r.lookAt(r.position.x+nt*bt,r.position.y+Pt,r.position.z+xt*bt)}function st(){if(R=null,!c)return;let k={x:M.x,z:M.z,f:0,h:M.y-4.7,g:M.g,m:M.m,s:M.s,pose:24};if(!_&&M.d>.65)if(f==="ins")n.ponE("ins",k,Os[0][1]);else{n.ponE(f==="nal"?"m1":"f1",k,{ar:f==="nal"?"#f2b632":"#d9486e",ab:"#26364f",col:Mp});let nt=n.L[n.L.length-1];nt.mal=!0,nt.mv=M.m,nt.cm="#20466e",M.m&&(nt.a+=12,nt.b+=12)}if(f==="ins"){let nt=null;for(let xt of M.huella)M.s-xt.s>=1&&(nt=xt);if(nt){let xt=M.huella.indexOf(nt),bt=M.huella[xt+1]||nt,Pt=bt.s>nt.s?Math.min(1,(M.s-1-nt.s)/(bt.s-nt.s)):0,Ct=nt.y+(bt.y-nt.y)*Pt,jt=nt.x+(bt.x-nt.x)*Pt,Se=nt.z+(bt.z-nt.z)*Pt,mt=Math.atan2(M.x-jt,M.z-Se),Wt=0;for(let Yt of[1.15,.9,.65,-1.15,-.9]){let ie=jt+Math.cos(mt)*Yt,Ce=Se-Math.sin(mt)*Yt;if(o.suelo(ie,Ce,Ct)!==null&&!o.choca(ie,Ce,Ct)){Wt=Yt;break}}M.lado=(M.lado??Wt)+(Wt-(M.lado??Wt))*.12,jt+=Math.cos(mt)*M.lado,Se-=Math.sin(mt)*M.lado,n.ponE("seg",{x:jt,z:Se,f:0,h:Ct-4.7,g:mt,m:M.m,s:M.s+.5,pose:24},Os[1][1])}}}let ht=(k,nt)=>k.i*1e3+nt,St=(k,nt,xt)=>{let bt=c&&D.size&&D.get(ht(k,nt));return bt?xt-bt.d:xt};function Lt(k,nt,xt){if(!c)return;let bt=4.7+xt.h+xt.f*4,Pt=xt.x-M.x,Ct=xt.z-M.z,jt=Math.hypot(Pt,Ct);if(jt>2.6||Math.abs(bt-M.y)>.9)return;let Se=D.get(ht(k,nt));if(Se&&Se.q)xt.m=0,xt.sent||(xt.g=Math.atan2(-Pt,-Ct),xt.pose||(xt.pose=24));else if(!xt.sent&&jt<.85&&jt>.01){let mt=(.85-jt)/jt,Wt=xt.x+Pt*mt,Yt=xt.z+Ct*mt;o.muro(Wt,Yt,bt,.2)||(xt.x=Wt,xt.z=Yt)}(!R||jt<R.d)&&(R={d:jt,v:k,k:nt,o:{...xt},y:bt})}let G=(k,nt)=>{let xt=Math.sin(k*127.1+nt*311.7)*43758.5453;return xt-Math.floor(xt)},_t=(k,nt)=>G(k.semilla+61,nt)<.22?["bano","sala","hora","maleta"][Math.floor(G(k.semilla+62,nt)*4)]:null,Et={bano:"Disculpe, ¿dónde queda el baño?",sala:"Disculpe, ¿voy bien por aquí?",hora:"Disculpe, ¿a qué hora es mi vuelo?",maleta:"Disculpe, ¿tengo que recoger mi maleta aquí?"};function Dt(k,nt,xt){let bt=ce(k);if(k.llega){let Ct=k.a.tipo==="int"?"migración":"llegadas nacionales";return D.get(ht(k,nt))?.m?Mu([`Acabo de llegar en el ${bt}. Voy para ${Ct}.`,`Vengo del ${bt} y sigo la fila hacia ${Ct}.`]):`Llegué en el ${bt}. Estoy esperando a que abran la puerta para ir a ${Ct}.`}let Pt=a.sala(k.a);return i.t()>=k.iniAb&&!xt.sent?`Estoy abordando el ${bt}, por la ${k.a.psn}.`:xt.sent||i.t()>k.pax[nt].ta+k.ing.L/62?`Espero el ${bt} en la sala ${Pt}. Sale a las ${vt(k.fin)}.`:`Voy para la sala ${Pt}, a tomar el ${bt}.`}function zt(){if(P){Ot();return}if(!R||R.d>2.5)return;let{v:k,k:nt,o:xt}=R,bt=ht(k,nt),Pt=D.get(bt)||{d:0};Pt.m=xt.m,Pt.q=1,D.set(bt,Pt),P={v:k,k:nt,o:xt,id:bt,p:f==="ins"?_t(k,nt):null},M.mira=Math.atan2(xt.x-M.x,xt.z-M.z),M.g=M.mira,M.ult=bt,At(P.p?Et[P.p]:Mu(f==="ins"?["Buenas, inspector. ¿Pasa algo?","Buenos días. ¿Todo en orden?","Dígame."]:["Hola.","Hola, ¿qué tal?","¿Sí?"]))}function Ot(k){if(P){let nt=D.get(P.id);nt&&!k&&(nt.q=0)}P=null,It.hidden=!0}function ne(){let k=M,nt=null;for(let xt of Qd){let bt=xt[2]?Bs:4.7,Pt=l.busca([k.x,k.y,k.z],[[xt[0],bt,xt[1]]],gt);if(!Pt)continue;let Ct=Ka(Pt);(!nt||Ct<nt.d)&&(nt={d:Ct,L:Pt,b:xt})}return nt}function At(k){let{v:nt,k:xt,o:bt,p:Pt}=P;It.hidden=!1,It.querySelector("b").textContent=`${nt.a.tipo==="int"?"Pasajero internacional":"Pasajero nacional"} · ${ce(nt)}`,It.querySelector("p").textContent="«"+k+"»";let Ct=[];f==="ins"?(Pt==="bano"&&Ct.push(["Indicarle el baño","rb"]),Pt==="sala"&&Ct.push(["Indicarle el camino","rs"]),Pt==="hora"&&Ct.push(["Decirle la hora","rh"]),Pt==="maleta"&&Ct.push(["Explicarle","rm"]),Pt||Ct.push(["¿Para dónde va?","va"]),Ct.push(["Espere aquí, por favor","es"],["Siga, por favor","si"])):Ct.push(["¿Para dónde va?","va"],["¿Voy bien por aquí?","yb"],["¿Dónde hay un baño?","yw"],["Gracias","si"]),It.querySelector("div").innerHTML=Ct.map(([jt,Se])=>`<button type="button" class="v3b" data-c="${Se}">${jt}</button>`).join(""),i.ensucia()}It.onclick=k=>{let nt=k.target.closest("button")?.dataset.c;if(!nt||!P)return;let{v:xt,k:bt,o:Pt}=P;if(nt==="si"){Ot();return}if(nt==="es"){qt("Se queda esperando. Háblale otra vez y dile que siga."),Ot(!0);return}if(nt==="va"){At(Dt(xt,bt,Pt));return}if(nt[0]==="r"){if(P.p=null,nt==="rb"){let Ct=ne();At(Ct?Mu(["¡Ah, ya lo vi! Muchas gracias.","Gracias, muy amable."]):"Uy, entonces espero un poco. Gracias."),Ct||qt("Con las puertas como están, no hay un baño al que se llegue desde aquí.",1)}nt==="rs"&&At(xt.llega?`Entonces sigo derecho a ${xt.a.tipo==="int"?"migración":"llegadas nacionales"}. Gracias.`:`Listo, la sala ${a.sala(xt.a)}. Gracias.`),nt==="rh"&&At(xt.llega?"Ah, cierto, ya llegué. ¡Gracias!":`A las ${vt(xt.fin)}. Alcanzo sin problema, gracias.`),nt==="rm"&&At(xt.a.tipo==="int"&&xt.llega?"Ah, primero migración y después las maletas. Gracias.":xt.llega?"Listo, la recojo en llegadas. Gracias.":"Ah, la maleta ya va en el avión. Gracias.");return}if(nt==="yb"){let Ct=I&&L?Ka(L):null;At(!x&&!E?"¿Y para dónde va? Mire los letreros de las salas.":U?`Creo que sí, pero ${$t(U)} está cerrada. Toca esperar.`:Ct===null?"No sabría decirle. Pregúntele al inspector.":Ct<6?"Sí, ya casi llega.":`Sí, siga derecho por la línea. Le faltan unos ${Math.round(Ct/5)*5} metros.`)}if(nt==="yw"){let Ct=ne();Ct?(E=!0,N="",Re(),At(`Sí, los ${Ct.b[3].toLowerCase().replace("c7/b7","C7/B7")}, a unos ${Math.max(5,Math.round(Ct.d/5)*5)} metros. Siga la línea.`)):At("Por aquí no hay ninguno abierto. Toca esperar a que abran la puerta.")}};let O=()=>E?"#38a3ff":f==="ins"?Mp:i.color(f+(X()?.llega?"D":"E")),X=()=>x&&s.V[x.i],ot=k=>c&&f==="ins"&&(a.st().danos||{})[k]!=="c"&&M&&(()=>{let nt=Ji[k],xt=nt.e==="x",bt=Math.max(0,Math.abs(xt?M.z-nt.z:M.x-nt.x)-nt.a/2+.4),Pt=Math.abs(xt?M.x-nt.x:M.z-nt.z);return Math.abs(M.y-(Ja(k)?Bs:4.7))<1&&bt<.5&&Pt<(M.m?m||z.has("ShiftLeft")||z.has("ShiftRight")?3.4:2.2:1.2)})();o.libre=ot;let gt=k=>f==="ins"?(a.st().danos||{})[k]==="c"?1/0:Le(k)?0:An[k]||gn[k]?60:3:Le(k)?0:1/0;function wt(){let k=i.t(),nt=X();if(T){let Ct=T.pend()[0];if(!Ct)return null;if(Ct.rev){let jt=Ct.v.findIndex(mt=>!mt),Se=Ct.P[jt<0?0:jt];return{P:[[Se[0],Se[2]?Bs:4.7,Se[1]]],n:"Revisa aquí",cl:"r"+Ct.rev.id+jt}}return{P:[[Ct.m.x,Ct.m.f?Bs:4.7,Ct.m.z]],n:"",cl:"p"+Ct.id+Ct.h}}if(!nt)return null;if(nt.llega){let Ct=[...nt.tr].reverse().find(jt=>jt.ok&&jt.t<=k+.01)||nt.tr.find(jt=>jt.ok);return{P:[[147.5,4.7,nt.a.tipo==="int"?-11:11.4]],n:nt.a.tipo==="int"?"Migración":"Llegadas nacionales",g:Ct?Ct.c.c.P:nt.base.c.P,cl:"l"}}let xt=nt.S;if(k<nt.iniAb){let Ct=xt.bl[xt.bl.length-1];return{P:[[(Ct.x0+Ct.x1)/2,xt.f?Bs:4.7,Ct.a]],n:"Sala "+a.sala(nt.a),g:nt.ing.P,cl:"s",sala:1}}let bt=e.tele[nt.a.psn],Pt=bt.k>=.9&&bt.B&&!nt.a.bus;return{P:[[bt.E[0],bt.E[1],bt.E[2]]],mas:Pt?[bt.B[0],bt.B[1],bt.B[2]]:null,n:nt.a.bus?"Bus de la "+nt.a.psn:"Avión de la "+nt.a.psn,g:Object.values(nt.ab)[0].P,cl:"a"}}function kt(){let k=wt();if(E){if(N!=="b"||!L||Ec(L,M)>1.6){let bt=ne();bt?(L=bt.L,I={P:[bt.L[bt.L.length-1]],n:"Baños",cl:"b"},N="b",U=null):(E=!1,Re(),qt("Con las puertas como están, no hay un baño al que se llegue desde aquí.",1))}if(E&&L&&Ka(L)<1.5&&(E=!1,N="",Re(),qt("Llegaste al baño.")),E)return}if(I=k,!k){L=null,U=null,N="";return}let nt=k.cl;for(let bt in Ji)nt+=Le(bt)?1:0;if(nt===N&&L&&Ec(L,M)<1.6)return;N=nt,U=null;let xt=[M.x,M.y,M.z];L=l.busca(xt,k.P,gt,k.g),!L&&f!=="ins"&&(L=l.busca(xt,k.P,bt=>An[bt]||gn[bt]?1/0:Le(bt)?0:40,k.g),L&&(U=L.pu.find(bt=>!Le(bt))||null)),L&&k.mas&&L.push(k.mas)}function Te(k){let nt=performance.now();if(!k&&nt-A<180)return;A=nt,kt();let xt=o.lugar(M),bt=M.y>4.7+3.8?"nivel 8.70":M.y>4.7+.3?"entre niveles":"nivel 4.70",Pt=o.cerca(M),Ct=i.t(),jt=`${yp[f][0]} ${xt.n} · ${bt}`,Se=J.firstChild;Se.textContent!==jt&&(Se.textContent=jt);let mt="",Wt=null,Yt=[],ie=L?Math.max(0,Math.round(Ka(L))):0;if(T){let Kt=T.pend().slice(0,4);mt=Kt.length?Kt.map((Mt,w)=>{let H=Ct>Mt.hi+.5;return`<div class="${w?"":"ya"}${H?" tar":""}"><b>${w+1}</b> ${W(ft(Mt))} · ${H?`${Math.ceil(Ct-Mt.hi)} min tarde`:Mt.lo>Ct+1&&!w?`desde las ${vt(Mt.lo)}`:`antes de las ${vt(Mt.hi)}`}${!w&&ie>2?` · a ${ie} m`:""}</div>`}).join(""):'<div class="ya">No quedan cambios hoy.</div>';let vn=T.sig(Ct);vn&&(Wt=[vn,`⏩ Ir a las ${vt(vn)}`]);let Ki=new Set;Kt.forEach((Mt,w)=>{if(Mt.rev){!w&&I&&Yt.push(["1 · Revisar",I.P[0][0],I.P[0][1]+1.9,I.P[0][2],"#b45309"]);return}if(Ki.has(Mt.id))return;Ki.add(Mt.id);let H=Ji[Mt.id];Yt.push([`${w+1} · ${Mt.ab?"Abrir":"Cerrar"} ${$t(Mt.id)}`,H.x,(Ja(Mt.id)?Bs:4.7)+(w?2.9:3),H.z,w?"#374151":Mt.ab?"#0b7a4b":"#b3261e"])})}else if(x){let Kt=X();if(!Kt||Ct>Kt.fin+(Kt.llega?30:.2))mt=`<div class="ya">${Kt&&Kt.llega?"Tu recorrido terminó.":"Tu vuelo ya salió. Toca «Cambiar» para elegir otro."}</div>`;else{let vn=I&&!E&&ie<3&&!U;vn&&!I.sala&&!x.fin&&(x.fin=1,qt(Kt.llega?`Llegaste a ${Kt.a.tipo==="int"?"migración":"llegadas nacionales"}.`:"¡Listo, abordaste!",0,4e3)),mt=`<div class="ya">${Kt.llega?"🛬":"🛫"} ${a.esc(ce(Kt))} · ${x.fin?"recorrido terminado":I.sala?vn?`estás en tu sala; embarcan a las ${vt(Kt.iniAb)}`:`ve a la sala ${a.esc(a.sala(Kt.a))}, a ${ie} m`:Kt.llega?`sigue a ${Kt.a.tipo==="int"?"migración":"llegadas nacionales"}, a ${ie} m`:`ya embarcan: ve a la ${Kt.a.psn}, a ${ie} m · sale a las ${vt(Kt.fin)}`}</div>${U&&!x.fin?`<div class="tar">Espera: ${$t(U)} está cerrada.</div>`:""}`,I.sala&&vn&&Kt.iniAb>Ct+1&&Kt.iniAb<1e5&&(Wt=[Kt.iniAb+.1,`⏩ Ir al embarque, ${vt(Kt.iniAb)}`])}}if(I&&!T&&L&&!(x&&x.fin&&!E)){let Kt=L[L.length-1];Yt.push([I.n,Kt[0],Kt[1]+2.1,Kt[2],"#1457b8"])}h.rotulos(Yt),x&&x.fin&&!E&&(L=null);let Ce=lt.firstChild;lt.hidden=!mt,Ce._h!==mt&&(Ce._h=mt,Ce.innerHTML=mt),Zt.hidden=!Wt,Wt&&(Zt.t=Wt[0],Zt.textContent!==Wt[1]&&(Zt.textContent=Wt[1])),S=Pt;let $e=Pt&&Le(Pt);if(dt.hidden=!Pt,Pt){let Kt=f==="ins"?`${$e?"Cerrar":"Abrir"} ${$t(Pt)}`:`${W($t(Pt))}: ${$e?"abierta":"cerrada"}`;dt.textContent!==Kt&&(dt.textContent=Kt),dt.disabled=f!=="ins",dt.classList.toggle("mal",f!=="ins"&&!$e),dt.classList.toggle("toca",!!T&&T.pend()[0]?.id===Pt&&Ct>=T.pend()[0].lo-.5)}let xn=R&&R.d<2.5&&!P;if(yt.hidden=!xn,xn){let Kt=f==="ins"&&_t(R.v,R.k)&&M.ult!==ht(R.v,R.k)?"💬 Quiere preguntarte":"💬 Hablar";yt.textContent!==Kt&&(yt.textContent=Kt)}if(f!=="ins"){let Kt=i.uso(xt);Kt&&Kt!==f?M.av!==xt.n&&(M.av=xt.n,qt(`A esta hora aquí van pasajeros ${Kt==="nal"?"nacionales":"internacionales"}. Un pasajero ${f==="nal"?"nacional":"internacional"} no debería estar en este lugar.`,1,2500)):M.av=null}}return{tactil:le,get on(){return c},get rol(){return f},get mias(){return g},pide:Oe,sale:Ye,paso:it,dibuja:st,hora:St,trata:Lt,abre:ot,M:o,R:l,TODAS:Ji,INICIOS:Tc,SALA:Fe,esta:Le,vuelos:te,get tur(){return T},get yo(){return M},get linea(){return L},get cerr(){return U},get lado(){return R},get charla(){return P},pon(k,nt,xt,bt=null){f=d=k,p=nt,_=!!xt,_e(bt)},accion:$,mPal:B,cha:It}}var Sp=[["real","Edificio"],["todo","Dos niveles"],["470","4.70"],["870","8.70"]],Tv=[["gen","Vista general"],["planta","Desde arriba"],["punta","Punta: puentes 19, 20 y 22"],["migra","Pasillo a migración"],["nal","Pasillo nacional"],["salaP","Dentro de la sala C7/B7"],["s22","Dentro de la sala C8/B6"],["s24","Dentro de la sala C9/B5"],["s27","Dentro de la sala B3"],["s17","Dentro de la sala C6/B8"],["s15","Dentro de la sala C5"],["esc","Esclusas A16, A17, A22 y A23"],["plat","Plataforma: 19 y 20"],["plat2","Plataforma: 22, 24 y 27"],["plat3","Plataforma: 17 y 15"]],Tp=[[1,"Tiempo real"],[5,"×5"],[15,"×15"],[60,"×60"],[300,"×300"]];function Av(i,t){let e=O=>i.querySelector(O),n=t.esc;i.innerHTML=`<div class="v3m" tabindex="-1"><canvas aria-label="Modelo 3D del swing gate con los pasajeros a la hora elegida"></canvas>
   <div class="v3t"><div class="seg v3vis" role="group" aria-label="Qué se ve">${Sp.map(([O,X])=>`<button type="button" data-k="${O}">${X}</button>`).join("")}</div>
    <select class="v3cam" aria-label="Cámara">${Tv.map(([O,X])=>`<option value="${O}">${X}</option>`).join("")}<option value="libre" hidden>Cámara libre</option></select>
    <button type="button" class="v3b v3cam2">🚶 Caminar</button><button type="button" class="v3b v3full" aria-label="Pantalla completa" title="Pantalla completa">⛶</button></div>
   <div class="v3al" hidden role="status"></div>
   <div class="v3seg" hidden><span></span><button type="button" class="v3b" data-a="ojo">👁 Sus ojos</button><button type="button" class="v3b" data-a="fuera">🏢 Desde afuera</button><button type="button" class="v3b" data-a="otro">Otro pasajero</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3p"><label class="v3tr" hidden><span>Sólido</span><input type="range" min="0" max="100" step="1" aria-label="Transparencia del edificio"><span>Transparente</span></label><div class="v3ley">${[["nalD","Desemb. nal"],["nalE","Emb. nal"],["intD","Desemb. int"],["intE","Emb. int"]].map(([O,X])=>`<span><i style="background:var(--${O})"></i>${X}</span>`).join("")}</div><div class="v3f" aria-label="Vuelos a esta hora"></div>
    <div class="v3r"><button type="button" class="btn v3play" aria-label="Mover a los pasajeros">▶</button><b class="v3h">00:00</b><input type="range" class="v3ra" min="0" max="1440" step="1" aria-label="Hora"><select class="v3vel" aria-label="Velocidad">${Tp.map(([O,X])=>`<option value="${O}">${X}</option>`).join("")}</select></div></div></div>
   <div class="v3inf"></div>`;let s=e("canvas"),r=e(".v3m"),a=matchMedia("(pointer:coarse)").matches,o=new rc({canvas:s,antialias:!0,powerPreference:"high-performance"});o.toneMapping=Pa,o.toneMappingExposure=.92;let l=Math.min(devicePixelRatio||1,a?1.6:2);o.setPixelRatio(l);let h=sp(o),u=new gc(h.S,2e3,a?26:70),c=new Mc(t),f=new Pn(48,1,.12,700),d=new cc(f,s);d.screenSpacePanning=!1,d.enableDamping=!0,d.dampingFactor=.12,d.maxPolarAngle=1.566,d.minDistance=1.5,d.maxDistance=260,d.zoomToCursor=!a,d.touches={ONE:hi.PAN,TWO:hi.DOLLY_ROTATE},d.mouseButtons={LEFT:ei.PAN,MIDDLE:ei.DOLLY,RIGHT:ei.ROTATE};let p=t.st().t,_=15,m=!1,g="real",S=0,A=!0,y=1,M=1,T=null,x=0,E=70,L={},I=!0,N=0,U=-1,R="gen",P=null,D=0,q="todo",F=new fc(h.S,Us()),tt=new pc(h,F,u);o.shadowMap.enabled=!0,o.shadowMap.type=Es,o.shadowMap.autoUpdate=!1;{let O=h.sol;O.castShadow=!0,O.shadow.mapSize.set(a?1024:2048,a?1024:2048);let X=O.shadow.camera;X.left=-115,X.right=125,X.top=105,X.bottom=-105,X.near=5,X.far=420,O.shadow.bias=-6e-4,O.shadow.normalBias=.06,O.target.position.set(65,0,0)}try{let O=JSON.parse(localStorage.getItem("swing3D")||"null");O&&(O.v===2&&Sp.some(X=>X[0]===O.vista)&&(g=O.vista),O.trans>=0&&O.trans<=100&&(E=+O.trans),Tp.some(X=>X[0]===O.vel)&&(_=O.vel))}catch{}let J=()=>{try{localStorage.setItem("swing3D",JSON.stringify({v:2,vista:g,vel:_,trans:E}))}catch{}},et=document.createElement("i");et.style.display="none",i.append(et);let lt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function ut(){for(let O of["nalD","nalE","intD","intE","ok","bad","warn"]){et.style.color=`var(--${O})`,lt.clearRect(0,0,1,1),lt.fillStyle=getComputedStyle(et).color,lt.fillRect(0,0,1,1);let X=lt.getImageData(0,0,1,1).data;L[O]="#"+[X[0],X[1],X[2]].map(ot=>ot.toString(16).padStart(2,"0")).join("")}}ut();let Tt=O=>{let X=/--(\w+)/.exec(O||"");return X?L[X[1]]:null},dt=()=>4.7+4+S,yt=(O,X,ot=!0)=>{P={p0:f.position.clone(),m0:d.target.clone(),p1:new Z(...O),m1:new Z(...X),k:ot?0:1},A=!0},It=()=>M>y*1.05;function Nt(O,X){R=O,e(".v3cam").value=O,_e(!0);let ot=O[0]==="s"&&O!=="salaP"||O==="esc";(["migra","nal","salaP"].includes(O)||ot||O.startsWith("plat"))&&Rt("real",!0),O==="planta"&&g==="todo"&&Rt("470",!0);let gt=g,wt=gt==="870"?dt():4.7,kt=It();if(O==="gen"&&gt==="real")kt?yt([-74,64,78],[56,2,4],X):yt([-34,46,88],[44,1,4],X);else if(O==="gen")kt?yt([gt==="todo"?-62:-48,gt==="todo"?78:62,8],[62,gt==="todo"?6:wt,0],X):yt([56,gt==="todo"?86:74,gt==="todo"?104:88],[60,gt==="todo"?7:wt,gt==="todo"?4:6],X);else if(O==="planta")kt?yt([72.5,218,0],[73,wt,0],X):yt([73,y/M>1.6?128:170,.5],[73,wt,0],X);else if(O==="punta")yt([-34,36,38],[10,4.7,0],X);else if(O==="migra")yt([57,4.7+2.2,-9.2],[74,4.7+1.4,-11.6],X);else if(O==="nal")yt([25,4.7+2.2,11],[42,4.7+1.4,12.4],X);else if(O==="salaP")yt([34.6,4.7+2.4,8.6],[8,4.7+.6,-2],X);else if(O==="esc")yt([44.5,dt()+7.5,9.5],[35.5,dt(),0],X);else if(O==="plat")kt?yt([12,13,98],[-24,2,42],X):yt([6,7.5,72],[-26,3,22],X);else if(O==="plat2")yt([4,13,-86],[62,3,-34],X);else if(O==="plat3")yt([-4,12,84],[56,3,38],X);else{let Te=Fe[O.slice(1)],k=me[O.slice(1)].s,nt=(Te.bl[0].x0+Te.bl[0].x1)/2,xt=Te.g<nt?1:-1;yt([Te.g+xt*20,dt()+2.7,k*7.6],[Te.g,dt()+1,k*13],X)}}function Rt(O,X){g=O;let ot=O==="todo"?13:0;ot!==S&&(S=ot,h.G87.position.y=4.7+4+S,h.rampas(S)),h.G47.visible=O!=="870",h.G87.visible=O!=="470",h.GP.visible=!0,h.letras.visible=!0,h.CA.C.visible=h.CA.Q.visible=O==="real";for(let gt of e(".v3vis").children)gt.classList.toggle("on",gt.dataset.k===O);for(let gt in h.rot){let wt=h.rot[gt],kt=wt.userData;wt.visible=O==="real"?gt[0]==="P"&&!sn[gt]:O==="todo"&&gt!=="A18"&&gt!=="A21"||O!=="todo"&&(gt[0]==="P"?!0:O==="870"?kt.f===1:kt.f===0),wt.position.set(kt.x,4.7+kt.h+kt.f*(4+S),kt.z)}A=!0,U=-1,X||(J(),Nt(["gen","planta"].includes(R)?R:"gen",!0))}let Zt=e(".v3tr"),le=e(".v3tr input");le.value=E,le.oninput=()=>{E=+le.value,A=!0},le.onchange=J,e(".v3vis").onclick=O=>{let X=O.target.closest("button");X&&(_e(),Rt(X.dataset.k))},e(".v3cam").onchange=O=>Nt(O.target.value,!0),d.addEventListener("start",()=>{P=null,T||(R="libre",e(".v3cam").value="libre")}),d.addEventListener("change",()=>{A=!0}),addEventListener("keydown",O=>{O.key==="Escape"&&(T||qt.on)&&_e()});let vt={};function $t(O=0){qt.sale(),T={eq:1,i:"eq",q:O,p:null},P=null,x=0,Rt("real",!0),d.enabled=!1,e(".v3cam").value="libre",_>5&&Q(5),m||ft(!0),e(".v3seg").hidden=!1,Ye(),A=!0,at(!0)}function ce(O){let X=c.R[O];X&&((p<X.desde||p>=X.hasta)&&(p=X.desde,t.ponT(p,!0)),$t())}function te(O,X){let ot=c.V.find(gt=>gt.i===O);if(!(!ot||!ot.N)){if(qt.sale(),X===void 0){X=-1;let gt=[];for(let wt=0;wt<ot.N;wt++)c.pos(ot,wt,p,vt)&&gt.push([vt.m?0:1,vt.s||0,wt]);if(!gt.length)return;gt.sort((wt,kt)=>wt[0]-kt[0]||wt[1]-kt[1]),X=gt[Math.floor(Math.random()*Math.min(gt.length,25))][2]}T={i:O,k:X,p:null},P=null,Rt("real",!0),d.enabled=!1,e(".v3cam").value="libre",_>5&&Q(5),m||ft(!0),e(".v3seg").hidden=!1,Ye(),A=!0,at(!0)}}let be=null,de=!1,Oe=O=>{let{p:X,f:ot}=mn[O];return c.V.some(gt=>gt&&gt.a.psn===X&&!gt.remoto&&(gt.llega?!ot&&p>=gt.a.ini+.5&&p<gt.fin+2&&(()=>{let wt=gt.tr[Math.max(0,Math.min(gt.tr.length-1,Math.floor((p-gt.tr[0].t)/5)))];return wt.ok&&!(wt.hab>p)})():(ot||!me[X].r)&&!gt.sinCam&&p>=gt.iniAb-.2&&p<gt.fin+.3))},qt=bp({marco:r,cv:s,E:h,G:u,F:c,cam:f,api:t,antes:e(".v3p"),t:()=>p,ensucia(){A=!0},puertas(){U=-1},fuera(){_e()},entra(O){O||(_e(!0),de=qt.tactil&&!G(),de&&e(".v3full").click(),P=null,Rt("real",!0),d.enabled=!1,e(".v3cam").value="libre",be=_,Q(1),m||ft(!0),A=!0,U=-1)},sale(){d.enabled=!0,de&&G()&&e(".v3full").click(),de=!1,be&&Q(be),be=null,A=!0,U=-1},plan:O=>c.eq.abierta(O,p),puente:Oe,color:O=>L[O],salta(O){p=O,t.ponT(p,!1),A=!0,U=-1;let X=e(".v3ra");X.value=p},pasan(O){let X=nn[O]||De[O]||sn[O],ot=De[O]?1:0;return!!X&&c.enEscena(p).some(gt=>{for(let wt=0;wt<gt.N;wt++)if(c.pos(gt,wt,p,vt)&&vt.m&&Math.abs(vt.f-ot)<.1&&Math.hypot(vt.x-X.x,vt.z-X.z)<3)return!0;return!1})},uso(O){if(O.s==="P")return c.enEscena(p).find(gt=>!gt.llega&&p<gt.fin&&["19","20"].includes(gt.a.psn))?t.puntaSala(p).tipo:null;if(O.s){let ot=c.enEscena(p).find(gt=>!gt.llega&&p<gt.fin&&gt.a.psn===O.s);return ot?ot.a.tipo:null}let X=O.k&&/--(nal|int)/.exec(t.rutear(p).color[O.k]||"");return X?X[1]:null}});e(".v3cam2").onclick=()=>qt.pide();let ke=()=>qt.on||!!T&&x!==2;function _e(O){if(qt.sale()&&!O){Rt(q==="est"?"todo":"real",!0),Nt("gen",!0),at(!0);return}T&&(T=null,d.enabled=!0,e(".v3seg").hidden=!0,Re.visible=!1,O||(Rt(q==="est"?"todo":"real",!0),Nt("gen",!0)),at(!0))}e(".v3seg").onclick=O=>{let X=O.target.closest("button")?.dataset.a;if(X==="sale"&&_e(),X==="otro"&&(T.eq?(T.q=((T.q||0)+1)%4,T.p=null,A=!0,at(!0)):te(T.i)),X==="ojo"||X==="fuera"){let ot=X==="ojo"?1:2;x=x===ot?0:ot,T.p=null,Ye(),A=!0}};function Ye(){e(".v3seg [data-a=ojo]").textContent=x===1?"🧍 Desde atrás":"👁 Sus ojos",e(".v3seg [data-a=fuera]").textContent=x===2?"🧍 Desde adentro":"🏢 Desde afuera"}let Re=new Vi(new Ri({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1,map:(()=>{let O=document.createElement("canvas");O.width=O.height=96;let X=O.getContext("2d");X.fillStyle="#ffd21f",X.strokeStyle="#111827",X.lineWidth=7,X.beginPath(),X.moveTo(48,90),X.lineTo(14,44),X.arc(48,38,34,Math.PI*.95,Math.PI*2.05),X.closePath(),X.fill(),X.stroke(),X.fillStyle="#111827",X.beginPath(),X.arc(48,38,12,0,7),X.fill();let ot=new ci(O);return ot.colorSpace=Qe,ot})()}));Re.center.set(.5,.05),Re.scale.set(.052,.052,1),Re.renderOrder=12,Re.visible=!1,h.S.add(Re);let Le=new Z,K=new Z;function W(O){let X=T.eq,ot=X?null:c.V.find(bt=>bt.i===T.i);if(!(X?c.eq.pos(T.q||0,p,vt):ot&&c.pos(ot,T.k,p,vt))){if(ot&&p<ot.fin&&p>ot.a.ini-6){let Pt=-1;for(let Ct=0;Ct<ot.N;Ct++)if(c.pos(ot,(Ct+T.k)%ot.N,p,vt)){Pt=(Ct+T.k)%ot.N;break}if(Pt>=0){T.k=Pt,T.p=null;return}}_e();return}let wt=4.7+vt.h+vt.f*(4+S),kt=m?Math.max(1,_*.8):1;if(!T.p)T.g=vt.g;else{let bt=Math.atan2(Math.sin(vt.g-T.g),Math.cos(vt.g-T.g));T.g+=bt*(1-Math.exp(-O*2.4*kt))}let Te=T.g,k=Math.sin(Te),nt=Math.cos(Te);if(x===2){let bt=vt.z<0?-1:1;(!T.l||Math.abs(vt.z)>4)&&(T.l=bt),Le.set(vt.x-15,wt+23,vt.z+T.l*31),K.set(vt.x,wt+1,vt.z),Re.position.set(vt.x,wt+2,vt.z)}else if(x)Le.set(vt.x+k*.15,wt+(vt.sent?1.2:1.62),vt.z+nt*.15),K.set(vt.x+k*8,wt+(vt.sent?1:1.35),vt.z+nt*8);else{let bt=vt.sent?-2.7:X?3.9:3.1;Le.set(vt.x-k*bt+nt*.7,wt+2.25,vt.z-nt*bt-k*.7),vt.sent?(Le.y=wt+1.75,K.set(vt.x,wt+.85,vt.z)):K.set(vt.x+k*2.5,wt+1.25,vt.z+nt*2.5)}Re.visible=x===2;let xt=T.p?1-Math.exp(-O*(x===2?5:14)*kt):1;f.position.lerp(Le,xt),d.target.lerp(K,xt),T.p=1,f.lookAt(d.target),A=!0}function Q(O){_=O,e(".v3vel").value=O,J()}function ft(O){let X=t.st().acc;O&&!X.length&&(O=!1);let ot=t.rango();O&&p>=ot[1]&&(p=ot[0]),m=O,e(".v3play").textContent=O?"⏸":"▶",e(".v3play").setAttribute("aria-label",O?"Pausar":"Mover a los pasajeros"),t.boton(O),O||t.ponT(p,!0),A=!0}e(".v3play").onclick=()=>ft(!m),e(".v3vel").onchange=O=>Q(+O.target.value),e(".v3ra").oninput=O=>{p=+O.target.value,t.ponT(p,!1),A=!0,at()},e(".v3ra").onchange=()=>t.ponT(p,!0),Q(_);function $(){let O=t.rutear(p),X=t.st(),ot=X.danos||{},gt=Math.floor(p/5)*5,wt=(mt,Wt,Yt)=>{let ie=h.puertas[mt];mt in qt.mias&&(Wt=qt.mias[mt]),ie.quiere=Wt||qt.abre(mt)?1:0,ie.tira.material.color.set(ot[mt]?L.warn:Wt?Yt||L.ok:"#c0392b")},kt=c.eq,Te=c.revisiones(p),k=c.enEscena(p).filter(mt=>!mt.llega&&p<mt.fin),nt=q==="est",xt=[];if(!(qt.on&&qt.rol==="ins"))for(let mt=0;mt<4;mt++)kt.pos(mt,p,vt)&&vt.m&&xt.push([vt.x,vt.z,vt.f]);let bt=mt=>ot[mt]==="c"||ot[mt]==="a",Pt=(mt,Wt,Yt)=>kt.abierta(mt,p)||!bt(mt)&&xt.some(ie=>Math.abs(ie[2]-Yt)<.1&&Math.hypot(ie[0]-Wt.x,ie[1]-Wt.z)<1.5);for(let mt in nn){let Wt=mt==="A18"||mt==="A21",Yt=kt.abierta(mt,p);wt(mt,Pt(mt,nn[mt],0)),h.ponRot(mt,mt+(ot[mt]?" ✕":X.man[mt]?" ✋":""),ot[mt]?L.bad:Yt?L.ok:"#ffffff",ot[mt]||Yt?"#fff":Wt?"#b91c1c":"#1f2937")}for(let mt in De){let Wt=kt.abierta(mt,p),Yt=O.escMal.includes(mt),ie=k.find($e=>$e.cruza.includes(mt)),Ce=Tt(O.escPor[mt])||(ie?L[ie.c]:L.ok);wt(mt,Pt(mt,De[mt],1),Ce),h.ponRot(mt,mt+(ot[mt]?" ✕":""),Yt||ot[mt]?L.bad:Wt?Ce:"#ffffff",Wt||Yt||ot[mt]?"#fff":"#1f2937")}for(let mt in mn)wt(mt,Oe(mt),L.ok);for(let mt in gn)wt(mt,!1);for(let mt in An)h.puertas[mt].quiere=qt.mias[mt]||qt.abre(mt)?1:0;for(let mt in On)wt(mt,!0);for(let mt of Te)if(!mt.nodos&&mt.fase(p)<2){let Wt=t.PRSALA[mt.k];wt(Wt,Pt(Wt,De[Wt],1),L.warn),h.ponRot(Wt,Wt,L.warn,"#fff")}let Ct=t.puntaSala(p),jt=c.R.find(mt=>mt.k==="P"&&p>=mt.t0&&p<mt.listo),Se=L[Ct.tipo+"E"];for(let[mt,Wt]of[["PA","A"],["PB","B"]]){let Yt=kt.abierta(mt,p),ie=(Ct.tipo==="nal"?"C7":"B7")+Wt;wt(mt,Pt(mt,sn[mt],0),Se),h.ponSala(mt,jt?"EN REVISIÓN":ie,jt?"#b45309":null),h.ponRot(mt,ie,Yt?Se:"#ffffff",Yt?"#fff":"#1f2937")}for(let mt in h.zonas){let Wt=h.zonas[mt],Yt=null;if(mt[0]==="S"){let ie=k.find(Ce=>Ce.a.psn===mt.slice(1));ie&&(Yt=L[ie.c])}else Yt=Tt(O.color[mt]);if(nt){let ie=Te.find(Ce=>Ce.nodos?Ce.nodos.includes(mt):mt===(Ce.k==="P"?"H":"S"+Ce.k));Yt=ie?ie.fase(p)<2?L.warn:L.ok:null}Wt.visible=!!Yt&&g!=="real",Yt&&Wt.material.color.set(Yt)}for(let mt in Fe){let Wt=nt?[]:k.filter(Kt=>mt==="P"?["19","20"].includes(Kt.a.psn):Kt.a.psn===mt),Yt=[...new Set(Wt.map(Kt=>t.sala(Kt.a)))],ie=t.PSN[mt],Ce=mt==="P"?"Sala C7 / B7":[ie.nal,ie.int].filter(Boolean).join(" / "),$e=Yt.length?mt==="P"?"Sala "+Yt[0].slice(0,2):Yt.length>1?Yt.map(Kt=>Kt.slice(0,3)).join(" "):Yt[0]:Ce,xn=c.R.find(Kt=>Kt.k===mt&&p>=Kt.t0&&p<Math.max(Kt.listo+2,Kt.t1));if(xn){let Kt=p>=xn.listo;h.ponSala(mt,Kt?xn.pasa:"EN REVISIÓN",Kt?null:"#b45309"),h.ponRot("S"+mt,Kt?xn.pasa+" ✓ lista":"En revisión",Kt?L.ok:"#b45309","#fff",void 0,1)}else h.ponSala(mt,mt==="P"?Ct.tipo==="nal"?"C7A · C7B":"B7A · B7B":Yt.length?Yt[0]:Ce);xn||h.ponRot("S"+mt,$e,Yt.length?L[Wt[0].c]:"#ffffff",Yt.length?"#fff":"#475569",void 0,Yt.length?1.1:.72)}for(let mt in me){let Wt=t.avion(mt,p),Yt=Wt&&c.V.find(ie=>ie.i===Wt.i);h.ponRot("P"+mt,mt,Yt&&!nt?"#0f172a":"#ffffff",Yt&&!nt?"#fff":"#64748b",nt?void 0:Yt?Yt.nom:"libre")}U=gt}function B(){F.empieza();for(let O in me){let X=q==="est"?null:t.avion(O,p),ot=X&&c.V.find(kt=>kt.i===X.i),gt=h.ponAvion(O,ot?{ancho:ot.ancho,al:ot.al,tipo:Vd(ot.a.v,ot.ancho)}:null,X?X.entra:0);if(tt.pinta(O,ot?X:null,gt,p),q!=="est"&&c.enEscena(p).some(kt=>!kt.llega&&p<kt.fin&&kt.a.bus&&kt.a.psn===O)){let kt=me[O],Te=kt.fijo[kt.fijo.length-1];F.pon("bus",Te[0]+kt.esc[0]*2.35,Te[1]+kt.esc[1]*2.35,kt.esc[1],-kt.esc[0])}}F.termina()}let Y=!0,j=!1;function b(){let O=f.position,X=O.y<4.7+4+4.3&&O.y>4.7-1&&O.x>-1&&O.x<154&&Math.abs(O.z)<19.2;j=X,h.CA.C.visible=g==="real"&&!(X&&!(T&&x===2));let ot=g!=="real"||X&&!(T&&x===2)||ke();Zt.hidden!==ot&&(Zt.hidden=ot);let gt=g!=="real"?0:T&&x===2?Math.max(.85,E/100):E/100;h.CA.ponTrans(g==="real"&&(X||ke())?1:gt),h.ponPisos(g==="real"&&!X&&!ke()?gt:0),Y=g==="real"&&(X||gt<.3||ke());for(let wt in h.rot)g==="real"&&wt[0]==="P"&&!sn[wt]&&(h.rot[wt].material.opacity=1);h.letras.visible=g!=="real"||!X&&!T&&!qt.on}let v=-1,C=0;function z(){o.shadowMap.enabled&&(C++,!(Math.abs(p-v)<1e-4&&!V)&&(j&&C%30||a&&m&&C%3||(v=p,V=!1,o.shadowMap.needsUpdate=!0)))}let V=!0;function it(){let O=c.revisiones(p),X=g==="470"?.55:g==="870"?.45:-1;u.empieza(S,g==="470"?gt=>gt<X:g==="870"?gt=>gt>X:()=>!0,f),B(),qt.dibuja();let ot=null;for(let gt=0;gt<4;gt++)!(qt.on&&qt.rol==="ins")&&c.eq.pos(gt,p,vt)&&!(x===1&&T&&T.eq&&(T.q||0)===gt)&&(u.ponE(Os[gt][0],vt,{...Os[gt][1],baja:gt===3&&O.some(wt=>wt.fase(p)===1),q:1e7+gt}),gt===2&&(ot=[vt.x,vt.z,vt.f,vt.g]),gt===3&&ot&&h.ponCorrea(0,ot,[vt.x,vt.z,vt.f,vt.g],S));if(q!=="est")for(let gt of c.enEscena(p)){let wt=L[gt.c];for(let kt=0;kt<gt.N;kt++)c.pos(gt,kt,qt.hora(gt,kt,p),vt)&&!(x===1&&T&&T.i===gt.i&&T.k===kt)&&(qt.trata(gt,kt,vt),u.pon(vt,gt.semilla,kt,wt,gt.i,Y))}h.correas(1),u.ms.opacity=g==="real"?.6:.25,u.termina()}function at(O){c.eq||c.arma(),e(".v3h").textContent=t.hhmm(Math.floor(p));let X=e(".v3ra");(document.activeElement!==X||m)&&(X.value=p);let ot=performance.now();if(!O&&ot-D<400)return;D=ot;let gt=t.rango();X.min=gt[0],X.max=gt[1];let wt=t.rutear(p),kt=c.enEscena(p).filter(Mt=>Mt.remoto?p<Mt.fin:!0),Te=c.revisiones(p),k=q==="est"?[]:kt.map(Mt=>({v:Mt,...Mt.remoto?{ya:0,va:0}:c.cuenta(Mt,p)})).filter(Mt=>Mt.v.remoto||Mt.va||p<Mt.v.fin),nt=Mt=>{let w=Mt.v;if(w.remoto)return"llega remoto, en bus";if(w.llega){let H=w.tr[Math.max(0,Math.min(w.tr.length-1,Math.floor(p/5)-Math.floor(w.a.ini/5)))];return H&&!H.ok&&p<w.fin?H.aun?"esperan a que abran las puertas":"sin camino: esperan en el puente":`${Mt.ya} de ${w.N} ya salieron`}return w.roto?`detenidos en ${w.roto} dañada`:w.sinCam?"sin camino al puente":p<w.iniAb?`${Mt.va} de ${w.N} en la sala`:`${Mt.ya} de ${w.N} a bordo${w.a.bus?" del bus":""}`},xt=e(".v3f"),bt=new Set([...k.map(Mt=>String(Mt.v.i)),"eq",...Te.map(Mt=>"r"+c.R.indexOf(Mt))]);for(let Mt of[...xt.children])bt.has(Mt.dataset.i)||Mt.remove();for(let Mt of[...xt.querySelectorAll(".v3n")])Mt.remove();let Pt=c.eq.hace(p),Ct=Mt=>Mt==="PA"?t.puntaSala(p).tipo==="nal"?"C7A":"B7A":Mt==="PB"?t.puntaSala(p).tipo==="nal"?"C7B":"B7B":Mt,jt=Pt?Pt.id?Pt.va?`va a ${Pt.ab?"abrir":"cerrar"} ${Ct(Pt.id)}`:`${Pt.ab?"abre":"cierra"} ${Ct(Pt.id)}`:`${Pt.va?"va a revisar":"revisa"} ${Pt.proc.nodos?"el pasillo":"la sala "+Pt.proc.pasa}`:"espera el próximo cambio",Se=(Mt,w,H,pt,ct)=>{let rt=[...xt.children].find(Bt=>Bt.dataset.i===Mt);return rt||(rt=document.createElement("button"),rt.type="button",rt.dataset.i=Mt,rt.title=pt,rt.style.setProperty("--c","var(--warn)"),rt.innerHTML=`${w}<small></small>`),xt.children[ct]!==rt&&xt.insertBefore(rt,xt.children[ct]||null),rt.lastChild.textContent!==H&&(rt.lastChild.textContent=H),rt};if(Se("eq","<b>🦮 Inspector y seguridad</b>",jt,"Acompañar al inspector",0).classList.toggle("on",!!T?.eq),Te.forEach((Mt,w)=>{let H=Mt.fase(p),pt=Pt&&(Pt.proc===Mt||Pt.id&&[...Mt.cierra,...Mt.abre].some(ct=>ct.id===Pt.id));Se("r"+c.R.indexOf(Mt),`<b>${Mt.nodos?"Pasillo":"Cambio de sala"}</b> ${n(Mt.de)} → ${n(Mt.pasa)}`,H===0?pt?"cierra las puertas anteriores":"espera al inspector":H===1?`en revisión · termina a las ${t.hhmm(Math.ceil(Mt.listo))}`:H===2?"revisado; faltan puertas por abrir":"listo, con el camino habilitado","Acompañar al inspector",w+1)}),!k.length&&!Te.length){let Mt=q==="est"&&c.R.filter(w=>w.desde>p).sort((w,H)=>w.desde-H.desde)[0];xt.insertAdjacentHTML("beforeend",`<span class="v3n">${q!=="est"?"No hay vuelos a esta hora":Mt?`Nada en esterilización. Sigue ${n(Mt.de)} → ${n(Mt.pasa)}, a las ${t.hhmm(Mt.t0)}`:c.R.length?"No quedan procesos de esterilización hoy":"Este día no tiene procesos de esterilización"}</span>`)}if(k.forEach((Mt,w)=>{let H=Mt.v.a,pt=nt(Mt),ct=[Mt.v.i,Mt.v.c,H.psn,Mt.v.nom].join("|"),rt=[...xt.children].find(Ut=>Ut.dataset.i===String(Mt.v.i));if(!rt||rt._id!==ct){let Ut=document.createElement("button");Ut.type="button",Ut.dataset.i=Mt.v.i,Ut._id=ct,Ut.title="Acompañar a un pasajero",Ut.style.setProperty("--c",`var(--${Mt.v.c})`),Ut.innerHTML=`<b>${Mt.v.llega?"🛬":"🛫"} ${n(H.psn)}${Mt.v.llega?"":" · "+n(t.sala(H))}</b> ${n(Mt.v.nom)}<small></small>`,rt&&rt.replaceWith(Ut),rt=Ut}let Bt=w+Te.length+1;xt.children[Bt]!==rt&&xt.insertBefore(rt,xt.children[Bt]||null);let Jt=rt.lastChild;Jt.textContent!==pt&&(Jt.textContent=pt),rt.classList.toggle("mal",/sin camino|detenidos/.test(pt)),rt.classList.toggle("on",!!T&&T.i===Mt.v.i)}),e(".v3seg [data-a=otro]").textContent=T?.eq?"Otro del equipo":"Otro pasajero",T?.eq)e(".v3seg span").textContent=T.q?`${Os[T.q][2]} · el inspector ${jt}`:`Inspector · ${jt}`;else if(T){let Mt=k.find(w=>w.v.i===T.i);Mt&&(e(".v3seg span").textContent=`${Mt.v.llega?"Desembarca":"Embarca"} · ${Mt.v.nom} · ${Mt.v.a.tipo==="int"?"internacional":"nacional"}`)}let mt=Te.filter(Mt=>Mt.tarde>.5&&p>=Mt.t1&&p<Mt.hasta).map(Mt=>Mt.nodos?`El pasillo (${Mt.que}) todavía está en revisión y ya hay un vuelo que lo usa.`:`La sala ${Mt.pasa} todavía está en revisión: los pasajeros entran desde las ${t.hhmm(Math.ceil(Mt.hasta))}.`),Wt=q==="est"?mt:[...mt,...wt.mezcla,...wt.rutas.filter(Mt=>!Mt.ok).map(Mt=>`La ${Mt.a.psn} no tiene camino sin cruzarse: ${Mt.a.acc==="des"?"los pasajeros esperan en el puente":"el embarque no puede salir"}.`),...wt.escMal.map(Mt=>(t.st().danos||{})[Mt]?`Esclusa ${Mt} dañada: un embarque la necesita.`:`Esclusa ${Mt} en conflicto: un embarque la pide abierta y otro cerrada.`)],Yt=e(".v3al");Yt.hidden=!Wt.length;let ie=Wt.map(Mt=>`<div>⚠ ${n(Mt)}</div>`).join("");Yt._h!==ie&&(Yt._h=ie,Yt.innerHTML=ie);let Ce={nalD:0,nalE:0,intD:0,intE:0};for(let Mt of c.V){if(Mt.remoto||p<Mt.a.ini-8)continue;let w=k.find(H=>H.v===Mt);Ce[Mt.c]+=w?w.ya:c.cuenta(Mt,p).ya}let $e=t.proximo(p),xn={nal:0,int:0};for(let Mt of k)xn[Mt.v.a.tipo]+=Mt.va;let Kt=(Mt,w,H)=>`<div class="v3k" style="--c:var(--${H})"><b>${w.toLocaleString("es-CO")}</b><span>${Mt}</span></div>`,vn=[`<div class="v3ks">${Kt("nacionales que ya desembarcaron",Ce.nalD,"nalD")}${Kt("nacionales que ya embarcaron",Ce.nalE,"nalE")}${Kt("internacionales que ya llegaron a migración",Ce.intD,"intD")}${Kt("internacionales que ya embarcaron",Ce.intE,"intE")}</div>`,`<p><b>Ahora en los pasillos y salas:</b> ${xn.nal} nacionales y ${xn.int} internacionales.</p>`,`<p><b>Próximo cambio de puertas:</b> ${$e?`${t.hhmm($e.t)} · ${[$e.abre.length?"abrir "+$e.abre.join(", "):"",$e.cierra.length?"cerrar "+$e.cierra.join(", "):""].filter(Boolean).join(" · ")} <button type="button" class="btn suave v3ir" data-t="${$e.t}">Ver ese momento</button>`:"no hay más cambios en el día."}</p>`,c.R.length?`<details class="v3cs"><summary><b>Procesos de esterilización del día: ${c.R.length}</b></summary><ul>${c.R.map((Mt,w)=>`<li><button type="button" class="btn suave v3rv" data-r="${w}">Ver</button><span><b>${t.hhmm(Mt.t0)} · ${n(Mt.de)} → ${n(Mt.pasa)}</b> ${Mt.nodos?"Listo":"Lista"} a las ${t.hhmm(Math.ceil(Mt.hasta))}${Mt.tarde>.5?`, <b class="tar">${Math.ceil(Mt.tarde)} min después de la hora de ingreso</b>`:`; el ingreso es a las ${t.hhmm(Mt.t1)}`}</span></li>`).join("")}</ul></details>`:"<p>No hay cambios de sala entre nacional e internacional en estos vuelos.</p>"],Ki=e(".v3inf");Ki.children.length||(Ki.innerHTML="<div></div>".repeat(4)),vn.forEach((Mt,w)=>{let H=Ki.children[w];if(H._h!==Mt){let pt=H.querySelector("details")?.open;H._h=Mt,H.innerHTML=Mt,pt&&(H.querySelector("details").open=!0)}})}e(".v3f").onclick=O=>{let X=O.target.closest("button");X&&(X.dataset.i==="eq"?$t():X.dataset.i[0]==="r"?ce(+X.dataset.i.slice(1)):te(+X.dataset.i))},e(".v3inf").onclick=O=>{let X=O.target.closest(".v3rv");if(X){p=c.R[+X.dataset.r].desde,t.ponT(p,!0),ce(+X.dataset.r),r.scrollIntoView({block:"center",behavior:"smooth"});return}let ot=O.target.closest(".v3ir");ot&&(p=+ot.dataset.t-.4,t.ponT(p,!0),m||ft(!0),A=!0,at(!0))};let st=new Ra,ht=new Ft,St=null;s.addEventListener("pointerdown",O=>{St=[O.clientX,O.clientY,performance.now(),O.isPrimary]}),s.addEventListener("pointerup",O=>{if(!St||!St[3]||T||qt.on||Math.hypot(O.clientX-St[0],O.clientY-St[1])>7||performance.now()-St[2]>500)return;let X=s.getBoundingClientRect();ht.set((O.clientX-X.left)/X.width*2-1,1-(O.clientY-X.top)/X.height*2);let ot=new Z,gt=null;if(h.letras.visible)for(let nt in h.rot){let xt=h.rot[nt];if(!xt.visible||!nn[nt]||xt.userData.tapa)continue;ot.copy(xt.position).project(f);let bt=(ot.x-ht.x)*X.width/2+xt.userData.dx,Pt=(ot.y-ht.y)*X.height/2+xt.userData.dy,Ct=Math.hypot(bt,Pt);ot.z<1&&Math.abs(bt)<30&&Math.abs(Pt)<20&&(!gt||Ct<gt.d)&&(gt={d:Ct,k:nt})}if(gt){Lt(gt.k);return}let wt=null,kt=u.px;for(let nt=0;nt<u.n;nt++){ot.set(kt[nt*3],kt[nt*3+1]+1.1,kt[nt*3+2]).project(f);let xt=Math.hypot((ot.x-ht.x)*X.width/2,(ot.y-ht.y)*X.height/2);ot.z<1&&xt<20&&(!wt||ot.z<wt.z-5e-4||xt<wt.d&&ot.z<wt.z+5e-4)&&(wt={d:xt,z:ot.z,q:u.quien[nt]})}if(wt&&wt.q>=1e7){$t(wt.q-1e7);return}if(wt){te(Math.floor(wt.q/1e3),wt.q%1e3);return}st.setFromCamera(ht,f);let Te=Object.values(h.puertas).filter(nt=>nt.G.visible).map(nt=>nt.caja),k=st.intersectObjects(Te)[0];k&&nn[k.object.userData.puerta]&&Lt(k.object.userData.puerta)});function Lt(O){t.ciclar(O),G()&&!document.getElementById("aviso").hidden&&e(".v3full").click()}let G=()=>document.fullscreenElement===r||r.classList.contains("v3todo");e(".v3full").onclick=()=>{G()?(document.fullscreenElement&&document.exitFullscreen(),r.classList.remove("v3todo")):r.requestFullscreen?r.requestFullscreen().catch(()=>r.classList.add("v3todo")):r.classList.add("v3todo"),setTimeout(_t,60)},document.addEventListener("fullscreenchange",()=>setTimeout(_t,60));function _t(){let O=r.clientWidth,X=r.clientHeight;if(!O||!X||O===y&&X===M)return;let ot=It();y=O,M=X,o.setSize(O,X,!1),f.aspect=O/X,f.updateProjectionMatrix(),A=!0,ot!==It()&&["gen","planta"].includes(R)&&Nt(R,!1)}new ResizeObserver(_t).observe(r);let Et=!0;new IntersectionObserver(O=>{Et=O[0].isIntersecting,A=!0}).observe(r);let Dt=new Z;function zt(){let O=M/(2*Math.tan(f.fov*Math.PI/360)),X=[],ot=[],gt=wt=>sn[wt]?0:nn[wt]||De[wt]?1:wt[0]==="P"?2:wt[0]==="S"?3:4;for(let wt in h.rot){let kt=h.rot[wt];kt.visible&&(Dt.copy(kt.position).project(f),!(Dt.z>1)&&X.push({k:wt,s:kt,x:Dt.x*y/2,y:Dt.y*M/2,w:kt.scale.x*O,h:kt.scale.y*O,p:gt(wt),z:Dt.z}))}X.sort((wt,kt)=>wt.p-kt.p||wt.z-kt.z);for(let wt of X){let{w:kt,h:Te}=wt,k=null;for(let[Ct,jt]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2]]){let Se=Ct*(kt*.75+4),mt=jt*(Te*.8+3),Wt=wt.x+Se,Yt=wt.y+mt;if(!ot.some(ie=>Math.abs(ie.x-Wt)<(ie.w+kt)/2-1&&Math.abs(ie.y-Yt)<(ie.h+Te)/2-1)){k=[Se,mt,Wt,Yt];break}}wt.s.userData.tapa=!k;let[nt,xt,bt,Pt]=k||[1e5,0,0,0];wt.s.userData.dx=nt,wt.s.userData.dy=xt,wt.s.center.set(.5-nt/kt,.5-xt/Te),k&&ot.push({x:bt,y:Pt,w:kt,h:Te})}}let Ot=0;function ne(O){requestAnimationFrame(ne);let X=Math.min(.1,(O-N)/1e3);N=O,!(!I||!Et||document.hidden||!i.offsetParent)&&(At(X),m&&(X>.05?Ot++:Ot=Math.max(0,Ot-.5),Ot>40&&l>.8&&(l=Math.max(.8,l*.8),o.setPixelRatio(l),o.setSize(y,M,!1),Ot=0,l<1&&o.shadowMap.enabled&&(o.shadowMap.enabled=!1,h.sol.castShadow=!1))))}function At(O){let X=A;if(m){p+=O*_/60;let gt=t.rango();if(p>=gt[1]&&(p=gt[1],ft(!1)),q==="est"&&m){let wt=c.eq.salta(p);wt===null?ft(!1):wt>p&&(p=wt,U=-1,T&&(T.p=null))}X=!0}if(c.arma()&&(U=-1,X=!0),P){P.k=Math.min(1,P.k+O/.9);let gt=P.k*P.k*(3-2*P.k);f.position.lerpVectors(P.p0,P.p1,gt),d.target.lerpVectors(P.m0,P.m1,gt),f.lookAt(d.target),P.k>=1&&(P=null),X=!0}if(qt.on?qt.paso(O):T?W(O):P||d.update(),h.mueve(O*(m?Math.max(1,Math.min(6,_/4)):1))&&(X=!0),!X&&!A)return;A=!1;let ot=Math.floor(p/5)*5;ot!==U||m?(ot!==U&&t.ponT(p,!1),(ot!==U||performance.now()-($.u||0)>250)&&($.u=performance.now(),$())):$(),h.hora(p),b(),it(),z(),h.letras.visible&&(f.updateMatrixWorld(),zt()),o.render(h.S,f),at()}return _t(),Rt(g,!0),Nt("gen",!1),f.position.copy(P.p1),d.target.copy(P.m1),P=null,u.listo=()=>{A=!0},requestAnimationFrame(ne),{sync(){let O=t.st().t;(Math.floor(O)!==Math.floor(p)&&!m||m&&Math.abs(O-p)>1)&&(p=O),A=!0,U=-1,at(!0)},tema(){ut(),A=!0,U=-1},modo(O){O!==q&&(c.arma(),q=O,_e(!0),e(".v3inf").hidden=O==="est",e(".v3ley").hidden=O==="est",O==="est"&&_>5&&Q(5),A=!0,U=-1,e(".v3f").innerHTML="",Rt(O==="est"?"todo":"real",!0),Nt("gen",!1),at(!0),_t())},proceso(O){c.arma();let X=c.R.findIndex(ot=>ot.id===O);X<0||(p=c.R[X].desde,t.ponT(p,!0),ce(X))},orden(){return c.arma(),c.eq},ver(O){I=O,!O&&m&&ft(!1),A=!0,O&&setTimeout(_t,30)},play(){ft(!m)},anda:()=>m,prueba:{AN:qt,EQ:F,PL:tt,set trans(O){E=O,A=!0},set ojo(O){x=O,T&&(T.p=null),A=!0},SALA:Fe,api:t,PUESTO:Fr,F:c,E:h,G:u,cam:f,ctl:d,render:o,camara:Nt,ponVista:Rt,seguir:te,seguirEq:$t,seguirRev:ce,paso:At,ponT(O){p=O,A=!0,U=-1},get t(){return p},o:vt}}}window.SG3D={crea:Av};})();

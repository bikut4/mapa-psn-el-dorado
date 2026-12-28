/* Swing gate 3D: archivo armado desde swing-gate/src3d. Incluye three.js r188 (licencia MIT, © three.js authors). */
(()=>{var si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,vh=1,yf=2;var Ps=1,Mf=2,wr=3,us=0,dn=1,qe=2,Is=0,Er=1,yh=2,Mh=3,bh=4,bf=5;var Ls=100,Sf=101,Tf=102,Af=103,wf=104,Ef=200,Rf=201,Cf=202,Pf=203,Sh=204,Th=205,If=206,Lf=207,Df=208,Nf=209,Uf=210,Ff=211,Of=212,Bf=213,zf=214,Go=0,Vo=1,Ho=2,cr=3,Wo=4,Xo=5,qo=6,Yo=7,Ml=0,kf=1,Gf=2,Ni=0,Ah=1,wh=2,Eh=3,Rh=4,Ch=5,Ph=6,Na=7;var Ih=300,ji=301,fs=302,Ua=303,Fa=304,wi=1e3,Ti=1001,jo=1002,rn=1003,bl=1004;var Lh=1005;var zn=1006,Vf=1007;var Ds=1008;var Hn=1009,Dh=1010,Nh=1011,Rr=1012,Sl=1013,pi=1014,En=1015,mi=1016,Tl=1017,Al=1018,Ns=1020,Uh=35902,Fh=35899,Oh=1021,Bh=1022,Jn=1023,Ei=1026,Ui=1027,wl=1028,El=1029,ds=1030,Rl=1031;var Cl=1033,Oa=33776,Ba=33777,za=33778,ka=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37488,Bl=37489,Ga=37490,zl=37491,kl=37808,Gl=37809,Vl=37810,Hl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,jl=37816,$l=37817,Zl=37818,Jl=37819,Kl=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,Va=36285,rc=36286;var ea=2300,$o=2301,zo=2302,oh=2303,lh=2400,ch=2401,hh=2402;var Hf=3200;var Ha=0,Wf=1,$i="",nn="srgb",na="srgb-linear",ia="linear",ze="srgb";var ko=7680;var Xf=519,qf=512,Yf=513,jf=514,zh=515,$f=516,Zf=517,kh=518,Gh=519,Vh=35044,Us=35048;var Hh="300 es",ei=2e3,hr=2001;function Fp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Op.Float16Array=Float16Array);function Bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){let i=sa("canvas");return i.style.display="block",i}var Iu={},ur=null;function ra(...i){let t="THREE."+i.shift();ur?ur("log",t,...i):console.log(t,...i)}function Kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Kf(i);let t="THREE."+i.shift();if(ur)ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=Kf(i);let t="THREE."+i.shift();if(ur)ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ai(...i){let t=i.join(" ");t in Iu||(Iu[t]=!0,oe(...i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var td={[Go]:Go,[Ho]:qo,[Wo]:Wo,[cr]:Xo,[Vo]:Vo,[qo]:Ho,[Yo]:Yo,[Xo]:cr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lu=1234567,Jr=Math.PI/180,fr=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Wh(i,t){return(i%t+t)%t}function zp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kp(i,t,e){return i!==t?(e-i)/(t-i):0}function Kr(i,t,e){return(1-e)*i+e*t}function Gp(i,t,e,n){return Kr(i,t,1-Math.exp(-e*n))}function Vp(i,t=1){return t-Math.abs(Wh(i,t*2)-t)}function Hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qp(i,t){return i+Math.random()*(t-i)}function Yp(i){return i*(.5-Math.random())}function jp(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $p(i){return i*Jr}function Zp(i){return i*fr}function Jp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Wa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),f=a((t+n)/2),c=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*c,l*u,o*h);break;case"YZY":i.set(l*u,o*f,l*c,o*h);break;case"ZXZ":i.set(l*c,l*u,o*f,o*h);break;case"XZX":i.set(o*f,l*p,l*d,o*h);break;case"YXY":i.set(l*d,o*f,l*p,o*h);break;case"ZYZ":i.set(l*p,l*d,o*f,o*h);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ac(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fs={DEG2RAD:Jr,RAD2DEG:fr,generateUUID:Zi,clamp:ve,euclideanModulo:Wh,mapLinear:zp,inverseLerp:kp,lerp:Kr,damp:Gp,pingpong:Vp,smoothstep:Hp,smootherstep:Wp,randInt:Xp,randFloat:qp,randFloatSpread:Yp,seededRandom:jp,degToRad:$p,radToDeg:Zp,isPowerOfTwo:Jp,ceilPowerOfTwo:Kp,floorPowerOfTwo:Wa,setQuaternionFromProperEuler:Qp,normalize:qh,denormalize:Xh},Kh=class Kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kh.prototype.isVector2=!0;var Nt=Kh,kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],f=n[s+2],c=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(c!==x||l!==u||h!==d||f!==p){let m=l*u+h*d+f*p+c*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);g=Math.sin(g*y)/A,o=Math.sin(o*y)/A,l=l*g+u*o,h=h*g+d*o,f=f*g+p*o,c=c*g+x*o}else{l=l*g+u*o,h=h*g+d*o,f=f*g+p*o,c=c*g+x*o;let y=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=y,h*=y,f*=y,c*=y}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],f=n[s+3],c=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*c+l*d-h*u,t[e+1]=l*p+f*u+h*c-o*d,t[e+2]=h*p+f*d+o*u-l*c,t[e+3]=f*p-o*c-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(s/2),c=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*c+h*d*p,this._y=h*d*c-u*f*p,this._z=h*f*p+u*d*c,this._w=h*f*c-u*d*p;break;case"YXZ":this._x=u*f*c+h*d*p,this._y=h*d*c-u*f*p,this._z=h*f*p-u*d*c,this._w=h*f*c+u*d*p;break;case"ZXY":this._x=u*f*c-h*d*p,this._y=h*d*c+u*f*p,this._z=h*f*p+u*d*c,this._w=h*f*c-u*d*p;break;case"ZYX":this._x=u*f*c-h*d*p,this._y=h*d*c+u*f*p,this._z=h*f*p-u*d*c,this._w=h*f*c+u*d*p;break;case"YZX":this._x=u*f*c+h*d*p,this._y=h*d*c+u*f*p,this._z=h*f*p-u*d*c,this._w=h*f*c-u*d*p;break;case"XZY":this._x=u*f*c-h*d*p,this._y=h*d*c-u*f*p,this._z=h*f*p+u*d*c,this._w=h*f*c+u*d*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],f=e[6],c=e[10],u=n+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>c){let d=2*Math.sqrt(1+n-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-n-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+c-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*l,this._y=s*f+a*l+r*o-n*h,this._z=r*f+a*h+n*l-s*o,this._w=a*f-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,e=Math.sin(e*h)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qh=class Qh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),c=2*(r*n-a*e);return this.x=e+l*h+a*c-o*f,this.y=n+l*f+o*h-r*c,this.z=s+l*c+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qh.prototype.isVector3=!0;var et=Qh,Uc=new et,Du=new kn,tu=class tu{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],f=n[4],c=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],A=s[4],T=s[7],b=s[2],M=s[5],_=s[8];return r[0]=a*x+o*y+l*b,r[3]=a*m+o*A+l*M,r[6]=a*g+o*T+l*_,r[1]=h*x+f*y+c*b,r[4]=h*m+f*A+c*M,r[7]=h*g+f*T+c*_,r[2]=u*x+d*y+p*b,r[5]=u*m+d*A+p*M,r[8]=u*g+d*T+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],c=f*a-o*h,u=o*l-f*r,d=h*r-a*l,p=e*c+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=c*x,t[1]=(s*h-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};tu.prototype.isMatrix3=!0;var fe=tu,Fc=new fe,Nu=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tm(){let i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ze&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Ee=tm();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=sa("canvas")),Hs.width=t.width,Hs.height=t.height;let s=Hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},em=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oc(s[a].image)):r.push(Oc(s[a]))}else r=Oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var nm=0,Bc=new et,wn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=zn,a=Ds,o=Jn,l=Hn,h=i.DEFAULT_ANISOTROPY,f=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Zi(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bc).x}get height(){return this.source.getSize(Bc).y}get depth(){return this.source.getSize(Bc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Ih;wn.DEFAULT_ANISOTROPY=1;var eu=class eu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],f=l[4],c=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(h+1)/2,T=(d+1)/2,b=(g+1)/2,M=(f+u)/4,_=(c+x)/4,w=(p+m)/4;return A>T&&A>b?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=_/n):T>b?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=M/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(c-x)*(c-x)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(c-x)/y,this.z=(u-f)/y,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var We=eu,Jo=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},aa=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var yl=class yl{constructor(t,e,n,s,r,a,o,l,h,f,c,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,f,c,u,d,p,x,m)}set(t,e,n,s,r,a,o,l,h,f,c,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=f,g[10]=c,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*c,p=o*f,x=o*c;e[0]=l*f,e[4]=-l*c,e[8]=h,e[1]=d+p*h,e[5]=u-x*h,e[9]=-o*l,e[2]=x-u*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*c,p=h*f,x=h*c;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*c,p=h*f,x=h*c;e[0]=u-x*o,e[4]=-a*c,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*c,p=o*f,x=o*c;e[0]=l*f,e[4]=p*h-d,e[8]=u*h+x,e[1]=l*c,e[5]=x*h+u,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*h,p=o*l,x=o*h;e[0]=l*f,e[4]=x-u*c,e[8]=p*c+d,e[1]=c,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*c+p,e[10]=u-x*c}else if(t.order==="XZY"){let u=a*l,d=a*h,p=o*l,x=o*h;e[0]=l*f,e[4]=-c,e[8]=h*f,e[1]=u*c+x,e[5]=a*f,e[9]=d*c-p,e[2]=p*c-d,e[6]=o*f,e[10]=x*c+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,sm)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),is.crossVectors(n,Xn),is.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),is.crossVectors(n,Xn)),is.normalize(),oo.crossVectors(Xn,is),s[0]=is.x,s[4]=oo.x,s[8]=Xn.x,s[1]=is.y,s[5]=oo.y,s[9]=Xn.y,s[2]=is.z,s[6]=oo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],f=n[1],c=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],A=n[7],T=n[11],b=n[15],M=s[0],_=s[4],w=s[8],I=s[12],C=s[1],B=s[5],F=s[9],R=s[13],P=s[2],U=s[6],Z=s[10],z=s[14],V=s[3],Y=s[7],tt=s[11],rt=s[15];return r[0]=a*M+o*C+l*P+h*V,r[4]=a*_+o*B+l*U+h*Y,r[8]=a*w+o*F+l*Z+h*tt,r[12]=a*I+o*R+l*z+h*rt,r[1]=f*M+c*C+u*P+d*V,r[5]=f*_+c*B+u*U+d*Y,r[9]=f*w+c*F+u*Z+d*tt,r[13]=f*I+c*R+u*z+d*rt,r[2]=p*M+x*C+m*P+g*V,r[6]=p*_+x*B+m*U+g*Y,r[10]=p*w+x*F+m*Z+g*tt,r[14]=p*I+x*R+m*z+g*rt,r[3]=y*M+A*C+T*P+b*V,r[7]=y*_+A*B+T*U+b*Y,r[11]=y*w+A*F+T*Z+b*tt,r[15]=y*I+A*R+T*z+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],f=t[2],c=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*d-h*u,A=o*d-h*c,T=o*u-l*c,b=a*d-h*f,M=a*u-l*f,_=a*c-o*f;return e*(x*y-m*A+g*T)-n*(p*y-m*b+g*M)+s*(p*A-x*b+g*_)-r*(p*T-x*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],f=t[10];return e*(a*f-o*h)-n*(r*f-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],c=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-n*a,A=e*l-s*a,T=e*h-r*a,b=n*l-s*o,M=n*h-r*o,_=s*h-r*l,w=f*x-c*p,I=f*m-u*p,C=f*g-d*p,B=c*m-u*x,F=c*g-d*x,R=u*g-d*m,P=y*R-A*F+T*B+b*C-M*I+_*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(o*R-l*F+h*B)*U,t[1]=(s*F-n*R-r*B)*U,t[2]=(x*_-m*M+g*b)*U,t[3]=(u*M-c*_-d*b)*U,t[4]=(l*C-a*R-h*I)*U,t[5]=(e*R-s*C+r*I)*U,t[6]=(m*T-p*_-g*A)*U,t[7]=(f*_-u*T+d*A)*U,t[8]=(a*F-o*C+h*w)*U,t[9]=(n*C-e*F-r*w)*U,t[10]=(p*M-x*T+g*y)*U,t[11]=(c*T-f*M-d*y)*U,t[12]=(o*I-a*B-l*w)*U,t[13]=(e*B-n*I+s*w)*U,t[14]=(x*A-p*b-m*y)*U,t[15]=(f*b-c*A+u*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+n,f*l-s*a,0,h*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,f=a+a,c=o+o,u=r*h,d=r*f,p=r*c,x=a*f,m=a*c,g=o*c,y=l*h,A=l*f,T=l*c,b=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+T)*b,s[2]=(p-A)*b,s[3]=0,s[4]=(d-T)*M,s[5]=(1-(u+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+A)*_,s[9]=(m-y)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),l=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let h=1/a,f=1/o,c=1/l;return oi.elements[0]*=h,oi.elements[1]*=h,oi.elements[2]*=h,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=c,oi.elements[9]*=c,oi.elements[10]*=c,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let h=this.elements,f=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===hr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let h=this.elements,f=2/(e-t),c=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ei)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===hr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};yl.prototype.isMatrix4=!0;var Le=yl,Ws=new et,oi=new Le,im=new et(0,0,0),sm=new et(1,1,1),is=new et,oo=new et,Xn=new et,Fu=new Le,Ou=new kn,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],f=s[9],c=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rm=0,Bu=new et,Xs=new kn,ki=new Le,lo=new et,Gr=new et,am=new et,om=new kn,zu=new et(1,0,0),ku=new et(0,1,0),Gu=new et(0,0,1),Vu={type:"added"},lm={type:"removed"},qs={type:"childadded",child:null},zc={type:"childremoved",child:null},kc=!0,Gc=!0,hn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new Ri,n=new kn,s=new et(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new fe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=Gc,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Gr,lo,this.up):ki.lookAt(lo,Gr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(ki),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),qs.child=t,this.dispatchEvent(qs),qs.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lm),zc.child=t,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),c=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),c.length>0&&(n.shapes=c),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gc=t}};hn.DEFAULT_UP=new et(0,1,0);var tn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function Vc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Wh(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vc(a,r,t+1/3),this.g=Vc(a,r,t),this.b=Vc(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ee.workingToColorSpace(Ln.copy(this),t),Math.round(ve(Ln.r*255,0,255))*65536+Math.round(ve(Ln.g*255,0,255))*256+Math.round(ve(Ln.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=nn){Ee.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Ms),li.s===0&&(li.h=Ms.h),Ms.s===0&&(Ms.h=li.h);let n=Kr(li.h,Ms.h,e),s=Kr(li.s,Ms.s,e),r=Kr(li.l,Ms.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new ne;ne.NAMES=ed;var oa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new et,Gi=new et,Hc=new et,Vi=new et,Ys=new et,js=new et,Hu=new et,Wc=new et,Xc=new et,qc=new et,Yc=new We,jc=new We,$c=new We,gr=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Gi.subVectors(n,e),Hc.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Gi),l=ci.dot(Hc),h=Gi.dot(Gi),f=Gi.dot(Hc),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let u=1/c,d=(h*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yc.setScalar(0),jc.setScalar(0),$c.setScalar(0),Yc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Gi.subVectors(t,e),ci.cross(Gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ci.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),js.subVectors(r,n),Wc.subVectors(t,n);let l=Ys.dot(Wc),h=js.dot(Wc);if(l<=0&&h<=0)return e.copy(n);Xc.subVectors(t,s);let f=Ys.dot(Xc),c=js.dot(Xc);if(f>=0&&c<=f)return e.copy(s);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ys,a);qc.subVectors(t,r);let d=Ys.dot(qc),p=js.dot(qc);if(p>=0&&d<=p)return e.copy(r);let x=d*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector(js,o);let m=f*p-d*c;if(m<=0&&c-f>=0&&d-p>=0)return Hu.subVectors(r,s),o=(c-f)/(c-f+(d-p)),e.copy(s).addScaledVector(Hu,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Ys,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),ho.subVectors(this.max,Vr),$s.subVectors(t.a,Vr),Zs.subVectors(t.b,Vr),Js.subVectors(t.c,Vr),!Zc(hm,$s,Zs,Js,ho)))return!1;ss.subVectors(Zs,$s),rs.subVectors(Js,Zs),bs.subVectors($s,Js);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-bs.z,bs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,bs.z,0,-bs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-bs.y,bs.x,0];return Zc(e,$s,Zs,Js,ho)?(uo.crossVectors(ss,rs),e=[uo.x,uo.y,uo.z],Zc(e,$s,Zs,Js,ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new et,new et,new et,new et,new et,new et,new et,new et],hi=new et,co=new Ci,$s=new et,Zs=new et,Js=new et,ss=new et,rs=new et,bs=new et,Vr=new et,ho=new et,uo=new et,Ss=new et,hm=[1,0,0,0,1,0,0,0,1];function Zc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),h=e.dot(Ss),f=n.dot(Ss);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var un=new et,fo=new Nt,um=0,An=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?ac(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qh(t,this.array)}};var _r=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},fm=new Ci,Hr=new et,Jc=new et,Pi=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Jc)),this.expandByPoint(Hr.copy(t.center).sub(Jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dm=0,ti=new Le,Kc=new hn,Ks=new et,qn=new Ci,Wr=new Ci,bi=new et,po=new et,mo=new et,Ge=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?xr:_r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(po.addVectors(this.boundingBox.min,qn.min),mo.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(po),this.boundingBox.expandByPoint(mo)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(po.addVectors(qn.min,Wr.min),mo.addVectors(qn.max,Wr.max),qn.expandByPoint(po),qn.expandByPoint(mo)):(qn.expandByPoint(Wr.min),qn.expandByPoint(Wr.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)bi.fromBufferAttribute(o,h),l&&(Ks.fromBufferAttribute(t,h),bi.add(Ks)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new et,l[I]=new et;let f=new et,c=new et,u=new et,d=new Nt,p=new Nt,x=new Nt,m=new et,g=new et;function y(I,C,B){h[I]=h[C]=h[B]=1,f.fromBufferAttribute(n,I),c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,B),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,B),c.sub(f),u.sub(f),p.sub(d),x.sub(d);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(F),g.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(F),o[I].add(m),o[C].add(m),o[B].add(m),l[I].add(g),l[C].add(g),l[B].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,C=A.length;I<C;++I){let B=A[I],F=B.start,R=B.count;for(let P=F,U=Math.min(t.count,F+R);P<U;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let T=new et,b=new et,M=new et,_=new et;function w(I){M.fromBufferAttribute(s,I),_.copy(M);let C=o[I];T.copy(C),T.sub(M.multiplyScalar(M.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),b.crossVectors(_,C);let F=b.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,F)}for(let I=0,C=n.count;I<C;++I)h[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new et,r=new et,a=new et,o=new et,l=new et,h=new et,f=new et,c=new et;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),o.add(f),l.add(f),h.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let g=0;g<f;g++)u[p++]=h[d++]}return new An(u,f,c)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let d=h[c];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],c=r[h];for(let u=0,d=c.length;u<d;u++)f.push(c[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new et,vr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ac(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qh(t,this.data.array)}},Qc=new et,pm=new et,mm=new fe,Yn=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qc.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Qc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gm=0,Ii=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Er,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Th,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ko,this.stencilZFail=ko,this.stencilZPass=ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Qs,Xr=new et,tr=new et,er=new et,nr=new Nt,qr=new Nt,nd=new Le,go=new et,Yr=new et,_o=new et,Xu=new Nt,th=new Nt,qu=new Nt,qi=class extends hn{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new vr(n,3,0,!1)),Qs.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=Qs,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),nd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;xo(go.set(-.5,-.5,0),er,a,tr,s,r),xo(Yr.set(.5,-.5,0),er,a,tr,s,r),xo(_o.set(.5,.5,0),er,a,tr,s,r),Xu.set(0,0),th.set(1,0),qu.set(1,1);let o=t.ray.intersectTriangle(go,Yr,_o,!1,Xr);if(o===null&&(xo(Yr.set(-.5,.5,0),er,a,tr,s,r),th.set(0,1),o=t.ray.intersectTriangle(go,_o,Yr,!1,Xr),o===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:gr.getInterpolation(Xr,go,Yr,_o,Xu,th,qu,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function xo(i,t,e,n,s,r){nr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qr.x=r*nr.x-s*nr.y,qr.y=s*nr.x+r*nr.y):qr.copy(nr),i.copy(t),i.x+=qr.x,i.y+=qr.y,i.applyMatrix4(nd)}var Wi=new et,eh=new et,vo=new et,yo=new et,Es=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),yo.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),l=-yo.dot(vo),h=yo.lengthSq(),f=Math.abs(1-a*a),c,u,d,p;if(f>0)if(c=a*l-o,u=a*o-l,p=r*f,c>=0)if(u>=-p)if(u<=p){let x=1/f;c*=x,u*=x,d=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u=-r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u<=-p?(c=Math.max(0,-(-a*r+o)),u=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+u*(u+2*l)+h):u<=p?(c=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(c=Math.max(0,-(a*r+o)),u=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+u*(u+2*l)+h);else u=a>0?-r:r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(eh).addScaledVector(vo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-u.z)*c,l=(t.max.z-u.z)*c):(o=(t.max.z-u.z)*c,l=(t.min.z-u.z)*c),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,c=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,A=n.z-a.z,T=Math.abs(l),b=Math.abs(h),M=Math.abs(f),_,w,I,C,B,F,R,P,U,Z,z,V;if(T>=b&&T>=M?(I=l,F=c,U=p,V=g,l>=0?(_=h,w=f,C=u,B=d,R=x,P=m,Z=y,z=A):(_=f,w=h,C=d,B=u,R=m,P=x,Z=A,z=y)):b>=M?(I=h,F=u,U=x,V=y,h>=0?(_=f,w=l,C=d,B=c,R=m,P=p,Z=A,z=g):(_=l,w=f,C=c,B=d,R=p,P=m,Z=g,z=A)):(I=f,F=d,U=m,V=A,f>=0?(_=l,w=h,C=c,B=u,R=p,P=x,Z=g,z=y):(_=h,w=l,C=u,B=c,R=x,P=p,Z=y,z=g)),I===0)return null;let Y=_/I,tt=w/I,rt=1/I,ot=C-Y*F,bt=B-tt*F,ct=R-Y*U,_t=P-tt*U,Ct=Z-Y*V,Dt=z-tt*V,wt=Ct*_t-Dt*ct,Gt=ot*Dt-bt*Ct,re=ct*bt-_t*ot;if(s){if(wt<0||Gt<0||re<0)return null}else if((wt<0||Gt<0||re<0)&&(wt>0||Gt>0||re>0))return null;let xt=wt+Gt+re;if(xt===0)return null;let jt=rt*(wt*F+Gt*U+re*V);return(xt>0?jt<0:jt>0)?null:this.at(jt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yu=new Le,Ts=new Es,Mo=new Pi,ju=new et,bo=new et,So=new et,To=new et,$u=new et,Zu=new et,Ju=new et,Ao=new Nt,wo=new Nt,Eo=new Nt,nh=new We,Ro=new We,Ku=new et,Co=new et,se=class extends hn{constructor(t=new Ge,e=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ro.setScalar(0);for(let h=0,f=a.length;h<f;h++){let c=l[h];c!==0&&(nh.fromBufferAttribute(a[h],e),o?Ro.addScaledVector(nh,c):Ro.addScaledVector(nh.sub(n),c))}n.add(Ro)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Mo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Mo,ju)===null||Ts.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),A=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=y,b=A;T<b;T+=3){let M=o.getX(T),_=o.getX(T+1),w=o.getX(T+2);s=Po(this,g,t,n,h,f,c,M,_,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),A=o.getX(m+1),T=o.getX(m+2);s=Po(this,a,t,n,h,f,c,y,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),A=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=y,b=A;T<b;T+=3){let M=T,_=T+1,w=T+2;s=Po(this,g,t,n,h,f,c,M,_,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,A=m+1,T=m+2;s=Po(this,a,t,n,h,f,c,y,A,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _m(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===us,o),l===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Co);return h<e.near||h>e.far?null:{distance:h,point:Co.clone(),object:i}}function Po(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,bo),i.getVertexAttribute("position",l,So),i.getVertexAttribute("position",h,To);let f=_m(i,t,e,n,bo,So,To,Ku);if(f){let c=new et;gr.getBarycoord(Ku,bo,So,To,c),s&&(i.getVertexAttribute("uv",o,Ao),i.getVertexAttribute("uv",l,wo),i.getVertexAttribute("uv",h,Eo),f.uv=new Nt().addScaledVector(Ao,c.x).addScaledVector(wo,c.y).addScaledVector(Eo,c.z)),r&&(i.getVertexAttribute("uv1",o,Ao),i.getVertexAttribute("uv1",l,wo),i.getVertexAttribute("uv1",h,Eo),f.uv1=new Nt().addScaledVector(Ao,c.x).addScaledVector(wo,c.y).addScaledVector(Eo,c.z)),a&&(i.getVertexAttribute("normal",o,$u),i.getVertexAttribute("normal",l,Zu),i.getVertexAttribute("normal",h,Ju),f.normal=new et().addScaledVector($u,c.x).addScaledVector(Zu,c.y).addScaledVector(Ju,c.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new et,materialIndex:0};gr.getNormal(bo,So,To,u.normal),f.face=u,f.barycoord=c}return f}var Rs=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=rn,f=rn,c,u){super(null,a,o,l,h,f,s,r,c,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Le,Qu=new Le,Io=[],tf=new Ci,xm=new Le,jr=new se,$r=new Pi,ni=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),tf.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),$r.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ir),Qu.multiplyMatrices(n,ir),jr.matrixWorld=Qu,jr.raycast(t,Io);for(let a=0,o=Io.length;a<o;a++){let l=Io[a];l.instanceId=r,l.object=this,e.push(l)}Io.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,wl,En));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new Pi,vm=new Nt(.5,.5),Lo=new et,Di=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],f=r[4],c=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],A=r[13],T=r[14],b=r[15];if(s[0].setComponents(h-a,d-f,g-p,b-y).normalize(),s[1].setComponents(h+a,d+f,g+p,b+y).normalize(),s[2].setComponents(h+o,d+c,g+x,b+A).normalize(),s[3].setComponents(h-o,d-c,g-x,b-A).normalize(),n)s[4].setComponents(l,u,m,T).normalize(),s[5].setComponents(h-l,d-u,g-m,b-T).normalize();else if(s[4].setComponents(h-l,d-u,g-m,b-T).normalize(),e===ei)s[5].setComponents(h+l,d+u,g+m,b+T).normalize();else if(e===hr)s[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);let e=vm.distanceTo(t.center);return As.radius=.7071067811865476+e,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lo.x=s.normal.x>0?t.max.x:t.min.x,Lo.y=s.normal.y>0?t.max.y:t.min.y,Lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new Le,Qo=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ca=class extends wn{constructor(t=[],e=ji,n,s,r,a,o,l,h,f){super(t,e,n,s,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends wn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends wn{constructor(t,e,n=pi,s,r,a,o=rn,l=rn,h,f=Ei,c=1){if(f!==Ei&&f!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:c};super(u,s,r,a,o,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends Yi{constructor(t,e=pi,n=ji,s,r,a=rn,o=rn,l,h=Ei){let f={width:t,height:t,depth:1},c=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ua=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ve=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(c,2));function p(x,m,g,y,A,T,b,M,_,w,I){let C=T/_,B=b/w,F=T/2,R=b/2,P=M/2,U=_+1,Z=w+1,z=0,V=0,Y=new et;for(let tt=0;tt<Z;tt++){let rt=tt*B-R;for(let ot=0;ot<U;ot++){let bt=ot*C-F;Y[x]=bt*y,Y[m]=rt*A,Y[g]=P,h.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=M>0?1:-1,f.push(Y.x,Y.y,Y.z),c.push(ot/_),c.push(1-tt/w),z+=1}}for(let tt=0;tt<w;tt++)for(let rt=0;rt<_;rt++){let ot=u+rt+U*tt,bt=u+rt+U*(tt+1),ct=u+(rt+1)+U*(tt+1),_t=u+(rt+1)+U*tt;l.push(ot,bt,_t),l.push(bt,ct,_t),V+=6}o.addGroup(d,V,I),d+=V,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fa=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new et,f=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=e;c++,u+=3){let d=n+c/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],c=[],u=[],d=[],p=0,x=[],m=n/2,g=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(d,2));function y(){let T=new et,b=new et,M=0,_=(e-t)/n;for(let w=0;w<=r;w++){let I=[],C=w/r,B=C*(e-t)+t;for(let F=0;F<=s;F++){let R=F/s,P=R*l+o,U=Math.sin(P),Z=Math.cos(P);b.x=B*U,b.y=-C*n+m,b.z=B*Z,c.push(b.x,b.y,b.z),T.set(U,_,Z).normalize(),u.push(T.x,T.y,T.z),d.push(R,1-C),I.push(p++)}x.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let C=x[I][w],B=x[I+1][w],F=x[I+1][w+1],R=x[I][w+1];(t>0||I!==0)&&(f.push(C,B,R),M+=3),(e>0||I!==r-1)&&(f.push(B,F,R),M+=3)}h.addGroup(g,M,0),g+=M}function A(T){let b=p,M=new Nt,_=new et,w=0,I=T===!0?t:e,C=T===!0?1:-1;for(let F=1;F<=s;F++)c.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),p++;let B=p;for(let F=0;F<=s;F++){let P=F/s*l+o,U=Math.cos(P),Z=Math.sin(P);_.x=I*Z,_.y=m*C,_.z=I*U,c.push(_.x,_.y,_.z),u.push(0,C,0),M.x=U*.5+.5,M.y=Z*.5*C+.5,d.push(M.x,M.y),p++}for(let F=0;F<s;F++){let R=b+F,P=B+F;T===!0?f.push(P,P+1,R):f.push(P+1,P,R),w+=3}h.addGroup(g,w,T===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Nt:new et);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new et,s=[],r=[],a=[],o=new et,l=new Le;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new et)}r[0]=new et,a[0]=new et;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),c=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*c+this.aX,h=u*c+d*f+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},tl=class extends yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,f,c){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var nf=new et,sf=new et,ih=new Yh,sh=new Yh,rh=new Yh,el=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new et){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(sf.subVectors(s[0],s[1]).add(s[0]),h=sf);let c=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),x=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),ih.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,p,x,m),sh.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,p,x,m),rh.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),sh.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),rh.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return n.set(ih.calc(l),sh.calc(l),rh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function rf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function ym(i,t){let e=1-i;return e*e*t}function Mm(i,t){return 2*(1-i)*i*t}function bm(i,t){return i*i*t}function Qr(i,t,e,n){return ym(i,t)+Mm(i,e)+bm(i,n)}function Sm(i,t){let e=1-i;return e*e*e*t}function Tm(i,t){let e=1-i;return 3*e*e*i*t}function Am(i,t){return 3*(1-i)*i*i*t}function wm(i,t){return i*i*i*t}function ta(i,t,e,n,s){return Sm(i,t)+Tm(i,e)+Am(i,n)+wm(i,s)}var da=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nl=class extends $n{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends $n{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends $n{constructor(t=new et,e=new et){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends $n{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(rf(o,l.x,h.x,f.x,c.x),rf(o,l.y,h.y,f.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},af=Object.freeze({__proto__:null,ArcCurve:tl,CatmullRomCurve3:el,CubicBezierCurve:da,CubicBezierCurve3:nl,EllipseCurve:yr,LineCurve:pa,LineCurve3:il,QuadraticBezierCurve:ma,QuadraticBezierCurve3:sl,SplineCurve:ga}),rl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new af[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new af[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends rl{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ma(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new da(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class extends _a{constructor(t){super(t),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}};function Em(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=id(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Lm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,c=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>c&&(c=p)}h=Math.max(f-o,c-l),h=h!==0?32767/h:0}return xa(r,a,e,o,l,h,0),a}function id(i,t,e,n,s){let r;if(s===Hm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=of(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=of(a/n|0,i[a],i[a+1],r);return r&&br(r,r.next)&&(ya(r),r=r.next),r}function Cs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||sn(e.prev,e,e.next)===0)){if(ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Om(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Cm(i,n,s,r):Rm(i)){t.push(l.i,i.i,h.i),ya(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Pm(Cs(i),t),xa(i,t,e,n,s,r,2)):a===2&&Im(i,t,e,n,s,r):xa(Cs(i),t,e,n,s,r,1);break}}}function Rm(i){let t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,f=Math.min(s,r,a),c=Math.min(o,l,h),u=Math.max(s,r,a),d=Math.max(o,l,h),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=c&&p.y<=d&&Zr(s,o,r,l,a,h,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,f=s.y,c=r.y,u=a.y,d=Math.min(o,l,h),p=Math.min(f,c,u),x=Math.max(o,l,h),m=Math.max(f,c,u),g=uh(d,p,t,e,n),y=uh(x,m,t,e,n),A=i.prevZ,T=i.nextZ;for(;A&&A.z>=g&&T&&T.z<=y;){if(A.x>=d&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Zr(o,f,l,c,h,u,A.x,A.y)&&sn(A.prev,A,A.next)>=0||(A=A.prevZ,T.x>=d&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Zr(o,f,l,c,h,u,T.x,T.y)&&sn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;A&&A.z>=g;){if(A.x>=d&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Zr(o,f,l,c,h,u,A.x,A.y)&&sn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;T&&T.z<=y;){if(T.x>=d&&T.x<=x&&T.y>=p&&T.y<=m&&T!==s&&T!==a&&Zr(o,f,l,c,h,u,T.x,T.y)&&sn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Pm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!br(n,s)&&rd(n,e,e.next,s)&&va(n,s)&&va(s,n)&&(t.push(n.i,e.i,s.i),ya(e),ya(e.next),e=i=s),e=e.next}while(e!==i);return Cs(e)}function Im(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&km(a,o)){let l=ad(a,o);a=Cs(a,a.next),l=Cs(l,l.next),xa(a,t,e,n,s,r,0),xa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=id(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(zm(h))}s.sort(Dm);for(let r=0;r<s.length;r++)e=Nm(s[r],e);return e}function Dm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Nm(i,t){let e=Um(i,t);if(!e)return t;let n=ad(e,i);return Cs(n,n.next),Cs(e,e.next)}function Um(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let c=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=n&&c>r&&(r=c,a=e.x<e.next.x?e:e.next,c===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sd(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let c=Math.abs(s-e.y)/(n-e.x);va(e,i)&&(c<f||c===f&&(e.x>a.x||e.x===a.x&&Fm(a,e)))&&(a=e,f=c)}e=e.next}while(e!==o);return a}function Fm(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function Om(i,t,e,n){let s=i;do s.z===0&&(s.z=uh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bm(s)}function Bm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function uh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function zm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Zr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&sd(i,t,e,n,s,r,a,o)}function km(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Gm(i,t)&&(va(i,t)&&va(t,i)&&Vm(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||br(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function rd(i,t,e,n){let s=No(sn(i,t,e)),r=No(sn(i,t,n)),a=No(sn(e,n,i)),o=No(sn(e,n,t));return!!(s!==r&&a!==o||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||a===0&&Do(e,i,n)||o===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function No(i){return i>0?1:i<0?-1:0}function Gm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function va(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function Vm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ad(i,t){let e=fh(i.i,i.x,i.y),n=fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function of(i,t,e,n){let s=fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var dh=class{static triangulate(t,e,n=2){return Em(t,e,n)}},lr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lf(t),cf(n,t);let a=t.length;e.forEach(lf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,cf(n,e[l]);let o=dh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,f=l+1,c=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let y=g*u-a;for(let A=0;A<h;A++){let T=A*c-r;p.push(T,-y,0),x.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let A=y+h*g,T=y+h*(g+1),b=y+1+h*(g+1),M=y+1+h*g;d.push(A,T,M),d.push(T,b,M)}this.setIndex(d),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ma=class i extends Ge{constructor(t=new Mr([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(a,2));function h(f){let c=s.length/3,u=f.extractPoints(e),d=u.shape,p=u.holes;lr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];lr.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=lr.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],A=y[0]+c,T=y[1]+c,b=y[2]+c;n.push(A,T,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Wm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ba=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new et,u=new et,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],A=g/n,T=a+A*o,b=t*Math.cos(T),M=Math.sqrt(t*t-b*b),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let I=w/e,C=s+I*r;c.x=-M*Math.cos(C),c.y=b,c.z=M*Math.sin(C),p.push(c.x,c.y,c.z),u.copy(c).normalize(),x.push(u.x,u.y,u.z),m.push(I+_,1-A),y.push(h++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let A=f[g][y+1],T=f[g][y],b=f[g+1][y],M=f[g+1][y+1];(g!==0||a>0)&&d.push(A,T,M),(g!==n-1||l<Math.PI)&&d.push(T,b,M)}this.setIndex(d),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(x,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hf(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function hf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var od={clone:Os,merge:Nn},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new et().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sa=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ol=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=t,o=2*e-n;break;case hh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=t,l=2*n-e;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,A=(-1-d)*m+(1.5+d)*x+.5*p,T=d*m-d*x;for(let b=0;b!==o;++b)r[b]=g*a[f+b]+y*a[h+b]+A*a[l+b]+T*a[c+b];return r}},hl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=(n-e)/(s-e),c=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*c+a[l+u]*f;return r}},ul=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends ls{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this.inTangents,c=this.outTangents;if(!f||!c){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[h+p],m=a[l+p],g=d*u+p*2,y=c[g],A=c[g+1],T=t*u+p*2,b=f[T],M=f[T+1],_=$m(n,e,y,b,s);r[p]=ld(_,x,A,M,m)}return r}};function ld(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function jm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $m(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ld(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Uo(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Uo(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Uo(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bp(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){ie("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)l=!0;else{let c=o*n,u=c-n,d=c+n;for(let p=0;p!==n;++p){let x=e[c+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$o;var cs=class extends Zn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ea;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="color";var pl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)kn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ta=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Zn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ea;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="vector";var _l=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cd=new _l,xl=class{constructor(t){this.manager=t!==void 0?t:cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sr=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Aa=class extends Sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ah=new Le,df=new et,pf=new et,wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;df.setFromMatrixPosition(t.matrixWorld),e.position.copy(df),pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new et,Oo=new kn,Si=new et,Ea=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Oo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fo,Oo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new et,mf=new Nt,gf=new Nt,Dn=class extends Ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,mf,gf),e.subVectors(gf,mf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ph=class extends wa{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},Ra=class extends Sr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ca=class extends Ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mh=class extends wa{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ia=class extends Ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rr=-90,ar=1,Tr=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(rr,ar,t,e);s.layers=this.layers,this.add(s);let r=new Dn(rr,ar,t,e);r.layers=this.layers,this.add(r);let a=new Dn(rr,ar,t,e);a.layers=this.layers,this.add(a);let o=new Dn(rr,ar,t,e);o.layers=this.layers,this.add(o);let l=new Dn(rr,ar,t,e);l.layers=this.layers,this.add(l);let h=new Dn(rr,ar,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,f]=this.children,c=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(c,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vl=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",Zm=new RegExp("["+$h+"]","g"),Zh="[^"+$h+"]",Jm="[^"+$h.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Qm=/(WCOD+)?/.source.replace("WCOD",Jm),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),n0=new RegExp("^"+Km+Qm+t0+e0+"$"),i0=["material","materials","bones","map"],Bo=["__proto__","constructor","prototype"],gh=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(t){let e=n0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);i0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bo.includes(n)||Bo.includes(e.objectIndex)||Bo.includes(s)||Bo.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=gh;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var _f=new Le,La=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(t,e=!0,n=[]){return _h(t,this,n,e),n.sort(xf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_h(t[s],this,n,e);return n.sort(xf),n}};function xf(i,t){return i.distance-t.distance}function _h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_h(r[a],t,e,!0)}}var Ar=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nu=class nu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};nu.prototype.isMatrix2=!0;var xh=nu;var Da=class extends ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Jh(i,t,e,n){let s=s0(n);switch(e){case Oh:return i*t;case wl:return i*t/s.components*s.byteLength;case El:return i*t/s.components*s.byteLength;case ds:return i*t*2/s.components*s.byteLength;case Rl:return i*t*2/s.components*s.byteLength;case Bh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case Cl:return i*t*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Ul:case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Ga:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Va:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(i){switch(i){case Hn:case Dh:return{byteLength:1,components:1};case Rr:case Nh:case mi:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case pi:case Sl:case En:return{byteLength:4,components:1};case Uh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Id(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function c0(i){let t=new WeakMap;function e(l,h){let f=l.array,c=l.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,f,c),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,f){let c=h.array,u=h.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,c);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(f,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,h),f.version=l.version}}return{get:r,remove:a,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eg=`#ifdef USE_ANISOTROPY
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform float backgroundBlurriness;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,x1=`#define DISTANCE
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#include <common>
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
}`,T1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,P1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,F1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,z1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:f0,alphamap_pars_fragment:d0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:_0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:M0,bsdfs:b0,iridescence_fragment:S0,bumpmap_pars_fragment:T0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:L0,common:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:G0,envmap_common_pars_fragment:V0,envmap_pars_fragment:H0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:eg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:j0,fog_pars_fragment:$0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:_g,map_particle_fragment:xg,map_particle_pars_fragment:vg,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:bg,morphcolor_vertex:Sg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:kg,dithering_fragment:Gg,dithering_pars_fragment:Vg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:jg,skinbase_vertex:$g,skinning_pars_vertex:Zg,skinning_vertex:Jg,skinnormal_vertex:Kg,specularmap_fragment:Qg,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:a1,uv_vertex:o1,worldpos_vertex:l1,background_vert:c1,background_frag:h1,backgroundCube_vert:u1,backgroundCube_frag:f1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distance_vert:_1,distance_frag:x1,equirect_vert:v1,equirect_frag:y1,linedashed_vert:M1,linedashed_frag:b1,meshbasic_vert:S1,meshbasic_frag:T1,meshlambert_vert:A1,meshlambert_frag:w1,meshmatcap_vert:E1,meshmatcap_frag:R1,meshnormal_vert:C1,meshnormal_frag:P1,meshphong_vert:I1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:N1,meshtoon_vert:U1,meshtoon_frag:F1,points_vert:O1,points_frag:B1,shadow_vert:z1,shadow_frag:k1,sprite_vert:G1,sprite_frag:V1},Ya=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ve(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Is});r.uniforms.tEquirect.value=e;let a=new se(s,r),o=e.minFilter;return e.minFilter===Ds&&(e.minFilter=zn),new Tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new se(new Ve(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ji||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hc(i,t,e){return new Ya(i,{minFilter:Ds,generateMipmaps:t,type:mi,colorSpace:na,depthBuffer:e})}function Ir(i,t,e){return new ii({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:dn,blending:Is,depthTest:!1,depthWrite:!1})}function hd(i){return Ir(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ud(i){return Ir(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var H1=256,fd=256,W1=512,ru=class{constructor(t){this._cubeMapGenerator=new cc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wa(6/r),16),H1),o=Math.min(2*a,fd),l=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hc(a,!1,!1),n.texture.minFilter=zn);let c=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X1());let u=this._blurMaterial.uniforms;return u.envMap.value=c.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(c.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wa(s),fd),W1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function X1(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Oi={basic:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Nn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Nn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Nn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Nn([kt.points,kt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Nn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Nn([kt.common,kt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Nn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Nn([kt.sprite,kt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Nn([kt.common,kt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Nn([kt.lights,kt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Oi.physical={uniforms:Nn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var oc={r:0,b:0,g:0},q1=new Le,Ld=new fe;Ld.set(-1,0,0,0,1,0,0,0,1);function Y1(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,h,f=null,c=0,u=null,d=new WeakMap,p=null;function x(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ji||_===fs||_===Ua||_===Fa)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=t.get(M)}return M}function m(b){let M=b.background,_=d.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(b,_));let w=b.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new ru(i)),_.renderTarget=p.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function g(b){let M=!1,_=x(b);_===null?A(a,o):_&&_.isColor&&(A(_,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(b,M){let _=x(M);_&&_.isCubeTexture?(h===void 0&&(h=new se(new Ve(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Os(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ld),h.material.toneMapped=Ee.getTransfer(_.colorSpace)!==ze,(f!==_||c!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,c=_.version,u=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new se(new Vn(2,2),new ii({name:"BackgroundMaterial",uniforms:Os(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||c!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,c=_.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function A(b,M){b.getRGB(oc,jh(i)),e.buffers.color.setClear(oc.r,oc.g,oc.b,M,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,A(a,o)},render:g,addToRenderList:y,dispose:T}}function j1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,F,R,P,U){let Z=!1,z=c(B,P,R,F);r!==z&&(r=z,h(r.object)),Z=d(B,P,R,U),Z&&p(B,P,R,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,T(B,F,R,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function h(B){return i.bindVertexArray(B)}function f(B){return i.deleteVertexArray(B)}function c(B,F,R,P){let U=P.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let z=B.isInstancedMesh===!0?B.id:0,V=Z[z];V===void 0&&(V={},Z[z]=V);let Y=V[R.id];Y===void 0&&(Y={},V[R.id]=Y);let tt=Y[U];return tt===void 0&&(tt=u(l()),Y[U]=tt),tt}function u(B){let F=[],R=[],P=[];for(let U=0;U<e;U++)F[U]=0,R[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:R,attributeDivisors:P,object:B,attributes:{},index:null}}function d(B,F,R,P){let U=r.attributes,Z=F.attributes,z=0,V=R.getAttributes();for(let Y in V)if(V[Y].location>=0){let rt=U[Y],ot=Z[Y];if(ot===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(ot=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(ot=B.instanceColor)),rt===void 0||rt.attribute!==ot||ot&&rt.data!==ot.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(B,F,R,P){let U={},Z=F.attributes,z=0,V=R.getAttributes();for(let Y in V)if(V[Y].location>=0){let rt=Z[Y];rt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor));let ot={};ot.attribute=rt,rt&&rt.data&&(ot.data=rt.data),U[Y]=ot,z++}r.attributes=U,r.attributesNum=z,r.index=P}function x(){let B=r.newAttributes;for(let F=0,R=B.length;F<R;F++)B[F]=0}function m(B){g(B,0)}function g(B,F){let R=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;R[B]=1,P[B]===0&&(i.enableVertexAttribArray(B),P[B]=1),U[B]!==F&&(i.vertexAttribDivisor(B,F),U[B]=F)}function y(){let B=r.newAttributes,F=r.enabledAttributes;for(let R=0,P=F.length;R<P;R++)F[R]!==B[R]&&(i.disableVertexAttribArray(R),F[R]=0)}function A(B,F,R,P,U,Z,z){z===!0?i.vertexAttribIPointer(B,F,R,U,Z):i.vertexAttribPointer(B,F,R,P,U,Z)}function T(B,F,R,P){x();let U=P.attributes,Z=R.getAttributes(),z=F.defaultAttributeValues;for(let V in Z){let Y=Z[V];if(Y.location>=0){let tt=U[V];if(tt===void 0&&(V==="instanceMatrix"&&B.instanceMatrix&&(tt=B.instanceMatrix),V==="instanceColor"&&B.instanceColor&&(tt=B.instanceColor)),tt!==void 0){let rt=tt.normalized,ot=tt.itemSize,bt=t.get(tt);if(bt===void 0)continue;let ct=bt.buffer,_t=bt.type,Ct=bt.bytesPerElement,Dt=_t===i.INT||_t===i.UNSIGNED_INT||tt.gpuType===Sl;if(tt.isInterleavedBufferAttribute){let wt=tt.data,Gt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,re=tt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let xt=0;xt<Y.locationSize;xt++)g(Y.location+xt,wt.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let xt=0;xt<Y.locationSize;xt++)m(Y.location+xt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let xt=0;xt<Y.locationSize;xt++)A(Y.location+xt,ot/Y.locationSize,_t,rt,Gt*Ct,(re+ot/Y.locationSize*xt)*Ct,Dt)}else{if(tt.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)g(Y.location+wt,tt.meshPerAttribute);B.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let wt=0;wt<Y.locationSize;wt++)A(Y.location+wt,ot/Y.locationSize,_t,rt,ot*Ct,ot/Y.locationSize*wt*Ct,Dt)}}else if(z!==void 0){let rt=z[V];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(Y.location,rt);break;case 3:i.vertexAttrib3fv(Y.location,rt);break;case 4:i.vertexAttrib4fv(Y.location,rt);break;default:i.vertexAttrib1fv(Y.location,rt)}}}}y()}function b(){I();for(let B in n){let F=n[B];for(let R in F){let P=F[R];for(let U in P){let Z=P[U];for(let z in Z)f(Z[z].object),delete Z[z];delete P[U]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let F=n[B.id];for(let R in F){let P=F[R];for(let U in P){let Z=P[U];for(let z in Z)f(Z[z].object),delete Z[z];delete P[U]}}delete n[B.id]}function _(B){for(let F in n){let R=n[F];for(let P in R){let U=R[P];if(U[B.id]===void 0)continue;let Z=U[B.id];for(let z in Z)f(Z[z].object),delete Z[z];delete U[B.id]}}}function w(B){for(let F in n){let R=n[F],P=B.isInstancedMesh===!0?B.id:0,U=R[P];if(U!==void 0){for(let Z in U){let z=U[Z];for(let V in z)f(z[V].object),delete z[V];delete U[Z]}delete R[P],Object.keys(R).length===0&&delete n[F]}}}function I(){C(),a=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function $1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let d=0;d<f;d++)u+=h[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==En&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(oe("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:T,maxSamples:b,samples:M}}function J1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Yn,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||n!==0||s;return s=u,n=c.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){e=f(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,x=c.clipIntersection,m=c.clipShadows,g=i.get(c);if(!s||p===null||p.length===0||r&&!m)r?f(null):h();else{let y=r?0:n,A=y*4,T=g.clippingState||null;l.value=T,T=f(p,u,A,d);for(let b=0;b!==A;++b)T[b]=e[b];g.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(c,u,d,p){let x=c!==null?c.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,T=d;A!==x;++A,T+=4)a.copy(c[A]).applyMatrix4(y,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var dd=256,K1=3,Q1=20,Dd=256,Nd=16,t_=3,e_=new et,n_=new ne,Pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=e_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(n_));let m=new Tr(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=c,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dd,Wa(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===fs?this._setSize(t.image.length===0?dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=hc(t,!1,!1),n=Math.log2(t)-K1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=i_(),this._integrationMaterial=s_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-t_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=r_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function i_(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dd}u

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
	`)}function s_(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nd}},`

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
	`)}function r_(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q1}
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
	`)}function a_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ua||d===Fa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Ya(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",h),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ua||d===Fa,x=d===ji||d===fs;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Pr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Pr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,d){return d===Ua?u.mapping=ji:d===Fa&&(u.mapping=fs),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function o_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function l_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function c(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,A=m.count>=65535?xr:_r,T=new A(Math.ceil(y/3)*6,1),b=T.array;if(x!==null){let _=x.array;g=x.version;for(let w=0,I=0;w<y;w+=3){let C=_[w+0],B=_[w+1],F=_[w+2];b[I++]=C,b[I++]=B,b[I++]=B,b[I++]=F,b[I++]=F,b[I++]=C}}else{g=m.version;for(let _=0,w=0;_<y;_+=3){let I=_+0,C=_+1,B=_+2;b[w++]=I,b[w++]=C,b[w++]=C,b[w++]=B,b[w++]=B,b[w++]=I}}T.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,T)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&c(p)}else c(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:h,update:f,getWireframeAttribute:u,dispose:d}}function c_(i,t,e){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,u){i.drawElements(n,u,r,c*a),e.update(u,n,1)}function h(c,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,c*a,d),e.update(u,n,d))}function f(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,c,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function h_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u_(i,t,e){let n=new WeakMap,s=new We;function r(a,o,l){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==c){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let T=o.attributes.position.count*A,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let M=new Float32Array(T*b*4*c),_=new aa(M,T,b,c);_.type=En,_.needsUpdate=!0;let w=A*4;for(let C=0;C<c;C++){let B=m[C],F=g[C],R=y[C],P=T*b*4*C;for(let U=0;U<B.count;U++){let Z=U*w;d===!0&&(s.fromBufferAttribute(B,U),M[P+Z+0]=s.x,M[P+Z+1]=s.y,M[P+Z+2]=s.z,M[P+Z+3]=0),p===!0&&(s.fromBufferAttribute(F,U),M[P+Z+4]=s.x,M[P+Z+5]=s.y,M[P+Z+6]=s.z,M[P+Z+7]=0),x===!0&&(s.fromBufferAttribute(R,U),M[P+Z+8]=s.x,M[P+Z+9]=s.y,M[P+Z+10]=s.z,M[P+Z+11]=R.itemSize===4?s.w:1)}}u={count:c,texture:_,size:new Nt(T,b)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function f_(i,t,e,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,c=h.geometry,u=t.get(h,c);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var d_={[Ah]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Rh]:"ACES_FILMIC_TONE_MAPPING",[Ph]:"AGX_TONE_MAPPING",[Na]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function p_(i,t,e,n,s,r){let a=new jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,f=new Ge;f.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new pe([0,2,0,0,2,0],2));let c=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new se(f,c),d=new Ca(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,A=[],T=!1,b=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<A.length;w++){let I=A[w];I.setSize&&I.setSize(M,_)}},this.setEffects=function(M){A=M,T=A.length>0&&A[0].isRenderPass===!0;let _=a.width,w=a.height;A.length>0&&o===null&&(o=new jn(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new jn(_,w,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new Yi(_,w),r===!0&&(h.format=Ui,h.type=Ns)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<A.length;C++){let B=A[C];B.setSize&&B.setSize(_,w),I&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(M,_){if(m||M.toneMapping===Ni&&A.length===0)return!1;if(y=_,_!==null){let w=_.width,I=_.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return T===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Ni,!0},this.hasRenderPass=function(){return T},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),w=(_-b)/1e3;b=_;let I=a,C=o;for(let B=0;B<A.length;B++){let F=A[B];F.enabled!==!1&&(F.render(M,C,I,w),F.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,c.defines={},Ee.getTransfer(p)===ze&&(c.defines.SRGB_TRANSFER="");let B=d_[x];B&&(c.defines[B]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(y),M.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),c.dispose()}}var Ud=new wn,Fd=new Yi(1,1),Od=new ha(1),Bd=new aa,zd=new Ko,kd=new ca,pd=[],md=[],gd=new Float32Array(16),_d=new Float32Array(9),xd=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pd[s];if(r===void 0&&(r=new Float32Array(s),pd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fc(i,t){let e=md[t];e===void 0&&(e=new Int32Array(t),md[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),mn(e,n)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),mn(e,n)}}function M_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;gd.set(n),i.uniformMatrix4fv(this.addr,!1,gd),mn(e,n)}}function b_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function dc(i){return i.version===0&&(i.compareFunction=Gh,i.needsUpdate=!0),i}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=dc(Fd):r=Ud,e.setTexture2D(t||r,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zd,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=dc(Od):r=kd,e.setTextureCube(t||r,s)}function D_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bd,s)}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return __;case 35666:return x_;case 35674:return v_;case 35675:return y_;case 35676:return M_;case 5124:case 35670:return b_;case 35667:case 35671:return S_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return w_;case 36294:return E_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return L_;case 36289:case 36303:case 36311:case 36292:return D_}}function U_(i,t){i.uniform1fv(this.addr,t)}function F_(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function O_(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function B_(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function z_(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k_(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G_(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function V_(i,t){i.uniform1iv(this.addr,t)}function H_(i,t){i.uniform2iv(this.addr,t)}function W_(i,t){i.uniform3iv(this.addr,t)}function X_(i,t){i.uniform4iv(this.addr,t)}function q_(i,t){i.uniform1uiv(this.addr,t)}function Y_(i,t){i.uniform2uiv(this.addr,t)}function j_(i,t){i.uniform3uiv(this.addr,t)}function $_(i,t){i.uniform4uiv(this.addr,t)}function Z_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=dc(Fd):a=Ud;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zd,r[a])}function K_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=dc(Od):a=kd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Q_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bd,r[a])}function tx(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return H_;case 35668:case 35672:return W_;case 35669:case 35673:return X_;case 5125:return q_;case 36294:return Y_;case 36295:return j_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Q_}}var au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N_(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;function vd(i,t){i.seq.push(t),i.map[t.id]=t}function ex(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),a=iu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){vd(e,h===void 0?new au(o,i,t):new ou(o,i,t));break}else{let c=e.map[o];c===void 0&&(c=new lu(o),vd(e,c)),e=c}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ex(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function yd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nx=37297,ix=0;function sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Md=new fe;function rx(i){Ee._getMatrix(Md,Ee.workingColorSpace,i);let t=`mat3( ${Md.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sx(i.getShaderSource(t),o)}else return r}function ax(i,t){let e=rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ox={[Ah]:"Linear",[wh]:"Reinhard",[Eh]:"Cineon",[Rh]:"ACESFilmic",[Ph]:"AgX",[Na]:"Neutral",[Ch]:"Custom"};function lx(i,t){let e=ox[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lc=new et;function cx(){Ee.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),t=lc.y.toFixed(4),e=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qa(i){return i!==""}function Sd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(dx,px)}function px(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _x={[Ps]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function xx(i){return _x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vx={[fs]:"ENVMAP_MODE_REFRACTION"};function yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function Sx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=yx(e),c=bx(e),u=hx(e),d=ux(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qa).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qa).join(`
`),m.length>0&&(m+=`
`)):(x=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),m=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?ye.tonemapping_pars_fragment:"",e.toneMapping!==Ni?lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),a=cu(a),a=Sd(a,e),a=Td(a,e),o=cu(o),o=Sd(o,e),o=Td(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,A=g+m+o,T=yd(s,s.VERTEX_SHADER,y),b=yd(s,s.FRAGMENT_SHADER,A);s.attachShader(p,T),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(C){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(T)||"",R=s.getShaderInfoLog(b)||"",P=B.trim(),U=F.trim(),Z=R.trim(),z=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,b);else{let Y=bd(s,T,"vertex"),tt=bd(s,b,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+Y+`
`+tt)}else P!==""?oe("WebGLProgram: Program Info Log:",P):(U===""||Z==="")&&(V=!1);V&&(C.diagnostics={runnable:z,programLog:P,vertexShader:{log:U,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(T),s.deleteShader(b),_=new Cr(s,p),w=fx(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,nx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=b,this}var Tx=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uu(t),e.set(t,n)),n}},uu=class{constructor(t){this.id=Tx++,this.code=t,this.usedTimes=0}};function Ax(i){return i===ds||i===Ga||i===Va}function wx(i,t,e,n,s,r){let a=new pr,o=new hu,l=new Set,h=[],f=new Map,c=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,I,C,B,F){let R=C.fog,P=B.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||U,Z),V=u[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&oe("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,rt=tt!==void 0?tt.length:0,ot=0;P.morphAttributes.position!==void 0&&(ot=1),P.morphAttributes.normal!==void 0&&(ot=2),P.morphAttributes.color!==void 0&&(ot=3);let bt,ct,_t,Ct;if(V){let lt=Oi[V];bt=lt.vertexShader,ct=lt.fragmentShader}else{bt=_.vertexShader,ct=_.fragmentShader;let lt=o.getVertexShaderStage(_),mt=o.getFragmentShaderStage(_);o.update(_,lt,mt),_t=lt.id,Ct=mt.id}let Dt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,re=B.isBatchedMesh===!0,xt=!!_.map,jt=!!_.matcap,ae=!!z,$t=ae&&z.isPMREMTexture===!0,_e=!!_.aoMap,he=!!_.lightMap,Be=!!_.bumpMap&&_.wireframe===!1,Wt=!!_.normalMap,Ye=!!_.displacementMap,xe=!!_.emissiveMap,je=!!_.metalnessMap,be=!!_.roughnessMap,Ne=_.anisotropy>0,it=_.clearcoat>0,Te=_.diffuseRoughness>0,me=_.dispersion>0,ue=_.retroreflectivity>0,N=_.iridescence>0,D=_.sheen>0,$=_.transmission>0,q=Ne&&!!_.anisotropyMap,S=it&&!!_.clearcoatMap,v=it&&!!_.clearcoatNormalMap,L=it&&!!_.clearcoatRoughnessMap,G=Te&&!!_.diffuseRoughnessMap,O=N&&!!_.iridescenceMap,X=N&&!!_.iridescenceThicknessMap,Q=D&&!!_.sheenColorMap,J=D&&!!_.sheenRoughnessMap,nt=!!_.specularMap,ft=!!_.specularColorMap,yt=!!_.specularIntensityMap,k=$&&!!_.transmissionMap,ut=$&&!!_.thicknessMap,St=!!_.gradientMap,Pt=!!_.alphaMap,Ut=_.alphaTest>0,It=!!_.alphaHash,Qt=!!_.extensions,Tt=Ni;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let H=$t?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,K={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:bt,fragmentShader:ct,defines:_.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:re,batchingColor:re&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:xt,matcap:jt,envMap:ae,envMapMode:ae&&z.mapping,envMapPMREM:$t,envMapMaxLod:$t?H.length-1:null,envMapSize:$t?H[0].width:null,aoMap:_e,lightMap:he,bumpMap:Be,normalMap:Wt,displacementMap:Ye,emissiveMap:xe,normalMapObjectSpace:Wt&&_.normalMapType===Wf,normalMapTangentSpace:Wt&&_.normalMapType===Ha,packedNormalMap:Wt&&_.normalMapType===Ha&&Ax(_.normalMap.format),metalnessMap:je,roughnessMap:be,anisotropy:Ne,anisotropyMap:q,clearcoat:it,clearcoatMap:S,clearcoatNormalMap:v,clearcoatRoughnessMap:L,diffuseRoughness:Te,diffuseRoughnessMap:G,dispersion:me,retroreflection:ue,iridescence:N,iridescenceMap:O,iridescenceThicknessMap:X,sheen:D,sheenColorMap:Q,sheenRoughnessMap:J,specularMap:nt,specularColorMap:ft,specularIntensityMap:yt,transmission:$,transmissionMap:k,thicknessMap:ut,gradientMap:St,opaque:_.transparent===!1&&_.blending===Er&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:Ut,alphaHash:It,combine:_.combine,mapUv:xt&&d(_.map.channel),aoMapUv:_e&&d(_.aoMap.channel),lightMapUv:he&&d(_.lightMap.channel),bumpMapUv:Be&&d(_.bumpMap.channel),normalMapUv:Wt&&d(_.normalMap.channel),displacementMapUv:Ye&&d(_.displacementMap.channel),emissiveMapUv:xe&&d(_.emissiveMap.channel),metalnessMapUv:je&&d(_.metalnessMap.channel),roughnessMapUv:be&&d(_.roughnessMap.channel),anisotropyMapUv:q&&d(_.anisotropyMap.channel),clearcoatMapUv:S&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:G&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:O&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:X&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:ft&&d(_.specularColorMap.channel),specularIntensityMapUv:yt&&d(_.specularIntensityMap.channel),transmissionMapUv:k&&d(_.transmissionMap.channel),thicknessMapUv:ut&&d(_.thicknessMap.channel),alphaMapUv:Pt&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Wt||Ne),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!P.attributes.uv&&(xt||Pt),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Wt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:wt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ot,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(lt=>lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:xt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===ze,decodeVideoTextureEmissive:xe&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)w.push(I),w.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(w,_),g(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function g(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=u[_.type],I;if(w){let C=Oi[w];I=od.clone(C.uniforms)}else I=_.uniforms;return I}function A(_,w){let I=f.get(w);return I!==void 0?++I.usedTimes:(I=new Sx(i,w,_,s),h.push(I),f.set(w,I)),I}function T(_){if(--_.usedTimes===0){let w=h.indexOf(_);h[w]=h[h.length-1],h.pop(),f.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:M}}function Ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let A=o(u,d,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):e.push(A)}function h(u,d,p,x,m,g){let y=o(u,d,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function f(u,d){e.length>1&&e.sort(u||Rx),n.length>1&&n.sort(d||Ed),s.length>1&&s.sort(d||Ed)}function c(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:c,sort:f}}function Cx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rd,i.set(n,[a])):s>=r.length?(a=new Rd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new ne};break;case"SpotLight":e={position:new et,direction:new et,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function Ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lx=0;function Dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nx(i){let t=new Px,e=Ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new et,r=new Le,a=new Le;function o(h){let f=0,c=0,u=0,d=0,p=0,x=0,m=0,g=0,y=0,A=0,T=0,b=0,M=0,_=0,w=0,I=0;h.sort(Dx);for(let B=0,F=h.length;B<F;B++){let R=h[B],P=R.color,U=R.intensity,Z=R.distance,z=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ds?z=R.shadow.map.texture:z=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=P.r*U,c+=P.g*U,u+=P.b*U;else if(R.isSunLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,tt=e.get(R);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=z;let rt=Y.getViewportCount();for(let ot=0;ot<rt;ot++)n.sunShadowMatrix[x+ot]=Y.getMatrix(ot),n.sunShadowCascade[x+ot]=Y._cascadeData[ot];x+=rt,p++}n.sun[d]=V,d++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,tt=e.get(R);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=R.shadow.matrix,b++}n.directional[m]=V,m++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(P).multiplyScalar(U),V.distance=Z,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[y]=V;let Y=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Y.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[y]=Y.matrix,R.castShadow){let tt=e.get(R);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=z,_++}y++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(P).multiplyScalar(U),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[A]=V,A++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let Y=R.shadow,tt=e.get(R);tt.shadowIntensity=Y.intensity,tt.shadowBias=Y.bias,tt.shadowNormalBias=Y.normalBias,tt.shadowRadius=Y.radius,tt.shadowMapSize=Y.mapSize,tt.shadowCameraNear=Y.camera.near,tt.shadowCameraFar=Y.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=R.shadow.matrix,M++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(U),V.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[T]=V,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=c,n.ambient[2]=u;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==A||C.hemiLength!==T||C.numSunShadows!==p||C.numDirectionalShadows!==b||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=A,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=A,C.hemiLength=T,C.numSunShadows=p,C.numDirectionalShadows=b,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=w,n.version=Lx++)}function l(h,f){let c=0,u=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let y=0,A=h.length;y<A;y++){let T=h[y];if(T.isSunLight){let b=n.sun[c];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),c++}else if(T.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(T.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(T.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(T.width*.5,0,0),b.halfHeight.set(0,T.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(T.matrixWorld),b.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(T.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Cd(i){let t=new Nx(i),e=[],n=[],s=[];function r(c){f.camera=c,e.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):e.push(c)}function o(c){n.push(c)}function l(){t.setup(e),s.sort((c,u)=>c.priority-u.priority||c.id-u.id)}function h(c){t.setupView(e,c)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Ux(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cd(i),t.set(s,[o])):r>=a.length?(o=new Cd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`,Bx=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],zx=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],Pd=new Le,Xa=new et,su=new et;function kx(i,t,e){let n=new Di,s=new Nt,r=new Nt,a=new We,o=new ol,l=new ll,h={},f=e.maxTextureSize,c={[us]:dn,[dn]:us,[qe]:qe},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ge;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ps;let g=this.type;this.render=function(M,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Mf&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ps);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Is),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=M.length;P<U;P++){let Z=M[P],z=Z.shadow;if(z===void 0){oe("WebGLShadowMap:",Z,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let V=z.getFrameExtents();s.multiply(V),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/V.y),s.y=r.y*V.y,z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||R===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===wr){if(Z.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new jn(s.x,s.y,{format:ds,type:mi,minFilter:zn,magFilter:zn,generateMipmaps:!1}),z.map.texture.name=Z.name+".shadowMap",z.map.depthTexture=new Yi(s.x,s.y,En),z.map.depthTexture.name=Z.name+".shadowMapDepth",z.map.depthTexture.format=Ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn}else Z.isPointLight?(z.map=new Ya(s.x),z.map.depthTexture=new ha(s.x,pi)):(z.map=new jn(s.x,s.y),z.map.depthTexture=new Yi(s.x,s.y,pi)),z.map.depthTexture.name=Z.name+".shadowMap",z.map.depthTexture.format=Ei,this.type===Ps?(z.map.depthTexture.compareFunction=Y?kh:zh,z.map.depthTexture.minFilter=zn,z.map.depthTexture.magFilter=zn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=rn,z.map.depthTexture.magFilter=rn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Z.isPointLight!==!0&&z.updateMatrices(Z,w);let rt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let ot=0;ot<tt;ot++){let bt=z.getCamera(ot);if(Z.isPointLight){let ct=z.camera,_t=z.matrix,Ct=Z.distance||ct.far;Ct!==ct.far&&(ct.far=Ct,ct.updateProjectionMatrix()),Xa.setFromMatrixPosition(Z.matrixWorld),ct.position.copy(Xa),su.copy(ct.position),su.add(Bx[ot]),ct.up.copy(zx[ot]),ct.lookAt(su),ct.updateMatrixWorld(),_t.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Pd.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Pd,ct.coordinateSystem,ct.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(z.map),i.clear());let ct=z.getViewport(ot);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),F.viewport(a)}n=z.getFrustum(ot),T(_,w,bt,Z,rt,this.type)}z.isPointLightShadow!==!0&&this.type===wr&&y(z,w),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,B)};function y(M,_){let w=t.update(x);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new jn(s.x,s.y,{format:ds,type:mi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,w,u,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,w,d,x,null)}function A(M,_,w,I){let C=null,B=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)C=B;else if(C=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=C.uuid,R=_.uuid,P=h[F];P===void 0&&(P={},h[F]=P);let U=P[R];U===void 0&&(U=C.clone(),P[R]=U,_.addEventListener("dispose",b)),C=U}if(C.visible=_.visible,C.wireframe=_.wireframe,I===wr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:c[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=i.properties.get(C);F.light=w}return C}function T(M,_,w,I,C,B){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===wr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let P=t.update(M),U=M.material;if(Array.isArray(U)){let Z=P.groups;for(let z=0,V=Z.length;z<V;z++){let Y=Z[z],tt=U[Y.materialIndex];if(tt&&tt.visible){let rt=A(M,tt,I,B);M.onBeforeShadow(i,M,_,w,P,rt,Y),i.renderBufferDirect(w,null,P,rt,M,Y),M.onAfterShadow(i,M,_,w,P,rt,Y)}}}else if(U.visible){let Z=A(M,U,I,B);M.onBeforeShadow(i,M,_,w,P,Z,null),i.renderBufferDirect(w,null,P,Z,M,null),M.onAfterShadow(i,M,_,w,P,Z,null)}}let R=M.children;for(let P=0,U=R.length;P<U;P++)T(R[P],_,w,I,C,B)}function b(M){M.target.removeEventListener("dispose",b);for(let w in h){let I=h[w],C=M.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Gx(i,t){function e(){let k=!1,ut=new We,St=null,Pt=new We(0,0,0,0);return{setMask:function(Ut){St!==Ut&&!k&&(i.colorMask(Ut,Ut,Ut,Ut),St=Ut)},setLocked:function(Ut){k=Ut},setClear:function(Ut,It,Qt,Tt,H){H===!0&&(Ut*=Tt,It*=Tt,Qt*=Tt),ut.set(Ut,It,Qt,Tt),Pt.equals(ut)===!1&&(i.clearColor(Ut,It,Qt,Tt),Pt.copy(ut))},reset:function(){k=!1,St=null,Pt.set(-1,0,0,0)}}}function n(){let k=!1,ut=!1,St=null,Pt=null,Ut=null;return{setReversed:function(It){if(ut!==It){let Qt=t.get("EXT_clip_control");It?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ut=It;let Tt=Ut;Ut=null,this.setClear(Tt)}},getReversed:function(){return ut},setTest:function(It){It?wt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(It){St!==It&&!k&&(i.depthMask(It),St=It)},setFunc:function(It){if(ut&&(It=td[It]),Pt!==It){switch(It){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=It}},setLocked:function(It){k=It},setClear:function(It){Ut!==It&&(Ut=It,ut&&(It=1-It),i.clearDepth(It))},reset:function(){k=!1,St=null,Pt=null,Ut=null,ut=!1}}}function s(){let k=!1,ut=null,St=null,Pt=null,Ut=null,It=null,Qt=null,Tt=null,H=null;return{setTest:function(K){k||(K?wt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(K){ut!==K&&!k&&(i.stencilMask(K),ut=K)},setFunc:function(K,lt,mt){(St!==K||Pt!==lt||Ut!==mt)&&(i.stencilFunc(K,lt,mt),St=K,Pt=lt,Ut=mt)},setOp:function(K,lt,mt){(It!==K||Qt!==lt||Tt!==mt)&&(i.stencilOp(K,lt,mt),It=K,Qt=lt,Tt=mt)},setLocked:function(K){k=K},setClear:function(K){H!==K&&(i.clearStencil(K),H=K)},reset:function(){k=!1,ut=null,St=null,Pt=null,Ut=null,It=null,Qt=null,Tt=null,H=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,f={},c={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,A=null,T=null,b=null,M=null,_=null,w=new ne(0,0,0),I=0,C=!1,B=null,F=null,R=null,P=null,U=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=V>=1):Y.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=V>=2);let tt=null,rt={},ot=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),ct=new We().fromArray(ot),_t=new We().fromArray(bt);function Ct(k,ut,St,Pt){let Ut=new Uint8Array(4),It=i.createTexture();i.bindTexture(k,It),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<St;Qt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(ut+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return It}let Dt={};Dt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(cr),Wt(!1),Ye(vh),wt(i.CULL_FACE),he(Is);function wt(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function Gt(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function re(k,ut){return k===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ut&&u[i.READ_FRAMEBUFFER]===ut?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ut),u[i.DRAW_FRAMEBUFFER]=ut,u[i.READ_FRAMEBUFFER]=ut,!0):u[k]===ut?!1:(i.bindFramebuffer(k,ut),u[k]=ut,!0)}function xt(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),u[k]||null}function jt(k,ut){let St=p,Pt=!1;if(k){St=d.get(ut),St===void 0&&(St=[],d.set(ut,St));let Ut=k.textures;if(St.length!==Ut.length||St[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Qt=Ut.length;It<Qt;It++)St[It]=i.COLOR_ATTACHMENT0+It;St.length=Ut.length,Pt=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(St)}function ae(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let $t={[Ls]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};$t[Af]=i.MIN,$t[wf]=i.MAX;let _e={[Ef]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[If]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[Th]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(k,ut,St,Pt,Ut,It,Qt,Tt,H,K){if(k===Is){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(wt(i.BLEND),m=!0),k!==bf){if(k!==g||K!==C){if((y!==Ls||b!==Ls)&&(i.blendEquation(i.FUNC_ADD),y=Ls,b=Ls),K)switch(k){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",k);break}else switch(k){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",k);break}A=null,T=null,M=null,_=null,w.set(0,0,0),I=0,g=k,C=K}return}Ut=Ut||ut,It=It||St,Qt=Qt||Pt,(ut!==y||Ut!==b)&&(i.blendEquationSeparate($t[ut],$t[Ut]),y=ut,b=Ut),(St!==A||Pt!==T||It!==M||Qt!==_)&&(i.blendFuncSeparate(_e[St],_e[Pt],_e[It],_e[Qt]),A=St,T=Pt,M=It,_=Qt),(Tt.equals(w)===!1||H!==I)&&(i.blendColor(Tt.r,Tt.g,Tt.b,H),w.copy(Tt),I=H),g=k,C=!1}function Be(k,ut){k.side===qe?Gt(i.CULL_FACE):wt(i.CULL_FACE);let St=k.side===dn;ut&&(St=!St),Wt(St),k.blending===Er&&k.transparent===!1?he(Is):he(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Pt=k.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),je(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(k){B!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),B=k)}function Ye(k){k!==vf?(wt(i.CULL_FACE),k!==F&&(k===vh?i.cullFace(i.BACK):k===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),F=k}function xe(k){k!==R&&(z&&i.lineWidth(k),R=k)}function je(k,ut,St){k?(wt(i.POLYGON_OFFSET_FILL),(P!==ut||U!==St)&&(P=ut,U=St,a.getReversed()&&(ut=-ut,St=-St),i.polygonOffset(ut,St))):Gt(i.POLYGON_OFFSET_FILL)}function be(k){k?wt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function Ne(k){k===void 0&&(k=i.TEXTURE0+Z-1),tt!==k&&(i.activeTexture(k),tt=k)}function it(k,ut,St){St===void 0&&(tt===null?St=i.TEXTURE0+Z-1:St=tt);let Pt=rt[St];Pt===void 0&&(Pt={type:void 0,texture:void 0},rt[St]=Pt),(Pt.type!==k||Pt.texture!==ut)&&(tt!==St&&(i.activeTexture(St),tt=St),i.bindTexture(k,ut||Dt[k]),Pt.type=k,Pt.texture=ut)}function Te(){let k=rt[tt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function N(){try{i.texSubImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function D(){try{i.texSubImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function q(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function S(){try{i.texStorage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function v(){try{i.texStorage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function L(){try{i.texImage2D(...arguments)}catch(k){ie("WebGLState:",k)}}function G(){try{i.texImage3D(...arguments)}catch(k){ie("WebGLState:",k)}}function O(k){return c[k]!==void 0?c[k]:i.getParameter(k)}function X(k,ut){c[k]!==ut&&(i.pixelStorei(k,ut),c[k]=ut)}function Q(k){ct.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ct.copy(k))}function J(k){_t.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),_t.copy(k))}function nt(k,ut){let St=h.get(ut);St===void 0&&(St=new WeakMap,h.set(ut,St));let Pt=St.get(k);Pt===void 0&&(Pt=i.getUniformBlockIndex(ut,k.name),i.uniformBlockBinding(ut,Pt,Pt),St.set(k,Pt))}function ft(k,ut,St){let Ut=h.get(ut).get(k);l[Ut]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,St),l[Ut]=St)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},c={},tt=null,rt={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,A=null,T=null,b=null,M=null,_=null,w=new ne(0,0,0),I=0,C=!1,B=null,F=null,R=null,P=null,U=null,ct.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Gt,bindFramebuffer:re,getBoundFramebuffer:xt,drawBuffers:jt,useProgram:ae,setBlending:he,setMaterial:Be,setFlipSided:Wt,setCullFace:Ye,setLineWidth:xe,setPolygonOffset:je,setScissorTest:be,activeTexture:Ne,bindTexture:it,unbindTexture:Te,compressedTexImage2D:me,compressedTexImage3D:ue,texImage2D:L,texImage3D:G,pixelStorei:X,getParameter:O,updateUBOMapping:nt,uniformBlockBinding:ft,texStorage2D:S,texStorage3D:v,texSubImage2D:N,texSubImage3D:D,compressedTexSubImage2D:$,compressedTexSubImage3D:q,scissor:Q,viewport:J,reset:yt}}function Vx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,f=new WeakMap,c=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(S=>p.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return m?new OffscreenCanvas(S,v):sa("canvas")}function y(S,v,L){let G=1,O=q(S);if((O.width>L||O.height>L)&&(G=L/Math.max(O.width,O.height)),G<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let X=Math.floor(G*O.width),Q=Math.floor(G*O.height);u===void 0&&(u=g(X,Q));let J=v?g(X,Q):u;return J.width=X,J.height=Q,J.getContext("2d").drawImage(S,0,0,X,Q),oe("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+X+"x"+Q+")."),J}else return"data"in S&&oe("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),S;return S}function A(S){return S.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function T(S){i.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(S,v,L,G,O,X=!1){if(S!==null){if(i[S]!==void 0)return i[S];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Q;G&&(Q=t.get("EXT_texture_norm16"),Q||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(L===i.FLOAT&&(J=i.R32F),L===i.HALF_FLOAT&&(J=i.R16F),L===i.UNSIGNED_BYTE&&(J=i.R8),L===i.UNSIGNED_SHORT&&Q&&(J=Q.R16_EXT),L===i.SHORT&&Q&&(J=Q.R16_SNORM_EXT)),v===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.R8UI),L===i.UNSIGNED_SHORT&&(J=i.R16UI),L===i.UNSIGNED_INT&&(J=i.R32UI),L===i.BYTE&&(J=i.R8I),L===i.SHORT&&(J=i.R16I),L===i.INT&&(J=i.R32I)),v===i.RG&&(L===i.FLOAT&&(J=i.RG32F),L===i.HALF_FLOAT&&(J=i.RG16F),L===i.UNSIGNED_BYTE&&(J=i.RG8),L===i.UNSIGNED_SHORT&&Q&&(J=Q.RG16_EXT),L===i.SHORT&&Q&&(J=Q.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.RG8UI),L===i.UNSIGNED_SHORT&&(J=i.RG16UI),L===i.UNSIGNED_INT&&(J=i.RG32UI),L===i.BYTE&&(J=i.RG8I),L===i.SHORT&&(J=i.RG16I),L===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.RGB8UI),L===i.UNSIGNED_SHORT&&(J=i.RGB16UI),L===i.UNSIGNED_INT&&(J=i.RGB32UI),L===i.BYTE&&(J=i.RGB8I),L===i.SHORT&&(J=i.RGB16I),L===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),L===i.UNSIGNED_INT&&(J=i.RGBA32UI),L===i.BYTE&&(J=i.RGBA8I),L===i.SHORT&&(J=i.RGBA16I),L===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(L===i.UNSIGNED_SHORT&&Q&&(J=Q.RGB16_EXT),L===i.SHORT&&Q&&(J=Q.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let nt=X?ia:Ee.getTransfer(O);L===i.FLOAT&&(J=i.RGBA32F),L===i.HALF_FLOAT&&(J=i.RGBA16F),L===i.UNSIGNED_BYTE&&(J=nt===ze?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&Q&&(J=Q.RGBA16_EXT),L===i.SHORT&&Q&&(J=Q.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(S,v){let L;return S?v===null||v===pi||v===Ns?L=i.DEPTH24_STENCIL8:v===En?L=i.DEPTH32F_STENCIL8:v===Rr&&(L=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===Ns?L=i.DEPTH_COMPONENT24:v===En?L=i.DEPTH_COMPONENT32F:v===Rr&&(L=i.DEPTH_COMPONENT16),L}function w(S,v){return A(S)===!0||S.isFramebufferTexture&&S.minFilter!==rn&&S.minFilter!==zn?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function I(S){let v=new WeakRef(S);n.get(S).__ref=v,p.add(v),x.register(S,v,v)}function C(S){let v=n.get(S).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function B(S){R(S.target)}function F(S){P(S.target)}function R(S){S.removeEventListener("dispose",B),C(S),Z(S),S.isVideoTexture&&f.delete(S),S.isHTMLTexture&&c.delete(S)}function P(S){S.removeEventListener("dispose",F),C(S),V(S)}function U(){for(let S of p){let v=S.deref();v!==void 0&&(v.isRenderTarget===!0?P(v):R(v))}p.clear(),c.clear()}function Z(S){let v=n.get(S);if(v.__webglInit===void 0)return;let L=S.source,G=d.get(L);if(G){let O=G[v.__cacheKey];O.usedTimes--,O.usedTimes===0&&z(S),Object.keys(G).length===0&&d.delete(L)}n.remove(S)}function z(S){let v=n.get(S);i.deleteTexture(v.__webglTexture);let L=S.source,G=d.get(L);delete G[v.__cacheKey],a.memory.textures--}function V(S){let v=n.get(S);v.__depthDisposeCallback&&v.__depthDisposeCallback();let L=S.depthTexture;if(L&&L.renderTarget===S&&R(L),S.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(v.__webglFramebuffer[O]))for(let X=0;X<v.__webglFramebuffer[O].length;X++)i.deleteFramebuffer(v.__webglFramebuffer[O][X]);else i.deleteFramebuffer(v.__webglFramebuffer[O]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[O])}else{if(Array.isArray(v.__webglFramebuffer))for(let O=0;O<v.__webglFramebuffer.length;O++)i.deleteFramebuffer(v.__webglFramebuffer[O]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let O=0;O<v.__webglColorRenderbuffer.length;O++)v.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[O]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=S.textures;for(let O=0,X=G.length;O<X;O++){let Q=n.get(G[O]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(G[O])}n.remove(S)}let Y=0;function tt(){Y=0}function rt(){return Y}function ot(S){Y=S}function bt(){let S=Y;return S>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,S}function ct(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.mipmapsAutoUpdate),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function _t(S,v){let L=n.get(S);if(S.isVideoTexture&&D(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&L.__version!==S.version){let G=S.image;if(G===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(L,S,v);return}}else S.isExternalTexture&&(L.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+v)}function Ct(S,v){let L=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){he(L,S,v);return}else S.isExternalTexture&&(L.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+v)}function Dt(S,v){let L=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&L.__version!==S.version){he(L,S,v);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+v)}function wt(S,v){let L=n.get(S);if(S.version>0&&L.__version!==S.version){Be(L,S,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+v)}let Gt={[wi]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},re={[rn]:i.NEAREST,[bl]:i.NEAREST_MIPMAP_NEAREST,[Lh]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Vf]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},xt={[qf]:i.NEVER,[Gh]:i.ALWAYS,[Yf]:i.LESS,[zh]:i.LEQUAL,[jf]:i.EQUAL,[kh]:i.GEQUAL,[$f]:i.GREATER,[Zf]:i.NOTEQUAL};function jt(S,v){let L=v.magFilter,G=v.minFilter;if(v.type===En&&v.format!==Ei&&v.format!==Ui&&t.has("OES_texture_float_linear")===!1&&((L!==rn||G!==rn&&G!==bl)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=rn,G=G!==rn&&G!==zn&&v.mipmaps.length>0?bl:rn),i.texParameteri(S,i.TEXTURE_WRAP_S,Gt[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Gt[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Gt[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,re[L]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,re[G]),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===rn||v.minFilter!==Lh&&v.minFilter!==Ds||v.type===En&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ae(S,v){let L=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",B),I(v));let G=v.source,O=d.get(G);O===void 0&&(O={},d.set(G,O));let X=ct(v);if(X!==S.__cacheKey){O[X]===void 0&&(O[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),O[X].usedTimes++;let Q=O[S.__cacheKey];Q!==void 0&&(O[S.__cacheKey].usedTimes--,Q.usedTimes===0&&z(v)),S.__cacheKey=X,S.__webglTexture=O[X].texture}return L}function $t(S,v,L){return Math.floor(Math.floor(S/L)/v)}function _e(S,v,L,G){let X=S.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,L,G,v.data);else{X.sort((yt,k)=>yt.start-k.start);let Q=0;for(let yt=1;yt<X.length;yt++){let k=X[Q],ut=X[yt],St=k.start+k.count,Pt=$t(ut.start,v.width,4),Ut=$t(k.start,v.width,4);ut.start<=St+1&&Pt===Ut&&$t(ut.start+ut.count-1,v.width,4)===Pt?k.count=Math.max(k.count,ut.start+ut.count-k.start):(++Q,X[Q]=ut)}X.length=Q+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let yt=0,k=X.length;yt<k;yt++){let ut=X[yt],St=Math.floor(ut.start/4),Pt=Math.ceil(ut.count/4),Ut=St%v.width,It=Math.floor(St/v.width),Qt=Pt,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Ut,It,Qt,Tt,L,G,v.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function he(S,v,L){let G=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(G=i.TEXTURE_3D);let O=ae(S,v),X=v.source;e.bindTexture(G,S.__webglTexture,i.TEXTURE0+L);let Q=n.get(X);if(X.version!==Q.__version||O===!0){if(e.activeTexture(i.TEXTURE0+L),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Tt=Ee.getPrimaries(Ee.workingColorSpace),H=v.colorSpace===$i?null:Ee.getPrimaries(v.colorSpace),K=v.colorSpace===$i||Tt===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let nt=y(v.image,!1,s.maxTextureSize);nt=$(v,nt);let ft=r.convert(v.format,v.colorSpace),yt=r.convert(v.type),k=M(v.internalFormat,ft,yt,v.normalized,v.colorSpace,v.isVideoTexture);jt(G,v);let ut,St=v.mipmaps,Pt=v.isVideoTexture!==!0,Ut=Q.__version===void 0||O===!0,It=X.dataReady,Qt=w(v,nt);if(v.isDepthTexture)k=_(v.format===Ui,v.type),Ut&&(Pt?e.texStorage2D(i.TEXTURE_2D,1,k,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,k,nt.width,nt.height,0,ft,yt,null));else if(v.isDataTexture)if(St.length>0){Pt&&Ut&&e.texStorage2D(i.TEXTURE_2D,Qt,k,St[0].width,St[0].height);for(let Tt=0,H=St.length;Tt<H;Tt++)ut=St[Tt],Pt?It&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ut.width,ut.height,ft,yt,ut.data):e.texImage2D(i.TEXTURE_2D,Tt,k,ut.width,ut.height,0,ft,yt,ut.data);v.generateMipmaps=!1}else Pt?(Ut&&e.texStorage2D(i.TEXTURE_2D,Qt,k,nt.width,nt.height),It&&_e(v,nt,ft,yt)):e.texImage2D(i.TEXTURE_2D,0,k,nt.width,nt.height,0,ft,yt,nt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Pt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,k,St[0].width,St[0].height,nt.depth);for(let Tt=0,H=St.length;Tt<H;Tt++)if(ut=St[Tt],v.format!==Jn)if(ft!==null)if(Pt){if(It)if(v.layerUpdates.size>0){let K=Jh(ut.width,ut.height,v.format,v.type);for(let lt of v.layerUpdates){let mt=ut.data.subarray(lt*K/ut.data.BYTES_PER_ELEMENT,(lt+1)*K/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,lt,ut.width,ut.height,1,ft,mt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ut.width,ut.height,nt.depth,ft,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,k,ut.width,ut.height,nt.depth,0,ut.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,ut.width,ut.height,nt.depth,ft,yt,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,k,ut.width,ut.height,nt.depth,0,ft,yt,ut.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Pt&&Ut&&e.texStorage2D(i.TEXTURE_2D,Qt,k,St[0].width,St[0].height);for(let Tt=0,H=St.length;Tt<H;Tt++)ut=St[Tt],v.format!==Jn?ft!==null?Pt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,k,ut.width,ut.height,0,ut.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?It&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ut.width,ut.height,ft,yt,ut.data):e.texImage2D(i.TEXTURE_2D,Tt,k,ut.width,ut.height,0,ft,yt,ut.data)}else if(v.isDataArrayTexture)if(Pt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,k,nt.width,nt.height,nt.depth),It)if(v.layerUpdates.size>0){let Tt=Jh(nt.width,nt.height,v.format,v.type);for(let H of v.layerUpdates){let K=nt.data.subarray(H*Tt/nt.data.BYTES_PER_ELEMENT,(H+1)*Tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,H,nt.width,nt.height,1,ft,yt,K)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,yt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,nt.width,nt.height,nt.depth,0,ft,yt,nt.data);else if(v.isData3DTexture)Pt?(Ut&&e.texStorage3D(i.TEXTURE_3D,Qt,k,nt.width,nt.height,nt.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,yt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,k,nt.width,nt.height,nt.depth,0,ft,yt,nt.data);else if(v.isFramebufferTexture){if(Ut)if(Pt)e.texStorage2D(i.TEXTURE_2D,Qt,k,nt.width,nt.height);else{let Tt=nt.width,H=nt.height;for(let K=0;K<Qt;K++)e.texImage2D(i.TEXTURE_2D,K,k,Tt,H,0,ft,yt,null),Tt>>=1,H>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Tt=i.canvas;if(Tt.getAttribute("content")!=="drawable"&&Tt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==Tt){Tt.appendChild(nt),c.add(v),Tt.onpaint=mt=>{let At=mt.changedElements;for(let Ot of c)At.includes(Ot.image)&&(Ot.needsUpdate=!0)},Tt.requestPaint();return}let H;try{H=Tt.getElementImageDefaultSize(nt)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;Tt.requestPaint();return}let K=Math.ceil(H.width),lt=Math.ceil(H.height);if(K===0||lt===0)return;(Ut||S.__width!==K||S.__height!==lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,K,lt,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=K,S.__height=lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:K,height:lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Pt&&Ut){let Tt=q(St[0]);e.texStorage2D(i.TEXTURE_2D,Qt,k,Tt.width,Tt.height)}for(let Tt=0,H=St.length;Tt<H;Tt++)ut=St[Tt],Pt?It&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,ft,yt,ut):e.texImage2D(i.TEXTURE_2D,Tt,k,ft,yt,ut);v.generateMipmaps=!1}else if(Pt){if(Ut){let Tt=q(nt);e.texStorage2D(i.TEXTURE_2D,Qt,k,Tt.width,Tt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,yt,nt)}else e.texImage2D(i.TEXTURE_2D,0,k,ft,yt,nt);A(v)&&v.mipmapsAutoUpdate===!0&&T(G),Q.__version=X.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Be(S,v,L){if(v.image.length!==6)return;let G=ae(S,v),O=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+L);let X=n.get(O);if(O.version!==X.__version||G===!0){e.activeTexture(i.TEXTURE0+L);let Q=Ee.getPrimaries(Ee.workingColorSpace),J=v.colorSpace===$i?null:Ee.getPrimaries(v.colorSpace),nt=v.colorSpace===$i||Q===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ft=v.isCompressedTexture||v.image[0].isCompressedTexture,yt=v.image[0]&&v.image[0].isDataTexture,k=[];for(let lt=0;lt<6;lt++)!ft&&!yt?k[lt]=y(v.image[lt],!0,s.maxCubemapSize):k[lt]=yt?v.image[lt].image:v.image[lt],k[lt]=$(v,k[lt]);let ut=k[0],St=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),Ut=M(v.internalFormat,St,Pt,v.normalized,v.colorSpace),It=v.isVideoTexture!==!0,Qt=X.__version===void 0||G===!0,Tt=O.dataReady,H=w(v,ut);jt(i.TEXTURE_CUBE_MAP,v);let K;if(v.isDepthTexture){if(Ut=_(v.format===Ui,v.type),Qt)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,ut.width,ut.height);else for(let lt=0;lt<6;lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ut,ut.width,ut.height,0,St,Pt,null)}else if(ft){It&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,H,Ut,ut.width,ut.height);for(let lt=0;lt<6;lt++){K=k[lt].mipmaps;for(let mt=0;mt<K.length;mt++){let At=K[mt];v.format!==Jn?St!==null?It?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,0,0,At.width,At.height,St,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,Ut,At.width,At.height,0,At.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,0,0,At.width,At.height,St,Pt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,Ut,At.width,At.height,0,St,Pt,At.data)}}}else{if(K=v.mipmaps,It&&Qt){K.length>0&&H++;let lt=q(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,H,Ut,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(yt){It?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,k[lt].width,k[lt].height,St,Pt,k[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ut,k[lt].width,k[lt].height,0,St,Pt,k[lt].data);for(let mt=0;mt<K.length;mt++){let Ot=K[mt].image[lt].image;It?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,0,0,Ot.width,Ot.height,St,Pt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,Ut,Ot.width,Ot.height,0,St,Pt,Ot.data)}}else{It?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,St,Pt,k[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ut,St,Pt,k[lt]);for(let mt=0;mt<K.length;mt++){let At=K[mt];It?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,0,0,St,Pt,At.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,Ut,St,Pt,At.image[lt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),X.__version=O.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Wt(S,v,L,G,O,X){let Q=r.convert(L.format,L.colorSpace),J=r.convert(L.type),nt=M(L.internalFormat,Q,J,L.normalized,L.colorSpace),ft=n.get(v),yt=n.get(L);if(yt.__renderTarget=v,!ft.__hasExternalTextures){let k=Math.max(1,v.width>>X),ut=Math.max(1,v.height>>X);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?e.texImage3D(O,X,nt,k,ut,v.depth,0,Q,J,null):e.texImage2D(O,X,nt,k,ut,0,Q,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),N(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,O,yt.__webglTexture,0,ue(v)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,O,yt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(S,v,L){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer){let G=v.depthTexture,O=G&&G.isDepthTexture?G.type:null,X=_(v.stencilBuffer,O),Q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;N(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(v),X,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(v),X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,S)}else{let G=v.textures;for(let O=0;O<G.length;O++){let X=G[O],Q=r.convert(X.format,X.colorSpace),J=r.convert(X.type),nt=M(X.internalFormat,Q,J,X.normalized,X.colorSpace);N(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(v),nt,v.width,v.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(v),nt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,nt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(S,v,L){let G=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(v.depthTexture);O.__renderTarget=v;let X=G?v.depthTexture.image[0]:v.depthTexture.image;(!O.__webglTexture||X.width!==v.width||X.height!==v.height)&&(X.width=v.width,X.height=v.height,v.depthTexture.needsUpdate=!0),G?wt(v.depthTexture,0):_t(v.depthTexture,0);let Q=O.__webglTexture,J=ue(v),nt=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ft=v.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ei)N(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,nt,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,nt,Q,0);else if(v.depthTexture.format===Ui)N(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,nt,Q,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ft,nt,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(S){let v=n.get(S),L=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){let G=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),G){let O=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,G.removeEventListener("dispose",O)};G.addEventListener("dispose",O),v.__depthDisposeCallback=O}v.__boundDepthTexture=G}if(S.depthTexture&&!v.__autoAllocateDepthBuffer)if(L)for(let G=0;G<6;G++)xe(v.__webglFramebuffer[G],S,G);else S.texture.mipmaps.length>0?xe(v.__webglFramebuffer[0],S,0):xe(v.__webglFramebuffer,S,0);else if(L){v.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[G]),v.__webglDepthbuffer[G]===void 0)v.__webglDepthbuffer[G]=i.createRenderbuffer(),Ye(v.__webglDepthbuffer[G],S,!1);else{let O=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ye(v.__webglDepthbuffer,S,!1);else{let O=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(S,v,L){let G=n.get(S);v!==void 0&&Wt(G.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&je(S)}function Ne(S){let v=S.texture,L=n.get(S),G=n.get(v);S.addEventListener("dispose",F),I(S);let O=S.textures,X=S.isWebGLCubeRenderTarget===!0,Q=O.length>1;if(Q||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=v.version,a.memory.textures++),X){L.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){L.__webglFramebuffer[J]=[];for(let nt=0;nt<v.mipmaps.length;nt++)L.__webglFramebuffer[J][nt]=i.createFramebuffer()}else L.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){L.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)L.__webglFramebuffer[J]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Q)for(let J=0,nt=O.length;J<nt;J++){let ft=n.get(O[J]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&N(S)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let J=0;J<O.length;J++){let nt=O[J];L.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[J]);let ft=r.convert(nt.format,nt.colorSpace),yt=r.convert(nt.type),k=M(nt.internalFormat,ft,yt,nt.normalized,nt.colorSpace,S.isXRRenderTarget===!0),ut=ue(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,k,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,L.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(L.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),jt(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Wt(L.__webglFramebuffer[J][nt],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,nt);else Wt(L.__webglFramebuffer[J],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);A(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Q){for(let J=0,nt=O.length;J<nt;J++){let ft=O[J],yt=n.get(ft),k=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(k=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,yt.__webglTexture),jt(k,ft),Wt(L.__webglFramebuffer,S,ft,i.COLOR_ATTACHMENT0+J,k,0),A(ft)&&T(k)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(J=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,G.__webglTexture),jt(J,v),v.mipmaps.length>0)for(let nt=0;nt<v.mipmaps.length;nt++)Wt(L.__webglFramebuffer[nt],S,v,i.COLOR_ATTACHMENT0,J,nt);else Wt(L.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,J,0);A(v)?T(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&je(S)}function it(S){let v=S.textures;for(let L=0,G=v.length;L<G;L++){let O=v[L];if(A(O)&&O.mipmapsAutoUpdate===!0){let X=b(S),Q=n.get(O).__webglTexture;e.bindTexture(X,Q),T(X),e.unbindTexture()}}}let Te=[];function me(S){if(S.samples>0){if(N(S)===!1){let v=S.textures,L=S.width,G=S.height,O=i.COLOR_BUFFER_BIT,X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(S),J=v.length>1;if(J)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let yt=n.get(v[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,L,G,0,0,L,G,O,i.NEAREST),l===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+ft),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&Te.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let yt=n.get(v[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let v=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ue(S){return Math.min(s.maxSamples,S.samples)}function N(S){let v=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function D(S){let v=a.render.frame;f.get(S)!==v&&(f.set(S,v),S.update())}function $(S,v){let L=S.colorSpace,G=S.format,O=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||L!==na&&L!==$i&&(Ee.getTransfer(L)===ze?(G!==Jn||O!==Hn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",L)),v}function q(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=bt,this.resetTextureUnits=tt,this.getTextureUnits=rt,this.setTextureUnits=ot,this.setTexture2D=_t,this.setTexture2DArray=Ct,this.setTexture3D=Dt,this.setTextureCube=wt,this.rebindTextures=be,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=N,this.dispose=U}function Hx(i,t){function e(n,s=$i){let r,a=Ee.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===Bh)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===za||n===ka)if(a===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===Ga||n===zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ga)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===jl||n===$l||n===Zl||n===Jl||n===Kl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$l)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Va||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new fu,g={},y=e.getContextAttributes(),A=null,T=null,b=[],M=[],_=new Nt,w=null,I=null,C=new Dn;C.viewport=new We;let B=new Dn;B.viewport=new We;let F=[C,B],R=new vl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let _t=b[ct];return _t===void 0&&(_t=new mr,b[ct]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(ct){let _t=b[ct];return _t===void 0&&(_t=new mr,b[ct]=_t),_t.getGripSpace()},this.getHand=function(ct){let _t=b[ct];return _t===void 0&&(_t=new mr,b[ct]=_t),_t.getHandSpace()};function Z(ct){let _t=M.indexOf(ct.inputSource);if(_t===-1)return;let Ct=b[_t];Ct!==void 0&&(Ct.update(ct.inputSource,ct.frame,h||a),Ct.dispatchEvent({type:ct.type,data:ct.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",V);for(let ct=0;ct<b.length;ct++){let _t=M[ct];_t!==null&&(M[ct]=null,b[ct].disconnect(_t))}P=null,U=null,m.reset();for(let ct in g)delete g[ct];if(t.setRenderTarget(A),d=null,u=null,c=null,s=null,T=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(_.width,_.height,!1),I!==null){let ct=I.camera;ct.fov=I.fov,ct.zoom=I.zoom,ct.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Dt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?Ui:Ei,Dt=y.stencil?Ns:pi);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};c=this.getBinding(),u=c.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new jn(u.textureWidth,u.textureHeight,{format:Jn,type:Hn,depthTexture:new Yi(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new jn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(ct){for(let _t=0;_t<ct.removed.length;_t++){let Ct=ct.removed[_t],Dt=M.indexOf(Ct);Dt>=0&&(M[Dt]=null,b[Dt].disconnect(Ct))}for(let _t=0;_t<ct.added.length;_t++){let Ct=ct.added[_t],Dt=M.indexOf(Ct);if(Dt===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=M.length){M.push(Ct),Dt=Gt;break}else if(M[Gt]===null){M[Gt]=Ct,Dt=Gt;break}if(Dt===-1)break}let wt=b[Dt];wt&&wt.connect(Ct)}}function Y(ct,_t){_t===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(_t.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let _t=ct.near,Ct=ct.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),R.near=B.near=C.near=_t,R.far=B.far=C.far=Ct,(P!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,U=R.far),R.layers.mask=ct.layers.mask|6,C.layers.mask=R.layers.mask&-5,B.layers.mask=R.layers.mask&-3;let Dt=ct.parent,wt=R.cameras;Y(R,Dt);for(let Gt=0;Gt<wt.length;Gt++)Y(wt[Gt],Dt);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&ct.isPerspectiveCamera&&(I={camera:ct,fov:ct.fov,zoom:ct.zoom}),tt(ct,R,Dt)};function tt(ct,_t,Ct){Ct===null?ct.matrix.copy(_t.matrixWorld):(ct.matrix.copy(Ct.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(_t.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(_t.projectionMatrix),ct.projectionMatrixInverse.copy(_t.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=fr*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ct)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(ct){return g[ct]};let rt=null;function ot(ct,_t){if(f=_t.getViewerPose(h||a),p=_t,f!==null){let Ct=f.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Dt=!1;Ct.length!==R.cameras.length&&(R.cameras.length=0,Dt=!0);for(let xt=0;xt<Ct.length;xt++){let jt=Ct[xt],ae=null;if(d!==null)ae=d.getViewport(jt);else{let _e=c.getViewSubImage(u,jt);ae=_e.viewport,xt===0&&(t.setRenderTargetTextures(T,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(T))}let $t=F[xt];$t===void 0&&($t=new Dn,$t.layers.enable(xt),$t.viewport=new We,F[xt]=$t),$t.matrix.fromArray(jt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(jt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ae.x,ae.y,ae.width,ae.height),xt===0&&(R.matrix.copy($t.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Dt===!0&&R.cameras.push($t)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){c=n.getBinding();let xt=c.getDepthInformation(Ct[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),c=n.getBinding();for(let xt=0;xt<Ct.length;xt++){let jt=Ct[xt].camera;if(jt){let ae=g[jt];ae||(ae=new ua,g[jt]=ae);let $t=c.getCameraImage(jt);ae.sourceTexture=$t}}}}for(let Ct=0;Ct<b.length;Ct++){let Dt=M[Ct],wt=b[Ct];Dt!==null&&wt!==void 0&&wt.update(Dt,_t,h||a)}rt&&rt(ct,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let bt=new Id;bt.setAnimationLoop(ot),this.setAnimationLoop=function(ct){rt=ct},this.dispose=function(){}}},qx=new Le,Gd=new fe;Gd.set(-1,0,0,0,1,0,0,0,1);function Yx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,A,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),c(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,A):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),A=y.envMap,T=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jx(i,t,e,n){let s={},r={};function a(y,A){let T=A.program;n.uniformBlockBinding(y,T,s[y.id])}function o(y,A){let T=s[y.id];T===void 0&&(p(y),T=l(y),s[y.id]=T,y.addEventListener("dispose",m));let b=A.program;n.updateUBOMapping(y,b);let M=t.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function l(y){let A=i.createBuffer(),T=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(y){let A=s[y.id],T=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,_=T.length;M<_;M++){let w=T[M];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)f(w[I],M,I,b);else f(w,M,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,A,T,b){if(u(y,A,T,b)===!0){let M=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let I=0;I<_.length;I++){let C=_[I],B=x(C,!0);c(C,y.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else c(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function c(y,A,T){typeof y=="number"||typeof y=="boolean"?A[T]=y:y.isMatrix3?(A[T]=y.elements[0],A[T+1]=y.elements[1],A[T+2]=y.elements[2],A[T+3]=0,A[T+4]=y.elements[3],A[T+5]=y.elements[4],A[T+6]=y.elements[5],A[T+7]=0,A[T+8]=y.elements[6],A[T+9]=y.elements[7],A[T+10]=y.elements[8],A[T+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-T),T):y.toArray(A,T)}function u(y,A,T,b){let M=y.value,_=A+"_"+T;if(Array.isArray(M)){b[_]===void 0&&(b[_]=[]);let w=b[_],I=!1;for(let C=0;C<M.length;C++)d(M[C],w,C)===!0&&(I=!0);return I}return d(M,b,_)}function d(y,A,T){if(A[T]===void 0)return typeof y=="number"||typeof y=="boolean"?A[T]=y:ArrayBuffer.isView(y)?A[T]=y.slice():A[T]=y.clone(),!0;{let b=A[T];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return A[T]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let A=y.uniforms,T=0,b=16;for(let _=0,w=A.length;_<w;_++){let I=Array.isArray(A[_])?A[_]:[A[_]];for(let C=0,B=I.length;C<B;C++){let F=I[C],R=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(A[_])||Array.isArray(F.value),U=T;for(let z=0,V=R.length;z<V;z++){let Y=R[z],tt=x(Y,P),rt=T%b,ot=rt%tt.boundary,bt=rt+ot;T+=ot,bt!==0&&b-bt<tt.storage&&(T+=b-bt),z===0&&(U=T),T+=tt.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((T-U)/Float32Array.BYTES_PER_ELEMENT),F.__offset=U}}let M=T%b;return M>0&&(T+=b-M),y.__size=T,y.__cache={},this}function x(y,A){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=16,T.storage=48):y.isMatrix4?(T.boundary=16,T.storage=64):y.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(y){let A=y.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var $x=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Zx(){return Fi===null&&(Fi=new Rs($x,16,16,ds,mi),Fi.name="DFG_LUT",Fi.minFilter=zn,Fi.magFilter=zn,Fi.wrapS=Ti,Fi.wrapT=Ti,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var uc=class{constructor(t={}){let{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Cl,Rl,El]),g=new Set([Hn,pi,Rr,Ns,Tl,Al]),y=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,_=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,F=null,R=null,P=null,U=null;this._outputColorSpace=nn;let Z=0,z=0,V=null,Y=-1,tt=null,rt=new We,ot=new We,bt=null,ct=new ne(0),_t=0,Ct=e.width,Dt=e.height,wt=1,Gt=null,re=null,xt=new We(0,0,Ct,Dt),jt=new We(0,0,Ct,Dt),ae=!1,$t=new Di,_e=new Qo,he=!1,Be=!1,Wt=new Le,Ye=new et,xe=new We,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ne(){return V===null?wt:1}let it=n;function Te(E,j){return e.getContext(E,j)}let me,ue,N,D,$,q,S,v,L,G,O,X,Q,J,nt,ft,yt,k,ut,St,Pt,Ut,It;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",lt,!1),it===null){let j="webgl2";if(it=Te(j,E),it===null)throw Te(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ie("WebGLRenderer: "+E.message),E}function Qt(){me=new o_(it),me.init(),Pt=new Hx(it,me),ue=new Z1(it,me,t,Pt),N=new Gx(it,me),ue.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),R=it.createFramebuffer(),P=it.createFramebuffer(),U=it.createFramebuffer(),D=new h_(it),$=new Ex,q=new Vx(it,me,N,$,ue,Pt,D),S=new a_(C),v=new c0(it),Ut=new j1(it,v),L=new l_(it,v,D,Ut),G=new f_(it,L,v,Ut,D),k=new u_(it,ue,q),nt=new J1($),O=new wx(C,S,me,ue,Ut,nt),X=new Yx(C,$),Q=new Cx,J=new Ux(me),yt=new Y1(C,S,N,G,p,l),ft=new kx(C,G,ue),It=new jx(it,D,ue,N),ut=new $1(it,me,D),St=new c_(it,me,D),D.programs=O.programs,C.capabilities=ue,C.extensions=me,C.properties=$,C.renderLists=Q,C.shadowMap=ft,C.state=N,C.info=D}x!==Hn&&(I=new p_(x,e.width,e.height,o,s,r));let Tt=new du(C,it);this.xr=Tt,this.getContext=function(){return it},this.getContextAttributes=function(){return it.getContextAttributes()},this.forceContextLoss=function(){let E=me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E===void 0||E===wt||(wt=E,this.setSize(Ct,Dt,!1))},this.getSize=function(E){return E.set(Ct,Dt)},this.setSize=function(E,j,dt=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,Dt=j,e.width=Math.floor(E*wt),e.height=Math.floor(j*wt),dt===!0&&(e.style.width=E+"px",e.style.height=j+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,j)},this.getDrawingBufferSize=function(E){return E.set(Ct*wt,Dt*wt).floor()},this.setDrawingBufferSize=function(E,j,dt){Ct=E,Dt=j,wt=dt,e.width=Math.floor(E*dt),e.height=Math.floor(j*dt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,j)},this.setEffects=function(E){if(x===Hn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let j=0;j<E.length;j++)if(E[j].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(rt)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,j,dt,ht){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,j,dt,ht),N.viewport(rt.copy(xt).multiplyScalar(Ne()).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,j,dt,ht){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,j,dt,ht),N.scissor(ot.copy(jt).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(E){N.setScissorTest(ae=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(E=!0,j=!0,dt=!0){let ht=0;if(E){let at=!1;if(V!==null){let Ft=V.texture.format;at=m.has(Ft)}if(at){let Ft=V.texture.type,Yt=g.has(Ft),Lt=yt.getClearColor(),Ht=yt.getClearAlpha(),ee=Lt.r,le=Lt.g,we=Lt.b;Yt?(y[0]=ee,y[1]=le,y[2]=we,y[3]=Ht,it.clearBufferuiv(it.COLOR,0,y)):(A[0]=ee,A[1]=le,A[2]=we,A[3]=Ht,it.clearBufferiv(it.COLOR,0,A))}else ht|=it.COLOR_BUFFER_BIT}j&&(ht|=it.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(ht|=it.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&it.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),I!==null&&I.dispose(),yt.dispose(),Q.dispose(),J.dispose(),q.dispose(),$.dispose(),S.dispose(),G.dispose(),L.dispose(),Ut.dispose(),It.dispose(),O.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",gt),Tt.removeEventListener("sessionend",Mt),Rt.stop()};function H(E){E.preventDefault(),ra("WebGLRenderer: Context Lost."),B=!0}function K(){ra("WebGLRenderer: Context Restored."),B=!1;let E=D.autoReset,j=ft.enabled,dt=ft.autoUpdate,ht=ft.needsUpdate,at=ft.type;Qt(),D.autoReset=E,ft.enabled=j,ft.autoUpdate=dt,ft.needsUpdate=ht,ft.type=at}function lt(E){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function mt(E){let j=E.target;j.removeEventListener("dispose",mt),At(j)}function At(E){Ot(E),$.remove(E)}function Ot(E){let j=$.get(E).programs;j!==void 0&&(j.forEach(function(dt){O.releaseProgram(dt)}),(E.isShaderMaterial||E.isNodeMaterial)&&O.releaseShaderCache(E))}this.renderBufferDirect=function(E,j,dt,ht,at,Ft){j===null&&(j=je);let Yt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Lt=Zt(E,j,dt,ht,at);N.setMaterial(ht,Yt);let Ht=dt.index,ee=1;if(ht.wireframe===!0){if(Ht=L.getWireframeAttribute(dt),Ht===void 0)return;ee=2}let le=dt.drawRange,we=dt.attributes.position,Kt=le.start*ee,Se=(le.start+le.count)*ee;Ft!==null&&(Kt=Math.max(Kt,Ft.start*ee),Se=Math.min(Se,(Ft.start+Ft.count)*ee)),Ht!==null?(Kt=Math.max(Kt,0),Se=Math.min(Se,Ht.count)):we!=null&&(Kt=Math.max(Kt,0),Se=Math.min(Se,we.count));let ln=Se-Kt;if(ln<0||ln===1/0)return;Ut.setup(at,ht,Lt,dt,Ht);let Xe,He=ut;if(Ht!==null&&(Xe=v.get(Ht),He=St,He.setIndex(Xe)),at.isMesh)ht.wireframe===!0?(N.setLineWidth(ht.wireframeLinewidth*Ne()),He.setMode(it.LINES)):He.setMode(it.TRIANGLES);else if(at.isLine){let Cn=ht.linewidth;Cn===void 0&&(Cn=1),N.setLineWidth(Cn*Ne()),at.isLineSegments?He.setMode(it.LINES):at.isLineLoop?He.setMode(it.LINE_LOOP):He.setMode(it.LINE_STRIP)}else at.isPoints?He.setMode(it.POINTS):at.isSprite&&He.setMode(it.TRIANGLES);if(at.isBatchedMesh)if(me.get("WEBGL_multi_draw"))He.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let Cn=at._multiDrawStarts,Jt=at._multiDrawCounts,On=at._multiDrawCount,Ue=Ht?v.get(Ht).bytesPerElement:1,vs=$.get(ht).currentProgram.getUniforms();for(let Pn=0;Pn<On;Pn++)vs.setValue(it,"_gl_DrawID",Pn),He.render(Cn[Pn]/Ue,Jt[Pn])}else if(at.isInstancedMesh)He.renderInstances(Kt,ln,at.count);else if(dt.isInstancedBufferGeometry){let Cn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Jt=Math.min(dt.instanceCount,Cn);He.renderInstances(Kt,ln,Jt)}else He.render(Kt,ln)};function Ae(E,j,dt,ht){F!==null&&E.isNodeMaterial&&F.setObject(ht,E),he===!0&&nt.setState(E,dt,!1),E.transparent===!0&&E.side===qe&&E.forceSinglePass===!1?(E.side=dn,E.needsUpdate=!0,te(E,j,ht),E.side=us,E.needsUpdate=!0,te(E,j,ht),E.side=qe):te(E,j,ht)}this.compile=function(E,j,dt=null){dt===null&&(dt=E),F!==null&&F.renderStart(E,j,dt),M=J.get(dt),M.init(j),w.push(M),dt.traverseVisible(function(at){at.isLight&&at.layers.test(j.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),E!==dt&&E.traverseVisible(function(at){at.isLight&&at.layers.test(j.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),Be=this.localClippingEnabled,he=nt.init(this.clippingPlanes,Be),he===!0&&nt.setGlobalState(this.clippingPlanes,j),F!==null&&ft.render(M.state.shadowsArray,dt,j);let ht=new Set;return E.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Ft=at.material;if(Ft)if(Array.isArray(Ft))for(let Yt=0;Yt<Ft.length;Yt++){let Lt=Ft[Yt];Ae(Lt,dt,j,at),ht.add(Lt)}else Ae(Ft,dt,j,at),ht.add(Ft)}),M=w.pop(),F!==null&&F.renderEnd(),ht},this.compileAsync=function(E,j,dt=null){let ht=this.compile(E,j,dt);return new Promise(at=>{function Ft(){if(ht.forEach(function(Yt){let Ht=$.get(Yt).currentProgram;(Ht===void 0||Ht.isReady())&&ht.delete(Yt)}),ht.size===0){at(E);return}setTimeout(Ft,10)}me.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let W=null;function st(E){W&&W(E)}function gt(){Rt.stop()}function Mt(){Rt.start()}let Rt=new Id;Rt.setAnimationLoop(st),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(E){W=E,Tt.setAnimationLoop(E),E===null?Rt.stop():Rt.start()},Tt.addEventListener("sessionstart",gt),Tt.addEventListener("sessionend",Mt),this.render=function(E,j){if(j!==void 0&&j.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;F!==null&&F.renderStart(E,j);let dt=Tt.enabled===!0&&Tt.isPresenting===!0,ht=I!==null&&(V===null||dt)&&I.begin(C,V);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(j),j=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,j,V),M=J.get(E,w.length),M.init(j),M.state.textureUnits=q.getTextureUnits(),w.push(M),Wt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?_e.setFromArrayCamera(j):$t.setFromProjectionMatrix(Wt,ei,j.reversedDepth),Be=this.localClippingEnabled,he=nt.init(this.clippingPlanes,Be),b=Q.get(E,_.length),b.init(),_.push(b),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Yt=C.xr.getDepthSensingMesh();Yt!==null&&Et(Yt,j,-1/0,C.sortObjects)}Et(E,j,0,C.sortObjects),b.finish(),F!==null&&F.updateLights(M.state.lightsArray),C.sortObjects===!0&&b.sort(Gt,re),be=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,be&&yt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),he===!0&&nt.beginShadows();let at=M.state.shadowsArray;if(ft.render(at,E,j),he===!0&&nt.endShadows(),(ht&&I.hasRenderPass())===!1){let Yt=b.opaque,Lt=b.transmissive;if(M.setupLights(),j.isArrayCamera){let Ht=j.cameras;if(Lt.length>0)for(let ee=0,le=Ht.length;ee<le;ee++){let we=Ht[ee];Me(Yt,Lt,E,we)}be&&yt.render(E);for(let ee=0,le=Ht.length;ee<le;ee++){let we=Ht[ee];qt(b,E,we,we.viewport)}}else Lt.length>0&&Me(Yt,Lt,E,j),be&&yt.render(E),qt(b,E,j)}V!==null&&z===0&&(q.updateMultisampleRenderTarget(V),q.updateRenderTargetMipmap(V)),ht&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,j),Ut.resetDefaultState(),Y=-1,tt=null,w.pop(),w.length>0?(M=w[w.length-1],q.setTextureUnits(M.state.textureUnits),he===!0&&nt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,F!==null&&F.renderEnd()};function Et(E,j,dt,ht){if(E.visible===!1)return;if(E.layers.test(j.layers)){if(E.isGroup)dt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(j);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Yt=j.isArrayCamera?_e:$t;if(!E.frustumCulled||E.intersectsFrustum(Yt)){ht&&xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Wt);let Lt=G.update(E),Ht=E.material;Ht.visible&&b.push(E,Lt,Ht,dt,xe.z,null,j)}}else if(E.isMesh||E.isLine||E.isPoints){let Yt=j.isArrayCamera?_e:$t;if(!E.frustumCulled||E.intersectsFrustum(Yt)){let Lt=G.update(E),Ht=E.material;if(ht&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),xe.copy(E.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),xe.copy(Lt.boundingSphere.center)),xe.applyMatrix4(E.matrixWorld).applyMatrix4(Wt)),Array.isArray(Ht)){let ee=Lt.groups;for(let le=0,we=ee.length;le<we;le++){let Kt=ee[le],Se=Ht[Kt.materialIndex];Se&&Se.visible&&b.push(E,Lt,Se,dt,xe.z,Kt,j)}}else Ht.visible&&b.push(E,Lt,Ht,dt,xe.z,null,j)}}}let Ft=E.children;for(let Yt=0,Lt=Ft.length;Yt<Lt;Yt++)Et(Ft[Yt],j,dt,ht)}function qt(E,j,dt,ht){let{opaque:at,transmissive:Ft,transparent:Yt}=E;M.setupLightsView(dt),he===!0&&nt.setGlobalState(C.clippingPlanes,dt),ht&&N.viewport(rt.copy(ht)),at.length>0&&pt(at,j,dt),Ft.length>0&&pt(Ft,j,dt),Yt.length>0&&pt(Yt,j,dt),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Me(E,j,dt,ht){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ht.id]===void 0){let Kt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ht.id]=new jn(1,1,{generateMipmaps:!0,type:Kt?mi:Hn,minFilter:Ds,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Ft=M.state.transmissionRenderTarget[ht.id],Yt=ht.viewport||rt;Ft.setSize(Yt.z*C.transmissionResolutionScale,Yt.w*C.transmissionResolutionScale);let Lt=C.getRenderTarget(),Ht=C.getActiveCubeFace(),ee=C.getActiveMipmapLevel();C.setRenderTarget(Ft),C.getClearColor(ct),_t=C.getClearAlpha(),_t<1&&C.setClearColor(16777215,.5),C.clear(),be&&yt.render(dt);let le=C.toneMapping;C.toneMapping=Ni;let we=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),M.setupLightsView(ht),he===!0&&nt.setGlobalState(C.clippingPlanes,ht),pt(E,dt,ht),q.updateMultisampleRenderTarget(Ft),q.updateRenderTargetMipmap(Ft),me.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Se=0,ln=j.length;Se<ln;Se++){let Xe=j[Se],{object:He,geometry:Cn,material:Jt,group:On}=Xe;if(Jt.side===qe&&He.layers.test(ht.layers)){let Ue=Jt.side;Jt.side=dn,Jt.needsUpdate=!0,Vt(He,dt,ht,Cn,Jt,On),Jt.side=Ue,Jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(q.updateMultisampleRenderTarget(Ft),q.updateRenderTargetMipmap(Ft))}C.setRenderTarget(Lt,Ht,ee),C.setClearColor(ct,_t),we!==void 0&&(ht.viewport=we),C.toneMapping=le}function pt(E,j,dt){let ht=j.isScene===!0?j.overrideMaterial:null;for(let at=0,Ft=E.length;at<Ft;at++){let Yt=E[at],{object:Lt,geometry:Ht,group:ee}=Yt,le=Yt.material;le.allowOverride===!0&&ht!==null&&(le=ht),Lt.layers.test(dt.layers)&&Vt(Lt,j,dt,Ht,le,ee)}}function Vt(E,j,dt,ht,at,Ft){F!==null&&at.isNodeMaterial&&F.setObject(E,at),E.onBeforeRender(C,j,dt,ht,at,Ft),E.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),at.onBeforeRender(C,j,dt,ht,E,Ft),at.transparent===!0&&at.side===qe&&at.forceSinglePass===!1?(at.side=dn,at.needsUpdate=!0,C.renderBufferDirect(dt,j,ht,at,E,Ft),at.side=us,at.needsUpdate=!0,C.renderBufferDirect(dt,j,ht,at,E,Ft),at.side=qe):C.renderBufferDirect(dt,j,ht,at,E,Ft),E.onAfterRender(C,j,dt,ht,at,Ft)}function Xt(E){let j=0;for(let dt of E)dt.texture!==null&&j++;return j}function te(E,j,dt){j.isScene!==!0&&(j=je);let ht=$.get(E),at=M.state.lights,Ft=M.state.shadowsArray,Yt=at.state.version,Lt=O.getParameters(E,at.state,Ft,j,dt,M.state.lightProbeGridArray),Ht=O.getProgramCacheKey(Lt),ee=ht.programs;ht.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?j.environment:null,ht.fog=j.fog;let le=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ht.envMap=S.get(E.envMap||ht.environment,le),ht.envMapRotation=ht.environment!==null&&E.envMap===null?j.environmentRotation:E.envMapRotation,ee===void 0&&(E.addEventListener("dispose",mt),ee=new Map,ht.programs=ee,ht.programVariants=new Map);let we=ee.get(Ht);if(we!==void 0){if(ht.currentProgram===we&&ht.lightsStateVersion===Yt)return vn(E,Lt),we}else Lt.uniforms=O.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,dt,Lt),E.onBeforeCompile(Lt,C),we=O.acquireProgram(Lt,Ht),ee.set(Ht,we),ht.uniforms=Lt.uniforms;let Kt=ht.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Kt.clippingPlanes=nt.uniform),vn(E,Lt),ht.needsLights=es(E),ht.lightsStateVersion=Yt,ht.needsLights&&(Kt.ambientLightColor.value=at.state.ambient,Kt.sunLights.value=at.state.sun,Kt.sunLightShadows.value=at.state.sunShadow,Kt.directionalLights.value=at.state.directional,Kt.directionalLightShadows.value=at.state.directionalShadow,Kt.spotLights.value=at.state.spot,Kt.spotLightShadows.value=at.state.spotShadow,Kt.rectAreaLights.value=at.state.rectArea,Kt.ltc_1.value=at.state.rectAreaLTC1,Kt.ltc_2.value=at.state.rectAreaLTC2,Kt.pointLights.value=at.state.point,Kt.pointLightShadows.value=at.state.pointShadow,Kt.hemisphereLights.value=at.state.hemi,Kt.sunShadowMatrix.value=at.state.sunShadowMatrix,Kt.sunShadowCascade.value=at.state.sunShadowCascade,Kt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Kt.spotLightMatrix.value=at.state.spotLightMatrix,Kt.spotLightMap.value=at.state.spotLightMap,Kt.pointShadowMatrix.value=at.state.pointShadowMatrix),ht.numLightProbeGrids=Xt(M.state.lightProbeGridArray),ht.currentProgram=we,ht.uniformsList=null,we}function Ce(E,j,dt,ht,at){let Ft=$.get(E),Yt=Ft.currentProgram.id+","+ht+","+at,Lt=Ft.programVariants.get(Yt);return Lt===void 0?(Lt=te(E,j,dt),Ft.programVariants.set(Yt,Lt)):(Ft.currentProgram=Lt,Ft.uniformsList=null,Ft.outputColorSpace=ht,Ft.toneMapping=at),Lt}function $e(E){if(E.uniformsList===null){let j=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(j.seq,E.uniforms)}return E.uniformsList}function vn(E,j){let dt=$.get(E);dt.outputColorSpace=j.outputColorSpace,dt.batching=j.batching,dt.batchingColor=j.batchingColor,dt.instancing=j.instancing,dt.instancingColor=j.instancingColor,dt.instancingMorph=j.instancingMorph,dt.skinning=j.skinning,dt.morphTargets=j.morphTargets,dt.morphNormals=j.morphNormals,dt.morphColors=j.morphColors,dt.morphTargetsCount=j.morphTargetsCount,dt.numClippingPlanes=j.numClippingPlanes,dt.numIntersection=j.numClipIntersection,dt.vertexAlphas=j.vertexAlphas,dt.vertexTangents=j.vertexTangents,dt.toneMapping=j.toneMapping}function Zt(E,j,dt,ht,at){j.isScene!==!0&&(j=je),q.resetTextureUnits();let Ft=j.fog,Yt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?j.environment:null,Lt=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Ee.workingColorSpace,Ht=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,ee=S.get(ht.envMap||Yt,Ht),le=ht.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,we=!!dt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Kt=!!dt.morphAttributes.position,Se=!!dt.morphAttributes.normal,ln=!!dt.morphAttributes.color,Xe=Ni;ht.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Xe=C.toneMapping);let He=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Cn=He!==void 0?He.length:0,Jt=$.get(ht),On=M.state.lights;if(he===!0&&(Be===!0||E!==tt)){let Ze=E===tt&&ht.id===Y;nt.setState(ht,E,Ze)}let Ue=!1,vs=!1;ht.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==On.state.version||at.isBatchedMesh&&Jt.batching===!1||!at.isBatchedMesh&&Jt.batching===!0||at.isBatchedMesh&&Jt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Jt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Jt.instancing===!1||!at.isInstancedMesh&&Jt.instancing===!0||at.isSkinnedMesh&&Jt.skinning===!1||!at.isSkinnedMesh&&Jt.skinning===!0||at.isInstancedMesh&&Jt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Jt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Jt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Jt.instancingMorph===!1&&at.morphTexture!==null||Jt.envMap!==ee||ht.fog===!0&&Jt.fog!==Ft||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==nt.numPlanes||Jt.numIntersection!==nt.numIntersection)||Jt.vertexAlphas!==le||Jt.vertexTangents!==we||Jt.morphTargets!==Kt||Jt.morphNormals!==Se||Jt.morphColors!==ln||Jt.morphTargetsCount!==Cn||Jt.numLightProbeGrids!==Xt(M.state.lightProbeGridArray)?Ue=!0:(Jt.outputColorSpace!==Lt||Jt.toneMapping!==Xe)&&(vs=!0):(Ue=!0,Jt.__version=ht.version);let Pn=Jt.currentProgram;(Ue===!0||vs===!0)&&(Pn=vs===!0?Ce(ht,j,at,Lt,Xe):te(ht,j,at),F&&ht.isNodeMaterial&&F.onUpdateProgram(ht,Pn,Jt));let ao=!1,ns=!1,ys=!1,Ie=Pn.getUniforms(),Mn=Jt.uniforms;if(N.useProgram(Pn.program)&&(ao=!0,ns=!0,ys=!0),ht.id!==Y&&(Y=ht.id,ns=!0),ao||tt!==E){N.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ie.setValue(it,"projectionMatrix",E.projectionMatrix),Ie.setValue(it,"viewMatrix",E.matrixWorldInverse);let fn=Ie.map.cameraPosition;fn!==void 0&&fn.setValue(it,Ye.setFromMatrixPosition(E.matrixWorld)),ue.logarithmicDepthBuffer&&Ie.setValue(it,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ie.setValue(it,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,ns=!0,ys=!0)}if(Jt.needsLights&&(On.state.sunShadowMap.length>0&&Ie.setValue(it,"sunShadowMap",On.state.sunShadowMap,q),On.state.directionalShadowMap.length>0&&Ie.setValue(it,"directionalShadowMap",On.state.directionalShadowMap,q),On.state.spotShadowMap.length>0&&Ie.setValue(it,"spotShadowMap",On.state.spotShadowMap,q),On.state.pointShadowMap.length>0&&Ie.setValue(it,"pointShadowMap",On.state.pointShadowMap,q)),at.isSkinnedMesh){Ie.setOptional(it,at,"bindMatrix"),Ie.setOptional(it,at,"bindMatrixInverse");let Ze=at.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),Ie.setValue(it,"boneTexture",Ze.boneTexture,q))}at.isBatchedMesh&&(Ie.setOptional(it,at,"batchingTexture"),Ie.setValue(it,"batchingTexture",at._matricesTexture,q),Ie.setOptional(it,at,"batchingIdTexture"),Ie.setValue(it,"batchingIdTexture",at._indirectTexture,q),Ie.setOptional(it,at,"batchingColorTexture"),at._colorsTexture!==null&&Ie.setValue(it,"batchingColorTexture",at._colorsTexture,q));let ai=dt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&k.update(at,dt,Pn),(ns||Jt.receiveShadow!==at.receiveShadow)&&(Jt.receiveShadow=at.receiveShadow,Ie.setValue(it,"receiveShadow",at.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&j.environment!==null&&(Mn.envMapIntensity.value=j.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=Zx()),ns){if(Ie.setValue(it,"toneMappingExposure",C.toneMappingExposure),Jt.needsLights&&yn(Mn,ys),Ft&&ht.fog===!0&&X.refreshFogUniforms(Mn,Ft),X.refreshMaterialUniforms(Mn,ht,wt,Dt,M.state.transmissionRenderTarget[E.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ze=T,fn=0;for(let Mi of M.state.lightProbeGridArray)Mi.texture!==null&&(Ze.textures[fn]=Mi.texture,Ze.min[fn]=Mi.boundingBox.min,Ze.max[fn]=Mi.boundingBox.max,Ze.resolution[fn]=Mi.resolution,Ze.intensity[fn]=Mi.intensity,fn++);for(let Mi in Ze)Ze[Mi].length=fn;Mn.probesSH.value=Ze.textures,Mn.probesMin.value=Ze.min,Mn.probesMax.value=Ze.max,Mn.probesResolution.value=Ze.resolution,Mn.probesIntensity.value=Ze.intensity}Cr.upload(it,$e(Jt),Mn,q)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Cr.upload(it,$e(Jt),Mn,q),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ie.setValue(it,"center",at.center),Ie.setValue(it,"modelViewMatrix",at.modelViewMatrix),Ie.setValue(it,"normalMatrix",at.normalMatrix),Ie.setValue(it,"modelMatrix",at.matrixWorld),ht.uniformsGroups!==void 0){let Ze=ht.uniformsGroups;for(let fn=0,Mi=Ze.length;fn<Mi;fn++){let Pu=Ze[fn];It.update(Pu,Pn),It.bind(Pu,Pn)}}return Pn}function yn(E,j){E.ambientLightColor.needsUpdate=j,E.sunLights.needsUpdate=j,E.sunLightShadows.needsUpdate=j,E.directionalLights.needsUpdate=j,E.directionalLightShadows.needsUpdate=j,E.pointLights.needsUpdate=j,E.pointLightShadows.needsUpdate=j,E.spotLights.needsUpdate=j,E.spotLightShadows.needsUpdate=j,E.rectAreaLights.needsUpdate=j,E.hemisphereLights.needsUpdate=j}function es(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(E,j,dt){let ht=$.get(E);ht.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),$.get(E.texture).__webglTexture=j,$.get(E.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:dt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,j){let dt=$.get(E);dt.__webglFramebuffer=j,dt.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(E,j=0,dt=0){V=E,Z=j,z=dt;let ht=null,at=!1,Ft=!1;if(E){let Lt=$.get(E);if(Lt.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(it.FRAMEBUFFER,Lt.__webglFramebuffer),rt.copy(E.viewport),ot.copy(E.scissor),bt=E.scissorTest,N.viewport(rt),N.scissor(ot),N.setScissorTest(bt),Y=-1;return}else if(Lt.__webglFramebuffer===void 0)q.setupRenderTarget(E);else if(Lt.__hasExternalTextures)q.rebindTextures(E,$.get(E.texture).__webglTexture,$.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let le=E.depthTexture;if(Lt.__boundDepthTexture!==le){if(le!==null&&$.has(le)&&(E.width!==le.image.width||E.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ft=!0);let ee=$.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ee[j])?ht=ee[j][dt]:ht=ee[j],at=!0):E.samples>0&&q.useMultisampledRTT(E)===!1?ht=$.get(E).__webglMultisampledFramebuffer:Array.isArray(ee)?ht=ee[dt]:ht=ee,rt.copy(E.viewport),ot.copy(E.scissor),bt=E.scissorTest}else rt.copy(xt).multiplyScalar(wt).round(),ot.copy(jt).multiplyScalar(wt).round(),bt=ae;if(dt!==0&&(ht=R),N.bindFramebuffer(it.FRAMEBUFFER,ht)&&N.drawBuffers(E,ht),N.viewport(rt),N.scissor(ot),N.setScissorTest(bt),at){let Lt=$.get(E.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_CUBE_MAP_POSITIVE_X+j,Lt.__webglTexture,dt)}else if(Ft){let Lt=j;for(let Ht=0;Ht<E.textures.length;Ht++){let ee=$.get(E.textures[Ht]);it.framebufferTextureLayer(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0+Ht,ee.__webglTexture,dt,Lt)}}else if(E!==null&&dt!==0){let Lt=$.get(E.texture);it.framebufferTexture2D(it.FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Lt.__webglTexture,dt)}Y=-1};function vt(E){let j=$.get(E);return(j.__readFormat!==E.format||j.__readType!==E.type)&&(j.__readFormat=E.format,j.__readType=E.type,j.__formatReadable=ue.textureFormatReadable(E.format),j.__typeReadable=ue.textureTypeReadable(E.type)),j}this.readRenderTargetPixels=function(E,j,dt,ht,at,Ft,Yt,Lt=0){if(!(E&&E.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let ee=N.getBoundFramebuffer(it.READ_FRAMEBUFFER);N.bindFramebuffer(it.READ_FRAMEBUFFER,Ht);try{let le=E.textures[Lt],we=le.format,Kt=le.type;E.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+Lt);let Se=vt(le);if(Se.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=E.width-ht&&dt>=0&&dt<=E.height-at&&it.readPixels(j,dt,ht,at,Pt.convert(we),Pt.convert(Kt),Ft)}finally{N.bindFramebuffer(it.READ_FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(E,j,dt,ht,at,Ft,Yt,Lt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Yt!==void 0&&(Ht=Ht[Yt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(j>=0&&j<=E.width-ht&&dt>=0&&dt<=E.height-at){let ee=N.getBoundFramebuffer(it.READ_FRAMEBUFFER);N.bindFramebuffer(it.READ_FRAMEBUFFER,Ht);let le=E.textures[Lt],we=le.format,Kt=le.type;E.textures.length>1&&it.readBuffer(it.COLOR_ATTACHMENT0+Lt);let Se=vt(le);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=it.createBuffer();it.bindBuffer(it.PIXEL_PACK_BUFFER,ln),it.bufferData(it.PIXEL_PACK_BUFFER,Ft.byteLength,it.STREAM_READ),it.readPixels(j,dt,ht,at,Pt.convert(we),Pt.convert(Kt),0),it.bindBuffer(it.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(it.READ_FRAMEBUFFER,ee);let Xe=it.fenceSync(it.SYNC_GPU_COMMANDS_COMPLETE,0);return it.flush(),await Qf(it,Xe,4),it.bindBuffer(it.PIXEL_PACK_BUFFER,ln),it.getBufferSubData(it.PIXEL_PACK_BUFFER,0,Ft),it.bindBuffer(it.PIXEL_PACK_BUFFER,null),it.deleteBuffer(ln),it.deleteSync(Xe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,j=null,dt=0){let ht=Math.pow(2,-dt),at=Math.floor(E.image.width*ht),Ft=Math.floor(E.image.height*ht),Yt=j!==null?j.x:0,Lt=j!==null?j.y:0;q.setTexture2D(E,0),N.activeTexture(it.TEXTURE0),it.copyTexSubImage2D(it.TEXTURE_2D,dt,0,0,Yt,Lt,at,Ft),N.unbindTexture()},this.copyTextureToTexture=function(E,j,dt=null,ht=null,at=0,Ft=0){let Yt,Lt,Ht,ee,le,we,Kt,Se,ln,Xe=E.isCompressedTexture?E.mipmaps[Ft]:E.image;if(dt!==null)Yt=dt.max.x-dt.min.x,Lt=dt.max.y-dt.min.y,Ht=dt.isBox3?dt.max.z-dt.min.z:1,ee=dt.min.x,le=dt.min.y,we=dt.isBox3?dt.min.z:0;else{let Ie=Math.pow(2,-at);Yt=Math.floor(E.width*Ie),Lt=Math.floor(E.height*Ie),E.isDataArrayTexture?Ht=Xe.depth:E.isData3DTexture?Ht=Math.floor(Xe.depth*Ie):Ht=1,ee=0,le=0,we=0}ht!==null?(Kt=ht.x,Se=ht.y,ln=ht.z):(Kt=0,Se=0,ln=0);let He=Pt.convert(j.format),Cn=Pt.convert(j.type),Jt;j.isData3DTexture?(q.setTexture3D(j,0),Jt=it.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(q.setTexture2DArray(j,0),Jt=it.TEXTURE_2D_ARRAY):(q.setTexture2D(j,0),Jt=it.TEXTURE_2D),N.activeTexture(it.TEXTURE0),N.pixelStorei(it.UNPACK_FLIP_Y_WEBGL,j.flipY),N.pixelStorei(it.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),N.pixelStorei(it.UNPACK_ALIGNMENT,j.unpackAlignment);let On=N.getParameter(it.UNPACK_ROW_LENGTH),Ue=N.getParameter(it.UNPACK_IMAGE_HEIGHT),vs=N.getParameter(it.UNPACK_SKIP_PIXELS),Pn=N.getParameter(it.UNPACK_SKIP_ROWS),ao=N.getParameter(it.UNPACK_SKIP_IMAGES);N.pixelStorei(it.UNPACK_ROW_LENGTH,Xe.width),N.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Xe.height),N.pixelStorei(it.UNPACK_SKIP_PIXELS,ee),N.pixelStorei(it.UNPACK_SKIP_ROWS,le),N.pixelStorei(it.UNPACK_SKIP_IMAGES,we);let ns=E.isDataArrayTexture||E.isData3DTexture,ys=j.isDataArrayTexture||j.isData3DTexture;if(E.isDepthTexture){let Ie=$.get(E),Mn=$.get(j),ai=$.get(Ie.__renderTarget),Ze=$.get(Mn.__renderTarget);N.bindFramebuffer(it.READ_FRAMEBUFFER,ai.__webglFramebuffer),N.bindFramebuffer(it.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let fn=0;fn<Ht;fn++)ns&&(it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,$.get(E).__webglTexture,at,we+fn),it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,$.get(j).__webglTexture,Ft,ln+fn)),it.blitFramebuffer(ee,le,ee+Yt,le+Lt,Kt,Se,Kt+Yt,Se+Lt,it.DEPTH_BUFFER_BIT,it.NEAREST);N.bindFramebuffer(it.READ_FRAMEBUFFER,null),N.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else if(at!==0||E.isRenderTargetTexture||$.has(E)){let Ie=$.get(E),Mn=$.get(j);N.bindFramebuffer(it.READ_FRAMEBUFFER,P),N.bindFramebuffer(it.DRAW_FRAMEBUFFER,U);for(let ai=0;ai<Ht;ai++)ns?it.framebufferTextureLayer(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Ie.__webglTexture,at,we+ai):it.framebufferTexture2D(it.READ_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Ie.__webglTexture,at),ys?it.framebufferTextureLayer(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,Mn.__webglTexture,Ft,ln+ai):it.framebufferTexture2D(it.DRAW_FRAMEBUFFER,it.COLOR_ATTACHMENT0,it.TEXTURE_2D,Mn.__webglTexture,Ft),at!==0?it.blitFramebuffer(ee,le,ee+Yt,le+Lt,Kt,Se,Kt+Yt,Se+Lt,it.COLOR_BUFFER_BIT,it.NEAREST):ys?it.copyTexSubImage3D(Jt,Ft,Kt,Se,ln+ai,ee,le,Yt,Lt):it.copyTexSubImage2D(Jt,Ft,Kt,Se,ee,le,Yt,Lt);N.bindFramebuffer(it.READ_FRAMEBUFFER,null),N.bindFramebuffer(it.DRAW_FRAMEBUFFER,null)}else ys?E.isDataTexture||E.isData3DTexture?it.texSubImage3D(Jt,Ft,Kt,Se,ln,Yt,Lt,Ht,He,Cn,Xe.data):j.isCompressedArrayTexture?it.compressedTexSubImage3D(Jt,Ft,Kt,Se,ln,Xe.width,Xe.height,Ht,He,Xe.data):it.texSubImage3D(Jt,Ft,Kt,Se,ln,Yt,Lt,Ht,He,Cn,Xe):E.isDataTexture?it.texSubImage2D(it.TEXTURE_2D,Ft,Kt,Se,Yt,Lt,He,Cn,Xe.data):E.isCompressedTexture?it.compressedTexSubImage2D(it.TEXTURE_2D,Ft,Kt,Se,Xe.width,Xe.height,He,Xe.data):it.texSubImage2D(it.TEXTURE_2D,Ft,Kt,Se,Yt,Lt,He,Cn,Xe);N.pixelStorei(it.UNPACK_ROW_LENGTH,On),N.pixelStorei(it.UNPACK_IMAGE_HEIGHT,Ue),N.pixelStorei(it.UNPACK_SKIP_PIXELS,vs),N.pixelStorei(it.UNPACK_SKIP_ROWS,Pn),N.pixelStorei(it.UNPACK_SKIP_IMAGES,ao),Ft===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&it.generateMipmap(Jt),N.unbindTexture()},this.initRenderTarget=function(E){$.get(E).__webglFramebuffer===void 0&&q.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?q.setTextureCube(E,0):E.isData3DTexture?q.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?q.setTexture2DArray(E,0):q.setTexture2D(E,0),N.unbindTexture()},this.resetState=function(){Z=0,z=0,V=null,N.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Vd={type:"change"},mu={type:"start"},Wd={type:"end"},pc=new Es,Hd=new Yn,Jx=Math.cos(70*Fs.DEG2RAD),gn=new et,Wn=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pu=1e-6,mc=class extends Da{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new et,this.cursor=new et,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:si.ROTATE,MIDDLE:si.DOLLY,RIGHT:si.PAN},this.touches={ONE:di.ROTATE,TWO:di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new et,this._lastQuaternion=new kn,this._lastTargetPosition=new et,this._quat=new kn().setFromUnitVectors(t.up,new et(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ar,this._sphericalDelta=new Ar,this._scale=1,this._panOffset=new et,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new et,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qx.bind(this),this._onPointerDown=Kx.bind(this),this._onPointerUp=tv.bind(this),this._onContextMenu=ov.bind(this),this._onMouseWheel=iv.bind(this),this._onKeyDown=sv.bind(this),this._onTouchStart=rv.bind(this),this._onTouchMove=av.bind(this),this._onMouseDown=ev.bind(this),this._onMouseMove=nv.bind(this),this._interceptControlDown=lv.bind(this),this._interceptControlUp=cv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Vd),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;gn.copy(e).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wn:n>Math.PI&&(n-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),e.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=gn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new et(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new et(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(pc.origin.copy(this.object.position),pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pc.direction))<Jx?this.object.lookAt(this.target):(Hd.setFromNormalAndCoplanarPoint(this.object.up,this.target),pc.intersectPlane(Hd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pu||this._lastTargetPosition.distanceToSquared(this.target)>pu?(this.dispatchEvent(Vd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){gn.setFromMatrixColumn(e,0),gn.multiplyScalar(-t),this._panOffset.add(gn)}_panUp(t,e){this.screenSpacePanning===!0?gn.setFromMatrixColumn(e,1):(gn.setFromMatrixColumn(e,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(t),this._panOffset.add(gn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;gn.copy(s).sub(this.target);let r=gn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Kx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Qx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function tv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wd),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ev(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Fe.DOLLY;break;case si.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}break;case si.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(mu)}function nv(i){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function iv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(i.preventDefault(),this.dispatchEvent(mu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wd))}function sv(i){this.enabled!==!1&&this._handleKeyDown(i)}function rv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case di.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(i),this.state=Fe.TOUCH_ROTATE;break;case di.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(i),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Fe.TOUCH_DOLLY_PAN;break;case di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(mu)}function av(i){switch(this._trackPointer(i),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Fe.NONE}}function ov(i){this.enabled!==!1&&i.preventDefault()}function lv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ps(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ge;l.morphTargetsRelative=o;let h=0;for(let f=0;f<i.length;++f){let c=i[f],u=0,d=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in c.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in c.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(c.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,f),h+=p}}if(e){let f=0,c=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)c.push(d.getX(p)+f);f+=i[u].attributes.position.count}l.setIndex(c)}for(let f in r){let c=Xd(r[f]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,c)}for(let f in a){let c=a[f][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<c;++u){let d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][u]);let p=Xd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Xd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let c=f.isInterleavedBufferAttribute?En:f.gpuType;if(s===-1&&(s=c),s!==c)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new An(a,e,n),l=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let c=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){let x=f.getComponent(u,p);o.setComponent(u+c,p,x)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var hv=new Float64Array(1),Wb=new Int32Array(hv.buffer);var gc=class extends ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ve;t.deleteAttribute("uv");let e=new ke({side:dn}),n=new ke,s=new Ra(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ni(t,n,6),o=new hn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new se(t,Dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new se(t,Dr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let f=new se(t,Dr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let c=new se(t,Dr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let u=new se(t,Dr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new se(t,Dr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Dr(i){return new Sa({color:0,emissive:16777215,emissiveIntensity:i})}var qd=(i,t,e)=>Math.max(t,Math.min(e,i)),uv=Math.PI/180,ce={mate:0,fus:1,ala:2,cola:3,motor:4,caucho:5,vidrio:6,muro:7,techo:8,luz:9,lamina:10,acero:11,aspa:17},ja=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],_c=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Yd={0:[.55,.05,0],1:[.3,.08,0],2:[.42,.2,0],3:[.32,.05,0],4:[.3,.08,0],5:[.92,0,0],6:[.1,.35,0],7:[.8,0,0],8:[.85,0,0],9:[.5,0,1.4],10:[.42,.3,0],11:[.32,.65,0],17:[.5,.1,0]};function jd(){let i=[],t=[],e=[],n=[],s={P:i,N:t,C:e,I:n,get n(){return i.length/3},v(r,a,o){return i.push(r[0],r[1],r[2]),t.push(a[0],a[1],a[2]),e.push(o[0],o[1],o[2],o[3]||0),i.length/3-1},cara(r,a,o,l,h,f){let c=_c(ja([a[0]-r[0],a[1]-r[1],a[2]-r[2]],[o[0]-r[0],o[1]-r[1],o[2]-r[2]]));c[0]*f[0]+c[1]*f[1]+c[2]*f[2]<0&&(c=[-c[0],-c[1],-c[2]]);let u=s.v(r,c,h);s.v(a,c,h),s.v(o,c,h),n.push(u,u+1,u+2),l&&(s.v(l,c,h),n.push(u,u+2,u+3))},reja(r,a,o,l,h,f,c){let u=[];for(let x=0;x<=a;x++)for(let m=0;m<=o;m++)u.push(r(x,m));let d=(x,m)=>u[(f?(x+a)%a:qd(x,0,a))*(o+1)+(c?(m+o)%o:qd(m,0,o))],p=s.n;for(let x=0;x<=a;x++)for(let m=0;m<=o;m++){let g=u[x*(o+1)+m],y=d(x-1,m),A=d(x+1,m),T=d(x,m-1),b=d(x,m+1),M=ja([A[0]-y[0],A[1]-y[1],A[2]-y[2]],[b[0]-T[0],b[1]-T[1],b[2]-T[2]]),_=h(g,x,m);Math.hypot(...M)<1e-7&&(M=_),M=_c(M),M[0]*_[0]+M[1]*_[1]+M[2]*_[2]<0&&(M=[-M[0],-M[1],-M[2]]),s.v(g,M,typeof l=="function"?l(x,m):l)}for(let x=0;x<a;x++)for(let m=0;m<o;m++){let g=p+x*(o+1)+m;n.push(g,g+1,g+o+2,g,g+o+2,g+o+1)}},caja(r,a,o,l,h,f,c,u){let d=(p,x,m)=>[p,x,m];s.cara(d(r,o,h),d(a,o,h),d(a,l,h),d(r,l,h),c,[0,0,-1]),s.cara(d(r,o,f),d(a,o,f),d(a,l,f),d(r,l,f),c,[0,0,1]),s.cara(d(r,o,h),d(r,o,f),d(r,l,f),d(r,l,h),c,[-1,0,0]),s.cara(d(a,o,h),d(a,o,f),d(a,l,f),d(a,l,h),c,[1,0,0]),s.cara(d(r,l,h),d(a,l,h),d(a,l,f),d(r,l,f),u||c,[0,1,0]),s.cara(d(r,o,h),d(a,o,h),d(a,o,f),d(r,o,f),c,[0,-1,0])},rueda(r,a,o,l,h,f=14){s.reja((c,u)=>{let d=c/f*2*Math.PI,p=[[.55,-.5],[.93,-.5],[1,-.32],[1,.32],[.93,.5],[.55,.5]][u];return[r+p[1]*h,a+Math.sin(d)*l*p[0],o+Math.cos(d)*l*p[0]]},f,5,[.05,.05,.055,ce.caucho],(c,u,d)=>[d<2?-1:d>3?1:0,c[1]-a,c[2]-o],1);for(let c of[-1,1]){let u=s.v([r+c*h*.3,a,o],[c,0,0],[.6,.62,.65,ce.acero]);for(let d=0;d<=f;d++){let p=d/f*2*Math.PI;s.v([r+c*h*.48,a+Math.sin(p)*l*.56,o+Math.cos(p)*l*.56],[c,0,0],[.5,.52,.55,ce.acero]),d&&n.push(u,u+d,u+d+1)}}},barra(r,a,o,l,h,f=8){let c=_c([a[0]-r[0],a[1]-r[1],a[2]-r[2]]),u=_c(ja(c,Math.abs(c[1])>.9?[1,0,0]:[0,1,0])),d=ja(c,u);s.reja((p,x)=>{let m=p/f*2*Math.PI,g=x?a:r,y=x?l:o;return[0,1,2].map(A=>g[A]+(u[A]*Math.cos(m)+d[A]*Math.sin(m))*y)},f,1,h,p=>{let x=(p[0]-r[0])*c[0]+(p[1]-r[1])*c[1]+(p[2]-r[2])*c[2];return[0,1,2].map(m=>p[m]-r[m]-c[m]*x)},1)},cinta(r,a,o,l=0){let h=[0,1,0];for(let f=0;f<r.length;f++){let c=r[f],u=r[f+1];if(u){let d=Math.hypot(u[0]-c[0],u[1]-c[1]);if(!d)continue;let p=-(u[1]-c[1])/d*a/2,x=(u[0]-c[0])/d*a/2;s.cara([c[0]+p,l,c[1]+x],[u[0]+p,l,u[1]+x],[u[0]-p,l,u[1]-x],[c[0]-p,l,c[1]-x],o,h)}if(f&&u){let d=s.v([c[0],l,c[1]],h,o);for(let p=0;p<=8;p++){let x=p*Math.PI/4;s.v([c[0]+Math.cos(x)*a/2,l,c[1]+Math.sin(x)*a/2],h,o),p&&n.push(d,d+p,d+p+1)}}}}};return s}var fv=[[/^(31|32)[0-9NQ]|^CS2/,1.98],[/^73|^7M|^75|^72/,1.88],[/^76/,2.52],[/^77/,3.1],[/^78/,2.88],[/^3[34]/,2.82],[/^35/,2.98],[/^74/,3.25],[/^388/,3.6],[/^M1F/,3],[/^M8|^100|^70M/,1.66],[/^E[79]0/,1.5],[/^CR/,1.35],[/^ER|^EM2/,1.14],[/^AT|^DH[47T]/,1.42]];function $d(i,t,e){let n=jd(),s=i.l,r=i.b,a=fv.find(D=>D[0].test(t)),o=i.w||(a?a[1]:Math.max(.75,s*.05)),l=i.high,h=s<18,f=i.yc||(l?o+(h?.8:1.05):o*1.62+(h?.25:.5)),c=e?32:14,u=[.86,.87,.88,ce.fus],d=[.56,.58,.61,ce.ala],p=[.86,.87,.88,ce.motor],x=[.55,.57,.6,ce.acero],m=[.04,.045,.05,ce.mate],g=Math.min(3.3*o,s*.2),y=Math.min(6.4*o,s*.36),A=[],T=e?[0,.004,.018,.045,.085,.14,.21,.3,.4,.52,.66,.82,1]:[0,.02,.09,.22,.45,1],b=e?[.12,.26,.4,.54,.68,.8,.9,.97,1]:[.3,.6,.85,1];for(let D of T)A.push([-s/2+D*g,D,0]);for(let D of[.33,.66])A.push([-s/2+g+(s-g-y)*D,1,0]);A.push([s/2-y,1,0]);for(let D of b)A.push([s/2-y+D*y,1,D]);let M=([D,$,q])=>{if($<1){let S=Math.sqrt(1-(1-$)**2),v=-.24*o,L=Math.min(1,$*1.02),G=v+(o-v)*(.62*Math.pow(S,1.05)+.38*L*L*(3-2*L)),O=v-(o+v)*Math.pow(S,.92);return[D,o*Math.pow(S,1.06),G,O]}return[D,o*(1-.94*Math.pow(q,1.75)),o*(1-.1*q*q),-o+Math.pow(q,1.45)*o*1.78]},_=A.map(M);n.reja((D,$)=>{let[q,S,v,L]=_[D],G=$/c*2*Math.PI-Math.PI/2,O=(v+L)/2,X=(v-L)/2;return[Math.cos(G)*S,f+O+Math.sin(G)*X,q]},_.length-1,c,u,(D,$,q)=>{let S=q/c*2*Math.PI-Math.PI/2;return[Math.cos(S),Math.sin(S),$<2?-3+$*2:0]},0,1),n.fus=[_.length,c+1],e&&(n.barra([0,f+o*.78,s/2-.05],[0,f+o*.8,s/2+.25],o*.1,o*.08,m,8),l||n.reja((D,$)=>{let q=D/8,S=Math.PI+$/10*Math.PI,v=Math.sin(q*Math.PI);return[Math.cos(S)*o*(.98+.12*Math.sqrt(v)),f-o*.3+Math.sin(S)*o*(.7+.16*Math.sqrt(v))*Math.min(1,.55+v),-s*.17+q*s*.27]},8,10,d,D=>[D[0],D[1]-f,0]));let w=e?18:8,I=(D,$,q,S)=>{if(n.reja((L,G)=>{let[O,X,Q,J,nt]=D[L],ft=G/w*2*Math.PI,yt=.5*(1+Math.cos(ft)),k=5*nt*J*(.2969*Math.sqrt(yt)-.126*yt-.3516*yt*yt+.2843*yt*yt*yt-.1036*yt**4)*(Math.sin(ft)>=0?1:-1)+(q?0:J*.02*4*yt*(1-yt));return q?[k,O,Q+yt*J]:[S*O-(X.n||0)*k*S,(X.y??X)+k*(1-(X.n||0)*.6),Q+yt*J]},D.length-1,w,$,(L,G,O)=>{let X=O/w*2*Math.PI,Q=Math.sin(X)>=0?1:-1,J=Math.cos(X);return q?[Q,0,J*.1]:[0,Q,J*.1]},0,1),D[D.length-1][3]>.3&&!q){let L=n.n}},C=Math.tan((i.sw||27)*uv),B=r/2,F=l?-s*.075:-s*.215,R=l?f+o*.86:f-o*.6,P=l?.02:.095,U=l?r*.092:r*.185,Z=l?r*.09:r*.108,z=l?r*.052:r*.04,V=l?.45:.37,Y=D=>l?F+(D>V?(D-V)*B*.06:0):F+D*B*C,tt=D=>D<V?U+(Z-U)*D/V:Z+(z-Z)*(D-V)/(1-V),rt=D=>R+D*B*P+(l?0:D*D*B*.03),ot=e?[0,.12,V,.55,.75,.9,.965]:[0,V,.965],bt=ot.map(D=>[D*B,rt(D),Y(D),tt(D),l?.15:.135-.035*D]),ct=!l&&!i.nose&&s>17&&!/^(73[2-9F]|72|M8|100|70M|ER|CR19)/.test(t),_t=ct?Math.min(2.6,r*.062):0,Ct=rt(.965),Dt=Y(.965),wt=tt(.965);ct?bt.push([B*.985,{y:Ct+_t*.12,n:.4},Dt+_t*.25,wt*.86,.09],[B*.996,{y:Ct+_t*.45,n:.95},Dt+_t*.55,wt*.62,.08],[B,{y:Ct+_t,n:1},Dt+_t*.98,wt*.34,.07]):bt.push([B*.99,rt(.99),Y(.99)+wt*.12,wt*.7,.08],[B,rt(1),Y(1)+wt*.3,wt*.3,.05]);for(let D of[1,-1])I(bt,$=>ct&&$>=bt.length-2?[1,1,1,ce.cola]:d,0,D);if(e&&!l&&!i.nose&&s>25)for(let D of[1,-1])for(let $ of[.2,.44,.62]){let q=D*$*B,S=rt($)-tt($)*.045,v=Y($)+tt($)*.62,L=tt($)*.62;n.reja((G,O)=>{let X=G/6,Q=O/8*2*Math.PI,J=Math.sin(X*Math.PI)**.6*r*.0062;return[q+Math.cos(Q)*J,S-J*.6+Math.sin(Q)*J*1.5,v+X*L]},6,8,d,G=>[G[0]-q,G[1]-S,0],0,1)}let Gt=i.rear||l,re=l?r*.145:s>60?s*.142:s*.158,xt=f+o*.72,jt=l?r*.15:s*.158,ae=l?s*.3:s*.485-jt*1.28,$t=Gt?.62:.8,_e=[1,1,1,ce.cola];I([[xt-o*.3,0,ae-jt*.12,jt*1.15,.1],[xt+re*.12,0,ae+re*.12*$t,jt*.98,.1],[xt+re*.55,0,ae+re*.55*$t,jt*.7,.095],[xt+re*.96,0,ae+re*.96*$t,jt*.42,.09],[xt+re,0,ae+re*$t+jt*.05,jt*.3,.03]],_e,1),e&&n.cara([.06,f+o*.93,ae-jt*.75],[.06,f+o*.9,ae+jt*.1],[.03,xt+re*.14,ae+re*.14*$t+jt*.02],null,_e,[1,0,0]);let he=l?r*.15:Gt?r*.17:r*.178,Be=l?r*.062:s*.098,Wt=Gt?ae+re*$t-Be*.05:s*.5-Be*1.75,Ye=Gt?xt+re*.97:f+o*.42;for(let D of[1,-1])I([[0,Ye,Wt,Be,.1],[he*.5,Ye+he*.045,Wt+he*.5*(Gt?.35:.62),Be*.72,.1],[he*.96,Ye+he*.09,Wt+he*.96*(Gt?.35:.62),Be*.42,.09],[he,Ye+he*.095,Wt+he*(Gt?.35:.62)+Be*.08,Be*.28,.04]],Gt?d:[.8,.81,.82,ce.ala],0,D);let xe=(D,$,q,S,v,L=e?24:10)=>n.reja((G,O)=>{let X=O/L*2*Math.PI;return[D+Math.cos(X)*S[G][1],$+Math.sin(X)*S[G][1],q+S[G][0]]},S.length-1,L,v,(G,O)=>{let X=S[Math.max(0,O-1)],Q=S[Math.min(S.length-1,O+1)],J=Q[0]-X[0],nt=Q[1]-X[1],ft=Math.hypot(G[0]-D,G[1]-$)||1,yt=J<0?-1:1;return[(G[0]-D)/ft*Math.abs(J)*yt,(G[1]-$)/ft*Math.abs(J)*yt,-nt*yt]},0,1),je=(D,$,q,S,v)=>{xe(D,$,q,[[v*.3,S*.8],[v*.06,S*.8],[0,S*.86]],[.32,.33,.35,ce.mate]),xe(D,$,q,[[0,S*.86],[-v*.012,S*.91],[v*.015,S*.965]],[.8,.81,.83,ce.acero]),xe(D,$,q,[[v*.015,S*.965],[v*.16,S],[v*.4,S*.99],[v*.66,S*.86],[v*.74,S*.8]],p),xe(D,$,q,[[v*.66,S*.62],[v*.8,S*.52],[v*.92,S*.42]],x),xe(D,$,q,[[v*.86,S*.3],[v*1.02,S*.04]],[.3,.29,.28,ce.acero]);let L=n.v([D,$,q+v*.22],[0,0,-1],m),G=e?24:10;for(let O=0;O<=G;O++){let X=O/G*2*Math.PI;n.v([D+Math.cos(X)*S*.8,$+Math.sin(X)*S*.8,q+v*.22],[0,0,-1],m),O&&n.I.push(L,L+O,L+O+1)}if(e){for(let O=0;O<20;O++){let X=O/20*2*Math.PI,Q=X+.2;n.cara([D+Math.cos(X)*S*.24,$+Math.sin(X)*S*.24,q+v*.17],[D+Math.cos(X)*S*.79,$+Math.sin(X)*S*.79,q+v*.17],[D+Math.cos(Q)*S*.79,$+Math.sin(Q)*S*.79,q+v*.21],[D+Math.cos(Q)*S*.24,$+Math.sin(Q)*S*.24,q+v*.21],[.26,.27,.29,ce.acero],[-Math.sin(X)*.5,Math.cos(X)*.5,-1])}xe(D,$,q,[[v*.07,.02],[v*.12,S*.15],[v*.18,S*.25]],[.1,.1,.11,ce.mate],12)}xe(D,$,q,[[v*.72,S*.8],[v*.72,S*.55]],m)},be=(D,$,q,S)=>{for(let v=0;v<6;v++){let L=v*Math.PI/3,G=Math.cos(L),O=Math.sin(L),X=S*.075;n.cara([D+G*S*.12-O*X,$+O*S*.12+G*X,q-.06],[D+G*S*.12+O*X,$+O*S*.12-G*X,q+.06],[D+G*S+O*X,$+O*S-G*X,q+.03],[D+G*S-O*X,$+O*S+G*X,q-.03],[.1,.1,.11,ce.aspa],[0,0,-1])}xe(D,$,q,[[-S*.22,.01],[-S*.1,S*.1],[S*.06,S*.13]],[.7,.71,.73,ce.acero],10)};if(i.rear){let D=Math.max(.45,s*.021),$=s*.125,q=f+o*.42,S=o+D*1.22,v=s*.5-y*.86;for(let L of[1,-1])je(L*S,q,v,D,$),n.caja(Math.min(L*o*.6,L*(S-D*.8)),Math.max(L*o*.6,L*(S-D*.8)),q-.1,q+.1,v+$*.25,v+$*.75,d)}else if(!i.nose)for(let D of i.epos||[.33])for(let $ of[1,-1]){let q=$*D*B;if(i.prop){let S=Math.max(.42,r*.021),v=l?rt(D)-S*.55:rt(D)+.05,L=Y(D)-r*.085,G=r*.072;xe(q,v,L,[[0,S*.5],[.25,S*.82],[r*.05,S],[r*.13,S*.95],[r*.185,S*.35]],p,14),be(q,v,L,G)}else{let S=r*.0325*(i.epos&&i.epos.length>1?.8:1),v=S*3.9,L=Math.max(S+.5,rt(D)-S*1.28),G=Y(D)-v*.56;je(q,L,G,S,v);let O=.14,X=rt(D)+tt(D)*.02;for(let Q of[O,-O])n.cara([q+Q,L+S*.92,G+v*.16],[q+Q,L+S*.7,G+v*.72],[q+Q,X-tt(D)*.05,Y(D)+tt(D)*.55],[q+Q,X,Y(D)+tt(D)*.03],d,[Q,0,0]);n.cara([q+O,L+S*.92,G+v*.16],[q-O,L+S*.92,G+v*.16],[q-O,X,Y(D)+tt(D)*.03],[q+O,X,Y(D)+tt(D)*.03],d,[0,1,-.3])}}i.nose&&be(0,f,-s/2-.1,r*.085),i.rear3&&je(0,xt+re*.3,s*.27,s*.026,s*.15);let Ne=n.I.length,it=r>45,Te=h?.28:it?.62:.52,me=-s/2+Math.min(5.2,s*.135),ue=-s*.005,N=l?o*1.35:Math.max(o*1.25,r*.105);n.barra([0,f-o*.6,me+.1],[0,Te*.8,me],.13,.09,x,8);for(let D of[1,-1])n.rueda(D*Te*.55,Te*.72,me,Te*.72,Te*.42,e?14:8);for(let D of[1,-1]){let $=D*N;n.barra([D*(l?o*.8:N*.98),l?f-o*.5:rt(N/B)-.1,ue-.1],[$,Te,ue],.17,.13,x,8),e&&n.barra([D*o*.5,l?f-o*.7:R,ue],[$,Te*1.9,ue],.08,.08,x,6);let q=it?s>70&&/^77|^74|^388/.test(t)?[-1.45,0,1.45]:[-.75,.75]:[0];it&&n.barra([$,Te,ue+q[0]],[$,Te,ue+q[q.length-1]],.13,.13,x,6);for(let S of q)for(let v of[1,-1])n.rueda($+v*Te*.75,Te,ue+S,Te,Te*.72,e?16:8)}return{g:n,n0:Ne,ojo:[f+o*.4,s/2-o*1.15],yc:f,r:o,L:s,B:r,pta:[-o*.98,f-o*.42,-s/2+(h?o*2.6:Math.min(o*2.5,6.6))],ala:[Y(.33),rt(.33)],nz:g/o,co:y}}var ms={};{let i=[.86,.6,.05,ce.mate],t=[.86,.87,.88,ce.mate],e=[.06,.065,.07,ce.mate],n=[.1,.16,.2,ce.vidrio],s=[.42,.44,.47,ce.mate],r=[.1,.28,.55,ce.mate],a=[.66,.68,.7,ce.lamina],o=[.65,.1,.08,ce.mate],l=(c,u)=>{let d=jd();u(d),ms[c]=d},h=(c,u,d,p=.45,x=.3)=>{for(let m of[u,-u])for(let g of d)c.rueda(m,p,g,p,x,10)},f=(c,u,d,p,x,m,g)=>{c.caja(-u,u,d,d+(p-d)*.45,x,m,g),c.caja(-u*.96,u*.96,d+(p-d)*.45,p-.08,x+.12,m-.05,n),c.caja(-u,u,p-.08,p,x+.05,m,g)};l("tractor",c=>{c.caja(-1.35,1.35,.35,1.15,-2.9,2.9,i),c.caja(-1.2,1.2,1.15,1.35,-2.7,.6,s),f(c,1,1.15,2.15,.8,2.3,i),h(c,1.2,[-1.9,1.9],.55,.4),c.caja(-.9,.9,.7,.9,2.9,2.98,e),c.caja(-.12,.12,2.15,2.35,1.4,1.6,[1,.5,0,ce.luz])}),l("barra",c=>{c.barra([0,.55,-2.1],[0,.5,2.1],.09,.09,o,6),c.caja(-.35,.35,.4,.65,-2.3,-2.05,i),h(c,.3,[.4],.18,.12)}),l("banda",c=>{c.caja(-1,1,.4,1.1,-3.2,2.6,t),f(c,.5,1.1,1.9,1.4,2.5,t),h(c,.9,[-2.1,1.7],.42,.3),c.cara([-.5,3.1,-4.6],[.5,3.1,-4.6],[.5,1,3.6],[-.5,1,3.6],e,[0,1,.3]);for(let u of[.52,-.52])c.barra([u,3.2,-4.6],[u,1.1,3.6],.08,.08,i,6)}),l("carros",c=>{c.caja(-.75,.75,.35,1,-6.6,-4.4,i),f(c,.65,1,1.8,-5.3,-4.4,i),h(c,.65,[-6,-4.9],.36,.25);for(let u=0;u<3;u++){let d=-3.6+u*3.3;c.caja(-.8,.8,.45,.6,d,d+2.7,s),c.caja(-.78,.78,.6,1.85,d+.1,d+2.6,[.5,.53,.57,ce.lamina]),c.caja(-.82,.82,1.85,1.95,d,d+2.7,r),h(c,.68,[d+.4,d+2.2],.25,.16),c.barra([0,.45,d-.7],[0,.45,d],.05,.05,e,5)}}),l("mula",c=>{c.caja(-.75,.75,.35,1,-1.35,1.15,i),f(c,.65,1,1.85,-.2,1.1,i),h(c,.65,[-.85,.65],.36,.25)}),l("carreta",c=>{c.caja(-.8,.8,.45,.6,-1.35,1.35,s),c.caja(-.78,.78,.6,1.85,-1.25,1.25,[.5,.53,.57,ce.lamina]),c.caja(-.82,.82,1.85,1.95,-1.35,1.35,r),h(c,.68,[-.95,.95],.25,.16),c.barra([0,.45,-2],[0,.45,-1.35],.05,.05,e,5)}),l("dolly",c=>{c.caja(-1.3,1.3,.35,.55,-1.7,1.7,s),c.caja(-1.2,1.2,.55,2.55,-1.55,1.5,[.7,.72,.75,ce.lamina]),h(c,1.1,[-1.2,1.2],.26,.18),c.barra([0,.45,-2.4],[0,.45,-1.7],.05,.05,e,5)}),l("gasolina",c=>{f(c,1.2,.75,2.75,-4.6,-2.7,t),c.reja((u,d)=>{let p=d/14*2*Math.PI;return[Math.cos(p)*1.22,2+Math.sin(p)*.95,-2.4+u*6.6]},1,14,t,u=>[u[0],u[1]-2,0],0,1);for(let u of[-2.4,4.2])c.caja(-1.05,1.05,1.3,2.7,u-.03,u+.03,t);c.caja(-1.23,1.23,1.75,2,-1.5,3.4,o),c.caja(-1.1,1.1,.7,1.05,-4.4,4.2,e),h(c,1.05,[-3.8,1.6,2.9],.5,.35)}),l("comida",c=>{f(c,1.15,.7,2.5,-4.2,-2.5,t),c.caja(-1.1,1.1,.65,.9,-4,3.2,e),h(c,1,[-3.3,1.9],.48,.32);for(let u of[.8,-.8])c.barra([u,1,-1.4],[u,2.9,2.4],.09,.09,s,5),c.barra([u,1,2.4],[u,2.9,-1.4],.09,.09,s,5);c.caja(-1.2,1.2,2.9,5,-2.2,3.1,[.8,.82,.84,ce.lamina]),c.caja(-1.1,1.1,2.8,2.95,-3.6,-2.2,s)}),l("planta",c=>{c.caja(-.8,.8,.5,1.7,-1.5,1.4,i),c.caja(-.81,.81,.8,1.4,-1.2,.2,s),h(c,.7,[-1,.9],.32,.2),c.barra([0,.5,-1.5],[0,.4,-2.6],.05,.05,e,5)}),l("escalera",c=>{c.caja(-1,1,.45,1,-2.6,3.6,t),f(c,.95,1,2,2.5,3.6,t),h(c,.9,[-1.6,2.8],.42,.3);for(let u=0;u<14;u++)c.caja(-.75,.75,1+u*.18,1.12+u*.18,2.2-u*.32,2.55-u*.32,s);for(let u of[.8,-.8])c.cara([u,1.05,2.5],[u,2,2.5],[u,4.55,-2.2],[u,3.6,-2.2],a,[u,0,0]);c.caja(-.85,.85,3.4,3.55,-3.6,-2.1,s);for(let u of[.85,-.85])c.caja(u-.03,u+.03,3.55,4.6,-3.6,-2.1,a)}),l("bus",c=>{c.caja(-1.45,1.45,.35,1.15,-6.8,6.8,r),c.caja(-1.43,1.43,1.15,2.55,-6.78,6.78,n),c.caja(-1.45,1.45,2.55,3.05,-6.8,6.8,t);for(let u=-6.8;u<6.9;u+=2.26)for(let d of[1.44,-1.44])c.caja(d-.03,d+.03,1.15,2.55,u-.09,u+.09,t);h(c,1.25,[-4.2,4.1],.5,.35)}),l("cargador",c=>{c.caja(-1.7,1.7,.4,.95,-4.4,4.6,i),c.caja(-1.75,1.75,3,3.25,-4.7,-2.4,s),c.caja(-1.7,1.7,2.95,3.15,-1.9,4.4,s);for(let u of[1.45,-1.45])c.barra([u,.95,-1.6],[u,2.95,3.6],.12,.12,i,5),c.barra([u,.95,3.6],[u,2.95,-1.6],.12,.12,i,5),c.barra([u,.95,-3.5],[u,3,-3.5],.14,.14,i,5);f(c,.5,3.25,4.7,-4.4,-3.4,t),h(c,1.5,[-3.2,3.2],.5,.4),c.caja(-1.35,1.35,3.15,5.1,-1.2,1.9,[.72,.74,.76,ce.lamina])}),l("contenedor",c=>{for(let u=0;u<2;u++){let d=-3.6+u*3.8;c.caja(-1.3,1.3,.35,.55,d,d+3.4,s),c.caja(-1.2,1.2,.55,2.55,d+.15,d+3.2,[.7,.72,.75,ce.lamina]),h(c,1.1,[d+.5,d+2.9],.26,.18)}}),l("persona",c=>{for(let u of[.1,-.1])c.caja(u-.075,u+.075,0,.82,-.08,.08,[.06,.08,.14,ce.mate]);c.caja(-.22,.22,.8,1.42,-.13,.13,[.75,.95,.1,ce.mate]),c.caja(-.225,.225,1.02,1.1,-.135,.135,[.9,.9,.9,ce.mate]);for(let u of[.27,-.27])c.caja(u-.05,u+.05,.8,1.4,-.07,.07,[.95,.42,.04,ce.mate]);c.reja((u,d)=>{let p=u/8*2*Math.PI,x=(d/4-.5)*Math.PI;return[Math.cos(p)*Math.cos(x)*.12,1.58+Math.sin(x)*.14,Math.sin(p)*Math.cos(x)*.12]},8,4,[.92,.92,.9,ce.mate],u=>[u[0],u[1]-1.58,u[2]],1)}),l("cono",c=>{c.caja(-.18,.18,0,.04,-.18,.18,e),c.barra([0,.04,0],[0,.7,0],.13,.03,[.95,.25,.03,ce.mate],8),c.barra([0,.36,0],[0,.5,0],.092,.065,[.92,.92,.92,ce.mate],8)}),l("tunel",c=>{let u=[.74,.76,.78,ce.lamina];c.caja(-1.5,1.5,-.25,.05,-1,0,s);for(let d of[1.5,-1.5])c.cara([d,.05,-1],[d,.05,0],[d,.95,0],[d,.95,-1],u,[d,0,0]),c.cara([d*.97,.95,-1],[d*.97,.95,0],[d*.97,2.15,0],[d*.97,2.15,-1],n,[d,0,0]),c.cara([d,2.15,-1],[d,2.15,0],[d,2.7,0],[d,2.7,-1],u,[d,0,0]);c.cara([-1.55,2.7,-1],[1.55,2.7,-1],[1.55,2.7,0],[-1.55,2.7,0],[.8,.82,.84,ce.lamina],[0,1,0]),c.cara([-1.5,-.25,-1],[1.5,-.25,-1],[1.5,-.25,0],[-1.5,-.25,0],s,[0,-1,0])}),l("cabina",c=>{let u=[.78,.8,.82,ce.lamina];c.reja((p,x)=>{let m=p/12*2*Math.PI;return[Math.cos(m)*1.95,x?2.85:-.25,Math.sin(m)*1.95]},12,1,u,p=>[p[0],0,p[2]],1);let d=c.v([0,3.05,0],[0,1,0],u);for(let p=0;p<=12;p++){let x=p/12*2*Math.PI;c.v([Math.cos(x)*1.95,2.85,Math.sin(x)*1.95],[0,1,0],u),p&&c.I.push(d,d+p,d+p+1)}c.caja(-1.55,1.55,-.2,2.65,-2.6,-1.4,e),c.caja(-1.35,1.35,0,2.5,-2.66,-2.55,[.85,.7,.45,ce.luz])}),l("pata",c=>{c.caja(-1.2,-.95,0,1,-.15,.15,s),c.caja(.95,1.2,0,1,-.15,.15,s)}),l("bogie",c=>{c.caja(-1.3,1.3,.45,.75,-.3,.3,i);for(let u of[.95,-.95])c.rueda(u,.45,0,.45,.35,12)}),l("rotonda",c=>{c.reja((d,p)=>{let x=d/14*2*Math.PI;return[Math.cos(x)*2.3,p?7.9:4,Math.sin(x)*2.3]},14,1,[.8,.82,.84,ce.lamina],d=>[d[0],0,d[2]],1);let u=c.v([0,8.2,0],[0,1,0],a);for(let d=0;d<=14;d++){let p=d/14*2*Math.PI;c.v([Math.cos(p)*2.3,7.9,Math.sin(p)*2.3],[0,1,0],a),d&&c.I.push(u,u+d,u+d+1)}c.barra([0,0,0],[0,4.1,0],.75,.75,[.6,.61,.62,ce.muro],10)})}function Bs(i={}){let t=new ke({vertexColors:!0,side:qe,...i});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aca;varying vec3 vAca;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAca=aca;`),e.fragmentShader=`varying vec3 vAca;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vAca.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAca.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vAca.z;")},t.customProgramCacheKey=()=>"mundo",t}function Bi(i,t=()=>!0,e,n){let s=[],r=[],a=[],o=[],l=[],h=[],f=new Map,c=e||((x,m,g)=>[x,m,g]),u=x=>{let m=f.get(x);return m!==void 0||(m=s.length/3,f.set(x,m),s.push(...c(i.P[x*3],i.P[x*3+1],i.P[x*3+2])),r.push(...c(i.N[x*3],i.N[x*3+1],i.N[x*3+2],1)),a.push(i.C[x*4],i.C[x*4+1],i.C[x*4+2]),o.push(...Yd[i.C[x*4+3]]||Yd[0]),n&&l.push(...n(x))),m};for(let x=0;x<i.I.length;x+=3){let m=i.I[x],g=i.I[x+1],y=i.I[x+2];if(!t(i.C[m*4+3],m))continue;m=u(m),g=u(g),y=u(y);let A=[s[g*3]-s[m*3],s[g*3+1]-s[m*3+1],s[g*3+2]-s[m*3+2]],T=[s[y*3]-s[m*3],s[y*3+1]-s[m*3+1],s[y*3+2]-s[m*3+2]],b=ja(A,T);b[0]*(r[m*3]+r[g*3]+r[y*3])+b[1]*(r[m*3+1]+r[g*3+1]+r[y*3+1])+b[2]*(r[m*3+2]+r[g*3+2]+r[y*3+2])<0?h.push(m,y,g):h.push(m,g,y)}let d=new Ge,p=(x,m,g)=>d.setAttribute(x,new pe(m,g));return p("position",s,3),p("normal",r,3),p("color",a,3),p("aca",o,3),n&&p("uv",l,2),d.setIndex(h),d}var xc=class{constructor(t,e,n=16){this.m={};for(let s in ms){let r=new ni(Bi(ms[s]),e,s==="cono"?90:n);r.frustumCulled=!1,r.count=0,r.castShadow=s!=="cono",r.instanceMatrix.setUsage(Us),t.add(r),this.m[s]=r}}empieza(){for(let t in this.m)this.m[t].count=0}pon(t,e,n,s,r,a=0){let o=this.m[t],l=o.count;if(l>=o.instanceMatrix.count)return;let h=Math.hypot(s,r)||1,f=-s/h,c=-r/h,u=o.instanceMatrix.array,d=l*16;u[d]=c,u[d+1]=0,u[d+2]=-f,u[d+3]=0,u[d+4]=0,u[d+5]=1,u[d+6]=0,u[d+7]=0,u[d+8]=f,u[d+9]=0,u[d+10]=c,u[d+11]=0,u[d+12]=e,u[d+13]=a,u[d+14]=n,u[d+15]=1,o.count=l+1}termina(){for(let t in this.m){let e=this.m[t];e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}};var vu={LA:["LATAM","#2a0f87","#e4003b"],"4C":["LATAM","#2a0f87","#e4003b"],AV:["avianca","#d3222a","#d3222a"],JA:["JetSMART","#0e2a5c","#e4002b"],P5:["Wingo","#5a2d91","#5a2d91"],CM:["Copa Airlines","#14509f","#14509f"],DL:["DELTA","#0b1f3f","#a71930"],LH:["Lufthansa","#0b2359","#0b2359"],UX:["AirEuropa","#1f6fb2","#1f6fb2"],DM:["arajet","#5b2a86","#e2527a"],VE:["CLIC","#0c8f6e","#0c8f6e"],"9R":["SATENA","#1a4f8b","#1a4f8b"],AA:["American","#5f6b76","#0d5aa7"],UA:["UNITED","#0b3b8c","#0b3b8c"],IB:["IBERIA","#c8102e","#c8102e"],AF:["AIRFRANCE","#0b2359","#0b2359"],KL:["KLM","#00a1de","#00a1de"],AM:["AEROMEXICO","#0b2343","#0b2343"],TK:["TURKISH","#c70a0c","#c70a0c"],AC:["AIR CANADA","#111","#d22630"],NK:["spirit","#222","#f5d000"],B6:["jetBlue","#003876","#003876"]},gu={};function dv(i,t,e,n){let s=(vu[i]?i:"")+e;if(gu[s])return gu[s];let r=2048,a=512,o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d"),[h,f,c]=vu[i]||["","#5a6672","#5a6672"];l.fillStyle="#f5f6f7",l.fillRect(0,0,r,a),l.fillStyle="#cfd4d8",l.fillRect(0,0,r,a*.1),l.fillRect(0,a*.9,r,a*.1);let u=p=>Math.asin(Math.max(-1,Math.min(1,p/n)))/(2*Math.PI)+.25;for(let p of[0,1]){l.save(),p&&(l.translate(r,0),l.rotate(Math.PI),l.translate(0,-a));let x=p?y=>r-y*r:y=>y*r,m=y=>a-y*a;l.fillStyle=c,l.beginPath(),[[.8,u(-n*.95)],[.9,.5],[1,.5],[1,0],[.86,0]].forEach(([y,A],T)=>l[T?"lineTo":"moveTo"](x(y),m(A))),l.fill(),l.fillStyle="#17202b";for(let y=t?.11:.15;y<(t?.83:.8);y+=.53/e*(t?1.05:1)){let A=x(y);l.beginPath(),l.roundRect(A-3.4,m(u(n*.36)),6.8,(u(n*.36)-u(n*.15))*a,3),l.fill()}l.strokeStyle="#8b939b",l.lineWidth=2;for(let y of t?[7/e,.33,.62,.85]:[5/e,.84]){let A=1/e*r;l.strokeRect(x(y)-A/2,m(u(n*.62)),A,(u(n*.62)-u(-n*.3))*a)}if(h){l.fillStyle=f,l.textBaseline="middle",l.textAlign="left";let y=Math.min(.34,h.length*.034)*r,A=.115*a;l.font=`700 ${A}px system-ui,sans-serif`;let T=l.measureText(h).width,b=p?x(t?.16:.185)-y:x(t?.16:.185);l.save(),l.translate(b,m(u(n*.66))),l.scale(y/T,1),l.fillText(h,0,0),l.restore()}l.fillStyle="#10161e";for(let y of[[[.0165,.493],[.0285,.493],[.0305,.425],[.0205,.42]],[[.0215,.412],[.0315,.417],[.0365,.372],[.028,.362]],[[.0295,.357],[.0375,.366],[.0425,.35],[.0365,.338]]])l.beginPath(),y.forEach(([A,T],b)=>l[b?"lineTo":"moveTo"](x(A),m(T))),l.closePath(),l.fill();l.restore()}let d=new fi(o);return d.colorSpace=nn,d.anisotropy=8,gu[s]=d}var pv={A319:["319",33.8,35.8,25,.33],A320:["320",37.6,35.8,25,.33],A321:["321",44.5,35.8,25,.33],B737:["73H",39.5,34.3,25,.31],B7M8:["7M8",39.5,35.9,25,.31],B788:["788",56.7,60.1,32,.35],B789:["789",62.8,60.1,32,.35],A332:["332",58.8,60.3,30,.33],A333:["333",63.7,60.3,30,.33],A359:["359",66.8,64.8,31,.34],B763:["763",54.9,47.6,31,.33],B772:["772",63.7,60.9,31,.33]};function Zd(i,t){let e=(i||"").toUpperCase(),n=/\bA ?(319|320|321|332|333|359)/.exec(e);return n?"A"+n[1]:/A33\d/.test(e)?"A332":/A35\d/.test(e)?"A359":/787-?(9|10)|B789/.test(e)?"B789":/787|B78/.test(e)?"B788":/B76|767/.test(e)?"B763":/B77|777/.test(e)?"B772":/MAX|7M8/.test(e)?"B7M8":/B73|737/.test(e)?"B737":t?"B788":"A320"}var _u={},xu=null;function mv(i){if(_u[i])return _u[i];let[t,e,n,s,r]=pv[i],a=e>50,o=a?5.4:3.95,l=$d({l:e,b:n,sw:s,epos:[r],yc:o},t,1),h=l.g,[f,c]=h.fus,u=(p,x,m,g)=>g?[-p,x,-m]:[-p,x,-m-e/2],d=p=>p===ce.cola;return _u[i]={l:e,b:n,r:l.r,yc:o,ancho:a,fus:Bi(h,(p,x)=>x<f*c,u,p=>[(h.P[p*3+2]+e/2)/e,1-p%c/(c-1)]),cola:Bi(h,(p,x)=>x>=f*c&&d(p),u),res:Bi(h,(p,x)=>x>=f*c&&!d(p),u)}}function Jd(i){let t=mv(i),e=new tn,{l:n,r:s,ancho:r}=t;xu=xu||Bs();let a=new ke({color:"#fff",roughness:.3,metalness:.06}),o=new ke({color:"#5a6672",roughness:.32,side:qe});for(let[l,h]of[[t.fus,a],[t.cola,o],[t.res,xu]]){let f=new se(l,h);f.castShadow=!0,f.matrixAutoUpdate=!1,e.add(f)}return e.userData={tipo:i,r:s,l:n,b:t.b,ancho:r,p:r?7:5,ponAero(l){e.userData.al!==l&&(e.userData.al=l,a.map=dv(l,r,n,s),a.needsUpdate=!0,o.color.set((vu[l]||[])[2]||"#5a6672"))}},e.userData.ponAero(""),e}var de={22:{x:5.8,s:-1,r:1,fijo:[[6.4,-30.2],[-22,-39.7]],D:[-28,-39],f:[.707,.707],esc:[4,-5.5]},24:{x:44.4,s:-1,r:1,fijo:[[44.4,-37.5]],D:[37,-43],f:[0,1],esc:[7,0]},27:{x:132,s:-1,r:-1,fijo:[[132,-39.5]],D:[124.5,-45],f:[0,1],esc:[7,0]},17:{x:28.5,s:1,r:1,fijo:[[28.5,36]],D:[36,41.5],f:[0,-1],esc:[-7,0]},15:{x:94.4,s:1,r:1,fijo:[[94.4,34]],D:[102,40],f:[0,-1],esc:[-7,0]},19:{x:5.8,s:1,r:0,fijo:[[6.4,33],[-8.5,33]],D:[-14,53],f:[1,0],esc:[0,-7]},20:{x:0,s:0,r:0,fijo:[[-21,0]],D:[-26.5,5],f:[1,0],esc:[0,-7]}},gi=26,an={B6:{x:1.6,z:-6,e:"z",a:3.2},B7:{x:1.6,z:7.6,e:"z",a:3.2},B5:{x:40.5,z:-11.95,e:"x",a:4.7},B3:{x:55.4,z:-11.15,e:"x",a:6.3},B1:{x:143.3,z:-11,e:"x",a:6.6},B8:{x:23.3,z:12.15,e:"x",a:4.3},B9:{x:55.4,z:11.3,e:"x",a:6},B10:{x:132.5,z:11.4,e:"x",a:5.8},B4:{x:50.85,z:-.7,e:"z",a:5.3},B2:{x:127.5,z:6.1,e:"z",a:7},A21:{x:36,z:-9.6,e:"z",a:1.8},A18:{x:36,z:10,e:"z",a:1.8}},De={A16:{x:33.8,z:-3.9,e:"x",a:2.2},A17:{x:37,z:-1.6,e:"z",a:2.2},A22:{x:37,z:2.4,e:"z",a:2.2},A23:{x:33.8,z:4.1,e:"x",a:2.8},A13:{x:46.8,z:-5.9,e:"z",a:2.4},A10:{x:80.7,z:-5.9,e:"z",a:2.4}},Sn={A24:{x:47.3,z:5.8,e:"z",a:2.4},A20:{x:95,z:5.8,e:"z",a:2.4},A1:{x:129.8,z:-6.8,e:"z",a:2.4},A12:{x:49.5,z:-4.75,e:"x",a:2.2},A28:{x:82,z:5.8,e:"z",a:2.4},A3:{x:96.4,z:-1.7,e:"x",a:2.4},A4:{x:96.4,z:-4.8,e:"x",a:2.2},A5:{x:94,z:2.4,e:"z",a:2.4},A27:{x:65.3,z:4.1,e:"x",a:3.3},A29:{x:86.4,z:4.1,e:"x",a:3.3}},Rn={A14:{x:33.8,z:-12.9,e:"x",a:1.8},A15:{x:33.8,z:-7.2,e:"x",a:1.8},A7:{x:88.6,z:-7.6,e:"x",a:1.8},A8:{x:88.6,z:-12.9,e:"x",a:1.8}},Ur={x:5.1,A:[4.9,7.6],B:[-1.35,1.35]},on={PA:{x:5.1,z:6.25,e:"x",a:2.6},PB:{x:5.1,z:0,e:"x",a:2.6}},_n={};for(let i in de){let t=de[i];_n["D"+i]=t.s?{x:t.x,z:t.s*14.3,e:"z",a:2.6,f:0,p:i}:{x:0,z:0,e:"x",a:2.6,f:0,p:i},t.r&&(_n["E"+i]={x:t.x,z:t.s*14.3,e:"z",a:2.6,f:1,p:i})}var $a={T:[[0,3.2,-6,2.2]],P:[[0,3.2,2.2,7.6]],R0:[[0,3.2,-14.3,-6],[3.2,40.5,-14.3,-9.6]],R1:[[40.5,55.4,-14.3,-9.6],[48.2,53.5,-9.6,-.7]],R2:[[55.4,92,-14.3,-8],[92,124,-14.3,-5.3],[124,143.3,-14.3,-7.7],[124,131,-7.7,6.1]],R3:[[143.3,150,-14.3,-7.7]],L0:[[0,3.2,7.6,14.3],[3.2,23.3,10,14.3]],L1:[[23.3,55.4,10,14.3],[48.2,53.5,-.7,10]],L2:[[55.4,92,8.3,14.3],[92,124,7.1,14.3],[124,132.5,8.5,14.3],[124,131,6.1,8.5]],L3:[[132.5,150,8.5,14.3]],H:[[3.2,39.6,-9.6,10]]},Kd={R:[[0,-12],[38,-12],[56,-11.2],[89,-11.2],[93,-12.4],[122,-12.4],[126,-11],[150,-11]],L:[[0,12.15],[52,12.15],[57,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[150,11.4]]},Nr=(i,t)=>{let e=Kd[i];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let s=e[n-1],r=e[n];return s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])}return e[e.length-1][1]};function gv(i,t,e){let n=[[t,Nr(i,t),0,0,1.3]],s=Kd[i].filter(r=>r[0]>Math.min(t,e)+.5&&r[0]<Math.max(t,e)-.5);e<t&&s.reverse();for(let r of s)n.push([r[0],r[1],0,0,1.3]);return n.push([e,Nr(i,e),0,0,1.3]),n}function Qd(i,t){let e=de[i],n=t?-.1:-1.25,s=e.fijo,r=e.s*16.5,a=[];a.push([e.D[0],e.D[1],0,n,.25]);for(let o=s.length-1;o>=0;o--)a.push([s[o][0],s[o][1],0,o===s.length-1?n*.45:n*.2,.7]);return e.s?a.push([e.x,r,0,0,.7],[e.x,e.s*14.3,0,0,.6]):a.push([0,0,0,0,.6]),a}function tp(i,t,e,n){let s=Qd(i,t),r=s.length,a,o=de[i];o.s?(a={s:o.s<0?"R":"L",x:o.x},s.push([o.x,Nr(a.s,o.x),0,0,1])):(a={s:"T",x:1.6},s.push([1.6,0,0,0,.5]));let l=h=>{let f=gv(a.s,a.x,h);f.shift(),s.push(...f),a.x=h};for(let h of n){let f=an[h];if(f)if(h==="B6"||h==="B7"){let c=h==="B6"?"R":"L";a.s==="T"?(s.push([f.x,f.z,0,0,.8],[1.6,Nr(c,1.6),0,0,1]),a={s:c,x:1.6}):(l(1.6),s.push([f.x,f.z,0,0,.8]),a={s:"T",x:1.6})}else if(f.e==="z"){l(f.x);let c=a.s==="R"?"L":"R";s.push([f.x,f.z,0,0,.85],[f.x,Nr(c,f.x),0,0,1.2]),a={s:c,x:f.x}}else l(f.x),s[s.length-1][1]=f.z,s[s.length-1][4]=.85}return a.s==="T"&&(a={s:e[e.length-1]==="R3"?"R":"L",x:1.6},s.push([1.6,Nr(a.s,1.6),0,0,1])),l(150),{P:s,tope:r-1}}var Oe={22:{f:1,r:[.3,33.6,-14,-1.7],bl:[{a:-3.4,x0:10.5,x1:31.5,z0:-12.6,z1:-5.2}],g:5.8},24:{f:1,r:[34.1,88.4,-14,-6.1],bl:[{a:-7.1,x0:50,x1:87,z0:-12.9,z1:-8.6}],g:44.4},27:{f:1,r:[88.8,143,-14,-7],bl:[{a:-8,x0:92,x1:126,z0:-12.9,z1:-9.4}],g:132},17:{f:1,r:[22.1,61.8,6,14],bl:[{a:7,x0:35,x1:60,z0:8.5,z1:12.9}],g:28.5},15:{f:1,r:[62.2,97,6,14],bl:[{a:7,x0:64.5,x1:88,z0:8.5,z1:12.9}],g:94.4},P:{f:0,r:[3.3,35.9,-9.5,9.9],bl:[{a:-2.3,x0:8,x1:34.5,z0:-8.7,z1:-3.8},{a:3,x0:8,x1:34.5,z0:4.5,z1:9.2}],g:5}},Fr=3.3;function ep(i){let t=[];for(let r of i.bl)for(let a=r.x0;a<=r.x1+.01;a+=Fr)for(let o of[-1,1])for(let l=r.z0;l<=r.z1+.01;l+=.62)t.push([a+o*1.15,l,a+o*.42,o,r.a,1]);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=t.length-1;r>0;r--){let a=Math.floor(n()*(r+1));[t[r],t[a]]=[t[a],t[r]]}let s=t.length;for(let r=0;r<160;r++){let a=i.bl[r%i.bl.length],o=a.x0-1.4+n()*(a.x1-a.x0),l=(n()-.5)*1.3;t.push([o,a.a+l,o,n()*6.28,a.a,0])}return t.sillas=s,t}var ge=(i,t,e=1)=>[i,t,1,0,e];function vc(i,t){let e=[ge(150,11.6,1.6),ge(99,11.6,1.4),ge(99,4.1,.75)],n=[ge(150,-3.6,1.8),ge(103,-3.6,1.4),ge(98,-4.8,.7),ge(96.4,-4.8,.7)];if(i==="27")return[ge(150,-3.6,1.8),ge(129.8,-3.6,1),ge(129.8,-6.8,.7),ge(129.8,-8,.4)];if(i==="15")return[...e,ge(95,4.1,.8),ge(95,5.8,.7),ge(95,7,.4)];let s=t==="nal"?e:[ge(150,-3.6,1.8),ge(100,-3.4,1.2),ge(98,-1.7,.7),ge(94,-1.7,.6),ge(94,2.4,.7),ge(94,4.1,.7)],r=[...s,ge(37,4.1,.7),ge(37,2.4,.6)];if(i==="17")return t==="nal"?[...e,ge(33.8,4.1,.8),ge(31.5,4.1,.5),ge(31.5,7,.4)]:[...s,ge(47.3,4.1,.7),ge(47.3,5.8,.7),ge(47.3,7,.4)];let a=t==="nal"?[...r,ge(37,-1.6,.6)]:[...n,ge(49.5,-4.75,.6)];return i==="22"?[...a,ge(37,t==="nal"?-3.9:-4.3,.6),ge(33.8,-3.9,.6),ge(32.6,-3.9,.4)]:i==="24"?t==="nal"?[...a,ge(37,-4.6,.6),ge(46.8,-4.6,.6),ge(46.8,-5.9,.7),ge(46.8,-7.1,.4)]:[...n,ge(80.7,-4.8,.7),ge(80.7,-5.9,.7),ge(80.7,-7.1,.4)]:[...r,ge(37,.4,.4),ge(32.6,.4,.3),[22.6,.4,0,0,.3],[20.4,.4,0,0,.4]]}var np=i=>{let t={...De,...Sn};return Object.keys(t).filter(e=>i.some(n=>n[2]>.9&&Math.hypot(n[0]-t[e].x,n[1]-t[e].z)<.3))};function ip(i,t,e,n){let s=de[i],r=[];if(i==="20")r.push([6.9,n,0,0,.4],[6.9,0,0,0,.4],[5.1,0,0,0,.5],[1.6,0,0,0,.6]);else if(i==="19")r.push([6.9,n,0,0,.4],[6.9,6.25,0,0,.4],[5.1,6.25,0,0,.5],[1.6,6.25,0,0,.6],[1.6,7.6,0,0,.8],[1.6,12.15,0,0,1],[5.8,12.15,0,0,.8]);else{let o=s.x,l=s.s,h=s.r,f=c=>l*c;r.push([o,n+l*.6,1,0,.3],[o,f(12),1,0,.35],[o,f(14.3),1,0,.5],[o,f(17.6),1,0,.6],[o+h*2.2,f(17.6),1,0,.6],[o+h*(2.2+gi),f(17.6),.5,0,.6],[o+h*(3.6+gi),f(17.6),.5,0,.4],[o+h*(3.6+gi),f(15.5),.5,0,.4],[o+h*(2.2+gi),f(15.5),.5,0,.6],[o+h*2.2,f(15.5),0,0,.6])}let a=Qd(i,t).reverse();if(s.r&&a.splice(0,1),e){let o=s.fijo[s.fijo.length-1],[l,h]=s.esc;a.pop(),a.push([o[0]+l*.25,o[1]+h*.25,0,-.6,.4],[o[0]+l*1.5,o[1]+h*1.5,0,-4.7,.4],[o[0]+l*2,o[1]+h*2,0,-4.7,.4])}return r.push(...a),r}function zi(i){let t=i.length,e=new Float32Array(t),n=[],s=(r,a)=>{let o=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(o,l)||1;return[o/h,l/h]};for(let r=1;r<t;r++)e[r]=e[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1],(i[r][2]-i[r-1][2])*4+i[r][3]-i[r-1][3]);for(let r=0;r<t;r++){let a=r?s(i[r-1],i[r]):s(i[0],i[1]),o=r<t-1?s(i[r],i[r+1]):a,l=-(a[1]+o[1]),h=a[0]+o[0],f=Math.hypot(l,h);if(f<.3)l=-a[1],h=a[0];else{let c=Math.max(.6,f/2);l=l/f/c,h=h/f/c}n.push([l*i[r][4],h*i[r][4]])}return{P:i,S:e,O:n,L:e[t-1]}}function Ki(i,t,e,n){let{P:s,S:r,O:a}=i,o=1,l=s.length;for(t=Math.max(0,Math.min(i.L,t));o<l-1&&r[o]<t;)o++;let h=s[o-1],f=s[o],c=r[o]>r[o-1]?(t-r[o-1])/(r[o]-r[o-1]):0,u=a[o-1],d=a[o],p=h[0]+u[0]*e,x=h[1]+u[1]*e,m=f[0]+d[0]*e,g=f[1]+d[1]*e;return n.x=p+(m-p)*c,n.z=x+(g-x)*c,n.f=h[2]+(f[2]-h[2])*c,n.h=h[3]+(f[3]-h[3])*c,n.g=Math.atan2(m-p,g-x),n}var _i=13.15,Ke=14.05,_v=[[150,-14.3],[158,-26.8],[672.1,-35.1],[912.2,-35.6],[912.5,-6],[858,-4.4],[858,8.4],[759.3,9],[685.6,-3.5],[600.7,9.5],[589.6,31.1],[589.6,66.4],[406.6,67.1],[396.3,68.1],[387.2,72.9],[377.5,83.3],[372.5,94.9],[373,187.7],[314.9,188.8],[315.5,238.1],[354.8,237.4],[357,329.9],[247.8,332.2],[-6.3,332.9],[-7,293.9],[64.3,291.3],[226.7,289.7],[242.2,286.3],[255.7,279.6],[265.2,272.2],[272.4,265.3],[277.5,257.1],[282.9,245.6],[285.7,234.1],[285.3,159.8],[287.3,82.7],[285.9,64.6],[283.8,54.5],[280.4,47.1],[275.5,39.2],[268.5,31.7],[260.8,25.2],[252.7,19.7],[243.3,15.1],[228.3,14.3],[150,14.3]];function sp(i,t,e,n,s){let r=new tn,a=new i;s.add(r);let o=(R,P={})=>new ke({color:R,roughness:.5,...P}),l=R=>(R.wrapS=R.wrapT=wi,R),h=l(t(64,64,(R,P)=>{let U=R.createLinearGradient(0,0,P,0);U.addColorStop(0,"#c9ccce"),U.addColorStop(.12,"#f3f4f4"),U.addColorStop(.5,"#eceeee"),U.addColorStop(.88,"#f3f4f4"),U.addColorStop(1,"#b9bdc0"),R.fillStyle=U,R.fillRect(0,0,P,P)})),f=l(t(256,256,(R,P)=>{R.fillStyle="#d3d5d5",R.fillRect(0,0,P,P);for(let U=0;U<900;U++){let Z=180+Math.random()*50|0;R.fillStyle=`rgba(${Z},${Z},${Z},.18)`,R.fillRect(Math.random()*P,Math.random()*P,3,14)}R.fillStyle="#a9adaf";for(let U=0;U<8;U++)R.fillRect(U*32,0,2,P);R.fillRect(0,0,P,2)})),c={blanco:o("#eef0f0",{roughness:.42,metalness:.12}),lamina:o("#ffffff",{map:h,roughness:.42,metalness:.2}),techo:o("#ffffff",{map:f,roughness:.75}),alero:o("#dfe1e1",{roughness:.8}),vid:o("#24435a",{roughness:.07,metalness:.55,emissive:"#ffdca6",emissiveIntensity:0}),aire:o("#b4b9bb",{roughness:.6,metalness:.25}),rej:o("#4b5155",{roughness:.8}),puenteV:Bs()},u={vid:c.vid.clone(),blanco:c.blanco.clone(),techo:c.techo.clone(),muro:o("#a9acad",{roughness:.85})},d=(R,P,U,Z,z,V,Y,tt=1)=>{let rt=new Ve(Math.abs(U-P),Math.abs(z-Z),Math.abs(Y-V));rt.translate((P+U)/2,(Z+z)/2,(V+Y)/2);let ot=rt.attributes.position,bt=rt.attributes.normal,ct=rt.attributes.uv;for(let _t=0;_t<ot.count;_t++){let Ct=Math.abs(bt.getX(_t))>.5?ot.getZ(_t):ot.getX(_t),Dt=Math.abs(bt.getY(_t))>.5?ot.getZ(_t):ot.getY(_t);ct.setXY(_t,Ct/tt,Dt/tt)}a.pon(R,rt)},p=4.7,x=4.7+4;for(let R of[-1,1]){let P=(U,Z)=>R<0?[-Z,-U]:[U,Z];for(let[U,Z]of[[p-.62,p+.12],[x-1,x+.12]])d(c.blanco,-.35,150,U,Z,...P(14.3,14.3+.38));for(let[U,Z]of[[p+.12,x-1],[x+.12,_i]])d(c.vid,0,150,U,Z,...P(14.3+.07,14.3+.13));for(let U=0;U<=150;U+=3.8)if(!Object.values(de).some(Z=>Z.s===R&&Math.abs(Z.x-U)<1.9))for(let[Z,z]of[[p+.12,x-1],[x+.12,_i]])d(c.blanco,U-.05,U+.05,Z,z,...P(14.3+.13,14.3+.3));d(c.blanco,-2,150,_i,Ke,...P(14.3+1.5,14.3+2)),d(c.alero,-2,150,_i,_i+.08,...P(14.3-.2,14.3+1.9))}for(let[R,P]of[[p-.62,p+.12],[x-1,x+.12]])d(c.blanco,-.4,0,R,P,-14.3-.38,14.3+.38);for(let[R,P]of[[p+.12,x-1],[x+.12,_i]]){d(c.vid,-.13,-.07,R,P,-14.3,R<x?-1.35:14.3),R<x&&d(c.vid,-.13,-.07,R,P,1.35,14.3);for(let U=-14.3;U<=14.3;U+=3.575)(Math.abs(U)>1.5||R>x)&&d(c.blanco,-.3,-.13,R,P,U-.05,U+.05)}d(c.blanco,-2,-1.5,_i,Ke,-14.3-2,14.3+2),d(c.alero,-2,.2,_i,_i+.08,-14.3,14.3),d(c.techo,-1.6,150,Ke-.25,Ke-.12,-14.3-1.6,14.3+1.6,6);for(let R=9;R<136;R+=18)d(c.blanco,R,R+13,Ke-.12,Ke+.55,-1.5,1.5),d(c.vid,R+.25,R+12.75,Ke+.55,Ke+.72,-1.25,1.25);[[14,-8,5],[33,8.5,4],[41,8.5,3],[58,-9,6],[76,8,5],[87,-8.5,3.4],[104,8.6,6],[121,-8.4,5],[134,8.2,3.6]].forEach(([R,P,U])=>{d(c.aire,R,R+U,Ke-.1,Ke+1.5,P-1.3,P+1.3),d(c.rej,R+.3,R+U-.3,Ke+.3,Ke+1.2,P-1.33,P+1.33);for(let Z=R+1;Z<R+U-.6;Z+=1.7){let z=new bn(.6,.6,.18,14);z.translate(Z,Ke+1.58,P),a.pon(c.rej,z)}});for(let R of[-5.2,5.2])d(c.aire,6,142,Ke-.1,Ke+.22,R-.3,R+.3);for(let R in de){let P=de[R];if(!P.r)continue;let U=P.s,Z=P.r>0?P.x-2.3:P.x-gi-4.5,z=P.r>0?P.x+gi+4.5:P.x+2.3,V=(tt,rt)=>U<0?[-rt,-tt]:[tt,rt],Y=19;for(let[tt,rt,ot]of[[c.lamina,p-.9,p+.75],[c.vid,p+.75,p+2.1],[c.lamina,p+2.1,x+.75],[c.vid,x+.75,x+2.1],[c.lamina,x+2.1,x+3]]){d(tt,Z,z,rt,ot,...V(Y-.12,Y));for(let bt of[Z,z])d(tt,bt-(bt===z?.12:0),bt+(bt===Z?.12:0),rt,ot,...V(14.3+.4,Y))}d(c.blanco,Z-.2,z+.2,x+3,x+3.2,...V(14.3+.35,Y+.25)),d(c.alero,Z,z,p-.95,p-.88,...V(14.3+.35,Y))}let m=(R,P,U,Z,z,V,Y)=>{let tt=U[0]-P[0],rt=U[2]-P[2],ot=Math.hypot(tt,rt)||1,bt=new Ve(z-Z,Y-V,ot),ct=bt.attributes.uv,_t=bt.attributes.position,Ct=bt.attributes.normal;for(let Dt=0;Dt<_t.count;Dt++)ct.setXY(Dt,_t.getZ(Dt)*1.4,_t.getY(Dt));bt.translate((Z+z)/2,(V+Y)/2,0),bt.rotateX(-Math.atan2(U[1]-P[1],ot)),bt.rotateY(Math.atan2(tt,rt)),bt.translate((P[0]+U[0])/2,(P[1]+U[1])/2,(P[2]+U[2])/2),a.pon(R,bt)},g=(R,P,U,Z)=>{let z=Bi(ms[R]),V=new se(z,c.puenteV);return V.position.set(P,U,Z),V.castShadow=!0,r.add(V),V};for(let R in de){let P=de[R],U=[P.s?[P.x,4.7,P.s*(P.r?18.9:14.3+.3)]:[-.3,4.7,0]];P.fijo.forEach((z,V)=>U.push([z[0],4.7-(V===P.fijo.length-1?.5:.2),z[1]]));for(let z=1;z<U.length;z++){let V=U[z-1],Y=U[z];for(let tt of[-1,1]){let rt=tt<0?[-1.5,-1.4]:[1.4,1.5];m(c.lamina,V,Y,...rt,-.4,.85),m(c.vid,V,Y,...rt,.85,2.05),m(c.lamina,V,Y,...rt,2.05,2.8)}m(c.blanco,V,Y,-1.62,1.62,2.8,2.95),m(c.alero,V,Y,-1.5,1.5,-.55,-.4)}let Z=U[U.length-1];g("rotonda",Z[0],Z[1]-4.25,Z[2]),U.length>2&&g("rotonda",U[1][0],U[1][1]-4.25,U[1][2]).scale.set(.86,.985,.86)}a.a(r);for(let R of r.children)R.castShadow=!1,R.renderOrder=3;let y={},A=Bi(ms.tunel,void 0,(R,P,U)=>[-R,P,-U]),T=Bi(ms.cabina),b=Bi(ms.bogie);for(let R in de){let P=new se(A,c.puenteV),U=new se(A,c.puenteV),Z=new se(T,c.puenteV),z=new se(b,M());P.renderOrder=U.renderOrder=Z.renderOrder=3;for(let V of[P,U,Z,z])V.castShadow=!0;r.add(P,U,Z),n.add(z),y[R]={t:P,t2:U,c:Z,r:z}}function M(){return M.m=M.m||Bs()}function _(R,P,U,Z){let z=y[R],V=[Z[1],-Z[0]],Y=[U[0]+V[0]*2.62,U[1],U[2]+V[1]*2.62],tt=Y[0]-P[0],rt=Y[1]-P[1],ot=Y[2]-P[2],bt=Math.hypot(tt,ot),ct=Math.hypot(bt,rt),_t=Math.atan2(tt,ot),Ct=-Math.atan2(rt,bt),Dt=.52;z.t.position.set(...P),z.t.rotation.set(Ct,_t,0,"YXZ"),z.t.scale.set(1.04,1.05,ct*(Dt+.06)),z.t2.position.set(P[0]+tt*Dt,P[1]+rt*Dt,P[2]+ot*Dt),z.t2.rotation.set(Ct,_t,0,"YXZ"),z.t2.scale.set(.92,.96,ct*(1-Dt)),z.c.position.set(...Y),z.c.rotation.y=Math.atan2(V[0],V[1]),z.r.position.set(P[0]+tt*.74,0,P[2]+ot*.74),z.r.rotation.y=_t}let w=new se(new Ve(152,Ke,14.3*2+3.6),new en({colorWrite:!1,depthWrite:!1}));w.position.set(150/2-1,Ke/2,0),w.castShadow=!0,s.add(w);let I=new tn;s.add(I);{let R=_v,P=new Mr(R.map(ot=>new Nt(ot[0],-ot[1]))),U=new i,Z=(ot,bt,ct,_t)=>R.forEach((Ct,Dt)=>{if(Dt===R.length-1)return;let wt=R[(Dt+1)%R.length],Gt=wt[0]-Ct[0],re=wt[1]-Ct[1],xt=Math.hypot(Gt,re),jt=re/xt*bt,ae=-Gt/xt*bt,$t=[Ct[0]+jt,Ct[1]+ae],_e=[wt[0]+jt,wt[1]+ae],he=new Ge,Be=[$t[0],ct,$t[1],_e[0],ct,_e[1],_e[0],_t,_e[1],$t[0],ct,$t[1],_e[0],_t,_e[1],$t[0],_t,$t[1]];he.setAttribute("position",new pe(Be,3)),he.setAttribute("uv",new pe([0,0,xt/6,0,xt/6,1,0,0,xt/6,1,0,1],2)),he.computeVertexNormals(),U.pon(ot,he)});for(let ot in u)u[ot].side=qe;Z(u.muro,0,0,p-.6),Z(u.blanco,.35,p-.6,p+.12),Z(u.vid,.1,p+.12,x-1),Z(u.blanco,.35,x-1,x+.12),Z(u.vid,.1,x+.12,_i),Z(u.blanco,1.9,_i,Ke);let z=new Ma(P);z.rotateX(-Math.PI/2),z.translate(0,Ke-.1,0);let V=z.attributes.uv,Y=z.attributes.position;for(let ot=0;ot<V.count;ot++)V.setXY(ot,Y.getX(ot)/6,Y.getZ(ot)/6);U.pon(u.techo,z);let tt=[[300,20],[366,20],[366,300],[300,300]],rt=(ot,bt,ct,_t,Ct,Dt,wt)=>U.caja(ot,bt,ct,_t,Ct,Dt,wt);rt(u.vid,300,366,Ke,20.4,-22,308),rt(u.blanco,297,369,20.4,21.8,-25,311),rt(u.vid,420,900,Ke,17.6,-26,-4),rt(u.blanco,418,902,17.6,18.8,-28,-2);for(let ot=165;ot<290;ot+=18)rt(u.vid,ot,ot+13,Ke,Ke+.7,-8,-5);for(let ot=30;ot<290;ot+=24)rt(u.vid,308,358,21.8,22.8,ot,ot+3);for(let ot=20;ot<240;ot+=18)rt(u.vid,ot,ot+13,Ke,Ke+.7,309,312);U.a(I)}let C={blanco:.1,lamina:.05,techo:.035,alero:0,vid:.03,aire:.05,rej:.03,puenteV:.1},B=-1;function F(R){if(R!==B){B=R;for(let P in C){let U=c[P],Z=Math.pow(1-R,1.35)*(1-C[P])+C[P],z=R>.01;U.transparent!==z&&(U.transparent=z,U.needsUpdate=!0),U.opacity=P==="vid"?Z*.86+0:Z,P==="vid"&&!U.transparent&&(U.transparent=!0,U.needsUpdate=!0),U.depthWrite=!z,U.visible=U.opacity>.004}}}return F(0),{C:r,Q:I,ponTrans:F,ponTunel:_,noche(R){c.vid.emissiveIntensity=.55*R,u.vid.emissiveIntensity=.6*R},som:w}}var xv=280,Su={22:[-8,-7,0,-1,-1,0],24:[14,-25,1,0,0,-1],27:[84,-25,1,0,0,-1],17:[48,25,1,0,0,1],15:[113,25,1,0,0,1],19:[11,41,0,1,-1,0],20:[-8,9,0,1,-1,0]},rp=[["tractor",0],["banda",4],["planta",7.4],["comida",11],["gasolina",14.8],["carros",18.2]],Mu=Math.hypot,bu=(i,t,e)=>Math.max(t,Math.min(e,i));function vv(i){for(let e=0;e<3;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1],o=Mu(a[0]-r[0],a[1]-r[1]),l=Math.min(.25,5/(o||1));s&&n.push([r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l]),s<i.length-2&&n.push([a[0]-(a[0]-r[0])*l,a[1]-(a[1]-r[1])*l])}n.push(i[i.length-1]),i=n}let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Mu(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{P:i,S:t,L:t[t.length-1]}}function yu(i,t){t=bu(t,0,i.L);let e=1;for(;e<i.S.length-1&&i.S[e]<t;)e++;let n=i.P[e-1],s=i.P[e],r=(t-i.S[e-1])/(i.S[e]-i.S[e-1]||1),a=Mu(s[0]-n[0],s[1]-n[1])||1;return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,(s[0]-n[0])/a,(s[1]-n[1])/a]}var yc=class{constructor(t,e,n){this.E=t,this.EQ=e,this.G=n,this.c={},this.o={}}puesto(t,e){let n=Su[t],s=rp.find(a=>a[0]===e)[1],r=e==="carros"?2:e==="gasolina"?-.5:0;return[n[0]+n[2]*s-n[4]*r,n[1]+n[3]*s-n[5]*r,n[4],n[5]]}tarea(t,e,n){let s=e.userData,r=t+s.tipo+n;if(this.c[r])return this.c[r];let a=de[t],o=a.f,l=[o[1],-o[0]],h=s.o,f=(A,T)=>[h[0]+o[0]*A+l[0]*T,h[1]+o[1]*A+l[1]*T],c=s.r,u=s.b/2,d=this.puesto(t,n[0]==="b"&&n!=="banda"?"banda":n.replace("2","")),p,x=[],m,g=s.ancho;if(n==="tractor")p=[...f(2.6,0),-o[0],-o[1]],m=f(15,0);else if(n==="planta")p=[...f(3,-5.4),-o[0],-o[1]],m=f(11,-7);else if(n==="comida")p=[...f(-s.p,-(c+4.4)),l[0],l[1]],m=f(-s.p+1.5,-(c+15));else if(n==="banda")p=[...f(-s.l*.31,-(c+4.7)),l[0],l[1]],m=f(-s.l*.31+3,-(c+15));else if(n==="carros")p=[...f(-s.l*.31-1.5,-(c+10)),-o[0],-o[1]],m=f(-s.l*.31+17,-(c+11));else{let A=Math.max(c+13.2,.6*u),T=-(s.l*.285+A*.55);p=[...f(T,-A),-o[0],-o[1]],m=f(T+17,-A-1)}let y=vv([[d[0],d[1]],[d[0]+d[2]*8,d[1]+d[3]*8],...x,m,[p[0],p[1]]]);return this.c[r]={P:p,c:y,S:d}}mueve(t,e,n,s,r=1){let a=t.c.L/(xv*r);if(e<=n-a||e>=s+a)return[...t.S,0];if(e<n)return[...yu(t.c,(1-(n-e)/a)*t.c.L),1];if(e<=s)return[...t.P,2];let o=t.c.L-(e-s)/a*t.c.L,l=yu(t.c,o),h=t.c.L-o,f=bu((h-7)/6,0,1),c=Math.atan2(l[2],l[3]),u=c+Math.PI*f*f*(3-2*f);return[l[0],l[1],Math.sin(u),Math.cos(u),1]}pinta(t,e,n,s){let{EQ:r,G:a}=this,o=(tt,rt)=>r.pon(tt,rt[0],rt[1],rt[2],rt[3]);if(!e||!n){for(let[tt]of rp)o(tt,this.puesto(t,tt));return}let l=n.userData,h=de[t],f=h.f,c=[f[1],-f[0]],u=(1-e.entra)*70,d=l.o,p=(tt,rt)=>[d[0]+f[0]*tt+c[0]*rt,d[1]+f[1]*tt+c[1]*rt],x=l.r,m=l.b/2,g=e.llega===null?-1e9:e.llega+2.6,y=e.sale,A=y-g>95,T=(tt,rt,ot)=>{let bt=g+tt,ct=Math.min(y-rt,1e8);return A?s<g+ot+8?[bt,g+ot]:e.emb?[y-rt-ot+4,ct]:[1e8,1e9]:ct-bt>3?[bt,ct]:[bt,bt+Math.max(2,y-bt-3)]},b=(tt,rt,ot)=>{let bt=this.tarea(t,n,tt),ct=this.mueve(bt,s,rt[0],rt[1],ot);return o(tt.replace("2",""),ct),ct},M=T(1.3,6,24),_=T(1.8,6.5,22),w=T(1,4.6,25),I=T(3.5,14,18),C=e.emb?A?[y-34,y-17]:[Math.max(g+5,y-34),Math.max(g+12,y-15)]:[1e8,1e9],B=b("banda",M),F=b("carros",_);b("planta",w),b("comida",I);let R=b("gasolina",C),P=this.tarea(t,n,"tractor");if(e.emb&&s>y-9&&s<y+3){let tt=y+2.55;if(s<y)o("tractor",this.mueve(P,s,y-6,1e9));else if(s<tt){let rt=p(2.6-u,0);r.pon("tractor",rt[0],rt[1],-f[0],-f[1])}else{let rt=p(2.6-u,0),ot=yu(P.c,P.c.L*(1-(s-tt)/.45)),bt=bu((s-tt)/.45,0,1);r.pon("tractor",rt[0]*(1-bt)+ot[0]*bt,rt[1]*(1-bt)+ot[1]*bt,ot[2]*-1*(1-bt)-ot[2]*bt,-ot[3])}if(s>y-6&&s<tt){let rt=p(-2.4-u,0);r.pon("barra",rt[0],rt[1],f[0],f[1])}}else o("tractor",P.S);if(s>g+.9&&s<y-2)for(let[tt,rt]of[[2.2,0],[-l.l*.5,m+1.4],[-l.l*.5,-m-1.4],[-l.l*.3,m*.36],[-l.l*.3,-m*.36],[-l.l-1.5,1.6],[-l.l-1.5,-1.6]]){let ot=p(tt,rt);r.pon("cono",ot[0],ot[1],1,0)}let U=tt=>Math.atan2(tt[0],tt[1]),Z=(tt,rt,ot={})=>{let bt=this.o;bt.x=tt[0],bt.z=tt[1],bt.f=0,bt.h=-4.68,bt.g=U(rt),bt.m=0,bt.s=0,bt.pose=24,bt.pose2=0,bt.mz=0,Object.assign(bt,ot),a.ponE("sen",bt,{ar:ot.ar||"#24364f",ab:"#24364f",col:"#111827",pal:ot.pal})},z=[-f[0],-f[1]],V=s<g+1.5&&s>g-5,Y=e.emb&&s>y-3&&s<y+3;if(V){let tt=e.entra>.985,rt=(Math.sin(s*60*2.4)+1)/2,ot=p(8.5,0);Z(ot,z,tt?s<g+.5?{pose:30,pal:1}:{pose:24,pal:1}:{pose:28,pose2:29,mz:rt,pal:1})}for(let tt of[-1,1])if(s<g+.8&&s>g-5||Y){let rt=p(-l.l*.46-u,tt*(m+2.2)),ot=u>.3&&u<69.7;Z(rt,Y&&!ot?[-c[0]*tt,-c[1]*tt]:Y?z:f,ot?{m:1,s:u*1}:{pose:31,pal:1})}if(Y){let tt=u>.3&&u<69.7,rt=p(4.5-u,2.6);Z(rt,z,tt?{m:1,s:u}:{})}if(B[4]===2){let tt=p(-l.l*.31+1.9,-(x+7.6));Z(tt,[-c[0],-c[1]]);let rt=s*60%14/14,ot=rt<.5?rt*2:2-rt*2,bt=p(-l.l*.31-1.9,-(x+7+ot*1.9));Z(bt,rt<.5?[-c[0],-c[1]]:c,{m:1,s:ot*1.9})}if(R[4]===2){let tt=[R[0]+c[0]*2.1,R[1]+c[1]*2.1];Z(tt,[-c[0],-c[1]],{ar:"#7a2e1f"})}}};function ap(i,t,e,n){let s=T=>(T.wrapS=T.wrapT=wi,T),r=(()=>{let T=77;return()=>(T=T*16807%2147483647)/2147483647})(),a=s(t(1024,1024,(T,b)=>{T.fillStyle="#96989a",T.fillRect(0,0,b,b);for(let M=0;M<4;M++)for(let _=0;_<4;_++){let w=142+r()*18|0;T.fillStyle=`rgb(${w},${w+1},${w})`,T.fillRect(M*256,_*256,256,256)}for(let M=0;M<26e3;M++){let _=110+r()*80|0;T.fillStyle=`rgba(${_},${_},${_},.16)`,T.fillRect(r()*b,r()*b,2.4,2.4)}for(let M=0;M<26;M++){let _=r()*b,w=r()*b,I=20+r()*90,C=T.createRadialGradient(_,w,2,_,w,I);C.addColorStop(0,`rgba(60,58,54,${.05+r()*.09})`),C.addColorStop(1,"rgba(60,58,54,0)"),T.fillStyle=C,T.fillRect(_-I,w-I,I*2,I*2)}T.strokeStyle="rgba(58,60,62,.75)",T.lineWidth=2.4;for(let M=0;M<=4;M++)T.beginPath(),T.moveTo(M*256,0),T.lineTo(M*256,b),T.moveTo(0,M*256),T.lineTo(b,M*256),T.stroke()}));a.anisotropy=8;let o=(T,b={})=>new ke({color:T,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...b}),l={piso:new ke({map:a,roughness:.93}),am:o("#e9b90c"),ne:o("#17191b",{polygonOffsetFactor:-1}),bl:o("#eef0f0"),ro:o("#c4261d"),via:o("#63676b",{polygonOffsetFactor:-1})},h=new i,f=-190,c=420;h.losa(l.piso,f,c,-210,292,0,30);let p=(T,b,M,_,w=.012)=>{let I=M[0]-b[0],C=M[1]-b[1],B=Math.hypot(I,C)||1,F=-C/B*_/2,R=I/B*_/2,P=[[b[0]+F,b[1]+R],[M[0]+F,M[1]+R],[M[0]-F,M[1]-R],[b[0]-F,b[1]-R]],U=new Ge,Z=[0,1,2,0,2,3].flatMap(z=>[P[z][0],w,P[z][1]]);U.setAttribute("position",new pe(Z,3)),U.setAttribute("normal",new pe([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),U.setAttribute("uv",new pe(new Float32Array(12),2)),h.pon(T,U)},x=(T,b,M,_,w)=>{for(let I=0;I<b.length-(_?0:1);I++)p(T,b[I],b[(I+1)%b.length],M,w)},m=(T,b,M,_,w,I)=>{let C=Math.hypot(M[0]-b[0],M[1]-b[1]);for(let B=0;B<C;B+=w+I){let F=Math.min(C,B+w),R=P=>[b[0]+(M[0]-b[0])*P/C,b[1]+(M[1]-b[1])*P/C];p(T,R(B),R(F),_)}};for(let T in de){let b=de[T],M=b.f,_=[M[1],-M[0]],w=2.15,I=[b.D[0]-_[0]*w+M[0]*5,b.D[1]-_[1]*w+M[1]*5],C=(z,V)=>[I[0]+M[0]*z+_[0]*V,I[1]+M[1]*z+_[1]*V];p(l.ne,C(1,0),C(-105,0),.55,.008),p(l.am,C(1,0),C(-105,0),.22,.014);for(let[z,V]of[[-5.1,1.7],[-7.1,1.7]])p(l.ne,C(z,-V-.1),C(z,V+.1),.62,.009),p(l.bl,C(z,-V),C(z,V),.36,.015);let B=[[6,-5],[6,5],[-3,8.5],[-13,20.5],[-31,33],[-44,33],[-44,13],[-66,11],[-66,-11],[-44,-13],[-44,-33],[-31,-33],[-13,-20.5],[-3,-8.5]].map(z=>C(...z));for(let z=0;z<B.length;z++)p(l.bl,B[z],B[(z+1)%B.length],.34,.009),p(l.ro,B[z],B[(z+1)%B.length],.18,.014);let F=t(256,160,(z,V,Y)=>{z.fillStyle="#17191b",z.fillRect(0,0,V,Y),z.fillStyle="#f2c118",z.font="800 128px system-ui,sans-serif",z.textAlign="center",z.textBaseline="middle",z.fillText(T,V/2,Y/2+6)}),R=new se(new Vn(4.6,2.9),new ke({map:F,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));R.rotation.set(-Math.PI/2,0,Math.atan2(M[0],M[1])+Math.PI,"YXZ"),R.rotation.set(-Math.PI/2,Math.atan2(-M[0],-M[1])+Math.PI,0,"YXZ");let P=C(-68,4.2);R.position.set(P[0],.016,P[1]),R.receiveShadow=!0,n.add(R);let U=Su[T],Z=(z,V)=>[U[0]+U[2]*z+U[4]*V,U[1]+U[3]*z+U[5]*V];x(l.bl,[Z(-2.4,6),Z(20.6,6),Z(20.6,-9.6),Z(-2.4,-9.6)],.14,1);for(let z of[2,5.6,9.2,12.9,16.5])p(l.bl,Z(z,6),Z(z,-9.6),.1)}for(let T of[-1,1]){let b=T*17.4;p(l.via,[3,b],[225,b],4.6,.006);for(let M of[-2.3,2.3])p(l.bl,[3,b+M],[225,b+M],.14);m(l.bl,[3,b],[225,b],.12,2,3)}for(let T of[-128,132])p(l.ne,[f,T],[c,T],.6,.008),p(l.am,[f,T],[c,T],.24,.014);h.a(n);for(let T of n.children)T.receiveShadow=!0;{let T=new i,b=new ke({roughness:.85,map:s(t(256,128,(C,B,F)=>{C.fillStyle="#a5a8a9",C.fillRect(0,0,B,F);for(let R=0;R<1800;R++){let P=140+r()*50|0;C.fillStyle=`rgba(${P},${P},${P},.25)`,C.fillRect(r()*B,r()*F,2,2)}C.fillStyle="rgba(70,74,77,.5)";for(let R=0;R<B;R+=64)C.fillRect(R,0,1.6,F);C.fillRect(0,F*.5,B,1.6)}))}),M=new ke({roughness:.55,metalness:.3,map:s(t(64,128,(C,B,F)=>{for(let R=0;R<F;R+=8)C.fillStyle="#c3c8cb",C.fillRect(0,R,B,8),C.fillStyle="#8e9598",C.fillRect(0,R+6,B,2)}))}),_=o("#e2a90f"),w=new ke({color:"#7e8689",metalness:.5,roughness:.45}),I=(C,B,F,R,P,U,Z,z)=>{let V=new Ve(F-B,P-R,Z-U);V.translate((B+F)/2,(R+P)/2,(U+Z)/2);let Y=V.attributes.position,tt=V.attributes.normal,rt=V.attributes.uv;for(let ot=0;ot<Y.count;ot++)rt.setXY(ot,(Math.abs(tt.getX(ot))>.5?Y.getZ(ot):Y.getX(ot))/z,Y.getY(ot)/z);T.pon(C,V)};I(b,1,150,0,4.7-.5,-12.6,12.6,8);for(let C of[-1,1])for(let B=0,F=5;F<144;F+=9.2,B++){let R=(P,U)=>C<0?[-U,-P]:[P,U];if(B%3!==2){I(M,F,F+4.2,0,3.5,...R(12.6,12.68),2),I(w,F-.12,F,0,3.62,...R(12.6,12.75),2),I(w,F+4.2,F+4.32,0,3.62,...R(12.6,12.75),2),I(w,F-.12,F+4.32,3.5,3.64,...R(12.6,12.75),2);for(let P of[-.5,4.7]){let U=new bn(.09,.09,1.05,8);U.translate(F+P,.52,C*13.5),T.pon(_,U)}}else I(e.oscuro,F,F+1,0,2.15,...R(12.6,12.66),2),I(e.vidrio,F+1.8,F+4.4,1.2,2.3,...R(12.6,12.66),2),I(e.oscuro,F+1.75,F+4.45,1.15,2.35,...R(12.58,12.62),2);I(e.lampara,F+1.2,F+2.8,3.86,3.94,...R(12.6,12.95),2)}for(let C of[-1,1])for(let B of[3.98,4.1]){let F=new bn(.05,.05,146,6);F.rotateZ(Math.PI/2),F.translate(150/2,B,C*12.8),T.pon(w,F)}for(let C=4;C<150;C+=9.2)for(let B of[-1,1])T.cil(e.col,C-1.9,B*13.9,.3,0,4.7-.5,12);T.a(n)}let g=new en({color:"#fff6df",toneMapped:!1}),y=new i,A=new ke({color:"#9aa1a5",metalness:.5,roughness:.5});for(let[T,b]of[[18,-32],[72,-33],[62,31],[-14,-14.5],[160,-34],[160,34]]){let M=new bn(.16,.34,24,10);M.translate(T,12,b),y.pon(A,M),y.caja(A,T-1.7,T+1.7,23.6,23.9,b-.25,b+.25);for(let _=-1;_<=1;_++)for(let w of[-1,1])y.caja(g,T+_*1.1-.35,T+_*1.1+.35,23.9,24.4,b+w*.3-.08,b+w*.3+.08);y.cil(l.am,T,b,.62,0,.9,12)}return y.a(n),{foco:g}}var op=[[41.4,-3.6,0,"Baños de la sala C7/B7"],[41.6,5.4,0,"Baños de la sala C7/B7"],[136,-3.5,0,"Baños del pasillo a migración"],[141.8,-3.5,0,"Baños del pasillo a migración"],[48.6,-2.2,1,"Baños de la circulación internacional"],[58.8,-2.2,1,"Baños de la circulación internacional"],[68.7,1,1,"Baños de la circulación nacional"],[78.7,1,1,"Baños de la circulación nacional"]],Tn=(i,t,e,n,s=0,r=1.6)=>({x:i,z:t,e,a:r,n,f:s}),Pe={S1:Tn(80.6,8.3,"z","el hall de escaleras"),S2:Tn(89.6,-6.2,"z","el hall de ascensor"),S3:Tn(48.14,-8.6,"x","el cuarto de aseo"),S4:Tn(48.14,7.3,"x","el cuarto técnico"),S5:Tn(53.5,-6.4,"x","el depósito"),S6:Tn(85.7,8.3,"z","la oficina de operaciones"),S7:Tn(83,8.3,"z","el cuarto eléctrico"),S8:Tn(131,.4,"x","el cuarto de aseo"),S9:Tn(131,2.5,"x","las oficinas"),A9:Tn(83.4,-.6,"z","A9",1,2.2),S10:Tn(98,2.9,"z","el cuarto técnico",1),S11:Tn(114.4,.3,"z","la bodega",1),S12:Tn(127,.3,"z","la bodega",1),S13:Tn(133.8,.3,"z","el cuarto de aseo",1),S14:Tn(142,.3,"z","el cuarto técnico",1),S15:Tn(136.8,9.5,"z","la bodega",1),A2:Tn(119.85,.3,"z","A2",1,2.2),S16:Tn(119.85,9.5,"z","el hall de escaleras eléctricas",1,2.2)},Tu=[["4",39.6,44,-9.6,-2.3,"Baño de hombres, sala C7/B7"],["4",39.6,44.4,4.4,10,"Baño de mujeres, sala C7/B7"],["4",45.8,48.2,2.8,5.4,"Baño accesible"],["4",45.3,48.2,-9.6,1.3,"Cuarto de aseo"],["4",45.8,48.2,5.4,10,"Cuarto técnico"],["4",53.5,62,-8,-4.6,"Depósito"],["4",134.6,138.3,-5.6,1.3,"Baño de mujeres"],["4",139.5,143.6,-5.6,1.3,"Baño de hombres"],["4",134.6,143.6,-7.7,-5.6,"Entrada a los baños"],["4",132.5,134.6,-7.7,-4.3,"Baño accesible"],["4",131,134.6,-4.3,1.3,"Cuarto de aseo"],["4",131,143.6,1.4,8.4,"Oficinas"],["4",81.6,84.4,2.4,8.3,"Cuarto eléctrico"],["4",87.4,92,2.4,8.3,"Oficina de operaciones"],["4",84.4,92,2.7,8.3,"Oficina de operaciones"],["4",84.4,87.4,-3.8,2.6,"Escalera de servicio"],["4",75.5,84.4,-8,8.3,"Hall de escaleras (servicio)"],["4",88.2,92,-6.2,2.3,"Hall de ascensor (servicio)"],["8",45.1,53.9,-3.6,1,"Baño de hombres, lado internacional"],["8",53.9,62.3,-3.6,1,"Baño de mujeres, lado internacional"],["8",65.4,73.7,-2.3,2.4,"Baño de hombres, lado nacional"],["8",73.7,82.1,-2.3,2.4,"Baño de mujeres, lado nacional"],["8",62.3,65.4,-3.6,2.4,"Baño accesible"],["8",42.2,45.1,-3.6,2.4,"Hall de ascensor"],["8",82.2,84.6,-3.6,2.4,"Paso de servicio A9"],["8",84.6,88,-3.6,2.4,"Escalera de emergencia"],["8",88,91.8,-3.6,2.4,"Hall de ascensor"],["8",95.7,100.4,.3,2.9,"Cuarto técnico"],["8",118.2,121.5,.3,9.5,"Hall de escaleras eléctricas"]],lp=[[100.5,102.8,.3,5.6,"joyas","Green Fire Jewelry"],[102.8,105.2,.3,5.6,"arte","Precolombinos La Ermita"],[105.2,110.5,.3,2.8,"arte","Cocosanta"],[121.5,125.2,.3,6.1,"grande","Attenza Duty Free"],[128.9,132.3,.3,6.1,"arte","Almacén Bacatá"],[135.3,138.1,.3,4.4,"farma","Droguería PURA"],[138.1,140.6,.3,4.4,"arte","Emprende 57"],[100.5,118.2,9.5,5.9,"grande","Travel Market"],[121.5,125.2,9.5,6.1,"cafe","Café Don Pedro"],[128.9,132.3,9.5,6.1,"cafe","The Cookie Company"],[132.3,135.3,9.5,7.4,"cafe","Mundo Delicias"]];for(let[i,t,e,n,,s]of lp)Tu.push(["8",i,t,Math.min(e,n),Math.max(e,n),s]);var gs=.06;function cp(i,t,e){let n={z:(s,r,a,o=e-.04)=>i.caja(t.muro,s,r,0,o,a-gs,a+gs),x:(s,r,a,o=e-.04)=>i.caja(t.muro,s-gs,s+gs,0,o,r,a),zv:(s,r,a,o,l,h=2.25)=>{n.z(s,o,a),n.z(l,r,a),i.caja(t.muro,o,l,h,e-.04,a-gs,a+gs)},xv:(s,r,a,o,l,h=2.25)=>{n.x(s,r,o),n.x(s,l,a),i.caja(t.muro,s-gs,s+gs,h,e-.04,o,l)},zp:(s,r,a,o)=>n.zv(s,r,a,Pe[o].x-Pe[o].a/2,Pe[o].x+Pe[o].a/2,Pe[o].f?2.65:2.25),xp:(s,r,a,o)=>n.xv(s,r,a,Pe[o].z-Pe[o].a/2,Pe[o].z+Pe[o].a/2),s:(s,r,a,o)=>{i.caja(t.muro,s,r,0,e-.04,a,o),i.losa(t.tapa,s,r,a,o,e-.02)},k:s=>(r,a,o,l,h,f,c)=>{let u=Math.min(l,h),d=Math.max(l,h);s==="z"?i.caja(r,u,d,f,c,a,o):i.caja(r,a,o,f,c,u,d)},wc(s,r,a,o){i.caja(t.base,s-.2-Math.abs(o)*.02,s+.2,0,.42,r-.2,r+.2),i.caja(t.base,s-a*.3-(a?.09:.2),s-a*.3+(a?.09:.2),.42,.85,r-o*.3-(o?.09:.2),r-o*.3+(o?.09:.2))},cub(s,r,a,o,l){let h=Math.round((a-r)/1),f=(a-r)/h,c=Math.sign(l-o),u=n.k(s);for(let d=0;d<=h;d++)u(t.tapa,r+d*f-.02,r+d*f+.02,o,l,.15,2.05);for(let d=0;d<h;d++){let p=r+d*f;u(t.tapa,p,p+.2,l-.03*c,l,.15,2.05),d%4===1?u(t.madera,p+.2,p+.24,l,l-c*(f-.3),.18,1.95):(u(t.madera,p+.2,p+f-.05,l-.03*c,l,.18,1.95),u(t.aluminio,p+f-.17,p+f-.11,l,l+c*.03,1,1.12));let x=p+f/2,m=o+c*.42;s==="z"?n.wc(m,x,c,0):n.wc(x,m,0,c),u(t.base,p+.06,p+.16,o+c*.5,o+c*.62,.65,.77)}},ori(s,r,a,o,l){let h=n.k(s),f=Math.max(1,Math.round((a-r)/.85)),c=(a-r)/f;for(let u=0;u<f;u++){let d=r+(u+.5)*c;h(t.base,d-.18,d+.18,o,o+l*.3,.45,1.1),h(t.oscuro,d-.11,d+.11,o+l*.29,o+l*.305,.62,.95),h(t.aluminio,d-.05,d+.05,o,o+l*.05,1.25,1.35),u&&h(t.tapa,r+u*c-.015,r+u*c+.015,o,o+l*.45,.5,1.4)}},lav(s,r,a,o,l){let h=Math.sign(l-o),f=n.k(s);f(t.oscuro,r,a,o,l,.78,.9),f(t.tapa,r,a,o,l-h*.14,.45,.78),f(t.espejo,r,a,o,o+h*.02,1.1,2.05),f(t.lampara,r,a,o,o+h*.05,2.08,2.13);for(let c=r+.45;c<a-.2;c+=.9)f(t.base,c-.2,c+.2,o+h*.08,l-h*.06,.9,.94),f(t.aluminio,c-.012,c+.012,o+h*.09,o+h*.12,.94,1.06),f(t.aluminio,c-.012,c+.012,o+h*.09,o+h*.2,1.05,1.07),f(t.oscuro,c+.3,c+.38,o,o+h*.1,1.12,1.32)},seca(s,r,a,o){let l=n.k(s);l(t.aluminio,r-.15,r+.15,a,a+o*.2,1.05,1.4),l(t.aluminio,r-.17,r+.17,a,a+o*.3,0,.62),l(t.oscuro,r-.12,r+.12,a+o*.05,a+o*.25,.62,.64)},bebe(s,r,a,o){let l=n.k(s);l(t.base,r-.42,r+.42,a,a+o*.12,.95,1.4),l(t.base,r-.4,r+.4,a+o*.12,a+o*.5,.93,.97)},techo(s,r,a,o,l=2.75){i.losa(t.azul,s,r,a,o,l,1.2,!0);let h=(a+o)/2;for(let f=s+.5;f<r-.9;f+=1.8)i.losa(t.lampara,f,f+1.1,h-.08,h+.08,l-.01,1,!0)},piso:(s,r,a,o)=>i.losa(t.pisob,s,r,a,o,.012,1.2),ench(s,r,a,o){for(let[l,h,f,c]of[[s,r,a,a+.01],[s,r,o-.01,o],[s,s+.01,a,o],[r-.01,r,a,o]])i.caja(t.azul,l,h,1.71,2.2,f,c)},asc(s,r,a,o,...l){n.s(s,r,a,o);let h=(a+o)/2,f=(s+r)/2;for(let c of l){let u=c[0]==="x",d=c[1]==="-"?-1:1,p=u?d<0?s:r:d<0?a:o,x=u?h:f,m=n.k(u?"z":"x");for(let g of[-1,1])m(t.aluminio,x+(g<0?-.6:.01),x+(g<0?-.01:.6),p+d*.01,p+d*.05,0,2.15);m(t.oscuro,x-.75,x+.75,p,p+d*.06,2.15,2.4),m(t.lampara,x+.72,x+.8,p,p+d*.03,1.05,1.2)}},est(s,r,a,o,l,h=0){let f=n.k(s);for(let u of[r,a])f(t.aluminio,u-.02,u+.02,o,o+l*.45,0,2);let c=h;for(let u of[.15,.65,1.15,1.65]){f(t.aluminio,r,a,o,o+l*.45,u,u+.03);for(let d=r+.08;d<a-.4;d+=.5)++c*7%5&&f([t.caja,t.caja,t.base,t.pc][c%4],d,d+.4,o+l*.05,o+l*.4,u+.03,u+.2+c%3*.08)}},gab(s,r,a,o,l){let h=n.k(s);for(let f=r;f<a-.5;f+=.8)h(t.tapa,f,f+.76,o,o+l*.4,.05,2),h(t.oscuro,f+.08,f+.68,o+l*.4,o+l*.41,1.35,1.85),h(t.raya,f+.3,f+.46,o+l*.4,o+l*.41,1.05,1.2),h(t.aluminio,f+.66,f+.7,o+l*.4,o+l*.44,.9,1.05)},aseo(s,r){i.caja(t.pc,s-.25,s+.25,.15,.55,r-.4,r+.1),i.caja(t.raya,s-.22,s+.22,.15,.9,r+.12,r+.4),i.caja(t.aluminio,s-.02,s+.02,.5,1.4,r-.2,r-.16);for(let a of[-.2,.2])for(let o of[-.35,.35])i.caja(t.goma,s+a-.04,s+a+.04,0,.12,r+o-.04,r+o+.04)},mesa(s,r,a){i.caja(t.veta,s-.7,s+.7,.72,.76,r-.35,r+.35);for(let o of[-.66,.62])i.caja(t.aluminio,s+o,s+o+.04,0,.72,r-.3,r+.3);i.caja(t.oscuro,s-.28,s+.28,.86,1.2,r-a*.16-.015,r-a*.16+.015),i.caja(t.oscuro,s-.04,s+.04,.76,.88,r-a*.16-.03,r-a*.16+.03),i.caja(t.silla,s-.24,s+.24,.42,.48,r+a*.75-.24,r+a*.75+.24),i.caja(t.silla,s-.24,s+.24,.48,1,r+a*.99-.03,r+a*.99+.03),i.caja(t.aluminio,s-.03,s+.03,0,.42,r+a*.75-.03,r+a*.75+.03)},gradas(s,r,a,o,l,h){for(let c=0;c<14;c++)i.caja(t.tapa,s,r,Math.max(0,l+(h-l)*c/14-.12),l+(h-l)*(c+1)/14,a+(o-a)*c/14,a+(o-a)*(c+1)/14);i.caja(t.aluminio,r,r+.05,.9,.96,Math.min(a,o),Math.max(a,o))}};return n}var yv=/^(Baños|Hombres|Mujeres|Accesible)$/;function hp(i,t,e){let n={};for(let[s,r,a,o,l,h=1.7,f]of e){let c=n[s]=n[s]||new en({map:t(s,f||(yv.test(s)?"#1457b8":"#374151"),"#fff",256,64),toneMapped:!1,side:qe}),u=new se(new Vn(h,h/4),c);u.position.set(r,a,o),u.rotation.y=l,i.add(u)}}var up=(i,t)=>{for(let e in Pe){let n=Pe[e];if(n.f!==t||e==="A9"||e==="A2"||e==="S16")continue;let s=/ascensor/.test(n.n)?"Ascensor":/escaleras/.test(n.n)?"Escaleras":"Solo personal",r=.12,a=t?2.92:2.62;if(n.e==="z"){let o=n.z>5||e==="S10"?1:-1;i.push([s,n.x,a,n.z+o*r,o>0?0:Math.PI,1.1])}else{let o=n.x<50?1:-1;i.push([s,n.x+o*r,a,n.z,o*Math.PI/2,1.1])}}};function fp(i,t,e,n,s){let r=cp(i,t,e),a=[];for(let o of[-9.6,10])r.z(36.95,48.2,o);r.xv(48.14,-9.6,2.8,Pe.S3.z-.8,Pe.S3.z+.8),r.xp(48.14,2.8,10,"S4"),r.x(39.6,-9.6,-2.3),r.x(39.6,3.1,10),r.asc(39.8,42.5,-1.2,1.65,"x-"),r.piso(39.66,43.95,-9.54,-2.36),r.techo(39.6,44,-9.6,-2.3),r.zv(39.6,44,-2.3,42.45,43.75),r.lav("z",-9.2,-5.2,39.66,40.2),r.seca("z",-4.6,39.66,1),r.cub("z",-9.5,-6.5,43.95,42.5),r.ori("z",-6.3,-3.8,43.95,-1),r.ench(39.66,43.95,-9.54,-2.36),r.piso(39.66,44.35,3.16,9.94),r.techo(39.6,44.4,3.1,10),r.z(39.6,42.7,3.1),r.zv(39.6,44.4,4.4,41,42.5),r.lav("z",5.9,8.7,39.66,40.2),r.bebe("z",9.3,39.66,1),r.seca("z",5.3,39.66,1),r.cub("z",5.2,9.9,44.35,42.9),r.ench(39.66,44.35,4.46,9.94),r.s(44,45.3,-9.54,1.3),r.z(45.3,48.1,1.27),r.est("z",-7,-4.6,45.36,1),r.est("z",-4.4,-2,45.36,1,3),r.aseo(46.1,-.2),r.aseo(47.3,.5),r.gab("x",45.5,47.2,-9.54,1),i.caja(t.base,47.5,48.05,.3,.85,-1.9,-1.2),r.s(44.4,45.8,2.8,9.94),r.zv(45.8,48.1,2.8,46.6,47.8),r.z(45.8,48.1,5.42),r.piso(45.8,48.08,2.8,5.36),r.wc(46.4,4.9,0,-1),r.lav("x",47.2,47.9,5.34,4.95);for(let o of[46,46.9])i.caja(t.aluminio,o-.02,o+.02,.75,.8,4.5,5.3);r.gab("x",45.9,48,9.94,-1),r.gab("z",5.55,6.4,45.86,1),r.xp(53.5,-8,-4.6,"S5"),r.z(53.5,62,-8),r.z(53.5,62,-4.6),r.x(62,-8,-4.6),r.est("x",55.2,58.2,-7.94,1),r.est("x",58.6,61.6,-7.94,1,2),r.est("x",55.4,58.4,-4.66,-1,4);for(let o of[59.4,60.6])i.caja(t.caja,o,o+.9,0,.8,-5.6,-4.8);r.s(53.5,75.5,-4.54,8.3),r.s(62.06,75.5,-8,-4.54),r.z(75.5,84.4,-8),r.zp(75.5,81.6,8.3,"S1"),r.zp(81.6,84.4,8.3,"S7");for(let o of[-3.9,4.3])i.cil(t.col,78.6,o,.3,0,e,14);r.x(81.6,2.4,8.3),r.z(81.6,84.4,2.4),r.gab("z",2.6,7,84.3,-1),r.est("z",2.6,4.4,81.66,1),r.x(84.4,-8,.9),r.x(84.4,2.4,8.3),i.caja(t.muro,84.34,84.46,2.25,e-.04,.9,2.4),r.s(84.4,88.2,-8,-3.8),r.x(87.4,-3.8,2.6),r.z(84.4,92,2.6),r.gradas(84.5,85.85,.8,-3.7,0,3),r.gradas(86,87.3,-3.7,.8,3,4.6),r.s(87.46,88.2,-3.8,2.5),r.zp(88.2,92,-6.2,"S2"),r.x(91.94,-6.2,8.3),r.asc(89.3,91.6,-2,1,"z-"),r.z(88.2,91.9,1.6),r.zp(84.4,92,8.3,"S6"),r.mesa(88.6,4,1),r.mesa(90.4,4,1),r.gab("z",5.6,8,91.88,-1),r.est("x",87.6,89.4,8.24,-1),i.caja(t.oscuro,86.6,89,1.4,2.15,2.68,2.72),r.zv(131,143.6,-7.7,138.1,139.9),r.xv(134.6,-7.7,-4.3,-7.3,-6),r.piso(132.5,134.54,-7.64,-4.36),r.wc(133.1,-5,0,-1),r.lav("x",133.6,134.4,-4.36,-4.75),r.s(131,132.5,-7.64,-4.24),r.z(132.5,134.6,-4.3),r.piso(134.66,143.54,-7.64,1.24),r.techo(134.66,143.6,-7.7,1.3),r.zv(134.6,138.2,-5.6,135.2,136.6),r.x(134.66,-5.6,1.3),r.lav("z",-3.8,-.6,134.72,135.2),r.bebe("z",.4,134.72,1),r.cub("z",-4.6,1.2,138.2,136.85),r.ench(134.72,138.14,-5.54,1.24),r.seca("z",-4.6,134.72,1),r.s(138.2,139.6,-5.6,1.3),r.zv(139.6,143.6,-5.6,141.2,142.6),r.ori("z",-4.6,-2.1,139.6,1),r.cub("z",-1.9,1.2,139.6,140.95),r.lav("z",-3.8,.2,143.5,143.05),r.seca("z",-4.5,143.5,-1),r.ench(139.66,143.54,-5.54,1.24),r.xp(131,-4.3,1.3,"S8"),r.est("x",131.4,134.2,-4.24,1),r.aseo(133.9,-2.6),r.aseo(133.9,-1.2),i.caja(t.base,133.9,134.5,.3,.85,.2,.8),r.z(131,143.6,1.36),r.xp(131,1.4,3.5,"S9"),r.z(131,133,3.5),r.x(133,3.5,6.1),r.z(133,138.2,6.1),r.s(131,133,3.56,8.5),r.s(133,138.2,6.16,8.5),r.xv(138.2,1.4,6.1,1.6,3.1),r.x(138.2,6.1,8.5),r.mesa(135,5.3,-1),r.mesa(136.9,5.3,-1),r.gab("x",133.6,136.8,1.42,1),r.z(138.2,143.6,8.44),r.mesa(140.4,6.4,-1),r.mesa(142.3,6.4,-1),r.est("x",138.6,143.2,8.38,-1),i.caja(t.veta,140,142.4,.7,.75,2.2,3.2);for(let o of[140.4,141.2,142])for(let l of[1.85,3.55])i.caja(t.silla,o-.22,o+.22,0,.46,l-.2,l+.2);r.x(143.6,-7.7,8.5),r.s(143.66,150,-7.7,8.5),a.push(["Hombres",43.1,2.5,-2.18,0,1.15],["Mujeres",41.75,2.5,4.3,Math.PI,1.15],["Baños",39.5,2.45,-1.75,-Math.PI/2,1.05],["Baños",39.5,2.45,2.4,-Math.PI/2,1.3],["Accesible",47.2,2.5,2.7,Math.PI,1],["Ascensor",39.72,2.62,.22,-Math.PI/2,1.4],["Baños",139,2.55,-7.8,Math.PI,1.7],["Mujeres",135.9,2.5,-5.7,Math.PI,1.15],["Hombres",141.9,2.5,-5.7,Math.PI,1.15],["Accesible",134.72,2.5,-6.65,Math.PI/2,1]),up(a,0),hp(s,n,a)}function dp(i,t,e,n,s){let r=cp(i,t,e),a=-3.6,o=2.4,l=-.6,h=[],f=(m,g,y,A,T,b)=>{r.x(m,a,o),r.x(g,a,o),r.asc(y,A,-1.9,.7,"z-","z+"),r.zv(m,g,a,T,b),r.zv(m,g,o,T,b),y-m>.1&&r.z(m,y,l),g-A>.1&&r.z(A,g,l),h.push(["Ascensor",(T+b)/2,2.6,a-.1,Math.PI,1.2],["Ascensor",(T+b)/2,2.6,o+.1,0,1.2])};f(39.7,45.1,39.8,42.2,43.2,44.7),f(88,91.8,89.3,91.7,88.3,89.8);let c=(m,g,y)=>{let A=y<0?a:o,T=y<0?o:a,b=l+y*.1,M=l-y*1.4,_=(m+g)/2,w=(I,C)=>[I,C,Math.min(A,M),Math.max(A,M)];r.z(m,g,T),r.x(m,a,o),r.x(g,a,o),i.caja(t.muro,m,g,0,e-.04,Math.min(T,M),Math.max(T,M)),r.x(_,Math.min(A,M),Math.max(A,M)),r.piso(...w(m,g)),r.techo(...w(m,g));for(let[I,C,B]of[[1,m,"Hombres"],[-1,g,"Mujeres"]]){let F=C+I*1.7,R=(Z,z)=>[Math.min(Z,z),Math.max(Z,z)],P=_-I*.06,U=(Z,z)=>R(A-y*Z,A-y*z);r.zv(...R(C,F),A,...R(C+I*.2,C+I*1.5)),r.z(...R(F,_),A),r.xv(F,Math.min(A,M),Math.max(A,M),...U(.45,1.75)),i.caja(t.muro,...R(C,F),0,e-.04,...R(b-y*.2,M)),r.lav("x",...R(F+I*1.9,P-I*1.1),A-y*.07,A-y*.5),r.seca("x",F+I*1.45,A-y*.07,-y),B==="Hombres"?(r.ori("x",...R(F+I*.3,F+I*2.9),M+y*.02,y),r.cub("x",...R(F+I*3.1,P),M,b)):(r.cub("x",...R(F+I*.1,P),M,b),r.bebe("x",P-I*.55,A-y*.07,-y)),r.ench(...R(F+I*.06,P),Math.min(A-y*.06,M),Math.max(A-y*.06,M)),h.push([B,C+I*.85,2.6,A+y*.1,y<0?Math.PI:0,1.3])}};c(45.1,62.3,-1),c(65.4,82.2,1),r.zv(62.3,65.4,a,63.9,65.1),r.zv(62.3,65.4,o,63.9,65.1),r.z(62.3,65.4,l),r.piso(62.36,65.34,a,o),r.techo(62.3,65.4,a,o);for(let[m,g]of[[-1.1,-1],[-.1,1]]){r.wc(62.9,m,0,g),r.lav("x",63.8,64.7,l+g*.07,l+g*.45);for(let y of[62.45,63.4])i.caja(t.aluminio,y-.02,y+.02,.75,.8,l+g*.1,l+g*.9)}r.x(84.6,a,o),r.x(82.26,a,o),r.zv(82.2,84.6,l,82.3,84.5,2.65);for(let m of[a,o])r.zv(84.6,88,m,85.5,87.1);r.gradas(84.7,86.2,-2.2,1,0,2.7),i.caja(t.muro,86.26,88,0,e-.04,-2.2,1),h.push(["Escaleras",86.3,2.6,a-.1,Math.PI,1.2],["Escaleras",86.3,2.6,o+.1,0,1.2]);let u=.3,d=9.5;r.zp(95.7,100.4,2.9,"S10"),r.z(95.7,100.4,u),r.x(95.7,u,2.9),r.gab("x",95.9,97,u+.06,1),r.gab("x",98.8,100.3,u+.06,1);for(let[m,g,y,A]of[[95.7,118.2,u,2.9],[100.5,118.2,2.9,d],[121.5,132.3,u,d],[132.3,143.5,u,4.5],[132.3,138.3,4.5,d]])i.losa(t.base,m,g,y,A,2.99,3.6,!0);r.z(105.2,118.2,2.88),r.z(100.5,118.2,5.78),r.x(105.2,2.8,5.8),r.zv(118.2,121.5,u,118.75,120.95,2.65),r.zv(118.2,121.5,d,118.75,120.95,2.65),r.x(118.2,u,2.9),r.x(118.2,5.8,d);for(let m of[3.6,5]){i.caja(t.goma,105.4,117.4,.02,.07,m-.5,m+.5);for(let g=105.5;g<117.3;g+=.4)i.caja(t.aluminio,g,g+.03,.07,.09,m-.5,m+.5);for(let g of[-.58,.58])i.caja(t.aluminio,105.4,117.4,0,.9,m+g-.05,m+g+.05),i.caja(t.goma,105.4,117.5,.9,.98,m+g-.07,m+g+.07);i.caja(t.raya,117.4,117.7,.01,.03,m-.5,m+.5)}let p=(m,g,y,A,T)=>{let b=Pe[m].z;r.zp(g,y,b,m),r.z(g,y,A),r.x(g,Math.min(b,A),Math.max(b,A)),r.x(y,Math.min(b,A),Math.max(b,A)),T==="aseo"?(r.aseo(g+.5,A-Math.sign(A-b)*.7),r.est("x",g+1.1,y-.2,A-Math.sign(A-b)*.06,-Math.sign(A-b))):T==="gab"?r.gab("x",g+.15,y-.1,A-Math.sign(A-b)*.06,-Math.sign(A-b)):(r.est("x",g+.2,y-.2,A-Math.sign(A-b)*.06,-Math.sign(A-b)),Math.abs(A-b)>5&&(r.est("z",Math.min(b,A)+2,Math.max(b,A)-.6,g+.06,1,2),r.est("z",Math.min(b,A)+2,Math.max(b,A)-.6,y-.06,-1,5)))};p("S11",110.5,118.2,2.8),p("S12",125.2,128.9,d-.06),r.z(125.2,128.9,d),p("S13",132.3,135.3,4.4,"aseo"),p("S14",140.6,143.5,4.4,"gab"),p("S15",135.3,138.3,7.4),r.s(132.3,138.3,4.5,7.34);for(let m of lp)x(...m);function x(m,g,y,A,T,b){let M=Math.sign(A-y),_=Math.abs(A-y),w=g-m,I=V=>y+M*V,C=(V,Y,tt,rt,ot,bt,ct)=>i.caja(V,Y,tt,rt,ot,Math.min(I(bt),I(ct)),Math.max(I(bt),I(ct)));for(let V of[m,g])r.x(V,Math.min(y,A),Math.max(y,A),3);r.z(m,g,A-M*.06,3),C(t.oscuro,m+.06,g-.06,2.4,3,-.02,.12),C(t.lampara,m+.2,g-.2,2.36,2.4,0,.06),i.losa(T==="cafe"?t.pisob:t.veta,m+.06,g-.06,Math.min(y,A),Math.max(y,A),.011,1.6);for(let V=1;V<_-.4;V+=1.5)i.losa(t.lampara,m+.5,g-.5,Math.min(I(V),I(V+.25)),Math.max(I(V),I(V+.25)),2.96,1,!0);let B={joyas:"#0f6b4a",arte:"#8a3f1d",grande:"#1b2a4a",farma:"#13795b",cafe:"#5b2f1a"};h.push([b,(m+g)/2,2.7,y-M*.05,M>0?Math.PI:0,Math.min(2.4,w-.2),B[T]]);let F=[t.pa,t.pb,t.pc,t.base,t.caja],R=(V,Y,tt,rt,ot,bt,ct)=>{for(let _t=V+.06;_t<Y-.2;_t+=.3)++ct*5%7&&C(F[(ct*3+Math.round(ot*5))%5],_t,_t+.2,ot,ot+bt*(.7+ct%3*.15),tt,rt);return ct},P=(V,Y)=>{for(let tt=.2;tt<2.1;tt+=.45)C(t.veta,V,Y,tt,tt+.03,_-.42,_-.08),R(V,Y,_-.36,_-.14,tt+.03,.3,Math.round(tt*9))},U=(V,Y,tt,rt)=>{for(let ot=.2;ot<2.1;ot+=.45){let bt=Math.min(V,V+Y*.3),ct=Math.max(V,V+Y*.3);C(t.veta,bt,ct,ot,ot+.03,tt,rt);let _t=Math.round(ot*7);for(let Ct=tt+.08;Ct<rt-.2;Ct+=.34)++_t*5%6&&C(F[_t*2%5],bt+.05,ct-.05,ot+.03,ot+.2+_t%3*.06,Ct,Ct+.22)}},Z=(V,Y,tt,rt)=>{C(t.oscuro,V,Y,0,.8,tt,rt),C(t.vsala,V,Y,.8,1.1,tt,rt),R(V,Y,tt+.1,rt-.1,.81,.1,3)},z=(V,Y)=>{C(t.madera,V,V+1.1,0,1.02,Y,Y+.5),C(t.base,V-.03,V+1.13,1.02,1.06,Y-.03,Y+.53),C(t.oscuro,V+.4,V+.75,1.06,1.36,Y+.3,Y+.34)};if(T==="cafe"){let V=Math.min(_-1.15,1.25);C(t.madera,m+.1,g-.9,0,1.05,V,V+.5),C(t.base,m+.1,g-.86,1.05,1.1,V-.04,V+.54),C(t.vsala,m+.3,m+1.6,1.1,1.45,V+.05,V+.45),R(m+.35,m+1.55,V+.1,V+.4,1.11,.14,2),C(t.oscuro,g-1.75,g-1.4,1.1,1.42,V+.1,V+.14),C(t.tapa,m+.1,g-.1,0,.92,_-.55,_-.08),C(t.aluminio,m+.4,m+1.1,.92,1.4,_-.5,_-.12),C(t.oscuro,m+1.4,m+1.75,.92,1.35,_-.45,_-.12),C(t.pizarra,m+.2,g-.2,1.65,2.3,_-.1,_-.07);for(let Y=0;Y<4;Y++)C(t.lampara,m+.35+Y*.75,m+.8+Y*.75,1.95,1.98,_-.11,_-.1);if(_>3)for(let Y of[m+.6,m+1.4])V>1.1&&g-m>3.1&&(i.cil(t.aluminio,Y,I(.6),.03,0,.68,8),i.cil(t.aluminio,Y,I(.6),.16,0,.03,10),i.cil(t.oscuro,Y,I(.6),.17,.68,.74,12))}else if(T==="joyas")U(m+.08,1,1.4,_-.5),Z(g-.6,g-.1,.7,_-1.2),P(m+.45,g-.15);else if(T==="farma")P(m+.15,g-.15),U(m+.08,1,.5,_-1.6),U(g-.08,-1,.5,_-1.6),z(m+.5,_-1.35),C(t.lampara,g-.5,g-.42,1.95,2.25,-.05,-.03),C(t.lampara,g-.61,g-.31,2.06,2.14,-.05,-.03);else if(T==="grande")if(P(m+.15,g-.15),U(m+.08,1,.5,_-.6),w>8){U(g-.08,-1,.5,_-.6);for(let V=m+1.6;V<g-4;V+=3.2)for(let Y of[.7,1.9])C(t.veta,V,V+1.9,.1,.95,Y,Y+.55),C(t.veta,V+.1,V+1.8,1.25,1.28,Y+.1,Y+.45),R(V+.1,V+1.8,Y+.08,Y+.47,.95,.24,V|0),R(V+.15,V+1.75,Y+.12,Y+.43,1.28,.2,(V|0)+2);z(g-2.6,.6),z(g-2.6,1.9)}else Z(m+1.5,m+2.1,1.2,_-1.6),z(g-1.25,_-1.2),U(g-.08,-1,.5,_-1.6);else P(m+.15,g-.15),_>3?(U(m+.08,1,.5,_-.6),w>3?Z(m+1.4,m+1.95,1.3,_-1.8):U(g-.08,-1,.5,_-1.8),w>3&&z(g-1.2,_-1.3)):(Z(m+1,m+2.3,.55,.95),z(g-1.25,.7))}h.push(["Accesible",64.5,2.6,a-.1,Math.PI,1.1],["Accesible",64.5,2.6,o+.1,0,1.1]),up(h,1),hp(s,n,h)}var vi=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new fi(n);return s.colorSpace=nn,s.anisotropy=4,s},zs=i=>(i.wrapS=i.wrapT=wi,i),xn=(()=>{let i=11;return()=>(i=i*16807%2147483647)/2147483647})();function Mv(){let i=zs(vi(512,512,(l,h)=>{l.fillStyle="#b5b0a2",l.fillRect(0,0,h,h);for(let f=0;f<4;f++)for(let c=0;c<4;c++){let u=212+xn()*9|0;l.fillStyle=`rgb(${u},${u-4},${u-15})`,l.fillRect(f*128+1,c*128+1,126,126)}for(let f=0;f<5200;f++){let c=xn()>.5?245:165;l.fillStyle=`rgba(${c},${c-3},${c-12},.22)`,l.fillRect(xn()*h,xn()*h,1.6,1.6)}})),t=[[64,64],[320,192],[192,448]],e=zs(vi(512,512,(l,h)=>{l.fillStyle="#63625f",l.fillRect(0,0,h,h);for(let f=0;f<4;f++)for(let c=0;c<4;c++){let u=92+xn()*9|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*128+3,c*128+3,122,122)}l.strokeStyle="#8b8a86",l.lineWidth=2;for(let f=0;f<=4;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,h),l.moveTo(0,f*128),l.lineTo(h,f*128),l.stroke();for(let[f,c]of t)l.fillStyle="#d8d6d0",l.beginPath(),l.arc(f,c,17,0,7),l.fill()})),n=zs(vi(512,512,(l,h)=>{l.fillStyle="#2b2a28",l.fillRect(0,0,h,h);for(let[f,c]of t){let u=l.createRadialGradient(f,c,8,f,c,44);u.addColorStop(0,"rgba(255,240,214,.55)"),u.addColorStop(1,"rgba(255,240,214,0)"),l.fillStyle=u,l.fillRect(f-44,c-44,88,88),l.fillStyle="#fff6e6",l.beginPath(),l.arc(f,c,14,0,7),l.fill()}})),s=zs(vi(256,256,(l,h)=>{l.fillStyle="#c9a566",l.fillRect(0,0,h,h);for(let f=0;f<420;f++)l.fillStyle=xn()>.5?"rgba(238,208,150,.25)":"rgba(140,102,48,.2)",l.fillRect(xn()*h,xn()*h,1.5,20+xn()*60);l.strokeStyle="#7d5f30",l.lineWidth=4;for(let f=0;f<=2;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,h),l.moveTo(0,f*128),l.lineTo(h,f*128),l.stroke()})),r=zs(vi(256,256,(l,h)=>{for(let f=0;f<4;f++)for(let c=0;c<4;c++){let u=((f+c)%2?88:118)+xn()*10|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*64,c*64,64,64)}for(let f=0;f<2600;f++){let c=70+xn()*80|0;l.fillStyle=`rgba(${c},${c},${c},.3)`,l.fillRect(xn()*h,xn()*h,2,2)}})),a=zs(vi(128,128,(l,h)=>{l.fillStyle="#a3a39e",l.fillRect(0,0,h,h);for(let f=0;f<2600;f++){let c=110+xn()*110|0;l.fillStyle=`rgba(${c},${c},${c-4},.4)`,l.fillRect(xn()*h,xn()*h,1.4,1.4)}})),o=zs(vi(256,256,(l,h)=>{l.fillStyle="#74797e",l.fillRect(0,0,h,h);for(let f=0;f<2600;f++){let c=95+xn()*50|0;l.fillStyle=`rgba(${c},${c},${c},.35)`,l.fillRect(xn()*h,xn()*h,2,2)}l.strokeStyle="#666b70",l.lineWidth=2,l.strokeRect(0,0,h,h)}));return{piso:i,cielo:e,luz:n,concreto:o,veta:s,tapete:r,grano:a}}function Za(i,t,e="#fff",n=256,s=128,r){return vi(n,s,a=>{a.fillStyle=t,a.fillRect(0,0,n,s),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let o=s*(r?.5:.7);a.font=`800 ${o}px system-ui,sans-serif`;let l=a.measureText(i).width;if(l>n*.9&&(o*=n*.9/l,a.font=`800 ${o}px system-ui,sans-serif`),a.fillText(i,n/2,s*(r?.36:.53)),r){let h=s*.22;a.font=`600 ${h}px system-ui,sans-serif`;let f=a.measureText(r).width;f>n*.92&&(h*=n*.92/f,a.font=`600 ${h}px system-ui,sans-serif`),a.fillText(r,n/2,s*.76)}})}var xi=class{constructor(){this.m=new Map}pon(t,e){e.index&&(e=e.toNonIndexed());for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e)}caja(t,e,n,s,r,a,o){this.muros&&r>.32&&s<1.7&&this.muros.push([Math.min(e,n),Math.max(e,n),Math.min(a,o),Math.max(a,o),s+this.y,r+this.y]);let l=new Ve(Math.abs(n-e),Math.abs(r-s),Math.abs(o-a));l.translate((e+n)/2,(s+r)/2,(a+o)/2),this.pon(t,l)}losa(t,e,n,s,r,a,o=3.6,l){let h=new Ge,f=l?-1:1,c=[[e,s],[e,r],[n,r],[e,s],[n,r],[n,s]];l&&c.reverse(),h.setAttribute("position",new pe(c.flatMap(u=>[u[0],a,u[1]]),3)),h.setAttribute("normal",new pe(c.flatMap(()=>[0,f,0]),3)),h.setAttribute("uv",new pe(c.flatMap(u=>[u[0]/o,u[1]/o]),2)),this.pon(t,h)}cil(t,e,n,s,r,a,o=14){this.muros&&this.muros.push([e-s,e+s,n-s,n+s,r+this.y,a+this.y]);let l=new bn(s,s,a-r,o);l.translate(e,(r+a)/2,n),this.pon(t,l)}a(t){for(let[e,n]of this.m){let s=new se(ps(n),e);s.matrixAutoUpdate=!1,e.transparent&&(s.renderOrder=2),t.add(s)}return t}};function pp(i){let t=new ws,e=Mv(),n=(N,D={})=>new ke({color:N,roughness:.7,metalness:0,...D}),s=new Pr(i);t.environment=s.fromScene(new gc,.04).texture,t.environmentIntensity=.45,s.dispose();let r={piso:n("#c4c2ba",{map:e.piso,roughness:.16,metalness:.05}),cielo:n("#ffffff",{map:e.cielo,emissive:"#ffffff",emissiveMap:e.luz,emissiveIntensity:.9,roughness:.5}),losa:n("#79828b"),muro:n("#d2d0c8"),tapa:n("#7f8b97"),aluminio:n("#8e99a3",{metalness:.7,roughness:.35}),oscuro:n("#30363c",{metalness:.4,roughness:.5}),col:n("#ffffff",{map:e.grano,roughness:.7}),base:n("#e4e3de",{roughness:.4}),veta:n("#ffffff",{map:e.veta,emissive:"#c9a566",emissiveIntensity:.16,roughness:.55}),lampara:new en({color:"#fff3dc",toneMapped:!1}),tapete:n("#ffffff",{map:e.tapete,roughness:.95}),silla:n("#23282e",{roughness:.55}),madera:n("#33465f",{roughness:.4}),vidrio:new ke({color:"#b9d8e6",transparent:!0,opacity:.17,roughness:.06,metalness:.1,depthWrite:!1,side:qe}),vsala:new ke({color:"#d7eaf2",transparent:!0,opacity:.26,roughness:.08,depthWrite:!1,side:qe}),concreto:n("#ffffff",{map:e.concreto,roughness:.95}),raya:n("#e8c21b",{roughness:.8}),puente:n("#d5dade",{metalness:.25,roughness:.5}),alfombra:n("#46525e",{roughness:.95}),local:n("#5a5048",{emissive:"#ffd9a0",emissiveIntensity:.22}),goma:n("#1c1f23",{roughness:.9}),espejo:n("#c9dbe4",{metalness:.95,roughness:.06}),pa:n("#b4483c",{roughness:.5}),pb:n("#d9b45a",{roughness:.5}),pc:n("#3f6f8c",{roughness:.5}),azul:n("#dfe6e6",{roughness:.25}),pisob:n("#8b8a85",{roughness:.35}),caja:n("#b08d62",{roughness:.9}),pizarra:n("#20242a",{emissive:"#ffb45e",emissiveIntensity:.05}),avion:n("#f4f6f8",{roughness:.3,metalness:.1}),motor:n("#c9ced3",{metalness:.6,roughness:.3}),bus:n("#f2f4f6",{roughness:.35})},a=new Pa("#fff4e2",2);a.position.set(40,90,60),t.add(a,a.target),a.target.position.set(75,0,0);let o=new Aa("#dfeefb","#8d8a85",1.1);t.add(o);let l=new tn,h=new tn,f=new tn,c=new tn,u=new tn;t.add(l,h,f,c,u),h.position.y=4.7,f.position.y=4.7+4;let d=ap(xi,vi,r,l),p=sp(xi,vi,r,l,t),x=3.1,m=[],g=N=>Object.assign(new xi,{muros:m,y:N});{let N=g(4.7),D=x;N.caja(r.losa,0,150,-.5,-.02,-14.3,14.3),N.losa(r.piso,0,150,-14.3,14.3,0),N.losa(r.cielo,0,150,-14.3,14.3,D,4.8,!0),M(N,r,D),fp(N,r,D,Za,h);for(let[O,X,Q,J]of[[92,-5.3,124,-5.3],[92,7.1,124,7.1],[124,-5.3,124,7.1]])N.caja(r.vsala,O-.05,Q+.05,0,D,X-.05,J+.05);N.losa(r.alfombra,92.2,123.8,-5.1,6.9,.02),T(N,97,117,4.8,0,-3.2,1.3);for(let O of[-9.4,9.1]){N.caja(r.goma,93,121,0,.05,O-.6,O+.6);for(let X of[-.75,.75])N.caja(r.vsala,93,121,.05,.95,O+X-.02,O+X+.02),N.caja(r.oscuro,92.6,121.4,.93,1.02,O+X-.05,O+X+.05)}let $=(O,X,Q,J)=>{N.caja(r.vsala,O,X,.05,D-.05,Q,J),N.caja(r.aluminio,O,X,0,.12,Q-.03,J+.03),N.caja(r.aluminio,O,X,D-.15,D,Q-.03,J+.03)};$(3.2,35,-9.65,-9.55),$(3.2,35,9.95,10.05);let[q,S]=Ur.A,[v,L]=Ur.B,G=Ur.x;for(let[O,X]of[[-9.6,v],[L,q],[S,10]])$(3.15,3.25,O,X);for(let O of[v,L,q,S])$(3.2,G,O-.05,O+.05);for(let[O,X]of[Ur.A,Ur.B])N.caja(r.oscuro,3.2,G+.12,2.42,2.5,O,X);for(let O=6;O<35;O+=3.2)for(let X of[-9.6,10])N.caja(r.aluminio,O-.04,O+.04,0,D,X-.05,X+.05);b(N,r,D,1),_(N,r,D),w(N,r,Oe.P);for(let O of[-2.9,3.1])N.caja(r.madera,5.4,6.1,0,1.05,O-.75,O+.75);T(N,31.6,22.6,.4,4,0,1.1),T(N,31.6,22.6,1.7,4,0,1.1,1),N.a(h)}let y=4.4,A={...r};for(let N of["losa","piso","muro","tapa","local","alfombra","tapete"])A[N]=r[N].clone();{let N=A,D=g(4.7+4),$=y,q=3,S=[[22,150,-14.3,14.3],[0,22,-14.3,-1.2]];for(let[O,X,Q,J]of S)if(O===22){D.caja(N.losa,31.8,X,-.5,-.02,Q,J),D.losa(N.piso,31.8,X,Q,J,0);for(let nt of[[Q,-.3],[2.4,J]])D.caja(N.losa,22,31.8,-.5,-.02,nt[0],nt[1]),D.losa(N.piso,22,31.8,nt[0],nt[1],0)}else D.caja(N.losa,O,X,-.5,-.02,Q,J),D.losa(N.piso,O,X,Q,J,0);D.losa(N.cielo,0,150,-14.3,14.3,$,4.8,!0),M(D,N,$);let v=(O,X,Q,J,nt=q)=>{D.caja(N.vsala,O,X,.05,nt,Q,J),D.caja(N.aluminio,O,X,0,.1,Q-.03,J+.03),D.caja(N.aluminio,O,X,nt-.08,nt+.04,Q-.03,J+.03)},L=(O,X,Q,J=[])=>{let nt=O;for(let[ft,yt]of[...J].sort((k,ut)=>k[0]-ut[0]))v(nt,ft-yt/2,Q-.05,Q+.05),nt=ft+yt/2;v(nt,X,Q-.05,Q+.05)},G=(O,X,Q,J=[])=>{let nt=X;for(let[ft,yt]of[...J].sort((k,ut)=>k[0]-ut[0]))v(O-.05,O+.05,nt,ft-yt/2),nt=ft+yt/2;v(O-.05,O+.05,nt,Q)};v(0,22,-1.25,-1.15,1.1),v(21.95,22.05,2.4,14.3,1.1),v(22,31.8,-.35,-.25,1.1),v(22,33.8,2.35,2.45),v(21.95,22.05,-1.2,2.4,1.1),L(0,39.7,-1.6,[[De.A17.x,2.2]]),G(33.8,-14.3,-1.6,[[De.A16.z,2.2],[Rn.A15.z,1.8],[Rn.A14.z,1.8]]),L(33.8,39.7,2.4,[[De.A22.x,2.2]]),G(33.8,2.4,5.8,[[De.A23.z,2.8]]),L(33.8,88.6,-5.9,[[De.A13.x,2.4],[De.A10.x,2.4]]),G(88.6,-14.3,-5.9,[[Rn.A7.z,1.8],[Rn.A8.z,1.8]]),L(88.6,143,-6.8,[[Sn.A1.x,2.4]]),G(143,-14.3,-6.8),G(96.4,-6.8,.3,[[Sn.A4.z,2.2],[Sn.A3.z,2.4]]),L(91.8,96.4,-3.6),L(91.8,95.7,2.4,[[Sn.A5.x,2.4]]),L(33.8,97,5.8,[[Sn.A24.x,2.4],[Sn.A20.x,2.4],[Sn.A28.x,2.4]]),G(62,5.8,14.3),G(97,5.8,14.3),dp(D,N,q,Za,f),b(D,N,$,0),_(D,N,$);for(let O in Oe)if(O!=="P"){w(D,N,Oe[O]);let X=Oe[O],Q=de[O].s;for(let J of[-1.9,1.9])D.caja(N.madera,X.g+J-.6,X.g+J+.6,0,1.04,Q*11.6-.3,Q*11.6+.3),D.caja(N.muro,X.g+J-.66,X.g+J+.66,1.04,1.1,Q*11.6-.36,Q*11.6+.36),D.caja(N.oscuro,X.g+J-.22,X.g+J+.22,1.12,1.42,Q*11.6-.02,Q*11.6+.02);D.caja(N.oscuro,X.g-1.2,X.g+1.2,2.55,2.62,Q*11.6-.05,Q*11.6+.05)}D.a(f)}function T(N,D,$,q,S,v,L,G){let O=Math.round(Math.abs(v-S)/.18),X=G?r.tapa:r.goma;for(let nt=0;nt<O;nt++){let ft=D+($-D)*nt/O,yt=D+($-D)*(nt+1)/O,k=S+(v-S)*(nt+.5)/O;N.caja(X,ft,yt,k-.3,k,q-L/2,q+L/2)}let Q=Math.hypot($-D,v-S),J=Math.atan2(v-S,$-D);for(let nt of[-1,1]){let ft=new Ve(Q,.9,.05);ft.rotateZ(J),ft.translate((D+$)/2,(S+v)/2+.4,q+nt*(L/2+.04)),N.pon(G?r.vsala:r.aluminio,ft)}}function b(N,D,$,q){let S=Object.values(de).filter(G=>q||G.r);for(let G of[-1,1]){let O=0;for(let X of S.filter(Q=>Q.s===G).sort((Q,J)=>Q.x-J.x))v(O,X.x-1.3,G),O=X.x+1.3,N.caja(D.aluminio,X.x-1.35,X.x+1.35,2.5,2.62,G*14.3-.08,G*14.3+.08);v(O,150,G)}function v(G,O,X){N.caja(D.vidrio,G,O,.1,$,X*14.3-.03,X*14.3+.03);for(let Q=Math.ceil(G/1.9)*1.9;Q<O;Q+=1.9)N.caja(D.aluminio,Q-.035,Q+.035,0,$,X*14.3-.06,X*14.3+.06);for(let Q of[.08,1.1,...$>4?[1.95,2.8,3.65]:[2.1],$-.06])N.caja(D.aluminio,G,O,Q-.035,Q+.035,X*14.3-.05,X*14.3+.05)}let L=q?[[-14.3,-1.3],[1.3,14.3]]:[[-14.3,14.3]];for(let[G,O]of L){N.caja(D.vidrio,-.03,.03,.1,$,G,O);for(let X=G;X<=O;X+=1.9)N.caja(D.aluminio,-.06,.06,0,$,X-.035,X+.035);N.caja(D.aluminio,-.05,.05,1.07,1.13,G,O)}}function M(N,D,$){for(let q=8.9;q<150;q+=8.9){N.losa(D.veta,q-.6,q+.6,-14.3,14.3,$-.015,1.2,!0);for(let S=-14.3+1.6;S<14.3-1.6;S+=2.6)N.losa(D.lampara,q+.18,q+.42,S,S+1.25,$-.03,1,!0)}}function _(N,D,$){let q=14.3-.65;for(let S=8.9;S<150;S+=8.9)for(let v of[-1,1])if(!Object.values(de).some(L=>L.s===v&&Math.abs(L.x-S)<1.75)){N.cil(D.col,S,v*q,.36,1.1,$,16),N.cil(D.base,S,v*q,.39,0,1.1,16);for(let L=1.75;L<$-.3;L+=1.15)for(let G of[-1,1]){let Q=new bn(.03,.03,Math.hypot(1.5,.6),6);Q.rotateZ(Math.PI/2),Q.rotateY(-Math.atan2(v*.6,G*1.5)),Q.translate(S+G*1.5/2,L,v*(q+.6/2)),N.pon(D.aluminio,Q)}}}function w(N,D,$){for(let q of $.bl)N.losa(D.tapete,q.x0-1.1,q.x1+1.1,q.z0-.7,q.z1+.7,.012,2.4);for(let q of $.bl)for(let S=q.x0;S<=q.x1+.01;S+=Fr){N.caja(D.aluminio,S-.04,S+.04,.3,.38,q.z0-.3,q.z1+.3);for(let v=q.z0;v<=q.z1+.01;v+=.62)for(let L of[-1,1]){N.caja(D.silla,S+L*.17,S+L*.63,.4,.46,v-.26,v+.26);let G=new Ve(.05,.5,.52);G.rotateZ(L*.16),G.translate(S+L*.12,.7,v),N.pon(D.silla,G)}for(let v of[q.z0,(q.z0+q.z1)/2,q.z1])N.caja(D.aluminio,S-.35,S+.35,0,.05,v-.04,v+.04),N.caja(D.aluminio,S-.03,S+.03,0,.35,v-.03,v+.03)}}let I=new tn;t.add(I);let C={};function B(N,D,$,q,S,v=.12,L=0){let G=q[0]-$[0],O=q[2]-$[2],X=Math.hypot(G,O)||1,Q=-O/X*S,J=G/X*S,nt=[[$,1],[$,-1],[q,-1],[q,1]].map(([ft,yt])=>[ft[0]+Q*yt,ft[1]+L,ft[2]+J*yt]);F(N,D,nt,v)}function F(N,D,$,q){let S=[],v=(O,X,Q,J)=>S.push(...O,...X,...Q,...O,...Q,...J),L=$.map(O=>[O[0],O[1]-q,O[2]]);v($[3],$[2],$[1],$[0]),v(L[0],L[1],L[2],L[3]);for(let O=0;O<4;O++){let X=(O+1)%4;v($[O],$[X],L[X],L[O])}let G=new Ge;G.setAttribute("position",new pe(S,3)),G.setAttribute("uv",new pe(new Float32Array(S.length/3*2),2)),G.computeVertexNormals(),N.pon(D,G)}function R(N,D,$,q,S){let v=$[0]-D[0],L=$[2]-D[2],G=Math.hypot(v,L)||1,O=-L/G*q,X=v/G*q;for(let Q of[-1,1]){let J=[D[0]+O*Q,D[1],D[2]+X*Q],nt=[$[0]+O*Q,$[1],$[2]+X*Q],ft=new Ge,yt=[J,nt,[nt[0],nt[1]+S,nt[2]],J,[nt[0],nt[1]+S,nt[2]],[J[0],J[1]+S,J[2]]];ft.setAttribute("position",new pe(yt.flat(),3)),ft.setAttribute("uv",new pe(new Float32Array(12),2)),ft.computeVertexNormals(),N.pon(r.vidrio,ft);let k=Math.max(1,Math.round(G/2.4));for(let ut=0;ut<=k;ut++){let St=ut/k,Pt=J[0]+(nt[0]-J[0])*St,Ut=J[1]+(nt[1]-J[1])*St,It=J[2]+(nt[2]-J[2])*St;N.caja(r.aluminio,Pt-.04,Pt+.04,Ut,Ut+S,It-.04,It+.04)}for(let ut of[1,S]){let St=new Ve(.05,.05,Math.hypot(G,$[1]-D[1]));St.rotateX(-Math.atan2($[1]-D[1],G)),St.rotateY(Math.atan2(v,L)),St.translate((J[0]+nt[0])/2,(J[1]+nt[1])/2+ut,(J[2]+nt[2])/2),N.pon(r.aluminio,St)}}}function P(N){for(let S of[...c.children])S.geometry.dispose(),c.remove(S);let D=new xi,$=4.7+4+N,q=4.7+(4+N)/2;for(let S in de){let v=de[S];if(!v.r)continue;let L=v.r,G=v.s,O=v.x+L*2.2,X=O+L*gi,Q=X+L*2;for(let[J]of[[4.7],[$]]){D.caja(r.alfombra,v.x-2.1,v.x+2.1,J-.2,J+.01,G*14.3,G*18.7),D.caja(r.vidrio,v.x-L*2.1,v.x-L*2.05,J,J+2.6,G*14.3,G*18.7),J!==4.7&&D.caja(r.vidrio,v.x-2.1,v.x+2.1,J,J+2.6,G*18.65,G*18.7);for(let nt of[[-2.1,18.7],[2.1,18.7]])D.caja(r.aluminio,v.x+nt[0]-.06,v.x+nt[0]+.06,J,J+2.6,G*nt[1]-.06,G*nt[1]+.06)}for(let[J,nt,ft]of[[17.6,$,q],[15.5,4.7,q]]){let yt=[O-L*.1,nt,G*J],k=[X,ft,G*J];B(D,r.alfombra,yt,k,.98,.18),R(D,yt,k,.98,2.3)}D.caja(r.alfombra,X,Q,q-.18,q,G*14.5,G*18.6),D.caja(r.vidrio,Q-.05,Q,q,q+2.3,G*14.5,G*18.6);for(let J of[X,(O+X)/2])D.cil(r.aluminio,J,G*16.55,.16,0,J===X?q-.18:4.7+(q-4.7)/2-.2,8)}D.a(c)}{let N=new xi;for(let D in de){let $=de[D],q=[$.s?[$.x,4.7,$.s*($.r?18.7:14.3)]:[0,4.7,0]];$.fijo.forEach((ft,yt)=>q.push([ft[0],4.7-(yt===$.fijo.length-1?.5:.2),ft[1]]));for(let ft=1;ft<q.length;ft++){B(N,r.alfombra,q[ft-1],q[ft],1.25,.35),R(N,q[ft-1],q[ft],1.25,2.5);let yt=q[ft];N.cil(r.aluminio,yt[0],yt[2],.28,0,yt[1]-.3,10)}let S=q[q.length-1];N.cil(r.puente,S[0],S[2],1.9,S[1]-.35,S[1],20);let[v,L]=$.esc,G=22;for(let ft=0;ft<G;ft++){let yt=.25+1.25*(ft+.5)/G,k=(4.7-.6)*(1-(ft+.5)/G),ut=new Ve(1.3,.06,.34);ut.rotateY(Math.atan2(v,L)),ut.translate(S[0]+v*yt,k,S[2]+L*yt),N.pon(r.aluminio,ut)}let O=new tn,X=new xi;X.caja(r.puente,-1.35,1.35,-.3,0,0,1),X.caja(r.vidrio,-1.35,-1.3,0,2.3,0,1),X.caja(r.vidrio,1.3,1.35,0,2.3,0,1);for(let ft of[0,.33,.66,1])for(let yt of[-1.32,1.32])X.caja(r.aluminio,yt-.05,yt+.05,0,2.35,ft-.012,ft+.012);X.a(O);let Q=new se(new bn(1.9,1.9,.3,18),r.puente),J=new se(new bn(.22,.3,1,8),r.aluminio),nt=new hn;I.add(O,Q,J,nt),C[D]={t:O,cab:Q,pata:J,rue:nt,E:S,k:-1}}N.a(I)}function U(N,D,$){let q=C[N],S=de[N],v=D+($?10:0);if(q.key===v)return;q.key=v;let L=4.7+($?-.1:-1.25),G=q.E,O=.35+.65*D,X=[G[0]+(S.D[0]-G[0])*O,G[1]+(L-G[1])*D,G[2]+(S.D[1]-G[2])*O],Q=X[0]-G[0],J=X[2]-G[2],nt=Math.hypot(Q,J);q.B=X,q.k=D,q.t.position.set(...G),q.t.rotation.set(-Math.atan2(X[1]-G[1],nt),Math.atan2(Q,J),0,"YXZ"),q.t.scale.z=Math.hypot(nt,X[1]-G[1]);let ft=[S.f[1],-S.f[0]];q.cab.position.set(X[0]+ft[0]*2.62,X[1]-.17,X[2]+ft[1]*2.62),p.ponTunel(N,G,X,S.f),q.cab.rotation.y=Math.atan2(Q,J);let yt=[G[0]+Q*.72,G[2]+J*.72],k=G[1]+(X[1]-G[1])*.72;q.pata.position.set(yt[0],k/2,yt[1]),q.pata.scale.y=k-.4,q.rue.position.set(yt[0],.45,yt[1]),q.rue.rotation.y=Math.atan2(Q,J)}let Z={},z=(N,D,$,q=.025)=>{let S=$.map(([L,G,O,X])=>{let Q=new Vn(G-L,X-O);return Q.rotateX(-Math.PI/2),Q.translate((L+G)/2,q,(O+X)/2),Q}),v=new se(ps(S),new en({toneMapped:!1,color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}));v.visible=!1,v.renderOrder=1,N.add(v),Z[D]=v};for(let N in $a)z(h,N,$a[N]);for(let N in Oe)N!=="P"&&z(f,"S"+N,[Oe[N].r]);let V={},Y=new Ve(1,.12,.2),tt=new en({visible:!1});function rt(N,D,$,q,S){let v=new tn,L=N===h?2.2:2.6,G=Math.min(1.05,$.a/2-.15),O=$.a/2-G,X=new xi;for(let ft of[-1,1])O>.2&&!q&&X.caja(r.vsala,ft*G,ft*$.a/2,.05,L,-.04,.04),X.caja(r.aluminio,ft*G-.06,ft*G+.06,0,L,-.08,.08);X.caja(r.aluminio,-$.a/2,$.a/2,L,L+.1,-.08,.08),X.a(v);let Q=new se(new Ve(G*2+.1,.12,.2),new en({toneMapped:!1,color:"#888"}));Q.position.y=L+.16,v.add(Q);let J=[-1,1].map(ft=>{let yt=new tn;yt.position.x=ft*G;let k=new se(new Ve(G-.03,L-.1,.05),new ke({color:"#cfe6ee",transparent:!0,opacity:.42,roughness:.08,depthWrite:!1}));k.position.set(-ft*(G-.03)/2,L/2,0),k.renderOrder=2;let ut=new se(new Ve(.05,.9,.14),r.oscuro);ut.position.set(-ft*(G-.18),1.1,0);let St=new se(new Ve(G-.03,.12,.07),r.aluminio);return St.position.set(-ft*(G-.03)/2,.08,0),yt.add(k,ut,St),v.add(yt),{e:yt,s:ft,h:k}});if(!S){let ft=N===h?.44:.55,yt=Za(D,"#1b2430"),k=new se(new Vn(ft*2,ft),new en({toneMapped:!1,map:yt}));k.position.set(0,L+.27+ft/2,.03);let ut=k.clone();ut.rotation.y=Math.PI,ut.position.z=-.03,v.add(k,ut)}v.position.set($.x,0,$.z),$.e==="x"&&(v.rotation.y=Math.PI/2),N.add(v);let nt=new se(new Ve($.a,3.4,1.4),new en({toneMapped:!1,visible:!1}));nt.position.y=1.7,nt.userData.puerta=D,v.add(nt),V[D]={g:v,hojas:J,tira:Q,caja:nt,ab:0,quiere:0,G:N}}for(let N in an)rt(h,N,an[N]);for(let N in De)rt(f,N,De[N],1);for(let N in Sn)rt(f,N,Sn[N],1);for(let N in Rn)rt(f,N,Rn[N],1);for(let N in on)rt(h,N,on[N],1,1);for(let N in Pe)Pe[N].n[0]==="A"?rt(f,N,Pe[N],1):ot(Pe[N].f?f:h,N,Pe[N]);for(let N in _n)rt(_n[N].f?f:h,N,_n[N],1,1);function ot(N,D,$){let q=new tn,S=2.12,v=$.a/2,L=new xi;for(let Q of[-1,1])L.caja(r.aluminio,Q*v-.05,Q*v+.05,0,S,-.08,.08);L.caja(r.aluminio,-v,v,S,S+.1,-.08,.08),L.a(q);let G=new se(Y,new en({toneMapped:!1,color:"#888"}));G.scale.x=$.a,G.position.y=S+.13,q.add(G);let O=[-1,1].map(Q=>{let J=new tn;J.position.x=Q*(v-.05);let nt=new xi;nt.caja(r.tapa,Q>0?-(v-.07):0,Q>0?0:v-.07,.02,S-.02,-.025,.025),nt.caja(r.oscuro,Q>0?-(v-.12):v-.2,Q>0?-(v-.2):v-.12,.95,1.08,-.07,.07),nt.a(J);for(let ft of J.children)ft.matrixAutoUpdate=!0;return q.add(J),{e:J,s:Q}});q.position.set($.x,0,$.z),$.e==="x"&&(q.rotation.y=Math.PI/2),N.add(q);let X=new se(Y,tt);X.scale.set($.a,14,4),X.position.y=1.2,X.userData.puerta=D,q.add(X),V[D]={g:q,hojas:O,tira:G,caja:X,ab:0,quiere:0,G:N}}function bt(N){let D=!1;for(let $ in V){let q=V[$];if(q.ab!==q.quiere){let S=q.quiere-q.ab;q.ab=Math.abs(S)<.02?q.quiere:q.ab+Math.sign(S)*Math.min(Math.abs(S),N*1.6),D=!0;for(let v of q.hojas)v.e.rotation.y=v.s*-1.45*q.ab}}return D}let ct={},_t=N=>N[0]==="B"?"#1457b8":"#e8710a";function Ct(N,D,$,q,S,v,L=2.4,G=1.2){let O=new se(new Vn(L,G),new en({toneMapped:!1}));O.position.set($,q,S),O.rotation.y=v,D.add(O);let X=new se(O.geometry,O.material);X.position.set($-Math.sin(v)*.03,q,S-Math.cos(v)*.03),X.rotation.y=v+Math.PI,D.add(X),(ct[N]=ct[N]||{l:[],t:null}).l.push(O)}for(let N in Oe)if(N!=="P"){let D=de[N].s;Ct(N,f,Oe[N].g,3.25,D*11.6,D<0?0:Math.PI)}Ct("PA",h,5.2,2.74,on.PA.z,Math.PI/2,1.5,.5),Ct("PB",h,5.2,2.74,on.PB.z,Math.PI/2,1.5,.5),Ct("P",h,20.5,2.6,.4,Math.PI/2,2,.8);function Dt(N,D,$){let q=ct[N];if(!q||q.t===D)return;q.t=D;let S=Za(D||"—",$||(D?D.includes("/")?"#4b5563":_t(D):"#4b5563"),"#fff",256,128);for(let v of q.l)v.material.map?.dispose(),v.material.map=S,v.material.needsUpdate=!0}for(let[N,D,$,q]of[[-11,"Migración","#1457b8","Llegadas internacionales"],[11.4,"Llegadas nacionales","#e8710a","Salida y equipaje"]]){let S=new se(new Vn(5.4,1.1),new en({toneMapped:!1,map:Za(D,$,"#fff",640,130,q),side:qe}));S.position.set(149.6,2.5,N),S.rotation.y=-Math.PI/2,h.add(S)}let wt={};function Gt(N,D,$,q,S,v=1){let L=new qi(new Li({toneMapped:!1,sizeAttenuation:!1,depthTest:!1,transparent:!0}));return L.userData={k:N,f:q,h:S,x:D,z:$,tam:v},L.renderOrder=9,u.add(L),wt[N]=L,L}function re(N,D,$,q,S,v){let L=wt[N],G=[D,$,q,S,v].join("|");if(v&&(L.userData.tam=v),L.userData.kk===G)return;L.userData.kk=G,L.material.map?.dispose();let O=Math.max(150,D.length*46+44,(S||"").length*17+30),X=S?120:84;L.material.map=vi(O,X,Q=>{Q.fillStyle=$,Q.beginPath(),Q.roundRect(2,2,O-4,X-4,22),Q.fill(),Q.lineWidth=4,Q.strokeStyle="rgba(255,255,255,.85)",Q.stroke(),Q.fillStyle=q,Q.textAlign="center",Q.textBaseline="middle",Q.font="800 56px system-ui,sans-serif",Q.fillText(D,O/2,S?42:X/2+3),S&&(Q.font="600 28px system-ui,sans-serif",Q.fillText(S,O/2,92))}),L.material.needsUpdate=!0,L.userData.w=O,L.userData.h2=X,L.scale.set(O*34e-5*L.userData.tam,X*34e-5*L.userData.tam,1)}for(let N in an)Gt(N,an[N].x,an[N].z,0,4.1);for(let N in De)Gt(N,De[N].x,De[N].z,1,3.9);for(let N in on)Gt(N,on[N].x,on[N].z,0,3.6,.9);for(let N in de){let D=de[N];Gt("P"+N,D.D[0]-D.f[0]*3,D.D[1]-D.f[1]*3,0,7,1.15)}for(let N in Oe){let D=Oe[N].r;Gt("S"+N,N==="P"?14:(D[0]+D[1])/2,N==="P"?-6:(D[2]+D[3])/2,Oe[N].f,2.6,1.1)}Gt("mig",146,-11,0,3.8,.9),Gt("lln",146,11.4,0,3.8,.9),re("mig","Migración","#1457b8","#fff"),re("lln","Llegadas nal.","#b45309","#fff");let xt={};function jt(N,D,$){let q=xt[N]=xt[N]||{},S=de[N],v=null;for(let L in q)q[L].visible=!1;if(D){let L=q[D.tipo];if(!L){L=q[D.tipo]=Jd(D.tipo),l.add(L),L.rotation.y=Math.atan2(S.f[0],S.f[1]);let O=L.userData.r+.15,X=S.f[1],Q=-S.f[0];L.userData.o=[S.D[0]-X*O+S.f[0]*L.userData.p,S.D[1]-Q*O+S.f[1]*L.userData.p]}let G=(1-$)*70;L.visible=!0,L.position.set(L.userData.o[0]-S.f[0]*G,0,L.userData.o[1]-S.f[1]*G),L.userData.ponAero(D.al),v=L}return U(N,D?Math.max(0,($-.98)/.02):0,D&&D.ancho),v}P(0);let ae=[0,1].map(()=>{let N=new se(new bn(.012,.012,1,5),r.goma);return N.visible=!1,t.add(N),N}),$t=new et,_e=new et,he=new et(0,1,0);function Be(N,D,$,q){let S=L=>4.7+L*(4+q);$t.set(D[0]-Math.cos(D[3])*.22,S(D[2])+.86,D[1]+Math.sin(D[3])*.22),_e.set($[0]+Math.sin($[3])*.06,S($[2])+.47,$[1]+Math.cos($[3])*.06);let v=ae[N];v.visible=$t.distanceTo(_e)<3,v.position.lerpVectors($t,_e,.5),v.scale.y=$t.distanceTo(_e),v.quaternion.setFromUnitVectors(he,_e.sub($t).normalize())}let Wt=N=>{for(let D=N;D<2;D++)ae[D].visible=!1},Ye=new ne("#bcd7ea"),xe=new ne("#0c1522"),je=new ne("#e9a877");t.background=new ne;let be=new se(new ba(600,24,12),new ii({side:dn,depthWrite:!1,uniforms:{h:{value:new ne},c:{value:new ne}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 h,c;void main(){float y=clamp(normalize(d).y,0.,1.);gl_FragColor=vec4(mix(h,c,pow(y,.6)),1.);
#include <colorspace_fragment>
}`}));be.frustumCulled=!1,be.renderOrder=-10,t.add(be);let Ne=new ne("#3f86c6"),it=new ne("#04070e");t.fog=new oa("#fff",190,420);function Te(N){let D=(N/60%24+24)%24,$=Fs.smoothstep(D,5.4,6.6)*(1-Fs.smoothstep(D,17.5,18.7)),q=4*$*(1-$);t.background.copy(xe).lerp(Ye,$).lerp(je,q*.5),t.fog.color.copy(t.background),be.material.uniforms.h.value.copy(t.background),be.material.uniforms.c.value.copy(it).lerp(Ne,$),a.intensity=.2+1.9*$,o.intensity=.55+.35*$,t.environmentIntensity=.4+.2*$,r.cielo.emissiveIntensity=1.25-.45*$,a.position.set(75+Math.cos((D-6)/12*Math.PI)*110,40+80*$,62),p.noche(1-$),d.foco.color.set($>.6?"#8d9296":"#fff6df")}let me=-1;function ue(N){if(N===me)return;me=N;let D={piso:.1,losa:.04,muro:.22,tapa:.1,local:.2,alfombra:.3,tapete:.35};for(let $ in D){let q=A[$],S=N>.01;q.transparent!==S&&(q.transparent=S,q.needsUpdate=!0),q.opacity=1-N*(1-D[$]),q.depthWrite=!S}}return{S:t,G0:l,G47:h,G87:f,GR:c,GP:I,letras:u,zonas:Z,puertas:V,mueve:bt,ponSala:Dt,ponRot:re,rot:wt,ponAvion:jt,ponCorrea:Be,correas:Wt,rampas:P,CA:p,ponPisos:ue,sol:a,muros:m,tele:C,hora:Te,M:r,H4:x,H8:y}}var cn=(i,t,...e)=>({n:i,f:t,ida:e,v:e[e.length-1]}),wu={R2:[cn("Baños del pasillo a migración",0,[139,-11.1],[139,-6.7],[142,-6.6],[141.9,-5.2],[142,-1.6]),cn("Baño de mujeres del pasillo a migración",0,[138.9,-11.1],[138.9,-6.7],[135.9,-6.7],[135.9,-5.2],[136,-1.6]),cn("Cuarto de aseo junto a migración",0,[127.5,-11.2],[127.5,.4],[131,.4],[132.6,.2]),cn("Oficinas junto a migración",0,[127.4,-11.2],[127.4,2.4],[131,2.4],[135.6,2.6],[138.2,2.4],[139.6,4.4]),cn("Hall de ascensor",0,[89.6,-11.2],[89.6,-6.2],[90,-3.4])],R1:[cn("Depósito",0,[50.9,-11.5],[50.9,-6.4],[53.5,-6.4],[59,-6.3]),cn("Cuarto de aseo de la punta",0,[50.8,-11.5],[50.8,-8.6],[48.14,-8.6],[46.9,-8.4],[46.8,-3])],L1:[cn("Cuarto técnico de la punta",0,[50.85,11.9],[50.85,7.3],[48.14,7.3],[47.2,7.4])],L2:[cn("Hall de escaleras",0,[80.6,11.3],[80.6,8.3],[80.4,1.7],[83.4,1.6]),cn("Cuarto eléctrico",0,[83,11.3],[83,8.3],[82.8,5.4]),cn("Oficina de operaciones",0,[85.7,11.3],[85.7,8.3],[86,5.9],[90,5.9])]},Au=[cn("Baño de hombres, lado internacional",1,[45.95,-4.7],[45.95,-2.5],[47.5,-2.4],[52,-2.2]),cn("Baño de mujeres, lado internacional",1,[61.45,-4.7],[61.45,-2.5],[59.9,-2.4],[55.5,-2.2]),cn("Baño accesible",1,[64.5,-4.7],[64.5,-2.6])],mp=[cn("Baño accesible",1,[64.5,4.1],[64.5,1.4]),cn("Baño de hombres, lado nacional",1,[66.25,4.1],[66.25,1.3],[67.8,1.2],[72,1]),cn("Baño de mujeres, lado nacional",1,[81.35,4.1],[81.35,1.3],[79.8,1.2],[75.6,1])],bv={P:[cn("Baño de mujeres de la sala",0,[38.5,2.7],[43.4,2.3],[43.4,3.75],[41.8,3.8],[41.6,5.2],[41.5,8.6]),cn("Baño accesible de la sala",0,[38.5,2.6],[43.3,2.2],[47.2,2.1],[47.2,3.8]),cn("Baño de hombres de la sala",0,[38.4,2.6],[38.5,-1.75],[43.1,-1.75],[43.1,-3],[41.4,-3.6],[41.3,-8])],22:Au,24:Au,17:mp},Un=(i,t,e,n,...s)=>cn(i,1,[t,n],[t,e],...s),Sv={int:[...Au,Un("Green Fire Jewelry",101.7,2.6,-2.6),Un("Precolombinos La Ermita",104,2.6,-2.6),Un("Cocosanta",108.4,1.5,-2.6),Un("Bodega",114.4,1.4,-2.6),Un("Attenza Duty Free",124.2,3.2,-2.6),Un("Bodega",127,4.5,-2.6),Un("Almacén Bacatá",131.3,3.4,-2.6),Un("Cuarto de aseo",133.8,2.4,-2.6),Un("Droguería PURA",136.7,1.8,-2.6),Un("Emprende 57",139.35,2.4,-2.6),Un("Cuarto técnico",142,2.4,-2.6)],nal:[...mp,cn("Cuarto técnico",1,[98,4.4],[98,2.9],[98,1.7]),Un("Travel Market",115.2,7.4,11.6),Un("Café Don Pedro",124.7,8.9,11.6),Un("The Cookie Company",131.8,8.9,11.6),Un("Mundo Delicias",134.8,9,11.6),Un("Bodega",136.8,8.6,11.6)]},Tv=i=>{let t=i.ida.slice(0,-1).reverse();return[...i.ida.map((e,n)=>[e[0],e[1],i.f,0,n?1:0,n===i.ida.length-1?1:0]),...t.map((e,n)=>[e[0],e[1],i.f,0,n<t.length-1?1:0,0])]},Mc=i=>i.flatMap(Tv),ks=i=>i.bloque?Sv[i.bloque].filter(t=>!i.tras||!/^Baño/.test(t.n)):i.nodos?i.nodos.flatMap(t=>wu[t]||[]):bv[i.k]||[];var Or=70,gp=38,Ja=46;function Eu(i,t){let e=Math.round((i.x1-i.x0)/Fr),n=[];for(let a=0;a<e;a++)n.push(i.x0+(a+.5)*Fr);t&&n.reverse();let s=Math.abs(i.z0-i.a)>Math.abs(i.z1-i.a)?i.z0-.5:i.z1+.5,r=[];return n.forEach((a,o)=>{let l=o%2===0;r.push([a,l?i.a:s],[a,l?s:i.a])}),n.length%2&&r.push([n[n.length-1],i.a]),r}var Br=class{constructor(t,e,n={}){this.id=t,this.N=e.map(s=>s[4]||0),this.c=zi(e.map(s=>[s[0],s[1],s[2]??n.f??1,s[3]||0,0])),this.T=[],this.o=n,this.t=0,this.s=0}espera(t,e){return t>0&&(this.T.push([this.t,this.t+t,this.s,this.s,e||24]),this.t+=t),this}hasta(t,e){if(t=Math.min(this.c.L,t),t>this.s){let n=(t-this.s)/e;this.T.push([this.t,this.t+n,this.s,t,0]),this.t+=n,this.s=t}return this}s2(t){return this.c.S[t]}punto(t,e){let{P:n,S:s,L:r}=this.c;t=Math.max(0,Math.min(r,t));let a=1,o=n.length-1;for(;a<o;){let c=a+o>>1;s[c]<t?a=c+1:o=c}let l=n[a-1],h=n[a],f=s[a]>s[a-1]?(t-s[a-1])/(s[a]-s[a-1]):0;return e.x=l[0]+(h[0]-l[0])*f,e.z=l[1]+(h[1]-l[1])*f,e.f=l[2]+(h[2]-l[2])*f,e.h=0,e.ang=this.N[a]||this.N[a-1],e}visita(t,e,n,s){for(let r=e;r<=n;r++)this.hasta(this.s2(r),s),t[r][5]&&this.espera(.12,25);return this}en(t,e,n=0,s=0){let r=this.T;if(!r.length||t<r[0][0]||t>=r[r.length-1][1])return!1;let a=0;for(;a<r.length-1&&t>=r[a][1];)a++;let[o,l,h,f,c]=r[a],u=h+(f-h)*(l>o?(t-o)/(l-o):0)+n,d={},p={};this.punto(u-.45,d),this.punto(u+.45,p),this.punto(u,e);let x=p.x-d.x,m=p.z-d.z,g=Math.hypot(x,m);return e.g=g>.05?Math.atan2(x,m):0,e.ang&&(s*=.4),s&&g>.05&&(e.x+=m/g*s,e.z-=x/g*s),e.s=u,e.m=f>h?1:0,e.pose=c,e.sent=0,!0}},xp=(i,t)=>(e,n,s)=>e===0?t.en(n,s):e===1?t.en(n,s,-1.2,.6):e===2?i.en(n,s,-1.6,0):i.en(n,s,-.3,-.25);function Ru(i,t){let e=i.k,n=Oe[e],s=e==="P",r=n.f,a=vc(s?"20":e,"nal").slice(-3).map(_=>[_[0],_[1],_[2],0]);e==="17"&&a.unshift([35,4.1,1,0]);let o=a.length,[l,h]=a[o-1],f;if(s){let[_,w]=n.bl;f=[[20.4,_.a],[_.x1,_.a],...Eu(_,!0),[6.8,_.a],[6.8,w.a],...Eu(w,!1),[w.x1,w.a],[20.4,w.a]]}else{let _=n.bl[0],w=l>(_.x0+_.x1)/2;f=[[w?_.x1:_.x0,_.a],...Eu(_,w),[n.g,_.a]]}let c=Mc(ks(i)),u=[...a].reverse(),d=_=>[...a,..._.map(w=>[w[0],w[1],r]),...s?[[20.4,3,0],...c,[20.4,3,0]]:[],...u,...s?[]:[...c,[a[0][0],a[0][1],1]]],p=new Br("guia",d(f)),x=s?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{let _=n.bl[0],w=[],I=l>(_.x0+_.x1)/2,C=I?_.x1:_.x0,B=I?_.x0:_.x1;for(let F=0;F<=4;F++)w.push([C+(B-C)*F/4,_.a]);return w.push([n.g,_.a],[n.g,_.a+Math.sign(_.z0-_.a||1)*1.2],[n.g,_.a],[(n.g+l)/2,_.a]),w})(),m=new Br("ins",d(x)),g=p.s2(o-1);p.t=m.t=t,p.hasta(g,Or).hasta(p.s2(o-1+f.length),Ja),m.hasta(g,Or),x.forEach((_,w)=>{m.hasta(m.s2(o+w),gp),m.espera(w===x.length-1?0:w===x.length-3?.5:.28,w===x.length-3?25:24)}),m.hasta(m.s2(o+x.length),gp);let y=p.s2(o+f.length)-1.4,A=Math.max(p.t+(y-p.s)/Or,m.t);p.hasta(y,Or),m.espera(A-m.t+.4,25),p.espera(m.t-p.t+.03);let T=c.length+(s?1:0),b=(_,w,I)=>{s?(_.visita(w,I,I+T,Ja),_.hasta(_.c.L,Or)):(_.hasta(_.s2(I+u.length-1),Or),_.visita(w,I+u.length,w.length-1,Ja))};b(p,d(f),o+f.length),b(m,d(x),o+x.length);let M=Math.max(p.t,m.t);return m.espera(M-m.t,24),p.espera(M-p.t,24),{ini:t,dur:M-t,puerta:[a[0][0],a[0][1]],pos:xp(p,m)}}var _p=[["R2",[[142,-11.2],[126,-11],[122,-12.4],[93,-12.4],[89,-11.2],[56.8,-11.2]]],["R1",[[54.4,-11.4],[42,-12]]],["R0",[[39,-12],[3.4,-12],[1.6,-10.5],[1.6,-7.4]]],["T",[[1.6,-4.6],[1.6,1.5]]],["P",[[1.6,2.8],[1.6,6.2]]],["L0",[[1.6,9],[3.4,12],[22,12.1]]],["L1",[[24.6,12.1],[54,11.8]]],["L2",[[56.8,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[131,11.4]]]],Av=(i,t)=>{let e=(wu[i]||[]).map(a=>({s:a,x:a.ida[0][0]})),n=Math.sign(t[t.length-1][0]-t[0][0])||1,s=[];e.sort((a,o)=>(a.x-o.x)*n);let r=0;return t.forEach((a,o)=>{for(;o&&r<e.length&&(e[r].x-a[0])*n<=0;)s.push(...Mc([e[r++].s]));s.push([a[0],a[1],0])}),s},wv=i=>{let t=[...ks(i)].sort((r,a)=>a.ida[0][0]-r.ida[0][0]),e=i.bloque==="int"?-2.6:11.6,n=[[143,e,1]],s=1;for(let r of t)s&&r.ida[0][0]<99&&(s=0,n.push(...i.bloque==="int"?[[99,-2.6,1],[97.8,-4.8,1]]:[[98.9,11.6,1],[98.9,4.4,1]])),n.push(...Mc([r]));return n};function zr(i,t,e){let n;if(i.bloque)n=wv(i);else{let c=_p.map((u,d)=>i.nodos.includes(u[0])?d:-1).filter(u=>u>=0);n=_p.slice(Math.min(...c),Math.max(...c)+1).flatMap(u=>Av(...u))}let s=[n[0],n[n.length-1]],r=e?[...n].reverse():n,a=new Br("guia",r),o=new Br("ins",r),l=o.c.L,h=Math.max(1,Math.round(l/16));a.t=o.t=t,a.espera(.03);let f=c=>{let u=0;for(let d=1;d<r.length;d++){for(;!r[d][4]&&!r[d-1][4]&&c.s2(d)-u>16;)u+=16,c.hasta(u,Ja),c.espera(.05,24);c.visita(r,d,d,Ja),r[d][4]&&(u=c.s2(d))}};return f(a),f(o),o.espera(Math.max(0,a.t-o.t)+.35,25),a.espera(o.t-a.t),{ini:t,dur:o.t-t,cabos:s,sale:r[r.length-1],pos:xp(a,o)}}var Gs=[["ins",{ar:"#e9edf2",ab:"#1f2a3d"},"Inspector"],["seg",{ar:"#1d2b4a",ab:"#1d2b4a"},"Seguridad"],["seg",{ar:"#4a5138",ab:"#4a5138"},"Guía canino"],["can",{},"Canino"]];var Ka=new et;function ri(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ka.copy(t),Ka[n]=0,Ka.normalize();let h=.5*a/(a+o),f=1-Ka.angleTo(i)/l;return Math.sign(Ka[e])===1?f*h:o/(a+o)+h+h*(1-f)}var bc=class i extends Ve{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new et,h=new et,f=new et(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,x=new et,m=.5/a;for(let g=0,y=0;g<c.length;g+=3,y+=2)switch(l.fromArray(c,g),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),c[g+0]=f.x*Math.sign(l.x)+h.x*r,c[g+1]=f.y*Math.sign(l.y)+h.y*r,c[g+2]=f.z*Math.sign(l.z)+h.z*r,u[g+0]=h.x,u[g+1]=h.y,u[g+2]=h.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=ri(x,h,"z","y",r,n),d[y+1]=1-ri(x,h,"y","z",r,e);break;case 1:x.set(-1,0,0),d[y+0]=1-ri(x,h,"z","y",r,n),d[y+1]=1-ri(x,h,"y","z",r,e);break;case 2:x.set(0,1,0),d[y+0]=1-ri(x,h,"x","z",r,t),d[y+1]=ri(x,h,"z","x",r,n);break;case 3:x.set(0,-1,0),d[y+0]=1-ri(x,h,"x","z",r,t),d[y+1]=1-ri(x,h,"z","x",r,n);break;case 4:x.set(0,0,1),d[y+0]=1-ri(x,h,"x","y",r,t),d[y+1]=1-ri(x,h,"y","x",r,e);break;case 5:x.set(0,0,-1),d[y+0]=ri(x,h,"x","y",r,t),d[y+1]=1-ri(x,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ev=["#e4e1da","#2f4a6d","#7a2e34","#3f5f4a","#8f989f","#24282e","#b98f57","#5c7fa3","#6b5876","#a9503a","#cfd4d9","#394b3a","#7c8792","#8a664a"],vp=["#262b35","#3a3f47","#2d3648","#4a4640","#5a2a35"],Rv=["#2c3e57","#1f2937","#4b4a45","#33415c","#5b6470","#6d6456","#22262c"],Cv=["#15181c","#7c2230","#20466e","#5d6368","#2f5a49","#b98330"],Qi=(i,t)=>{let e=atob(i),n=e.length,s=new Uint8Array(n);for(let r=0;r<n;r++)s[r]=e.charCodeAt(r);return new t(s.buffer)},Pv={25:4,27:6},Iv=`uniform highp sampler2D uG;attribute vec3 hueso;attribute vec3 peso;attribute float parte;attribute vec3 iPose;attribute vec3 iAr;attribute vec3 iAb;varying vec3 vTinte;
mat3x4 filas(int b,int p){return mat3x4(texelFetch(uG,ivec2(b*3,p),0),texelFetch(uG,ivec2(b*3+1,p),0),texelFetch(uG,ivec2(b*3+2,p),0));}
mat3x4 pose(int p){return filas(int(hueso.x+.5),p)*peso.x+filas(int(hueso.y+.5),p)*peso.y+filas(int(hueso.z+.5),p)*peso.z;}`,Sc=class i{constructor(t,e=1800,n=60){let s=window.SG3DG;this.max=e,this.cerca=n,this.S=t,this.c=new ne,this.per={},this.todas=[];for(let c of s.g){let u=Qi(c.G,Float32Array),d=c.nb,p=new Rs(u,d*3,u.length/(d*12),Jn,En);p.needsUpdate=!0;let x=this.per[c.id]={id:c.id,mano:c.mano,alto:c.alto},m=c.id==="can"?4:c.id==="sen"?36:c.id.length>2?6:0,g=m||Math.min(n,40);x.pal=c.pal,x.h=this.malla(c.h,p,c.t,c.id==="sen"?14:g),c.l&&(x.l=this.malla(c.l,p,null,m||e>>1))}this.pas=s.g.filter(c=>c.id.length===2).map(c=>c.id);let r=(c,u,d)=>{let p=new ni(c,u,d);return p.frustumCulled=!1,p.count=0,p.instanceMatrix.setUsage(Us),p.setColorAt(0,new ne("#fff")),t.add(p),this.todas.push(p),p},a=(c={})=>new ke({roughness:.55,...c}),o=[],l=(c,u,d,p,x,m,g=.03,y=2)=>{let A=new bc(c,u,d,y,Math.min(g,c/2.01,u/2.01,d/2.01));A.translate(p,x,m),o.push(A)};l(.36,.54,.22,0,.35,0,.05,3);for(let c of[-.11,-.037,.037,.11])l(.026,.46,.236,c,.35,0,.012,1);this.maleta=r(ps(o),a({roughness:.42}),e>>1),o.length=0;for(let c of[-.13,.13])for(let u of[-.07,.07]){let d=new bn(.035,.035,.03,8).toNonIndexed();d.rotateZ(Math.PI/2),d.translate(c,.035,u),o.push(d)}for(let c of[-.09,.09])l(.016,.4,.016,c,.82,-.08,.004,1);l(.21,.03,.03,0,1.02,-.08,.012,1),this.manija=r(ps(o.map(c=>c.index?c.toNonIndexed():c)),a({color:"#2b2f35",metalness:.4}),e>>1),o.length=0,l(.29,.44,.15,0,0,0,.06,3),l(.22,.2,.06,0,-.08,-.09,.03,2),this.morral=r(ps(o),a({roughness:.9}),e>>1),o.length=0,l(.075,.15,.012,0,0,0,.006,1),this.cel=r(ps(o),a({color:"#101215",roughness:.2,emissive:"#5b7fa8",emissiveIntensity:.25}),e>>2);let h=new bn(.036,.024,.46,8);h.translate(0,.2,0),this.paleta=r(h,new ke({color:"#ff5a14",emissive:"#ff4a08",emissiveIntensity:1.1,roughness:.4}),40);let f=new fa(.36,16);f.rotateX(-Math.PI/2),f.translate(0,.03,0),this.sombra=r(f,this.ms=new en({transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}),e+12),this.sombra.renderOrder=1,this.quien=[],this.px=new Float32Array(e*3),this.fr=new Di,this.mm=new Le,this.es=new Pi(new et,1.1)}malla(t,e,n,s){let r=new Ia,a=(p,x,m,g)=>r.setAttribute(p,new An(x,m,g)),o=Qi(t.p,Int16Array),l=Qi(t.nn,Int8Array),h=new Float32Array(o.length),f=Qi(t.w,Uint8Array);for(let p=0;p<h.length;p++)h[p]=o[p]/8e3;a("position",h,3);let c=new Float32Array(l.length);for(let p=0;p<c.length;p++)c[p]=l[p]/127;a("normal",c,3),a("hueso",new Float32Array(Qi(t.b,Uint8Array)),3),a("peso",new Float32Array(f).map(p=>p/255),3),a("parte",new Float32Array(Qi(t.m,Uint8Array)),1),r.setIndex(new An(Qi(t.f,Uint16Array),1));let u=new ke({roughness:.78,side:qe,alphaTest:n?.45:0});if(t.uv){a("uv",Qi(t.uv,Uint16Array),2,!0);let p=new wn;p.flipY=!1,p.colorSpace=nn,p.anisotropy=4;let x=new Image;x.onload=()=>{p.image=x,p.needsUpdate=!0,this.listo&&this.listo()},x.src="data:image/webp;base64,"+n,u.map=p}else{let p=Qi(t.c,Uint8Array);a("color",new Float32Array(p).map(x=>Math.pow(x/255,2.2)),3),u.vertexColors=!0}u.onBeforeCompile=p=>{p.uniforms.uG={value:e},p.vertexShader=Iv+`
`+p.vertexShader.replace("#include <beginnormal_vertex>","mat3x4 G0=pose(int(iPose.x+.5));if(iPose.z>.01)G0=G0*(1.-iPose.z)+pose(int(iPose.y+.5))*iPose.z;vec3 objectNormal=vec4(normal,0.)*G0;vTinte=parte>.5&&parte<1.5?iAr:parte>1.5&&parte<2.5?iAb:vec3(1.);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*G0;"),p.fragmentShader=`varying vec3 vTinte;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTinte;`)};let d=new ni(r,u,s);return d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(Us),d.at=["iPose","iAr","iAb"].map(p=>{let x=new os(new Float32Array(s*3),3);return x.setUsage(Us),r.setAttribute(p,x),x}),d.tope=s,this.S.add(d),this.todas.push(d),d}empieza(t,e,n,s={}){this.n=0,this.off=t,this.filtro=e,this.L=[],this.cam=n,this.tr=s,n.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let r of this.todas)r.count=0}static m(t,e,n,s,r,a,o,l,h=0){let f=e*16,c=Math.sin(h),u=Math.cos(h);t[f]=o*l,t[f+1]=0,t[f+2]=-a*l,t[f+3]=0,t[f+4]=a*c*l,t[f+5]=u*l,t[f+6]=o*c*l,t[f+7]=0,t[f+8]=a*u*l,t[f+9]=-c*l,t[f+10]=o*u*l,t[f+11]=0,t[f+12]=n,t[f+13]=s,t[f+14]=r,t[f+15]=1}cosa(t,e,n,s,r,a,o=0,l=1){let h=t.count;h>=t.instanceMatrix.count||(i.m(t.instanceMatrix.array,h,e,n,s,Math.sin(r),Math.cos(r),l,o),a&&t.setColorAt(h,this.c.set(a)),t.count=h+1)}pon(t,e,n,s,r,a){if(!this.filtro(t.f))return;let o=4.7+t.h+t.f*(4+this.off);if(this.es.center.set(t.x,o+.9,t.z),!this.fr.intersectsSphere(this.es))return;let l=Math.sin(e*13.7+n*7.31)*43758.5,h=l-Math.floor(l),f=h*97.3%1,c=h*31.7%1,u=h*53.9%1,d=this.pas,p=d[f*d.length|0];t.banca&&(p==="f2"||p==="f3")&&(p=u>.5?"f1":"f4");let x=c>.45,m=!x||u>.6?u>.45:!1,g,y=0,A=0;if(t.sent)g=m?27:26;else if(!t.m)g=m?25:24;else{let M=((t.s/1.42+h)%1+1)%1*12;g=Math.floor(M),A=M-g,y=(g+1)%12,x&&(g+=12,y+=12)}let T,b;p==="m2"||p==="f2"?(T=vp[h*89%5|0],b=u>.5?T:vp[c*5|0]):(T=Ev[(h*89|0)%14],b=Rv[(h*61|0)%7]),a||(T=s),this.L.push({id:p,x:t.x,y:o,z:t.z,g:t.g,e:.96+h*.07,a:g,b:y,mz:A,ar:T,ab:b,d:this.cam.position.distanceToSquared(this.es.center),col:s,nat:a,mal:x,cm:Cv[f*47%6|0],mo:!x&&u>.3||x&&u>.85,sent:t.sent,mv:t.m,q:r*1e3+n})}ponE(t,e,{ar:n="#fff",ab:s="#fff",baja:r=0,col:a="#111827",q:o=-1,pal:l=0}={}){if(!this.filtro(e.f))return;let h=4.7+e.h+e.f*(4+this.off),f=t==="can",c,u=0,d=0,p=(e.s/(f?.62:1.42)%1+1)%1*12;e.m?(c=Math.floor(p),d=p-c,u=(c+1)%12,f&&r&&(c+=12,u+=12)):(c=e.pose||(f&&r?25:24),e.pose2&&(u=e.pose2,d=e.mz)),this.es.center.set(e.x,h+.9,e.z),this.L.push({id:t,x:e.x,y:h,z:e.z,g:e.g,e:1,a:c,b:u,mz:d,ar:n,ab:s,d:this.cam.position.distanceToSquared(this.es.center)*.2,col:a,nat:!0,q:o,per:t!=="sen",pal:l})}termina(){let t=this.L,e=676,n=t.filter(a=>a.d<e||a.per);n.length>this.cerca&&n.sort((a,o)=>a.d-o.d);let s=Math.min(n.length,this.cerca);for(let a=0;a<s;a++)n[a].h=1;let r=this.c;for(let a of t){let o=this.per[a.id],l=a.h||!o.l?o.h:o.l;if(l.count>=l.tope&&(l=o.l||l,l.count>=l.tope))continue;let h=l.count++,f=Math.sin(a.g),c=Math.cos(a.g),u=a.e;i.m(l.instanceMatrix.array,h,a.x,a.y,a.z,f,c,u);let[d,p,x]=l.at;d.array[h*3]=a.a,d.array[h*3+1]=a.b,d.array[h*3+2]=a.mz,r.set(a.ar),p.array[h*3]=r.r,p.array[h*3+1]=r.g,p.array[h*3+2]=r.b,r.set(a.ab),x.array[h*3]=r.r,x.array[h*3+1]=r.g,x.array[h*3+2]=r.b,this.cosa(this.sombra,a.x,a.y,a.z,0,a.nat?a.col:"#000000",0,a.id==="can"?.8:1);let m=(y,A)=>[a.x+c*y*u+f*A*u,a.z-f*y*u+c*A*u];if(a.mal){let[y,A]=a.sent?m(-.33,.42):a.mv?m(-.3,-.72):m(-.46,.02),T=a.mv&&!a.sent?.52:0,b=a.g+(a.sent?1.57:0);this.cosa(this.maleta,y,a.y,A,b,a.cm,T),this.cosa(this.manija,y,a.y,A,b,null,T)}if(a.mo&&!a.sent){let[y,A]=m(0,-.235);this.cosa(this.morral,y,a.y+o.alto*.715*u,A,a.g,a.cm)}if(a.pal&&o.pal)for(let y of[0,1]){let A=o.pal[a.a*2+y],T=o.pal[a.b*2+y],b=a.mz,M=P=>[0,1,2].map(U=>A[P][U]*(1-b)+T[P][U]*b),_=M(0),w=M(1),[I,C]=m(_[0],_[2]),B=this.paleta,F=B.count;if(F>=40)break;let R=this.vd||(this.vd=[new et,new et(0,1,0),new kn,new et(1,1,1),new Le,new et]);R[0].set(c*w[0]+f*w[2],w[1],-f*w[0]+c*w[2]).normalize(),R[2].setFromUnitVectors(R[1],R[0]),R[5].set(I,a.y+_[1]*u,C),R[4].compose(R[5],R[2],R[3]),R[4].toArray(B.instanceMatrix.array,F*16),B.setColorAt(F,this.c.set("#ffffff")),B.count=F+1}let g=Pv[a.a];if(g!==void 0&&a.h&&o.mano.length&&a.id!=="sen"){let y=o.mano[g],A=o.mano[g+1],[T,b]=m((y[0]+A[0])/2,(y[2]+A[2])/2+.06);this.cosa(this.cel,T,a.y+(y[1]+A[1])/2*u+.07,b,a.g,a.per?"#e8eaed":"#101215",-.75,a.per?1.7:1)}if(a.q>=0&&this.n<this.max){let y=this.n++;this.px[y*3]=a.x,this.px[y*3+1]=a.y,this.px[y*3+2]=a.z,this.quien[y]=a.q}}for(let a of this.todas){if(a.visible=a.count>0,!a.count)continue;let o=(l,h)=>{l.clearUpdateRanges(),l.addUpdateRange(0,h),l.needsUpdate=!0};if(o(a.instanceMatrix,a.count*16),a.at)for(let l of a.at)o(l,a.count*3);else o(a.instanceColor,a.count*3)}}};var Tc=78,Ac=.12,yi={r0:[1.6,-12,0],r1:[50.85,-11.8,0],r2:[127.5,-11,0],r3:[149,-11,0],l0:[1.6,12.15,0],l1:[50.85,12.1,0],l2:[127.5,11.4,0],l3:[149,11.4,0],t0:[1.6,0,0],p0:[6.9,0,0],p1:[20.4,.4,0],s0:[34.8,4.1,1],s1:[37,4.1,1],s2:[94,4.1,1],h:[37,.4,1],e0:[32.6,.4,1],n0:[34.8,-4,1],n1:[37,-4.5,1],n2:[98.4,-4.8,1],v:[94,-1.7,1],w:[98.4,-1.7,1],c3:[130.5,-3.8,1],e:[149,-3.6,1]},Mp=[["r0","r1"],["r1","r2"],["r2","r3"],["l0","l1"],["l1","l2"],["l2","l3"],["r0","t0"],["t0","l0"],["r1","l1"],["r2","l2"],["t0","p0"],["p0","p1"],["p1","e0"],["e0","h"],["s0","s1"],["s1","s2"],["s1","h"],["h","n1"],["n0","n1"],["n1","n2"],["s2","v"],["v","w"],["w","n2"],["n2","c3"],["c3","e"],["e","r3"],["e","l3"]],bp=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],(i[2]-t[2])*4),wc=i=>{let t=0;for(let e=1;e<i.length;e++)t+=bp(i[e-1],i[e]);return t},eo=Object.keys(yi),Kn={};for(let i of eo){Kn[i]={};for(let t of eo)Kn[i][t]=i===t?[0,i]:[1e9,null]}for(let[i,t]of Mp){let e=bp(yi[i],yi[t])+(yi[i][2]!==yi[t][2]&&(i==="e"||t==="e")?20:0);Kn[i][t]=[e,t],Kn[t][i]=[e,i]}for(let i of eo)for(let t of eo)for(let e of eo)Kn[t][i][0]+Kn[i][e][0]<Kn[t][e][0]&&(Kn[t][e]=[Kn[t][i][0]+Kn[i][e][0],Kn[t][i][1]]);var Lv=(i,t)=>{let e=[yi[i]];for(;i!==t;)i=Kn[i][t][1],e.push(yi[i]);return e};function to(i,t,e,n){let s=null;for(let[r,a]of Mp){let o=yi[r],l=yi[a];if(o[2]!==e||l[2]!==e)continue;let h=l[0]-o[0],f=l[1]-o[1],c=Math.max(0,Math.min(1,((i-o[0])*h+(t-o[1])*f)/(h*h+f*f))),u=[o[0]+h*c,o[1]+f*c,e],d=Math.hypot(u[0]-i,u[1]-t);(!s||d<s.l)&&(s={l:d,a:r,b:a,q:u})}return{x:i,z:t,f:e,g:n,a:s.a,b:s.b,ap:s.l>.05?[s.q,[i,t,e]]:[[i,t,e]]}}function Qa(i,t){let e=[...i.ap].reverse();if(i.a===t.a&&i.b===t.b){let r=[...e,...t.ap];return{P:r,l:wc(r)}}let n=null;for(let r of[i.a,i.b])for(let a of[t.a,t.b]){let o=wc([e[e.length-1],yi[r]])+Kn[r][a][0]+wc([yi[a],t.ap[0]]);(!n||o<n.l)&&(n={l:o,i:r,j:a})}let s=[...e,...Lv(n.i,n.j),...t.ap];return{P:s,l:wc(s)}}var yp={A16:[34.8,-2.4],A17:[38.4,-2.4],A22:[38.4,3.2],A23:[34.8,5.2],A13:[48.1,-5.2],A10:[82,-5.2]},kr={};{let i=(t,e,n,s,r)=>{kr[t]=to(s,r,e,Math.atan2(n.x-s,n.z-r))};for(let t in an){let e=an[t],n=Math.min(e.a/2-.45,2.2);e.e==="x"?i(t,0,e,e.x+1,e.z+(e.z<0?n:-n)):i(t,0,e,e.x+n,e.z+(e.z<0?-1:1))}for(let t in yp)i(t,1,De[t],...yp[t]);i("PA",0,on.PA,6.5,4.7),i("PB",0,on.PB,6.5,1.6)}var Dv=[[0,0],[-1.2,.6],[-3,0],[-1.7,-.25]],Ec=class{constructor(t,e,n){this.S=[],this.E={},this.R=[],this.J=t;for(let c of n)this.E[c]=[{h:-1e9,ab:1}];let s=t.map(c=>({...c,j:c,p:1,pre:[]})),r=e.map(c=>{let u=c.nodos?zr(c,0,!1):Ru(c,0),d={r:1,c,dur:u.dur,lo:c.t0+.1,hi:c.t1-u.dur-.3,pre:[]};return c.nodos||(d.B=to(...u.puerta,1)),d});for(let c of r)if(c.c.tras){let u=r.find(d=>d.c.id===c.c.tras);u&&c.pre.push(u)}for(let c of r){c.pt=[];for(let u of s)c.c.puertas.includes(u.id)&&(!u.ab&&u.t>=c.c.t0-5.01&&u.t<=c.c.t1+.01?(c.pre.push(u),u.lo0!==void 0&&(u.lo=Math.min(u.lo,Math.max(u.lo0,c.c.t0))),u.hi=Math.min(u.hi,Math.max(u.lo,c.hi-.5)),c.pt.push(u),u.pr=1):u.ab&&u.t>=c.c.t0&&u.t<=c.c.t1+5&&(u.pre.push(c),c.hi=Math.min(c.hi,u.hi-c.dur-.3),c.pt.push(u),u.pr=1))}let a={};for(let c of[...s].sort((u,d)=>u.t-d.t||u.ab-d.ab))a[c.id]&&c.pre.push(a[c.id]),a[c.id]=c;let o=[...s,...r],l=-60,h=to(147,-3.7,1,-Math.PI/2);this.S.push({t0:-1e9,t1:-60,c:zi([[148,-3.6,1,0,0],[147,-3.7,1,0,0]]),q:1});let f=c=>{if(c.p)return kr[c.id];if(c.B)return c.B;let u=zr(c.c,0,!1).cabos.map(x=>to(x[0],x[1],c.c.bloque?1:0,0)),d=Qa(h,u[0]).l,p=Qa(h,u[1]).l;return c.inv=p<d,u[c.inv?1:0]};for(;o.length;){let c=o.filter(M=>M.pre.every(_=>_.h!==void 0));c.length||(c=o);for(let M of c)M.m=f(M),M.v=M.m===h?{l:0}:Qa(h,M.m),M.d=M.v.l/Tc;let u=M=>Math.max(l+M.d,M.lo),d=M=>{let _=u(M)+M.dur;return c.some(w=>!(w.r&&w.c.tras)&&w.lo<_&&Math.max(_+Qa(M.m,w.m).l/Tc,w.lo)>w.hi&&u(w)<=w.hi+3)},p=c.filter(M=>!(M.r&&M.c.tras&&d(M)));p.length&&(c=p);let x=Math.min(...c.map(M=>M.lo-M.d));x>l&&(l=x);let m=c.filter(M=>M.lo-M.d<=l+1e-6),g=m.reduce((M,_)=>_.hi<M.hi?_:M),y=g,A=l+g.d>g.hi?m.filter(M=>M.hi<=g.hi+3):0;if(A)y=A.reduce((M,_)=>_.d<M.d?_:M);else for(let M of[...m].sort((_,w)=>_.d-w.d)){if(M===g||M.d>=y.d&&y!==g)break;if(Math.max(l+M.d,M.lo)+(M.dur||Ac)+(M.m===g.m?0:Qa(M.m,g.m).l/Tc)<=g.hi){y=M;break}}let T=l+y.d;y.v.P&&y.v.l>.05&&this.S.push({t0:l,t1:T,c:zi(y.v.P.map(M=>[M[0],M[1],M[2],0,0])),B:y.m,x:y});let b=Math.max(T,y.lo);if(y.sale=l,y.p)this.S.push({t0:T,t1:b+Ac,B:y.m,x:y,desde:b}),y.h=b+Ac,y.j.h=b+Ac/2,(this.E[y.id]=this.E[y.id]||[]).push({h:y.j.h,ab:y.ab}),l=y.h,h=y.m;else{let M=y.c.nodos?zr(y.c,b,y.inv):Ru(y.c,b);this.S.push({t0:T,t1:b,B:y.m,x:y}),this.S.push({t0:b,t1:b+M.dur,r:M,x:y}),y.h=b+M.dur,y.rev=M,l=y.h,h=y.c.nodos?to(M.sale[0],M.sale[1],y.c.bloque?1:0,0):y.m}o=o.filter(M=>M!==y)}for(let c in this.E)this.E[c].sort((u,d)=>u.h-d.h);for(let c of r){let u=c.c,d=c.pt.filter(y=>!y.ab),p=c.pt.filter(y=>y.ab),x=c.rev.ini,m=x+c.dur,g=Math.max(m,...p.map(y=>y.h));this.R.push({...u,sitios:ks(u).map(y=>y.n),ini:x,listo:m,dur:c.dur,desde:Math.min(c.sale,...d.map(y=>y.sale)),hasta:g,cierra:d.map(y=>({id:y.id,h:y.h})).sort((y,A)=>y.h-A.h),abre:p.map(y=>({id:y.id,h:y.h})).sort((y,A)=>y.h-A.h),tarde:Math.max(0,g-u.t1),fase:y=>y<x?0:y<m?1:y<g?2:3})}this.R.sort((c,u)=>c.t0-u.t0)}abierta(t,e){let n=0;for(let s of this.E[t]||[]){if(s.h>e)break;n=s.ab}return!!n}seg(t){let e=this.S,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t0<=t?n=r:s=r-1}return n}pos(t,e,n){let s=this.seg(e),r=this.S[s],a=.07;if(this.en(s,t,e,n),t&&s&&e<r.t0+a){let o={};this.en(s-1,t,r.t0-1e-6,o);let l=(e-r.t0)/a,h=Math.hypot(n.x-o.x,n.z-o.z);h>.15&&(n.x=o.x+(n.x-o.x)*l,n.z=o.z+(n.z-o.z)*l,n.f=o.f+(n.f-o.f)*l,n.m||(n.m=1,n.s=h*l))}return!0}en(t,e,n,s){let r=this.S[t];if(s.sent=0,s.h=0,r.r){r.r.pos(e,Math.min(n,r.t1-1e-6),s),n>=r.t1&&(s.m=0);return}let a=r,o=t;for(;!a.c&&!a.r&&o;)a=this.S[--o];if(a.r)a.r.pos(e,a.t1-1e-6,s),s.m=0,s.pose=24;else{let l=a.c.L,h=a===r?Math.min(l,(n-r.t0)*Tc):l,[f,c]=Dv[e],u=Math.max(0,h+f);Ki(a.c,u,0,s),c&&(s.x+=Math.cos(s.g)*c,s.z-=Math.sin(s.g)*c),s.s=u,s.m=h<l&&n<r.t1&&u>0?1:0,s.pose=24}!e&&r.B&&!r.c&&r.B.g!==void 0&&(s.g=r.B.g,r.desde!==void 0&&n>=r.desde&&n<r.t1&&(s.pose=25)),!e&&r.c&&n>=r.t1&&r.B&&(s.g=r.B.g||s.g)}salta(t){let e=this.seg(t),n=r=>r.x&&(r.x.r||r.x.pr);if(n(this.S[e])&&t<this.S[e].t1+.05)return t;let s=this.S.slice(e+1).find(n);return s?s.t0:null}hace(t){let e=this.seg(t),n=this.S[e],s=n.x;return!s||t>=n.t1?null:s.p?{va:!!n.c,id:s.id,ab:s.ab}:{va:!n.r,proc:s.c}}};var Fn=72,Sp={};for(let i in Oe)Sp[i]=ep(Oe[i]);var Nv=/A33\d|A34\d|A35\d|B7[5678]\d|B78/,no=(i,t)=>t>0&&Gn(i+21,t)<.33&&!(t>1&&Gn(i+21,t-1)<.33)?t-1:t,Gn=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Rc=class{constructor(t){this.api=t,this.k="",this.V=[],this.R=[],this.lista={}}arma(){let{api:t}=this,e=t.st(),n=t.firma();if(n===this.k)return!1;this.k=n,this.eq=new Ec(this.cambios(),t.procesos(),[]),this.R=this.eq.R,this.lista={};for(let s of this.R)s.nodos||(this.lista[s.b.i]=s.listo);return this.V=e.acc.map((s,r)=>this.vuelo(s,r)).filter(Boolean),!0}cambios(){let{api:t}=this,[e,n]=t.dia(),s=[],r=t.st().acc.filter(c=>c.acc==="emb"),a=t.procesos().filter(c=>!c.nodos).map(c=>({id:t.PRSALA[c.k],t0:c.t0,t1:c.t1})).filter(c=>!r.some(u=>u.ini<c.t1&&u.ini+u.dur>c.t0&&t.reglaEsc(u).ab.includes(c.id))),o=c=>{let u=t.rutear(c),d=new Set;if(c>=e&&c<n){for(let x of u.abiertas)an[x]&&d.add(x);for(let x of u.esc)De[x]&&d.add(x);let p=t.puntaSala(c);p.abre.A&&d.add("PA"),p.abre.B&&d.add("PB");for(let x of a)c>=x.t0&&c+4.9<x.t1&&d.delete(x.id)}return d},l=new Set,h=null,f={};for(let c=e;c<=n;c+=5){let u=o(c),d=t.rutear(c);for(let p of l)u.has(p)||s.push({id:p,ab:0,t:c,lo:c,lo0:f[p],hi:c+3});for(let p of u)if(!l.has(p)){let x=t.PUERTA[p],m=on[p]||h&&((h.cierre||{})[p]||x&&[x.a,x.b].some(g=>h.dueno[g]&&d.dueno[g]&&h.dueno[g]!==d.dueno[g])||De[p]&&t.st().acc.some(g=>g.acc==="emb"&&g.ini<c&&g.ini+g.dur>=c&&(t.reglaEsc(g).ce||[]).includes(p)));s.push({id:p,ab:1,t:c,lo:m?c:c-4,hi:c})}for(let p of d.rutas)if(p.ok)for(let x of p.puertas)f[x]=c+5;for(let p of r)if(p.ini<=c&&p.ini+p.dur>c)for(let x of t.reglaEsc(p).ab)f[x]=c+5;l=u,h=d}return s}habil(t,e,n){let s=-1e9;for(let r of t){let a=this.ult(r,n);a&&a.ab&&(s=Math.max(s,a.h))}if(e){for(let r of this.eq.J)if(!r.ab&&r.t<=n&&r.t>n-5){let a=this.api.PUERTA[r.id];a&&(e.includes(a.a)||e.includes(a.b))&&(s=Math.max(s,r.h))}}return s}ult(t,e){let n=null;for(let s of this.eq.J)s.id===t&&s.t<=e&&(n=s);return n}revisiones(t){return this.R.filter(e=>t>=e.desde&&t<e.hasta+.4)}vuelo(t,e){let{api:n}=this,s=(t.v||"").match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),r=Nv.test(t.v||""),a=r?240:150,o=t.ini+t.dur,l=t.acc==="des",h={a:t,i:e,ancho:r,N:a,fin:o,llega:l,c:t.tipo+(l?"D":"E"),nom:(t.v||"").split(" · ")[0].replace("?","").trim()||"sin número",al:s?s[1]:"",semilla:e*37%997};if(l&&t.bus)return h.N=0,h.remoto=!0,h;let f=[];for(let c=Math.floor(t.ini/5)*5;c<o;c+=5)f.push(c);if(l){let c={};h.tr=f.map(m=>{let g=n.rutear(m).rutas.find(A=>A.a.i===e);if(!g||!g.ok)return{t:m,ok:!1,aun:!g};let y=g.pasos.join();return{t:m,ok:!0,hab:this.habil(g.puertas,g.nodos,m),puertas:g.puertas,pasos:g.pasos,c:c[y]=c[y]||this.des(t,r,g)}});let u=h.tr.find(m=>m.ok);h.base=u?u.c:this.des(t,r,{nodos:["R3"],pasos:[]});let d=h.base.c.L/Fn,p=Math.max(2,Math.min(a/14,t.dur-d-1.5));h.T0=m=>{let g=no(h.semilla,m);return t.ini+.6+p*(g+Gn(h.semilla,g)*.6)/a+(m-g)*.006};let x=0;h.cola=0,h.pax=[];for(let m=0;m<a;m++){let g=h.T0(m),y=Math.max(0,Math.min(h.tr.length-1,Math.floor((g-f[0])/5)));if(h.tr[y]?.ok){let b=h.tr[y],M=Math.max(1,b.c.tope-1-h.cola*.55);if(b.hab>g+M/(Fn*(.86+.3*Gn(h.semilla+3,m))))h.pax.push({t0:g,c:b.c.c,alto:M,sale:b.hab+h.cola++*.04}),h.hab=Math.max(h.hab||0,b.hab);else{let _={t0:g,c:b.c.c},w=Gn(h.semilla+31,m),I=.25+w*2.2;w<.13&&no(h.semilla,m)===m&&no(h.semilla,m+1)===m+1&&g+_.c.L/(Fn*.84)+I<o-.6&&(_.pau={s:b.c.tope+(_.c.L-b.c.tope)*(.15+Gn(h.semilla+32,m)*.6),d:I}),h.pax.push(_)}continue}let A=h.tr.slice(y).find(b=>b.ok),T=x++;h.pax.push({t0:g,c:(A?A.c:h.base).c,alto:Math.max(1,(A?A.c:h.base).tope-1-T*.55),sale:A?A.t+T*.05:1/0})}h.espera=x}else{let c=t.psn,u=c==="19"||c==="20",d=Oe[u?"P":c];h.S=d,h.L=Sp[u?"P":c],h.ing=zi(vc(c,t.tipo)),h.cruza=np(h.ing.P),h.ab={};for(let B of d.bl)h.ab[B.a]=zi(ip(c,r,t.bus,B.a));let p=t.dur,x=Object.values(h.ab)[0].L/Fn,m=n.abordaIni(t),g=m;if(u){let B=Math.floor(m/5)*5,F=Math.max(...[B,B+5].map(R=>this.habil([c==="19"?"PA":"PB",...c==="19"?["B7"]:[]],["H","T","P","L0"],R)));F>m&&(F<m+30||F>1e5)&&(m=F+.1),g=F>1e5?g:m}let y=Math.max(o-2-x,m+1.5),A=this.lista[e],T=Math.max(t.ini-Math.min(h.ing.L/Fn,6),A===void 0?-1/0:A+.3-(h.ing.L-14)/(Fn*1.16),...n.reglaEsc(t).ab.map(B=>{let F=this.ult(B,Math.floor(t.ini/5)*5),R=De[B],P=R&&F&&F.ab?h.ing.P.findIndex(U=>Math.hypot(U[0]-R.x,U[1]-R.z)<.4):-1;return P>0?F.h+.1-h.ing.S[P]/(Fn*1.16):-1/0})),b=Math.max(T+2,g+(Math.max(o-2-x,g+1.5)-g)*.35-h.ing.L/Fn*.6);h.iniAb=m;let M=n.reglaEsc(t).ab,_=M.find(B=>(n.st().danos||{})[B]==="c"),w=1/0;if(_){let B=De[_],F=h.ing.P.findIndex(R=>Math.hypot(R[0]-B.x,R[1]-B.z)<.4);F>0&&(w=h.ing.S[F]-1)}h.roto=w<1/0?_:null;let I=u&&!t.bus&&f.every(B=>{let F=n.rutear(B).rutas.find(R=>R.a.i===e);return F&&!F.ok});h.sinCam=I;let C=e*53%h.L.sillas;h.pax=[];for(let B=0;B<a;B++){let F=h.L[B<h.L.sillas?(B+C)%h.L.sillas:Math.min(h.L.length-1,B)],R=no(h.semilla,B),P=T+(b-T)*(R+Gn(h.semilla,R))/a+(B-R)*.006,U=h.ab[F[4]],Z=U.P[0],z=h.ing.P[h.ing.P.length-1],V=Math.hypot(F[0]-z[0],F[4]-z[1]),Y=Math.abs(F[1]-F[4]),tt=Math.abs(F[2]-F[0]),rt=Math.hypot(F[0]-Z[0],F[4]-Z[1]),ot=Gn(h.semilla+5,R);h.entro=Math.max(h.entro||0,P+h.ing.L/(Fn*.86)+.2);let bt=m+(y-m)*ot-(tt+Y+rt)/Fn;bt=Math.max(bt,P+(h.ing.L+V+Y+tt)/Fn+.3),h.pax.push({ta:P,tb:I?1/0:bt,l:F,ab:U,g:Z,u:z,d1:V,d2:Y,d3:tt,e1:rt,alto:w-B*.45}),!I&&w===1/0&&F[5]&&this.paseo(h,h.pax[B],B,u)}}return h}paseo(t,e,n,s){let r=Gn(t.semilla+41,n);if(r>.2)return;let a=e.l,o=t.S.f,l=t.S.bl.find(x=>x.a===a[4])||t.S.bl[0],h=[[a[0],a[1]],[a[0],a[4]]];if(s)h.push(...a[4]<0?[[38.4,a[4]],[38.6,-1.75],[43,-1.75],[43.1,-3],[41.4,-3.5],[41.4,-4.6-r*18]]:[[38.4,a[4]],[38.6,2.4],[43.3,2.4],[43.3,3.75],[41.7,3.8],[41.6,5.2],[41.4,6-(r-.2)*17]]);else{let x=l.x0+(l.x1-l.x0)*Gn(t.semilla+42,n);h.push([Math.abs(x-a[0])<4?a[0]+(x<a[0]?-5:5):x,a[4]])}let f=zi(h.map(x=>[x[0],x[1],o,0,.15])),c=s?1+r*4:.4+r*3,u=2*f.L/(Fn*.8)+c,d=e.ta+(t.ing.L+e.d1+e.d2+e.d3)/(Fn*.8)+1,p=e.tb-1-u-d;p<=0||e.tb>1e5||(e.ps={t:d+p*Gn(t.semilla+43,n),d:c,c:f,b:s})}des(t,e,n){let{P:s,tope:r}=tp(t.psn,e,n.nodos,n.pasos),a=zi(s);return{c:a,tope:a.S[r]}}pos(t,e,n,s){let r=t.pax[e];if(!r)return!1;let a=no(t.semilla,e),o=Gn(t.semilla+9,a)*1.7-.85,l=Gn(t.semilla+11,e)*6.28,h=Fn*(.86+.3*Gn(t.semilla+3,a)),f=m=>Math.max(-1,Math.min(1,o+(e-a)*(o>0?-.7:.7)+.24*Math.sin(m*.16+l))),c=m=>m*h+2*Math.sin(m*5.5*(.8+.4*Gn(t.semilla+12,a)));if(s.pose=0,s.sent=0,s.m=1,s.banca=r.l?r.l[5]:0,t.llega){if(n<r.t0||n>t.fin+4)return!1;let m=c(n-r.t0);if(r.pau&&m>r.pau.s){let g=n-r.t0-r.pau.d,y=c(Math.max(0,g));if(y<=r.pau.s)return Ki(r.c,r.pau.s,f(r.pau.s)<0?-1:1,s),s.s=r.pau.s,s.m=0,!0;m=y}if(r.alto!==void 0)if(n<r.sale){if(m>=r.alto&&(m=r.alto,s.m=0),n>t.fin)return!1}else m=r.alto+c(n-r.sale);return m>=r.c.L?(s.fin=1,!1):(Ki(r.c,m,f(m),s),s.s=m,!0)}if(n<r.ta||n>t.fin)return!1;let u=c(n-r.ta),d=r.l;if(r.alto<1/0){let m=Math.max(1,r.alto);return u>=m&&(u=m,s.m=0),Ki(t.ing,u,f(u),s),s.s=u,!0}if(u<t.ing.L)return Ki(t.ing,u,f(u),s),s.s=u,!0;let p=t.S.f;if(s.f=p,s.h=0,n<r.tb){let m=u-t.ing.L;if(s.s=u,m<r.d1){let g=m/r.d1;return s.x=r.u[0]+(d[0]-r.u[0])*g,s.z=r.u[1]+(d[4]-r.u[1])*g+o*.35*Math.sin(g*3.1416),s.g=Math.atan2(d[0]-r.u[0],d[4]-r.u[1]),!0}if(m-=r.d1,m<r.d2)return s.x=d[0],s.z=d[4]+(d[1]-d[4])*m/r.d2,s.g=d[1]>d[4]?0:Math.PI,!0;if(r.ps&&n>r.ps.t){let g=r.ps,y=g.c.L,A=(n-g.t)*Fn*.8,T=g.d*Fn*.8;if(A<2*y+T){let b=A<y,M=b?A:A<y+T?y:2*y+T-A;return Ki(g.c,M,0,s),A>=y+T?s.g+=Math.PI:b||(s.m=0,g.b||(s.g=t.S.bl[0].z0<0?Math.PI:0)),s.s=A,!0}}return s.m=0,s.x=d[2],s.z=d[1],s.sent=d[5],s.g=d[5]?d[3]>0?Math.PI/2:-Math.PI/2:d[3],!0}let x=c(n-r.tb);if(s.s=x,x<r.d3+r.d2)return x=Math.max(0,x-r.d3),s.x=d[0],s.z=d[1]+(d[4]-d[1])*(r.d2?x/r.d2:1),s.g=d[1]>d[4]?Math.PI:0,!0;if(x-=r.d3+r.d2,x<r.e1){let m=x/r.e1;return s.x=d[0]+(r.g[0]-d[0])*m,s.z=d[4]+(r.g[1]-d[4])*m,s.g=Math.atan2(r.g[0]-d[0],r.g[1]-d[4]),!0}return x-=r.e1,x>=r.ab.L?(s.fin=1,!1):(Ki(r.ab,x,f(x),s),s.s=x,!0)}cuenta(t,e){if(e<t.a.ini-8)return{ya:0,va:0};if(e>=t.fin+4)return{ya:t.pax?t.N-(t.llega?this.sinSalir(t):t.roto||t.sinCam?t.N:0):0,va:0};let n=0,s=0,r={};for(let a=0;a<t.N;a++)r.fin=0,this.pos(t,a,e,r)?s++:r.fin&&n++;return{ya:n,va:s}}sinSalir(t){return t.pax.filter(e=>e.sale===1/0).length}enEscena(t){return this.V.filter(e=>t>=e.a.ini-6&&t<e.fin+4)}};var Qn=4.7+4,Tp=.27,Ap=.5,Uv={R3:"Pasillo a migración, final",R2:"Pasillo a migración",R1:"Pasillo 22–27, centro",R0:"Pasillo 22–27, punta",T:"Punta, puente 20",P:"Punta, puente 19",L0:"Pasillo 19–11, punta",L1:"Pasillo 19–11, centro",L2:"Pasillo a llegadas nacionales",L3:"Pasillo a llegadas nacionales, final",H:"Sala C7/B7"},Ep={22:"Sala C8/B6",24:"Sala C9/B5",27:"Sala B3",17:"Sala C6/B8",15:"Sala C5",P:"Sala C7/B7"},ts={...an,...on,...De,...Sn,...Rn,...Pe,..._n},io=i=>!!(De[i]||Sn[i]||Rn[i]||_n[i]&&_n[i].f||Pe[i]&&Pe[i].f),Fv=Object.keys(ts),_s=(i,t,e,n,s,r)=>({x0:Math.min(i,t),x1:Math.max(i,t),z0:Math.min(e,n),z1:Math.max(e,n),n:r,en(a,o){return a>=this.x0&&a<=this.x1&&o>=this.z0&&o<=this.z1?s:null}}),Cc=(i,t,e,n,s=.2)=>{let r=t[0]-i[0],a=t[2]-i[2],o=Math.hypot(r,a)||1;return{n,en(l,h){let f=l-i[0],c=h-i[2],u=(f*r+c*a)/o;return u<-s||u>o+s||Math.abs(f*a-c*r)/o>e?null:i[1]+(t[1]-i[1])*Math.max(0,Math.min(1,u/o))}}},Ov=(i,t,e,n,s)=>({n:s,en(r,a){return Math.hypot(r-i,a-e)<n?t:null}}),Ic=(()=>{let i=[["Entrada a las salas, lado nacional",148.5,Qn,11.6,-Math.PI/2],["Entrada a las salas, lado internacional",148.5,Qn,-3.6,-Math.PI/2]];for(let t of["P","22","24","27","17","15"]){let e=Oe[t].bl[0];i.push([Ep[t],e.x0-1.4,Oe[t].f?Qn:4.7,e.a,Math.PI/2])}for(let t in de){let e=de[t],n=e.fijo[0],s=e.s?[e.x,e.s*16.5]:[1.6,0];i.push(["Puente de la "+t,n[0],4.7-(e.fijo.length>1?.2:.5),n[1],Math.atan2(s[0]-n[0],s[1]-n[1])])}return i.push(["Pasillo, junto a migración",146,4.7,-11,-Math.PI/2],["Pasillo, junto a llegadas nacionales",146,4.7,11.4,-Math.PI/2]),i})(),Pc=class{constructor(t){this.E=t,this.C=new Map;for(let n of t.muros)for(let s=Math.floor((n[0]-.7)/2);s<=Math.floor((n[1]+.7)/2);s++)for(let r=Math.floor((n[2]-.7)/2);r<=Math.floor((n[3]+.7)/2);r++){let a=s*1e3+r,o=this.C.get(a);o||this.C.set(a,o=[]),o.push(n)}let e=this.S=[];e.push(_s(0,150,-14.3,14.3,4.7,"4"),_s(31.8,150,-14.3,14.3,Qn,"8"),_s(22,31.8,-14.3,-.3,Qn,"8"),_s(22,31.8,2.4,14.3,Qn,"8"),_s(0,22,-14.3,-1.2,Qn,"8"));for(let n of[.4,1.7])e.push(Cc([31.6,Qn,n],[22.6,4.7,n],.42,"Escalera de la sala C7/B7",.25));for(let n in de){let s=de[n],r=s.s,a=s.r,o=[s.s?[s.x,4.7,r*(s.r?18.7:14.3)]:[0,4.7,0]],l="Puente de la "+n;s.fijo.forEach((p,x)=>o.push([p[0],4.7-(x===s.fijo.length-1?.5:.2),p[1]]));for(let p=1;p<o.length;p++)e.push(Cc(o[p-1],o[p],.95,l,.3),Ov(o[p][0],o[p][1],o[p][2],p===o.length-1?1.6:1,l));if(!a)continue;let h="Rampa de la "+n,f=(4.7+Qn)/2,c=s.x+a*2.2,u=c+a*gi,d=u+a*2;for(let p of[4.7,Qn])e.push(_s(s.x-(a>0?1.8:2.2),s.x+(a>0?2.2:1.8),r*(14.3-.1),r*18.4,p,p===4.7?l:h));e.push(_s(s.x-1,s.x+1,r*18.3,r*18.9,4.7,l));for(let[p,x]of[[17.6,Qn],[15.5,4.7]])e.push(Cc([c,x,r*p],[u,f,r*p],.72,h,.2));e.push(_s(u-a*.1,u+a*1.7,r*14.8,r*18.3,f,h))}}suelo(t,e,n,s){let r=null,a;for(let o of this.S){let l=o.en(t,e);l!==null&&Math.abs(l-n)<=Ap&&(r===null||l>r+.001)&&(r=l,a=o.n)}if(!s)for(let o in this.E.tele){let l=this.E.tele[o];if(l.k<.9||!l.B)continue;let h=Cc(l.E,l.B,.95,"",.1).en(t,e);h!==null&&Math.abs(h-n)<=Ap&&(r===null||h>r+.001)&&(r=h,a="Puerta del avión de la "+o)}return r!==null&&(this.n=a),r}cerrada(t){return this.E.puertas[t].ab<.55}choca(t,e,n,s=Tp){if(this.muro(t,e,n,s))return 1;let r=this.fijo(t,e,n,s,!0);return r&&r!==1&&(!this.cerrada(r)||this.libre&&this.libre(r))?0:r}muro(t,e,n,s){let r=this.C.get(Math.floor(t/2)*1e3+Math.floor(e/2));if(r){for(let a of r)if(t>a[0]-s&&t<a[1]+s&&e>a[2]-s&&e<a[3]+s&&n+.32<a[5]&&n+1.6>a[4])return!0}return!1}fijo(t,e,n,s=Tp,r){if(!r&&this.muro(t,e,n,s))return 1;for(let a of Fv){let o=ts[a],l=io(a)?Qn:4.7;if(Math.abs(n-l)>1.2)continue;let h=o.e==="x"?e-o.z:t-o.x,f=o.e==="x"?t-o.x:e-o.z;if(Math.abs(f)>.09+s||Math.abs(h)>o.a/2+s)continue;let c=Math.min(1.05,o.a/2-.15);return o.a/2-c>.2&&Math.abs(h)>c-s?1:a}return 0}anda(t,e,n){let s=this.choca(t.x,t.z,t.y),r=(h,f)=>{let c=this.suelo(h,f,t.y);if(c===null)return!1;let u=this.choca(h,f,c);return u&&!s?(u!==1&&(t.tope=u),!1):(t.x=h,t.z=f,t.y=c,t.n=this.n,!0)};t.tope=null;let a=Math.hypot(e,n),o=Math.max(1,Math.ceil(a/.12)),l=0;for(let h=0;h<o;h++){let f=e/o,c=n/o,u=t.x,d=t.z;if(!(r(u+f,d+c)||Math.abs(f)>1e-5&&r(u+f,d)||Math.abs(c)>1e-5&&r(u,d+c)))break;l+=Math.hypot(t.x-u,t.z-d)}return l}cerca(t){let e=null;for(let n in ts){let s=ts[n],r=io(n)?Qn:4.7;if(Math.abs(t.y-r)>1.2)continue;let a=s.e==="x",o=Math.max(0,Math.abs(a?t.z-s.z:t.x-s.x)-s.a/2),l=Math.abs(a?t.x-s.x:t.z-s.z),h=Math.hypot(o,l);h<2&&(!e||h<e.q)&&(e={id:n,q:h})}return e&&e.id}lugar(t){if(t.n!=="4"&&t.n!=="8")return{n:t.n||"",k:null};let e=n=>t.x>=n[0]&&t.x<=n[1]&&t.z>=n[2]&&t.z<=n[3];if(t.n==="4"){for(let n of["H","T","P","R0","R1","R2","R3","L0","L1","L2","L3"])if($a[n].some(e))return{n:Uv[n],k:n,s:n==="H"?"P":null};return{n:wp(t)||"Nivel 4.70",k:null}}for(let n in Oe)if(n!=="P"&&e(Oe[n].r))return{n:Ep[n],k:null,s:n};return{n:wp(t)||(t.z<-3.6?"Circulación internacional del 8.70":t.z>2.4?"Circulación nacional del 8.70":"Circulación del 8.70"),k:null}}},wp=i=>Tu.find(t=>t[0]===i.n&&i.x>t[1]&&i.x<t[2]&&i.z>t[3]&&i.z<t[4])?.[5],Rp=i=>_n[i]?`la puerta del puente ${_n[i].p}`+(de[_n[i].p].r?_n[i].f?" (embarque)":" (desembarque)":""):Pe[i]?Pe[i].n[0]==="A"?Pe[i].n:"la puerta de servicio":i;var xs=.5,Cp=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Lc=class{constructor(t){this.M=t,this.N=new Map}nodo(t,e,n){let s=this.M.suelo(t*xs,e*xs,n,!0);if(s===null)return null;let r=t+","+e+","+Math.round(s*2),a=this.N.get(r);if(a!==void 0)return a;let o=t*xs,l=e*xs,h=this.M.fijo(o,l,s);return a=h===1?null:{k:r,i:t,j:e,x:o,y:s,z:l,d:h||null,c:this.M.muro(o,l,s,.6)?1.7:1,v:null},this.N.set(r,a),a}vec(t){if(t.v)return t.v;let e=[],n=Cp.map(([s,r])=>this.nodo(t.i+s,t.j+r,t.y));for(let s=0;s<8;s++){let r=n[s];if(r){if(s>3){let[a,o]=Cp[s];if(!n[a>0?0:1]||!n[o>0?2:3])continue}e.push(r,s>3?xs*1.4142:xs)}}return t.v=e}cerca(t,e,n){let s=null,r=1e9,a=Math.round(t/xs),o=Math.round(n/xs);for(let l=0;l<7&&!s;l++)for(let h=-l;h<=l;h++)for(let f=-l;f<=l;f++){if(Math.max(Math.abs(h),Math.abs(f))!==l)continue;let c=this.nodo(a+h,o+f,e);if(!c)continue;let u=Math.hypot(c.x-t,c.z-n);u<r&&(r=u,s=c)}return s}busca(t,e,n,s){let r=this.cerca(...t),a=e.map(g=>this.cerca(...g)).filter(Boolean);if(!r||!a.length)return null;let o=new Set(a),l=new Map([[r,0]]),h=new Map,f=new Set,c=[[0,r]],u=s?this.franja(s):null,d=u?.5:1,p=g=>Math.min(...a.map(y=>Math.hypot(y.x-g.x,y.z-g.z)+Math.abs(y.y-g.y)*2))*d,x=(g,y)=>{let A=c.push([g,y])-1;for(;A;){let T=A-1>>1;if(c[T][0]<=c[A][0])break;[c[T],c[A]]=[c[A],c[T]],A=T}},m=()=>{let g=c[0],y=c.pop();if(c.length){c[0]=y;let A=0;for(;;){let T=A*2+1;if(T>=c.length||(T+1<c.length&&c[T+1][0]<c[T][0]&&T++,c[T][0]>=c[A][0]))break;[c[T],c[A]]=[c[A],c[T]],A=T}}return g};for(;c.length;){let g=m()[1];if(f.has(g))continue;if(f.add(g),o.has(g)){let T=[];for(let b=g;b;b=h.get(b))T.push(b);return this.alisa(T.reverse())}let y=this.vec(g),A=l.get(g);for(let T=0;T<y.length;T+=2){let b=y[T];if(f.has(b))continue;let M=0;if(b.d&&b.d!==g.d&&(M=n(b.d),M===1/0))continue;let _=A+M+y[T+1]*b.c*(u&&u.has((b.i>>1)+","+(b.j>>1)+","+(b.y>6.7))?.5:1),w=l.get(b);(w===void 0||_<w-1e-9)&&(l.set(b,_),h.set(b,g),x(_+p(b),b))}}return null}franja(t){let e=new Set;for(let n=1;n<t.length;n++){let s=t[n-1],r=t[n],a=Math.hypot(r[0]-s[0],r[1]-s[1]),o=Math.ceil(a)+1;for(let l=0;l<=o;l++){let h=s[0]+(r[0]-s[0])*l/o,f=s[1]+(r[1]-s[1])*l/o,c=s[2]+(r[2]-s[2])*l/o>.5;for(let u of[-1,0,1])for(let d of[-1,0,1])e.add(Math.round(h)+u+","+(Math.round(f)+d)+","+c)}}return e}alisa(t){let e=[t[0]],n=[];for(let a of t)a.d&&n[n.length-1]!==a.d&&n.push(a.d);let s=0;for(;s<t.length-1;){let a=Math.min(t.length-1,s+44);for(;a>s+1&&!this.libre(t[s],t[a]);a=a-s>8?a-4:a-1);e.push(t[a]),s=a}let r=e.map(a=>[a.x,a.y,a.z]);return r.pu=n,r}libre(t,e){let n=Math.hypot(e.x-t.x,e.z-t.z),s=Math.ceil(n/.3),r=t.y;for(let a=1;a<s;a++){let o=a/s,l=t.x+(e.x-t.x)*o,h=t.z+(e.z-t.z)*o,f=this.M.suelo(l,h,r,!0);if(f===null||Math.abs(f-(t.y+(e.y-t.y)*o))>.1||this.M.muro(l,h,f,.42)||this.M.fijo(l,h,f)===1)return!1;r=f}return Math.abs(e.y-r)<.4}},so=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][2]-i[e-1][2]);return t};function Nc(i,t){let e={d:1e9};for(let s=1;s<i.length;s++){let r=i[s-1],a=i[s],o=a[0]-r[0],l=a[2]-r[2],h=Math.max(0,Math.min(1,((t.x-r[0])*o+(t.z-r[2])*l)/(o*o+l*l||1))),f=r[1]+(a[1]-r[1])*h,c=Math.hypot(r[0]+o*h-t.x,r[2]+l*h-t.z)+Math.abs(f-t.y);c<e.d-1e-6&&(e={d:c,i:s,p:[r[0]+o*h,f,r[2]+l*h]})}if(!e.i)return 0;let n=[e.p,...i.slice(e.i)];return i.length=0,i.push(...n),e.d}var Dc=class{constructor(t,e=90){let n=new Ge,s=.34,r=[[-s,-.3],[0,.12],[0,.42],[-s,0],[s,-.3],[s,0]],a=[[0,1,2],[0,2,3],[4,2,1],[4,5,2]],o=[];for(let l of a)for(let h of l)o.push(r[h][0],0,r[h][1]);n.setAttribute("position",new pe(o,3)),this.m=new ni(n,new en({toneMapped:!1,side:qe,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),e),this.m.frustumCulled=!1,this.m.renderOrder=3,this.m.count=0,this.max=e,t.add(this.m),this.R=[],this.S=t,this.d=new hn}pinta(t,e){let n=this.m;if(n.count=0,!t||t.length<2){n.visible=!1;return}n.visible=!0,n.material.color.set(e);let r=.55+performance.now()*.0011%1,a=0,o=0,l=this.d;for(let h=1;h<t.length&&a<this.max;h++){let f=t[h-1],c=t[h],u=Math.hypot(c[0]-f[0],c[2]-f[2]);if(u<1e-4)continue;let d=Math.atan2(c[0]-f[0],c[2]-f[2]),p=-Math.atan2(c[1]-f[1],u);for(;r<=o+u&&a<this.max;){let x=(r-o)/u;l.position.set(f[0]+(c[0]-f[0])*x,f[1]+(c[1]-f[1])*x+(Math.abs(p)>.3?.14:.035),f[2]+(c[2]-f[2])*x),l.rotation.set(p,d,0,"YXZ"),l.updateMatrix(),n.setMatrixAt(a++,l.matrix),r+=1}o+=u}n.count=a,n.instanceMatrix.needsUpdate=!0}rotulos(t){for(let e=0;e<Math.max(t.length,this.R.length);e++){let n=this.R[e];n||(n=this.R[e]=new qi(new Li({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1})),n.renderOrder=11,n.center.set(.5,0),this.S.add(n));let s=t[e];if(n.visible=!!s,!s)continue;let r=s[0]+s[4];if(n.kk!==r){n.kk=r,n.material.map?.dispose();let o=document.createElement("canvas"),l=o.getContext("2d"),h="700 40px system-ui,sans-serif";l.font=h;let f=Math.ceil(l.measureText(s[0]).width)+44;o.width=f,o.height=84,l.font=h,l.fillStyle=s[4],l.beginPath(),l.roundRect(3,3,f-6,60,18),l.fill(),l.lineWidth=4,l.strokeStyle="#fff",l.stroke(),l.beginPath(),l.moveTo(f/2-10,64),l.lineTo(f/2+10,64),l.lineTo(f/2,82),l.closePath(),l.fillStyle="#fff",l.fill(),l.textAlign="center",l.textBaseline="middle",l.fillText(s[0],f/2,35);let c=new fi(o);c.colorSpace=nn,n.material.map=c,n.material.needsUpdate=!0,n.r=f/84}let a=e?.034:.044;n.scale.set(a*n.r,a,1),n.position.set(s[1],s[2],s[3])}}};var Pp=1e6,ro=class{constructor(t,e){this.F=t,this.F.k="",t.arma(),this.empieza(e)}empieza(t){let e=this.eq=this.F.eq,n=new Set;this.extra=[],this.L=[];for(let s of e.S){let r=s.x;if(!(!r||n.has(r)))if(n.add(r),r.p)this.L.push({id:r.id,ab:r.ab,j:r.j,h:r.j.h,lo:r.lo,hi:r.hi,m:kr[r.id]});else{let a=e.R.find(c=>c.id===r.c.id),o=r.c,l=o.nodos?null:Oe[o.k],h=o.bloque?[]:o.nodos?zr(o,0,r.inv).cabos.map(c=>[c[0],c[1],0]):l.bl.flatMap(c=>[[c.x0+1,c.a,l.f],[c.x1-1,c.a,l.f]]);o.nodos&&r.inv&&h.reverse();let f=ks(o).map(c=>[c.v[0],c.v[1],c.f,c.n]);o.bloque&&f.sort((c,u)=>u[0]-c[0]),o.nodos&&h.length?h.splice(1,0,...h[0][0]>h[1][0]?f.sort((c,u)=>u[0]-c[0]):f.sort((c,u)=>c[0]-u[0])):h.push(...f),this.L.push({rev:a,h:a.listo,lo:r.lo,hi:a.t1,P:h,v:h.map(()=>0)})}}this.L.sort((s,r)=>s.h-r.h);for(let s of this.L)s.ok=s.h<=t;this.t=t,this.aplica(t)}aplica(t){let e=this.eq,n=this.F;for(let s in e.E)e.E[s]=[];for(let s of this.L)if(s.rev){let r=s.rev,a=e.R.indexOf(r),o=s.ok?s.h:Pp,l={...r,listo:o,hasta:o,tarde:s.ok?Math.max(0,o-r.t1):0,fase:h=>s.ok&&h>=o?3:1};a>=0&&(e.R[a]=l),s.rev=l,r.nodos||(n.lista[r.b.i]=o)}else s.j.h=s.ok?s.h:Pp,(e.E[s.id]=e.E[s.id]||[]).push({h:s.j.h,ab:s.ab});for(let s of this.extra)(e.E[s.id]=e.E[s.id]||[]).push(s);for(let s in e.E)e.E[s].sort((r,a)=>r.h-a.h);n.R=e.R,this.vuelos(t)}vuelos(t){this.tv=t;let e=this.F;e.api.st().acc.forEach((s,r)=>{s.ini<t+40&&s.ini+s.dur>t-5&&(e.V[r]=e.vuelo(s,r))})}pend(){return this.L.filter(t=>!t.ok)}esta(t,e){return this.eq.abierta(t,e)}maneja(t){return!!(an[t]||on[t]||De[t])}mueve(t,e,n){let s=this.L.find(r=>!r.ok&&r.id===t);return s&&!!s.ab===e&&n>=s.lo-.5?(s.ok=1,s.h=n,s.real=1,this.aplica(n),{hecha:s}):(this.extra.push({id:t,ab:e?1:0,h:n}),this.aplica(n),{pronto:s&&!!s.ab===e?s:null})}revisa(t,e){let n=null;if(Math.abs(t-this.t)>3||t<this.t-.2)return this.F.k="",this.F.arma(),this.empieza(t),{salto:1};this.t=t;let s=this.pend()[0];return s&&s.rev&&t>=s.lo-.5&&(s.P.forEach((r,a)=>{!s.v[a]&&Math.hypot(r[0]-e.x,r[1]-e.z)<(r[3]?1.5:2.6)&&Math.abs((r[2]?8.7:4.7)-e.y)<.8&&(s.v[a]=1,n={punto:s})}),s.v.every(r=>r))?(s.ok=1,s.h=t,this.aplica(t),{hecha:s}):s&&s.id&&t>=s.lo&&this.esta(s.id,t)===!!s.ab?(s.ok=1,s.h=t,this.aplica(t),{hecha:s}):(t-this.tv>5&&this.vuelos(t),n)}sig(t){let e=this.pend();if(!e.length)return null;let n=Math.min(e[0].lo,...e.slice(0,12).map(s=>s.hi-3))-.6;return n>t+2?n:null}};var Ip={nal:["🧳","Pasajero nacional"],int:["🌎","Pasajero internacional"],ins:["🦺","Inspector"]},Bv=1.9,zv=4.6,Vs=4.7+4,Lp="#ffd21f",Cu=i=>i[Math.floor(Math.random()*i.length)];function Dp(i){let{marco:t,E:e,G:n,F:s,cam:r,api:a}=i,o=new Pc(e),l=new Lc(o),h=new Dc(e.S),f=document.createElement("div"),c=!1,u="nal",d="nal",p=0,x=!1,m=!1,g={},y=null,A=0,T=0,b=null,M=null,_=null,w=!1,I=null,C=null,B="",F=null,R=null,P=null,U=new Map,Z=0;f.innerHTML=`<div class="v3que" hidden role="dialog" aria-label="Caminar por la terminal"><b>¿Quién quieres ser?</b><div class="v3rol">${Object.entries(Ip).map(([W,[st,gt]])=>`<button type="button" data-rol="${W}"><i>${st}</i>${gt}</button>`).join("")}</div>
     <label class="v3vu">Tu vuelo<select></select></label>
     <label class="v3in">Empezar en<select>${Ic.map((W,st)=>`<option value="${st}">${W[0]}</option>`).join("")}</select></label>
     <p></p><div class="v3dos"><button type="button" class="v3b" data-a="no">Cancelar</button><button type="button" class="v3b v3si" data-a="si">Empezar a caminar</button></div></div>
   <div class="v3yo" hidden><span></span><button type="button" class="v3b" data-a="ojos"></button><button type="button" class="v3b" data-a="bano" aria-pressed="false" title="Ruta al baño más cercano">🚻 Baño</button><button type="button" class="v3b" data-a="cambia">Cambiar</button><button type="button" class="v3b" data-a="sale">✕ Salir</button>
     <div class="v3tar" hidden><div></div><button type="button" class="v3b" data-a="salta" hidden></button></div><div class="v3avi" hidden role="status"></div></div>
   <div class="v3joy" hidden aria-label="Palanca para caminar"><i></i></div>
   <div class="v3man" hidden><button type="button" class="v3b v3ha" data-a="habla" hidden>💬 Hablar</button><button type="button" class="v3b v3pu" data-a="puerta" hidden></button><button type="button" class="v3b" data-a="corre" aria-pressed="false">🏃 Correr</button></div>
   <div class="v3char" hidden role="dialog" aria-label="Conversación"><b></b><p aria-live="polite"></p><div></div></div>`;let z=W=>f.querySelector(W),V=z(".v3que"),Y=z(".v3yo"),tt=z(".v3avi"),rt=z(".v3tar"),ot=z(".v3joy"),bt=z(".v3man"),ct=z(".v3pu"),_t=z(".v3ha"),Ct=z(".v3char");for(;f.firstChild;)i.antes.before(f.firstChild);let Dt=V.querySelector(".v3vu select"),wt=V.querySelector(".v3in select"),Gt=rt.querySelector("button"),re=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0,xt=W=>a.hhmm(Math.ceil(W-1e-6)),jt=W=>W==="PA"||W==="PB"?(a.puntaSala(i.t()).tipo==="nal"?"C7":"B7")+W[1]:Rp(W),ae=W=>W.nom==="sin número"?"vuelo sin número":W.nom;function $t(W=d){let st=i.t(),gt=[];for(let Mt of s.V){if(!Mt||Mt.remoto||Mt.a.tipo!==W||Mt.sinCam||Mt.roto)continue;let Rt=Mt.llega?Mt.a.ini+1:Mt.pax[0].ta;Rt>1e5||(Mt.llega?Mt.fin-5<st:Mt.fin-7<st)||gt.push({v:Mt,h:Math.max(st,Rt)})}return gt.sort((Mt,Rt)=>Mt.h-Rt.h).slice(0,14)}let _e=()=>{for(let W of V.querySelectorAll("[data-rol]")){let st=W.dataset.rol===d;W.classList.toggle("on",st),W.setAttribute("aria-pressed",st)}if(V.querySelector(".v3vu").hidden=d==="ins",d!=="ins"){M&&(M=null,s.k="",s.arma());let W=$t();Dt.innerHTML=W.map(({v:st,h:gt})=>`<option value="${st.i}">${a.hhmm(Math.ceil(gt))} · ${st.llega?"Llegas por la":"Sales por la"} ${st.a.psn} · ${a.esc(ae(st))}${st.llega?"":" · sala "+a.esc(a.sala(st.a))}</option>`).join("")+'<option value="">Sin vuelo: caminar libre</option>'}he()},he=()=>{let W=d==="ins"||!Dt.value;V.querySelector(".v3in").hidden=!W,V.querySelector("p").textContent=(d==="ins"?"En el piso verás la ruta a la puerta que sigue, y arriba el orden de los cambios. Las puertas esperan a que tú las muevas, y los pasajeros también. Es una práctica: no cambia el plan del día. ":W?"Solo pasas por las puertas que estén abiertas a esa hora. ":"Sigue la línea del piso. Solo pasas por las puertas que estén abiertas a esa hora. ")+(re?"Camina con la palanca y desliza el dedo para mirar.":"Camina con W, A, S y D o las flechas, mira arrastrando con el ratón, corre con Mayús, E para las puertas y H para hablar.")};Dt.onchange=he;let Be=()=>{It(),s.arma(),d=u,_e(),V.hidden=!1};V.onclick=W=>{let st=W.target.closest("button");st&&(st.dataset.rol?(d=st.dataset.rol,_e()):(V.hidden=!0,st.dataset.a==="si"&&(p=+wt.value,u=d,xe(u!=="ins"&&Dt.value!==""?+Dt.value:null))))};let Wt=(W,st,gt=0)=>{tt.textContent=W,tt.hidden=!W,tt.classList.toggle("mal",!!st),T=performance.now()+gt};function Ye(W){if(W.llega){let gt=e.tele[W.a.psn],Mt=gt.E,Rt=de[W.a.psn],Et=Rt.s?[Rt.x,Rt.s*16.5]:[1.6,0];return[0,Mt[0],Mt[1],Mt[2],Math.atan2(Et[0]-Mt[0],Et[1]-Mt[2])]}let st=W.ing.P[0];return[0,148.5,Vs,st[1],-Math.PI/2]}function xe(W=null){let st=c;M&&(s.k="",s.arma(),M=null),i.entra(st),c=!0,_=null;let gt=Ic[p];if(W!==null){let Vt=$t(u).find(Xt=>Xt.v.i===W);Vt&&(_={i:W},Vt.h>i.t()+.05&&i.salta(Vt.h),gt=Ye(Vt.v))}let[Mt,Rt,Et,qt,Me]=gt,pt=null;for(let Vt=0;Vt<4&&!pt;Vt+=.3)for(let Xt=0;Xt<6.28&&!pt;Xt+=Vt?.5:7){let te=Rt+Math.sin(Xt)*Vt,Ce=qt+Math.cos(Xt)*Vt,$e=o.suelo(te,Ce,Et);$e!==null&&!o.choca(te,Ce,$e)&&(pt=[te,$e,Ce])}pt=pt||[Rt,Et,qt],o.suelo(pt[0],pt[2],pt[1]),b={x:pt[0],y:pt[1],z:pt[2],n:o.n,cy:pt[1],g:Me,mira:Me,inc:-.1,s:0,m:!1,d:3.1,huella:[]},g={},y=null,m=!1,w=!1,I=null,B="",U.clear(),It(),Z=i.t(),u==="ins"&&(M=new ro(s,i.t())),t.classList.add("pie"),Y.hidden=bt.hidden=!1,ot.hidden=!re,D.x=D.y=0,be(),Wt(""),Ae(!0),i.ensucia(),t.focus({preventScroll:!0})}function je(){if(V.hidden=!0,!c)return!1;c=!1,t.classList.remove("pie"),Y.hidden=bt.hidden=ot.hidden=tt.hidden=rt.hidden=!0,It();for(let W in g)(Rn[W]||Pe[W])&&(e.puertas[W].quiere=0);return g={},M&&(M=null,s.k=""),_=null,I=null,h.pinta(null),h.rotulos([]),U.clear(),G.clear(),b=null,i.sale(),!0}let be=()=>{Y.querySelector("[data-a=ojos]").textContent=x?"🧍 Desde atrás":"👁 Mis ojos";for(let[W,st]of[[bt.querySelector("[data-a=corre]"),m],[Y.querySelector("[data-a=bano]"),w]])W.classList.toggle("on",st),W.setAttribute("aria-pressed",st)},Ne=W=>M&&M.maneja(W)?M.esta(W,i.t()):W in g?g[W]:Rn[W]||Pe[W]?!1:Sn[W]?!0:_n[W]?i.puente(W):i.plan(W);function it(){if(!y||u!=="ins")return;let W=y;if((a.st().danos||{})[W]){Wt(`${Te(jt(W))} está dañada: no se puede mover.`,1);return}let gt=!Ne(W),Mt=gt?"Abriste":"Cerraste";if(!M.maneja(W))g[W]=gt,i.puertas(),Wt(`${Mt} ${jt(W)}.`);else{let Rt=!gt&&i.pasan(W),Et=M.mueve(W,gt,i.t());i.puertas(),Et.hecha?me(Et.hecha):Et.pronto?Wt(`${Mt} ${jt(W)} antes de tiempo: el plan la pide desde las ${xt(Et.pronto.lo)}.`,1):Wt(`${Mt} ${jt(W)}, pero el plan no pide ese cambio ahora.`,1),Rt&&Wt(tt.textContent+" Todavía hay pasajeros pasando.",1)}B="",Ae(!0),i.ensucia()}let Te=W=>W[0].toUpperCase()+W.slice(1);function me(W){let st=W.h-W.hi,gt=M.pend()[0];Wt(`✓ ${W.rev?`${W.rev.bloque?"Bloque central revisado":W.rev.nodos?"Pasillo revisado":"Sala "+W.rev.pasa+" revisada"}`:`${W.ab?"Abriste":"Cerraste"} ${jt(W.id)}`}${st>1?`, ${Math.ceil(st)} min tarde`:" a tiempo"}.${gt?" Sigue: "+ue(gt)+".":""}`,st>1,1500),B=""}let ue=W=>W.rev?W.rev.bloque?`revisar el ${W.rev.que}`:W.rev.nodos?"revisar el pasillo":"revisar la sala "+W.rev.pasa:`${W.ab?"abrir":"cerrar"} ${jt(W.id)}`,N=W=>{W==="sale"&&i.fuera(),W==="cambia"&&Be(),W==="ojos"&&(x=!x,be()),W==="corre"&&(m=!m,be()),W==="puerta"&&it(),W==="habla"&&Ut(),W==="bano"&&(w=!w,B="",be(),Ae(!0)),W==="salta"&&Gt.t&&(i.salta(Gt.t),M&&(M.t=Gt.t),B="",Ae(!0)),i.ensucia()};Y.onclick=bt.onclick=W=>{let st=W.target.closest("button")?.dataset.a;st&&N(st)};let D={x:0,y:0,id:null},$=ot.firstChild,q=W=>{let st=ot.getBoundingClientRect(),gt=st.width*.36,Mt=(W.clientX-st.left-st.width/2)/gt,Rt=(W.clientY-st.top-st.height/2)/gt,Et=Math.hypot(Mt,Rt);Et>1&&(Mt/=Et,Rt/=Et),D.x=Mt,D.y=Rt,$.style.transform=`translate(${Mt*gt}px,${Rt*gt}px)`},S=W=>{W.pointerId===D.id&&(D.x=D.y=0,D.id=null,$.style.transform="")};ot.addEventListener("pointerdown",W=>{W.preventDefault(),D.id=W.pointerId,ot.setPointerCapture(W.pointerId),q(W)}),ot.addEventListener("pointermove",W=>{W.pointerId===D.id&&q(W)}),ot.addEventListener("pointerup",S),ot.addEventListener("pointercancel",S),ot.addEventListener("contextmenu",W=>W.preventDefault());let v=null,L=i.cv;L.addEventListener("pointerdown",W=>{c&&!v&&(v={id:W.pointerId,x:W.clientX,y:W.clientY},L.setPointerCapture(W.pointerId))}),L.addEventListener("pointermove",W=>{if(!c||!v||W.pointerId!==v.id)return;let st=W.pointerType==="mouse"?.0042:.0062;b.mira-=(W.clientX-v.x)*st,b.inc=Math.max(-1,Math.min(.75,b.inc-(W.clientY-v.y)*st*.7)),v.x=W.clientX,v.y=W.clientY,i.ensucia()});for(let W of["pointerup","pointercancel"])L.addEventListener(W,st=>{v&&st.pointerId===v.id&&(v=null)});let G=new Set,O={KeyW:1,KeyA:1,KeyS:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1};addEventListener("keydown",W=>{!c||!V.hidden||/^(SELECT|TEXTAREA)$/.test(W.target.tagName)||W.ctrlKey||W.metaKey||W.altKey||(W.repeat||(W.code==="KeyE"&&(it(),W.preventDefault()),W.code==="KeyH"&&(Ut(),W.preventDefault())),O[W.code]&&(G.add(W.code),W.preventDefault(),W.stopPropagation()))},!0),addEventListener("keyup",W=>G.delete(W.code)),addEventListener("blur",()=>G.clear());function X(W){if(!c)return;let st=pt=>G.has(pt)?1:0,gt=st("KeyW")+st("ArrowUp")-st("KeyS")-st("ArrowDown")-D.y,Mt=st("KeyD")-st("KeyA")+D.x,Rt=st("ArrowRight")-st("ArrowLeft");Rt&&(b.mira-=Rt*2*W,i.ensucia());let Et=Math.hypot(gt,Mt);if(b.m=!1,Et>.12){Et>1&&(gt/=Et,Mt/=Et,Et=1),b.mira-=D.x*Math.abs(D.x)*1.25*W;let pt=Math.sin(b.mira),Vt=Math.cos(b.mira),Xt=(m||st("ShiftLeft")||st("ShiftRight")?zv:Bv)*W,te=(pt*gt-Vt*Mt)*Xt,Ce=(Vt*gt+pt*Mt)*Xt,$e=o.anda(b,te,Ce),vn=Math.atan2(te,Ce),Zt=Math.atan2(Math.sin(vn-b.g),Math.cos(vn-b.g));if(b.g+=Zt*(1-Math.exp(-W*11)),b.s+=$e,b.m=$e>Xt*.12,b.m){let yn=b.huella;(!yn.length||b.s-yn[yn.length-1].s>.15)&&yn.push({x:b.x,y:b.y,z:b.z,s:b.s}),yn.length>20&&yn.shift()}b.tope&&!lt(b.tope)&&Wt(u==="ins"?`${Te(jt(b.tope))} está dañada y no abre.`:`${Te(jt(b.tope))} está cerrada: por aquí no puedes pasar.`,1),P&&Math.hypot(P.o.x-b.x,P.o.z-b.z)>3.6&&It(),i.ensucia()}Math.abs(b.cy-b.y)>.002&&(b.cy+=(b.y-b.cy)*(1-Math.exp(-W*12)),i.ensucia());let qt=i.t(),Me=qt-Z;if(Z=qt,Math.abs(Me)>2)U.clear();else if(Me>0)for(let[pt,Vt]of U)Vt.q?Vt.d+=Me:(Vt.d-=Me*.35)<=0&&U.delete(pt);if(u==="ins"&&(!M||M.eq!==s.eq)&&(M=new ro(s,qt)),M){let pt=M.revisa(qt,b);pt&&(pt.hecha&&me(pt.hecha),pt.punto&&(B=""),i.puertas())}Q(W),performance.now()-T>4200&&!tt.hidden&&Wt(""),Ae(),I&&Nc(I,b),h.pinta(I,H())}function Q(W){let st=Math.sin(b.mira),gt=Math.cos(b.mira),Mt=Math.cos(b.inc),Rt=Math.sin(b.inc),Et=b.cy+1.6,qt=0;if(!x){for(qt=.3;qt<3.3;qt+=.15){let pt=b.x-st*qt*Mt,Vt=b.z-gt*qt*Mt,Xt=Math.max(b.cy+.35,Et+.25-Rt*qt);if(o.choca(pt,Vt,Xt-.9,.13)||Xt>b.cy+3.1)break}qt=Math.max(0,qt-.2),qt=qt>b.d?Math.min(qt,b.d+W*4):qt}b.d=qt,Math.abs((b.du??-1)-qt)>.004&&(b.du=qt,i.ensucia()),r.position.set(b.x-st*qt*Mt+(qt?0:st*.12),qt?Math.max(b.cy+.35,Et+Math.min(.25,qt*.2)-Rt*qt):Et,b.z-gt*qt*Mt+(qt?0:gt*.12)),r.lookAt(r.position.x+st*Mt,r.position.y+Rt,r.position.z+gt*Mt)}function J(){if(R=null,!c)return;let W={x:b.x,z:b.z,f:0,h:b.y-4.7,g:b.g,m:b.m,s:b.s,pose:24};if(!x&&b.d>.65)if(u==="ins")n.ponE("ins",W,Gs[0][1]);else{n.ponE(u==="nal"?"m1":"f1",W,{ar:u==="nal"?"#f2b632":"#d9486e",ab:"#26364f",col:Lp});let st=n.L[n.L.length-1];st.mal=!0,st.mv=b.m,st.cm="#20466e",b.m&&(st.a+=12,st.b+=12)}if(u==="ins"){let st=null;for(let gt of b.huella)b.s-gt.s>=1&&(st=gt);if(st){let gt=b.huella.indexOf(st),Mt=b.huella[gt+1]||st,Rt=Mt.s>st.s?Math.min(1,(b.s-1-st.s)/(Mt.s-st.s)):0,Et=st.y+(Mt.y-st.y)*Rt,qt=st.x+(Mt.x-st.x)*Rt,Me=st.z+(Mt.z-st.z)*Rt,pt=Math.atan2(b.x-qt,b.z-Me),Vt=0;for(let Xt of[1.15,.9,.65,-1.15,-.9]){let te=qt+Math.cos(pt)*Xt,Ce=Me-Math.sin(pt)*Xt;if(o.suelo(te,Ce,Et)!==null&&!o.choca(te,Ce,Et)){Vt=Xt;break}}b.lado=(b.lado??Vt)+(Vt-(b.lado??Vt))*.12,qt+=Math.cos(pt)*b.lado,Me-=Math.sin(pt)*b.lado,n.ponE("seg",{x:qt,z:Me,f:0,h:Et-4.7,g:pt,m:b.m,s:b.s+.5,pose:24},Gs[1][1])}}}let nt=(W,st)=>W.i*1e3+st,ft=(W,st,gt)=>{let Mt=c&&U.size&&U.get(nt(W,st));return Mt?gt-Mt.d:gt};function yt(W,st,gt){if(!c)return;let Mt=4.7+gt.h+gt.f*4,Rt=gt.x-b.x,Et=gt.z-b.z,qt=Math.hypot(Rt,Et);if(qt>2.6||Math.abs(Mt-b.y)>.9)return;let Me=U.get(nt(W,st));if(Me&&Me.q)gt.m=0,gt.sent||(gt.g=Math.atan2(-Rt,-Et),gt.pose||(gt.pose=24));else if(!gt.sent&&qt<.85&&qt>.01){let pt=(.85-qt)/qt,Vt=gt.x+Rt*pt,Xt=gt.z+Et*pt;o.muro(Vt,Xt,Mt,.2)||(gt.x=Vt,gt.z=Xt)}(!R||qt<R.d)&&(R={d:qt,v:W,k:st,o:{...gt},y:Mt})}let k=(W,st)=>{let gt=Math.sin(W*127.1+st*311.7)*43758.5453;return gt-Math.floor(gt)},ut=(W,st)=>k(W.semilla+61,st)<.22?["bano","sala","hora","maleta"][Math.floor(k(W.semilla+62,st)*4)]:null,St={bano:"Disculpe, ¿dónde queda el baño?",sala:"Disculpe, ¿voy bien por aquí?",hora:"Disculpe, ¿a qué hora es mi vuelo?",maleta:"Disculpe, ¿tengo que recoger mi maleta aquí?"};function Pt(W,st,gt){let Mt=ae(W);if(W.llega){let Et=W.a.tipo==="int"?"migración":"llegadas nacionales";return U.get(nt(W,st))?.m?Cu([`Acabo de llegar en el ${Mt}. Voy para ${Et}.`,`Vengo del ${Mt} y sigo la fila hacia ${Et}.`]):`Llegué en el ${Mt}. Estoy esperando a que abran la puerta para ir a ${Et}.`}let Rt=a.sala(W.a);return i.t()>=W.iniAb&&!gt.sent?`Estoy abordando el ${Mt}, por la ${W.a.psn}.`:gt.sent||i.t()>W.pax[st].ta+W.ing.L/62?`Espero el ${Mt} en la sala ${Rt}. Sale a las ${xt(W.fin)}.`:`Voy para la sala ${Rt}, a tomar el ${Mt}.`}function Ut(){if(P){It();return}if(!R||R.d>2.5)return;let{v:W,k:st,o:gt}=R,Mt=nt(W,st),Rt=U.get(Mt)||{d:0};Rt.m=gt.m,Rt.q=1,U.set(Mt,Rt),P={v:W,k:st,o:gt,id:Mt,p:u==="ins"?ut(W,st):null},b.mira=Math.atan2(gt.x-b.x,gt.z-b.z),b.g=b.mira,b.ult=Mt,Tt(P.p?St[P.p]:Cu(u==="ins"?["Buenas, inspector. ¿Pasa algo?","Buenos días. ¿Todo en orden?","Dígame."]:["Hola.","Hola, ¿qué tal?","¿Sí?"]))}function It(W){if(P){let st=U.get(P.id);st&&!W&&(st.q=0)}P=null,Ct.hidden=!0}function Qt(){let W=b,st=null;for(let gt of op){let Mt=gt[2]?Vs:4.7,Rt=l.busca([W.x,W.y,W.z],[[gt[0],Mt,gt[1]]],mt);if(!Rt)continue;let Et=so(Rt);(!st||Et<st.d)&&(st={d:Et,L:Rt,b:gt})}return st}function Tt(W){let{v:st,k:gt,o:Mt,p:Rt}=P;Ct.hidden=!1,Ct.querySelector("b").textContent=`${st.a.tipo==="int"?"Pasajero internacional":"Pasajero nacional"} · ${ae(st)}`,Ct.querySelector("p").textContent="«"+W+"»";let Et=[];u==="ins"?(Rt==="bano"&&Et.push(["Indicarle el baño","rb"]),Rt==="sala"&&Et.push(["Indicarle el camino","rs"]),Rt==="hora"&&Et.push(["Decirle la hora","rh"]),Rt==="maleta"&&Et.push(["Explicarle","rm"]),Rt||Et.push(["¿Para dónde va?","va"]),Et.push(["Espere aquí, por favor","es"],["Siga, por favor","si"])):Et.push(["¿Para dónde va?","va"],["¿Voy bien por aquí?","yb"],["¿Dónde hay un baño?","yw"],["Gracias","si"]),Ct.querySelector("div").innerHTML=Et.map(([qt,Me])=>`<button type="button" class="v3b" data-c="${Me}">${qt}</button>`).join(""),i.ensucia()}Ct.onclick=W=>{let st=W.target.closest("button")?.dataset.c;if(!st||!P)return;let{v:gt,k:Mt,o:Rt}=P;if(st==="si"){It();return}if(st==="es"){Wt("Se queda esperando. Háblale otra vez y dile que siga."),It(!0);return}if(st==="va"){Tt(Pt(gt,Mt,Rt));return}if(st[0]==="r"){if(P.p=null,st==="rb"){let Et=Qt();Tt(Et?Cu(["¡Ah, ya lo vi! Muchas gracias.","Gracias, muy amable."]):"Uy, entonces espero un poco. Gracias."),Et||Wt("Con las puertas como están, no hay un baño al que se llegue desde aquí.",1)}st==="rs"&&Tt(gt.llega?`Entonces sigo derecho a ${gt.a.tipo==="int"?"migración":"llegadas nacionales"}. Gracias.`:`Listo, la sala ${a.sala(gt.a)}. Gracias.`),st==="rh"&&Tt(gt.llega?"Ah, cierto, ya llegué. ¡Gracias!":`A las ${xt(gt.fin)}. Alcanzo sin problema, gracias.`),st==="rm"&&Tt(gt.a.tipo==="int"&&gt.llega?"Ah, primero migración y después las maletas. Gracias.":gt.llega?"Listo, la recojo en llegadas. Gracias.":"Ah, la maleta ya va en el avión. Gracias.");return}if(st==="yb"){let Et=C&&I?so(I):null;Tt(!_&&!w?"¿Y para dónde va? Mire los letreros de las salas.":F?`Creo que sí, pero ${jt(F)} está cerrada. Toca esperar.`:Et===null?"No sabría decirle. Pregúntele al inspector.":Et<6?"Sí, ya casi llega.":`Sí, siga derecho por la línea. Le faltan unos ${Math.round(Et/5)*5} metros.`)}if(st==="yw"){let Et=Qt();Et?(w=!0,B="",be(),Tt(`Sí, los ${Et.b[3].toLowerCase().replace("c7/b7","C7/B7")}, a unos ${Math.max(5,Math.round(Et.d/5)*5)} metros. Siga la línea.`)):Tt("Por aquí no hay ninguno abierto. Toca esperar a que abran la puerta.")}};let H=()=>w?"#38a3ff":u==="ins"?Lp:i.color(u+(K()?.llega?"D":"E")),K=()=>_&&s.V[_.i],lt=W=>c&&u==="ins"&&(a.st().danos||{})[W]!=="c"&&b&&(()=>{let st=ts[W],gt=st.e==="x",Mt=Math.max(0,Math.abs(gt?b.z-st.z:b.x-st.x)-st.a/2+.4),Rt=Math.abs(gt?b.x-st.x:b.z-st.z);return Math.abs(b.y-(io(W)?Vs:4.7))<1&&Mt<.5&&Rt<(b.m?m||G.has("ShiftLeft")||G.has("ShiftRight")?3.4:2.2:1.2)})();o.libre=lt;let mt=W=>u==="ins"?(a.st().danos||{})[W]==="c"?1/0:Ne(W)?0:Rn[W]||Pe[W]?60:3:Ne(W)?0:1/0;function At(){let W=i.t(),st=K();if(M){let Et=M.pend()[0];if(!Et)return null;if(Et.rev){let qt=Et.v.findIndex(pt=>!pt),Me=Et.P[qt<0?0:qt];return{P:[[Me[0],Me[2]?Vs:4.7,Me[1]]],n:Me[3]?"Revisa: "+Me[3]:"Revisa aquí",cl:"r"+Et.rev.id+qt}}return{P:[[Et.m.x,Et.m.f?Vs:4.7,Et.m.z]],n:"",cl:"p"+Et.id+Et.h}}if(!st)return null;if(st.llega){let Et=[...st.tr].reverse().find(qt=>qt.ok&&qt.t<=W+.01)||st.tr.find(qt=>qt.ok);return{P:[[147.5,4.7,st.a.tipo==="int"?-11:11.4]],n:st.a.tipo==="int"?"Migración":"Llegadas nacionales",g:Et?Et.c.c.P:st.base.c.P,cl:"l"}}let gt=st.S;if(W<st.iniAb){let Et=gt.bl[gt.bl.length-1];return{P:[[(Et.x0+Et.x1)/2,gt.f?Vs:4.7,Et.a]],n:"Sala "+a.sala(st.a),g:st.ing.P,cl:"s",sala:1}}let Mt=e.tele[st.a.psn],Rt=Mt.k>=.9&&Mt.B&&!st.a.bus;return{P:[[Mt.E[0],Mt.E[1],Mt.E[2]]],mas:Rt?[Mt.B[0],Mt.B[1],Mt.B[2]]:null,n:st.a.bus?"Bus de la "+st.a.psn:"Avión de la "+st.a.psn,g:Object.values(st.ab)[0].P,cl:"a"}}function Ot(){let W=At();if(w){if(B!=="b"||!I||Nc(I,b)>1.6){let Mt=Qt();Mt?(I=Mt.L,C={P:[Mt.L[Mt.L.length-1]],n:"Baños",cl:"b"},B="b",F=null):(w=!1,be(),Wt("Con las puertas como están, no hay un baño al que se llegue desde aquí.",1))}if(w&&I&&so(I)<1.5&&(w=!1,B="",be(),Wt("Llegaste al baño.")),w)return}if(C=W,!W){I=null,F=null,B="";return}let st=W.cl;for(let Mt in ts)st+=Ne(Mt)?1:0;if(st===B&&I&&Nc(I,b)<1.6)return;B=st,F=null;let gt=[b.x,b.y,b.z];I=l.busca(gt,W.P,mt,W.g),!I&&u!=="ins"&&(I=l.busca(gt,W.P,Mt=>Rn[Mt]||Pe[Mt]?1/0:Ne(Mt)?0:40,W.g),I&&(F=I.pu.find(Mt=>!Ne(Mt))||null)),I&&W.mas&&I.push(W.mas)}function Ae(W){let st=performance.now();if(!W&&st-A<180)return;A=st,Ot();let gt=o.lugar(b),Mt=b.y>4.7+3.8?"nivel 8.70":b.y>4.7+.3?"entre niveles":"nivel 4.70",Rt=o.cerca(b),Et=i.t(),qt=`${Ip[u][0]} ${gt.n} · ${Mt}`,Me=Y.firstChild;Me.textContent!==qt&&(Me.textContent=qt);let pt="",Vt=null,Xt=[],te=I?Math.max(0,Math.round(so(I))):0;if(M){let Zt=M.pend().slice(0,4);pt=Zt.length?Zt.map((vt,E)=>{let j=Et>vt.hi+.5;return`<div class="${E?"":"ya"}${j?" tar":""}"><b>${E+1}</b> ${Te(ue(vt))} · ${j?`${Math.ceil(Et-vt.hi)} min tarde`:vt.lo>Et+1&&!E?`desde las ${xt(vt.lo)}`:`antes de las ${xt(vt.hi)}`}${!E&&te>2?` · a ${te} m`:""}</div>`}).join(""):'<div class="ya">No quedan cambios hoy.</div>';let yn=M.sig(Et);yn&&(Vt=[yn,`⏩ Ir a las ${xt(yn)}`]);let es=new Set;Zt.forEach((vt,E)=>{if(vt.rev){!E&&C&&Xt.push(["1 · Revisar",C.P[0][0],C.P[0][1]+1.9,C.P[0][2],"#b45309"]);return}if(es.has(vt.id))return;es.add(vt.id);let j=ts[vt.id];Xt.push([`${E+1} · ${vt.ab?"Abrir":"Cerrar"} ${jt(vt.id)}`,j.x,(io(vt.id)?Vs:4.7)+(E?2.9:3),j.z,E?"#374151":vt.ab?"#0b7a4b":"#b3261e"])})}else if(_){let Zt=K();if(!Zt||Et>Zt.fin+(Zt.llega?30:.2))pt=`<div class="ya">${Zt&&Zt.llega?"Tu recorrido terminó.":"Tu vuelo ya salió. Toca «Cambiar» para elegir otro."}</div>`;else{let yn=C&&!w&&te<3&&!F;yn&&!C.sala&&!_.fin&&(_.fin=1,Wt(Zt.llega?`Llegaste a ${Zt.a.tipo==="int"?"migración":"llegadas nacionales"}.`:"¡Listo, abordaste!",0,4e3)),pt=`<div class="ya">${Zt.llega?"🛬":"🛫"} ${a.esc(ae(Zt))} · ${_.fin?"recorrido terminado":C.sala?yn?`estás en tu sala; embarcan a las ${xt(Zt.iniAb)}`:`ve a la sala ${a.esc(a.sala(Zt.a))}, a ${te} m`:Zt.llega?`sigue a ${Zt.a.tipo==="int"?"migración":"llegadas nacionales"}, a ${te} m`:`ya embarcan: ve a la ${Zt.a.psn}, a ${te} m · sale a las ${xt(Zt.fin)}`}</div>${F&&!_.fin?`<div class="tar">Espera: ${jt(F)} está cerrada.</div>`:""}`,C.sala&&yn&&Zt.iniAb>Et+1&&Zt.iniAb<1e5&&(Vt=[Zt.iniAb+.1,`⏩ Ir al embarque, ${xt(Zt.iniAb)}`])}}if(C&&!M&&I&&!(_&&_.fin&&!w)){let Zt=I[I.length-1];Xt.push([C.n,Zt[0],Zt[1]+2.1,Zt[2],"#1457b8"])}h.rotulos(Xt),_&&_.fin&&!w&&(I=null);let Ce=rt.firstChild;rt.hidden=!pt,Ce._h!==pt&&(Ce._h=pt,Ce.innerHTML=pt),Gt.hidden=!Vt,Vt&&(Gt.t=Vt[0],Gt.textContent!==Vt[1]&&(Gt.textContent=Vt[1])),y=Rt;let $e=Rt&&Ne(Rt);if(ct.hidden=!Rt,Rt){let Zt=u==="ins"?`${$e?"Cerrar":"Abrir"} ${jt(Rt)}`:`${Te(jt(Rt))}: ${$e?"abierta":"cerrada"}`;ct.textContent!==Zt&&(ct.textContent=Zt),ct.disabled=u!=="ins",ct.classList.toggle("mal",u!=="ins"&&!$e),ct.classList.toggle("toca",!!M&&M.pend()[0]?.id===Rt&&Et>=M.pend()[0].lo-.5)}let vn=R&&R.d<2.5&&!P;if(_t.hidden=!vn,vn){let Zt=u==="ins"&&ut(R.v,R.k)&&b.ult!==nt(R.v,R.k)?"💬 Quiere preguntarte":"💬 Hablar";_t.textContent!==Zt&&(_t.textContent=Zt)}if(u!=="ins"){let Zt=i.uso(gt);Zt&&Zt!==u?b.av!==gt.n&&(b.av=gt.n,Wt(`A esta hora aquí van pasajeros ${Zt==="nal"?"nacionales":"internacionales"}. Un pasajero ${u==="nal"?"nacional":"internacional"} no debería estar en este lugar.`,1,2500)):b.av=null}}return{tactil:re,get on(){return c},get rol(){return u},get mias(){return g},pide:Be,sale:je,paso:X,dibuja:J,hora:ft,trata:yt,abre:lt,M:o,R:l,TODAS:ts,INICIOS:Ic,SALA:Oe,esta:Ne,vuelos:$t,get tur(){return M},get yo(){return b},get linea(){return I},get cerr(){return F},get lado(){return R},get charla(){return P},pon(W,st,gt,Mt=null){u=d=W,p=st,x=!!gt,xe(Mt)},accion:N,mPal:D,cha:Ct}}var Np=[["real","Edificio"],["todo","Dos niveles"],["470","4.70"],["870","8.70"]],kv=[["gen","Vista general"],["planta","Desde arriba"],["punta","Punta: puentes 19, 20 y 22"],["migra","Pasillo a migración"],["nal","Pasillo nacional"],["salaP","Dentro de la sala C7/B7"],["s22","Dentro de la sala C8/B6"],["s24","Dentro de la sala C9/B5"],["s27","Dentro de la sala B3"],["s17","Dentro de la sala C6/B8"],["s15","Dentro de la sala C5"],["esc","Esclusas A16, A17, A22 y A23"],["plat","Plataforma: 19 y 20"],["plat2","Plataforma: 22, 24 y 27"],["plat3","Plataforma: 17 y 15"]],Up=[[1,"Tiempo real"],[5,"×5"],[15,"×15"],[60,"×60"],[300,"×300"]];function Gv(i,t){let e=H=>i.querySelector(H),n=t.esc;i.innerHTML=`<div class="v3m" tabindex="-1"><canvas aria-label="Modelo 3D del swing gate con los pasajeros a la hora elegida"></canvas>
   <div class="v3t"><div class="seg v3vis" role="group" aria-label="Qué se ve">${Np.map(([H,K])=>`<button type="button" data-k="${H}">${K}</button>`).join("")}</div>
    <select class="v3cam" aria-label="Cámara">${kv.map(([H,K])=>`<option value="${H}">${K}</option>`).join("")}<option value="libre" hidden>Cámara libre</option></select>
    <button type="button" class="v3b v3cam2">🚶 Caminar</button><button type="button" class="v3b v3full" aria-label="Pantalla completa" title="Pantalla completa">⛶</button></div>
   <div class="v3al" hidden role="status"></div>
   <div class="v3seg" hidden><span></span><button type="button" class="v3b" data-a="ojo">👁 Sus ojos</button><button type="button" class="v3b" data-a="fuera">🏢 Desde afuera</button><button type="button" class="v3b" data-a="otro">Otro pasajero</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3p"><label class="v3tr" hidden><span>Sólido</span><input type="range" min="0" max="100" step="1" aria-label="Transparencia del edificio"><span>Transparente</span></label><div class="v3ley">${[["nalD","Desemb. nal"],["nalE","Emb. nal"],["intD","Desemb. int"],["intE","Emb. int"]].map(([H,K])=>`<span><i style="background:var(--${H})"></i>${K}</span>`).join("")}</div><div class="v3f" aria-label="Vuelos a esta hora"></div>
    <div class="v3r"><button type="button" class="btn v3play" aria-label="Mover a los pasajeros">▶</button><b class="v3h">00:00</b><input type="range" class="v3ra" min="0" max="1440" step="1" aria-label="Hora"><select class="v3vel" aria-label="Velocidad">${Up.map(([H,K])=>`<option value="${H}">${K}</option>`).join("")}</select></div></div></div>
   <div class="v3inf"></div>`;let s=e("canvas"),r=e(".v3m"),a=matchMedia("(pointer:coarse)").matches,o=new uc({canvas:s,antialias:!0,powerPreference:"high-performance"});o.toneMapping=Na,o.toneMappingExposure=.92;let l=Math.min(devicePixelRatio||1,a?1.6:2);o.setPixelRatio(l);let h=pp(o),f=new Sc(h.S,2e3,a?26:70),c=new Rc(t),u=new Dn(48,1,.12,700),d=new mc(u,s);d.screenSpacePanning=!1,d.enableDamping=!0,d.dampingFactor=.12,d.maxPolarAngle=1.566,d.minDistance=1.5,d.maxDistance=260,d.zoomToCursor=!a,d.touches={ONE:di.PAN,TWO:di.DOLLY_ROTATE},d.mouseButtons={LEFT:si.PAN,MIDDLE:si.DOLLY,RIGHT:si.ROTATE};let p=t.st().t,x=15,m=!1,g="real",y=0,A=!0,T=1,b=1,M=null,_=0,w=70,I={},C=!0,B=0,F=-1,R="gen",P=null,U=0,Z="todo",z=new xc(h.S,Bs()),V=new yc(h,z,f);o.shadowMap.enabled=!0,o.shadowMap.type=Ps,o.shadowMap.autoUpdate=!1;{let H=h.sol;H.castShadow=!0,H.shadow.mapSize.set(a?1024:2048,a?1024:2048);let K=H.shadow.camera;K.left=-115,K.right=125,K.top=105,K.bottom=-105,K.near=5,K.far=420,H.shadow.bias=-6e-4,H.shadow.normalBias=.06,H.target.position.set(65,0,0)}try{let H=JSON.parse(localStorage.getItem("swing3D")||"null");H&&(H.v===2&&Np.some(K=>K[0]===H.vista)&&(g=H.vista),H.trans>=0&&H.trans<=100&&(w=+H.trans),Up.some(K=>K[0]===H.vel)&&(x=H.vel))}catch{}let Y=()=>{try{localStorage.setItem("swing3D",JSON.stringify({v:2,vista:g,vel:x,trans:w}))}catch{}},tt=document.createElement("i");tt.style.display="none",i.append(tt);let rt=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function ot(){for(let H of["nalD","nalE","intD","intE","ok","bad","warn"]){tt.style.color=`var(--${H})`,rt.clearRect(0,0,1,1),rt.fillStyle=getComputedStyle(tt).color,rt.fillRect(0,0,1,1);let K=rt.getImageData(0,0,1,1).data;I[H]="#"+[K[0],K[1],K[2]].map(lt=>lt.toString(16).padStart(2,"0")).join("")}}ot();let bt=H=>{let K=/--(\w+)/.exec(H||"");return K?I[K[1]]:null},ct=()=>4.7+4+y,_t=(H,K,lt=!0)=>{P={p0:u.position.clone(),m0:d.target.clone(),p1:new et(...H),m1:new et(...K),k:lt?0:1},A=!0},Ct=()=>b>T*1.05;function Dt(H,K){R=H,e(".v3cam").value=H,xe(!0);let lt=H[0]==="s"&&H!=="salaP"||H==="esc";(["migra","nal","salaP"].includes(H)||lt||H.startsWith("plat"))&&wt("real",!0),H==="planta"&&g==="todo"&&wt("470",!0);let mt=g,At=mt==="870"?ct():4.7,Ot=Ct();if(H==="gen"&&mt==="real")Ot?_t([-74,64,78],[56,2,4],K):_t([-34,46,88],[44,1,4],K);else if(H==="gen")Ot?_t([mt==="todo"?-62:-48,mt==="todo"?78:62,8],[62,mt==="todo"?6:At,0],K):_t([56,mt==="todo"?86:74,mt==="todo"?104:88],[60,mt==="todo"?7:At,mt==="todo"?4:6],K);else if(H==="planta")Ot?_t([72.5,218,0],[73,At,0],K):_t([73,T/b>1.6?128:170,.5],[73,At,0],K);else if(H==="punta")_t([-34,36,38],[10,4.7,0],K);else if(H==="migra")_t([57,4.7+2.2,-9.2],[74,4.7+1.4,-11.6],K);else if(H==="nal")_t([25,4.7+2.2,11],[42,4.7+1.4,12.4],K);else if(H==="salaP")_t([34.6,4.7+2.4,8.6],[8,4.7+.6,-2],K);else if(H==="esc")_t([44.5,ct()+7.5,9.5],[35.5,ct(),0],K);else if(H==="plat")Ot?_t([12,13,98],[-24,2,42],K):_t([6,7.5,72],[-26,3,22],K);else if(H==="plat2")_t([4,13,-86],[62,3,-34],K);else if(H==="plat3")_t([-4,12,84],[56,3,38],K);else{let Ae=Oe[H.slice(1)],W=de[H.slice(1)].s,st=(Ae.bl[0].x0+Ae.bl[0].x1)/2,gt=Ae.g<st?1:-1;_t([Ae.g+gt*20,ct()+2.7,W*7.6],[Ae.g,ct()+1,W*13],K)}}function wt(H,K){g=H;let lt=H==="todo"?13:0;lt!==y&&(y=lt,h.G87.position.y=4.7+4+y,h.rampas(y)),h.G47.visible=H!=="870",h.G87.visible=H!=="470",h.GP.visible=!0,h.letras.visible=!0,h.CA.C.visible=h.CA.Q.visible=H==="real";for(let mt of e(".v3vis").children)mt.classList.toggle("on",mt.dataset.k===H);for(let mt in h.rot){let At=h.rot[mt],Ot=At.userData;At.visible=H==="real"?mt[0]==="P"&&!on[mt]:H==="todo"&&mt!=="A18"&&mt!=="A21"||H!=="todo"&&(mt[0]==="P"?!0:H==="870"?Ot.f===1:Ot.f===0),At.position.set(Ot.x,4.7+Ot.h+Ot.f*(4+y),Ot.z)}A=!0,F=-1,K||(Y(),Dt(["gen","planta"].includes(R)?R:"gen",!0))}let Gt=e(".v3tr"),re=e(".v3tr input");re.value=w,re.oninput=()=>{w=+re.value,A=!0},re.onchange=Y,e(".v3vis").onclick=H=>{let K=H.target.closest("button");K&&(xe(),wt(K.dataset.k))},e(".v3cam").onchange=H=>Dt(H.target.value,!0),d.addEventListener("start",()=>{P=null,M||(R="libre",e(".v3cam").value="libre")}),d.addEventListener("change",()=>{A=!0}),addEventListener("keydown",H=>{H.key==="Escape"&&(M||Wt.on)&&xe()});let xt={};function jt(H=0){Wt.sale(),M={eq:1,i:"eq",q:H,p:null},P=null,_=0,wt("real",!0),d.enabled=!1,e(".v3cam").value="libre",x>5&&me(5),m||ue(!0),e(".v3seg").hidden=!1,je(),A=!0,Q(!0)}function ae(H){let K=c.R[H];K&&((p<K.desde||p>=K.hasta)&&(p=K.desde,t.ponT(p,!0)),jt())}function $t(H,K){let lt=c.V.find(mt=>mt.i===H);if(!(!lt||!lt.N)){if(Wt.sale(),K===void 0){K=-1;let mt=[];for(let At=0;At<lt.N;At++)c.pos(lt,At,p,xt)&&mt.push([xt.m?0:1,xt.s||0,At]);if(!mt.length)return;mt.sort((At,Ot)=>At[0]-Ot[0]||At[1]-Ot[1]),K=mt[Math.floor(Math.random()*Math.min(mt.length,25))][2]}M={i:H,k:K,p:null},P=null,wt("real",!0),d.enabled=!1,e(".v3cam").value="libre",x>5&&me(5),m||ue(!0),e(".v3seg").hidden=!1,je(),A=!0,Q(!0)}}let _e=null,he=!1,Be=H=>{let{p:K,f:lt}=_n[H];return c.V.some(mt=>mt&&mt.a.psn===K&&!mt.remoto&&(mt.llega?!lt&&p>=mt.a.ini+.5&&p<mt.fin+2&&(()=>{let At=mt.tr[Math.max(0,Math.min(mt.tr.length-1,Math.floor((p-mt.tr[0].t)/5)))];return At.ok&&!(At.hab>p)})():(lt||!de[K].r)&&!mt.sinCam&&p>=mt.iniAb-.2&&p<mt.fin+.3))},Wt=Dp({marco:r,cv:s,E:h,G:f,F:c,cam:u,api:t,antes:e(".v3p"),t:()=>p,ensucia(){A=!0},puertas(){F=-1},fuera(){xe()},entra(H){H||(xe(!0),he=Wt.tactil&&!k(),he&&e(".v3full").click(),P=null,wt("real",!0),d.enabled=!1,e(".v3cam").value="libre",_e=x,me(1),m||ue(!0),A=!0,F=-1)},sale(){d.enabled=!0,he&&k()&&e(".v3full").click(),he=!1,_e&&me(_e),_e=null,A=!0,F=-1},plan:H=>c.eq.abierta(H,p),puente:Be,color:H=>I[H],salta(H){p=H,t.ponT(p,!1),A=!0,F=-1;let K=e(".v3ra");K.value=p},pasan(H){let K=an[H]||De[H]||on[H],lt=De[H]?1:0;return!!K&&c.enEscena(p).some(mt=>{for(let At=0;At<mt.N;At++)if(c.pos(mt,At,p,xt)&&xt.m&&Math.abs(xt.f-lt)<.1&&Math.hypot(xt.x-K.x,xt.z-K.z)<3)return!0;return!1})},uso(H){if(H.s==="P")return c.enEscena(p).find(mt=>!mt.llega&&p<mt.fin&&["19","20"].includes(mt.a.psn))?t.puntaSala(p).tipo:null;if(H.s){let lt=c.enEscena(p).find(mt=>!mt.llega&&p<mt.fin&&mt.a.psn===H.s);return lt?lt.a.tipo:null}let K=H.k&&/--(nal|int)/.exec(t.rutear(p).color[H.k]||"");return K?K[1]:null}});e(".v3cam2").onclick=()=>Wt.pide();let Ye=()=>Wt.on||!!M&&_!==2;function xe(H){if(Wt.sale()&&!H){wt(Z==="est"?"todo":"real",!0),Dt("gen",!0),Q(!0);return}M&&(M=null,d.enabled=!0,e(".v3seg").hidden=!0,be.visible=!1,H||(wt(Z==="est"?"todo":"real",!0),Dt("gen",!0)),Q(!0))}e(".v3seg").onclick=H=>{let K=H.target.closest("button")?.dataset.a;if(K==="sale"&&xe(),K==="otro"&&(M.eq?(M.q=((M.q||0)+1)%4,M.p=null,A=!0,Q(!0)):$t(M.i)),K==="ojo"||K==="fuera"){let lt=K==="ojo"?1:2;_=_===lt?0:lt,M.p=null,je(),A=!0}};function je(){e(".v3seg [data-a=ojo]").textContent=_===1?"🧍 Desde atrás":"👁 Sus ojos",e(".v3seg [data-a=fuera]").textContent=_===2?"🧍 Desde adentro":"🏢 Desde afuera"}let be=new qi(new Li({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1,map:(()=>{let H=document.createElement("canvas");H.width=H.height=96;let K=H.getContext("2d");K.fillStyle="#ffd21f",K.strokeStyle="#111827",K.lineWidth=7,K.beginPath(),K.moveTo(48,90),K.lineTo(14,44),K.arc(48,38,34,Math.PI*.95,Math.PI*2.05),K.closePath(),K.fill(),K.stroke(),K.fillStyle="#111827",K.beginPath(),K.arc(48,38,12,0,7),K.fill();let lt=new fi(H);return lt.colorSpace=nn,lt})()}));be.center.set(.5,.05),be.scale.set(.052,.052,1),be.renderOrder=12,be.visible=!1,h.S.add(be);let Ne=new et,it=new et;function Te(H){let K=M.eq,lt=K?null:c.V.find(Mt=>Mt.i===M.i);if(!(K?c.eq.pos(M.q||0,p,xt):lt&&c.pos(lt,M.k,p,xt))){if(lt&&p<lt.fin&&p>lt.a.ini-6){let Rt=-1;for(let Et=0;Et<lt.N;Et++)if(c.pos(lt,(Et+M.k)%lt.N,p,xt)){Rt=(Et+M.k)%lt.N;break}if(Rt>=0){M.k=Rt,M.p=null;return}}xe();return}let At=4.7+xt.h+xt.f*(4+y),Ot=m?Math.max(1,x*.8):1;if(!M.p)M.g=xt.g;else{let Mt=Math.atan2(Math.sin(xt.g-M.g),Math.cos(xt.g-M.g));M.g+=Mt*(1-Math.exp(-H*2.4*Ot))}let Ae=M.g,W=Math.sin(Ae),st=Math.cos(Ae);if(_===2){let Mt=xt.z<0?-1:1;(!M.l||Math.abs(xt.z)>4)&&(M.l=Mt),Ne.set(xt.x-15,At+23,xt.z+M.l*31),it.set(xt.x,At+1,xt.z),be.position.set(xt.x,At+2,xt.z)}else if(_)Ne.set(xt.x+W*.15,At+(xt.sent?1.2:1.62),xt.z+st*.15),it.set(xt.x+W*8,At+(xt.sent?1:1.35),xt.z+st*8);else{let Mt=xt.sent?-2.7:K?3.9:3.1;Ne.set(xt.x-W*Mt+st*.7,At+2.25,xt.z-st*Mt-W*.7),xt.sent?(Ne.y=At+1.75,it.set(xt.x,At+.85,xt.z)):it.set(xt.x+W*2.5,At+1.25,xt.z+st*2.5)}be.visible=_===2;let gt=M.p?1-Math.exp(-H*(_===2?5:14)*Ot):1;u.position.lerp(Ne,gt),d.target.lerp(it,gt),M.p=1,u.lookAt(d.target),A=!0}function me(H){x=H,e(".v3vel").value=H,Y()}function ue(H){let K=t.st().acc;H&&!K.length&&(H=!1);let lt=t.rango();H&&p>=lt[1]&&(p=lt[0]),m=H,e(".v3play").textContent=H?"⏸":"▶",e(".v3play").setAttribute("aria-label",H?"Pausar":"Mover a los pasajeros"),t.boton(H),H||t.ponT(p,!0),A=!0}e(".v3play").onclick=()=>ue(!m),e(".v3vel").onchange=H=>me(+H.target.value),e(".v3ra").oninput=H=>{p=+H.target.value,t.ponT(p,!1),A=!0,Q()},e(".v3ra").onchange=()=>t.ponT(p,!0),me(x);function N(){let H=t.rutear(p),K=t.st(),lt=K.danos||{},mt=Math.floor(p/5)*5,At=(pt,Vt,Xt)=>{let te=h.puertas[pt];pt in Wt.mias&&(Vt=Wt.mias[pt]),te.quiere=Vt||Wt.abre(pt)?1:0,te.tira.material.color.set(lt[pt]?I.warn:Vt?Xt||I.ok:"#c0392b")},Ot=c.eq,Ae=c.revisiones(p),W=c.enEscena(p).filter(pt=>!pt.llega&&p<pt.fin),st=Z==="est",gt=[];if(!(Wt.on&&Wt.rol==="ins"))for(let pt=0;pt<4;pt++)Ot.pos(pt,p,xt)&&xt.m&&gt.push([xt.x,xt.z,xt.f]);let Mt=pt=>lt[pt]==="c"||lt[pt]==="a",Rt=(pt,Vt,Xt)=>Ot.abierta(pt,p)||!Mt(pt)&&gt.some(te=>Math.abs(te[2]-Xt)<.1&&Math.hypot(te[0]-Vt.x,te[1]-Vt.z)<1.5);for(let pt in an){let Vt=pt==="A18"||pt==="A21",Xt=Ot.abierta(pt,p);At(pt,Rt(pt,an[pt],0)),h.ponRot(pt,pt+(lt[pt]?" ✕":K.man[pt]?" ✋":""),lt[pt]?I.bad:Xt?I.ok:"#ffffff",lt[pt]||Xt?"#fff":Vt?"#b91c1c":"#1f2937")}for(let pt in De){let Vt=Ot.abierta(pt,p),Xt=H.escMal.includes(pt),te=W.find($e=>$e.cruza.includes(pt)),Ce=bt(H.escPor[pt])||(te?I[te.c]:I.ok);At(pt,Rt(pt,De[pt],1),Ce),h.ponRot(pt,pt+(lt[pt]?" ✕":""),Xt||lt[pt]?I.bad:Vt?Ce:"#ffffff",Vt||Xt||lt[pt]?"#fff":"#1f2937")}for(let pt in _n)At(pt,Be(pt),I.ok);for(let pt in Pe)At(pt,!1);for(let pt in Rn)h.puertas[pt].quiere=Wt.mias[pt]||Wt.abre(pt)?1:0;for(let pt in Sn)At(pt,!0);for(let pt of Ae)if(!pt.nodos&&pt.fase(p)<2){let Vt=t.PRSALA[pt.k];At(Vt,Rt(Vt,De[Vt],1),I.warn),h.ponRot(Vt,Vt,I.warn,"#fff")}let Et=t.puntaSala(p),qt=c.R.find(pt=>pt.k==="P"&&p>=pt.t0&&p<pt.listo),Me=I[Et.tipo+"E"];for(let[pt,Vt]of[["PA","A"],["PB","B"]]){let Xt=Ot.abierta(pt,p),te=(Et.tipo==="nal"?"C7":"B7")+Vt;At(pt,Rt(pt,on[pt],0),Me),h.ponSala(pt,qt?"EN REVISIÓN":te,qt?"#b45309":null),h.ponRot(pt,te,Xt?Me:"#ffffff",Xt?"#fff":"#1f2937")}for(let pt in h.zonas){let Vt=h.zonas[pt],Xt=null;if(pt[0]==="S"){let te=W.find(Ce=>Ce.a.psn===pt.slice(1));te&&(Xt=I[te.c])}else Xt=bt(H.color[pt]);if(st){let te=Ae.find(Ce=>Ce.nodos?Ce.nodos.includes(pt):pt===(Ce.k==="P"?"H":"S"+Ce.k));Xt=te?te.fase(p)<2?I.warn:I.ok:null}Vt.visible=!!Xt&&g!=="real",Xt&&Vt.material.color.set(Xt)}for(let pt in Oe){let Vt=st?[]:W.filter(Zt=>pt==="P"?["19","20"].includes(Zt.a.psn):Zt.a.psn===pt),Xt=[...new Set(Vt.map(Zt=>t.sala(Zt.a)))],te=t.PSN[pt],Ce=pt==="P"?"Sala C7 / B7":[te.nal,te.int].filter(Boolean).join(" / "),$e=Xt.length?pt==="P"?"Sala "+Xt[0].slice(0,2):Xt.length>1?Xt.map(Zt=>Zt.slice(0,3)).join(" "):Xt[0]:Ce,vn=c.R.find(Zt=>Zt.k===pt&&p>=Zt.t0&&p<Math.max(Zt.listo+2,Zt.t1));if(vn){let Zt=p>=vn.listo;h.ponSala(pt,Zt?vn.pasa:"EN REVISIÓN",Zt?null:"#b45309"),h.ponRot("S"+pt,Zt?vn.pasa+" ✓ lista":"En revisión",Zt?I.ok:"#b45309","#fff",void 0,1)}else h.ponSala(pt,pt==="P"?Et.tipo==="nal"?"C7A · C7B":"B7A · B7B":Xt.length?Xt[0]:Ce);vn||h.ponRot("S"+pt,$e,Xt.length?I[Vt[0].c]:"#ffffff",Xt.length?"#fff":"#475569",void 0,Xt.length?1.1:.72)}for(let pt in de){let Vt=t.avion(pt,p),Xt=Vt&&c.V.find(te=>te.i===Vt.i);h.ponRot("P"+pt,pt,Xt&&!st?"#0f172a":"#ffffff",Xt&&!st?"#fff":"#64748b",st?void 0:Xt?Xt.nom:"libre")}F=mt}function D(){z.empieza();for(let H in de){let K=Z==="est"?null:t.avion(H,p),lt=K&&c.V.find(Ot=>Ot.i===K.i),mt=h.ponAvion(H,lt?{ancho:lt.ancho,al:lt.al,tipo:Zd(lt.a.v,lt.ancho)}:null,K?K.entra:0);if(V.pinta(H,lt?K:null,mt,p),Z!=="est"&&c.enEscena(p).some(Ot=>!Ot.llega&&p<Ot.fin&&Ot.a.bus&&Ot.a.psn===H)){let Ot=de[H],Ae=Ot.fijo[Ot.fijo.length-1];z.pon("bus",Ae[0]+Ot.esc[0]*2.35,Ae[1]+Ot.esc[1]*2.35,Ot.esc[1],-Ot.esc[0])}}z.termina()}let $=!0,q=!1;function S(){let H=u.position,K=H.y<4.7+4+4.3&&H.y>4.7-1&&H.x>-1&&H.x<154&&Math.abs(H.z)<19.2;q=K,h.CA.C.visible=g==="real"&&!(K&&!(M&&_===2));let lt=g!=="real"||K&&!(M&&_===2)||Ye();Gt.hidden!==lt&&(Gt.hidden=lt);let mt=g!=="real"?0:M&&_===2?Math.max(.85,w/100):w/100;h.CA.ponTrans(g==="real"&&(K||Ye())?1:mt),h.ponPisos(g==="real"&&!K&&!Ye()?mt:0),$=g==="real"&&(K||mt<.3||Ye());for(let At in h.rot)g==="real"&&At[0]==="P"&&!on[At]&&(h.rot[At].material.opacity=1);h.letras.visible=g!=="real"||!K&&!M&&!Wt.on}let v=-1,L=0;function G(){o.shadowMap.enabled&&(L++,!(Math.abs(p-v)<1e-4&&!O)&&(q&&L%30||a&&m&&L%3||(v=p,O=!1,o.shadowMap.needsUpdate=!0)))}let O=!0;function X(){let H=c.revisiones(p),K=g==="470"?.55:g==="870"?.45:-1;f.empieza(y,g==="470"?mt=>mt<K:g==="870"?mt=>mt>K:()=>!0,u),D(),Wt.dibuja();let lt=null;for(let mt=0;mt<4;mt++)!(Wt.on&&Wt.rol==="ins")&&c.eq.pos(mt,p,xt)&&!(_===1&&M&&M.eq&&(M.q||0)===mt)&&(f.ponE(Gs[mt][0],xt,{...Gs[mt][1],baja:mt===3&&H.some(At=>At.fase(p)===1),q:1e7+mt}),mt===2&&(lt=[xt.x,xt.z,xt.f,xt.g]),mt===3&&lt&&h.ponCorrea(0,lt,[xt.x,xt.z,xt.f,xt.g],y));if(Z!=="est")for(let mt of c.enEscena(p)){let At=I[mt.c];for(let Ot=0;Ot<mt.N;Ot++)c.pos(mt,Ot,Wt.hora(mt,Ot,p),xt)&&!(_===1&&M&&M.i===mt.i&&M.k===Ot)&&(Wt.trata(mt,Ot,xt),f.pon(xt,mt.semilla,Ot,At,mt.i,$))}h.correas(1),f.ms.opacity=g==="real"?.6:.25,f.termina()}function Q(H){c.eq||c.arma(),e(".v3h").textContent=t.hhmm(Math.floor(p));let K=e(".v3ra");(document.activeElement!==K||m)&&(K.value=p);let lt=performance.now();if(!H&&lt-U<400)return;U=lt;let mt=t.rango();K.min=mt[0],K.max=mt[1];let At=t.rutear(p),Ot=c.enEscena(p).filter(vt=>vt.remoto?p<vt.fin:!0),Ae=c.revisiones(p),W=Z==="est"?[]:Ot.map(vt=>({v:vt,...vt.remoto?{ya:0,va:0}:c.cuenta(vt,p)})).filter(vt=>vt.v.remoto||vt.va||p<vt.v.fin),st=vt=>{let E=vt.v;if(E.remoto)return"llega remoto, en bus";if(E.llega){let j=E.tr[Math.max(0,Math.min(E.tr.length-1,Math.floor(p/5)-Math.floor(E.a.ini/5)))];return j&&!j.ok&&p<E.fin?j.aun?"esperan a que abran las puertas":"sin camino: esperan en el puente":`${vt.ya} de ${E.N} ya salieron`}return E.roto?`detenidos en ${E.roto} dañada`:E.sinCam?"sin camino al puente":p<E.iniAb?`${vt.va} de ${E.N} en la sala`:`${vt.ya} de ${E.N} a bordo${E.a.bus?" del bus":""}`},gt=e(".v3f"),Mt=new Set([...W.map(vt=>String(vt.v.i)),"eq",...Ae.map(vt=>"r"+c.R.indexOf(vt))]);for(let vt of[...gt.children])Mt.has(vt.dataset.i)||vt.remove();for(let vt of[...gt.querySelectorAll(".v3n")])vt.remove();let Rt=c.eq.hace(p),Et=vt=>vt==="PA"?t.puntaSala(p).tipo==="nal"?"C7A":"B7A":vt==="PB"?t.puntaSala(p).tipo==="nal"?"C7B":"B7B":vt,qt=Rt?Rt.id?Rt.va?`va a ${Rt.ab?"abrir":"cerrar"} ${Et(Rt.id)}`:`${Rt.ab?"abre":"cierra"} ${Et(Rt.id)}`:`${Rt.va?"va a revisar":"revisa"} ${Rt.proc.bloque?"el bloque central":Rt.proc.nodos?"el pasillo":"la sala "+Rt.proc.pasa}`:"espera el próximo cambio",Me=(vt,E,j,dt,ht)=>{let at=[...gt.children].find(Ft=>Ft.dataset.i===vt);return at||(at=document.createElement("button"),at.type="button",at.dataset.i=vt,at.title=dt,at.style.setProperty("--c","var(--warn)"),at.innerHTML=`${E}<small></small>`),gt.children[ht]!==at&&gt.insertBefore(at,gt.children[ht]||null),at.lastChild.textContent!==j&&(at.lastChild.textContent=j),at};if(Me("eq","<b>🦮 Inspector y seguridad</b>",qt,"Acompañar al inspector",0).classList.toggle("on",!!M?.eq),Ae.forEach((vt,E)=>{let j=vt.fase(p),dt=Rt&&(Rt.proc===vt||Rt.id&&[...vt.cierra,...vt.abre].some(ht=>ht.id===Rt.id));Me("r"+c.R.indexOf(vt),vt.bloque?`<b>Bloque central</b> ${n(vt.pasa)}`:`<b>${vt.nodos?"Pasillo":"Cambio de sala"}</b> ${n(vt.de)} → ${n(vt.pasa)}`,j===0?dt?"cierra las puertas anteriores":"espera al inspector":j===1?`en revisión · termina a las ${t.hhmm(Math.ceil(vt.listo))}`:j===2?"revisado; faltan puertas por abrir":"listo, con el camino habilitado","Acompañar al inspector",E+1)}),!W.length&&!Ae.length){let vt=Z==="est"&&c.R.filter(E=>E.desde>p).sort((E,j)=>E.desde-j.desde)[0];gt.insertAdjacentHTML("beforeend",`<span class="v3n">${Z!=="est"?"No hay vuelos a esta hora":vt?`Nada en esterilización. Sigue ${n(vt.de)} ${vt.bloque?"·":"→"} ${n(vt.pasa)}, a las ${t.hhmm(vt.t0)}`:c.R.length?"No quedan procesos de esterilización hoy":"Este día no tiene procesos de esterilización"}</span>`)}if(W.forEach((vt,E)=>{let j=vt.v.a,dt=st(vt),ht=[vt.v.i,vt.v.c,j.psn,vt.v.nom].join("|"),at=[...gt.children].find(Lt=>Lt.dataset.i===String(vt.v.i));if(!at||at._id!==ht){let Lt=document.createElement("button");Lt.type="button",Lt.dataset.i=vt.v.i,Lt._id=ht,Lt.title="Acompañar a un pasajero",Lt.style.setProperty("--c",`var(--${vt.v.c})`),Lt.innerHTML=`<b>${vt.v.llega?"🛬":"🛫"} ${n(j.psn)}${vt.v.llega?"":" · "+n(t.sala(j))}</b> ${n(vt.v.nom)}<small></small>`,at&&at.replaceWith(Lt),at=Lt}let Ft=E+Ae.length+1;gt.children[Ft]!==at&&gt.insertBefore(at,gt.children[Ft]||null);let Yt=at.lastChild;Yt.textContent!==dt&&(Yt.textContent=dt),at.classList.toggle("mal",/sin camino|detenidos/.test(dt)),at.classList.toggle("on",!!M&&M.i===vt.v.i)}),e(".v3seg [data-a=otro]").textContent=M?.eq?"Otro del equipo":"Otro pasajero",M?.eq)e(".v3seg span").textContent=M.q?`${Gs[M.q][2]} · el inspector ${qt}`:`Inspector · ${qt}`;else if(M){let vt=W.find(E=>E.v.i===M.i);vt&&(e(".v3seg span").textContent=`${vt.v.llega?"Desembarca":"Embarca"} · ${vt.v.nom} · ${vt.v.a.tipo==="int"?"internacional":"nacional"}`)}let pt=Ae.filter(vt=>vt.tarde>.5&&p>=vt.t1&&p<vt.hasta).map(vt=>vt.bloque?`El ${vt.que} todavía está en revisión y ya empezó el ${vt.tras?"siguiente":"primer"} vuelo.`:vt.nodos?`El pasillo (${vt.que}) todavía está en revisión y ya hay un vuelo que lo usa.`:`La sala ${vt.pasa} todavía está en revisión: los pasajeros entran desde las ${t.hhmm(Math.ceil(vt.hasta))}.`),Vt=Z==="est"?pt:[...pt,...At.mezcla,...At.rutas.filter(vt=>!vt.ok).map(vt=>`La ${vt.a.psn} no tiene camino sin cruzarse: ${vt.a.acc==="des"?"los pasajeros esperan en el puente":"el embarque no puede salir"}.`),...At.escMal.map(vt=>(t.st().danos||{})[vt]?`Esclusa ${vt} dañada: un embarque la necesita.`:`Esclusa ${vt} en conflicto: un embarque la pide abierta y otro cerrada.`)],Xt=e(".v3al");Xt.hidden=!Vt.length;let te=Vt.map(vt=>`<div>⚠ ${n(vt)}</div>`).join("");Xt._h!==te&&(Xt._h=te,Xt.innerHTML=te);let Ce={nalD:0,nalE:0,intD:0,intE:0};for(let vt of c.V){if(vt.remoto||p<vt.a.ini-8)continue;let E=W.find(j=>j.v===vt);Ce[vt.c]+=E?E.ya:c.cuenta(vt,p).ya}let $e=t.proximo(p),vn={nal:0,int:0};for(let vt of W)vn[vt.v.a.tipo]+=vt.va;let Zt=(vt,E,j)=>`<div class="v3k" style="--c:var(--${j})"><b>${E.toLocaleString("es-CO")}</b><span>${vt}</span></div>`,yn=[`<div class="v3ks">${Zt("nacionales que ya desembarcaron",Ce.nalD,"nalD")}${Zt("nacionales que ya embarcaron",Ce.nalE,"nalE")}${Zt("internacionales que ya llegaron a migración",Ce.intD,"intD")}${Zt("internacionales que ya embarcaron",Ce.intE,"intE")}</div>`,`<p><b>Ahora en los pasillos y salas:</b> ${vn.nal} nacionales y ${vn.int} internacionales.</p>`,`<p><b>Próximo cambio de puertas:</b> ${$e?`${t.hhmm($e.t)} · ${[$e.abre.length?"abrir "+$e.abre.join(", "):"",$e.cierra.length?"cerrar "+$e.cierra.join(", "):""].filter(Boolean).join(" · ")} <button type="button" class="btn suave v3ir" data-t="${$e.t}">Ver ese momento</button>`:"no hay más cambios en el día."}</p>`,c.R.length?`<details class="v3cs"><summary><b>Procesos de esterilización del día: ${c.R.length}</b></summary><ul>${c.R.map((vt,E)=>`<li><button type="button" class="btn suave v3rv" data-r="${E}">Ver</button><span><b>${t.hhmm(vt.t0)} · ${n(vt.de)} → ${n(vt.pasa)}</b> ${vt.nodos?"Listo":"Lista"} a las ${t.hhmm(Math.ceil(vt.hasta))}${vt.tarde>.5?`, <b class="tar">${Math.ceil(vt.tarde)} min después de la hora de ingreso</b>`:`; el ingreso es a las ${t.hhmm(vt.t1)}`}</span></li>`).join("")}</ul></details>`:"<p>No hay cambios de sala entre nacional e internacional en estos vuelos.</p>"],es=e(".v3inf");es.children.length||(es.innerHTML="<div></div>".repeat(4)),yn.forEach((vt,E)=>{let j=es.children[E];if(j._h!==vt){let dt=j.querySelector("details")?.open;j._h=vt,j.innerHTML=vt,dt&&(j.querySelector("details").open=!0)}})}e(".v3f").onclick=H=>{let K=H.target.closest("button");K&&(K.dataset.i==="eq"?jt():K.dataset.i[0]==="r"?ae(+K.dataset.i.slice(1)):$t(+K.dataset.i))},e(".v3inf").onclick=H=>{let K=H.target.closest(".v3rv");if(K){p=c.R[+K.dataset.r].desde,t.ponT(p,!0),ae(+K.dataset.r),r.scrollIntoView({block:"center",behavior:"smooth"});return}let lt=H.target.closest(".v3ir");lt&&(p=+lt.dataset.t-.4,t.ponT(p,!0),m||ue(!0),A=!0,Q(!0))};let J=new La,nt=new Nt,ft=null;s.addEventListener("pointerdown",H=>{ft=[H.clientX,H.clientY,performance.now(),H.isPrimary]}),s.addEventListener("pointerup",H=>{if(!ft||!ft[3]||M||Wt.on||Math.hypot(H.clientX-ft[0],H.clientY-ft[1])>7||performance.now()-ft[2]>500)return;let K=s.getBoundingClientRect();nt.set((H.clientX-K.left)/K.width*2-1,1-(H.clientY-K.top)/K.height*2);let lt=new et,mt=null;if(h.letras.visible)for(let st in h.rot){let gt=h.rot[st];if(!gt.visible||!an[st]||gt.userData.tapa)continue;lt.copy(gt.position).project(u);let Mt=(lt.x-nt.x)*K.width/2+gt.userData.dx,Rt=(lt.y-nt.y)*K.height/2+gt.userData.dy,Et=Math.hypot(Mt,Rt);lt.z<1&&Math.abs(Mt)<30&&Math.abs(Rt)<20&&(!mt||Et<mt.d)&&(mt={d:Et,k:st})}if(mt){yt(mt.k);return}let At=null,Ot=f.px;for(let st=0;st<f.n;st++){lt.set(Ot[st*3],Ot[st*3+1]+1.1,Ot[st*3+2]).project(u);let gt=Math.hypot((lt.x-nt.x)*K.width/2,(lt.y-nt.y)*K.height/2);lt.z<1&&gt<20&&(!At||lt.z<At.z-5e-4||gt<At.d&&lt.z<At.z+5e-4)&&(At={d:gt,z:lt.z,q:f.quien[st]})}if(At&&At.q>=1e7){jt(At.q-1e7);return}if(At){$t(Math.floor(At.q/1e3),At.q%1e3);return}J.setFromCamera(nt,u);let Ae=Object.values(h.puertas).filter(st=>st.G.visible).map(st=>st.caja),W=J.intersectObjects(Ae)[0];W&&an[W.object.userData.puerta]&&yt(W.object.userData.puerta)});function yt(H){t.ciclar(H),k()&&!document.getElementById("aviso").hidden&&e(".v3full").click()}let k=()=>document.fullscreenElement===r||r.classList.contains("v3todo");e(".v3full").onclick=()=>{k()?(document.fullscreenElement&&document.exitFullscreen(),r.classList.remove("v3todo")):r.requestFullscreen?r.requestFullscreen().catch(()=>r.classList.add("v3todo")):r.classList.add("v3todo"),setTimeout(ut,60)},document.addEventListener("fullscreenchange",()=>setTimeout(ut,60));function ut(){let H=r.clientWidth,K=r.clientHeight;if(!H||!K||H===T&&K===b)return;let lt=Ct();T=H,b=K,o.setSize(H,K,!1),u.aspect=H/K,u.updateProjectionMatrix(),A=!0,lt!==Ct()&&["gen","planta"].includes(R)&&Dt(R,!1)}new ResizeObserver(ut).observe(r);let St=!0;new IntersectionObserver(H=>{St=H[0].isIntersecting,A=!0}).observe(r);let Pt=new et;function Ut(){let H=b/(2*Math.tan(u.fov*Math.PI/360)),K=[],lt=[],mt=At=>on[At]?0:an[At]||De[At]?1:At[0]==="P"?2:At[0]==="S"?3:4;for(let At in h.rot){let Ot=h.rot[At];Ot.visible&&(Pt.copy(Ot.position).project(u),!(Pt.z>1)&&K.push({k:At,s:Ot,x:Pt.x*T/2,y:Pt.y*b/2,w:Ot.scale.x*H,h:Ot.scale.y*H,p:mt(At),z:Pt.z}))}K.sort((At,Ot)=>At.p-Ot.p||At.z-Ot.z);for(let At of K){let{w:Ot,h:Ae}=At,W=null;for(let[Et,qt]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2]]){let Me=Et*(Ot*.75+4),pt=qt*(Ae*.8+3),Vt=At.x+Me,Xt=At.y+pt;if(!lt.some(te=>Math.abs(te.x-Vt)<(te.w+Ot)/2-1&&Math.abs(te.y-Xt)<(te.h+Ae)/2-1)){W=[Me,pt,Vt,Xt];break}}At.s.userData.tapa=!W;let[st,gt,Mt,Rt]=W||[1e5,0,0,0];At.s.userData.dx=st,At.s.userData.dy=gt,At.s.center.set(.5-st/Ot,.5-gt/Ae),W&&lt.push({x:Mt,y:Rt,w:Ot,h:Ae})}}let It=0;function Qt(H){requestAnimationFrame(Qt);let K=Math.min(.1,(H-B)/1e3);B=H,!(!C||!St||document.hidden||!i.offsetParent)&&(Tt(K),m&&(K>.05?It++:It=Math.max(0,It-.5),It>40&&l>.8&&(l=Math.max(.8,l*.8),o.setPixelRatio(l),o.setSize(T,b,!1),It=0,l<1&&o.shadowMap.enabled&&(o.shadowMap.enabled=!1,h.sol.castShadow=!1))))}function Tt(H){let K=A;if(m){p+=H*x/60;let mt=t.rango();if(p>=mt[1]&&(p=mt[1],ue(!1)),Z==="est"&&m){let At=c.eq.salta(p);At===null?ue(!1):At>p&&(p=At,F=-1,M&&(M.p=null))}K=!0}if(c.arma()&&(F=-1,K=!0),P){P.k=Math.min(1,P.k+H/.9);let mt=P.k*P.k*(3-2*P.k);u.position.lerpVectors(P.p0,P.p1,mt),d.target.lerpVectors(P.m0,P.m1,mt),u.lookAt(d.target),P.k>=1&&(P=null),K=!0}if(Wt.on?Wt.paso(H):M?Te(H):P||d.update(),h.mueve(H*(m?Math.max(1,Math.min(6,x/4)):1))&&(K=!0),!K&&!A)return;A=!1;let lt=Math.floor(p/5)*5;lt!==F||m?(lt!==F&&t.ponT(p,!1),(lt!==F||performance.now()-(N.u||0)>250)&&(N.u=performance.now(),N())):N(),h.hora(p),S(),X(),G(),h.letras.visible&&(u.updateMatrixWorld(),Ut()),o.render(h.S,u),Q()}return ut(),wt(g,!0),Dt("gen",!1),u.position.copy(P.p1),d.target.copy(P.m1),P=null,f.listo=()=>{A=!0},requestAnimationFrame(Qt),{sync(){let H=t.st().t;(Math.floor(H)!==Math.floor(p)&&!m||m&&Math.abs(H-p)>1)&&(p=H),A=!0,F=-1,Q(!0)},tema(){ot(),A=!0,F=-1},modo(H){H!==Z&&(c.arma(),Z=H,xe(!0),e(".v3inf").hidden=H==="est",e(".v3ley").hidden=H==="est",H==="est"&&x>5&&me(5),A=!0,F=-1,e(".v3f").innerHTML="",wt(H==="est"?"todo":"real",!0),Dt("gen",!1),Q(!0),ut())},proceso(H){c.arma();let K=c.R.findIndex(lt=>lt.id===H);K<0||(p=c.R[K].desde,t.ponT(p,!0),ae(K))},orden(){return c.arma(),c.eq},ver(H){C=H,!H&&m&&ue(!1),A=!0,H&&setTimeout(ut,30)},play(){ue(!m)},anda:()=>m,prueba:{AN:Wt,EQ:z,PL:V,set trans(H){w=H,A=!0},set ojo(H){_=H,M&&(M.p=null),A=!0},SALA:Oe,api:t,PUESTO:kr,F:c,E:h,G:f,cam:u,ctl:d,render:o,camara:Dt,ponVista:wt,seguir:$t,seguirEq:jt,seguirRev:ae,paso:Tt,ponT(H){p=H,A=!0,F=-1},get t(){return p},o:xt}}}window.SG3D={crea:Gv};})();

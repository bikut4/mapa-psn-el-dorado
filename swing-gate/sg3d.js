/* Swing gate 3D: archivo armado desde swing-gate/src3d con tools/build3d.sh. Incluye three.js r188 (licencia MIT, (c) three.js authors). */
(()=>{var si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},di={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bf=0,bh=1,Sf=2;var Is=1,Tf=2,Er=3,fs=0,mn=1,Ze=2,Ls=0,Rr=1,Sh=2,Th=3,Ah=4,Af=5;var Ds=100,wf=101,Ef=102,Rf=103,Cf=104,Pf=200,If=201,Lf=202,Df=203,wh=204,Eh=205,Nf=206,Uf=207,Ff=208,Of=209,Bf=210,zf=211,kf=212,Gf=213,Vf=214,Ho=0,Wo=1,Xo=2,hr=3,qo=4,jo=5,Yo=6,$o=7,Sl=0,Hf=1,Wf=2,Ni=0,Rh=1,Ch=2,Ph=3,Ih=4,Lh=5,Dh=6,Fa=7;var Nh=300,$i=301,ds=302,Oa=303,Ba=304,wi=1e3,Ti=1001,Zo=1002,cn=1003,Tl=1004;var Uh=1005;var zn=1006,Xf=1007;var Ns=1008;var Hn=1009,Fh=1010,Oh=1011,Cr=1012,Al=1013,pi=1014,En=1015,mi=1016,wl=1017,El=1018,Us=1020,Bh=35902,zh=35899,kh=1021,Gh=1022,Jn=1023,Ei=1026,Ui=1027,Rl=1028,Cl=1029,ps=1030,Pl=1031;var Il=1033,za=33776,ka=33777,Ga=33778,Va=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,Ha=37490,Gl=37491,Vl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,jl=37813,Yl=37814,$l=37815,Zl=37816,Jl=37817,Kl=37818,Ql=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Wa=36285,oc=36286;var ia=2300,Jo=2301,Go=2302,hh=2303,uh=2400,fh=2401,dh=2402;var qf=3200;var Xa=0,jf=1,Zi="",on="srgb",sa="srgb-linear",ra="linear",ke="srgb";var Vo=7680;var Yf=519,$f=512,Zf=513,Jf=514,Vh=515,Kf=516,Qf=517,Hh=518,Wh=519,Xh=35044,Fs=35048;var qh="300 es",ei=2e3,ur=2001;function kp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gp.Float16Array=Float16Array);function Vp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=aa("canvas");return i.style.display="block",i}var Nu={},fr=null;function oa(...i){let t="THREE."+i.shift();fr?fr("log",t,...i):console.log(t,...i)}function ed(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=ed(i);let t="THREE."+i.shift();if(fr)fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ae(...i){i=ed(i);let t="THREE."+i.shift();if(fr)fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ai(...i){let t=i.join(" ");t in Nu||(Nu[t]=!0,ce(...i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var id={[Ho]:Ho,[Xo]:Yo,[qo]:qo,[hr]:jo,[Wo]:Wo,[Yo]:Xo,[$o]:$o,[jo]:hr},ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Qr=Math.PI/180,dr=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function jh(i,t){return(i%t+t)%t}function Hp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wp(i,t,e){return i!==t?(e-i)/(t-i):0}function ta(i,t,e){return(1-e)*i+e*t}function Xp(i,t,e,n){return ta(i,t,1-Math.exp(-e*n))}function qp(i,t=1){return t-Math.abs(jh(i,t*2)-t)}function jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $p(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zp(i,t){return i+Math.random()*(t-i)}function Jp(i){return i*(.5-Math.random())}function Kp(i){i!==void 0&&(Uu=i);let t=Uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qp(i){return i*Qr}function tm(i){return i*dr}function em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function nm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function im(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),f=a((t+n)/2),c=r((t-n)/2),u=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*f,l*c,l*u,o*h);break;case"YZY":i.set(l*u,o*f,l*c,o*h);break;case"ZXZ":i.set(l*c,l*u,o*f,o*h);break;case"XZX":i.set(o*f,l*p,l*d,o*h);break;case"YXY":i.set(l*d,o*f,l*p,o*h);break;case"ZYZ":i.set(l*p,l*d,o*f,o*h);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function $h(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Os={DEG2RAD:Qr,RAD2DEG:dr,generateUUID:Ji,clamp:ye,euclideanModulo:jh,mapLinear:Hp,inverseLerp:Wp,lerp:ta,damp:Xp,pingpong:qp,smoothstep:jp,smootherstep:Yp,randInt:$p,randFloat:Zp,randFloatSpread:Jp,seededRandom:Kp,degToRad:Qp,radToDeg:tm,isPowerOfTwo:em,ceilPowerOfTwo:nm,floorPowerOfTwo:qa,setQuaternionFromProperEuler:im,normalize:$h,denormalize:Yh},eu=class eu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;var Nt=eu,kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],f=n[s+2],c=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(c!==x||l!==u||h!==d||f!==p){let m=l*u+h*d+f*p+c*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+u*o,h=h*g+d*o,f=f*g+p*o,c=c*g+x*o}else{l=l*g+u*o,h=h*g+d*o,f=f*g+p*o,c=c*g+x*o;let M=1/Math.sqrt(l*l+h*h+f*f+c*c);l*=M,h*=M,f*=M,c*=M}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],f=n[s+3],c=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*c+l*d-h*u,t[e+1]=l*p+f*u+h*c-o*d,t[e+2]=h*p+f*d+o*u-l*c,t[e+3]=f*p-o*c-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),f=o(s/2),c=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*c+h*d*p,this._y=h*d*c-u*f*p,this._z=h*f*p+u*d*c,this._w=h*f*c-u*d*p;break;case"YXZ":this._x=u*f*c+h*d*p,this._y=h*d*c-u*f*p,this._z=h*f*p-u*d*c,this._w=h*f*c+u*d*p;break;case"ZXY":this._x=u*f*c-h*d*p,this._y=h*d*c+u*f*p,this._z=h*f*p+u*d*c,this._w=h*f*c-u*d*p;break;case"ZYX":this._x=u*f*c-h*d*p,this._y=h*d*c+u*f*p,this._z=h*f*p-u*d*c,this._w=h*f*c+u*d*p;break;case"YZX":this._x=u*f*c+h*d*p,this._y=h*d*c+u*f*p,this._z=h*f*p-u*d*c,this._w=h*f*c-u*d*p;break;case"XZY":this._x=u*f*c-h*d*p,this._y=h*d*c-u*f*p,this._z=h*f*p+u*d*c,this._w=h*f*c+u*d*p;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],f=e[6],c=e[10],u=n+o+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>c){let d=2*Math.sqrt(1+n-o-c);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){let d=2*Math.sqrt(1+o-n-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+c-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*l,this._y=s*f+a*l+r*o-n*h,this._z=r*f+a*h+n*l-s*o,this._w=a*f-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,e=Math.sin(e*h)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nu=class nu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),c=2*(r*n-a*e);return this.x=e+l*h+a*c-o*f,this.y=n+l*f+o*h-r*c,this.z=s+l*c+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bc.copy(this).projectOnVector(t),this.sub(Bc)}reflect(t){return this.sub(Bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nu.prototype.isVector3=!0;var it=nu,Bc=new it,Fu=new kn,iu=class iu{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],f=n[4],c=n[7],u=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],M=s[1],w=s[4],A=s[7],b=s[2],y=s[5],_=s[8];return r[0]=a*x+o*M+l*b,r[3]=a*m+o*w+l*y,r[6]=a*g+o*A+l*_,r[1]=h*x+f*M+c*b,r[4]=h*m+f*w+c*y,r[7]=h*g+f*A+c*_,r[2]=u*x+d*M+p*b,r[5]=u*m+d*w+p*y,r[8]=u*g+d*A+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],c=f*a-o*h,u=o*l-f*r,d=h*r-a*l,p=e*c+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=c*x,t[1]=(s*h-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};iu.prototype.isMatrix3=!0;var pe=iu,zc=new pe,Ou=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sm(){let i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:ke,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Ee=sm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=aa("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rm=0,pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var am=0,Gc=new it,wn=class i extends ui{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ti,s=Ti,r=zn,a=Ns,o=Jn,l=Hn,h=i.DEFAULT_ANISOTROPY,f=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Ji(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wi:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wi:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Nh;wn.DEFAULT_ANISOTROPY=1;var su=class su{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],f=l[4],c=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(c-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+x)<.1&&Math.abs(p+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,A=(d+1)/2,b=(g+1)/2,y=(f+u)/4,_=(c+x)/4,E=(p+m)/4;return w>A&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=_/n):A>b?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=y/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(c-x)*(c-x)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(c-x)/M,this.z=(u-f)/M,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};su.prototype.isVector4=!0;var qe=su,Qo=class extends ui{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var bl=class bl{constructor(t,e,n,s,r,a,o,l,h,f,c,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,f,c,u,d,p,x,m)}set(t,e,n,s,r,a,o,l,h,f,c,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=f,g[10]=c,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),a=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*c,p=o*f,x=o*c;e[0]=l*f,e[4]=-l*c,e[8]=h,e[1]=d+p*h,e[5]=u-x*h,e[9]=-o*l,e[2]=x-u*h,e[6]=p+d*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*c,p=h*f,x=h*c;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*c,p=h*f,x=h*c;e[0]=u-x*o,e[4]=-a*c,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*c,p=o*f,x=o*c;e[0]=l*f,e[4]=p*h-d,e[8]=u*h+x,e[1]=l*c,e[5]=x*h+u,e[9]=d*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*h,p=o*l,x=o*h;e[0]=l*f,e[4]=x-u*c,e[8]=p*c+d,e[1]=c,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=d*c+p,e[10]=u-x*c}else if(t.order==="XZY"){let u=a*l,d=a*h,p=o*l,x=o*h;e[0]=l*f,e[4]=-c,e[8]=h*f,e[1]=u*c+x,e[5]=a*f,e[9]=d*c-p,e[2]=p*c-d,e[6]=o*f,e[10]=x*c+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(om,t,lm)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ss.crossVectors(n,Xn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ss.crossVectors(n,Xn)),ss.normalize(),co.crossVectors(Xn,ss),s[0]=ss.x,s[4]=co.x,s[8]=Xn.x,s[1]=ss.y,s[5]=co.y,s[9]=Xn.y,s[2]=ss.z,s[6]=co.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],f=n[1],c=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],M=n[3],w=n[7],A=n[11],b=n[15],y=s[0],_=s[4],E=s[8],L=s[12],I=s[1],k=s[5],O=s[9],T=s[13],C=s[2],P=s[6],G=s[10],N=s[14],F=s[3],Y=s[7],Q=s[11],Z=s[15];return r[0]=a*y+o*I+l*C+h*F,r[4]=a*_+o*k+l*P+h*Y,r[8]=a*E+o*O+l*G+h*Q,r[12]=a*L+o*T+l*N+h*Z,r[1]=f*y+c*I+u*C+d*F,r[5]=f*_+c*k+u*P+d*Y,r[9]=f*E+c*O+u*G+d*Q,r[13]=f*L+c*T+u*N+d*Z,r[2]=p*y+x*I+m*C+g*F,r[6]=p*_+x*k+m*P+g*Y,r[10]=p*E+x*O+m*G+g*Q,r[14]=p*L+x*T+m*N+g*Z,r[3]=M*y+w*I+A*C+b*F,r[7]=M*_+w*k+A*P+b*Y,r[11]=M*E+w*O+A*G+b*Q,r[15]=M*L+w*T+A*N+b*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],f=t[2],c=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],M=l*d-h*u,w=o*d-h*c,A=o*u-l*c,b=a*d-h*f,y=a*u-l*f,_=a*c-o*f;return e*(x*M-m*w+g*A)-n*(p*M-m*b+g*y)+s*(p*w-x*b+g*_)-r*(p*A-x*y+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],f=t[10];return e*(a*f-o*h)-n*(r*f-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],c=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],M=e*o-n*a,w=e*l-s*a,A=e*h-r*a,b=n*l-s*o,y=n*h-r*o,_=s*h-r*l,E=f*x-c*p,L=f*m-u*p,I=f*g-d*p,k=c*m-u*x,O=c*g-d*x,T=u*g-d*m,C=M*T-w*O+A*k+b*I-y*L+_*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=(o*T-l*O+h*k)*P,t[1]=(s*O-n*T-r*k)*P,t[2]=(x*_-m*y+g*b)*P,t[3]=(u*y-c*_-d*b)*P,t[4]=(l*I-a*T-h*L)*P,t[5]=(e*T-s*I+r*L)*P,t[6]=(m*A-p*_-g*w)*P,t[7]=(f*_-u*A+d*w)*P,t[8]=(a*O-o*I+h*E)*P,t[9]=(n*I-e*O-r*E)*P,t[10]=(p*y-x*A+g*M)*P,t[11]=(c*A-f*y-d*M)*P,t[12]=(o*L-a*k-l*E)*P,t[13]=(e*k-n*L+s*E)*P,t[14]=(x*w-p*b-m*M)*P,t[15]=(f*b-c*w+u*M)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+n,f*l-s*a,0,h*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,f=a+a,c=o+o,u=r*h,d=r*f,p=r*c,x=a*f,m=a*c,g=o*c,M=l*h,w=l*f,A=l*c,b=n.x,y=n.y,_=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+A)*b,s[2]=(p-w)*b,s[3]=0,s[4]=(d-A)*y,s[5]=(1-(u+g))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(p+w)*_,s[9]=(m-M)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xs.set(s[0],s[1],s[2]).length(),o=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let h=1/a,f=1/o,c=1/l;return oi.elements[0]*=h,oi.elements[1]*=h,oi.elements[2]*=h,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=c,oi.elements[9]*=c,oi.elements[10]*=c,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let h=this.elements,f=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ei)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let h=this.elements,f=2/(e-t),c=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ei)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ur)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bl.prototype.isMatrix4=!0;var Ue=bl,Xs=new it,oi=new Ue,om=new it(0,0,0),lm=new it(1,1,1),ss=new it,co=new it,Xn=new it,zu=new Ue,ku=new kn,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],f=s[9],c=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cm=0,Gu=new it,qs=new kn,Gi=new Ue,ho=new it,Hr=new it,hm=new it,um=new kn,Vu=new it(1,0,0),Hu=new it(0,1,0),Wu=new it(0,0,1),Xu={type:"added"},fm={type:"removed"},js={type:"childadded",child:null},Vc={type:"childremoved",child:null},Hc=!0,Wc=!0,fn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new Ri,n=new kn,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new pe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Hr,ho,this.up):Gi.lookAt(ho,Hr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Gi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ae("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),js.child=t,this.dispatchEvent(js),js.child=null):ae("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fm),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,hm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),c=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),c.length>0&&(n.shapes=c),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=t}};fn.DEFAULT_UP=new it(0,1,0);var rn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(h,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],u=f.position.distanceTo(c.position),d=.02,p=.005;h.inputState.pinching&&u>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Xc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=jh(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xc(a,r,t+1/3),this.g=Xc(a,r,t),this.b=Xc(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Ee.workingToColorSpace(Ln.copy(this),t),Math.round(ye(Ln.r*255,0,255))*65536+Math.round(ye(Ln.g*255,0,255))*256+Math.round(ye(Ln.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let c=a-o;switch(h=f<=.5?c/(a+o):c/(2-a-o),a){case n:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-n)/c+2;break;case r:l=(n-s)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=on){Ee.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(bs),li.s===0&&(li.h=bs.h),bs.s===0&&(bs.h=li.h);let n=ta(li.h,bs.h,e),s=ta(li.s,bs.s,e),r=ta(li.l,bs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new re;re.NAMES=sd;var ca=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Es=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new it,Vi=new it,qc=new it,Hi=new it,Ys=new it,$s=new it,qu=new it,jc=new it,Yc=new it,$c=new it,Zc=new qe,Jc=new qe,Kc=new qe,_r=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Vi.subVectors(n,e),qc.subVectors(t,e);let a=ci.dot(ci),o=ci.dot(Vi),l=ci.dot(qc),h=Vi.dot(Vi),f=Vi.dot(qc),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;let u=1/c,d=(h*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(a,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zc.setScalar(0),Jc.setScalar(0),Kc.setScalar(0),Zc.fromBufferAttribute(t,e),Jc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Vi.subVectors(t,e),ci.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ci.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),$s.subVectors(r,n),jc.subVectors(t,n);let l=Ys.dot(jc),h=$s.dot(jc);if(l<=0&&h<=0)return e.copy(n);Yc.subVectors(t,s);let f=Ys.dot(Yc),c=$s.dot(Yc);if(f>=0&&c<=f)return e.copy(s);let u=l*c-f*h;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Ys,a);$c.subVectors(t,r);let d=Ys.dot($c),p=$s.dot($c);if(p>=0&&d<=p)return e.copy(r);let x=d*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(n).addScaledVector($s,o);let m=f*p-d*c;if(m<=0&&c-f>=0&&d-p>=0)return qu.subVectors(r,s),o=(c-f)/(c-f+(d-p)),e.copy(s).addScaledVector(qu,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Ys,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ci=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wr),fo.subVectors(this.max,Wr),Zs.subVectors(t.a,Wr),Js.subVectors(t.b,Wr),Ks.subVectors(t.c,Wr),!Qc(pm,Zs,Js,Ks,fo)))return!1;rs.subVectors(Js,Zs),as.subVectors(Ks,Js),Ss.subVectors(Zs,Ks);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ss.z,Ss.y,rs.z,0,-rs.x,as.z,0,-as.x,Ss.z,0,-Ss.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ss.y,Ss.x,0];return Qc(e,Zs,Js,Ks,fo)?(po.crossVectors(rs,as),e=[po.x,po.y,po.z],Qc(e,Zs,Js,Ks,fo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new it,new it,new it,new it,new it,new it,new it,new it],hi=new it,uo=new Ci,Zs=new it,Js=new it,Ks=new it,rs=new it,as=new it,Ss=new it,Wr=new it,fo=new it,po=new it,Ts=new it,pm=[1,0,0,0,1,0,0,0,1];function Qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),h=e.dot(Ts),f=n.dot(Ts);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var dn=new it,mo=new Nt,mm=0,An=class extends ui{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$h(t,this.array)}};var xr=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ge=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},gm=new Ci,Xr=new it,th=new it,Pi=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(th)),this.expandByPoint(Xr.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_m=0,ti=new Ue,eh=new fn,Qs=new it,qn=new Ci,qr=new Ci,bi=new it,go=new it,_o=new it,We=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kp(t)?vr:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(go.addVectors(this.boundingBox.min,qn.min),_o.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(go),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ae('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ae("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(go.addVectors(qn.min,qr.min),_o.addVectors(qn.max,qr.max),qn.expandByPoint(go),qn.expandByPoint(_o)):(qn.expandByPoint(qr.min),qn.expandByPoint(qr.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)bi.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(t,h),bi.add(Qs)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ae('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ae("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new it,l[L]=new it;let f=new it,c=new it,u=new it,d=new Nt,p=new Nt,x=new Nt,m=new it,g=new it;function M(L,I,k){h[L]=h[I]=h[k]=1,f.fromBufferAttribute(n,L),c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,k),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,k),c.sub(f),u.sub(f),p.sub(d),x.sub(d);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(c).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(O),g.copy(u).multiplyScalar(p.x).addScaledVector(c,-x.x).multiplyScalar(O),o[L].add(m),o[I].add(m),o[k].add(m),l[L].add(g),l[I].add(g),l[k].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,I=w.length;L<I;++L){let k=w[L],O=k.start,T=k.count;for(let C=O,P=Math.min(t.count,O+T);C<P;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let A=new it,b=new it,y=new it,_=new it;function E(L){y.fromBufferAttribute(s,L),_.copy(y);let I=o[L];A.copy(I),A.sub(y.multiplyScalar(y.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),b.crossVectors(_,I);let O=b.dot(l[L])<0?-1:1;a.setXYZW(L,A.x,A.y,A.z,O)}for(let L=0,I=n.count;L<I;++L)h[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new it,r=new it,a=new it,o=new it,l=new it,h=new it,f=new it,c=new it;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),o.add(f),l.add(f),h.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(o,l){let h=o.array,f=o.itemSize,c=o.normalized,u=new h.constructor(l.length*f),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let g=0;g<f;g++)u[p++]=h[d++]}return new An(u,f,c)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let f=0,c=h.length;f<c;f++){let u=h[f],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let c=0,u=h.length;c<u;c++){let d=h[c];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],c=r[h];for(let u=0,d=c.length;u<d;u++)f.push(c[u].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ju(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ju(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bn=new it,yr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?lc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new An(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$h(t,this.data.array)}},nh=new it,xm=new it,vm=new pe,jn=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nh.subVectors(n,e).cross(xm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ym=0,Ii=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Rr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Eh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Li=class extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tr,jr=new it,er=new it,nr=new it,ir=new Nt,Yr=new Nt,rd=new Ue,xo=new it,$r=new it,vo=new it,Yu=new Nt,ih=new Nt,$u=new Nt,ji=class extends fn{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new We;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ha(e,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new yr(n,3,0,!1)),tr.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=tr,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ae('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),er.setFromMatrixScale(this.matrixWorld),rd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&er.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;yo(xo.set(-.5,-.5,0),nr,a,er,s,r),yo($r.set(.5,-.5,0),nr,a,er,s,r),yo(vo.set(.5,.5,0),nr,a,er,s,r),Yu.set(0,0),ih.set(1,0),$u.set(1,1);let o=t.ray.intersectTriangle(xo,$r,vo,!1,jr);if(o===null&&(yo($r.set(-.5,.5,0),nr,a,er,s,r),ih.set(0,1),o=t.ray.intersectTriangle(xo,vo,$r,!1,jr),o===null))return;let l=t.ray.origin.distanceTo(jr);l<t.near||l>t.far||e.push({distance:l,point:jr.clone(),uv:_r.getInterpolation(jr,xo,$r,vo,Yu,ih,$u,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yo(i,t,e,n,s,r){ir.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Yr.x=r*ir.x-s*ir.y,Yr.y=s*ir.x+r*ir.y):Yr.copy(ir),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(rd)}var Xi=new it,sh=new it,Mo=new it,bo=new it,Rs=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),bo.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=bo.dot(this.direction),l=-bo.dot(Mo),h=bo.lengthSq(),f=Math.abs(1-a*a),c,u,d,p;if(f>0)if(c=a*l-o,u=a*o-l,p=r*f,c>=0)if(u>=-p)if(u<=p){let x=1/f;c*=x,u*=x,d=c*(c+a*u+2*o)+u*(a*c+u+2*l)+h}else u=r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u=-r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;else u<=-p?(c=Math.max(0,-(-a*r+o)),u=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+u*(u+2*l)+h):u<=p?(c=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(c=Math.max(0,-(a*r+o)),u=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+u*(u+2*l)+h);else u=a>0?-r:r,c=Math.max(0,-(a*u+o)),d=-c*c+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(sh).addScaledVector(Mo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-u.z)*c,l=(t.max.z-u.z)*c):(o=(t.max.z-u.z)*c,l=(t.min.z-u.z)*c),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,c=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,w=n.z-a.z,A=Math.abs(l),b=Math.abs(h),y=Math.abs(f),_,E,L,I,k,O,T,C,P,G,N,F;if(A>=b&&A>=y?(L=l,O=c,P=p,F=g,l>=0?(_=h,E=f,I=u,k=d,T=x,C=m,G=M,N=w):(_=f,E=h,I=d,k=u,T=m,C=x,G=w,N=M)):b>=y?(L=h,O=u,P=x,F=M,h>=0?(_=f,E=l,I=d,k=c,T=m,C=p,G=w,N=g):(_=l,E=f,I=c,k=d,T=p,C=m,G=g,N=w)):(L=f,O=d,P=m,F=w,f>=0?(_=l,E=h,I=c,k=u,T=p,C=x,G=g,N=M):(_=h,E=l,I=u,k=c,T=x,C=p,G=M,N=g)),L===0)return null;let Y=_/L,Q=E/L,Z=1/L,nt=I-Y*O,_t=k-Q*O,at=T-Y*P,mt=C-Q*P,vt=G-Y*F,Tt=N-Q*F,Mt=vt*mt-Tt*at,Ut=nt*Tt-_t*vt,Jt=at*_t-mt*nt;if(s){if(Mt<0||Ut<0||Jt<0)return null}else if((Mt<0||Ut<0||Jt<0)&&(Mt>0||Ut>0||Jt>0))return null;let yt=Mt+Ut+Jt;if(yt===0)return null;let Kt=Z*(Mt*O+Ut*P+Jt*F);return(yt>0?Kt<0:Kt>0)?null:this.at(Kt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zu=new Ue,As=new Rs,So=new Pi,Ju=new it,To=new it,Ao=new it,wo=new it,Ku=new it,Qu=new it,tf=new it,Eo=new Nt,Ro=new Nt,Co=new Nt,rh=new qe,Po=new qe,ef=new it,Io=new it,oe=class extends fn{constructor(t=new We,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Po.setScalar(0);for(let h=0,f=a.length;h<f;h++){let c=l[h];c!==0&&(rh.fromBufferAttribute(a[h],e),o?Po.addScaledVector(rh,c):Po.addScaledVector(rh.sub(n),c))}n.add(Po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(So.containsPoint(As.origin)===!1&&(As.intersectSphere(So,Ju)===null||As.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),As.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let A=M,b=w;A<b;A+=3){let y=o.getX(A),_=o.getX(A+1),E=o.getX(A+2);s=Lo(this,g,t,n,h,f,c,y,_,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=o.getX(m),w=o.getX(m+1),A=o.getX(m+2);s=Lo(this,a,t,n,h,f,c,M,w,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],M=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let A=M,b=w;A<b;A+=3){let y=A,_=A+1,E=A+2;s=Lo(this,g,t,n,h,f,c,y,_,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let M=m,w=m+1,A=m+2;s=Lo(this,a,t,n,h,f,c,M,w,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Mm(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;Io.copy(o),Io.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Io);return h<e.near||h>e.far?null:{distance:h,point:Io.clone(),object:i}}function Lo(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,To),i.getVertexAttribute("position",l,Ao),i.getVertexAttribute("position",h,wo);let f=Mm(i,t,e,n,To,Ao,wo,ef);if(f){let c=new it;_r.getBarycoord(ef,To,Ao,wo,c),s&&(i.getVertexAttribute("uv",o,Eo),i.getVertexAttribute("uv",l,Ro),i.getVertexAttribute("uv",h,Co),f.uv=new Nt().addScaledVector(Eo,c.x).addScaledVector(Ro,c.y).addScaledVector(Co,c.z)),r&&(i.getVertexAttribute("uv1",o,Eo),i.getVertexAttribute("uv1",l,Ro),i.getVertexAttribute("uv1",h,Co),f.uv1=new Nt().addScaledVector(Eo,c.x).addScaledVector(Ro,c.y).addScaledVector(Co,c.z)),a&&(i.getVertexAttribute("normal",o,Ku),i.getVertexAttribute("normal",l,Qu),i.getVertexAttribute("normal",h,tf),f.normal=new it().addScaledVector(Ku,c.x).addScaledVector(Qu,c.y).addScaledVector(tf,c.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new it,materialIndex:0};_r.getNormal(To,Ao,wo,u.normal),f.face=u,f.barycoord=c}return f}var Cs=class extends wn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=cn,f=cn,c,u){super(null,a,o,l,h,f,s,r,c,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ls=class extends An{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new Ue,nf=new Ue,Do=[],sf=new Ci,bm=new Ue,Zr=new oe,Jr=new Pi,ni=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),sf.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,sr),Jr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),nf.multiplyMatrices(n,sr),Zr.matrixWorld=nf,Zr.raycast(t,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,Rl,En));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Pi,Sm=new Nt(.5,.5),No=new it,Di=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],f=r[4],c=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],M=r[12],w=r[13],A=r[14],b=r[15];if(s[0].setComponents(h-a,d-f,g-p,b-M).normalize(),s[1].setComponents(h+a,d+f,g+p,b+M).normalize(),s[2].setComponents(h+o,d+c,g+x,b+w).normalize(),s[3].setComponents(h-o,d-c,g-x,b-w).normalize(),n)s[4].setComponents(l,u,m,A).normalize(),s[5].setComponents(h-l,d-u,g-m,b-A).normalize();else if(s[4].setComponents(h-l,d-u,g-m,b-A).normalize(),e===ei)s[5].setComponents(h+l,d+u,g+m,b+A).normalize();else if(e===ur)s[5].setComponents(l,u,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=Sm.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new Ue,el=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ua=class extends wn{constructor(t=[],e=$i,n,s,r,a,o,l,h,f){super(t,e,n,s,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fi=class extends wn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends wn{constructor(t,e,n=pi,s,r,a,o=cn,l=cn,h,f=Ei,c=1){if(f!==Ei&&f!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:c};super(u,s,r,a,o,l,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends Yi{constructor(t,e=pi,n=$i,s,r,a=cn,o=cn,l,h=Ei){let f={width:t,height:t,depth:1},c=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ge=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],f=[],c=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(h,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(c,2));function p(x,m,g,M,w,A,b,y,_,E,L){let I=A/_,k=b/E,O=A/2,T=b/2,C=y/2,P=_+1,G=E+1,N=0,F=0,Y=new it;for(let Q=0;Q<G;Q++){let Z=Q*k-T;for(let nt=0;nt<P;nt++){let _t=nt*I-O;Y[x]=_t*M,Y[m]=Z*w,Y[g]=C,h.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=y>0?1:-1,f.push(Y.x,Y.y,Y.z),c.push(nt/_),c.push(1-Q/E),N+=1}}for(let Q=0;Q<E;Q++)for(let Z=0;Z<_;Z++){let nt=u+Z+P*Q,_t=u+Z+P*(Q+1),at=u+(Z+1)+P*(Q+1),mt=u+(Z+1)+P*Q;l.push(nt,_t,mt),l.push(_t,at,mt),F+=6}o.addGroup(d,F,L),d+=F,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pa=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new it,f=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let c=0,u=3;c<=e;c++,u+=3){let d=n+c/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],c=[],u=[],d=[],p=0,x=[],m=n/2,g=0;M(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(f),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function M(){let A=new it,b=new it,y=0,_=(e-t)/n;for(let E=0;E<=r;E++){let L=[],I=E/r,k=I*(e-t)+t;for(let O=0;O<=s;O++){let T=O/s,C=T*l+o,P=Math.sin(C),G=Math.cos(C);b.x=k*P,b.y=-I*n+m,b.z=k*G,c.push(b.x,b.y,b.z),A.set(P,_,G).normalize(),u.push(A.x,A.y,A.z),d.push(T,1-I),L.push(p++)}x.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let I=x[L][E],k=x[L+1][E],O=x[L+1][E+1],T=x[L][E+1];(t>0||L!==0)&&(f.push(I,k,T),y+=3),(e>0||L!==r-1)&&(f.push(k,O,T),y+=3)}h.addGroup(g,y,0),g+=y}function w(A){let b=p,y=new Nt,_=new it,E=0,L=A===!0?t:e,I=A===!0?1:-1;for(let O=1;O<=s;O++)c.push(0,m*I,0),u.push(0,I,0),d.push(.5,.5),p++;let k=p;for(let O=0;O<=s;O++){let C=O/s*l+o,P=Math.cos(C),G=Math.sin(C);_.x=L*G,_.y=m*I,_.z=L*P,c.push(_.x,_.y,_.z),u.push(0,I,0),y.x=P*.5+.5,y.y=G*.5*I+.5,d.push(y.x,y.y),p++}for(let O=0;O<s;O++){let T=b+O,C=k+O;A===!0?f.push(C,C+1,T):f.push(C+1,C,T),E+=3}h.addGroup(g,E,A===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Nt:new it);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new it,s=[],r=[],a=[],o=new it,l=new Ue;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new it)}r[0]=new it,a[0]=new it;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),c=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),c<=h&&(h=c,n.set(0,1,0)),u<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ye(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),c=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*c+this.aX,h=u*c+d*f+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends Mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,f,c){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+c)+(l-o)/c;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var af=new it,of=new it,ah=new Zh,oh=new Zh,lh=new Zh,il=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new it){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(of.subVectors(s[0],s[1]).add(s[0]),h=of);let c=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=af),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(c),d),x=Math.pow(c.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),ah.initNonuniformCatmullRom(h.x,c.x,u.x,f.x,p,x,m),oh.initNonuniformCatmullRom(h.y,c.y,u.y,f.y,p,x,m),lh.initNonuniformCatmullRom(h.z,c.z,u.z,f.z,p,x,m)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(h.x,c.x,u.x,f.x,this.tension),oh.initCatmullRom(h.y,c.y,u.y,f.y,this.tension),lh.initCatmullRom(h.z,c.z,u.z,f.z,this.tension));return n.set(ah.calc(l),oh.calc(l),lh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Tm(i,t){let e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function wm(i,t){return i*i*t}function ea(i,t,e,n){return Tm(i,t)+Am(i,e)+wm(i,n)}function Em(i,t){let e=1-i;return e*e*e*t}function Rm(i,t){let e=1-i;return 3*e*e*i*t}function Cm(i,t){return 3*(1-i)*i*i*t}function Pm(i,t){return i*i*i*t}function na(i,t,e,n,s){return Em(i,t)+Rm(i,e)+Cm(i,n)+Pm(i,s)}var ma=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends $n{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y),na(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends $n{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends $n{constructor(t=new it,e=new it){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends $n{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y),ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],c=s[a>s.length-3?s.length-1:a+2];return n.set(lf(o,l.x,h.x,f.x,c.x),lf(o,l.y,h.y,f.y,c.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:ma,CubicBezierCurve3:sl,EllipseCurve:Mr,LineCurve:ga,LineCurve3:rl,QuadraticBezierCurve:_a,QuadraticBezierCurve3:al,SplineCurve:xa}),ol=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ga(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ma(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new xa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new Mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let c=h.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},br=class extends va{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new va().fromJSON(s))}return this}};function Im(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ad(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(n&&(r=Fm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,c=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>c&&(c=p)}h=Math.max(f-o,c-l),h=h!==0?32767/h:0}return ya(r,a,e,o,l,h,0),a}function ad(i,t,e,n,s){let r;if(s===jm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hf(a/n|0,i[a],i[a+1],r);return r&&Sr(r,r.next)&&(ba(r),r=r.next),r}function Ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||ln(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ya(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Gm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Dm(i,n,s,r):Lm(i)){t.push(l.i,i.i,h.i),ba(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Nm(Ps(i),t),ya(i,t,e,n,s,r,2)):a===2&&Um(i,t,e,n,s,r):ya(Ps(i),t,e,n,s,r,1);break}}}function Lm(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,f=Math.min(s,r,a),c=Math.min(o,l,h),u=Math.max(s,r,a),d=Math.max(o,l,h),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=u&&p.y>=c&&p.y<=d&&Kr(s,o,r,l,a,h,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,f=s.y,c=r.y,u=a.y,d=Math.min(o,l,h),p=Math.min(f,c,u),x=Math.max(o,l,h),m=Math.max(f,c,u),g=ph(d,p,t,e,n),M=ph(x,m,t,e,n),w=i.prevZ,A=i.nextZ;for(;w&&w.z>=g&&A&&A.z<=M;){if(w.x>=d&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Kr(o,f,l,c,h,u,w.x,w.y)&&ln(w.prev,w,w.next)>=0||(w=w.prevZ,A.x>=d&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Kr(o,f,l,c,h,u,A.x,A.y)&&ln(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=x&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&Kr(o,f,l,c,h,u,w.x,w.y)&&ln(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;A&&A.z<=M;){if(A.x>=d&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==a&&Kr(o,f,l,c,h,u,A.x,A.y)&&ln(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Nm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Sr(n,s)&&ld(n,e,e.next,s)&&Ma(n,s)&&Ma(s,n)&&(t.push(n.i,e.i,s.i),ba(e),ba(e.next),e=i=s),e=e.next}while(e!==i);return Ps(e)}function Um(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Wm(a,o)){let l=cd(a,o);a=Ps(a,a.next),l=Ps(l,l.next),ya(a,t,e,n,s,r,0),ya(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=ad(i,o,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Hm(h))}s.sort(Om);for(let r=0;r<s.length;r++)e=Bm(s[r],e);return e}function Om(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bm(i,t){let e=zm(i,t);if(!e)return t;let n=cd(e,i);return Ps(n,n.next),Ps(e,e.next)}function zm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Sr(i,e))return e;do{if(Sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let c=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(c<=n&&c>r&&(r=c,a=e.x<e.next.x?e:e.next,c===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&od(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let c=Math.abs(s-e.y)/(n-e.x);Ma(e,i)&&(c<f||c===f&&(e.x>a.x||e.x===a.x&&km(a,e)))&&(a=e,f=c)}e=e.next}while(e!==o);return a}function km(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function Gm(i,t,e,n){let s=i;do s.z===0&&(s.z=ph(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vm(s)}function Vm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function ph(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function od(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Kr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&od(i,t,e,n,s,r,a,o)}function Wm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xm(i,t)&&(Ma(i,t)&&Ma(t,i)&&qm(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||Sr(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sr(i,t){return i.x===t.x&&i.y===t.y}function ld(i,t,e,n){let s=Fo(ln(i,t,e)),r=Fo(ln(i,t,n)),a=Fo(ln(e,n,i)),o=Fo(ln(e,n,t));return!!(s!==r&&a!==o||s===0&&Uo(i,e,t)||r===0&&Uo(i,n,t)||a===0&&Uo(e,i,n)||o===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fo(i){return i>0?1:i<0?-1:0}function Xm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ld(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ma(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function qm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function cd(i,t){let e=mh(i.i,i.x,i.y),n=mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hf(i,t,e,n){let s=mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var gh=class{static triangulate(t,e,n=2){return Im(t,e,n)}},cr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uf(t),ff(n,t);let a=t.length;e.forEach(uf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ff(n,e[l]);let o=gh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function uf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ff(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vn=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,f=l+1,c=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let M=g*u-a;for(let w=0;w<h;w++){let A=w*c-r;p.push(A,-M,0),x.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let w=M+h*g,A=M+h*(g+1),b=M+1+h*(g+1),y=M+1+h*g;d.push(w,A,y),d.push(A,b,y)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sa=class i extends We{constructor(t=new br([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(o,l,f),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(a,2));function h(f){let c=s.length/3,u=f.extractPoints(e),d=u.shape,p=u.holes;cr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let M=p[m];cr.isClockWise(M)===!0&&(p[m]=M.reverse())}let x=cr.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let M=p[m];d=d.concat(M)}for(let m=0,g=d.length;m<g;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let m=0,g=x.length;m<g;m++){let M=x[m],w=M[0]+c,A=M[1]+c,b=M[2]+c;n.push(w,A,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ym(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ym(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ta=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,f=[],c=new it,u=new it,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let M=[],w=g/n,A=a+w*o,b=t*Math.cos(A),y=Math.sqrt(t*t-b*b),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let L=E/e,I=s+L*r;c.x=-y*Math.cos(I),c.y=b,c.z=y*Math.sin(I),p.push(c.x,c.y,c.z),u.copy(c).normalize(),x.push(u.x,u.y,u.z),m.push(L+_,1-w),M.push(h++)}f.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let w=f[g][M+1],A=f[g][M],b=f[g+1][M],y=f[g+1][M+1];(g!==0||a>0)&&d.push(w,A,y),(g!==n-1||l<Math.PI)&&d.push(A,b,y)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Bs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Bs(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $m(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var hd={clone:Bs,merge:Nn},Zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zm,this.fragmentShader=Jm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=$m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new re().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Aa=class extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=t,o=2*e-n;break;case dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=t,l=2*n-e;break;case dh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-d)*m+(1.5+d)*x+.5*p,A=d*m-d*x;for(let b=0;b!==o;++b)r[b]=g*a[f+b]+M*a[h+b]+w*a[l+b]+A*a[c+b];return r}},fl=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=(n-e)/(s-e),c=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*c+a[l+u]*f;return r}},dl=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends cs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this.inTangents,c=this.outTangents;if(!f||!c){let p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[h+p],m=a[l+p],g=d*u+p*2,M=c[g],w=c[g+1],A=t*u+p*2,b=f[A],y=f[A+1],_=Qm(n,e,M,b,s);r[p]=ud(_,x,w,y,m)}return r}};function ud(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Km(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ud(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Km(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Go;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(mf(this.settings.inTangents,t),mf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ae("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ae("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ae("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ae("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vp(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){ae("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)l=!0;else{let c=o*n,u=c-n,d=c+n;for(let p=0;p!==n;++p){let x=e[c+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let c=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[c+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Jo;var hs=class extends Zn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ia;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="number";var _l=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)kn.slerpFlat(r,0,a,h-o,a,h,l);return r}},wa=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Zn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ia;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=h.length;c<u;c+=2){let d=h[c],p=h[c+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fd=new vl,yl=class{constructor(t){this.manager=t!==void 0?t:fd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends Tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ch=new Ue,gf=new it,_f=new it,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),_f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_f),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Bo=new it,zo=new kn,Si=new it,Ca=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,zo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Bo,zo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new it,xf=new Nt,vf=new Nt,Dn=class extends Ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,xf,vf),e.subVectors(vf,xf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _h=class extends Ra{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends Tr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ia=class extends Ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends Ra{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Da=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ar=-90,or=1,Ar=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new Dn(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new Dn(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new Dn(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new Dn(ar,or,t,e);l.layers=this.layers,this.add(l);let h=new Dn(ar,or,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,f]=this.children,c=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(c,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ml=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",t0=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",e0="[^"+Kh.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),i0=/(WCOD+)?/.source.replace("WCOD",e0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),a0=new RegExp("^"+n0+i0+s0+r0+"$"),o0=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"],vh=class{constructor(t,e,n){let s=n||en.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},en=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(t){let e=a0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(n)||ko.includes(e.objectIndex)||ko.includes(s)||ko.includes(r)){ae("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ae("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ae("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ae("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ae("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ae("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ae("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ae("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ae("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ae("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=vh;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $v=new Float32Array(1);var yf=new Ue,Na=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ae("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(t,e=!0,n=[]){return yh(t,this,n,e),n.sort(Mf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)yh(t[s],this,n,e);return n.sort(Mf),n}};function Mf(i,t){return i.distance-t.distance}function yh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)yh(r[a],t,e,!0)}}var wr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ru=class ru{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ru.prototype.isMatrix2=!0;var Mh=ru;var Ua=class extends ui{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function tu(i,t,e,n){let s=l0(n);switch(e){case kh:return i*t;case Rl:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case za:case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Ha:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wa:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l0(i){switch(i){case Hn:case Fh:return{byteLength:1,components:1};case Cr:case Oh:case mi:return{byteLength:2,components:1};case wl:case El:return{byteLength:2,components:4};case pi:case Al:case En:return{byteLength:4,components:1};case Bh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function d0(i){let t=new WeakMap;function e(l,h){let f=l.array,c=l.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,f,c),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,f){let c=h.array,u=h.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,c);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];i.bufferSubData(f,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let c=t.get(l);(!c||c.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,h),f.version=l.version}}return{get:r,remove:a,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,B0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p1=`uniform sampler2D t2D;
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform float backgroundBlurriness;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`#include <common>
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
}`,y1=`#if DEPTH_PACKING == 3200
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
}`,M1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,P1=`#define LAMBERT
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
}`,I1=`#define MATCAP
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
}`,L1=`#define MATCAP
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
}`,D1=`#define NORMAL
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
}`,N1=`#define NORMAL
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
}`,U1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,O1=`#define STANDARD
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
}`,B1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,k1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,W1=`uniform vec3 color;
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
}`,X1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:T0,beginnormal_vertex:A0,bsdfs:w0,iridescence_fragment:E0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:F0,common:O0,defaultnormal_vertex:B0,displacementmap_pars_vertex:z0,displacementmap_vertex:k0,emissivemap_fragment:G0,emissivemap_pars_fragment:V0,colorspace_fragment:H0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:j0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:rg,envmap_vertex:$0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:K0,fog_pars_fragment:Q0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:wg,morphcolor_vertex:Eg,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:Ig,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Kg,skinbase_vertex:Qg,skinning_pars_vertex:t1,skinning_vertex:e1,skinnormal_vertex:n1,specularmap_fragment:i1,specularmap_pars_fragment:s1,tonemapping_fragment:r1,tonemapping_pars_fragment:a1,transmission_fragment:o1,transmission_pars_fragment:l1,uv_pars_fragment:c1,uv_pars_vertex:h1,uv_vertex:u1,worldpos_vertex:f1,background_vert:d1,background_frag:p1,backgroundCube_vert:m1,backgroundCube_frag:g1,cube_vert:_1,cube_frag:x1,depth_vert:v1,depth_frag:y1,distance_vert:M1,distance_frag:b1,equirect_vert:S1,equirect_frag:T1,linedashed_vert:A1,linedashed_frag:w1,meshbasic_vert:E1,meshbasic_frag:R1,meshlambert_vert:C1,meshlambert_frag:P1,meshmatcap_vert:I1,meshmatcap_frag:L1,meshnormal_vert:D1,meshnormal_frag:N1,meshphong_vert:U1,meshphong_frag:F1,meshphysical_vert:O1,meshphysical_frag:B1,meshtoon_vert:z1,meshtoon_frag:k1,points_vert:G1,points_frag:V1,shadow_vert:H1,shadow_frag:W1,sprite_vert:X1,sprite_frag:q1},$a=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:Ls});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Ns&&(e.minFilter=zn),new Ar(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},uc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new oe(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fc(i,t,e){return new $a(i,{minFilter:Ns,generateMipmaps:t,type:mi,colorSpace:sa,depthBuffer:e})}function Lr(i,t,e){return new ii({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:mn,blending:Ls,depthTest:!1,depthWrite:!1})}function dd(i){return Lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(i){return Lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j1=256,md=256,Y1=512,lu=class{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qa(6/r),16),j1),o=Math.min(2*a,md),l=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=fc(a,!1,!1),n.texture.minFilter=zn);let c=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$1());let u=this._blurMaterial.uniforms;return u.envMap.value=c.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(c.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$i||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qa(s),md),Y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $1(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Oi={basic:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Nn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Nn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Nn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new re(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Nn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Nn([Ht.points,Ht.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Nn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Nn([Ht.common,Ht.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Nn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Nn([Ht.sprite,Ht.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Nn([Ht.common,Ht.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Nn([Ht.lights,Ht.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Oi.physical={uniforms:Nn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var cc={r:0,b:0,g:0},Z1=new Ue,Ud=new pe;Ud.set(-1,0,0,0,1,0,0,0,1);function J1(i,t,e,n,s,r){let a=new re(0),o=s===!0?0:1,l,h,f=null,c=0,u=null,d=new WeakMap,p=null;function x(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let _=y.mapping;(_===$i||_===ds||_===Oa||_===Ba)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(b):y=t.get(y)}return y}function m(b){let y=b.background,_=d.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(b,_));let E=b.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==E){let L=y.image;if(!(L&&(y.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new lu(i)),_.renderTarget=p.fromTexture(y,E,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function g(b){let y=!1,_=x(b);_===null?w(a,o):_&&_.isColor&&(w(_,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,y){let _=x(y);_&&_.isCubeTexture?(h===void 0&&(h=new oe(new Ge(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Bs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ud),h.material.toneMapped=Ee.getTransfer(_.colorSpace)!==ke,(f!==_||c!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,c=_.version,u=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new oe(new Vn(2,2),new ii({name:"BackgroundMaterial",uniforms:Bs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(_.colorSpace)!==ke,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||c!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,c=_.version,u=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function w(b,y){b.getRGB(cc,Jh(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,y,r)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,w(a,o)},render:g,addToRenderList:M,dispose:A}}function K1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(k,O,T,C,P){let G=!1,N=c(k,C,T,O);r!==N&&(r=N,h(r.object)),G=d(k,C,T,P),G&&p(k,C,T,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,A(k,O,T,C),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function h(k){return i.bindVertexArray(k)}function f(k){return i.deleteVertexArray(k)}function c(k,O,T,C){let P=C.wireframe===!0,G=n[O.id];G===void 0&&(G={},n[O.id]=G);let N=k.isInstancedMesh===!0?k.id:0,F=G[N];F===void 0&&(F={},G[N]=F);let Y=F[T.id];Y===void 0&&(Y={},F[T.id]=Y);let Q=Y[P];return Q===void 0&&(Q=u(l()),Y[P]=Q),Q}function u(k){let O=[],T=[],C=[];for(let P=0;P<e;P++)O[P]=0,T[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:T,attributeDivisors:C,object:k,attributes:{},index:null}}function d(k,O,T,C){let P=r.attributes,G=O.attributes,N=0,F=T.getAttributes();for(let Y in F)if(F[Y].location>=0){let Z=P[Y],nt=G[Y];if(nt===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(nt=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(nt=k.instanceColor)),Z===void 0||Z.attribute!==nt||nt&&Z.data!==nt.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function p(k,O,T,C){let P={},G=O.attributes,N=0,F=T.getAttributes();for(let Y in F)if(F[Y].location>=0){let Z=G[Y];Z===void 0&&(Y==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),Y==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor));let nt={};nt.attribute=Z,Z&&Z.data&&(nt.data=Z.data),P[Y]=nt,N++}r.attributes=P,r.attributesNum=N,r.index=C}function x(){let k=r.newAttributes;for(let O=0,T=k.length;O<T;O++)k[O]=0}function m(k){g(k,0)}function g(k,O){let T=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;T[k]=1,C[k]===0&&(i.enableVertexAttribArray(k),C[k]=1),P[k]!==O&&(i.vertexAttribDivisor(k,O),P[k]=O)}function M(){let k=r.newAttributes,O=r.enabledAttributes;for(let T=0,C=O.length;T<C;T++)O[T]!==k[T]&&(i.disableVertexAttribArray(T),O[T]=0)}function w(k,O,T,C,P,G,N){N===!0?i.vertexAttribIPointer(k,O,T,P,G):i.vertexAttribPointer(k,O,T,C,P,G)}function A(k,O,T,C){x();let P=C.attributes,G=T.getAttributes(),N=O.defaultAttributeValues;for(let F in G){let Y=G[F];if(Y.location>=0){let Q=P[F];if(Q===void 0&&(F==="instanceMatrix"&&k.instanceMatrix&&(Q=k.instanceMatrix),F==="instanceColor"&&k.instanceColor&&(Q=k.instanceColor)),Q!==void 0){let Z=Q.normalized,nt=Q.itemSize,_t=t.get(Q);if(_t===void 0)continue;let at=_t.buffer,mt=_t.type,vt=_t.bytesPerElement,Tt=mt===i.INT||mt===i.UNSIGNED_INT||Q.gpuType===Al;if(Q.isInterleavedBufferAttribute){let Mt=Q.data,Ut=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Jt=Q.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt,Mt.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let yt=0;yt<Y.locationSize;yt++)m(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let yt=0;yt<Y.locationSize;yt++)w(Y.location+yt,nt/Y.locationSize,mt,Z,Ut*vt,(Jt+nt/Y.locationSize*yt)*vt,Tt)}else{if(Q.isInstancedBufferAttribute){for(let Mt=0;Mt<Y.locationSize;Mt++)g(Y.location+Mt,Q.meshPerAttribute);k.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Mt=0;Mt<Y.locationSize;Mt++)m(Y.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Mt=0;Mt<Y.locationSize;Mt++)w(Y.location+Mt,nt/Y.locationSize,mt,Z,nt*vt,nt/Y.locationSize*Mt*vt,Tt)}}else if(N!==void 0){let Z=N[F];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(Y.location,Z);break;case 3:i.vertexAttrib3fv(Y.location,Z);break;case 4:i.vertexAttrib4fv(Y.location,Z);break;default:i.vertexAttrib1fv(Y.location,Z)}}}}M()}function b(){L();for(let k in n){let O=n[k];for(let T in O){let C=O[T];for(let P in C){let G=C[P];for(let N in G)f(G[N].object),delete G[N];delete C[P]}}delete n[k]}}function y(k){if(n[k.id]===void 0)return;let O=n[k.id];for(let T in O){let C=O[T];for(let P in C){let G=C[P];for(let N in G)f(G[N].object),delete G[N];delete C[P]}}delete n[k.id]}function _(k){for(let O in n){let T=n[O];for(let C in T){let P=T[C];if(P[k.id]===void 0)continue;let G=P[k.id];for(let N in G)f(G[N].object),delete G[N];delete P[k.id]}}}function E(k){for(let O in n){let T=n[O],C=k.isInstancedMesh===!0?k.id:0,P=T[C];if(P!==void 0){for(let G in P){let N=P[G];for(let F in N)f(N[F].object),delete N[F];delete P[G]}delete T[C],Object.keys(T).length===0&&delete n[O]}}}function L(){I(),a=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Q1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let d=0;d<f;d++)u+=h[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==En&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(ce("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:A,maxSamples:b,samples:y}}function e_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||n!==0||s;return s=u,n=c.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){e=f(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,x=c.clipIntersection,m=c.clipShadows,g=i.get(c);if(!s||p===null||p.length===0||r&&!m)r?f(null):h();else{let M=r?0:n,w=M*4,A=g.clippingState||null;l.value=A,A=f(p,u,w,d);for(let b=0;b!==w;++b)A[b]=e[b];g.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(c,u,d,p){let x=c!==null?c.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,A=d;w!==x;++w,A+=4)a.copy(c[w]).applyMatrix4(M,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var gd=256,n_=3,i_=20,Fd=256,Od=16,s_=3,r_=new it,a_=new re,Ir=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let c=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(a_));let m=new Ar(n,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=c,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gd,qa(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===ds?this._setSize(t.image.length===0?gd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fc(t,!1,!1),n=Math.log2(t)-n_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o_(),this._integrationMaterial=l_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Od);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o_(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fd}u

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
	`)}function l_(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function c_(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Oa||d===Ba)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new $a(p.height);return x.fromEquirectangularTexture(i,u),t.set(u,x),u.addEventListener("dispose",h),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Oa||d===Ba,x=d===$i||d===ds;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ir(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||x&&M&&l(M)?(n===null&&(n=new Ir(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,d){return d===Oa?u.mapping=$i:d===Ba&&(u.mapping=ds),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function u_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function f_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],i.ARRAY_BUFFER)}function c(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,w=m.count>=65535?vr:xr,A=new w(Math.ceil(M/3)*6,1),b=A.array;if(x!==null){let _=x.array;g=x.version;for(let E=0,L=0;E<M;E+=3){let I=_[E+0],k=_[E+1],O=_[E+2];b[L++]=I,b[L++]=k,b[L++]=k,b[L++]=O,b[L++]=O,b[L++]=I}}else{g=m.version;for(let _=0,E=0;_<M;_+=3){let L=_+0,I=_+1,k=_+2;b[E++]=L,b[E++]=I,b[E++]=I,b[E++]=k,b[E++]=k,b[E++]=L}}A.version=g;let y=r.get(p);y&&t.remove(y),r.set(p,A)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&c(p)}else c(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:h,update:f,getWireframeAttribute:u,dispose:d}}function d_(i,t,e){let n;function s(c){n=c}let r,a;function o(c){r=c.type,a=c.bytesPerElement}function l(c,u){i.drawElements(n,u,r,c*a),e.update(u,n,1)}function h(c,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,c*a,d),e.update(u,n,d))}function f(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,c,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function p_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ae("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m_(i,t,e){let n=new WeakMap,s=new qe;function r(a,o,l){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==c){let L=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let A=o.attributes.position.count*w,b=1;A>t.maxTextureSize&&(b=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let y=new Float32Array(A*b*4*c),_=new la(y,A,b,c);_.type=En,_.needsUpdate=!0;let E=w*4;for(let I=0;I<c;I++){let k=m[I],O=g[I],T=M[I],C=A*b*4*I;for(let P=0;P<k.count;P++){let G=P*E;d===!0&&(s.fromBufferAttribute(k,P),y[C+G+0]=s.x,y[C+G+1]=s.y,y[C+G+2]=s.z,y[C+G+3]=0),p===!0&&(s.fromBufferAttribute(O,P),y[C+G+4]=s.x,y[C+G+5]=s.y,y[C+G+6]=s.z,y[C+G+7]=0),x===!0&&(s.fromBufferAttribute(T,P),y[C+G+8]=s.x,y[C+G+9]=s.y,y[C+G+10]=s.z,y[C+G+11]=T.itemSize===4?s.w:1)}}u={count:c,texture:_,size:new Nt(A,b)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function g_(i,t,e,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,c=h.geometry,u=t.get(h,c);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var __={[Rh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Ph]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Fa]:"NEUTRAL_TONE_MAPPING",[Lh]:"CUSTOM_TONE_MAPPING"};function x_(i,t,e,n,s,r){let a=new Yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,f=new We;f.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ge([0,2,0,0,2,0],2));let c=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(f,c),d=new Ia(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,M=null,w=[],A=!1,b=performance.now();this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let E=0;E<w.length;E++){let L=w[E];L.setSize&&L.setSize(y,_)}},this.setEffects=function(y){w=y,A=w.length>0&&w[0].isRenderPass===!0;let _=a.width,E=a.height;w.length>0&&o===null&&(o=new Yn(_,E,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(_,E,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(I=>I.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Yi(_,E),r===!0&&(h.format=Ui,h.type=Us)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let I=0;I<w.length;I++){let k=w[I];k.setSize&&k.setSize(_,E),L&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(y,_){if(m||y.toneMapping===Ni&&w.length===0)return!1;if(M=_,_!==null){let E=_.width,L=_.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return A===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=g,m=!0;let _=performance.now(),E=(_-b)/1e3;b=_;let L=a,I=o;for(let k=0;k<w.length;k++){let O=w[k];O.enabled!==!1&&(O.render(y,I,L,E),O.needsSwap!==!1&&(L=I,I=I===o?l:o))}if(p!==y.outputColorSpace||x!==y.toneMapping){p=y.outputColorSpace,x=y.toneMapping,c.defines={},Ee.getTransfer(p)===ke&&(c.defines.SRGB_TRANSFER="");let k=__[x];k&&(c.defines[k]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,y.setRenderTarget(M),y.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),c.dispose()}}var Bd=new wn,zd=new Yi(1,1),kd=new fa(1),Gd=new la,Vd=new tl,Hd=new ua,_d=[],xd=[],vd=new Float32Array(16),yd=new Float32Array(9),Md=new Float32Array(4);function Dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function S_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Md.set(n),i.uniformMatrix2fv(this.addr,!1,Md),_n(e,n)}}function T_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;yd.set(n),i.uniformMatrix3fv(this.addr,!1,yd),_n(e,n)}}function A_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;vd.set(n),i.uniformMatrix4fv(this.addr,!1,vd),_n(e,n)}}function w_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function C_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function mc(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function N_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mc(zd):r=Bd,e.setTexture2D(t||r,s)}function U_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vd,s)}function F_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mc(kd):r=Hd,e.setTextureCube(t||r,s)}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gd,s)}function B_(i){switch(i){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return b_;case 35674:return S_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return w_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(i,t){i.uniform1fv(this.addr,t)}function k_(i,t){let e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function G_(i,t){let e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function V_(i,t){let e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function H_(i,t){let e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W_(i,t){let e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X_(i,t){let e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q_(i,t){i.uniform1iv(this.addr,t)}function j_(i,t){i.uniform2iv(this.addr,t)}function Y_(i,t){i.uniform3iv(this.addr,t)}function $_(i,t){i.uniform4iv(this.addr,t)}function Z_(i,t){i.uniform1uiv(this.addr,t)}function J_(i,t){i.uniform2uiv(this.addr,t)}function K_(i,t){i.uniform3uiv(this.addr,t)}function Q_(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(zd):a=Bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ex(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vd,r[a])}function nx(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(kd):a=Hd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ix(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gd,r[a])}function sx(i){switch(i){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return j_;case 35668:case 35672:return Y_;case 35669:case 35673:return $_;case 5125:return Z_;case 36294:return J_;case 36295:return K_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},uu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function bd(i,t){i.seq.push(t),i.map[t.id]=t}function rx(i,t,e){let n=i.name,s=n.length;for(au.lastIndex=0;;){let r=au.exec(n),a=au.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){bd(e,h===void 0?new cu(o,i,t):new hu(o,i,t));break}else{let c=e.map[o];c===void 0&&(c=new uu(o),bd(e,c)),e=c}}}var Pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);rx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ax=37297,ox=0;function lx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Td=new pe;function cx(i){Ee._getMatrix(Td,Ee.workingColorSpace,i);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ad(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+lx(i.getShaderSource(t),o)}else return r}function hx(i,t){let e=cx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[Rh]:"Linear",[Ch]:"Reinhard",[Ph]:"Cineon",[Ih]:"ACESFilmic",[Dh]:"AgX",[Fa]:"Neutral",[Lh]:"Custom"};function fx(i,t){let e=ux[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new it;function dx(){Ee.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function mx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ya(i){return i!==""}function wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ed(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(_x,xx)}function xx(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(vx,yx)}function yx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[Is]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function bx(i){return Mx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sx={[ds]:"ENVMAP_MODE_REFRACTION"};function Tx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ax={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[Wf]:"ENVMAP_BLENDING_ADD"};function wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[i.combine]||"ENVMAP_BLENDING_NONE"}function Ex(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=bx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Tx(e),c=wx(e),u=px(e),d=mx(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ya).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(x=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[Cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ni?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=fu(a),a=wd(a,e),a=Ed(a,e),o=fu(o),o=wd(o,e),o=Ed(o,e),a=Rd(a),o=Rd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+x+a,w=g+m+o,A=Sd(s,s.VERTEX_SHADER,M),b=Sd(s,s.FRAGMENT_SHADER,w);s.attachShader(p,A),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(A)||"",T=s.getShaderInfoLog(b)||"",C=k.trim(),P=O.trim(),G=T.trim(),N=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,A,b);else{let Y=Ad(s,A,"vertex"),Q=Ad(s,b,"fragment");ae("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+Y+`
`+Q)}else C!==""?ce("WebGLProgram: Program Info Log:",C):(P===""||G==="")&&(F=!1);F&&(I.diagnostics={runnable:N,programLog:C,vertexShader:{log:P,prefix:x},fragmentShader:{log:G,prefix:m}})}s.deleteShader(A),s.deleteShader(b),_=new Pr(s,p),E=gx(s,p)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,ax)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=A,this.fragmentShader=b,this}var Rx=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pu(t),e.set(t,n)),n}},pu=class{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}};function Cx(i){return i===ps||i===Ha||i===Wa}function Px(i,t,e,n,s,r){let a=new mr,o=new du,l=new Set,h=[],f=new Map,c=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,E,L,I,k,O){let T=I.fog,C=k.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||P,G),F=u[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&ce("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Z=Q!==void 0?Q.length:0,nt=0;C.morphAttributes.position!==void 0&&(nt=1),C.morphAttributes.normal!==void 0&&(nt=2),C.morphAttributes.color!==void 0&&(nt=3);let _t,at,mt,vt;if(F){let ht=Oi[F];_t=ht.vertexShader,at=ht.fragmentShader}else{_t=_.vertexShader,at=_.fragmentShader;let ht=o.getVertexShaderStage(_),gt=o.getFragmentShaderStage(_);o.update(_,ht,gt),mt=ht.id,vt=gt.id}let Tt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Ut=k.isInstancedMesh===!0,Jt=k.isBatchedMesh===!0,yt=!!_.map,Kt=!!_.matcap,ee=!!N,Pt=ee&&N.isPMREMTexture===!0,jt=!!_.aoMap,te=!!_.lightMap,Ae=!!_.bumpMap&&_.wireframe===!1,qt=!!_.normalMap,He=!!_.displacementMap,ne=!!_.emissiveMap,Qe=!!_.metalnessMap,De=!!_.roughnessMap,sn=_.anisotropy>0,st=_.clearcoat>0,be=_.diffuseRoughness>0,_e=_.dispersion>0,le=_.retroreflectivity>0,U=_.iridescence>0,B=_.sheen>0,J=_.transmission>0,W=sn&&!!_.anisotropyMap,S=st&&!!_.clearcoatMap,v=st&&!!_.clearcoatNormalMap,D=st&&!!_.clearcoatRoughnessMap,V=be&&!!_.diffuseRoughnessMap,z=U&&!!_.iridescenceMap,X=U&&!!_.iridescenceThicknessMap,et=B&&!!_.sheenColorMap,tt=B&&!!_.sheenRoughnessMap,rt=!!_.specularMap,pt=!!_.specularColorMap,St=!!_.specularIntensityMap,H=J&&!!_.transmissionMap,dt=J&&!!_.thicknessMap,wt=!!_.gradientMap,Ct=!!_.alphaMap,Bt=_.alphaTest>0,Ft=!!_.alphaHash,ie=!!_.extensions,Rt=Ni;_.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let j=Pt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,K={shaderID:F,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:at,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Jt,batchingColor:Jt&&k._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&k.instanceColor!==null,instancingMorph:Ut&&k.morphTexture!==null,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:yt,matcap:Kt,envMap:ee,envMapMode:ee&&N.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?j.length-1:null,envMapSize:Pt?j[0].width:null,aoMap:jt,lightMap:te,bumpMap:Ae,normalMap:qt,displacementMap:He,emissiveMap:ne,normalMapObjectSpace:qt&&_.normalMapType===jf,normalMapTangentSpace:qt&&_.normalMapType===Xa,packedNormalMap:qt&&_.normalMapType===Xa&&Cx(_.normalMap.format),metalnessMap:Qe,roughnessMap:De,anisotropy:sn,anisotropyMap:W,clearcoat:st,clearcoatMap:S,clearcoatNormalMap:v,clearcoatRoughnessMap:D,diffuseRoughness:be,diffuseRoughnessMap:V,dispersion:_e,retroreflection:le,iridescence:U,iridescenceMap:z,iridescenceThicknessMap:X,sheen:B,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:rt,specularColorMap:pt,specularIntensityMap:St,transmission:J,transmissionMap:H,thicknessMap:dt,gradientMap:wt,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Bt,alphaHash:Ft,combine:_.combine,mapUv:yt&&d(_.map.channel),aoMapUv:jt&&d(_.aoMap.channel),lightMapUv:te&&d(_.lightMap.channel),bumpMapUv:Ae&&d(_.bumpMap.channel),normalMapUv:qt&&d(_.normalMap.channel),displacementMapUv:He&&d(_.displacementMap.channel),emissiveMapUv:ne&&d(_.emissiveMap.channel),metalnessMapUv:Qe&&d(_.metalnessMap.channel),roughnessMapUv:De&&d(_.roughnessMap.channel),anisotropyMapUv:W&&d(_.anisotropyMap.channel),clearcoatMapUv:S&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:z&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:X&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:et&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(_.sheenRoughnessMap.channel),specularMapUv:rt&&d(_.specularMap.channel),specularColorMapUv:pt&&d(_.specularColorMap.channel),specularIntensityMapUv:St&&d(_.specularIntensityMap.channel),transmissionMapUv:H&&d(_.transmissionMap.channel),thicknessMapUv:dt&&d(_.thicknessMap.channel),alphaMapUv:Ct&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(qt||sn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!C.attributes.uv&&(yt||Ct),fog:!!T,useFog:_.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:nt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ht=>ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:yt&&_.map.isVideoTexture===!0&&Ee.getTransfer(_.map.colorSpace)===ke,decodeVideoTextureEmissive:ne&&_.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(_.emissiveMap.colorSpace)===ke,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ie&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&_.extensions.multiDraw===!0||Jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K}function x(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(m(E,_),g(E,_)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function M(_){let E=u[_.type],L;if(E){let I=Oi[E];L=hd.clone(I.uniforms)}else L=_.uniforms;return L}function w(_,E){let L=f.get(E);return L!==void 0?++L.usedTimes:(L=new Ex(i,E,_,s),h.push(L),f.set(E,L)),L}function A(_){if(--_.usedTimes===0){let E=h.indexOf(_);h[E]=h[h.length-1],h.pop(),f.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:b,programs:h,dispose:y}}function Ix(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,d,p,x,m,g,M){M.reversedDepth===!0&&(m=-m);let w=o(u,d,p,x,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function h(u,d,p,x,m,g){let M=o(u,d,p,x,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function f(u,d){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(d||Pd),s.length>1&&s.sort(d||Pd)}function c(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:c,sort:f}}function Dx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Id,i.set(n,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new re};break;case"SpotLight":e={position:new it,direction:new it,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Fx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){let t=new Nx,e=Ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new it,r=new Ue,a=new Ue;function o(h){let f=0,c=0,u=0,d=0,p=0,x=0,m=0,g=0,M=0,w=0,A=0,b=0,y=0,_=0,E=0,L=0;h.sort(Ox);for(let k=0,O=h.length;k<O;k++){let T=h[k],C=T.color,P=T.intensity,G=T.distance,N=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===ps?N=T.shadow.map.texture:N=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)f+=C.r*P,c+=C.g*P,u+=C.b*P;else if(T.isSunLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Y=T.shadow,Q=e.get(T);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=N;let Z=Y.getViewportCount();for(let nt=0;nt<Z;nt++)n.sunShadowMatrix[x+nt]=Y.getMatrix(nt),n.sunShadowCascade[x+nt]=Y._cascadeData[nt];x+=Z,p++}n.sun[d]=F,d++}else if(T.isDirectionalLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Y=T.shadow,Q=e.get(T);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=T.shadow.matrix,b++}n.directional[m]=F,m++}else if(T.isSpotLight){let F=t.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(C).multiplyScalar(P),F.distance=G,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[M]=F;let Y=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,Y.updateMatrices(T),T.castShadow&&L++),n.spotLightMatrix[M]=Y.matrix,T.castShadow){let Q=e.get(T);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=N,_++}M++}else if(T.isRectAreaLight){let F=t.get(T);F.color.copy(C).multiplyScalar(P),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[w]=F,w++}else if(T.isPointLight){let F=t.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){let Y=T.shadow,Q=e.get(T);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=F,g++}else if(T.isHemisphereLight){let F=t.get(T);F.skyColor.copy(T.color).multiplyScalar(P),F.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[A]=F,A++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=c,n.ambient[2]=u;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==M||I.rectAreaLength!==w||I.hemiLength!==A||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=A,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,I.sunLength=d,I.directionalLength=m,I.pointLength=g,I.spotLength=M,I.rectAreaLength=w,I.hemiLength=A,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=E,n.version=Fx++)}function l(h,f){let c=0,u=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let M=0,w=h.length;M<w;M++){let A=h[M];if(A.isSunLight){let b=n.sun[c];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(g),c++}else if(A.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(A.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(A.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(g),d++}else if(A.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ld(i){let t=new Bx(i),e=[],n=[],s=[];function r(c){f.camera=c,e.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):e.push(c)}function o(c){n.push(c)}function l(){t.setup(e),s.sort((c,u)=>c.priority-u.priority||c.id-u.id)}function h(c){t.setupView(e,c)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function zx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ld(i),t.set(s,[o])):r>=a.length?(o=new Ld(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],Hx=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Dd=new Ue,ja=new it,ou=new it;function Wx(i,t,e){let n=new Di,s=new Nt,r=new Nt,a=new qe,o=new cl,l=new hl,h={},f=e.maxTextureSize,c={[fs]:mn,[mn]:fs,[Ze]:Ze},u=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:kx,fragmentShader:Gx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let g=this.type;this.render=function(y,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Tf&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ls),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let T=g!==this.type;T&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=y.length;C<P;C++){let G=y[C],N=G.shadow;if(N===void 0){ce("WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let F=N.getFrameExtents();s.multiply(F),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/F.x),s.x=r.x*F.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/F.y),s.y=r.y*F.y,N.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=Y,N.map===null||T===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Er){if(G.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Yn(s.x,s.y,{format:ps,type:mi,minFilter:zn,magFilter:zn,generateMipmaps:!1}),N.map.texture.name=G.name+".shadowMap",N.map.depthTexture=new Yi(s.x,s.y,En),N.map.depthTexture.name=G.name+".shadowMapDepth",N.map.depthTexture.format=Ei,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=cn,N.map.depthTexture.magFilter=cn}else G.isPointLight?(N.map=new $a(s.x),N.map.depthTexture=new fa(s.x,pi)):(N.map=new Yn(s.x,s.y),N.map.depthTexture=new Yi(s.x,s.y,pi)),N.map.depthTexture.name=G.name+".shadowMap",N.map.depthTexture.format=Ei,this.type===Is?(N.map.depthTexture.compareFunction=Y?Hh:Vh,N.map.depthTexture.minFilter=zn,N.map.depthTexture.magFilter=zn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=cn,N.map.depthTexture.magFilter=cn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Q=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();G.isPointLight!==!0&&N.updateMatrices(G,E);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let nt=0;nt<Q;nt++){let _t=N.getCamera(nt);if(G.isPointLight){let at=N.camera,mt=N.matrix,vt=G.distance||at.far;vt!==at.far&&(at.far=vt,at.updateProjectionMatrix()),ja.setFromMatrixPosition(G.matrixWorld),at.position.copy(ja),ou.copy(at.position),ou.add(Vx[nt]),at.up.copy(Hx[nt]),at.lookAt(ou),at.updateMatrixWorld(),mt.makeTranslation(-ja.x,-ja.y,-ja.z),Dd.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Dd,at.coordinateSystem,at.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,nt),i.clear();else{nt===0&&(i.setRenderTarget(N.map),i.clear());let at=N.getViewport(nt);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),O.viewport(a)}n=N.getFrustum(nt),A(_,E,_t,G,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Er&&M(N,E),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,I,k)};function M(y,_){let E=t.update(x);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new Yn(s.x,s.y,{format:ps,type:mi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,E,u,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,E,d,x,null)}function w(y,_,E,L){let I=null,k=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(k!==void 0)I=k;else if(I=E.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=I.uuid,T=_.uuid,C=h[O];C===void 0&&(C={},h[O]=C);let P=C[T];P===void 0&&(P=I.clone(),C[T]=P,_.addEventListener("dispose",b)),I=P}if(I.visible=_.visible,I.wireframe=_.wireframe,L===Er?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:c[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=i.properties.get(I);O.light=E}return I}function A(y,_,E,L,I,k){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&k===Er)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let C=t.update(y),P=y.material;if(Array.isArray(P)){let G=C.groups;for(let N=0,F=G.length;N<F;N++){let Y=G[N],Q=P[Y.materialIndex];if(Q&&Q.visible){let Z=w(y,Q,L,k);y.onBeforeShadow(i,y,_,E,C,Z,Y),i.renderBufferDirect(E,null,C,Z,y,Y),y.onAfterShadow(i,y,_,E,C,Z,Y)}}}else if(P.visible){let G=w(y,P,L,k);y.onBeforeShadow(i,y,_,E,C,G,null),i.renderBufferDirect(E,null,C,G,y,null),y.onAfterShadow(i,y,_,E,C,G,null)}}let T=y.children;for(let C=0,P=T.length;C<P;C++)A(T[C],_,E,L,I,k)}function b(y){y.target.removeEventListener("dispose",b);for(let E in h){let L=h[E],I=y.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function Xx(i,t){function e(){let H=!1,dt=new qe,wt=null,Ct=new qe(0,0,0,0);return{setMask:function(Bt){wt!==Bt&&!H&&(i.colorMask(Bt,Bt,Bt,Bt),wt=Bt)},setLocked:function(Bt){H=Bt},setClear:function(Bt,Ft,ie,Rt,j){j===!0&&(Bt*=Rt,Ft*=Rt,ie*=Rt),dt.set(Bt,Ft,ie,Rt),Ct.equals(dt)===!1&&(i.clearColor(Bt,Ft,ie,Rt),Ct.copy(dt))},reset:function(){H=!1,wt=null,Ct.set(-1,0,0,0)}}}function n(){let H=!1,dt=!1,wt=null,Ct=null,Bt=null;return{setReversed:function(Ft){if(dt!==Ft){let ie=t.get("EXT_clip_control");Ft?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),dt=Ft;let Rt=Bt;Bt=null,this.setClear(Rt)}},getReversed:function(){return dt},setTest:function(Ft){Ft?Mt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Ft){wt!==Ft&&!H&&(i.depthMask(Ft),wt=Ft)},setFunc:function(Ft){if(dt&&(Ft=id[Ft]),Ct!==Ft){switch(Ft){case Ho:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case hr:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Ft}},setLocked:function(Ft){H=Ft},setClear:function(Ft){Bt!==Ft&&(Bt=Ft,dt&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){H=!1,wt=null,Ct=null,Bt=null,dt=!1}}}function s(){let H=!1,dt=null,wt=null,Ct=null,Bt=null,Ft=null,ie=null,Rt=null,j=null;return{setTest:function(K){H||(K?Mt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(K){dt!==K&&!H&&(i.stencilMask(K),dt=K)},setFunc:function(K,ht,gt){(wt!==K||Ct!==ht||Bt!==gt)&&(i.stencilFunc(K,ht,gt),wt=K,Ct=ht,Bt=gt)},setOp:function(K,ht,gt){(Ft!==K||ie!==ht||Rt!==gt)&&(i.stencilOp(K,ht,gt),Ft=K,ie=ht,Rt=gt)},setLocked:function(K){H=K},setClear:function(K){j!==K&&(i.clearStencil(K),j=K)},reset:function(){H=!1,dt=null,wt=null,Ct=null,Bt=null,Ft=null,ie=null,Rt=null,j=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,f={},c={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,w=null,A=null,b=null,y=null,_=null,E=new re(0,0,0),L=0,I=!1,k=null,O=null,T=null,C=null,P=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,F=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Y)[1]),N=F>=1):Y.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),N=F>=2);let Q=null,Z={},nt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),at=new qe().fromArray(nt),mt=new qe().fromArray(_t);function vt(H,dt,wt,Ct){let Bt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(H,Ft),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<wt;ie++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(dt+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ft}let Tt={};Tt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(hr),qt(!1),He(bh),Mt(i.CULL_FACE),te(Ls);function Mt(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function Ut(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function Jt(H,dt){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===dt&&u[i.READ_FRAMEBUFFER]===dt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,dt),u[i.DRAW_FRAMEBUFFER]=dt,u[i.READ_FRAMEBUFFER]=dt,!0):u[H]===dt?!1:(i.bindFramebuffer(H,dt),u[H]=dt,!0)}function yt(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function Kt(H,dt){let wt=p,Ct=!1;if(H){wt=d.get(dt),wt===void 0&&(wt=[],d.set(dt,wt));let Bt=H.textures;if(wt.length!==Bt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ie=Bt.length;Ft<ie;Ft++)wt[Ft]=i.COLOR_ATTACHMENT0+Ft;wt.length=Bt.length,Ct=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(wt)}function ee(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let Pt={[Ds]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};Pt[Rf]=i.MIN,Pt[Cf]=i.MAX;let jt={[Pf]:i.ZERO,[If]:i.ONE,[Lf]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[Bf]:i.SRC_ALPHA_SATURATE,[Ff]:i.DST_COLOR,[Nf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Uf]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Vf]:i.ONE_MINUS_CONSTANT_ALPHA};function te(H,dt,wt,Ct,Bt,Ft,ie,Rt,j,K){if(H===Ls){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),H!==Af){if(H!==g||K!==I){if((M!==Ds||b!==Ds)&&(i.blendEquation(i.FUNC_ADD),M=Ds,b=Ds),K)switch(H){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ae("WebGLState: Invalid blending: ",H);break}else switch(H){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:ae("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:ae("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ae("WebGLState: Invalid blending: ",H);break}w=null,A=null,y=null,_=null,E.set(0,0,0),L=0,g=H,I=K}return}Bt=Bt||dt,Ft=Ft||wt,ie=ie||Ct,(dt!==M||Bt!==b)&&(i.blendEquationSeparate(Pt[dt],Pt[Bt]),M=dt,b=Bt),(wt!==w||Ct!==A||Ft!==y||ie!==_)&&(i.blendFuncSeparate(jt[wt],jt[Ct],jt[Ft],jt[ie]),w=wt,A=Ct,y=Ft,_=ie),(Rt.equals(E)===!1||j!==L)&&(i.blendColor(Rt.r,Rt.g,Rt.b,j),E.copy(Rt),L=j),g=H,I=!1}function Ae(H,dt){H.side===Ze?Ut(i.CULL_FACE):Mt(i.CULL_FACE);let wt=H.side===mn;dt&&(wt=!wt),qt(wt),H.blending===Rr&&H.transparent===!1?te(Ls):te(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ct=H.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Qe(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(H){k!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),k=H)}function He(H){H!==bf?(Mt(i.CULL_FACE),H!==O&&(H===bh?i.cullFace(i.BACK):H===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),O=H}function ne(H){H!==T&&(N&&i.lineWidth(H),T=H)}function Qe(H,dt,wt){H?(Mt(i.POLYGON_OFFSET_FILL),(C!==dt||P!==wt)&&(C=dt,P=wt,a.getReversed()&&(dt=-dt,wt=-wt),i.polygonOffset(dt,wt))):Ut(i.POLYGON_OFFSET_FILL)}function De(H){H?Mt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function sn(H){H===void 0&&(H=i.TEXTURE0+G-1),Q!==H&&(i.activeTexture(H),Q=H)}function st(H,dt,wt){wt===void 0&&(Q===null?wt=i.TEXTURE0+G-1:wt=Q);let Ct=Z[wt];Ct===void 0&&(Ct={type:void 0,texture:void 0},Z[wt]=Ct),(Ct.type!==H||Ct.texture!==dt)&&(Q!==wt&&(i.activeTexture(wt),Q=wt),i.bindTexture(H,dt||Tt[H]),Ct.type=H,Ct.texture=dt)}function be(){let H=Z[Q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(H){ae("WebGLState:",H)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(H){ae("WebGLState:",H)}}function U(){try{i.texSubImage2D(...arguments)}catch(H){ae("WebGLState:",H)}}function B(){try{i.texSubImage3D(...arguments)}catch(H){ae("WebGLState:",H)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ae("WebGLState:",H)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ae("WebGLState:",H)}}function S(){try{i.texStorage2D(...arguments)}catch(H){ae("WebGLState:",H)}}function v(){try{i.texStorage3D(...arguments)}catch(H){ae("WebGLState:",H)}}function D(){try{i.texImage2D(...arguments)}catch(H){ae("WebGLState:",H)}}function V(){try{i.texImage3D(...arguments)}catch(H){ae("WebGLState:",H)}}function z(H){return c[H]!==void 0?c[H]:i.getParameter(H)}function X(H,dt){c[H]!==dt&&(i.pixelStorei(H,dt),c[H]=dt)}function et(H){at.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),at.copy(H))}function tt(H){mt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),mt.copy(H))}function rt(H,dt){let wt=h.get(dt);wt===void 0&&(wt=new WeakMap,h.set(dt,wt));let Ct=wt.get(H);Ct===void 0&&(Ct=i.getUniformBlockIndex(dt,H.name),i.uniformBlockBinding(dt,Ct,Ct),wt.set(H,Ct))}function pt(H,dt,wt){let Bt=h.get(dt).get(H);l[Bt]!==wt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,wt),l[Bt]=wt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},c={},Q=null,Z={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,M=null,w=null,A=null,b=null,y=null,_=null,E=new re(0,0,0),L=0,I=!1,k=null,O=null,T=null,C=null,P=null,at.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Ut,bindFramebuffer:Jt,getBoundFramebuffer:yt,drawBuffers:Kt,useProgram:ee,setBlending:te,setMaterial:Ae,setFlipSided:qt,setCullFace:He,setLineWidth:ne,setPolygonOffset:Qe,setScissorTest:De,activeTexture:sn,bindTexture:st,unbindTexture:be,compressedTexImage2D:_e,compressedTexImage3D:le,texImage2D:D,texImage3D:V,pixelStorei:X,getParameter:z,updateUBOMapping:rt,uniformBlockBinding:pt,texStorage2D:S,texStorage3D:v,texSubImage2D:U,texSubImage3D:B,compressedTexSubImage2D:J,compressedTexSubImage3D:W,scissor:et,viewport:tt,reset:St}}function qx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,f=new WeakMap,c=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(S=>p.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return m?new OffscreenCanvas(S,v):aa("canvas")}function M(S,v,D){let V=1,z=W(S);if((z.width>D||z.height>D)&&(V=D/Math.max(z.width,z.height)),V<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let X=Math.floor(V*z.width),et=Math.floor(V*z.height);u===void 0&&(u=g(X,et));let tt=v?g(X,et):u;return tt.width=X,tt.height=et,tt.getContext("2d").drawImage(S,0,0,X,et),ce("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+X+"x"+et+")."),tt}else return"data"in S&&ce("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),S;return S}function w(S){return S.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function A(S){i.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,v,D,V,z,X=!1){if(S!==null){if(i[S]!==void 0)return i[S];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let et;V&&(et=t.get("EXT_texture_norm16"),et||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=v;if(v===i.RED&&(D===i.FLOAT&&(tt=i.R32F),D===i.HALF_FLOAT&&(tt=i.R16F),D===i.UNSIGNED_BYTE&&(tt=i.R8),D===i.UNSIGNED_SHORT&&et&&(tt=et.R16_EXT),D===i.SHORT&&et&&(tt=et.R16_SNORM_EXT)),v===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(tt=i.R8UI),D===i.UNSIGNED_SHORT&&(tt=i.R16UI),D===i.UNSIGNED_INT&&(tt=i.R32UI),D===i.BYTE&&(tt=i.R8I),D===i.SHORT&&(tt=i.R16I),D===i.INT&&(tt=i.R32I)),v===i.RG&&(D===i.FLOAT&&(tt=i.RG32F),D===i.HALF_FLOAT&&(tt=i.RG16F),D===i.UNSIGNED_BYTE&&(tt=i.RG8),D===i.UNSIGNED_SHORT&&et&&(tt=et.RG16_EXT),D===i.SHORT&&et&&(tt=et.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(tt=i.RG8UI),D===i.UNSIGNED_SHORT&&(tt=i.RG16UI),D===i.UNSIGNED_INT&&(tt=i.RG32UI),D===i.BYTE&&(tt=i.RG8I),D===i.SHORT&&(tt=i.RG16I),D===i.INT&&(tt=i.RG32I)),v===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),D===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),D===i.UNSIGNED_INT&&(tt=i.RGB32UI),D===i.BYTE&&(tt=i.RGB8I),D===i.SHORT&&(tt=i.RGB16I),D===i.INT&&(tt=i.RGB32I)),v===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),D===i.UNSIGNED_INT&&(tt=i.RGBA32UI),D===i.BYTE&&(tt=i.RGBA8I),D===i.SHORT&&(tt=i.RGBA16I),D===i.INT&&(tt=i.RGBA32I)),v===i.RGB&&(D===i.UNSIGNED_SHORT&&et&&(tt=et.RGB16_EXT),D===i.SHORT&&et&&(tt=et.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),v===i.RGBA){let rt=X?ra:Ee.getTransfer(z);D===i.FLOAT&&(tt=i.RGBA32F),D===i.HALF_FLOAT&&(tt=i.RGBA16F),D===i.UNSIGNED_BYTE&&(tt=rt===ke?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&et&&(tt=et.RGBA16_EXT),D===i.SHORT&&et&&(tt=et.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(S,v){let D;return S?v===null||v===pi||v===Us?D=i.DEPTH24_STENCIL8:v===En?D=i.DEPTH32F_STENCIL8:v===Cr&&(D=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===Us?D=i.DEPTH_COMPONENT24:v===En?D=i.DEPTH_COMPONENT32F:v===Cr&&(D=i.DEPTH_COMPONENT16),D}function E(S,v){return w(S)===!0||S.isFramebufferTexture&&S.minFilter!==cn&&S.minFilter!==zn?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function L(S){let v=new WeakRef(S);n.get(S).__ref=v,p.add(v),x.register(S,v,v)}function I(S){let v=n.get(S).__ref;v!==void 0&&(p.delete(v),x.unregister(v))}function k(S){T(S.target)}function O(S){C(S.target)}function T(S){S.removeEventListener("dispose",k),I(S),G(S),S.isVideoTexture&&f.delete(S),S.isHTMLTexture&&c.delete(S)}function C(S){S.removeEventListener("dispose",O),I(S),F(S)}function P(){for(let S of p){let v=S.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):T(v))}p.clear(),c.clear()}function G(S){let v=n.get(S);if(v.__webglInit===void 0)return;let D=S.source,V=d.get(D);if(V){let z=V[v.__cacheKey];z.usedTimes--,z.usedTimes===0&&N(S),Object.keys(V).length===0&&d.delete(D)}n.remove(S)}function N(S){let v=n.get(S);i.deleteTexture(v.__webglTexture);let D=S.source,V=d.get(D);delete V[v.__cacheKey],a.memory.textures--}function F(S){let v=n.get(S);v.__depthDisposeCallback&&v.__depthDisposeCallback();let D=S.depthTexture;if(D&&D.renderTarget===S&&T(D),S.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let X=0;X<v.__webglFramebuffer[z].length;X++)i.deleteFramebuffer(v.__webglFramebuffer[z][X]);else i.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)i.deleteFramebuffer(v.__webglFramebuffer[z]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=S.textures;for(let z=0,X=V.length;z<X;z++){let et=n.get(V[z]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),a.memory.textures--),n.remove(V[z])}n.remove(S)}let Y=0;function Q(){Y=0}function Z(){return Y}function nt(S){Y=S}function _t(){let S=Y;return S>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,S}function at(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.mipmapsAutoUpdate),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function mt(S,v){let D=n.get(S);if(S.isVideoTexture&&B(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&D.__version!==S.version){let V=S.image;if(V===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{te(D,S,v);return}}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+v)}function vt(S,v){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){te(D,S,v);return}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+v)}function Tt(S,v){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){te(D,S,v);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+v)}function Mt(S,v){let D=n.get(S);if(S.version>0&&D.__version!==S.version){Ae(D,S,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+v)}let Ut={[wi]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},Jt={[cn]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[Uh]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Xf]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},yt={[$f]:i.NEVER,[Wh]:i.ALWAYS,[Zf]:i.LESS,[Vh]:i.LEQUAL,[Jf]:i.EQUAL,[Hh]:i.GEQUAL,[Kf]:i.GREATER,[Qf]:i.NOTEQUAL};function Kt(S,v){let D=v.magFilter,V=v.minFilter;if(v.type===En&&v.format!==Ei&&v.format!==Ui&&t.has("OES_texture_float_linear")===!1&&((D!==cn||V!==cn&&V!==Tl)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=cn,V=V!==cn&&V!==zn&&v.mipmaps.length>0?Tl:cn),i.texParameteri(S,i.TEXTURE_WRAP_S,Ut[v.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ut[v.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ut[v.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,Jt[D]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,Jt[V]),v.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,yt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===cn||v.minFilter!==Uh&&v.minFilter!==Ns||v.type===En&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ee(S,v){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",k),L(v));let V=v.source,z=d.get(V);z===void 0&&(z={},d.set(V,z));let X=at(v);if(X!==S.__cacheKey){z[X]===void 0&&(z[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),z[X].usedTimes++;let et=z[S.__cacheKey];et!==void 0&&(z[S.__cacheKey].usedTimes--,et.usedTimes===0&&N(v)),S.__cacheKey=X,S.__webglTexture=z[X].texture}return D}function Pt(S,v,D){return Math.floor(Math.floor(S/D)/v)}function jt(S,v,D,V){let X=S.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,D,V,v.data);else{X.sort((St,H)=>St.start-H.start);let et=0;for(let St=1;St<X.length;St++){let H=X[et],dt=X[St],wt=H.start+H.count,Ct=Pt(dt.start,v.width,4),Bt=Pt(H.start,v.width,4);dt.start<=wt+1&&Ct===Bt&&Pt(dt.start+dt.count-1,v.width,4)===Ct?H.count=Math.max(H.count,dt.start+dt.count-H.start):(++et,X[et]=dt)}X.length=et+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let St=0,H=X.length;St<H;St++){let dt=X[St],wt=Math.floor(dt.start/4),Ct=Math.ceil(dt.count/4),Bt=wt%v.width,Ft=Math.floor(wt/v.width),ie=Ct,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Bt,Ft,ie,Rt,D,V,v.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function te(S,v,D){let V=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=i.TEXTURE_3D);let z=ee(S,v),X=v.source;e.bindTexture(V,S.__webglTexture,i.TEXTURE0+D);let et=n.get(X);if(X.version!==et.__version||z===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Rt=Ee.getPrimaries(Ee.workingColorSpace),j=v.colorSpace===Zi?null:Ee.getPrimaries(v.colorSpace),K=v.colorSpace===Zi||Rt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let rt=M(v.image,!1,s.maxTextureSize);rt=J(v,rt);let pt=r.convert(v.format,v.colorSpace),St=r.convert(v.type),H=y(v.internalFormat,pt,St,v.normalized,v.colorSpace,v.isVideoTexture);Kt(V,v);let dt,wt=v.mipmaps,Ct=v.isVideoTexture!==!0,Bt=et.__version===void 0||z===!0,Ft=X.dataReady,ie=E(v,rt);if(v.isDepthTexture)H=_(v.format===Ui,v.type),Bt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,H,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,H,rt.width,rt.height,0,pt,St,null));else if(v.isDataTexture)if(wt.length>0){Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,ie,H,wt[0].width,wt[0].height);for(let Rt=0,j=wt.length;Rt<j;Rt++)dt=wt[Rt],Ct?Ft&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,dt.width,dt.height,pt,St,dt.data):e.texImage2D(i.TEXTURE_2D,Rt,H,dt.width,dt.height,0,pt,St,dt.data);v.generateMipmaps=!1}else Ct?(Bt&&e.texStorage2D(i.TEXTURE_2D,ie,H,rt.width,rt.height),Ft&&jt(v,rt,pt,St)):e.texImage2D(i.TEXTURE_2D,0,H,rt.width,rt.height,0,pt,St,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ct&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,H,wt[0].width,wt[0].height,rt.depth);for(let Rt=0,j=wt.length;Rt<j;Rt++)if(dt=wt[Rt],v.format!==Jn)if(pt!==null)if(Ct){if(Ft)if(v.layerUpdates.size>0){let K=tu(dt.width,dt.height,v.format,v.type);for(let ht of v.layerUpdates){let gt=dt.data.subarray(ht*K/dt.data.BYTES_PER_ELEMENT,(ht+1)*K/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,ht,dt.width,dt.height,1,pt,gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,dt.width,dt.height,rt.depth,pt,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,H,dt.width,dt.height,rt.depth,0,dt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,dt.width,dt.height,rt.depth,pt,St,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,H,dt.width,dt.height,rt.depth,0,pt,St,dt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,ie,H,wt[0].width,wt[0].height);for(let Rt=0,j=wt.length;Rt<j;Rt++)dt=wt[Rt],v.format!==Jn?pt!==null?Ct?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,dt.width,dt.height,pt,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,H,dt.width,dt.height,0,dt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Ft&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,dt.width,dt.height,pt,St,dt.data):e.texImage2D(i.TEXTURE_2D,Rt,H,dt.width,dt.height,0,pt,St,dt.data)}else if(v.isDataArrayTexture)if(Ct){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,H,rt.width,rt.height,rt.depth),Ft)if(v.layerUpdates.size>0){let Rt=tu(rt.width,rt.height,v.format,v.type);for(let j of v.layerUpdates){let K=rt.data.subarray(j*Rt/rt.data.BYTES_PER_ELEMENT,(j+1)*Rt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,rt.width,rt.height,1,pt,St,K)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,pt,St,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,rt.width,rt.height,rt.depth,0,pt,St,rt.data);else if(v.isData3DTexture)Ct?(Bt&&e.texStorage3D(i.TEXTURE_3D,ie,H,rt.width,rt.height,rt.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,pt,St,rt.data)):e.texImage3D(i.TEXTURE_3D,0,H,rt.width,rt.height,rt.depth,0,pt,St,rt.data);else if(v.isFramebufferTexture){if(Bt)if(Ct)e.texStorage2D(i.TEXTURE_2D,ie,H,rt.width,rt.height);else{let Rt=rt.width,j=rt.height;for(let K=0;K<ie;K++)e.texImage2D(i.TEXTURE_2D,K,H,Rt,j,0,pt,St,null),Rt>>=1,j>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Rt=i.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),rt.hasAttribute("drawable")||rt.setAttribute("drawable",""),rt.parentNode!==Rt){Rt.appendChild(rt),c.add(v),Rt.onpaint=gt=>{let Et=gt.changedElements;for(let Gt of c)Et.includes(Gt.image)&&(Gt.needsUpdate=!0)},Rt.requestPaint();return}let j;try{j=Rt.getElementImageDefaultSize(rt)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;Rt.requestPaint();return}let K=Math.ceil(j.width),ht=Math.ceil(j.height);if(K===0||ht===0)return;(Bt||S.__width!==K||S.__height!==ht)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,K,ht,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=K,S.__height=ht),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,rt,{width:K,height:ht}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(Ct&&Bt){let Rt=W(wt[0]);e.texStorage2D(i.TEXTURE_2D,ie,H,Rt.width,Rt.height)}for(let Rt=0,j=wt.length;Rt<j;Rt++)dt=wt[Rt],Ct?Ft&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,pt,St,dt):e.texImage2D(i.TEXTURE_2D,Rt,H,pt,St,dt);v.generateMipmaps=!1}else if(Ct){if(Bt){let Rt=W(rt);e.texStorage2D(i.TEXTURE_2D,ie,H,Rt.width,Rt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,St,rt)}else e.texImage2D(i.TEXTURE_2D,0,H,pt,St,rt);w(v)&&v.mipmapsAutoUpdate===!0&&A(V),et.__version=X.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Ae(S,v,D){if(v.image.length!==6)return;let V=ee(S,v),z=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let X=n.get(z);if(z.version!==X.__version||V===!0){e.activeTexture(i.TEXTURE0+D);let et=Ee.getPrimaries(Ee.workingColorSpace),tt=v.colorSpace===Zi?null:Ee.getPrimaries(v.colorSpace),rt=v.colorSpace===Zi||et===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let pt=v.isCompressedTexture||v.image[0].isCompressedTexture,St=v.image[0]&&v.image[0].isDataTexture,H=[];for(let ht=0;ht<6;ht++)!pt&&!St?H[ht]=M(v.image[ht],!0,s.maxCubemapSize):H[ht]=St?v.image[ht].image:v.image[ht],H[ht]=J(v,H[ht]);let dt=H[0],wt=r.convert(v.format,v.colorSpace),Ct=r.convert(v.type),Bt=y(v.internalFormat,wt,Ct,v.normalized,v.colorSpace),Ft=v.isVideoTexture!==!0,ie=X.__version===void 0||V===!0,Rt=z.dataReady,j=E(v,dt);Kt(i.TEXTURE_CUBE_MAP,v);let K;if(v.isDepthTexture){if(Bt=_(v.format===Ui,v.type),ie)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,dt.width,dt.height);else for(let ht=0;ht<6;ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Bt,dt.width,dt.height,0,wt,Ct,null)}else if(pt){Ft&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,j,Bt,dt.width,dt.height);for(let ht=0;ht<6;ht++){K=H[ht].mipmaps;for(let gt=0;gt<K.length;gt++){let Et=K[gt];v.format!==Jn?wt!==null?Ft?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt,0,0,Et.width,Et.height,wt,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt,Bt,Et.width,Et.height,0,Et.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt,0,0,Et.width,Et.height,wt,Ct,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt,Bt,Et.width,Et.height,0,wt,Ct,Et.data)}}}else{if(K=v.mipmaps,Ft&&ie){K.length>0&&j++;let ht=W(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,j,Bt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(St){Ft?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,H[ht].width,H[ht].height,wt,Ct,H[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Bt,H[ht].width,H[ht].height,0,wt,Ct,H[ht].data);for(let gt=0;gt<K.length;gt++){let Gt=K[gt].image[ht].image;Ft?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt+1,0,0,Gt.width,Gt.height,wt,Ct,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt+1,Bt,Gt.width,Gt.height,0,wt,Ct,Gt.data)}}else{Ft?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt,Ct,H[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Bt,wt,Ct,H[ht]);for(let gt=0;gt<K.length;gt++){let Et=K[gt];Ft?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt+1,0,0,wt,Ct,Et.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt+1,Bt,wt,Ct,Et.image[ht])}}}w(v)&&v.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),X.__version=z.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function qt(S,v,D,V,z,X){let et=r.convert(D.format,D.colorSpace),tt=r.convert(D.type),rt=y(D.internalFormat,et,tt,D.normalized,D.colorSpace),pt=n.get(v),St=n.get(D);if(St.__renderTarget=v,!pt.__hasExternalTextures){let H=Math.max(1,v.width>>X),dt=Math.max(1,v.height>>X);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?e.texImage3D(z,X,rt,H,dt,v.depth,0,et,tt,null):e.texImage2D(z,X,rt,H,dt,0,et,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),U(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,z,St.__webglTexture,0,le(v)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,z,St.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(S,v,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),v.depthBuffer){let V=v.depthTexture,z=V&&V.isDepthTexture?V.type:null,X=_(v.stencilBuffer,z),et=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;U(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(v),X,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(v),X,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,X,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,S)}else{let V=v.textures;for(let z=0;z<V.length;z++){let X=V[z],et=r.convert(X.format,X.colorSpace),tt=r.convert(X.type),rt=y(X.internalFormat,et,tt,X.normalized,X.colorSpace);U(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(v),rt,v.width,v.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(S,v,D){let V=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=n.get(v.depthTexture);z.__renderTarget=v;let X=V?v.depthTexture.image[0]:v.depthTexture.image;(!z.__webglTexture||X.width!==v.width||X.height!==v.height)&&(X.width=v.width,X.height=v.height,v.depthTexture.needsUpdate=!0),V?Mt(v.depthTexture,0):mt(v.depthTexture,0);let et=z.__webglTexture,tt=le(v),rt=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,pt=v.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ei)U(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,rt,et,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,rt,et,0);else if(v.depthTexture.format===Ui)U(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,rt,et,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,rt,et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(S){let v=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==S.depthTexture){let V=S.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){let z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",z)};V.addEventListener("dispose",z),v.__depthDisposeCallback=z}v.__boundDepthTexture=V}if(S.depthTexture&&!v.__autoAllocateDepthBuffer)if(D)for(let V=0;V<6;V++)ne(v.__webglFramebuffer[V],S,V);else S.texture.mipmaps.length>0?ne(v.__webglFramebuffer[0],S,0):ne(v.__webglFramebuffer,S,0);else if(D){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=i.createRenderbuffer(),He(v.__webglDepthbuffer[V],S,!1);else{let z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,X)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),He(v.__webglDepthbuffer,S,!1);else{let z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(S,v,D){let V=n.get(S);v!==void 0&&qt(V.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Qe(S)}function sn(S){let v=S.texture,D=n.get(S),V=n.get(v);S.addEventListener("dispose",O),L(S);let z=S.textures,X=S.isWebGLCubeRenderTarget===!0,et=z.length>1;if(et||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=v.version,a.memory.textures++),X){D.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(v.mipmaps.length>0){D.__webglFramebuffer[tt]=[];for(let rt=0;rt<v.mipmaps.length;rt++)D.__webglFramebuffer[tt][rt]=i.createFramebuffer()}else D.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){D.__webglFramebuffer=[];for(let tt=0;tt<v.mipmaps.length;tt++)D.__webglFramebuffer[tt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(et)for(let tt=0,rt=z.length;tt<rt;tt++){let pt=n.get(z[tt]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&U(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let tt=0;tt<z.length;tt++){let rt=z[tt];D.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[tt]);let pt=r.convert(rt.format,rt.colorSpace),St=r.convert(rt.type),H=y(rt.internalFormat,pt,St,rt.normalized,rt.colorSpace,S.isXRRenderTarget===!0),dt=le(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,H,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,D.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),He(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,v);for(let tt=0;tt<6;tt++)if(v.mipmaps.length>0)for(let rt=0;rt<v.mipmaps.length;rt++)qt(D.__webglFramebuffer[tt][rt],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,rt);else qt(D.__webglFramebuffer[tt],S,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);w(v)?A(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(et){for(let tt=0,rt=z.length;tt<rt;tt++){let pt=z[tt],St=n.get(pt),H=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(H=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,St.__webglTexture),Kt(H,pt),qt(D.__webglFramebuffer,S,pt,i.COLOR_ATTACHMENT0+tt,H,0),w(pt)&&A(H)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(tt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,V.__webglTexture),Kt(tt,v),v.mipmaps.length>0)for(let rt=0;rt<v.mipmaps.length;rt++)qt(D.__webglFramebuffer[rt],S,v,i.COLOR_ATTACHMENT0,tt,rt);else qt(D.__webglFramebuffer,S,v,i.COLOR_ATTACHMENT0,tt,0);w(v)?A(tt):v.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Qe(S)}function st(S){let v=S.textures;for(let D=0,V=v.length;D<V;D++){let z=v[D];if(w(z)&&z.mipmapsAutoUpdate===!0){let X=b(S),et=n.get(z).__webglTexture;e.bindTexture(X,et),A(X),e.unbindTexture()}}}let be=[];function _e(S){if(S.samples>0){if(U(S)===!1){let v=S.textures,D=S.width,V=S.height,z=i.COLOR_BUFFER_BIT,X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=n.get(S),tt=v.length>1;if(tt)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,et.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,et.__webglColorRenderbuffer[pt]);let St=n.get(v[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,D,V,0,0,D,V,z,i.NEAREST),l===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+pt),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&be.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,et.__webglColorRenderbuffer[pt]);let St=n.get(v[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,St,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,et.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let v=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function le(S){return Math.min(s.maxSamples,S.samples)}function U(S){let v=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function B(S){let v=a.render.frame;f.get(S)!==v&&(f.set(S,v),S.update())}function J(S,v){let D=S.colorSpace,V=S.format,z=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==sa&&D!==Zi&&(Ee.getTransfer(D)===ke?(V!==Jn||z!==Hn)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ae("WebGLTextures: Unsupported texture color space:",D)),v}function W(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=_t,this.resetTextureUnits=Q,this.getTextureUnits=Z,this.setTextureUnits=nt,this.setTexture2D=mt,this.setTexture2DArray=vt,this.setTexture3D=Tt,this.setTextureCube=Mt,this.rebindTextures=De,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=U,this.dispose=P}function jx(i,t){function e(n,s=Zi){let r,a=Ee.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===Cr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===Jn)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===za||n===ka||n===Ga||n===Va)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Ha||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ha)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===jl||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===Ql||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Wa||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:Yx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gu=class extends ui{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,c=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new mu,g={},M=e.getContextAttributes(),w=null,A=null,b=[],y=[],_=new Nt,E=null,L=null,I=new Dn;I.viewport=new qe;let k=new Dn;k.viewport=new qe;let O=[I,k],T=new Ml,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let mt=b[at];return mt===void 0&&(mt=new gr,b[at]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(at){let mt=b[at];return mt===void 0&&(mt=new gr,b[at]=mt),mt.getGripSpace()},this.getHand=function(at){let mt=b[at];return mt===void 0&&(mt=new gr,b[at]=mt),mt.getHandSpace()};function G(at){let mt=y.indexOf(at.inputSource);if(mt===-1)return;let vt=b[mt];vt!==void 0&&(vt.update(at.inputSource,at.frame,h||a),vt.dispatchEvent({type:at.type,data:at.inputSource}))}function N(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let at=0;at<b.length;at++){let mt=y[at];mt!==null&&(y[at]=null,b[at].disconnect(mt))}C=null,P=null,m.reset();for(let at in g)delete g[at];if(t.setRenderTarget(w),d=null,u=null,c=null,s=null,A=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),L!==null){let at=L.camera;at.fov=L.fov,at.zoom=L.zoom,at.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(at){h=at},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c===null&&x&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Tt=null,Mt=null;M.depth&&(Mt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?Ui:Ei,Tt=M.stencil?Us:pi);let Ut={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};c=this.getBinding(),u=c.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Yn(u.textureWidth,u.textureHeight,{format:Jn,type:Hn,depthTexture:new Yi(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Yn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(at){for(let mt=0;mt<at.removed.length;mt++){let vt=at.removed[mt],Tt=y.indexOf(vt);Tt>=0&&(y[Tt]=null,b[Tt].disconnect(vt))}for(let mt=0;mt<at.added.length;mt++){let vt=at.added[mt],Tt=y.indexOf(vt);if(Tt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=y.length){y.push(vt),Tt=Ut;break}else if(y[Ut]===null){y[Ut]=vt,Tt=Ut;break}if(Tt===-1)break}let Mt=b[Tt];Mt&&Mt.connect(vt)}}function Y(at,mt){mt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(mt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let mt=at.near,vt=at.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),T.near=k.near=I.near=mt,T.far=k.far=I.far=vt,(C!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),C=T.near,P=T.far),T.layers.mask=at.layers.mask|6,I.layers.mask=T.layers.mask&-5,k.layers.mask=T.layers.mask&-3;let Tt=at.parent,Mt=T.cameras;Y(T,Tt);for(let Ut=0;Ut<Mt.length;Ut++)Y(Mt[Ut],Tt);T.projectionMatrix.copy(I.projectionMatrix),T.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&at.isPerspectiveCamera&&(L={camera:at,fov:at.fov,zoom:at.zoom}),Q(at,T,Tt)};function Q(at,mt,vt){vt===null?at.matrix.copy(mt.matrixWorld):(at.matrix.copy(vt.matrixWorld),at.matrix.invert(),at.matrix.multiply(mt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(mt.projectionMatrix),at.projectionMatrixInverse.copy(mt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=dr*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(at){return g[at]};let Z=null;function nt(at,mt){if(f=mt.getViewerPose(h||a),p=mt,f!==null){let vt=f.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Tt=!1;vt.length!==T.cameras.length&&(T.cameras.length=0,Tt=!0);for(let yt=0;yt<vt.length;yt++){let Kt=vt[yt],ee=null;if(d!==null)ee=d.getViewport(Kt);else{let jt=c.getViewSubImage(u,Kt);ee=jt.viewport,yt===0&&(t.setRenderTargetTextures(A,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(A))}let Pt=O[yt];Pt===void 0&&(Pt=new Dn,Pt.layers.enable(yt),Pt.viewport=new qe,O[yt]=Pt),Pt.matrix.fromArray(Kt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Kt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(ee.x,ee.y,ee.width,ee.height),yt===0&&(T.matrix.copy(Pt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Tt===!0&&T.cameras.push(Pt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){c=n.getBinding();let yt=c.getDepthInformation(vt[0]);yt&&yt.isValid&&yt.texture&&m.init(yt,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),c=n.getBinding();for(let yt=0;yt<vt.length;yt++){let Kt=vt[yt].camera;if(Kt){let ee=g[Kt];ee||(ee=new da,g[Kt]=ee);let Pt=c.getCameraImage(Kt);ee.sourceTexture=Pt}}}}for(let vt=0;vt<b.length;vt++){let Tt=y[vt],Mt=b[vt];Tt!==null&&Mt!==void 0&&Mt.update(Tt,mt,h||a)}Z&&Z(at,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let _t=new Nd;_t.setAnimationLoop(nt),this.setAnimationLoop=function(at){Z=at},this.dispose=function(){}}},Zx=new Ue,Wd=new pe;Wd.set(-1,0,0,0,1,0,0,0,1);function Jx(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Jh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),c(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,A)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),w=M.envMap,A=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kx(i,t,e,n){let s={},r={};function a(M,w){let A=w.program;n.uniformBlockBinding(M,A,s[M.id])}function o(M,w){let A=s[M.id];A===void 0&&(p(M),A=l(M),s[M.id]=A,M.addEventListener("dispose",m));let b=w.program;n.updateUBOMapping(M,b);let y=t.render.frame;r[M.id]!==y&&(h(M),r[M.id]=y)}function l(M){let w=i.createBuffer(),A=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,A,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function h(M){let w=s[M.id],A=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,_=A.length;y<_;y++){let E=A[y];if(Array.isArray(E))for(let L=0,I=E.length;L<I;L++)f(E[L],y,L,b);else f(E,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,w,A,b){if(u(M,w,A,b)===!0){let y=M.__offset,_=M.value;if(Array.isArray(_)){let E=0;for(let L=0;L<_.length;L++){let I=_[L],k=x(I,!0);c(I,M.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else c(_,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function c(M,w,A){typeof M=="number"||typeof M=="boolean"?w[A]=M:M.isMatrix3?(w[A]=M.elements[0],w[A+1]=M.elements[1],w[A+2]=M.elements[2],w[A+3]=0,w[A+4]=M.elements[3],w[A+5]=M.elements[4],w[A+6]=M.elements[5],w[A+7]=0,w[A+8]=M.elements[6],w[A+9]=M.elements[7],w[A+10]=M.elements[8],w[A+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-A),A):M.toArray(w,A)}function u(M,w,A,b){let y=M.value,_=w+"_"+A;if(Array.isArray(y)){b[_]===void 0&&(b[_]=[]);let E=b[_],L=!1;for(let I=0;I<y.length;I++)d(y[I],E,I)===!0&&(L=!0);return L}return d(y,b,_)}function d(M,w,A){if(w[A]===void 0)return typeof M=="number"||typeof M=="boolean"?w[A]=M:ArrayBuffer.isView(M)?w[A]=M.slice():w[A]=M.clone(),!0;{let b=w[A];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return w[A]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function p(M){let w=M.uniforms,A=0,b=16;for(let _=0,E=w.length;_<E;_++){let L=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,k=L.length;I<k;I++){let O=L[I],T=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(w[_])||Array.isArray(O.value),P=A;for(let N=0,F=T.length;N<F;N++){let Y=T[N],Q=x(Y,C),Z=A%b,nt=Z%Q.boundary,_t=Z+nt;A+=nt,_t!==0&&b-_t<Q.storage&&(A+=b-_t),N===0&&(P=A),A+=Q.storage}let G=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new G((A-P)/Float32Array.BYTES_PER_ELEMENT),O.__offset=P}}let y=A%b;return y>0&&(A+=b-y),M.__size=A,M.__cache={},this}function x(M,w){let A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=16,A.storage=48):M.isMatrix4?(A.boundary=16,A.storage=64):M.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(A.boundary=16,A.storage=M.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(M){let w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function tv(){return Fi===null&&(Fi=new Cs(Qx,16,16,ps,mi),Fi.name="DFG_LUT",Fi.minFilter=zn,Fi.magFilter=zn,Fi.wrapS=Ti,Fi.wrapT=Ti,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var dc=class{constructor(t={}){let{canvas:e=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Il,Pl,Cl]),g=new Set([Hn,pi,Cr,Us,wl,El]),M=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,_=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,O=null,T=null,C=null,P=null;this._outputColorSpace=on;let G=0,N=0,F=null,Y=-1,Q=null,Z=new qe,nt=new qe,_t=null,at=new re(0),mt=0,vt=e.width,Tt=e.height,Mt=1,Ut=null,Jt=null,yt=new qe(0,0,vt,Tt),Kt=new qe(0,0,vt,Tt),ee=!1,Pt=new Di,jt=new el,te=!1,Ae=!1,qt=new Ue,He=new it,ne=new qe,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function sn(){return F===null?Mt:1}let st=n;function be(R,$){return e.getContext(R,$)}let _e,le,U,B,J,W,S,v,D,V,z,X,et,tt,rt,pt,St,H,dt,wt,Ct,Bt,Ft;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",ht,!1),st===null){let $="webgl2";if(st=be($,R),st===null)throw be($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),ae("WebGLRenderer: "+R.message),R}function ie(){_e=new u_(st),_e.init(),Ct=new jx(st,_e),le=new t_(st,_e,t,Ct),U=new Xx(st,_e),le.reversedDepthBuffer&&u&&U.buffers.depth.setReversed(!0),T=st.createFramebuffer(),C=st.createFramebuffer(),P=st.createFramebuffer(),B=new p_(st),J=new Ix,W=new qx(st,_e,U,J,le,Ct,B),S=new h_(I),v=new d0(st),Bt=new K1(st,v),D=new f_(st,v,B,Bt),V=new g_(st,D,v,Bt,B),H=new m_(st,le,W),rt=new e_(J),z=new Px(I,S,_e,le,Bt,rt),X=new Jx(I,J),et=new Dx,tt=new zx(_e),St=new J1(I,S,U,V,p,l),pt=new Wx(I,V,le),Ft=new Kx(st,B,le,U),dt=new Q1(st,_e,B),wt=new d_(st,_e,B),B.programs=z.programs,I.capabilities=le,I.extensions=_e,I.properties=J,I.renderLists=et,I.shadowMap=pt,I.state=U,I.info=B}x!==Hn&&(L=new x_(x,e.width,e.height,o,s,r));let Rt=new gu(I,st);this.xr=Rt,this.getContext=function(){return st},this.getContextAttributes=function(){return st.getContextAttributes()},this.forceContextLoss=function(){let R=_e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=_e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(R){R===void 0||R===Mt||(Mt=R,this.setSize(vt,Tt,!1))},this.getSize=function(R){return R.set(vt,Tt)},this.setSize=function(R,$,ut=!0){if(Rt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=R,Tt=$,e.width=Math.floor(R*Mt),e.height=Math.floor($*Mt),ut===!0&&(e.style.width=R+"px",e.style.height=$+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(vt*Mt,Tt*Mt).floor()},this.setDrawingBufferSize=function(R,$,ut){vt=R,Tt=$,Mt=ut,e.width=Math.floor(R*ut),e.height=Math.floor($*ut),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(x===Hn){ae("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Z)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,$,ut,ct){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,$,ut,ct),U.viewport(Z.copy(yt).multiplyScalar(sn()).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,$,ut,ct){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,$,ut,ct),U.scissor(nt.copy(Kt).multiplyScalar(sn()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){U.setScissorTest(ee=R)},this.setOpaqueSort=function(R){Ut=R},this.setTransparentSort=function(R){Jt=R},this.getClearColor=function(R){return R.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ut=!0){let ct=0;if(R){let lt=!1;if(F!==null){let zt=F.texture.format;lt=m.has(zt)}if(lt){let zt=F.texture.type,Yt=g.has(zt),Dt=St.getClearColor(),Xt=St.getClearAlpha(),se=Dt.r,he=Dt.g,we=Dt.b;Yt?(M[0]=se,M[1]=he,M[2]=we,M[3]=Xt,st.clearBufferuiv(st.COLOR,0,M)):(w[0]=se,w[1]=he,w[2]=we,w[3]=Xt,st.clearBufferiv(st.COLOR,0,w))}else ct|=st.COLOR_BUFFER_BIT}$&&(ct|=st.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(ct|=st.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&st.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),L!==null&&L.dispose(),St.dispose(),et.dispose(),tt.dispose(),W.dispose(),J.dispose(),S.dispose(),V.dispose(),D.dispose(),Bt.dispose(),Ft.dispose(),z.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",q),Rt.removeEventListener("sessionend",ot),xt.stop()};function j(R){R.preventDefault(),oa("WebGLRenderer: Context Lost."),k=!0}function K(){oa("WebGLRenderer: Context Restored."),k=!1;let R=B.autoReset,$=pt.enabled,ut=pt.autoUpdate,ct=pt.needsUpdate,lt=pt.type;ie(),B.autoReset=R,pt.enabled=$,pt.autoUpdate=ut,pt.needsUpdate=ct,pt.type=lt}function ht(R){ae("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function gt(R){let $=R.target;$.removeEventListener("dispose",gt),Et($)}function Et(R){Gt(R),J.remove(R)}function Gt(R){let $=J.get(R).programs;$!==void 0&&($.forEach(function(ut){z.releaseProgram(ut)}),(R.isShaderMaterial||R.isNodeMaterial)&&z.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ut,ct,lt,zt){$===null&&($=Qe);let Yt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Dt=Ie(R,$,ut,ct,lt);U.setMaterial(ct,Yt);let Xt=ut.index,se=1;if(ct.wireframe===!0){if(Xt=D.getWireframeAttribute(ut),Xt===void 0)return;se=2}let he=ut.drawRange,we=ut.attributes.position,Qt=he.start*se,Se=(he.start+he.count)*se;zt!==null&&(Qt=Math.max(Qt,zt.start*se),Se=Math.min(Se,(zt.start+zt.count)*se)),Xt!==null?(Qt=Math.max(Qt,0),Se=Math.min(Se,Xt.count)):we!=null&&(Qt=Math.max(Qt,0),Se=Math.min(Se,we.count));let hn=Se-Qt;if(hn<0||hn===1/0)return;Bt.setup(lt,ct,Dt,ut,Xt);let $e,Xe=dt;if(Xt!==null&&($e=v.get(Xt),Xe=wt,Xe.setIndex($e)),lt.isMesh)ct.wireframe===!0?(U.setLineWidth(ct.wireframeLinewidth*sn()),Xe.setMode(st.LINES)):Xe.setMode(st.TRIANGLES);else if(lt.isLine){let Cn=ct.linewidth;Cn===void 0&&(Cn=1),U.setLineWidth(Cn*sn()),lt.isLineSegments?Xe.setMode(st.LINES):lt.isLineLoop?Xe.setMode(st.LINE_LOOP):Xe.setMode(st.LINE_STRIP)}else lt.isPoints?Xe.setMode(st.POINTS):lt.isSprite&&Xe.setMode(st.TRIANGLES);if(lt.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Xe.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Cn=lt._multiDrawStarts,Zt=lt._multiDrawCounts,On=lt._multiDrawCount,Be=Xt?v.get(Xt).bytesPerElement:1,ys=J.get(ct).currentProgram.getUniforms();for(let Pn=0;Pn<On;Pn++)ys.setValue(st,"_gl_DrawID",Pn),Xe.render(Cn[Pn]/Be,Zt[Pn])}else if(lt.isInstancedMesh)Xe.renderInstances(Qt,hn,lt.count);else if(ut.isInstancedBufferGeometry){let Cn=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Zt=Math.min(ut.instanceCount,Cn);Xe.renderInstances(Qt,hn,Zt)}else Xe.render(Qt,hn)};function Fe(R,$,ut,ct){O!==null&&R.isNodeMaterial&&O.setObject(ct,R),te===!0&&rt.setState(R,ut,!1),R.transparent===!0&&R.side===Ze&&R.forceSinglePass===!1?(R.side=mn,R.needsUpdate=!0,Wt(R,$,ct),R.side=fs,R.needsUpdate=!0,Wt(R,$,ct),R.side=Ze):Wt(R,$,ct)}this.compile=function(R,$,ut=null){ut===null&&(ut=R),O!==null&&O.renderStart(R,$,ut),y=tt.get(ut),y.init($),E.push(y),ut.traverseVisible(function(lt){lt.isLight&&lt.layers.test($.layers)&&(y.pushLight(lt),lt.castShadow&&y.pushShadow(lt))}),R!==ut&&R.traverseVisible(function(lt){lt.isLight&&lt.layers.test($.layers)&&(y.pushLight(lt),lt.castShadow&&y.pushShadow(lt))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Ae=this.localClippingEnabled,te=rt.init(this.clippingPlanes,Ae),te===!0&&rt.setGlobalState(this.clippingPlanes,$),O!==null&&pt.render(y.state.shadowsArray,ut,$);let ct=new Set;return R.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let zt=lt.material;if(zt)if(Array.isArray(zt))for(let Yt=0;Yt<zt.length;Yt++){let Dt=zt[Yt];Fe(Dt,ut,$,lt),ct.add(Dt)}else Fe(zt,ut,$,lt),ct.add(zt)}),y=E.pop(),O!==null&&O.renderEnd(),ct},this.compileAsync=function(R,$,ut=null){let ct=this.compile(R,$,ut);return new Promise(lt=>{function zt(){if(ct.forEach(function(Yt){let Xt=J.get(Yt).currentProgram;(Xt===void 0||Xt.isReady())&&ct.delete(Yt)}),ct.size===0){lt(R);return}setTimeout(zt,10)}_e.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Pe=null;function ve(R){Pe&&Pe(R)}function q(){xt.stop()}function ot(){xt.start()}let xt=new Nd;xt.setAnimationLoop(ve),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(R){Pe=R,Rt.setAnimationLoop(R),R===null?xt.stop():xt.start()},Rt.addEventListener("sessionstart",q),Rt.addEventListener("sessionend",ot),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){ae("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;O!==null&&O.renderStart(R,$);let ut=Rt.enabled===!0&&Rt.isPresenting===!0,ct=L!==null&&(F===null||ut)&&L.begin(I,F);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,$,F),y=tt.get(R,E.length),y.init($),y.state.textureUnits=W.getTextureUnits(),E.push(y),qt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?jt.setFromArrayCamera($):Pt.setFromProjectionMatrix(qt,ei,$.reversedDepth),Ae=this.localClippingEnabled,te=rt.init(this.clippingPlanes,Ae),b=et.get(R,_.length),b.init(),_.push(b),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Yt=I.xr.getDepthSensingMesh();Yt!==null&&At(Yt,$,-1/0,I.sortObjects)}At(R,$,0,I.sortObjects),b.finish(),O!==null&&O.updateLights(y.state.lightsArray),I.sortObjects===!0&&b.sort(Ut,Jt),De=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,De&&St.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),te===!0&&rt.beginShadows();let lt=y.state.shadowsArray;if(pt.render(lt,R,$),te===!0&&rt.endShadows(),(ct&&L.hasRenderPass())===!1){let Yt=b.opaque,Dt=b.transmissive;if(y.setupLights(),$.isArrayCamera){let Xt=$.cameras;if(Dt.length>0)for(let se=0,he=Xt.length;se<he;se++){let we=Xt[se];It(Yt,Dt,R,we)}De&&St.render(R);for(let se=0,he=Xt.length;se<he;se++){let we=Xt[se];Vt(b,R,we,we.viewport)}}else Dt.length>0&&It(Yt,Dt,R,$),De&&St.render(R),Vt(b,R,$)}F!==null&&N===0&&(W.updateMultisampleRenderTarget(F),W.updateRenderTargetMipmap(F)),ct&&L.end(I),R.isScene===!0&&R.onAfterRender(I,R,$),Bt.resetDefaultState(),Y=-1,Q=null,E.pop(),E.length>0?(y=E[E.length-1],W.setTextureUnits(y.state.textureUnits),te===!0&&rt.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,O!==null&&O.renderEnd()};function At(R,$,ut,ct){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ut=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){let Yt=$.isArrayCamera?jt:Pt;if(!R.frustumCulled||R.intersectsFrustum(Yt)){ct&&ne.setFromMatrixPosition(R.matrixWorld).applyMatrix4(qt);let Dt=V.update(R),Xt=R.material;Xt.visible&&b.push(R,Dt,Xt,ut,ne.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){let Yt=$.isArrayCamera?jt:Pt;if(!R.frustumCulled||R.intersectsFrustum(Yt)){let Dt=V.update(R),Xt=R.material;if(ct&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ne.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ne.copy(Dt.boundingSphere.center)),ne.applyMatrix4(R.matrixWorld).applyMatrix4(qt)),Array.isArray(Xt)){let se=Dt.groups;for(let he=0,we=se.length;he<we;he++){let Qt=se[he],Se=Xt[Qt.materialIndex];Se&&Se.visible&&b.push(R,Dt,Se,ut,ne.z,Qt,$)}}else Xt.visible&&b.push(R,Dt,Xt,ut,ne.z,null,$)}}}let zt=R.children;for(let Yt=0,Dt=zt.length;Yt<Dt;Yt++)At(zt[Yt],$,ut,ct)}function Vt(R,$,ut,ct){let{opaque:lt,transmissive:zt,transparent:Yt}=R;y.setupLightsView(ut),te===!0&&rt.setGlobalState(I.clippingPlanes,ut),ct&&U.viewport(Z.copy(ct)),lt.length>0&&ft(lt,$,ut),zt.length>0&&ft(zt,$,ut),Yt.length>0&&ft(Yt,$,ut),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function It(R,$,ut,ct){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ct.id]===void 0){let Qt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ct.id]=new Yn(1,1,{generateMipmaps:!0,type:Qt?mi:Hn,minFilter:Ns,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let zt=y.state.transmissionRenderTarget[ct.id],Yt=ct.viewport||Z;zt.setSize(Yt.z*I.transmissionResolutionScale,Yt.w*I.transmissionResolutionScale);let Dt=I.getRenderTarget(),Xt=I.getActiveCubeFace(),se=I.getActiveMipmapLevel();I.setRenderTarget(zt),I.getClearColor(at),mt=I.getClearAlpha(),mt<1&&I.setClearColor(16777215,.5),I.clear(),De&&St.render(ut);let he=I.toneMapping;I.toneMapping=Ni;let we=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),y.setupLightsView(ct),te===!0&&rt.setGlobalState(I.clippingPlanes,ct),ft(R,ut,ct),W.updateMultisampleRenderTarget(zt),W.updateRenderTargetMipmap(zt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Se=0,hn=$.length;Se<hn;Se++){let $e=$[Se],{object:Xe,geometry:Cn,material:Zt,group:On}=$e;if(Zt.side===Ze&&Xe.layers.test(ct.layers)){let Be=Zt.side;Zt.side=mn,Zt.needsUpdate=!0,$t(Xe,ut,ct,Cn,Zt,On),Zt.side=Be,Zt.needsUpdate=!0,Qt=!0}}Qt===!0&&(W.updateMultisampleRenderTarget(zt),W.updateRenderTargetMipmap(zt))}I.setRenderTarget(Dt,Xt,se),I.setClearColor(at,mt),we!==void 0&&(ct.viewport=we),I.toneMapping=he}function ft(R,$,ut){let ct=$.isScene===!0?$.overrideMaterial:null;for(let lt=0,zt=R.length;lt<zt;lt++){let Yt=R[lt],{object:Dt,geometry:Xt,group:se}=Yt,he=Yt.material;he.allowOverride===!0&&ct!==null&&(he=ct),Dt.layers.test(ut.layers)&&$t(Dt,$,ut,Xt,he,se)}}function $t(R,$,ut,ct,lt,zt){O!==null&&lt.isNodeMaterial&&O.setObject(R,lt),R.onBeforeRender(I,$,ut,ct,lt,zt),R.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),lt.onBeforeRender(I,$,ut,ct,R,zt),lt.transparent===!0&&lt.side===Ze&&lt.forceSinglePass===!1?(lt.side=mn,lt.needsUpdate=!0,I.renderBufferDirect(ut,$,ct,lt,R,zt),lt.side=fs,lt.needsUpdate=!0,I.renderBufferDirect(ut,$,ct,lt,R,zt),lt.side=Ze):I.renderBufferDirect(ut,$,ct,lt,R,zt),R.onAfterRender(I,$,ut,ct,lt,zt)}function Lt(R){let $=0;for(let ut of R)ut.texture!==null&&$++;return $}function Wt(R,$,ut){$.isScene!==!0&&($=Qe);let ct=J.get(R),lt=y.state.lights,zt=y.state.shadowsArray,Yt=lt.state.version,Dt=z.getParameters(R,lt.state,zt,$,ut,y.state.lightProbeGridArray),Xt=z.getProgramCacheKey(Dt),se=ct.programs;ct.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ct.fog=$.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ct.envMap=S.get(R.envMap||ct.environment,he),ct.envMapRotation=ct.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,se===void 0&&(R.addEventListener("dispose",gt),se=new Map,ct.programs=se,ct.programVariants=new Map);let we=se.get(Xt);if(we!==void 0){if(ct.currentProgram===we&&ct.lightsStateVersion===Yt)return Ye(R,Dt),we}else Dt.uniforms=z.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,ut,Dt),R.onBeforeCompile(Dt,I),we=z.acquireProgram(Dt,Xt),se.set(Xt,we),ct.uniforms=Dt.uniforms;let Qt=ct.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Qt.clippingPlanes=rt.uniform),Ye(R,Dt),ct.needsLights=me(R),ct.lightsStateVersion=Yt,ct.needsLights&&(Qt.ambientLightColor.value=lt.state.ambient,Qt.sunLights.value=lt.state.sun,Qt.sunLightShadows.value=lt.state.sunShadow,Qt.directionalLights.value=lt.state.directional,Qt.directionalLightShadows.value=lt.state.directionalShadow,Qt.spotLights.value=lt.state.spot,Qt.spotLightShadows.value=lt.state.spotShadow,Qt.rectAreaLights.value=lt.state.rectArea,Qt.ltc_1.value=lt.state.rectAreaLTC1,Qt.ltc_2.value=lt.state.rectAreaLTC2,Qt.pointLights.value=lt.state.point,Qt.pointLightShadows.value=lt.state.pointShadow,Qt.hemisphereLights.value=lt.state.hemi,Qt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Qt.sunShadowCascade.value=lt.state.sunShadowCascade,Qt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Qt.spotLightMatrix.value=lt.state.spotLightMatrix,Qt.spotLightMap.value=lt.state.spotLightMap,Qt.pointShadowMatrix.value=lt.state.pointShadowMatrix),ct.numLightProbeGrids=Lt(y.state.lightProbeGridArray),ct.currentProgram=we,ct.uniformsList=null,we}function de(R,$,ut,ct,lt){let zt=J.get(R),Yt=zt.currentProgram.id+","+ct+","+lt,Dt=zt.programVariants.get(Yt);return Dt===void 0?(Dt=Wt(R,$,ut),zt.programVariants.set(Yt,Dt)):(zt.currentProgram=Dt,zt.uniformsList=null,zt.outputColorSpace=ct,zt.toneMapping=lt),Dt}function Oe(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=Pr.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Ye(R,$){let ut=J.get(R);ut.outputColorSpace=$.outputColorSpace,ut.batching=$.batching,ut.batchingColor=$.batchingColor,ut.instancing=$.instancing,ut.instancingColor=$.instancingColor,ut.instancingMorph=$.instancingMorph,ut.skinning=$.skinning,ut.morphTargets=$.morphTargets,ut.morphNormals=$.morphNormals,ut.morphColors=$.morphColors,ut.morphTargetsCount=$.morphTargetsCount,ut.numClippingPlanes=$.numClippingPlanes,ut.numIntersection=$.numClipIntersection,ut.vertexAlphas=$.vertexAlphas,ut.vertexTangents=$.vertexTangents,ut.toneMapping=$.toneMapping}function Ie(R,$,ut,ct,lt){$.isScene!==!0&&($=Qe),W.resetTextureUnits();let zt=$.fog,Yt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?$.environment:null,Dt=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ee.workingColorSpace,Xt=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,se=S.get(ct.envMap||Yt,Xt),he=ct.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,we=!!ut.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Qt=!!ut.morphAttributes.position,Se=!!ut.morphAttributes.normal,hn=!!ut.morphAttributes.color,$e=Ni;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&($e=I.toneMapping);let Xe=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Cn=Xe!==void 0?Xe.length:0,Zt=J.get(ct),On=y.state.lights;if(te===!0&&(Ae===!0||R!==Q)){let tn=R===Q&&ct.id===Y;rt.setState(ct,R,tn)}let Be=!1,ys=!1;ct.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==On.state.version||lt.isBatchedMesh&&Zt.batching===!1||!lt.isBatchedMesh&&Zt.batching===!0||lt.isBatchedMesh&&Zt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&Zt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&Zt.instancing===!1||!lt.isInstancedMesh&&Zt.instancing===!0||lt.isSkinnedMesh&&Zt.skinning===!1||!lt.isSkinnedMesh&&Zt.skinning===!0||lt.isInstancedMesh&&Zt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&Zt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&Zt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&Zt.instancingMorph===!1&&lt.morphTexture!==null||Zt.envMap!==se||ct.fog===!0&&Zt.fog!==zt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==rt.numPlanes||Zt.numIntersection!==rt.numIntersection)||Zt.vertexAlphas!==he||Zt.vertexTangents!==we||Zt.morphTargets!==Qt||Zt.morphNormals!==Se||Zt.morphColors!==hn||Zt.morphTargetsCount!==Cn||Zt.numLightProbeGrids!==Lt(y.state.lightProbeGridArray)?Be=!0:(Zt.outputColorSpace!==Dt||Zt.toneMapping!==$e)&&(ys=!0):(Be=!0,Zt.__version=ct.version);let Pn=Zt.currentProgram;(Be===!0||ys===!0)&&(Pn=ys===!0?de(ct,$,lt,Dt,$e):Wt(ct,$,lt),O&&ct.isNodeMaterial&&O.onUpdateProgram(ct,Pn,Zt));let lo=!1,is=!1,Ms=!1,Ne=Pn.getUniforms(),Mn=Zt.uniforms;if(U.useProgram(Pn.program)&&(lo=!0,is=!0,Ms=!0),ct.id!==Y&&(Y=ct.id,is=!0),lo||Q!==R){U.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ne.setValue(st,"projectionMatrix",R.projectionMatrix),Ne.setValue(st,"viewMatrix",R.matrixWorldInverse);let pn=Ne.map.cameraPosition;pn!==void 0&&pn.setValue(st,He.setFromMatrixPosition(R.matrixWorld)),le.logarithmicDepthBuffer&&Ne.setValue(st,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ne.setValue(st,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,is=!0,Ms=!0)}if(Zt.needsLights&&(On.state.sunShadowMap.length>0&&Ne.setValue(st,"sunShadowMap",On.state.sunShadowMap,W),On.state.directionalShadowMap.length>0&&Ne.setValue(st,"directionalShadowMap",On.state.directionalShadowMap,W),On.state.spotShadowMap.length>0&&Ne.setValue(st,"spotShadowMap",On.state.spotShadowMap,W),On.state.pointShadowMap.length>0&&Ne.setValue(st,"pointShadowMap",On.state.pointShadowMap,W)),lt.isSkinnedMesh){Ne.setOptional(st,lt,"bindMatrix"),Ne.setOptional(st,lt,"bindMatrixInverse");let tn=lt.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Ne.setValue(st,"boneTexture",tn.boneTexture,W))}lt.isBatchedMesh&&(Ne.setOptional(st,lt,"batchingTexture"),Ne.setValue(st,"batchingTexture",lt._matricesTexture,W),Ne.setOptional(st,lt,"batchingIdTexture"),Ne.setValue(st,"batchingIdTexture",lt._indirectTexture,W),Ne.setOptional(st,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ne.setValue(st,"batchingColorTexture",lt._colorsTexture,W));let ai=ut.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&H.update(lt,ut,Pn),(is||Zt.receiveShadow!==lt.receiveShadow)&&(Zt.receiveShadow=lt.receiveShadow,Ne.setValue(st,"receiveShadow",lt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&$.environment!==null&&(Mn.envMapIntensity.value=$.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=tv()),is){if(Ne.setValue(st,"toneMappingExposure",I.toneMappingExposure),Zt.needsLights&&ki(Mn,Ms),zt&&ct.fog===!0&&X.refreshFogUniforms(Mn,zt),X.refreshMaterialUniforms(Mn,ct,Mt,Tt,y.state.transmissionRenderTarget[R.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let tn=A,pn=0;for(let Mi of y.state.lightProbeGridArray)Mi.texture!==null&&(tn.textures[pn]=Mi.texture,tn.min[pn]=Mi.boundingBox.min,tn.max[pn]=Mi.boundingBox.max,tn.resolution[pn]=Mi.resolution,tn.intensity[pn]=Mi.intensity,pn++);for(let Mi in tn)tn[Mi].length=pn;Mn.probesSH.value=tn.textures,Mn.probesMin.value=tn.min,Mn.probesMax.value=tn.max,Mn.probesResolution.value=tn.resolution,Mn.probesIntensity.value=tn.intensity}Pr.upload(st,Oe(Zt),Mn,W)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Pr.upload(st,Oe(Zt),Mn,W),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ne.setValue(st,"center",lt.center),Ne.setValue(st,"modelViewMatrix",lt.modelViewMatrix),Ne.setValue(st,"normalMatrix",lt.normalMatrix),Ne.setValue(st,"modelMatrix",lt.matrixWorld),ct.uniformsGroups!==void 0){let tn=ct.uniformsGroups;for(let pn=0,Mi=tn.length;pn<Mi;pn++){let Du=tn[pn];Ft.update(Du,Pn),Ft.bind(Du,Pn)}}return Pn}function ki(R,$){R.ambientLightColor.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function me(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,$,ut){let ct=J.get(R);ct.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),J.get(R.texture).__webglTexture=$,J.get(R.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:ut,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ut=J.get(R);ut.__webglFramebuffer=$,ut.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,ut=0){F=R,G=$,N=ut;let ct=null,lt=!1,zt=!1;if(R){let Dt=J.get(R);if(Dt.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(st.FRAMEBUFFER,Dt.__webglFramebuffer),Z.copy(R.viewport),nt.copy(R.scissor),_t=R.scissorTest,U.viewport(Z),U.scissor(nt),U.setScissorTest(_t),Y=-1;return}else if(Dt.__webglFramebuffer===void 0)W.setupRenderTarget(R);else if(Dt.__hasExternalTextures)W.rebindTextures(R,J.get(R.texture).__webglTexture,J.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(Dt.__boundDepthTexture!==he){if(he!==null&&J.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(R)}}let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(zt=!0);let se=J.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(se[$])?ct=se[$][ut]:ct=se[$],lt=!0):R.samples>0&&W.useMultisampledRTT(R)===!1?ct=J.get(R).__webglMultisampledFramebuffer:Array.isArray(se)?ct=se[ut]:ct=se,Z.copy(R.viewport),nt.copy(R.scissor),_t=R.scissorTest}else Z.copy(yt).multiplyScalar(Mt).round(),nt.copy(Kt).multiplyScalar(Mt).round(),_t=ee;if(ut!==0&&(ct=T),U.bindFramebuffer(st.FRAMEBUFFER,ct)&&U.drawBuffers(R,ct),U.viewport(Z),U.scissor(nt),U.setScissorTest(_t),lt){let Dt=J.get(R.texture);st.framebufferTexture2D(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,ut)}else if(zt){let Dt=$;for(let Xt=0;Xt<R.textures.length;Xt++){let se=J.get(R.textures[Xt]);st.framebufferTextureLayer(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0+Xt,se.__webglTexture,ut,Dt)}}else if(R!==null&&ut!==0){let Dt=J.get(R.texture);st.framebufferTexture2D(st.FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_2D,Dt.__webglTexture,ut)}Y=-1};function bt(R){let $=J.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=le.textureFormatReadable(R.format),$.__typeReadable=le.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,ut,ct,lt,zt,Yt,Dt=0){if(!(R&&R.isWebGLRenderTarget)){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(Xt=Xt[Yt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let se=U.getBoundFramebuffer(st.READ_FRAMEBUFFER);U.bindFramebuffer(st.READ_FRAMEBUFFER,Xt);try{let he=R.textures[Dt],we=he.format,Qt=he.type;R.textures.length>1&&st.readBuffer(st.COLOR_ATTACHMENT0+Dt);let Se=bt(he);if(Se.__formatReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){ae("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ct&&ut>=0&&ut<=R.height-lt&&st.readPixels($,ut,ct,lt,Ct.convert(we),Ct.convert(Qt),zt)}finally{U.bindFramebuffer(st.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(R,$,ut,ct,lt,zt,Yt,Dt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=J.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Yt!==void 0&&(Xt=Xt[Yt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if($>=0&&$<=R.width-ct&&ut>=0&&ut<=R.height-lt){let se=U.getBoundFramebuffer(st.READ_FRAMEBUFFER);U.bindFramebuffer(st.READ_FRAMEBUFFER,Xt);let he=R.textures[Dt],we=he.format,Qt=he.type;R.textures.length>1&&st.readBuffer(st.COLOR_ATTACHMENT0+Dt);let Se=bt(he);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=st.createBuffer();st.bindBuffer(st.PIXEL_PACK_BUFFER,hn),st.bufferData(st.PIXEL_PACK_BUFFER,zt.byteLength,st.STREAM_READ),st.readPixels($,ut,ct,lt,Ct.convert(we),Ct.convert(Qt),0),st.bindBuffer(st.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(st.READ_FRAMEBUFFER,se);let $e=st.fenceSync(st.SYNC_GPU_COMMANDS_COMPLETE,0);return st.flush(),await nd(st,$e,4),st.bindBuffer(st.PIXEL_PACK_BUFFER,hn),st.getBufferSubData(st.PIXEL_PACK_BUFFER,0,zt),st.bindBuffer(st.PIXEL_PACK_BUFFER,null),st.deleteBuffer(hn),st.deleteSync($e),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ut=0){let ct=Math.pow(2,-ut),lt=Math.floor(R.image.width*ct),zt=Math.floor(R.image.height*ct),Yt=$!==null?$.x:0,Dt=$!==null?$.y:0;W.setTexture2D(R,0),U.activeTexture(st.TEXTURE0),st.copyTexSubImage2D(st.TEXTURE_2D,ut,0,0,Yt,Dt,lt,zt),U.unbindTexture()},this.copyTextureToTexture=function(R,$,ut=null,ct=null,lt=0,zt=0){let Yt,Dt,Xt,se,he,we,Qt,Se,hn,$e=R.isCompressedTexture?R.mipmaps[zt]:R.image;if(ut!==null)Yt=ut.max.x-ut.min.x,Dt=ut.max.y-ut.min.y,Xt=ut.isBox3?ut.max.z-ut.min.z:1,se=ut.min.x,he=ut.min.y,we=ut.isBox3?ut.min.z:0;else{let Ne=Math.pow(2,-lt);Yt=Math.floor(R.width*Ne),Dt=Math.floor(R.height*Ne),R.isDataArrayTexture?Xt=$e.depth:R.isData3DTexture?Xt=Math.floor($e.depth*Ne):Xt=1,se=0,he=0,we=0}ct!==null?(Qt=ct.x,Se=ct.y,hn=ct.z):(Qt=0,Se=0,hn=0);let Xe=Ct.convert($.format),Cn=Ct.convert($.type),Zt;$.isData3DTexture?(W.setTexture3D($,0),Zt=st.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(W.setTexture2DArray($,0),Zt=st.TEXTURE_2D_ARRAY):(W.setTexture2D($,0),Zt=st.TEXTURE_2D),U.activeTexture(st.TEXTURE0),U.pixelStorei(st.UNPACK_FLIP_Y_WEBGL,$.flipY),U.pixelStorei(st.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),U.pixelStorei(st.UNPACK_ALIGNMENT,$.unpackAlignment);let On=U.getParameter(st.UNPACK_ROW_LENGTH),Be=U.getParameter(st.UNPACK_IMAGE_HEIGHT),ys=U.getParameter(st.UNPACK_SKIP_PIXELS),Pn=U.getParameter(st.UNPACK_SKIP_ROWS),lo=U.getParameter(st.UNPACK_SKIP_IMAGES);U.pixelStorei(st.UNPACK_ROW_LENGTH,$e.width),U.pixelStorei(st.UNPACK_IMAGE_HEIGHT,$e.height),U.pixelStorei(st.UNPACK_SKIP_PIXELS,se),U.pixelStorei(st.UNPACK_SKIP_ROWS,he),U.pixelStorei(st.UNPACK_SKIP_IMAGES,we);let is=R.isDataArrayTexture||R.isData3DTexture,Ms=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let Ne=J.get(R),Mn=J.get($),ai=J.get(Ne.__renderTarget),tn=J.get(Mn.__renderTarget);U.bindFramebuffer(st.READ_FRAMEBUFFER,ai.__webglFramebuffer),U.bindFramebuffer(st.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let pn=0;pn<Xt;pn++)is&&(st.framebufferTextureLayer(st.READ_FRAMEBUFFER,st.COLOR_ATTACHMENT0,J.get(R).__webglTexture,lt,we+pn),st.framebufferTextureLayer(st.DRAW_FRAMEBUFFER,st.COLOR_ATTACHMENT0,J.get($).__webglTexture,zt,hn+pn)),st.blitFramebuffer(se,he,se+Yt,he+Dt,Qt,Se,Qt+Yt,Se+Dt,st.DEPTH_BUFFER_BIT,st.NEAREST);U.bindFramebuffer(st.READ_FRAMEBUFFER,null),U.bindFramebuffer(st.DRAW_FRAMEBUFFER,null)}else if(lt!==0||R.isRenderTargetTexture||J.has(R)){let Ne=J.get(R),Mn=J.get($);U.bindFramebuffer(st.READ_FRAMEBUFFER,C),U.bindFramebuffer(st.DRAW_FRAMEBUFFER,P);for(let ai=0;ai<Xt;ai++)is?st.framebufferTextureLayer(st.READ_FRAMEBUFFER,st.COLOR_ATTACHMENT0,Ne.__webglTexture,lt,we+ai):st.framebufferTexture2D(st.READ_FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_2D,Ne.__webglTexture,lt),Ms?st.framebufferTextureLayer(st.DRAW_FRAMEBUFFER,st.COLOR_ATTACHMENT0,Mn.__webglTexture,zt,hn+ai):st.framebufferTexture2D(st.DRAW_FRAMEBUFFER,st.COLOR_ATTACHMENT0,st.TEXTURE_2D,Mn.__webglTexture,zt),lt!==0?st.blitFramebuffer(se,he,se+Yt,he+Dt,Qt,Se,Qt+Yt,Se+Dt,st.COLOR_BUFFER_BIT,st.NEAREST):Ms?st.copyTexSubImage3D(Zt,zt,Qt,Se,hn+ai,se,he,Yt,Dt):st.copyTexSubImage2D(Zt,zt,Qt,Se,se,he,Yt,Dt);U.bindFramebuffer(st.READ_FRAMEBUFFER,null),U.bindFramebuffer(st.DRAW_FRAMEBUFFER,null)}else Ms?R.isDataTexture||R.isData3DTexture?st.texSubImage3D(Zt,zt,Qt,Se,hn,Yt,Dt,Xt,Xe,Cn,$e.data):$.isCompressedArrayTexture?st.compressedTexSubImage3D(Zt,zt,Qt,Se,hn,$e.width,$e.height,Xt,Xe,$e.data):st.texSubImage3D(Zt,zt,Qt,Se,hn,Yt,Dt,Xt,Xe,Cn,$e):R.isDataTexture?st.texSubImage2D(st.TEXTURE_2D,zt,Qt,Se,Yt,Dt,Xe,Cn,$e.data):R.isCompressedTexture?st.compressedTexSubImage2D(st.TEXTURE_2D,zt,Qt,Se,$e.width,$e.height,Xe,$e.data):st.texSubImage2D(st.TEXTURE_2D,zt,Qt,Se,Yt,Dt,Xe,Cn,$e);U.pixelStorei(st.UNPACK_ROW_LENGTH,On),U.pixelStorei(st.UNPACK_IMAGE_HEIGHT,Be),U.pixelStorei(st.UNPACK_SKIP_PIXELS,ys),U.pixelStorei(st.UNPACK_SKIP_ROWS,Pn),U.pixelStorei(st.UNPACK_SKIP_IMAGES,lo),zt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&st.generateMipmap(Zt),U.unbindTexture()},this.initRenderTarget=function(R){J.get(R).__webglFramebuffer===void 0&&W.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?W.setTextureCube(R,0):R.isData3DTexture?W.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?W.setTexture2DArray(R,0):W.setTexture2D(R,0),U.unbindTexture()},this.resetState=function(){G=0,N=0,F=null,U.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Xd={type:"change"},xu={type:"start"},jd={type:"end"},gc=new Rs,qd=new jn,ev=Math.cos(70*Os.DEG2RAD),xn=new it,Wn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_u=1e-6,_c=class extends Ua{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new it,this.cursor=new it,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:si.ROTATE,MIDDLE:si.DOLLY,RIGHT:si.PAN},this.touches={ONE:di.ROTATE,TWO:di.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new it,this._lastQuaternion=new kn,this._lastTargetPosition=new it,this._quat=new kn().setFromUnitVectors(t.up,new it(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new it,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new it,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iv.bind(this),this._onPointerDown=nv.bind(this),this._onPointerUp=sv.bind(this),this._onContextMenu=uv.bind(this),this._onMouseWheel=ov.bind(this),this._onKeyDown=lv.bind(this),this._onTouchStart=cv.bind(this),this._onTouchMove=hv.bind(this),this._onMouseDown=rv.bind(this),this._onMouseMove=av.bind(this),this._interceptControlDown=fv.bind(this),this._interceptControlUp=dv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Xd),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Wn:n>Math.PI&&(n-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new it(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new it(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(o),this.object.updateMatrixWorld(),a=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(gc.origin.copy(this.object.position),gc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gc.direction))<ev?this.object.lookAt(this.target):(qd.setFromNormalAndCoplanarPoint(this.object.up,this.target),gc.intersectPlane(qd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_u||this._lastTargetPosition.distanceToSquared(this.target)>_u?(this.dispatchEvent(Xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jd),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ze.DOLLY;break;case si.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}break;case si.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(xu)}function av(i){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ov(i){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(i.preventDefault(),this.dispatchEvent(xu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(jd))}function lv(i){this.enabled!==!1&&this._handleKeyDown(i)}function cv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case di.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(i),this.state=ze.TOUCH_ROTATE;break;case di.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(i),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case di.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ze.TOUCH_DOLLY_PAN;break;case di.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(xu)}function hv(i){switch(this._trackPointer(i),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ze.NONE}}function uv(i){this.enabled!==!1&&i.preventDefault()}function fv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ms(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new We;l.morphTargetsRelative=o;let h=0;for(let f=0;f<i.length;++f){let c=i[f],u=0,d=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in c.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(c.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in c.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(c.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(c.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=c.index.count;else if(c.attributes.position!==void 0)p=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,f),h+=p}}if(e){let f=0,c=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)c.push(d.getX(p)+f);f+=i[u].attributes.position.count}l.setIndex(c)}for(let f in r){let c=Yd(r[f]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,c)}for(let f in a){let c=a[f][0].length;if(c!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<c;++u){let d=[];for(let x=0;x<a[f].length;++x)d.push(a[f][x][u]);let p=Yd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(p)}}}return l}function Yd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let c=f.isInterleavedBufferAttribute?En:f.gpuType;if(s===-1&&(s=c),s!==c)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new An(a,e,n),l=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute){let c=l/e;for(let u=0,d=f.count;u<d;u++)for(let p=0;p<e;p++){let x=f.getComponent(u,p);o.setComponent(u+c,p,x)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var pv=new Float64Array(1),Jb=new Int32Array(pv.buffer);var xc=class extends Es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ge;t.deleteAttribute("uv");let e=new Ve({side:mn}),n=new Ve,s=new Pa(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ni(t,n,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new oe(t,Nr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let h=new oe(t,Nr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let f=new oe(t,Nr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let c=new oe(t,Nr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let u=new oe(t,Nr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new oe(t,Nr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Nr(i){return new Aa({color:0,emissive:16777215,emissiveIntensity:i})}var $d=(i,t,e)=>Math.max(t,Math.min(e,i)),mv=Math.PI/180,ue={mate:0,fus:1,ala:2,cola:3,motor:4,caucho:5,vidrio:6,muro:7,techo:8,luz:9,lamina:10,acero:11,aspa:17},Za=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],vc=i=>{let t=Math.hypot(i[0],i[1],i[2])||1;return[i[0]/t,i[1]/t,i[2]/t]},Zd={0:[.55,.05,0],1:[.3,.08,0],2:[.42,.2,0],3:[.32,.05,0],4:[.3,.08,0],5:[.92,0,0],6:[.1,.35,0],7:[.8,0,0],8:[.85,0,0],9:[.5,0,1.4],10:[.42,.3,0],11:[.32,.65,0],17:[.5,.1,0]};function Jd(){let i=[],t=[],e=[],n=[],s={P:i,N:t,C:e,I:n,get n(){return i.length/3},v(r,a,o){return i.push(r[0],r[1],r[2]),t.push(a[0],a[1],a[2]),e.push(o[0],o[1],o[2],o[3]||0),i.length/3-1},cara(r,a,o,l,h,f){let c=vc(Za([a[0]-r[0],a[1]-r[1],a[2]-r[2]],[o[0]-r[0],o[1]-r[1],o[2]-r[2]]));c[0]*f[0]+c[1]*f[1]+c[2]*f[2]<0&&(c=[-c[0],-c[1],-c[2]]);let u=s.v(r,c,h);s.v(a,c,h),s.v(o,c,h),n.push(u,u+1,u+2),l&&(s.v(l,c,h),n.push(u,u+2,u+3))},reja(r,a,o,l,h,f,c){let u=[];for(let x=0;x<=a;x++)for(let m=0;m<=o;m++)u.push(r(x,m));let d=(x,m)=>u[(f?(x+a)%a:$d(x,0,a))*(o+1)+(c?(m+o)%o:$d(m,0,o))],p=s.n;for(let x=0;x<=a;x++)for(let m=0;m<=o;m++){let g=u[x*(o+1)+m],M=d(x-1,m),w=d(x+1,m),A=d(x,m-1),b=d(x,m+1),y=Za([w[0]-M[0],w[1]-M[1],w[2]-M[2]],[b[0]-A[0],b[1]-A[1],b[2]-A[2]]),_=h(g,x,m);Math.hypot(...y)<1e-7&&(y=_),y=vc(y),y[0]*_[0]+y[1]*_[1]+y[2]*_[2]<0&&(y=[-y[0],-y[1],-y[2]]),s.v(g,y,typeof l=="function"?l(x,m):l)}for(let x=0;x<a;x++)for(let m=0;m<o;m++){let g=p+x*(o+1)+m;n.push(g,g+1,g+o+2,g,g+o+2,g+o+1)}},caja(r,a,o,l,h,f,c,u){let d=(p,x,m)=>[p,x,m];s.cara(d(r,o,h),d(a,o,h),d(a,l,h),d(r,l,h),c,[0,0,-1]),s.cara(d(r,o,f),d(a,o,f),d(a,l,f),d(r,l,f),c,[0,0,1]),s.cara(d(r,o,h),d(r,o,f),d(r,l,f),d(r,l,h),c,[-1,0,0]),s.cara(d(a,o,h),d(a,o,f),d(a,l,f),d(a,l,h),c,[1,0,0]),s.cara(d(r,l,h),d(a,l,h),d(a,l,f),d(r,l,f),u||c,[0,1,0]),s.cara(d(r,o,h),d(a,o,h),d(a,o,f),d(r,o,f),c,[0,-1,0])},rueda(r,a,o,l,h,f=14){s.reja((c,u)=>{let d=c/f*2*Math.PI,p=[[.55,-.5],[.93,-.5],[1,-.32],[1,.32],[.93,.5],[.55,.5]][u];return[r+p[1]*h,a+Math.sin(d)*l*p[0],o+Math.cos(d)*l*p[0]]},f,5,[.05,.05,.055,ue.caucho],(c,u,d)=>[d<2?-1:d>3?1:0,c[1]-a,c[2]-o],1);for(let c of[-1,1]){let u=s.v([r+c*h*.3,a,o],[c,0,0],[.6,.62,.65,ue.acero]);for(let d=0;d<=f;d++){let p=d/f*2*Math.PI;s.v([r+c*h*.48,a+Math.sin(p)*l*.56,o+Math.cos(p)*l*.56],[c,0,0],[.5,.52,.55,ue.acero]),d&&n.push(u,u+d,u+d+1)}}},barra(r,a,o,l,h,f=8){let c=vc([a[0]-r[0],a[1]-r[1],a[2]-r[2]]),u=vc(Za(c,Math.abs(c[1])>.9?[1,0,0]:[0,1,0])),d=Za(c,u);s.reja((p,x)=>{let m=p/f*2*Math.PI,g=x?a:r,M=x?l:o;return[0,1,2].map(w=>g[w]+(u[w]*Math.cos(m)+d[w]*Math.sin(m))*M)},f,1,h,p=>{let x=(p[0]-r[0])*c[0]+(p[1]-r[1])*c[1]+(p[2]-r[2])*c[2];return[0,1,2].map(m=>p[m]-r[m]-c[m]*x)},1)},cinta(r,a,o,l=0){let h=[0,1,0];for(let f=0;f<r.length;f++){let c=r[f],u=r[f+1];if(u){let d=Math.hypot(u[0]-c[0],u[1]-c[1]);if(!d)continue;let p=-(u[1]-c[1])/d*a/2,x=(u[0]-c[0])/d*a/2;s.cara([c[0]+p,l,c[1]+x],[u[0]+p,l,u[1]+x],[u[0]-p,l,u[1]-x],[c[0]-p,l,c[1]-x],o,h)}if(f&&u){let d=s.v([c[0],l,c[1]],h,o);for(let p=0;p<=8;p++){let x=p*Math.PI/4;s.v([c[0]+Math.cos(x)*a/2,l,c[1]+Math.sin(x)*a/2],h,o),p&&n.push(d,d+p,d+p+1)}}}}};return s}var gv=[[/^(31|32)[0-9NQ]|^CS2/,1.98],[/^73|^7M|^75|^72/,1.88],[/^76/,2.52],[/^77/,3.1],[/^78/,2.88],[/^3[34]/,2.82],[/^35/,2.98],[/^74/,3.25],[/^388/,3.6],[/^M1F/,3],[/^M8|^100|^70M/,1.66],[/^E[79]0/,1.5],[/^CR/,1.35],[/^ER|^EM2/,1.14],[/^AT|^DH[47T]/,1.42]];function Kd(i,t,e){let n=Jd(),s=i.l,r=i.b,a=gv.find(B=>B[0].test(t)),o=i.w||(a?a[1]:Math.max(.75,s*.05)),l=i.high,h=s<18,f=i.yc||(l?o+(h?.8:1.05):o*1.62+(h?.25:.5)),c=e?32:14,u=[.86,.87,.88,ue.fus],d=[.56,.58,.61,ue.ala],p=[.86,.87,.88,ue.motor],x=[.55,.57,.6,ue.acero],m=[.04,.045,.05,ue.mate],g=Math.min(3.3*o,s*.2),M=Math.min(6.4*o,s*.36),w=[],A=e?[0,.004,.018,.045,.085,.14,.21,.3,.4,.52,.66,.82,1]:[0,.02,.09,.22,.45,1],b=e?[.12,.26,.4,.54,.68,.8,.9,.97,1]:[.3,.6,.85,1];for(let B of A)w.push([-s/2+B*g,B,0]);for(let B of[.33,.66])w.push([-s/2+g+(s-g-M)*B,1,0]);w.push([s/2-M,1,0]);for(let B of b)w.push([s/2-M+B*M,1,B]);let y=([B,J,W])=>{if(J<1){let S=Math.sqrt(1-(1-J)**2),v=-.24*o,D=Math.min(1,J*1.02),V=v+(o-v)*(.62*Math.pow(S,1.05)+.38*D*D*(3-2*D)),z=v-(o+v)*Math.pow(S,.92);return[B,o*Math.pow(S,1.06),V,z]}return[B,o*(1-.94*Math.pow(W,1.75)),o*(1-.1*W*W),-o+Math.pow(W,1.45)*o*1.78]},_=w.map(y);n.reja((B,J)=>{let[W,S,v,D]=_[B],V=J/c*2*Math.PI-Math.PI/2,z=(v+D)/2,X=(v-D)/2;return[Math.cos(V)*S,f+z+Math.sin(V)*X,W]},_.length-1,c,u,(B,J,W)=>{let S=W/c*2*Math.PI-Math.PI/2;return[Math.cos(S),Math.sin(S),J<2?-3+J*2:0]},0,1),n.fus=[_.length,c+1],e&&(n.barra([0,f+o*.78,s/2-.05],[0,f+o*.8,s/2+.25],o*.1,o*.08,m,8),l||n.reja((B,J)=>{let W=B/8,S=Math.PI+J/10*Math.PI,v=Math.sin(W*Math.PI);return[Math.cos(S)*o*(.98+.12*Math.sqrt(v)),f-o*.3+Math.sin(S)*o*(.7+.16*Math.sqrt(v))*Math.min(1,.55+v),-s*.17+W*s*.27]},8,10,d,B=>[B[0],B[1]-f,0]));let E=e?18:8,L=(B,J,W,S)=>{if(n.reja((D,V)=>{let[z,X,et,tt,rt]=B[D],pt=V/E*2*Math.PI,St=.5*(1+Math.cos(pt)),H=5*rt*tt*(.2969*Math.sqrt(St)-.126*St-.3516*St*St+.2843*St*St*St-.1036*St**4)*(Math.sin(pt)>=0?1:-1)+(W?0:tt*.02*4*St*(1-St));return W?[H,z,et+St*tt]:[S*z-(X.n||0)*H*S,(X.y??X)+H*(1-(X.n||0)*.6),et+St*tt]},B.length-1,E,J,(D,V,z)=>{let X=z/E*2*Math.PI,et=Math.sin(X)>=0?1:-1,tt=Math.cos(X);return W?[et,0,tt*.1]:[0,et,tt*.1]},0,1),B[B.length-1][3]>.3&&!W){let D=n.n}},I=Math.tan((i.sw||27)*mv),k=r/2,O=l?-s*.075:-s*.215,T=l?f+o*.86:f-o*.6,C=l?.02:.095,P=l?r*.092:r*.185,G=l?r*.09:r*.108,N=l?r*.052:r*.04,F=l?.45:.37,Y=B=>l?O+(B>F?(B-F)*k*.06:0):O+B*k*I,Q=B=>B<F?P+(G-P)*B/F:G+(N-G)*(B-F)/(1-F),Z=B=>T+B*k*C+(l?0:B*B*k*.03),nt=e?[0,.12,F,.55,.75,.9,.965]:[0,F,.965],_t=nt.map(B=>[B*k,Z(B),Y(B),Q(B),l?.15:.135-.035*B]),at=!l&&!i.nose&&s>17&&!/^(73[2-9F]|72|M8|100|70M|ER|CR19)/.test(t),mt=at?Math.min(2.6,r*.062):0,vt=Z(.965),Tt=Y(.965),Mt=Q(.965);at?_t.push([k*.985,{y:vt+mt*.12,n:.4},Tt+mt*.25,Mt*.86,.09],[k*.996,{y:vt+mt*.45,n:.95},Tt+mt*.55,Mt*.62,.08],[k,{y:vt+mt,n:1},Tt+mt*.98,Mt*.34,.07]):_t.push([k*.99,Z(.99),Y(.99)+Mt*.12,Mt*.7,.08],[k,Z(1),Y(1)+Mt*.3,Mt*.3,.05]);for(let B of[1,-1])L(_t,J=>at&&J>=_t.length-2?[1,1,1,ue.cola]:d,0,B);if(e&&!l&&!i.nose&&s>25)for(let B of[1,-1])for(let J of[.2,.44,.62]){let W=B*J*k,S=Z(J)-Q(J)*.045,v=Y(J)+Q(J)*.62,D=Q(J)*.62;n.reja((V,z)=>{let X=V/6,et=z/8*2*Math.PI,tt=Math.sin(X*Math.PI)**.6*r*.0062;return[W+Math.cos(et)*tt,S-tt*.6+Math.sin(et)*tt*1.5,v+X*D]},6,8,d,V=>[V[0]-W,V[1]-S,0],0,1)}let Ut=i.rear||l,Jt=l?r*.145:s>60?s*.142:s*.158,yt=f+o*.72,Kt=l?r*.15:s*.158,ee=l?s*.3:s*.485-Kt*1.28,Pt=Ut?.62:.8,jt=[1,1,1,ue.cola];L([[yt-o*.3,0,ee-Kt*.12,Kt*1.15,.1],[yt+Jt*.12,0,ee+Jt*.12*Pt,Kt*.98,.1],[yt+Jt*.55,0,ee+Jt*.55*Pt,Kt*.7,.095],[yt+Jt*.96,0,ee+Jt*.96*Pt,Kt*.42,.09],[yt+Jt,0,ee+Jt*Pt+Kt*.05,Kt*.3,.03]],jt,1),e&&n.cara([.06,f+o*.93,ee-Kt*.75],[.06,f+o*.9,ee+Kt*.1],[.03,yt+Jt*.14,ee+Jt*.14*Pt+Kt*.02],null,jt,[1,0,0]);let te=l?r*.15:Ut?r*.17:r*.178,Ae=l?r*.062:s*.098,qt=Ut?ee+Jt*Pt-Ae*.05:s*.5-Ae*1.75,He=Ut?yt+Jt*.97:f+o*.42;for(let B of[1,-1])L([[0,He,qt,Ae,.1],[te*.5,He+te*.045,qt+te*.5*(Ut?.35:.62),Ae*.72,.1],[te*.96,He+te*.09,qt+te*.96*(Ut?.35:.62),Ae*.42,.09],[te,He+te*.095,qt+te*(Ut?.35:.62)+Ae*.08,Ae*.28,.04]],Ut?d:[.8,.81,.82,ue.ala],0,B);let ne=(B,J,W,S,v,D=e?24:10)=>n.reja((V,z)=>{let X=z/D*2*Math.PI;return[B+Math.cos(X)*S[V][1],J+Math.sin(X)*S[V][1],W+S[V][0]]},S.length-1,D,v,(V,z)=>{let X=S[Math.max(0,z-1)],et=S[Math.min(S.length-1,z+1)],tt=et[0]-X[0],rt=et[1]-X[1],pt=Math.hypot(V[0]-B,V[1]-J)||1,St=tt<0?-1:1;return[(V[0]-B)/pt*Math.abs(tt)*St,(V[1]-J)/pt*Math.abs(tt)*St,-rt*St]},0,1),Qe=(B,J,W,S,v)=>{ne(B,J,W,[[v*.3,S*.8],[v*.06,S*.8],[0,S*.86]],[.32,.33,.35,ue.mate]),ne(B,J,W,[[0,S*.86],[-v*.012,S*.91],[v*.015,S*.965]],[.8,.81,.83,ue.acero]),ne(B,J,W,[[v*.015,S*.965],[v*.16,S],[v*.4,S*.99],[v*.66,S*.86],[v*.74,S*.8]],p),ne(B,J,W,[[v*.66,S*.62],[v*.8,S*.52],[v*.92,S*.42]],x),ne(B,J,W,[[v*.86,S*.3],[v*1.02,S*.04]],[.3,.29,.28,ue.acero]);let D=n.v([B,J,W+v*.22],[0,0,-1],m),V=e?24:10;for(let z=0;z<=V;z++){let X=z/V*2*Math.PI;n.v([B+Math.cos(X)*S*.8,J+Math.sin(X)*S*.8,W+v*.22],[0,0,-1],m),z&&n.I.push(D,D+z,D+z+1)}if(e){for(let z=0;z<20;z++){let X=z/20*2*Math.PI,et=X+.2;n.cara([B+Math.cos(X)*S*.24,J+Math.sin(X)*S*.24,W+v*.17],[B+Math.cos(X)*S*.79,J+Math.sin(X)*S*.79,W+v*.17],[B+Math.cos(et)*S*.79,J+Math.sin(et)*S*.79,W+v*.21],[B+Math.cos(et)*S*.24,J+Math.sin(et)*S*.24,W+v*.21],[.26,.27,.29,ue.acero],[-Math.sin(X)*.5,Math.cos(X)*.5,-1])}ne(B,J,W,[[v*.07,.02],[v*.12,S*.15],[v*.18,S*.25]],[.1,.1,.11,ue.mate],12)}ne(B,J,W,[[v*.72,S*.8],[v*.72,S*.55]],m)},De=(B,J,W,S)=>{for(let v=0;v<6;v++){let D=v*Math.PI/3,V=Math.cos(D),z=Math.sin(D),X=S*.075;n.cara([B+V*S*.12-z*X,J+z*S*.12+V*X,W-.06],[B+V*S*.12+z*X,J+z*S*.12-V*X,W+.06],[B+V*S+z*X,J+z*S-V*X,W+.03],[B+V*S-z*X,J+z*S+V*X,W-.03],[.1,.1,.11,ue.aspa],[0,0,-1])}ne(B,J,W,[[-S*.22,.01],[-S*.1,S*.1],[S*.06,S*.13]],[.7,.71,.73,ue.acero],10)};if(i.rear){let B=Math.max(.45,s*.021),J=s*.125,W=f+o*.42,S=o+B*1.22,v=s*.5-M*.86;for(let D of[1,-1])Qe(D*S,W,v,B,J),n.caja(Math.min(D*o*.6,D*(S-B*.8)),Math.max(D*o*.6,D*(S-B*.8)),W-.1,W+.1,v+J*.25,v+J*.75,d)}else if(!i.nose)for(let B of i.epos||[.33])for(let J of[1,-1]){let W=J*B*k;if(i.prop){let S=Math.max(.42,r*.021),v=l?Z(B)-S*.55:Z(B)+.05,D=Y(B)-r*.085,V=r*.072;ne(W,v,D,[[0,S*.5],[.25,S*.82],[r*.05,S],[r*.13,S*.95],[r*.185,S*.35]],p,14),De(W,v,D,V)}else{let S=r*.0325*(i.epos&&i.epos.length>1?.8:1),v=S*3.9,D=Math.max(S+.5,Z(B)-S*1.28),V=Y(B)-v*.56;Qe(W,D,V,S,v);let z=.14,X=Z(B)+Q(B)*.02;for(let et of[z,-z])n.cara([W+et,D+S*.92,V+v*.16],[W+et,D+S*.7,V+v*.72],[W+et,X-Q(B)*.05,Y(B)+Q(B)*.55],[W+et,X,Y(B)+Q(B)*.03],d,[et,0,0]);n.cara([W+z,D+S*.92,V+v*.16],[W-z,D+S*.92,V+v*.16],[W-z,X,Y(B)+Q(B)*.03],[W+z,X,Y(B)+Q(B)*.03],d,[0,1,-.3])}}i.nose&&De(0,f,-s/2-.1,r*.085),i.rear3&&Qe(0,yt+Jt*.3,s*.27,s*.026,s*.15);let sn=n.I.length,st=r>45,be=h?.28:st?.62:.52,_e=-s/2+Math.min(5.2,s*.135),le=-s*.005,U=l?o*1.35:Math.max(o*1.25,r*.105);n.barra([0,f-o*.6,_e+.1],[0,be*.8,_e],.13,.09,x,8);for(let B of[1,-1])n.rueda(B*be*.55,be*.72,_e,be*.72,be*.42,e?14:8);for(let B of[1,-1]){let J=B*U;n.barra([B*(l?o*.8:U*.98),l?f-o*.5:Z(U/k)-.1,le-.1],[J,be,le],.17,.13,x,8),e&&n.barra([B*o*.5,l?f-o*.7:T,le],[J,be*1.9,le],.08,.08,x,6);let W=st?s>70&&/^77|^74|^388/.test(t)?[-1.45,0,1.45]:[-.75,.75]:[0];st&&n.barra([J,be,le+W[0]],[J,be,le+W[W.length-1]],.13,.13,x,6);for(let S of W)for(let v of[1,-1])n.rueda(J+v*be*.75,be,le+S,be,be*.72,e?16:8)}return{g:n,n0:sn,ojo:[f+o*.4,s/2-o*1.15],yc:f,r:o,L:s,B:r,pta:[-o*.98,f-o*.42,-s/2+(h?o*2.6:Math.min(o*2.5,6.6))],ala:[Y(.33),Z(.33)],nz:g/o,co:M}}var gs={};{let i=[.86,.6,.05,ue.mate],t=[.86,.87,.88,ue.mate],e=[.06,.065,.07,ue.mate],n=[.1,.16,.2,ue.vidrio],s=[.42,.44,.47,ue.mate],r=[.1,.28,.55,ue.mate],a=[.66,.68,.7,ue.lamina],o=[.65,.1,.08,ue.mate],l=(c,u)=>{let d=Jd();u(d),gs[c]=d},h=(c,u,d,p=.45,x=.3)=>{for(let m of[u,-u])for(let g of d)c.rueda(m,p,g,p,x,10)},f=(c,u,d,p,x,m,g)=>{c.caja(-u,u,d,d+(p-d)*.45,x,m,g),c.caja(-u*.96,u*.96,d+(p-d)*.45,p-.08,x+.12,m-.05,n),c.caja(-u,u,p-.08,p,x+.05,m,g)};l("tractor",c=>{c.caja(-1.35,1.35,.35,1.15,-2.9,2.9,i),c.caja(-1.2,1.2,1.15,1.35,-2.7,.6,s),f(c,1,1.15,2.15,.8,2.3,i),h(c,1.2,[-1.9,1.9],.55,.4),c.caja(-.9,.9,.7,.9,2.9,2.98,e),c.caja(-.12,.12,2.15,2.35,1.4,1.6,[1,.5,0,ue.luz])}),l("barra",c=>{c.barra([0,.55,-2.1],[0,.5,2.1],.09,.09,o,6),c.caja(-.35,.35,.4,.65,-2.3,-2.05,i),h(c,.3,[.4],.18,.12)}),l("banda",c=>{c.caja(-1,1,.4,1.1,-3.2,2.6,t),f(c,.5,1.1,1.9,1.4,2.5,t),h(c,.9,[-2.1,1.7],.42,.3),c.cara([-.5,3.1,-4.6],[.5,3.1,-4.6],[.5,1,3.6],[-.5,1,3.6],e,[0,1,.3]);for(let u of[.52,-.52])c.barra([u,3.2,-4.6],[u,1.1,3.6],.08,.08,i,6)}),l("carros",c=>{c.caja(-.75,.75,.35,1,-6.6,-4.4,i),f(c,.65,1,1.8,-5.3,-4.4,i),h(c,.65,[-6,-4.9],.36,.25);for(let u=0;u<3;u++){let d=-3.6+u*3.3;c.caja(-.8,.8,.45,.6,d,d+2.7,s),c.caja(-.78,.78,.6,1.85,d+.1,d+2.6,[.5,.53,.57,ue.lamina]),c.caja(-.82,.82,1.85,1.95,d,d+2.7,r),h(c,.68,[d+.4,d+2.2],.25,.16),c.barra([0,.45,d-.7],[0,.45,d],.05,.05,e,5)}}),l("mula",c=>{c.caja(-.75,.75,.35,1,-1.35,1.15,i),f(c,.65,1,1.85,-.2,1.1,i),h(c,.65,[-.85,.65],.36,.25)}),l("carreta",c=>{c.caja(-.8,.8,.45,.6,-1.35,1.35,s),c.caja(-.78,.78,.6,1.85,-1.25,1.25,[.5,.53,.57,ue.lamina]),c.caja(-.82,.82,1.85,1.95,-1.35,1.35,r),h(c,.68,[-.95,.95],.25,.16),c.barra([0,.45,-2],[0,.45,-1.35],.05,.05,e,5)}),l("dolly",c=>{c.caja(-1.3,1.3,.35,.55,-1.7,1.7,s),c.caja(-1.2,1.2,.55,2.55,-1.55,1.5,[.7,.72,.75,ue.lamina]),h(c,1.1,[-1.2,1.2],.26,.18),c.barra([0,.45,-2.4],[0,.45,-1.7],.05,.05,e,5)}),l("gasolina",c=>{f(c,1.2,.75,2.75,-4.6,-2.7,t),c.reja((u,d)=>{let p=d/14*2*Math.PI;return[Math.cos(p)*1.22,2+Math.sin(p)*.95,-2.4+u*6.6]},1,14,t,u=>[u[0],u[1]-2,0],0,1);for(let u of[-2.4,4.2])c.caja(-1.05,1.05,1.3,2.7,u-.03,u+.03,t);c.caja(-1.23,1.23,1.75,2,-1.5,3.4,o),c.caja(-1.1,1.1,.7,1.05,-4.4,4.2,e),h(c,1.05,[-3.8,1.6,2.9],.5,.35)}),l("comida",c=>{f(c,1.15,.7,2.5,-4.2,-2.5,t),c.caja(-1.1,1.1,.65,.9,-4,3.2,e),h(c,1,[-3.3,1.9],.48,.32);for(let u of[.8,-.8])c.barra([u,1,-1.4],[u,2.9,2.4],.09,.09,s,5),c.barra([u,1,2.4],[u,2.9,-1.4],.09,.09,s,5);c.caja(-1.2,1.2,2.9,5,-2.2,3.1,[.8,.82,.84,ue.lamina]),c.caja(-1.1,1.1,2.8,2.95,-3.6,-2.2,s)}),l("planta",c=>{c.caja(-.8,.8,.5,1.7,-1.5,1.4,i),c.caja(-.81,.81,.8,1.4,-1.2,.2,s),h(c,.7,[-1,.9],.32,.2),c.barra([0,.5,-1.5],[0,.4,-2.6],.05,.05,e,5)}),l("escalera",c=>{c.caja(-1,1,.45,1,-2.6,3.6,t),f(c,.95,1,2,2.5,3.6,t),h(c,.9,[-1.6,2.8],.42,.3);for(let u=0;u<14;u++)c.caja(-.75,.75,1+u*.18,1.12+u*.18,2.2-u*.32,2.55-u*.32,s);for(let u of[.8,-.8])c.cara([u,1.05,2.5],[u,2,2.5],[u,4.55,-2.2],[u,3.6,-2.2],a,[u,0,0]);c.caja(-.85,.85,3.4,3.55,-3.6,-2.1,s);for(let u of[.85,-.85])c.caja(u-.03,u+.03,3.55,4.6,-3.6,-2.1,a)}),l("bus",c=>{c.caja(-1.45,1.45,.35,1.15,-6.8,6.8,r),c.caja(-1.43,1.43,1.15,2.55,-6.78,6.78,n),c.caja(-1.45,1.45,2.55,3.05,-6.8,6.8,t);for(let u=-6.8;u<6.9;u+=2.26)for(let d of[1.44,-1.44])c.caja(d-.03,d+.03,1.15,2.55,u-.09,u+.09,t);h(c,1.25,[-4.2,4.1],.5,.35)}),l("cargador",c=>{c.caja(-1.7,1.7,.4,.95,-4.4,4.6,i),c.caja(-1.75,1.75,3,3.25,-4.7,-2.4,s),c.caja(-1.7,1.7,2.95,3.15,-1.9,4.4,s);for(let u of[1.45,-1.45])c.barra([u,.95,-1.6],[u,2.95,3.6],.12,.12,i,5),c.barra([u,.95,3.6],[u,2.95,-1.6],.12,.12,i,5),c.barra([u,.95,-3.5],[u,3,-3.5],.14,.14,i,5);f(c,.5,3.25,4.7,-4.4,-3.4,t),h(c,1.5,[-3.2,3.2],.5,.4),c.caja(-1.35,1.35,3.15,5.1,-1.2,1.9,[.72,.74,.76,ue.lamina])}),l("contenedor",c=>{for(let u=0;u<2;u++){let d=-3.6+u*3.8;c.caja(-1.3,1.3,.35,.55,d,d+3.4,s),c.caja(-1.2,1.2,.55,2.55,d+.15,d+3.2,[.7,.72,.75,ue.lamina]),h(c,1.1,[d+.5,d+2.9],.26,.18)}}),l("persona",c=>{for(let u of[.1,-.1])c.caja(u-.075,u+.075,0,.82,-.08,.08,[.06,.08,.14,ue.mate]);c.caja(-.22,.22,.8,1.42,-.13,.13,[.75,.95,.1,ue.mate]),c.caja(-.225,.225,1.02,1.1,-.135,.135,[.9,.9,.9,ue.mate]);for(let u of[.27,-.27])c.caja(u-.05,u+.05,.8,1.4,-.07,.07,[.95,.42,.04,ue.mate]);c.reja((u,d)=>{let p=u/8*2*Math.PI,x=(d/4-.5)*Math.PI;return[Math.cos(p)*Math.cos(x)*.12,1.58+Math.sin(x)*.14,Math.sin(p)*Math.cos(x)*.12]},8,4,[.92,.92,.9,ue.mate],u=>[u[0],u[1]-1.58,u[2]],1)}),l("cono",c=>{c.caja(-.18,.18,0,.04,-.18,.18,e),c.barra([0,.04,0],[0,.7,0],.13,.03,[.95,.25,.03,ue.mate],8),c.barra([0,.36,0],[0,.5,0],.092,.065,[.92,.92,.92,ue.mate],8)}),l("tunel",c=>{let u=[.74,.76,.78,ue.lamina];c.caja(-1.5,1.5,-.25,.05,-1,0,s);for(let d of[1.5,-1.5])c.cara([d,.05,-1],[d,.05,0],[d,.95,0],[d,.95,-1],u,[d,0,0]),c.cara([d*.97,.95,-1],[d*.97,.95,0],[d*.97,2.15,0],[d*.97,2.15,-1],n,[d,0,0]),c.cara([d,2.15,-1],[d,2.15,0],[d,2.7,0],[d,2.7,-1],u,[d,0,0]);c.cara([-1.55,2.7,-1],[1.55,2.7,-1],[1.55,2.7,0],[-1.55,2.7,0],[.8,.82,.84,ue.lamina],[0,1,0]),c.cara([-1.5,-.25,-1],[1.5,-.25,-1],[1.5,-.25,0],[-1.5,-.25,0],s,[0,-1,0])}),l("cabina",c=>{let u=[.78,.8,.82,ue.lamina];c.reja((p,x)=>{let m=p/12*2*Math.PI;return[Math.cos(m)*1.95,x?2.85:-.25,Math.sin(m)*1.95]},12,1,u,p=>[p[0],0,p[2]],1);let d=c.v([0,3.05,0],[0,1,0],u);for(let p=0;p<=12;p++){let x=p/12*2*Math.PI;c.v([Math.cos(x)*1.95,2.85,Math.sin(x)*1.95],[0,1,0],u),p&&c.I.push(d,d+p,d+p+1)}c.caja(-1.55,1.55,-.2,2.65,-2.6,-1.4,e),c.caja(-1.35,1.35,0,2.5,-2.66,-2.55,[.85,.7,.45,ue.luz])}),l("pata",c=>{c.caja(-1.2,-.95,0,1,-.15,.15,s),c.caja(.95,1.2,0,1,-.15,.15,s)}),l("bogie",c=>{c.caja(-1.3,1.3,.45,.75,-.3,.3,i);for(let u of[.95,-.95])c.rueda(u,.45,0,.45,.35,12)}),l("rotonda",c=>{c.reja((d,p)=>{let x=d/14*2*Math.PI;return[Math.cos(x)*2.3,p?7.9:4,Math.sin(x)*2.3]},14,1,[.8,.82,.84,ue.lamina],d=>[d[0],0,d[2]],1);let u=c.v([0,8.2,0],[0,1,0],a);for(let d=0;d<=14;d++){let p=d/14*2*Math.PI;c.v([Math.cos(p)*2.3,7.9,Math.sin(p)*2.3],[0,1,0],a),d&&c.I.push(u,u+d,u+d+1)}c.barra([0,0,0],[0,4.1,0],.75,.75,[.6,.61,.62,ue.muro],10)})}function zs(i={}){let t=new Ve({vertexColors:!0,side:Ze,...i});return t.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 aca;varying vec3 vAca;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vAca=aca;`),e.fragmentShader=`varying vec3 vAca;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor=vAca.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAca.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*vAca.z;")},t.customProgramCacheKey=()=>"mundo",t}function Bi(i,t=()=>!0,e,n){let s=[],r=[],a=[],o=[],l=[],h=[],f=new Map,c=e||((x,m,g)=>[x,m,g]),u=x=>{let m=f.get(x);return m!==void 0||(m=s.length/3,f.set(x,m),s.push(...c(i.P[x*3],i.P[x*3+1],i.P[x*3+2])),r.push(...c(i.N[x*3],i.N[x*3+1],i.N[x*3+2],1)),a.push(i.C[x*4],i.C[x*4+1],i.C[x*4+2]),o.push(...Zd[i.C[x*4+3]]||Zd[0]),n&&l.push(...n(x))),m};for(let x=0;x<i.I.length;x+=3){let m=i.I[x],g=i.I[x+1],M=i.I[x+2];if(!t(i.C[m*4+3],m))continue;m=u(m),g=u(g),M=u(M);let w=[s[g*3]-s[m*3],s[g*3+1]-s[m*3+1],s[g*3+2]-s[m*3+2]],A=[s[M*3]-s[m*3],s[M*3+1]-s[m*3+1],s[M*3+2]-s[m*3+2]],b=Za(w,A);b[0]*(r[m*3]+r[g*3]+r[M*3])+b[1]*(r[m*3+1]+r[g*3+1]+r[M*3+1])+b[2]*(r[m*3+2]+r[g*3+2]+r[M*3+2])<0?h.push(m,M,g):h.push(m,g,M)}let d=new We,p=(x,m,g)=>d.setAttribute(x,new ge(m,g));return p("position",s,3),p("normal",r,3),p("color",a,3),p("aca",o,3),n&&p("uv",l,2),d.setIndex(h),d}var yc=class{constructor(t,e,n=16){this.m={};for(let s in gs){let r=new ni(Bi(gs[s]),e,s==="cono"?90:n);r.frustumCulled=!1,r.count=0,r.castShadow=s!=="cono",r.instanceMatrix.setUsage(Fs),t.add(r),this.m[s]=r}}empieza(){for(let t in this.m)this.m[t].count=0}pon(t,e,n,s,r,a=0){let o=this.m[t],l=o.count;if(l>=o.instanceMatrix.count)return;let h=Math.hypot(s,r)||1,f=-s/h,c=-r/h,u=o.instanceMatrix.array,d=l*16;u[d]=c,u[d+1]=0,u[d+2]=-f,u[d+3]=0,u[d+4]=0,u[d+5]=1,u[d+6]=0,u[d+7]=0,u[d+8]=f,u[d+9]=0,u[d+10]=c,u[d+11]=0,u[d+12]=e,u[d+13]=a,u[d+14]=n,u[d+15]=1,o.count=l+1}termina(){for(let t in this.m){let e=this.m[t];e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0}}};var bu={LA:["LATAM","#2a0f87","#e4003b"],"4C":["LATAM","#2a0f87","#e4003b"],AV:["avianca","#d3222a","#d3222a"],JA:["JetSMART","#0e2a5c","#e4002b"],P5:["Wingo","#5a2d91","#5a2d91"],CM:["Copa Airlines","#14509f","#14509f"],DL:["DELTA","#0b1f3f","#a71930"],LH:["Lufthansa","#0b2359","#0b2359"],UX:["AirEuropa","#1f6fb2","#1f6fb2"],DM:["arajet","#5b2a86","#e2527a"],VE:["CLIC","#0c8f6e","#0c8f6e"],"9R":["SATENA","#1a4f8b","#1a4f8b"],AA:["American","#5f6b76","#0d5aa7"],UA:["UNITED","#0b3b8c","#0b3b8c"],IB:["IBERIA","#c8102e","#c8102e"],AF:["AIRFRANCE","#0b2359","#0b2359"],KL:["KLM","#00a1de","#00a1de"],AM:["AEROMEXICO","#0b2343","#0b2343"],TK:["TURKISH","#c70a0c","#c70a0c"],AC:["AIR CANADA","#111","#d22630"],NK:["spirit","#222","#f5d000"],B6:["jetBlue","#003876","#003876"]},vu={};function _v(i,t,e,n){let s=(bu[i]?i:"")+e;if(vu[s])return vu[s];let r=2048,a=512,o=document.createElement("canvas");o.width=r,o.height=a;let l=o.getContext("2d"),[h,f,c]=bu[i]||["","#5a6672","#5a6672"];l.fillStyle="#f5f6f7",l.fillRect(0,0,r,a),l.fillStyle="#cfd4d8",l.fillRect(0,0,r,a*.1),l.fillRect(0,a*.9,r,a*.1);let u=p=>Math.asin(Math.max(-1,Math.min(1,p/n)))/(2*Math.PI)+.25;for(let p of[0,1]){l.save(),p&&(l.translate(r,0),l.rotate(Math.PI),l.translate(0,-a));let x=p?M=>r-M*r:M=>M*r,m=M=>a-M*a;l.fillStyle=c,l.beginPath(),[[.8,u(-n*.95)],[.9,.5],[1,.5],[1,0],[.86,0]].forEach(([M,w],A)=>l[A?"lineTo":"moveTo"](x(M),m(w))),l.fill(),l.fillStyle="#17202b";for(let M=t?.11:.15;M<(t?.83:.8);M+=.53/e*(t?1.05:1)){let w=x(M);l.beginPath(),l.roundRect(w-3.4,m(u(n*.36)),6.8,(u(n*.36)-u(n*.15))*a,3),l.fill()}l.strokeStyle="#8b939b",l.lineWidth=2;for(let M of t?[7/e,.33,.62,.85]:[5/e,.84]){let w=1/e*r;l.strokeRect(x(M)-w/2,m(u(n*.62)),w,(u(n*.62)-u(-n*.3))*a)}if(h){l.fillStyle=f,l.textBaseline="middle",l.textAlign="left";let M=Math.min(.34,h.length*.034)*r,w=.115*a;l.font=`700 ${w}px system-ui,sans-serif`;let A=l.measureText(h).width,b=p?x(t?.16:.185)-M:x(t?.16:.185);l.save(),l.translate(b,m(u(n*.66))),l.scale(M/A,1),l.fillText(h,0,0),l.restore()}l.fillStyle="#10161e";for(let M of[[[.0165,.493],[.0285,.493],[.0305,.425],[.0205,.42]],[[.0215,.412],[.0315,.417],[.0365,.372],[.028,.362]],[[.0295,.357],[.0375,.366],[.0425,.35],[.0365,.338]]])l.beginPath(),M.forEach(([w,A],b)=>l[b?"lineTo":"moveTo"](x(w),m(A))),l.closePath(),l.fill();l.restore()}let d=new fi(o);return d.colorSpace=on,d.anisotropy=8,vu[s]=d}var xv={A319:["319",33.8,35.8,25,.33],A320:["320",37.6,35.8,25,.33],A321:["321",44.5,35.8,25,.33],B737:["73H",39.5,34.3,25,.31],B7M8:["7M8",39.5,35.9,25,.31],B788:["788",56.7,60.1,32,.35],B789:["789",62.8,60.1,32,.35],A332:["332",58.8,60.3,30,.33],A333:["333",63.7,60.3,30,.33],A359:["359",66.8,64.8,31,.34],B763:["763",54.9,47.6,31,.33],B772:["772",63.7,60.9,31,.33]};function Qd(i,t){let e=(i||"").toUpperCase(),n=/\bA ?(319|320|321|332|333|359)/.exec(e);return n?"A"+n[1]:/A33\d/.test(e)?"A332":/A35\d/.test(e)?"A359":/787-?(9|10)|B789/.test(e)?"B789":/787|B78/.test(e)?"B788":/B76|767/.test(e)?"B763":/B77|777/.test(e)?"B772":/MAX|7M8/.test(e)?"B7M8":/B73|737/.test(e)?"B737":t?"B788":"A320"}var yu={},Mu=null;function vv(i){if(yu[i])return yu[i];let[t,e,n,s,r]=xv[i],a=e>50,o=a?5.4:3.95,l=Kd({l:e,b:n,sw:s,epos:[r],yc:o},t,1),h=l.g,[f,c]=h.fus,u=(p,x,m,g)=>g?[-p,x,-m]:[-p,x,-m-e/2],d=p=>p===ue.cola;return yu[i]={l:e,b:n,r:l.r,yc:o,ancho:a,fus:Bi(h,(p,x)=>x<f*c,u,p=>[(h.P[p*3+2]+e/2)/e,1-p%c/(c-1)]),cola:Bi(h,(p,x)=>x>=f*c&&d(p),u),res:Bi(h,(p,x)=>x>=f*c&&!d(p),u)}}function tp(i){let t=vv(i),e=new rn,{l:n,r:s,ancho:r}=t;Mu=Mu||zs();let a=new Ve({color:"#fff",roughness:.3,metalness:.06}),o=new Ve({color:"#5a6672",roughness:.32,side:Ze});for(let[l,h]of[[t.fus,a],[t.cola,o],[t.res,Mu]]){let f=new oe(l,h);f.castShadow=!0,f.matrixAutoUpdate=!1,e.add(f)}return e.userData={tipo:i,r:s,l:n,b:t.b,ancho:r,p:r?7:5,ponAero(l){e.userData.al!==l&&(e.userData.al=l,a.map=_v(l,r,n,s),a.needsUpdate=!0,o.color.set((bu[l]||[])[2]||"#5a6672"))}},e.userData.ponAero(""),e}var fe={22:{x:5.8,s:-1,r:1,fijo:[[6.4,-30.2],[-22,-39.7]],D:[-28,-39],f:[.707,.707],esc:[4,-5.5]},24:{x:44.4,s:-1,r:1,fijo:[[44.4,-37.5]],D:[37,-43],f:[0,1],esc:[7,0]},27:{x:132,s:-1,r:-1,fijo:[[132,-39.5]],D:[124.5,-45],f:[0,1],esc:[7,0]},17:{x:28.5,s:1,r:1,fijo:[[28.5,36]],D:[36,41.5],f:[0,-1],esc:[-7,0]},15:{x:94.4,s:1,r:1,fijo:[[94.4,34]],D:[102,40],f:[0,-1],esc:[-7,0]},19:{x:5.8,s:1,r:0,fijo:[[6.4,33],[-8.5,33]],D:[-14,53],f:[1,0],esc:[0,-7]},20:{x:0,s:0,r:0,fijo:[[-21,0]],D:[-26.5,5],f:[1,0],esc:[0,-7]}},gi=26,Je={B6:{x:1.6,z:-6,e:"z",a:3.2},B7:{x:1.6,z:7.6,e:"z",a:3.2},B5:{x:40.5,z:-11.95,e:"x",a:4.7},B3:{x:55.4,z:-11.15,e:"x",a:6.3},B1:{x:143.3,z:-11,e:"x",a:6.6},B8:{x:23.3,z:12.15,e:"x",a:4.3},B9:{x:55.4,z:11.3,e:"x",a:6},B10:{x:132.5,z:11.4,e:"x",a:5.8},B4:{x:50.85,z:-.7,e:"z",a:5.3},B2:{x:127.5,z:6.1,e:"z",a:7},A21:{x:36,z:-9.6,e:"z",a:1.8},A18:{x:36,z:10,e:"z",a:1.8}},Re={A16:{x:33.8,z:-3.9,e:"x",a:2.2},A17:{x:37,z:-1.6,e:"z",a:2.2},A22:{x:37,z:2.4,e:"z",a:2.2},A23:{x:33.8,z:4.1,e:"x",a:2.8},A13:{x:46.8,z:-5.9,e:"z",a:2.4},A10:{x:80.7,z:-5.9,e:"z",a:2.4}},Sn={A24:{x:47.3,z:5.8,e:"z",a:2.4},A20:{x:95,z:5.8,e:"z",a:2.4},A1:{x:129.8,z:-6.8,e:"z",a:2.4},A12:{x:49.5,z:-4.75,e:"x",a:2.2},A28:{x:82,z:5.8,e:"z",a:2.4},A3:{x:96.4,z:-1.7,e:"x",a:2.4},A4:{x:96.4,z:-4.8,e:"x",a:2.2},A5:{x:94,z:2.4,e:"z",a:2.4},A27:{x:65.3,z:4.1,e:"x",a:3.3},A29:{x:86.4,z:4.1,e:"x",a:3.3}},Rn={A14:{x:33.8,z:-12.9,e:"x",a:1.8},A15:{x:33.8,z:-7.2,e:"x",a:1.8},A7:{x:88.6,z:-7.6,e:"x",a:1.8},A8:{x:88.6,z:-12.9,e:"x",a:1.8}},Fr={x:5.1,A:[4.9,7.6],B:[-1.35,1.35]},Ke={PA:{x:5.1,z:6.25,e:"x",a:2.6},PB:{x:5.1,z:0,e:"x",a:2.6}},vn={};for(let i in fe){let t=fe[i];vn["D"+i]=t.s?{x:t.x,z:t.s*14.3,e:"z",a:2.6,f:0,p:i}:{x:0,z:0,e:"x",a:2.6,f:0,p:i},t.r&&(vn["E"+i]={x:t.x,z:t.s*14.3,e:"z",a:2.6,f:1,p:i})}var Ja={T:[[0,3.2,-6,2.2]],P:[[0,3.2,2.2,7.6]],R0:[[0,3.2,-14.3,-6],[3.2,40.5,-14.3,-9.6]],R1:[[40.5,55.4,-14.3,-9.6],[48.2,53.5,-9.6,-.7]],R2:[[55.4,92,-14.3,-8],[92,124,-14.3,-5.3],[124,143.3,-14.3,-7.7],[124,131,-7.7,6.1]],R3:[[143.3,150,-14.3,-7.7]],L0:[[0,3.2,7.6,14.3],[3.2,23.3,10,14.3]],L1:[[23.3,55.4,10,14.3],[48.2,53.5,-.7,10]],L2:[[55.4,92,8.3,14.3],[92,124,7.1,14.3],[124,132.5,8.5,14.3],[124,131,6.1,8.5]],L3:[[132.5,150,8.5,14.3]],H:[[3.2,39.6,-9.6,10]]},ep={R:[[0,-12],[38,-12],[56,-11.2],[89,-11.2],[93,-12.4],[122,-12.4],[126,-11],[150,-11]],L:[[0,12.15],[52,12.15],[57,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[150,11.4]]},Ur=(i,t)=>{let e=ep[i];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let s=e[n-1],r=e[n];return s[1]+(r[1]-s[1])*(t-s[0])/(r[0]-s[0])}return e[e.length-1][1]};function yv(i,t,e){let n=[[t,Ur(i,t),0,0,1.3]],s=ep[i].filter(r=>r[0]>Math.min(t,e)+.5&&r[0]<Math.max(t,e)-.5);e<t&&s.reverse();for(let r of s)n.push([r[0],r[1],0,0,1.3]);return n.push([e,Ur(i,e),0,0,1.3]),n}function np(i,t){let e=fe[i],n=t?-.1:-1.25,s=e.fijo,r=e.s*16.5,a=[];a.push([e.D[0],e.D[1],0,n,.25]);for(let o=s.length-1;o>=0;o--)a.push([s[o][0],s[o][1],0,o===s.length-1?n*.45:n*.2,.7]);return e.s?a.push([e.x,r,0,0,.7],[e.x,e.s*14.3,0,0,.6]):a.push([0,0,0,0,.6]),a}function ip(i,t,e,n){let s=np(i,t),r=s.length,a,o=fe[i];o.s?(a={s:o.s<0?"R":"L",x:o.x},s.push([o.x,Ur(a.s,o.x),0,0,1])):(a={s:"T",x:1.6},s.push([1.6,0,0,0,.5]));let l=h=>{let f=yv(a.s,a.x,h);f.shift(),s.push(...f),a.x=h};for(let h of n){let f=Je[h];if(f)if(h==="B6"||h==="B7"){let c=h==="B6"?"R":"L";a.s==="T"?(s.push([f.x,f.z,0,0,.8],[1.6,Ur(c,1.6),0,0,1]),a={s:c,x:1.6}):(l(1.6),s.push([f.x,f.z,0,0,.8]),a={s:"T",x:1.6})}else if(f.e==="z"){l(f.x);let c=a.s==="R"?"L":"R";s.push([f.x,f.z,0,0,.85],[f.x,Ur(c,f.x),0,0,1.2]),a={s:c,x:f.x}}else l(f.x),s[s.length-1][1]=f.z,s[s.length-1][4]=.85}return a.s==="T"&&(a={s:e[e.length-1]==="R3"?"R":"L",x:1.6},s.push([1.6,Ur(a.s,1.6),0,0,1])),l(150),{P:s,tope:r-1}}var Ce={22:{f:1,r:[.3,33.6,-14,-1.7],bl:[{a:-3.4,x0:10.5,x1:31.5,z0:-12.6,z1:-5.2}],g:5.8},24:{f:1,r:[34.1,88.4,-14,-6.1],bl:[{a:-7.1,x0:50,x1:87,z0:-12.9,z1:-8.6}],g:44.4},27:{f:1,r:[88.8,143,-14,-7],bl:[{a:-8,x0:92,x1:126,z0:-12.9,z1:-9.4}],g:132},17:{f:1,r:[22.1,61.8,6,14],bl:[{a:7,x0:35,x1:60,z0:8.5,z1:12.9}],g:28.5},15:{f:1,r:[62.2,97,6,14],bl:[{a:7,x0:64.5,x1:88,z0:8.5,z1:12.9}],g:94.4},P:{f:0,r:[3.3,35.9,-9.5,9.9],bl:[{a:-2.3,x0:8,x1:34.5,z0:-8.7,z1:-3.8},{a:3,x0:8,x1:34.5,z0:4.5,z1:9.2}],g:5}},Or=3.3;function sp(i){let t=[];for(let r of i.bl)for(let a=r.x0;a<=r.x1+.01;a+=Or)for(let o of[-1,1])for(let l=r.z0;l<=r.z1+.01;l+=.62)t.push([a+o*1.15,l,a+o*.42,o,r.a,1]);let e=7,n=()=>(e=e*16807%2147483647)/2147483647;for(let r=t.length-1;r>0;r--){let a=Math.floor(n()*(r+1));[t[r],t[a]]=[t[a],t[r]]}let s=t.length;for(let r=0;r<160;r++){let a=i.bl[r%i.bl.length],o=a.x0-1.4+n()*(a.x1-a.x0),l=(n()-.5)*1.3;t.push([o,a.a+l,o,n()*6.28,a.a,0])}return t.sillas=s,t}var xe=(i,t,e=1)=>[i,t,1,0,e];function Mc(i,t){let e=[xe(150,11.6,1.6),xe(99,11.6,1.4),xe(99,4.1,.75)],n=[xe(150,-3.6,1.8),xe(103,-3.6,1.4),xe(98,-4.8,.7),xe(96.4,-4.8,.7)];if(i==="27")return[xe(150,-3.6,1.8),xe(129.8,-3.6,1),xe(129.8,-6.8,.7),xe(129.8,-8,.4)];if(i==="15")return[...e,xe(95,4.1,.8),xe(95,5.8,.7),xe(95,7,.4)];let s=t==="nal"?e:[xe(150,-3.6,1.8),xe(100,-3.4,1.2),xe(98,-1.7,.7),xe(94,-1.7,.6),xe(94,2.4,.7),xe(94,4.1,.7)],r=[...s,xe(37,4.1,.7),xe(37,2.4,.6)];if(i==="17")return t==="nal"?[...e,xe(33.8,4.1,.8),xe(31.5,4.1,.5),xe(31.5,7,.4)]:[...s,xe(47.3,4.1,.7),xe(47.3,5.8,.7),xe(47.3,7,.4)];let a=t==="nal"?[...r,xe(37,-1.6,.6)]:[...n,xe(49.5,-4.75,.6)];return i==="22"?[...a,xe(37,t==="nal"?-3.9:-4.3,.6),xe(33.8,-3.9,.6),xe(32.6,-3.9,.4)]:i==="24"?t==="nal"?[...a,xe(37,-4.6,.6),xe(46.8,-4.6,.6),xe(46.8,-5.9,.7),xe(46.8,-7.1,.4)]:[...n,xe(80.7,-4.8,.7),xe(80.7,-5.9,.7),xe(80.7,-7.1,.4)]:[...r,xe(37,.4,.4),xe(32.6,.4,.3),[22.6,.4,0,0,.3],[20.4,.4,0,0,.4]]}var rp=i=>{let t={...Re,...Sn};return Object.keys(t).filter(e=>i.some(n=>n[2]>.9&&Math.hypot(n[0]-t[e].x,n[1]-t[e].z)<.3))};function ap(i,t,e,n){let s=fe[i],r=[];if(i==="20")r.push([6.9,n,0,0,.4],[6.9,0,0,0,.4],[5.1,0,0,0,.5],[1.6,0,0,0,.6]);else if(i==="19")r.push([6.9,n,0,0,.4],[6.9,6.25,0,0,.4],[5.1,6.25,0,0,.5],[1.6,6.25,0,0,.6],[1.6,7.6,0,0,.8],[1.6,12.15,0,0,1],[5.8,12.15,0,0,.8]);else{let o=s.x,l=s.s,h=s.r,f=c=>l*c;r.push([o,n+l*.6,1,0,.3],[o,f(12),1,0,.35],[o,f(14.3),1,0,.5],[o,f(17.6),1,0,.6],[o+h*2.2,f(17.6),1,0,.6],[o+h*(2.2+gi),f(17.6),.5,0,.6],[o+h*(3.6+gi),f(17.6),.5,0,.4],[o+h*(3.6+gi),f(15.5),.5,0,.4],[o+h*(2.2+gi),f(15.5),.5,0,.6],[o+h*2.2,f(15.5),0,0,.6])}let a=np(i,t).reverse();if(s.r&&a.splice(0,1),e){let o=s.fijo[s.fijo.length-1],[l,h]=s.esc;a.pop(),a.push([o[0]+l*.25,o[1]+h*.25,0,-.6,.4],[o[0]+l*1.5,o[1]+h*1.5,0,-4.7,.4],[o[0]+l*2,o[1]+h*2,0,-4.7,.4])}return r.push(...a),r}function zi(i){let t=i.length,e=new Float32Array(t),n=[],s=(r,a)=>{let o=a[0]-r[0],l=a[1]-r[1],h=Math.hypot(o,l)||1;return[o/h,l/h]};for(let r=1;r<t;r++)e[r]=e[r-1]+Math.hypot(i[r][0]-i[r-1][0],i[r][1]-i[r-1][1],(i[r][2]-i[r-1][2])*4+i[r][3]-i[r-1][3]);for(let r=0;r<t;r++){let a=r?s(i[r-1],i[r]):s(i[0],i[1]),o=r<t-1?s(i[r],i[r+1]):a,l=-(a[1]+o[1]),h=a[0]+o[0],f=Math.hypot(l,h);if(f<.3)l=-a[1],h=a[0];else{let c=Math.max(.6,f/2);l=l/f/c,h=h/f/c}n.push([l*i[r][4],h*i[r][4]])}return{P:i,S:e,O:n,L:e[t-1]}}function Qi(i,t,e,n){let{P:s,S:r,O:a}=i,o=1,l=s.length;for(t=Math.max(0,Math.min(i.L,t));o<l-1&&r[o]<t;)o++;let h=s[o-1],f=s[o],c=r[o]>r[o-1]?(t-r[o-1])/(r[o]-r[o-1]):0,u=a[o-1],d=a[o],p=h[0]+u[0]*e,x=h[1]+u[1]*e,m=f[0]+d[0]*e,g=f[1]+d[1]*e;return n.x=p+(m-p)*c,n.z=x+(g-x)*c,n.f=h[2]+(f[2]-h[2])*c,n.h=h[3]+(f[3]-h[3])*c,n.g=Math.atan2(m-p,g-x),n}var _i=13.15,nn=14.05,Mv=[[150,-14.3],[158,-26.8],[672.1,-35.1],[912.2,-35.6],[912.5,-6],[858,-4.4],[858,8.4],[759.3,9],[685.6,-3.5],[600.7,9.5],[589.6,31.1],[589.6,66.4],[406.6,67.1],[396.3,68.1],[387.2,72.9],[377.5,83.3],[372.5,94.9],[373,187.7],[314.9,188.8],[315.5,238.1],[354.8,237.4],[357,329.9],[247.8,332.2],[-6.3,332.9],[-7,293.9],[64.3,291.3],[226.7,289.7],[242.2,286.3],[255.7,279.6],[265.2,272.2],[272.4,265.3],[277.5,257.1],[282.9,245.6],[285.7,234.1],[285.3,159.8],[287.3,82.7],[285.9,64.6],[283.8,54.5],[280.4,47.1],[275.5,39.2],[268.5,31.7],[260.8,25.2],[252.7,19.7],[243.3,15.1],[228.3,14.3],[150,14.3]];function op(i,t,e,n,s){let r=new rn,a=new i;s.add(r);let o=(T,C={})=>new Ve({color:T,roughness:.5,...C}),l=T=>(T.wrapS=T.wrapT=wi,T),h=l(t(64,64,(T,C)=>{let P=T.createLinearGradient(0,0,C,0);P.addColorStop(0,"#c9ccce"),P.addColorStop(.12,"#f3f4f4"),P.addColorStop(.5,"#eceeee"),P.addColorStop(.88,"#f3f4f4"),P.addColorStop(1,"#b9bdc0"),T.fillStyle=P,T.fillRect(0,0,C,C)})),f=l(t(256,256,(T,C)=>{T.fillStyle="#d3d5d5",T.fillRect(0,0,C,C);for(let P=0;P<900;P++){let G=180+Math.random()*50|0;T.fillStyle=`rgba(${G},${G},${G},.18)`,T.fillRect(Math.random()*C,Math.random()*C,3,14)}T.fillStyle="#a9adaf";for(let P=0;P<8;P++)T.fillRect(P*32,0,2,C);T.fillRect(0,0,C,2)})),c={blanco:o("#eef0f0",{roughness:.42,metalness:.12}),lamina:o("#ffffff",{map:h,roughness:.42,metalness:.2}),techo:o("#ffffff",{map:f,roughness:.75}),alero:o("#dfe1e1",{roughness:.8}),vid:o("#24435a",{roughness:.07,metalness:.55,emissive:"#ffdca6",emissiveIntensity:0}),aire:o("#b4b9bb",{roughness:.6,metalness:.25}),rej:o("#4b5155",{roughness:.8}),puenteV:zs()},u={vid:c.vid.clone(),blanco:c.blanco.clone(),techo:c.techo.clone(),muro:o("#a9acad",{roughness:.85})},d=(T,C,P,G,N,F,Y,Q=1)=>{let Z=new Ge(Math.abs(P-C),Math.abs(N-G),Math.abs(Y-F));Z.translate((C+P)/2,(G+N)/2,(F+Y)/2);let nt=Z.attributes.position,_t=Z.attributes.normal,at=Z.attributes.uv;for(let mt=0;mt<nt.count;mt++){let vt=Math.abs(_t.getX(mt))>.5?nt.getZ(mt):nt.getX(mt),Tt=Math.abs(_t.getY(mt))>.5?nt.getZ(mt):nt.getY(mt);at.setXY(mt,vt/Q,Tt/Q)}a.pon(T,Z)},p=4.7,x=4.7+4;for(let T of[-1,1]){let C=(P,G)=>T<0?[-G,-P]:[P,G];for(let[P,G]of[[p-.62,p+.12],[x-1,x+.12]])d(c.blanco,-.35,150,P,G,...C(14.3,14.3+.38));for(let[P,G]of[[p+.12,x-1],[x+.12,_i]])d(c.vid,0,150,P,G,...C(14.3+.07,14.3+.13));for(let P=0;P<=150;P+=3.8)if(!Object.values(fe).some(G=>G.s===T&&Math.abs(G.x-P)<1.9))for(let[G,N]of[[p+.12,x-1],[x+.12,_i]])d(c.blanco,P-.05,P+.05,G,N,...C(14.3+.13,14.3+.3));d(c.blanco,-2,150,_i,nn,...C(14.3+1.5,14.3+2)),d(c.alero,-2,150,_i,_i+.08,...C(14.3-.2,14.3+1.9))}for(let[T,C]of[[p-.62,p+.12],[x-1,x+.12]])d(c.blanco,-.4,0,T,C,-14.3-.38,14.3+.38);for(let[T,C]of[[p+.12,x-1],[x+.12,_i]]){d(c.vid,-.13,-.07,T,C,-14.3,T<x?-1.35:14.3),T<x&&d(c.vid,-.13,-.07,T,C,1.35,14.3);for(let P=-14.3;P<=14.3;P+=3.575)(Math.abs(P)>1.5||T>x)&&d(c.blanco,-.3,-.13,T,C,P-.05,P+.05)}d(c.blanco,-2,-1.5,_i,nn,-14.3-2,14.3+2),d(c.alero,-2,.2,_i,_i+.08,-14.3,14.3),d(c.techo,-1.6,150,nn-.25,nn-.12,-14.3-1.6,14.3+1.6,6);for(let T=9;T<136;T+=18)d(c.blanco,T,T+13,nn-.12,nn+.55,-1.5,1.5),d(c.vid,T+.25,T+12.75,nn+.55,nn+.72,-1.25,1.25);[[14,-8,5],[33,8.5,4],[41,8.5,3],[58,-9,6],[76,8,5],[87,-8.5,3.4],[104,8.6,6],[121,-8.4,5],[134,8.2,3.6]].forEach(([T,C,P])=>{d(c.aire,T,T+P,nn-.1,nn+1.5,C-1.3,C+1.3),d(c.rej,T+.3,T+P-.3,nn+.3,nn+1.2,C-1.33,C+1.33);for(let G=T+1;G<T+P-.6;G+=1.7){let N=new bn(.6,.6,.18,14);N.translate(G,nn+1.58,C),a.pon(c.rej,N)}});for(let T of[-5.2,5.2])d(c.aire,6,142,nn-.1,nn+.22,T-.3,T+.3);for(let T in fe){let C=fe[T];if(!C.r)continue;let P=C.s,G=C.r>0?C.x-2.3:C.x-gi-4.5,N=C.r>0?C.x+gi+4.5:C.x+2.3,F=(Q,Z)=>P<0?[-Z,-Q]:[Q,Z],Y=19;for(let[Q,Z,nt]of[[c.lamina,p-.9,p+.75],[c.vid,p+.75,p+2.1],[c.lamina,p+2.1,x+.75],[c.vid,x+.75,x+2.1],[c.lamina,x+2.1,x+3]]){d(Q,G,N,Z,nt,...F(Y-.12,Y));for(let _t of[G,N])d(Q,_t-(_t===N?.12:0),_t+(_t===G?.12:0),Z,nt,...F(14.3+.4,Y))}d(c.blanco,G-.2,N+.2,x+3,x+3.2,...F(14.3+.35,Y+.25)),d(c.alero,G,N,p-.95,p-.88,...F(14.3+.35,Y))}let m=(T,C,P,G,N,F,Y)=>{let Q=P[0]-C[0],Z=P[2]-C[2],nt=Math.hypot(Q,Z)||1,_t=new Ge(N-G,Y-F,nt),at=_t.attributes.uv,mt=_t.attributes.position,vt=_t.attributes.normal;for(let Tt=0;Tt<mt.count;Tt++)at.setXY(Tt,mt.getZ(Tt)*1.4,mt.getY(Tt));_t.translate((G+N)/2,(F+Y)/2,0),_t.rotateX(-Math.atan2(P[1]-C[1],nt)),_t.rotateY(Math.atan2(Q,Z)),_t.translate((C[0]+P[0])/2,(C[1]+P[1])/2,(C[2]+P[2])/2),a.pon(T,_t)},g=(T,C,P,G)=>{let N=Bi(gs[T]),F=new oe(N,c.puenteV);return F.position.set(C,P,G),F.castShadow=!0,r.add(F),F};for(let T in fe){let C=fe[T],P=[C.s?[C.x,4.7,C.s*(C.r?18.9:14.3+.3)]:[-.3,4.7,0]];C.fijo.forEach((N,F)=>P.push([N[0],4.7-(F===C.fijo.length-1?.5:.2),N[1]]));for(let N=1;N<P.length;N++){let F=P[N-1],Y=P[N];for(let Q of[-1,1]){let Z=Q<0?[-1.5,-1.4]:[1.4,1.5];m(c.lamina,F,Y,...Z,-.4,.85),m(c.vid,F,Y,...Z,.85,2.05),m(c.lamina,F,Y,...Z,2.05,2.8)}m(c.blanco,F,Y,-1.62,1.62,2.8,2.95),m(c.alero,F,Y,-1.5,1.5,-.55,-.4)}let G=P[P.length-1];g("rotonda",G[0],G[1]-4.25,G[2]),P.length>2&&g("rotonda",P[1][0],P[1][1]-4.25,P[1][2]).scale.set(.86,.985,.86)}a.a(r);for(let T of r.children)T.castShadow=!1,T.renderOrder=3;let M={},w=Bi(gs.tunel,void 0,(T,C,P)=>[-T,C,-P]),A=Bi(gs.cabina),b=Bi(gs.bogie);for(let T in fe){let C=new oe(w,c.puenteV),P=new oe(w,c.puenteV),G=new oe(A,c.puenteV),N=new oe(b,y());C.renderOrder=P.renderOrder=G.renderOrder=3;for(let F of[C,P,G,N])F.castShadow=!0;r.add(C,P,G),n.add(N),M[T]={t:C,t2:P,c:G,r:N}}function y(){return y.m=y.m||zs()}function _(T,C,P,G){let N=M[T],F=[G[1],-G[0]],Y=[P[0]+F[0]*2.62,P[1],P[2]+F[1]*2.62],Q=Y[0]-C[0],Z=Y[1]-C[1],nt=Y[2]-C[2],_t=Math.hypot(Q,nt),at=Math.hypot(_t,Z),mt=Math.atan2(Q,nt),vt=-Math.atan2(Z,_t),Tt=.52;N.t.position.set(...C),N.t.rotation.set(vt,mt,0,"YXZ"),N.t.scale.set(1.04,1.05,at*(Tt+.06)),N.t2.position.set(C[0]+Q*Tt,C[1]+Z*Tt,C[2]+nt*Tt),N.t2.rotation.set(vt,mt,0,"YXZ"),N.t2.scale.set(.92,.96,at*(1-Tt)),N.c.position.set(...Y),N.c.rotation.y=Math.atan2(F[0],F[1]),N.r.position.set(C[0]+Q*.74,0,C[2]+nt*.74),N.r.rotation.y=mt}let E=new oe(new Ge(152,nn,14.3*2+3.6),new an({colorWrite:!1,depthWrite:!1}));E.position.set(150/2-1,nn/2,0),E.castShadow=!0,s.add(E);let L=new rn;s.add(L);{let T=Mv,C=new br(T.map(nt=>new Nt(nt[0],-nt[1]))),P=new i,G=(nt,_t,at,mt)=>T.forEach((vt,Tt)=>{if(Tt===T.length-1)return;let Mt=T[(Tt+1)%T.length],Ut=Mt[0]-vt[0],Jt=Mt[1]-vt[1],yt=Math.hypot(Ut,Jt),Kt=Jt/yt*_t,ee=-Ut/yt*_t,Pt=[vt[0]+Kt,vt[1]+ee],jt=[Mt[0]+Kt,Mt[1]+ee],te=new We,Ae=[Pt[0],at,Pt[1],jt[0],at,jt[1],jt[0],mt,jt[1],Pt[0],at,Pt[1],jt[0],mt,jt[1],Pt[0],mt,Pt[1]];te.setAttribute("position",new ge(Ae,3)),te.setAttribute("uv",new ge([0,0,yt/6,0,yt/6,1,0,0,yt/6,1,0,1],2)),te.computeVertexNormals(),P.pon(nt,te)});for(let nt in u)u[nt].side=Ze;G(u.muro,0,0,p-.6),G(u.blanco,.35,p-.6,p+.12),G(u.vid,.1,p+.12,x-1),G(u.blanco,.35,x-1,x+.12),G(u.vid,.1,x+.12,_i),G(u.blanco,1.9,_i,nn);let N=new Sa(C);N.rotateX(-Math.PI/2),N.translate(0,nn-.1,0);let F=N.attributes.uv,Y=N.attributes.position;for(let nt=0;nt<F.count;nt++)F.setXY(nt,Y.getX(nt)/6,Y.getZ(nt)/6);P.pon(u.techo,N);let Q=[[300,20],[366,20],[366,300],[300,300]],Z=(nt,_t,at,mt,vt,Tt,Mt)=>P.caja(nt,_t,at,mt,vt,Tt,Mt);Z(u.vid,300,366,nn,20.4,-22,308),Z(u.blanco,297,369,20.4,21.8,-25,311),Z(u.vid,420,900,nn,17.6,-26,-4),Z(u.blanco,418,902,17.6,18.8,-28,-2);for(let nt=165;nt<290;nt+=18)Z(u.vid,nt,nt+13,nn,nn+.7,-8,-5);for(let nt=30;nt<290;nt+=24)Z(u.vid,308,358,21.8,22.8,nt,nt+3);for(let nt=20;nt<240;nt+=18)Z(u.vid,nt,nt+13,nn,nn+.7,309,312);P.a(L)}let I={blanco:.1,lamina:.05,techo:.035,alero:0,vid:.03,aire:.05,rej:.03,puenteV:.1},k=-1;function O(T){if(T!==k){k=T;for(let C in I){let P=c[C],G=Math.pow(1-T,1.35)*(1-I[C])+I[C],N=T>.01;P.transparent!==N&&(P.transparent=N,P.needsUpdate=!0),P.opacity=C==="vid"?G*.86+0:G,C==="vid"&&!P.transparent&&(P.transparent=!0,P.needsUpdate=!0),P.depthWrite=!N,P.visible=P.opacity>.004}}}return O(0),{C:r,Q:L,ponTrans:O,ponTunel:_,noche(T){c.vid.emissiveIntensity=.55*T,u.vid.emissiveIntensity=.6*T},som:E}}var bv=280,wu={22:[-8,-7,0,-1,-1,0],24:[14,-25,1,0,0,-1],27:[84,-25,1,0,0,-1],17:[48,25,1,0,0,1],15:[113,25,1,0,0,1],19:[11,41,0,1,-1,0],20:[-8,9,0,1,-1,0]},lp=[["tractor",0],["banda",4],["planta",7.4],["comida",11],["gasolina",14.8],["carros",18.2]],Tu=Math.hypot,Au=(i,t,e)=>Math.max(t,Math.min(e,i));function Sv(i){for(let e=0;e<3;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1],o=Tu(a[0]-r[0],a[1]-r[1]),l=Math.min(.25,5/(o||1));s&&n.push([r[0]+(a[0]-r[0])*l,r[1]+(a[1]-r[1])*l]),s<i.length-2&&n.push([a[0]-(a[0]-r[0])*l,a[1]-(a[1]-r[1])*l])}n.push(i[i.length-1]),i=n}let t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Tu(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return{P:i,S:t,L:t[t.length-1]}}function Su(i,t){t=Au(t,0,i.L);let e=1;for(;e<i.S.length-1&&i.S[e]<t;)e++;let n=i.P[e-1],s=i.P[e],r=(t-i.S[e-1])/(i.S[e]-i.S[e-1]||1),a=Tu(s[0]-n[0],s[1]-n[1])||1;return[n[0]+(s[0]-n[0])*r,n[1]+(s[1]-n[1])*r,(s[0]-n[0])/a,(s[1]-n[1])/a]}var bc=class{constructor(t,e,n){this.E=t,this.EQ=e,this.G=n,this.c={},this.o={}}puesto(t,e){let n=wu[t],s=lp.find(a=>a[0]===e)[1],r=e==="carros"?2:e==="gasolina"?-.5:0;return[n[0]+n[2]*s-n[4]*r,n[1]+n[3]*s-n[5]*r,n[4],n[5]]}tarea(t,e,n){let s=e.userData,r=t+s.tipo+n;if(this.c[r])return this.c[r];let a=fe[t],o=a.f,l=[o[1],-o[0]],h=s.o,f=(w,A)=>[h[0]+o[0]*w+l[0]*A,h[1]+o[1]*w+l[1]*A],c=s.r,u=s.b/2,d=this.puesto(t,n[0]==="b"&&n!=="banda"?"banda":n.replace("2","")),p,x=[],m,g=s.ancho;if(n==="tractor")p=[...f(2.6,0),-o[0],-o[1]],m=f(15,0);else if(n==="planta")p=[...f(3,-5.4),-o[0],-o[1]],m=f(11,-7);else if(n==="comida")p=[...f(-s.p,-(c+4.4)),l[0],l[1]],m=f(-s.p+1.5,-(c+15));else if(n==="banda")p=[...f(-s.l*.31,-(c+4.7)),l[0],l[1]],m=f(-s.l*.31+3,-(c+15));else if(n==="carros")p=[...f(-s.l*.31-1.5,-(c+10)),-o[0],-o[1]],m=f(-s.l*.31+17,-(c+11));else{let w=Math.max(c+13.2,.6*u),A=-(s.l*.285+w*.55);p=[...f(A,-w),-o[0],-o[1]],m=f(A+17,-w-1)}let M=Sv([[d[0],d[1]],[d[0]+d[2]*8,d[1]+d[3]*8],...x,m,[p[0],p[1]]]);return this.c[r]={P:p,c:M,S:d}}mueve(t,e,n,s,r=1){let a=t.c.L/(bv*r);if(e<=n-a||e>=s+a)return[...t.S,0];if(e<n)return[...Su(t.c,(1-(n-e)/a)*t.c.L),1];if(e<=s)return[...t.P,2];let o=t.c.L-(e-s)/a*t.c.L,l=Su(t.c,o),h=t.c.L-o,f=Au((h-7)/6,0,1),c=Math.atan2(l[2],l[3]),u=c+Math.PI*f*f*(3-2*f);return[l[0],l[1],Math.sin(u),Math.cos(u),1]}pinta(t,e,n,s){let{EQ:r,G:a}=this,o=(Q,Z)=>r.pon(Q,Z[0],Z[1],Z[2],Z[3]);if(!e||!n){for(let[Q]of lp)o(Q,this.puesto(t,Q));return}let l=n.userData,h=fe[t],f=h.f,c=[f[1],-f[0]],u=(1-e.entra)*70,d=l.o,p=(Q,Z)=>[d[0]+f[0]*Q+c[0]*Z,d[1]+f[1]*Q+c[1]*Z],x=l.r,m=l.b/2,g=e.llega===null?-1e9:e.llega+2.6,M=e.sale,w=M-g>95,A=(Q,Z,nt)=>{let _t=g+Q,at=Math.min(M-Z,1e8);return w?s<g+nt+8?[_t,g+nt]:e.emb?[M-Z-nt+4,at]:[1e8,1e9]:at-_t>3?[_t,at]:[_t,_t+Math.max(2,M-_t-3)]},b=(Q,Z,nt)=>{let _t=this.tarea(t,n,Q),at=this.mueve(_t,s,Z[0],Z[1],nt);return o(Q.replace("2",""),at),at},y=A(1.3,6,24),_=A(1.8,6.5,22),E=A(1,4.6,25),L=A(3.5,14,18),I=e.emb?w?[M-34,M-17]:[Math.max(g+5,M-34),Math.max(g+12,M-15)]:[1e8,1e9],k=b("banda",y),O=b("carros",_);b("planta",E),b("comida",L);let T=b("gasolina",I),C=this.tarea(t,n,"tractor");if(e.emb&&s>M-9&&s<M+3){let Q=M+2.55;if(s<M)o("tractor",this.mueve(C,s,M-6,1e9));else if(s<Q){let Z=p(2.6-u,0);r.pon("tractor",Z[0],Z[1],-f[0],-f[1])}else{let Z=p(2.6-u,0),nt=Su(C.c,C.c.L*(1-(s-Q)/.45)),_t=Au((s-Q)/.45,0,1);r.pon("tractor",Z[0]*(1-_t)+nt[0]*_t,Z[1]*(1-_t)+nt[1]*_t,nt[2]*-1*(1-_t)-nt[2]*_t,-nt[3])}if(s>M-6&&s<Q){let Z=p(-2.4-u,0);r.pon("barra",Z[0],Z[1],f[0],f[1])}}else o("tractor",C.S);if(s>g+.9&&s<M-2)for(let[Q,Z]of[[2.2,0],[-l.l*.5,m+1.4],[-l.l*.5,-m-1.4],[-l.l*.3,m*.36],[-l.l*.3,-m*.36],[-l.l-1.5,1.6],[-l.l-1.5,-1.6]]){let nt=p(Q,Z);r.pon("cono",nt[0],nt[1],1,0)}let P=Q=>Math.atan2(Q[0],Q[1]),G=(Q,Z,nt={})=>{let _t=this.o;_t.x=Q[0],_t.z=Q[1],_t.f=0,_t.h=-4.68,_t.g=P(Z),_t.m=0,_t.s=0,_t.pose=24,_t.pose2=0,_t.mz=0,Object.assign(_t,nt),a.ponE("sen",_t,{ar:nt.ar||"#24364f",ab:"#24364f",col:"#111827",pal:nt.pal})},N=[-f[0],-f[1]],F=s<g+1.5&&s>g-5,Y=e.emb&&s>M-3&&s<M+3;if(F){let Q=e.entra>.985,Z=(Math.sin(s*60*2.4)+1)/2,nt=p(8.5,0);G(nt,N,Q?s<g+.5?{pose:30,pal:1}:{pose:24,pal:1}:{pose:28,pose2:29,mz:Z,pal:1})}for(let Q of[-1,1])if(s<g+.8&&s>g-5||Y){let Z=p(-l.l*.46-u,Q*(m+2.2)),nt=u>.3&&u<69.7;G(Z,Y&&!nt?[-c[0]*Q,-c[1]*Q]:Y?N:f,nt?{m:1,s:u*1}:{pose:31,pal:1})}if(Y){let Q=u>.3&&u<69.7,Z=p(4.5-u,2.6);G(Z,N,Q?{m:1,s:u}:{})}if(k[4]===2){let Q=p(-l.l*.31+1.9,-(x+7.6));G(Q,[-c[0],-c[1]]);let Z=s*60%14/14,nt=Z<.5?Z*2:2-Z*2,_t=p(-l.l*.31-1.9,-(x+7+nt*1.9));G(_t,Z<.5?[-c[0],-c[1]]:c,{m:1,s:nt*1.9})}if(T[4]===2){let Q=[T[0]+c[0]*2.1,T[1]+c[1]*2.1];G(Q,[-c[0],-c[1]],{ar:"#7a2e1f"})}}};function cp(i,t,e,n){let s=A=>(A.wrapS=A.wrapT=wi,A),r=(()=>{let A=77;return()=>(A=A*16807%2147483647)/2147483647})(),a=s(t(1024,1024,(A,b)=>{A.fillStyle="#96989a",A.fillRect(0,0,b,b);for(let y=0;y<4;y++)for(let _=0;_<4;_++){let E=142+r()*18|0;A.fillStyle=`rgb(${E},${E+1},${E})`,A.fillRect(y*256,_*256,256,256)}for(let y=0;y<26e3;y++){let _=110+r()*80|0;A.fillStyle=`rgba(${_},${_},${_},.16)`,A.fillRect(r()*b,r()*b,2.4,2.4)}for(let y=0;y<26;y++){let _=r()*b,E=r()*b,L=20+r()*90,I=A.createRadialGradient(_,E,2,_,E,L);I.addColorStop(0,`rgba(60,58,54,${.05+r()*.09})`),I.addColorStop(1,"rgba(60,58,54,0)"),A.fillStyle=I,A.fillRect(_-L,E-L,L*2,L*2)}A.strokeStyle="rgba(58,60,62,.75)",A.lineWidth=2.4;for(let y=0;y<=4;y++)A.beginPath(),A.moveTo(y*256,0),A.lineTo(y*256,b),A.moveTo(0,y*256),A.lineTo(b,y*256),A.stroke()}));a.anisotropy=8;let o=(A,b={})=>new Ve({color:A,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...b}),l={piso:new Ve({map:a,roughness:.93}),am:o("#e9b90c"),ne:o("#17191b",{polygonOffsetFactor:-1}),bl:o("#eef0f0"),ro:o("#c4261d"),via:o("#63676b",{polygonOffsetFactor:-1})},h=new i,f=-190,c=420;h.losa(l.piso,f,c,-210,292,0,30);let p=(A,b,y,_,E=.012)=>{let L=y[0]-b[0],I=y[1]-b[1],k=Math.hypot(L,I)||1,O=-I/k*_/2,T=L/k*_/2,C=[[b[0]+O,b[1]+T],[y[0]+O,y[1]+T],[y[0]-O,y[1]-T],[b[0]-O,b[1]-T]],P=new We,G=[0,1,2,0,2,3].flatMap(N=>[C[N][0],E,C[N][1]]);P.setAttribute("position",new ge(G,3)),P.setAttribute("normal",new ge([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3)),P.setAttribute("uv",new ge(new Float32Array(12),2)),h.pon(A,P)},x=(A,b,y,_,E)=>{for(let L=0;L<b.length-(_?0:1);L++)p(A,b[L],b[(L+1)%b.length],y,E)},m=(A,b,y,_,E,L)=>{let I=Math.hypot(y[0]-b[0],y[1]-b[1]);for(let k=0;k<I;k+=E+L){let O=Math.min(I,k+E),T=C=>[b[0]+(y[0]-b[0])*C/I,b[1]+(y[1]-b[1])*C/I];p(A,T(k),T(O),_)}};for(let A in fe){let b=fe[A],y=b.f,_=[y[1],-y[0]],E=2.15,L=[b.D[0]-_[0]*E+y[0]*5,b.D[1]-_[1]*E+y[1]*5],I=(N,F)=>[L[0]+y[0]*N+_[0]*F,L[1]+y[1]*N+_[1]*F];p(l.ne,I(1,0),I(-105,0),.55,.008),p(l.am,I(1,0),I(-105,0),.22,.014);for(let[N,F]of[[-5.1,1.7],[-7.1,1.7]])p(l.ne,I(N,-F-.1),I(N,F+.1),.62,.009),p(l.bl,I(N,-F),I(N,F),.36,.015);let k=[[6,-5],[6,5],[-3,8.5],[-13,20.5],[-31,33],[-44,33],[-44,13],[-66,11],[-66,-11],[-44,-13],[-44,-33],[-31,-33],[-13,-20.5],[-3,-8.5]].map(N=>I(...N));for(let N=0;N<k.length;N++)p(l.bl,k[N],k[(N+1)%k.length],.34,.009),p(l.ro,k[N],k[(N+1)%k.length],.18,.014);let O=t(256,160,(N,F,Y)=>{N.fillStyle="#17191b",N.fillRect(0,0,F,Y),N.fillStyle="#f2c118",N.font="800 128px system-ui,sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText(A,F/2,Y/2+6)}),T=new oe(new Vn(4.6,2.9),new Ve({map:O,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));T.rotation.set(-Math.PI/2,0,Math.atan2(y[0],y[1])+Math.PI,"YXZ"),T.rotation.set(-Math.PI/2,Math.atan2(-y[0],-y[1])+Math.PI,0,"YXZ");let C=I(-68,4.2);T.position.set(C[0],.016,C[1]),T.receiveShadow=!0,n.add(T);let P=wu[A],G=(N,F)=>[P[0]+P[2]*N+P[4]*F,P[1]+P[3]*N+P[5]*F];x(l.bl,[G(-2.4,6),G(20.6,6),G(20.6,-9.6),G(-2.4,-9.6)],.14,1);for(let N of[2,5.6,9.2,12.9,16.5])p(l.bl,G(N,6),G(N,-9.6),.1)}for(let A of[-1,1]){let b=A*17.4;p(l.via,[3,b],[225,b],4.6,.006);for(let y of[-2.3,2.3])p(l.bl,[3,b+y],[225,b+y],.14);m(l.bl,[3,b],[225,b],.12,2,3)}for(let A of[-128,132])p(l.ne,[f,A],[c,A],.6,.008),p(l.am,[f,A],[c,A],.24,.014);h.a(n);for(let A of n.children)A.receiveShadow=!0;{let A=new i,b=new Ve({roughness:.85,map:s(t(256,128,(I,k,O)=>{I.fillStyle="#a5a8a9",I.fillRect(0,0,k,O);for(let T=0;T<1800;T++){let C=140+r()*50|0;I.fillStyle=`rgba(${C},${C},${C},.25)`,I.fillRect(r()*k,r()*O,2,2)}I.fillStyle="rgba(70,74,77,.5)";for(let T=0;T<k;T+=64)I.fillRect(T,0,1.6,O);I.fillRect(0,O*.5,k,1.6)}))}),y=new Ve({roughness:.55,metalness:.3,map:s(t(64,128,(I,k,O)=>{for(let T=0;T<O;T+=8)I.fillStyle="#c3c8cb",I.fillRect(0,T,k,8),I.fillStyle="#8e9598",I.fillRect(0,T+6,k,2)}))}),_=o("#e2a90f"),E=new Ve({color:"#7e8689",metalness:.5,roughness:.45}),L=(I,k,O,T,C,P,G,N)=>{let F=new Ge(O-k,C-T,G-P);F.translate((k+O)/2,(T+C)/2,(P+G)/2);let Y=F.attributes.position,Q=F.attributes.normal,Z=F.attributes.uv;for(let nt=0;nt<Y.count;nt++)Z.setXY(nt,(Math.abs(Q.getX(nt))>.5?Y.getZ(nt):Y.getX(nt))/N,Y.getY(nt)/N);A.pon(I,F)};L(b,1,150,0,4.7-.5,-12.6,12.6,8);for(let I of[-1,1])for(let k=0,O=5;O<144;O+=9.2,k++){let T=(C,P)=>I<0?[-P,-C]:[C,P];if(k%3!==2){L(y,O,O+4.2,0,3.5,...T(12.6,12.68),2),L(E,O-.12,O,0,3.62,...T(12.6,12.75),2),L(E,O+4.2,O+4.32,0,3.62,...T(12.6,12.75),2),L(E,O-.12,O+4.32,3.5,3.64,...T(12.6,12.75),2);for(let C of[-.5,4.7]){let P=new bn(.09,.09,1.05,8);P.translate(O+C,.52,I*13.5),A.pon(_,P)}}else L(e.oscuro,O,O+1,0,2.15,...T(12.6,12.66),2),L(e.vidrio,O+1.8,O+4.4,1.2,2.3,...T(12.6,12.66),2),L(e.oscuro,O+1.75,O+4.45,1.15,2.35,...T(12.58,12.62),2);L(e.lampara,O+1.2,O+2.8,3.86,3.94,...T(12.6,12.95),2)}for(let I of[-1,1])for(let k of[3.98,4.1]){let O=new bn(.05,.05,146,6);O.rotateZ(Math.PI/2),O.translate(150/2,k,I*12.8),A.pon(E,O)}for(let I=4;I<150;I+=9.2)for(let k of[-1,1])A.cil(e.col,I-1.9,k*13.9,.3,0,4.7-.5,12);A.a(n)}let g=new an({color:"#fff6df",toneMapped:!1}),M=new i,w=new Ve({color:"#9aa1a5",metalness:.5,roughness:.5});for(let[A,b]of[[18,-32],[72,-33],[62,31],[-14,-14.5],[160,-34],[160,34]]){let y=new bn(.16,.34,24,10);y.translate(A,12,b),M.pon(w,y),M.caja(w,A-1.7,A+1.7,23.6,23.9,b-.25,b+.25);for(let _=-1;_<=1;_++)for(let E of[-1,1])M.caja(g,A+_*1.1-.35,A+_*1.1+.35,23.9,24.4,b+E*.3-.08,b+E*.3+.08);M.cil(l.am,A,b,.62,0,.9,12)}return M.a(n),{foco:g}}var Sc=[[41.4,-3.6,0,"Baños de la sala C7/B7"],[41.6,5.4,0,"Baños de la sala C7/B7"],[136,-3.5,0,"Baños del pasillo a migración"],[141.8,-3.5,0,"Baños del pasillo a migración"],[48.6,-2.2,1,"Baños de la circulación internacional"],[58.8,-2.2,1,"Baños de la circulación internacional"],[68.7,1,1,"Baños de la circulación nacional"],[78.7,1,1,"Baños de la circulación nacional"]],Tn=(i,t,e,n,s=0,r=1.6)=>({x:i,z:t,e,a:r,n,f:s}),Le={S1:Tn(80.6,8.3,"z","el hall de escaleras"),S2:Tn(89.6,-6.2,"z","el hall de ascensor"),S3:Tn(48.14,-8.6,"x","el cuarto de aseo"),S4:Tn(48.14,7.3,"x","el cuarto técnico"),S5:Tn(53.5,-6.4,"x","el depósito"),S6:Tn(85.7,8.3,"z","la oficina de operaciones"),S7:Tn(83,8.3,"z","el cuarto eléctrico"),S8:Tn(131,.4,"x","el cuarto de aseo"),S9:Tn(131,2.5,"x","las oficinas"),A9:Tn(83.4,-.6,"z","A9",1,2.2),S10:Tn(98,2.9,"z","el cuarto técnico",1),S11:Tn(114.4,.3,"z","la bodega",1),S12:Tn(127,.3,"z","la bodega",1),S13:Tn(133.8,.3,"z","el cuarto de aseo",1),S14:Tn(142,.3,"z","el cuarto técnico",1),S15:Tn(136.8,9.5,"z","la bodega",1),A2:Tn(119.85,.3,"z","A2",1,2.2),S16:Tn(119.85,9.5,"z","el hall de escaleras eléctricas",1,2.2)},Eu=[["4",39.6,44,-9.6,-2.3,"Baño de hombres, sala C7/B7"],["4",39.6,44.4,4.4,10,"Baño de mujeres, sala C7/B7"],["4",45.8,48.2,2.8,5.4,"Baño accesible"],["4",45.3,48.2,-9.6,1.3,"Cuarto de aseo"],["4",45.8,48.2,5.4,10,"Cuarto técnico"],["4",53.5,62,-8,-4.6,"Depósito"],["4",134.6,138.3,-5.6,1.3,"Baño de mujeres"],["4",139.5,143.6,-5.6,1.3,"Baño de hombres"],["4",134.6,143.6,-7.7,-5.6,"Entrada a los baños"],["4",132.5,134.6,-7.7,-4.3,"Baño accesible"],["4",131,134.6,-4.3,1.3,"Cuarto de aseo"],["4",131,143.6,1.4,8.4,"Oficinas"],["4",81.6,84.4,2.4,8.3,"Cuarto eléctrico"],["4",87.4,92,2.4,8.3,"Oficina de operaciones"],["4",84.4,92,2.7,8.3,"Oficina de operaciones"],["4",84.4,87.4,-3.8,2.6,"Escalera de servicio"],["4",75.5,84.4,-8,8.3,"Hall de escaleras (servicio)"],["4",88.2,92,-6.2,2.3,"Hall de ascensor (servicio)"],["8",45.1,53.9,-3.6,1,"Baño de hombres, lado internacional"],["8",53.9,62.3,-3.6,1,"Baño de mujeres, lado internacional"],["8",65.4,73.7,-2.3,2.4,"Baño de hombres, lado nacional"],["8",73.7,82.1,-2.3,2.4,"Baño de mujeres, lado nacional"],["8",62.3,65.4,-3.6,2.4,"Baño accesible"],["8",42.2,45.1,-3.6,2.4,"Hall de ascensor"],["8",82.2,84.6,-3.6,2.4,"Paso de servicio A9"],["8",84.6,88,-3.6,2.4,"Escalera de emergencia"],["8",88,91.8,-3.6,2.4,"Hall de ascensor"],["8",95.7,100.4,.3,2.9,"Cuarto técnico"],["8",118.2,121.5,.3,9.5,"Hall de escaleras eléctricas"]],hp=[[100.5,102.8,.3,5.6,"joyas","Green Fire Jewelry"],[102.8,105.2,.3,5.6,"arte","Precolombinos La Ermita"],[105.2,110.5,.3,2.8,"arte","Cocosanta"],[121.5,125.2,.3,6.1,"grande","Attenza Duty Free"],[128.9,132.3,.3,6.1,"arte","Almacén Bacatá"],[135.3,138.1,.3,4.4,"farma","Droguería PURA"],[138.1,140.6,.3,4.4,"arte","Emprende 57"],[100.5,118.2,9.5,5.9,"grande","Travel Market"],[121.5,125.2,9.5,6.1,"cafe","Café Don Pedro"],[128.9,132.3,9.5,6.1,"cafe","The Cookie Company"],[132.3,135.3,9.5,7.4,"cafe","Mundo Delicias"]];for(let[i,t,e,n,,s]of hp)Eu.push(["8",i,t,Math.min(e,n),Math.max(e,n),s]);var _s=.06;function up(i,t,e){let n={z:(s,r,a,o=e-.04)=>i.caja(t.muro,s,r,0,o,a-_s,a+_s),x:(s,r,a,o=e-.04)=>i.caja(t.muro,s-_s,s+_s,0,o,r,a),zv:(s,r,a,o,l,h=2.25)=>{n.z(s,o,a),n.z(l,r,a),i.caja(t.muro,o,l,h,e-.04,a-_s,a+_s)},xv:(s,r,a,o,l,h=2.25)=>{n.x(s,r,o),n.x(s,l,a),i.caja(t.muro,s-_s,s+_s,h,e-.04,o,l)},zp:(s,r,a,o)=>n.zv(s,r,a,Le[o].x-Le[o].a/2,Le[o].x+Le[o].a/2,Le[o].f?2.65:2.25),xp:(s,r,a,o)=>n.xv(s,r,a,Le[o].z-Le[o].a/2,Le[o].z+Le[o].a/2),s:(s,r,a,o)=>{i.caja(t.muro,s,r,0,e-.04,a,o),i.losa(t.tapa,s,r,a,o,e-.02)},k:s=>(r,a,o,l,h,f,c)=>{let u=Math.min(l,h),d=Math.max(l,h);s==="z"?i.caja(r,u,d,f,c,a,o):i.caja(r,a,o,f,c,u,d)},wc(s,r,a,o){i.caja(t.base,s-.2-Math.abs(o)*.02,s+.2,0,.42,r-.2,r+.2),i.caja(t.base,s-a*.3-(a?.09:.2),s-a*.3+(a?.09:.2),.42,.85,r-o*.3-(o?.09:.2),r-o*.3+(o?.09:.2))},cub(s,r,a,o,l){let h=Math.round((a-r)/1),f=(a-r)/h,c=Math.sign(l-o),u=n.k(s);for(let d=0;d<=h;d++)u(t.tapa,r+d*f-.02,r+d*f+.02,o,l,.15,2.05);for(let d=0;d<h;d++){let p=r+d*f;u(t.tapa,p,p+.2,l-.03*c,l,.15,2.05),d%4===1?u(t.madera,p+.2,p+.24,l,l-c*(f-.3),.18,1.95):(u(t.madera,p+.2,p+f-.05,l-.03*c,l,.18,1.95),u(t.aluminio,p+f-.17,p+f-.11,l,l+c*.03,1,1.12));let x=p+f/2,m=o+c*.42;s==="z"?n.wc(m,x,c,0):n.wc(x,m,0,c),u(t.base,p+.06,p+.16,o+c*.5,o+c*.62,.65,.77)}},ori(s,r,a,o,l){let h=n.k(s),f=Math.max(1,Math.round((a-r)/.85)),c=(a-r)/f;for(let u=0;u<f;u++){let d=r+(u+.5)*c;h(t.base,d-.18,d+.18,o,o+l*.3,.45,1.1),h(t.oscuro,d-.11,d+.11,o+l*.29,o+l*.305,.62,.95),h(t.aluminio,d-.05,d+.05,o,o+l*.05,1.25,1.35),u&&h(t.tapa,r+u*c-.015,r+u*c+.015,o,o+l*.45,.5,1.4)}},lav(s,r,a,o,l){let h=Math.sign(l-o),f=n.k(s);f(t.oscuro,r,a,o,l,.78,.9),f(t.tapa,r,a,o,l-h*.14,.45,.78),f(t.espejo,r,a,o,o+h*.02,1.1,2.05),f(t.lampara,r,a,o,o+h*.05,2.08,2.13);for(let c=r+.45;c<a-.2;c+=.9)f(t.base,c-.2,c+.2,o+h*.08,l-h*.06,.9,.94),f(t.aluminio,c-.012,c+.012,o+h*.09,o+h*.12,.94,1.06),f(t.aluminio,c-.012,c+.012,o+h*.09,o+h*.2,1.05,1.07),f(t.oscuro,c+.3,c+.38,o,o+h*.1,1.12,1.32)},seca(s,r,a,o){let l=n.k(s);l(t.aluminio,r-.15,r+.15,a,a+o*.2,1.05,1.4),l(t.aluminio,r-.17,r+.17,a,a+o*.3,0,.62),l(t.oscuro,r-.12,r+.12,a+o*.05,a+o*.25,.62,.64)},bebe(s,r,a,o){let l=n.k(s);l(t.base,r-.42,r+.42,a,a+o*.12,.95,1.4),l(t.base,r-.4,r+.4,a+o*.12,a+o*.5,.93,.97)},techo(s,r,a,o,l=2.75){i.losa(t.azul,s,r,a,o,l,1.2,!0);let h=(a+o)/2;for(let f=s+.5;f<r-.9;f+=1.8)i.losa(t.lampara,f,f+1.1,h-.08,h+.08,l-.01,1,!0)},piso:(s,r,a,o)=>i.losa(t.pisob,s,r,a,o,.012,1.2),ench(s,r,a,o){for(let[l,h,f,c]of[[s,r,a,a+.01],[s,r,o-.01,o],[s,s+.01,a,o],[r-.01,r,a,o]])i.caja(t.azul,l,h,1.71,2.2,f,c)},asc(s,r,a,o,...l){n.s(s,r,a,o);let h=(a+o)/2,f=(s+r)/2;for(let c of l){let u=c[0]==="x",d=c[1]==="-"?-1:1,p=u?d<0?s:r:d<0?a:o,x=u?h:f,m=n.k(u?"z":"x");for(let g of[-1,1])m(t.aluminio,x+(g<0?-.6:.01),x+(g<0?-.01:.6),p+d*.01,p+d*.05,0,2.15);m(t.oscuro,x-.75,x+.75,p,p+d*.06,2.15,2.4),m(t.lampara,x+.72,x+.8,p,p+d*.03,1.05,1.2)}},est(s,r,a,o,l,h=0){let f=n.k(s);for(let u of[r,a])f(t.aluminio,u-.02,u+.02,o,o+l*.45,0,2);let c=h;for(let u of[.15,.65,1.15,1.65]){f(t.aluminio,r,a,o,o+l*.45,u,u+.03);for(let d=r+.08;d<a-.4;d+=.5)++c*7%5&&f([t.caja,t.caja,t.base,t.pc][c%4],d,d+.4,o+l*.05,o+l*.4,u+.03,u+.2+c%3*.08)}},gab(s,r,a,o,l){let h=n.k(s);for(let f=r;f<a-.5;f+=.8)h(t.tapa,f,f+.76,o,o+l*.4,.05,2),h(t.oscuro,f+.08,f+.68,o+l*.4,o+l*.41,1.35,1.85),h(t.raya,f+.3,f+.46,o+l*.4,o+l*.41,1.05,1.2),h(t.aluminio,f+.66,f+.7,o+l*.4,o+l*.44,.9,1.05)},aseo(s,r){i.caja(t.pc,s-.25,s+.25,.15,.55,r-.4,r+.1),i.caja(t.raya,s-.22,s+.22,.15,.9,r+.12,r+.4),i.caja(t.aluminio,s-.02,s+.02,.5,1.4,r-.2,r-.16);for(let a of[-.2,.2])for(let o of[-.35,.35])i.caja(t.goma,s+a-.04,s+a+.04,0,.12,r+o-.04,r+o+.04)},mesa(s,r,a){i.caja(t.veta,s-.7,s+.7,.72,.76,r-.35,r+.35);for(let o of[-.66,.62])i.caja(t.aluminio,s+o,s+o+.04,0,.72,r-.3,r+.3);i.caja(t.oscuro,s-.28,s+.28,.86,1.2,r-a*.16-.015,r-a*.16+.015),i.caja(t.oscuro,s-.04,s+.04,.76,.88,r-a*.16-.03,r-a*.16+.03),i.caja(t.silla,s-.24,s+.24,.42,.48,r+a*.75-.24,r+a*.75+.24),i.caja(t.silla,s-.24,s+.24,.48,1,r+a*.99-.03,r+a*.99+.03),i.caja(t.aluminio,s-.03,s+.03,0,.42,r+a*.75-.03,r+a*.75+.03)},gradas(s,r,a,o,l,h){for(let c=0;c<14;c++)i.caja(t.tapa,s,r,Math.max(0,l+(h-l)*c/14-.12),l+(h-l)*(c+1)/14,a+(o-a)*c/14,a+(o-a)*(c+1)/14);i.caja(t.aluminio,r,r+.05,.9,.96,Math.min(a,o),Math.max(a,o))}};return n}var Tv=/^(Baños|Hombres|Mujeres|Accesible)$/;function fp(i,t,e){let n={};for(let[s,r,a,o,l,h=1.7,f]of e){let c=n[s]=n[s]||new an({map:t(s,f||(Tv.test(s)?"#1457b8":"#374151"),"#fff",256,64),toneMapped:!1,side:Ze}),u=new oe(new Vn(h,h/4),c);u.position.set(r,a,o),u.rotation.y=l,i.add(u)}}var dp=(i,t)=>{for(let e in Le){let n=Le[e];if(n.f!==t||e==="A9"||e==="A2"||e==="S16")continue;let s=/ascensor/.test(n.n)?"Ascensor":/escaleras/.test(n.n)?"Escaleras":"Solo personal",r=.12,a=t?2.92:2.62;if(n.e==="z"){let o=n.z>5||e==="S10"?1:-1;i.push([s,n.x,a,n.z+o*r,o>0?0:Math.PI,1.1])}else{let o=n.x<50?1:-1;i.push([s,n.x+o*r,a,n.z,o*Math.PI/2,1.1])}}};function pp(i,t,e,n,s){let r=up(i,t,e),a=[];for(let o of[-9.6,10])r.z(36.95,48.2,o);r.xv(48.14,-9.6,2.8,Le.S3.z-.8,Le.S3.z+.8),r.xp(48.14,2.8,10,"S4"),r.x(39.6,-9.6,-2.3),r.x(39.6,3.1,10),r.asc(39.8,42.5,-1.2,1.65,"x-"),r.piso(39.66,43.95,-9.54,-2.36),r.techo(39.6,44,-9.6,-2.3),r.zv(39.6,44,-2.3,42.45,43.75),r.lav("z",-9.2,-5.2,39.66,40.2),r.seca("z",-4.6,39.66,1),r.cub("z",-9.5,-6.5,43.95,42.5),r.ori("z",-6.3,-3.8,43.95,-1),r.ench(39.66,43.95,-9.54,-2.36),r.piso(39.66,44.35,3.16,9.94),r.techo(39.6,44.4,3.1,10),r.z(39.6,42.7,3.1),r.zv(39.6,44.4,4.4,41,42.5),r.lav("z",5.9,8.7,39.66,40.2),r.bebe("z",9.3,39.66,1),r.seca("z",5.3,39.66,1),r.cub("z",5.2,9.9,44.35,42.9),r.ench(39.66,44.35,4.46,9.94),r.s(44,45.3,-9.54,1.3),r.z(45.3,48.1,1.27),r.est("z",-7,-4.6,45.36,1),r.est("z",-4.4,-2,45.36,1,3),r.aseo(46.1,-.2),r.aseo(47.3,.5),r.gab("x",45.5,47.2,-9.54,1),i.caja(t.base,47.5,48.05,.3,.85,-1.9,-1.2),r.s(44.4,45.8,2.8,9.94),r.zv(45.8,48.1,2.8,46.6,47.8),r.z(45.8,48.1,5.42),r.piso(45.8,48.08,2.8,5.36),r.wc(46.4,4.9,0,-1),r.lav("x",47.2,47.9,5.34,4.95);for(let o of[46,46.9])i.caja(t.aluminio,o-.02,o+.02,.75,.8,4.5,5.3);r.gab("x",45.9,48,9.94,-1),r.gab("z",5.55,6.4,45.86,1),r.xp(53.5,-8,-4.6,"S5"),r.z(53.5,62,-8),r.z(53.5,62,-4.6),r.x(62,-8,-4.6),r.est("x",55.2,58.2,-7.94,1),r.est("x",58.6,61.6,-7.94,1,2),r.est("x",55.4,58.4,-4.66,-1,4);for(let o of[59.4,60.6])i.caja(t.caja,o,o+.9,0,.8,-5.6,-4.8);r.s(53.5,75.5,-4.54,8.3),r.s(62.06,75.5,-8,-4.54),r.z(75.5,84.4,-8),r.zp(75.5,81.6,8.3,"S1"),r.zp(81.6,84.4,8.3,"S7");for(let o of[-3.9,4.3])i.cil(t.col,78.6,o,.3,0,e,14);r.x(81.6,2.4,8.3),r.z(81.6,84.4,2.4),r.gab("z",2.6,7,84.3,-1),r.est("z",2.6,4.4,81.66,1),r.x(84.4,-8,.9),r.x(84.4,2.4,8.3),i.caja(t.muro,84.34,84.46,2.25,e-.04,.9,2.4),r.s(84.4,88.2,-8,-3.8),r.x(87.4,-3.8,2.6),r.z(84.4,92,2.6),r.gradas(84.5,85.85,.8,-3.7,0,3),r.gradas(86,87.3,-3.7,.8,3,4.6),r.s(87.46,88.2,-3.8,2.5),r.zp(88.2,92,-6.2,"S2"),r.x(91.94,-6.2,8.3),r.asc(89.3,91.6,-2,1,"z-"),r.z(88.2,91.9,1.6),r.zp(84.4,92,8.3,"S6"),r.mesa(88.6,4,1),r.mesa(90.4,4,1),r.gab("z",5.6,8,91.88,-1),r.est("x",87.6,89.4,8.24,-1),i.caja(t.oscuro,86.6,89,1.4,2.15,2.68,2.72),r.zv(131,143.6,-7.7,138.1,139.9),r.xv(134.6,-7.7,-4.3,-7.3,-6),r.piso(132.5,134.54,-7.64,-4.36),r.wc(133.1,-5,0,-1),r.lav("x",133.6,134.4,-4.36,-4.75),r.s(131,132.5,-7.64,-4.24),r.z(132.5,134.6,-4.3),r.piso(134.66,143.54,-7.64,1.24),r.techo(134.66,143.6,-7.7,1.3),r.zv(134.6,138.2,-5.6,135.2,136.6),r.x(134.66,-5.6,1.3),r.lav("z",-3.8,-.6,134.72,135.2),r.bebe("z",.4,134.72,1),r.cub("z",-4.6,1.2,138.2,136.85),r.ench(134.72,138.14,-5.54,1.24),r.seca("z",-4.6,134.72,1),r.s(138.2,139.6,-5.6,1.3),r.zv(139.6,143.6,-5.6,141.2,142.6),r.ori("z",-4.6,-2.1,139.6,1),r.cub("z",-1.9,1.2,139.6,140.95),r.lav("z",-3.8,.2,143.5,143.05),r.seca("z",-4.5,143.5,-1),r.ench(139.66,143.54,-5.54,1.24),r.xp(131,-4.3,1.3,"S8"),r.est("x",131.4,134.2,-4.24,1),r.aseo(133.9,-2.6),r.aseo(133.9,-1.2),i.caja(t.base,133.9,134.5,.3,.85,.2,.8),r.z(131,143.6,1.36),r.xp(131,1.4,3.5,"S9"),r.z(131,133,3.5),r.x(133,3.5,6.1),r.z(133,138.2,6.1),r.s(131,133,3.56,8.5),r.s(133,138.2,6.16,8.5),r.xv(138.2,1.4,6.1,1.6,3.1),r.x(138.2,6.1,8.5),r.mesa(135,5.3,-1),r.mesa(136.9,5.3,-1),r.gab("x",133.6,136.8,1.42,1),r.z(138.2,143.6,8.44),r.mesa(140.4,6.4,-1),r.mesa(142.3,6.4,-1),r.est("x",138.6,143.2,8.38,-1),i.caja(t.veta,140,142.4,.7,.75,2.2,3.2);for(let o of[140.4,141.2,142])for(let l of[1.85,3.55])i.caja(t.silla,o-.22,o+.22,0,.46,l-.2,l+.2);r.x(143.6,-7.7,8.5),r.s(143.66,150,-7.7,8.5),a.push(["Hombres",43.1,2.5,-2.18,0,1.15],["Mujeres",41.75,2.5,4.3,Math.PI,1.15],["Baños",39.5,2.45,-1.75,-Math.PI/2,1.05],["Baños",39.5,2.45,2.4,-Math.PI/2,1.3],["Accesible",47.2,2.5,2.7,Math.PI,1],["Ascensor",39.72,2.62,.22,-Math.PI/2,1.4],["Baños",139,2.55,-7.8,Math.PI,1.7],["Mujeres",135.9,2.5,-5.7,Math.PI,1.15],["Hombres",141.9,2.5,-5.7,Math.PI,1.15],["Accesible",134.72,2.5,-6.65,Math.PI/2,1]),dp(a,0),fp(s,n,a)}function mp(i,t,e,n,s){let r=up(i,t,e),a=-3.6,o=2.4,l=-.6,h=[],f=(m,g,M,w,A,b)=>{r.x(m,a,o),r.x(g,a,o),r.asc(M,w,-1.9,.7,"z-","z+"),r.zv(m,g,a,A,b),r.zv(m,g,o,A,b),M-m>.1&&r.z(m,M,l),g-w>.1&&r.z(w,g,l),h.push(["Ascensor",(A+b)/2,2.6,a-.1,Math.PI,1.2],["Ascensor",(A+b)/2,2.6,o+.1,0,1.2])};f(39.7,45.1,39.8,42.2,43.2,44.7),f(88,91.8,89.3,91.7,88.3,89.8);let c=(m,g,M)=>{let w=M<0?a:o,A=M<0?o:a,b=l+M*.1,y=l-M*1.4,_=(m+g)/2,E=(L,I)=>[L,I,Math.min(w,y),Math.max(w,y)];r.z(m,g,A),r.x(m,a,o),r.x(g,a,o),i.caja(t.muro,m,g,0,e-.04,Math.min(A,y),Math.max(A,y)),r.x(_,Math.min(w,y),Math.max(w,y)),r.piso(...E(m,g)),r.techo(...E(m,g));for(let[L,I,k]of[[1,m,"Hombres"],[-1,g,"Mujeres"]]){let O=I+L*1.7,T=(G,N)=>[Math.min(G,N),Math.max(G,N)],C=_-L*.06,P=(G,N)=>T(w-M*G,w-M*N);r.zv(...T(I,O),w,...T(I+L*.2,I+L*1.5)),r.z(...T(O,_),w),r.xv(O,Math.min(w,y),Math.max(w,y),...P(.45,1.75)),i.caja(t.muro,...T(I,O),0,e-.04,...T(b-M*.2,y)),r.lav("x",...T(O+L*1.9,C-L*1.1),w-M*.07,w-M*.5),r.seca("x",O+L*1.45,w-M*.07,-M),k==="Hombres"?(r.ori("x",...T(O+L*.3,O+L*2.9),y+M*.02,M),r.cub("x",...T(O+L*3.1,C),y,b)):(r.cub("x",...T(O+L*.1,C),y,b),r.bebe("x",C-L*.55,w-M*.07,-M)),r.ench(...T(O+L*.06,C),Math.min(w-M*.06,y),Math.max(w-M*.06,y)),h.push([k,I+L*.85,2.6,w+M*.1,M<0?Math.PI:0,1.3])}};c(45.1,62.3,-1),c(65.4,82.2,1),r.zv(62.3,65.4,a,63.9,65.1),r.zv(62.3,65.4,o,63.9,65.1),r.z(62.3,65.4,l),r.piso(62.36,65.34,a,o),r.techo(62.3,65.4,a,o);for(let[m,g]of[[-1.1,-1],[-.1,1]]){r.wc(62.9,m,0,g),r.lav("x",63.8,64.7,l+g*.07,l+g*.45);for(let M of[62.45,63.4])i.caja(t.aluminio,M-.02,M+.02,.75,.8,l+g*.1,l+g*.9)}r.x(84.6,a,o),r.x(82.26,a,o),r.zv(82.2,84.6,l,82.3,84.5,2.65);for(let m of[a,o])r.zv(84.6,88,m,85.5,87.1);r.gradas(84.7,86.2,-2.2,1,0,2.7),i.caja(t.muro,86.26,88,0,e-.04,-2.2,1),h.push(["Escaleras",86.3,2.6,a-.1,Math.PI,1.2],["Escaleras",86.3,2.6,o+.1,0,1.2]);let u=.3,d=9.5;r.zp(95.7,100.4,2.9,"S10"),r.z(95.7,100.4,u),r.x(95.7,u,2.9),r.gab("x",95.9,97,u+.06,1),r.gab("x",98.8,100.3,u+.06,1);for(let[m,g,M,w]of[[95.7,118.2,u,2.9],[100.5,118.2,2.9,d],[121.5,132.3,u,d],[132.3,143.5,u,4.5],[132.3,138.3,4.5,d]])i.losa(t.base,m,g,M,w,2.99,3.6,!0);r.z(105.2,118.2,2.88),r.z(100.5,118.2,5.78),r.x(105.2,2.8,5.8),r.zv(118.2,121.5,u,118.75,120.95,2.65),r.zv(118.2,121.5,d,118.75,120.95,2.65),r.x(118.2,u,2.9),r.x(118.2,5.8,d);for(let m of[3.6,5]){i.caja(t.goma,105.4,117.4,.02,.07,m-.5,m+.5);for(let g=105.5;g<117.3;g+=.4)i.caja(t.aluminio,g,g+.03,.07,.09,m-.5,m+.5);for(let g of[-.58,.58])i.caja(t.aluminio,105.4,117.4,0,.9,m+g-.05,m+g+.05),i.caja(t.goma,105.4,117.5,.9,.98,m+g-.07,m+g+.07);i.caja(t.raya,117.4,117.7,.01,.03,m-.5,m+.5)}let p=(m,g,M,w,A)=>{let b=Le[m].z;r.zp(g,M,b,m),r.z(g,M,w),r.x(g,Math.min(b,w),Math.max(b,w)),r.x(M,Math.min(b,w),Math.max(b,w)),A==="aseo"?(r.aseo(g+.5,w-Math.sign(w-b)*.7),r.est("x",g+1.1,M-.2,w-Math.sign(w-b)*.06,-Math.sign(w-b))):A==="gab"?r.gab("x",g+.15,M-.1,w-Math.sign(w-b)*.06,-Math.sign(w-b)):(r.est("x",g+.2,M-.2,w-Math.sign(w-b)*.06,-Math.sign(w-b)),Math.abs(w-b)>5&&(r.est("z",Math.min(b,w)+2,Math.max(b,w)-.6,g+.06,1,2),r.est("z",Math.min(b,w)+2,Math.max(b,w)-.6,M-.06,-1,5)))};p("S11",110.5,118.2,2.8),p("S12",125.2,128.9,d-.06),r.z(125.2,128.9,d),p("S13",132.3,135.3,4.4,"aseo"),p("S14",140.6,143.5,4.4,"gab"),p("S15",135.3,138.3,7.4),r.s(132.3,138.3,4.5,7.34);for(let m of hp)x(...m);function x(m,g,M,w,A,b){let y=Math.sign(w-M),_=Math.abs(w-M),E=g-m,L=F=>M+y*F,I=(F,Y,Q,Z,nt,_t,at)=>i.caja(F,Y,Q,Z,nt,Math.min(L(_t),L(at)),Math.max(L(_t),L(at)));for(let F of[m,g])r.x(F,Math.min(M,w),Math.max(M,w),3);r.z(m,g,w-y*.06,3),I(t.oscuro,m+.06,g-.06,2.4,3,-.02,.12),I(t.lampara,m+.2,g-.2,2.36,2.4,0,.06),i.losa(A==="cafe"?t.pisob:t.veta,m+.06,g-.06,Math.min(M,w),Math.max(M,w),.011,1.6);for(let F=1;F<_-.4;F+=1.5)i.losa(t.lampara,m+.5,g-.5,Math.min(L(F),L(F+.25)),Math.max(L(F),L(F+.25)),2.96,1,!0);let k={joyas:"#0f6b4a",arte:"#8a3f1d",grande:"#1b2a4a",farma:"#13795b",cafe:"#5b2f1a"};h.push([b,(m+g)/2,2.7,M-y*.05,y>0?Math.PI:0,Math.min(2.4,E-.2),k[A]]);let O=[t.pa,t.pb,t.pc,t.base,t.caja],T=(F,Y,Q,Z,nt,_t,at)=>{for(let mt=F+.06;mt<Y-.2;mt+=.3)++at*5%7&&I(O[(at*3+Math.round(nt*5))%5],mt,mt+.2,nt,nt+_t*(.7+at%3*.15),Q,Z);return at},C=(F,Y)=>{for(let Q=.2;Q<2.1;Q+=.45)I(t.veta,F,Y,Q,Q+.03,_-.42,_-.08),T(F,Y,_-.36,_-.14,Q+.03,.3,Math.round(Q*9))},P=(F,Y,Q,Z)=>{for(let nt=.2;nt<2.1;nt+=.45){let _t=Math.min(F,F+Y*.3),at=Math.max(F,F+Y*.3);I(t.veta,_t,at,nt,nt+.03,Q,Z);let mt=Math.round(nt*7);for(let vt=Q+.08;vt<Z-.2;vt+=.34)++mt*5%6&&I(O[mt*2%5],_t+.05,at-.05,nt+.03,nt+.2+mt%3*.06,vt,vt+.22)}},G=(F,Y,Q,Z)=>{I(t.oscuro,F,Y,0,.8,Q,Z),I(t.vsala,F,Y,.8,1.1,Q,Z),T(F,Y,Q+.1,Z-.1,.81,.1,3)},N=(F,Y)=>{I(t.madera,F,F+1.1,0,1.02,Y,Y+.5),I(t.base,F-.03,F+1.13,1.02,1.06,Y-.03,Y+.53),I(t.oscuro,F+.4,F+.75,1.06,1.36,Y+.3,Y+.34)};if(A==="cafe"){let F=Math.min(_-1.15,1.25);I(t.madera,m+.1,g-.9,0,1.05,F,F+.5),I(t.base,m+.1,g-.86,1.05,1.1,F-.04,F+.54),I(t.vsala,m+.3,m+1.6,1.1,1.45,F+.05,F+.45),T(m+.35,m+1.55,F+.1,F+.4,1.11,.14,2),I(t.oscuro,g-1.75,g-1.4,1.1,1.42,F+.1,F+.14),I(t.tapa,m+.1,g-.1,0,.92,_-.55,_-.08),I(t.aluminio,m+.4,m+1.1,.92,1.4,_-.5,_-.12),I(t.oscuro,m+1.4,m+1.75,.92,1.35,_-.45,_-.12),I(t.pizarra,m+.2,g-.2,1.65,2.3,_-.1,_-.07);for(let Y=0;Y<4;Y++)I(t.lampara,m+.35+Y*.75,m+.8+Y*.75,1.95,1.98,_-.11,_-.1);if(_>3)for(let Y of[m+.6,m+1.4])F>1.1&&g-m>3.1&&(i.cil(t.aluminio,Y,L(.6),.03,0,.68,8),i.cil(t.aluminio,Y,L(.6),.16,0,.03,10),i.cil(t.oscuro,Y,L(.6),.17,.68,.74,12))}else if(A==="joyas")P(m+.08,1,1.4,_-.5),G(g-.6,g-.1,.7,_-1.2),C(m+.45,g-.15);else if(A==="farma")C(m+.15,g-.15),P(m+.08,1,.5,_-1.6),P(g-.08,-1,.5,_-1.6),N(m+.5,_-1.35),I(t.lampara,g-.5,g-.42,1.95,2.25,-.05,-.03),I(t.lampara,g-.61,g-.31,2.06,2.14,-.05,-.03);else if(A==="grande")if(C(m+.15,g-.15),P(m+.08,1,.5,_-.6),E>8){P(g-.08,-1,.5,_-.6);for(let F=m+1.6;F<g-4;F+=3.2)for(let Y of[.7,1.9])I(t.veta,F,F+1.9,.1,.95,Y,Y+.55),I(t.veta,F+.1,F+1.8,1.25,1.28,Y+.1,Y+.45),T(F+.1,F+1.8,Y+.08,Y+.47,.95,.24,F|0),T(F+.15,F+1.75,Y+.12,Y+.43,1.28,.2,(F|0)+2);N(g-2.6,.6),N(g-2.6,1.9)}else G(m+1.5,m+2.1,1.2,_-1.6),N(g-1.25,_-1.2),P(g-.08,-1,.5,_-1.6);else C(m+.15,g-.15),_>3?(P(m+.08,1,.5,_-.6),E>3?G(m+1.4,m+1.95,1.3,_-1.8):P(g-.08,-1,.5,_-1.8),E>3&&N(g-1.2,_-1.3)):(G(m+1,m+2.3,.55,.95),N(g-1.25,.7))}h.push(["Accesible",64.5,2.6,a-.1,Math.PI,1.1],["Accesible",64.5,2.6,o+.1,0,1.1]),dp(h,1),fp(s,n,h)}var vi=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new fi(n);return s.colorSpace=on,s.anisotropy=4,s},ks=i=>(i.wrapS=i.wrapT=wi,i),yn=(()=>{let i=11;return()=>(i=i*16807%2147483647)/2147483647})();function Av(){let i=ks(vi(512,512,(l,h)=>{l.fillStyle="#b5b0a2",l.fillRect(0,0,h,h);for(let f=0;f<4;f++)for(let c=0;c<4;c++){let u=212+yn()*9|0;l.fillStyle=`rgb(${u},${u-4},${u-15})`,l.fillRect(f*128+1,c*128+1,126,126)}for(let f=0;f<5200;f++){let c=yn()>.5?245:165;l.fillStyle=`rgba(${c},${c-3},${c-12},.22)`,l.fillRect(yn()*h,yn()*h,1.6,1.6)}})),t=[[64,64],[320,192],[192,448]],e=ks(vi(512,512,(l,h)=>{l.fillStyle="#63625f",l.fillRect(0,0,h,h);for(let f=0;f<4;f++)for(let c=0;c<4;c++){let u=92+yn()*9|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*128+3,c*128+3,122,122)}l.strokeStyle="#8b8a86",l.lineWidth=2;for(let f=0;f<=4;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,h),l.moveTo(0,f*128),l.lineTo(h,f*128),l.stroke();for(let[f,c]of t)l.fillStyle="#d8d6d0",l.beginPath(),l.arc(f,c,17,0,7),l.fill()})),n=ks(vi(512,512,(l,h)=>{l.fillStyle="#2b2a28",l.fillRect(0,0,h,h);for(let[f,c]of t){let u=l.createRadialGradient(f,c,8,f,c,44);u.addColorStop(0,"rgba(255,240,214,.55)"),u.addColorStop(1,"rgba(255,240,214,0)"),l.fillStyle=u,l.fillRect(f-44,c-44,88,88),l.fillStyle="#fff6e6",l.beginPath(),l.arc(f,c,14,0,7),l.fill()}})),s=ks(vi(256,256,(l,h)=>{l.fillStyle="#c9a566",l.fillRect(0,0,h,h);for(let f=0;f<420;f++)l.fillStyle=yn()>.5?"rgba(238,208,150,.25)":"rgba(140,102,48,.2)",l.fillRect(yn()*h,yn()*h,1.5,20+yn()*60);l.strokeStyle="#7d5f30",l.lineWidth=4;for(let f=0;f<=2;f++)l.beginPath(),l.moveTo(f*128,0),l.lineTo(f*128,h),l.moveTo(0,f*128),l.lineTo(h,f*128),l.stroke()})),r=ks(vi(256,256,(l,h)=>{for(let f=0;f<4;f++)for(let c=0;c<4;c++){let u=((f+c)%2?88:118)+yn()*10|0;l.fillStyle=`rgb(${u},${u-1},${u-4})`,l.fillRect(f*64,c*64,64,64)}for(let f=0;f<2600;f++){let c=70+yn()*80|0;l.fillStyle=`rgba(${c},${c},${c},.3)`,l.fillRect(yn()*h,yn()*h,2,2)}})),a=ks(vi(128,128,(l,h)=>{l.fillStyle="#a3a39e",l.fillRect(0,0,h,h);for(let f=0;f<2600;f++){let c=110+yn()*110|0;l.fillStyle=`rgba(${c},${c},${c-4},.4)`,l.fillRect(yn()*h,yn()*h,1.4,1.4)}})),o=ks(vi(256,256,(l,h)=>{l.fillStyle="#74797e",l.fillRect(0,0,h,h);for(let f=0;f<2600;f++){let c=95+yn()*50|0;l.fillStyle=`rgba(${c},${c},${c},.35)`,l.fillRect(yn()*h,yn()*h,2,2)}l.strokeStyle="#666b70",l.lineWidth=2,l.strokeRect(0,0,h,h)}));return{piso:i,cielo:e,luz:n,concreto:o,veta:s,tapete:r,grano:a}}function Ka(i,t,e="#fff",n=256,s=128,r){return vi(n,s,a=>{a.fillStyle=t,a.fillRect(0,0,n,s),a.fillStyle=e,a.textAlign="center",a.textBaseline="middle";let o=s*(r?.5:.7);a.font=`800 ${o}px system-ui,sans-serif`;let l=a.measureText(i).width;if(l>n*.9&&(o*=n*.9/l,a.font=`800 ${o}px system-ui,sans-serif`),a.fillText(i,n/2,s*(r?.36:.53)),r){let h=s*.22;a.font=`600 ${h}px system-ui,sans-serif`;let f=a.measureText(r).width;f>n*.92&&(h*=n*.92/f,a.font=`600 ${h}px system-ui,sans-serif`),a.fillText(r,n/2,s*.76)}})}var xi=class{constructor(){this.m=new Map}pon(t,e){e.index&&(e=e.toNonIndexed());for(let n of Object.keys(e.attributes))["position","normal","uv"].includes(n)||e.deleteAttribute(n);this.m.has(t)||this.m.set(t,[]),this.m.get(t).push(e)}caja(t,e,n,s,r,a,o){this.muros&&r>.32&&s<1.7&&this.muros.push([Math.min(e,n),Math.max(e,n),Math.min(a,o),Math.max(a,o),s+this.y,r+this.y]);let l=new Ge(Math.abs(n-e),Math.abs(r-s),Math.abs(o-a));l.translate((e+n)/2,(s+r)/2,(a+o)/2),this.pon(t,l)}losa(t,e,n,s,r,a,o=3.6,l){let h=new We,f=l?-1:1,c=[[e,s],[e,r],[n,r],[e,s],[n,r],[n,s]];l&&c.reverse(),h.setAttribute("position",new ge(c.flatMap(u=>[u[0],a,u[1]]),3)),h.setAttribute("normal",new ge(c.flatMap(()=>[0,f,0]),3)),h.setAttribute("uv",new ge(c.flatMap(u=>[u[0]/o,u[1]/o]),2)),this.pon(t,h)}cil(t,e,n,s,r,a,o=14){this.muros&&this.muros.push([e-s,e+s,n-s,n+s,r+this.y,a+this.y]);let l=new bn(s,s,a-r,o);l.translate(e,(r+a)/2,n),this.pon(t,l)}a(t){for(let[e,n]of this.m){let s=new oe(ms(n),e);s.matrixAutoUpdate=!1,e.transparent&&(s.renderOrder=2),t.add(s)}return t}};function gp(i){let t=new Es,e=Av(),n=(U,B={})=>new Ve({color:U,roughness:.7,metalness:0,...B}),s=new Ir(i);t.environment=s.fromScene(new xc,.04).texture,t.environmentIntensity=.45,s.dispose();let r={piso:n("#c4c2ba",{map:e.piso,roughness:.16,metalness:.05}),cielo:n("#ffffff",{map:e.cielo,emissive:"#ffffff",emissiveMap:e.luz,emissiveIntensity:.9,roughness:.5}),losa:n("#79828b"),muro:n("#d2d0c8"),tapa:n("#7f8b97"),aluminio:n("#8e99a3",{metalness:.7,roughness:.35}),oscuro:n("#30363c",{metalness:.4,roughness:.5}),col:n("#ffffff",{map:e.grano,roughness:.7}),base:n("#e4e3de",{roughness:.4}),veta:n("#ffffff",{map:e.veta,emissive:"#c9a566",emissiveIntensity:.16,roughness:.55}),lampara:new an({color:"#fff3dc",toneMapped:!1}),tapete:n("#ffffff",{map:e.tapete,roughness:.95}),silla:n("#23282e",{roughness:.55}),madera:n("#33465f",{roughness:.4}),vidrio:new Ve({color:"#b9d8e6",transparent:!0,opacity:.17,roughness:.06,metalness:.1,depthWrite:!1,side:Ze}),vsala:new Ve({color:"#d7eaf2",transparent:!0,opacity:.26,roughness:.08,depthWrite:!1,side:Ze}),concreto:n("#ffffff",{map:e.concreto,roughness:.95}),raya:n("#e8c21b",{roughness:.8}),puente:n("#d5dade",{metalness:.25,roughness:.5}),alfombra:n("#46525e",{roughness:.95}),local:n("#5a5048",{emissive:"#ffd9a0",emissiveIntensity:.22}),goma:n("#1c1f23",{roughness:.9}),espejo:n("#c9dbe4",{metalness:.95,roughness:.06}),pa:n("#b4483c",{roughness:.5}),pb:n("#d9b45a",{roughness:.5}),pc:n("#3f6f8c",{roughness:.5}),azul:n("#dfe6e6",{roughness:.25}),pisob:n("#8b8a85",{roughness:.35}),caja:n("#b08d62",{roughness:.9}),pizarra:n("#20242a",{emissive:"#ffb45e",emissiveIntensity:.05}),avion:n("#f4f6f8",{roughness:.3,metalness:.1}),motor:n("#c9ced3",{metalness:.6,roughness:.3}),bus:n("#f2f4f6",{roughness:.35})},a=new La("#fff4e2",2);a.position.set(40,90,60),t.add(a,a.target),a.target.position.set(75,0,0);let o=new Ea("#dfeefb","#8d8a85",1.1);t.add(o);let l=new rn,h=new rn,f=new rn,c=new rn,u=new rn;t.add(l,h,f,c,u),h.position.y=4.7,f.position.y=4.7+4;let d=cp(xi,vi,r,l),p=op(xi,vi,r,l,t),x=3.1,m=[],g=U=>Object.assign(new xi,{muros:m,y:U});{let U=g(4.7),B=x;U.caja(r.losa,0,150,-.5,-.02,-14.3,14.3),U.losa(r.piso,0,150,-14.3,14.3,0),U.losa(r.cielo,0,150,-14.3,14.3,B,4.8,!0),y(U,r,B),pp(U,r,B,Ka,h);for(let[z,X,et,tt]of[[92,-5.3,124,-5.3],[92,7.1,124,7.1],[124,-5.3,124,7.1]])U.caja(r.vsala,z-.05,et+.05,0,B,X-.05,tt+.05);U.losa(r.alfombra,92.2,123.8,-5.1,6.9,.02),A(U,97,117,4.8,0,-3.2,1.3);for(let z of[-9.4,9.1]){U.caja(r.goma,93,121,0,.05,z-.6,z+.6);for(let X of[-.75,.75])U.caja(r.vsala,93,121,.05,.95,z+X-.02,z+X+.02),U.caja(r.oscuro,92.6,121.4,.93,1.02,z+X-.05,z+X+.05)}let J=(z,X,et,tt)=>{U.caja(r.vsala,z,X,.05,B-.05,et,tt),U.caja(r.aluminio,z,X,0,.12,et-.03,tt+.03),U.caja(r.aluminio,z,X,B-.15,B,et-.03,tt+.03)};J(3.2,35,-9.65,-9.55),J(3.2,35,9.95,10.05);let[W,S]=Fr.A,[v,D]=Fr.B,V=Fr.x;for(let[z,X]of[[-9.6,v],[D,W],[S,10]])J(3.15,3.25,z,X);for(let z of[v,D,W,S])J(3.2,V,z-.05,z+.05);for(let[z,X]of[Fr.A,Fr.B])U.caja(r.oscuro,3.2,V+.12,2.42,2.5,z,X);for(let z=6;z<35;z+=3.2)for(let X of[-9.6,10])U.caja(r.aluminio,z-.04,z+.04,0,B,X-.05,X+.05);b(U,r,B,1),_(U,r,B),E(U,r,Ce.P);for(let z of[-2.9,3.1])U.caja(r.madera,5.4,6.1,0,1.05,z-.75,z+.75);A(U,31.6,22.6,.4,4,0,1.1),A(U,31.6,22.6,1.7,4,0,1.1,1),U.a(h)}let M=4.4,w={...r};for(let U of["losa","piso","muro","tapa","local","alfombra","tapete"])w[U]=r[U].clone();{let U=w,B=g(4.7+4),J=M,W=3,S=[[22,150,-14.3,14.3],[0,22,-14.3,-1.2]];for(let[z,X,et,tt]of S)if(z===22){B.caja(U.losa,31.8,X,-.5,-.02,et,tt),B.losa(U.piso,31.8,X,et,tt,0);for(let rt of[[et,-.3],[2.4,tt]])B.caja(U.losa,22,31.8,-.5,-.02,rt[0],rt[1]),B.losa(U.piso,22,31.8,rt[0],rt[1],0)}else B.caja(U.losa,z,X,-.5,-.02,et,tt),B.losa(U.piso,z,X,et,tt,0);B.losa(U.cielo,0,150,-14.3,14.3,J,4.8,!0),y(B,U,J);let v=(z,X,et,tt,rt=W)=>{B.caja(U.vsala,z,X,.05,rt,et,tt),B.caja(U.aluminio,z,X,0,.1,et-.03,tt+.03),B.caja(U.aluminio,z,X,rt-.08,rt+.04,et-.03,tt+.03)},D=(z,X,et,tt=[])=>{let rt=z;for(let[pt,St]of[...tt].sort((H,dt)=>H[0]-dt[0]))v(rt,pt-St/2,et-.05,et+.05),rt=pt+St/2;v(rt,X,et-.05,et+.05)},V=(z,X,et,tt=[])=>{let rt=X;for(let[pt,St]of[...tt].sort((H,dt)=>H[0]-dt[0]))v(z-.05,z+.05,rt,pt-St/2),rt=pt+St/2;v(z-.05,z+.05,rt,et)};v(0,22,-1.25,-1.15,1.1),v(21.95,22.05,2.4,14.3,1.1),v(22,31.8,-.35,-.25,1.1),v(22,33.8,2.35,2.45),v(21.95,22.05,-1.2,2.4,1.1),D(0,39.7,-1.6,[[Re.A17.x,2.2]]),V(33.8,-14.3,-1.6,[[Re.A16.z,2.2],[Rn.A15.z,1.8],[Rn.A14.z,1.8]]),D(33.8,39.7,2.4,[[Re.A22.x,2.2]]),V(33.8,2.4,5.8,[[Re.A23.z,2.8]]),D(33.8,88.6,-5.9,[[Re.A13.x,2.4],[Re.A10.x,2.4]]),V(88.6,-14.3,-5.9,[[Rn.A7.z,1.8],[Rn.A8.z,1.8]]),D(88.6,143,-6.8,[[Sn.A1.x,2.4]]),V(143,-14.3,-6.8),V(96.4,-6.8,.3,[[Sn.A4.z,2.2],[Sn.A3.z,2.4]]),D(91.8,96.4,-3.6),D(91.8,95.7,2.4,[[Sn.A5.x,2.4]]),D(33.8,97,5.8,[[Sn.A24.x,2.4],[Sn.A20.x,2.4],[Sn.A28.x,2.4]]),V(62,5.8,14.3),V(97,5.8,14.3),mp(B,U,W,Ka,f),b(B,U,J,0),_(B,U,J);for(let z in Ce)if(z!=="P"){E(B,U,Ce[z]);let X=Ce[z],et=fe[z].s;for(let tt of[-1.9,1.9])B.caja(U.madera,X.g+tt-.6,X.g+tt+.6,0,1.04,et*11.6-.3,et*11.6+.3),B.caja(U.muro,X.g+tt-.66,X.g+tt+.66,1.04,1.1,et*11.6-.36,et*11.6+.36),B.caja(U.oscuro,X.g+tt-.22,X.g+tt+.22,1.12,1.42,et*11.6-.02,et*11.6+.02);B.caja(U.oscuro,X.g-1.2,X.g+1.2,2.55,2.62,et*11.6-.05,et*11.6+.05)}B.a(f)}function A(U,B,J,W,S,v,D,V){let z=Math.round(Math.abs(v-S)/.18),X=V?r.tapa:r.goma;for(let rt=0;rt<z;rt++){let pt=B+(J-B)*rt/z,St=B+(J-B)*(rt+1)/z,H=S+(v-S)*(rt+.5)/z;U.caja(X,pt,St,H-.3,H,W-D/2,W+D/2)}let et=Math.hypot(J-B,v-S),tt=Math.atan2(v-S,J-B);for(let rt of[-1,1]){let pt=new Ge(et,.9,.05);pt.rotateZ(tt),pt.translate((B+J)/2,(S+v)/2+.4,W+rt*(D/2+.04)),U.pon(V?r.vsala:r.aluminio,pt)}}function b(U,B,J,W){let S=Object.values(fe).filter(V=>W||V.r);for(let V of[-1,1]){let z=0;for(let X of S.filter(et=>et.s===V).sort((et,tt)=>et.x-tt.x))v(z,X.x-1.3,V),z=X.x+1.3,U.caja(B.aluminio,X.x-1.35,X.x+1.35,2.5,2.62,V*14.3-.08,V*14.3+.08);v(z,150,V)}function v(V,z,X){U.caja(B.vidrio,V,z,.1,J,X*14.3-.03,X*14.3+.03);for(let et=Math.ceil(V/1.9)*1.9;et<z;et+=1.9)U.caja(B.aluminio,et-.035,et+.035,0,J,X*14.3-.06,X*14.3+.06);for(let et of[.08,1.1,...J>4?[1.95,2.8,3.65]:[2.1],J-.06])U.caja(B.aluminio,V,z,et-.035,et+.035,X*14.3-.05,X*14.3+.05)}let D=W?[[-14.3,-1.3],[1.3,14.3]]:[[-14.3,14.3]];for(let[V,z]of D){U.caja(B.vidrio,-.03,.03,.1,J,V,z);for(let X=V;X<=z;X+=1.9)U.caja(B.aluminio,-.06,.06,0,J,X-.035,X+.035);U.caja(B.aluminio,-.05,.05,1.07,1.13,V,z)}}function y(U,B,J){for(let W=8.9;W<150;W+=8.9){U.losa(B.veta,W-.6,W+.6,-14.3,14.3,J-.015,1.2,!0);for(let S=-14.3+1.6;S<14.3-1.6;S+=2.6)U.losa(B.lampara,W+.18,W+.42,S,S+1.25,J-.03,1,!0)}}function _(U,B,J){let W=14.3-.65;for(let S=8.9;S<150;S+=8.9)for(let v of[-1,1])if(!Object.values(fe).some(D=>D.s===v&&Math.abs(D.x-S)<1.75)){U.cil(B.col,S,v*W,.36,1.1,J,16),U.cil(B.base,S,v*W,.39,0,1.1,16);for(let D=1.75;D<J-.3;D+=1.15)for(let V of[-1,1]){let et=new bn(.03,.03,Math.hypot(1.5,.6),6);et.rotateZ(Math.PI/2),et.rotateY(-Math.atan2(v*.6,V*1.5)),et.translate(S+V*1.5/2,D,v*(W+.6/2)),U.pon(B.aluminio,et)}}}function E(U,B,J){for(let W of J.bl)U.losa(B.tapete,W.x0-1.1,W.x1+1.1,W.z0-.7,W.z1+.7,.012,2.4);for(let W of J.bl)for(let S=W.x0;S<=W.x1+.01;S+=Or){U.caja(B.aluminio,S-.04,S+.04,.3,.38,W.z0-.3,W.z1+.3);for(let v=W.z0;v<=W.z1+.01;v+=.62)for(let D of[-1,1]){U.caja(B.silla,S+D*.17,S+D*.63,.4,.46,v-.26,v+.26);let V=new Ge(.05,.5,.52);V.rotateZ(D*.16),V.translate(S+D*.12,.7,v),U.pon(B.silla,V)}for(let v of[W.z0,(W.z0+W.z1)/2,W.z1])U.caja(B.aluminio,S-.35,S+.35,0,.05,v-.04,v+.04),U.caja(B.aluminio,S-.03,S+.03,0,.35,v-.03,v+.03)}}let L=new rn;t.add(L);let I={};function k(U,B,J,W,S,v=.12,D=0){let V=W[0]-J[0],z=W[2]-J[2],X=Math.hypot(V,z)||1,et=-z/X*S,tt=V/X*S,rt=[[J,1],[J,-1],[W,-1],[W,1]].map(([pt,St])=>[pt[0]+et*St,pt[1]+D,pt[2]+tt*St]);O(U,B,rt,v)}function O(U,B,J,W){let S=[],v=(z,X,et,tt)=>S.push(...z,...X,...et,...z,...et,...tt),D=J.map(z=>[z[0],z[1]-W,z[2]]);v(J[3],J[2],J[1],J[0]),v(D[0],D[1],D[2],D[3]);for(let z=0;z<4;z++){let X=(z+1)%4;v(J[z],J[X],D[X],D[z])}let V=new We;V.setAttribute("position",new ge(S,3)),V.setAttribute("uv",new ge(new Float32Array(S.length/3*2),2)),V.computeVertexNormals(),U.pon(B,V)}function T(U,B,J,W,S){let v=J[0]-B[0],D=J[2]-B[2],V=Math.hypot(v,D)||1,z=-D/V*W,X=v/V*W;for(let et of[-1,1]){let tt=[B[0]+z*et,B[1],B[2]+X*et],rt=[J[0]+z*et,J[1],J[2]+X*et],pt=new We,St=[tt,rt,[rt[0],rt[1]+S,rt[2]],tt,[rt[0],rt[1]+S,rt[2]],[tt[0],tt[1]+S,tt[2]]];pt.setAttribute("position",new ge(St.flat(),3)),pt.setAttribute("uv",new ge(new Float32Array(12),2)),pt.computeVertexNormals(),U.pon(r.vidrio,pt);let H=Math.max(1,Math.round(V/2.4));for(let dt=0;dt<=H;dt++){let wt=dt/H,Ct=tt[0]+(rt[0]-tt[0])*wt,Bt=tt[1]+(rt[1]-tt[1])*wt,Ft=tt[2]+(rt[2]-tt[2])*wt;U.caja(r.aluminio,Ct-.04,Ct+.04,Bt,Bt+S,Ft-.04,Ft+.04)}for(let dt of[1,S]){let wt=new Ge(.05,.05,Math.hypot(V,J[1]-B[1]));wt.rotateX(-Math.atan2(J[1]-B[1],V)),wt.rotateY(Math.atan2(v,D)),wt.translate((tt[0]+rt[0])/2,(tt[1]+rt[1])/2+dt,(tt[2]+rt[2])/2),U.pon(r.aluminio,wt)}}}function C(U){for(let S of[...c.children])S.geometry.dispose(),c.remove(S);let B=new xi,J=4.7+4+U,W=4.7+(4+U)/2;for(let S in fe){let v=fe[S];if(!v.r)continue;let D=v.r,V=v.s,z=v.x+D*2.2,X=z+D*gi,et=X+D*2;for(let[tt]of[[4.7],[J]]){B.caja(r.alfombra,v.x-2.1,v.x+2.1,tt-.2,tt+.01,V*14.3,V*18.7),B.caja(r.vidrio,v.x-D*2.1,v.x-D*2.05,tt,tt+2.6,V*14.3,V*18.7),tt!==4.7&&B.caja(r.vidrio,v.x-2.1,v.x+2.1,tt,tt+2.6,V*18.65,V*18.7);for(let rt of[[-2.1,18.7],[2.1,18.7]])B.caja(r.aluminio,v.x+rt[0]-.06,v.x+rt[0]+.06,tt,tt+2.6,V*rt[1]-.06,V*rt[1]+.06)}for(let[tt,rt,pt]of[[17.6,J,W],[15.5,4.7,W]]){let St=[z-D*.1,rt,V*tt],H=[X,pt,V*tt];k(B,r.alfombra,St,H,.98,.18),T(B,St,H,.98,2.3)}B.caja(r.alfombra,X,et,W-.18,W,V*14.5,V*18.6),B.caja(r.vidrio,et-.05,et,W,W+2.3,V*14.5,V*18.6);for(let tt of[X,(z+X)/2])B.cil(r.aluminio,tt,V*16.55,.16,0,tt===X?W-.18:4.7+(W-4.7)/2-.2,8)}B.a(c)}{let U=new xi;for(let B in fe){let J=fe[B],W=[J.s?[J.x,4.7,J.s*(J.r?18.7:14.3)]:[0,4.7,0]];J.fijo.forEach((pt,St)=>W.push([pt[0],4.7-(St===J.fijo.length-1?.5:.2),pt[1]]));for(let pt=1;pt<W.length;pt++){k(U,r.alfombra,W[pt-1],W[pt],1.25,.35),T(U,W[pt-1],W[pt],1.25,2.5);let St=W[pt];U.cil(r.aluminio,St[0],St[2],.28,0,St[1]-.3,10)}let S=W[W.length-1];U.cil(r.puente,S[0],S[2],1.9,S[1]-.35,S[1],20);let[v,D]=J.esc,V=22;for(let pt=0;pt<V;pt++){let St=.25+1.25*(pt+.5)/V,H=(4.7-.6)*(1-(pt+.5)/V),dt=new Ge(1.3,.06,.34);dt.rotateY(Math.atan2(v,D)),dt.translate(S[0]+v*St,H,S[2]+D*St),U.pon(r.aluminio,dt)}let z=new rn,X=new xi;X.caja(r.puente,-1.35,1.35,-.3,0,0,1),X.caja(r.vidrio,-1.35,-1.3,0,2.3,0,1),X.caja(r.vidrio,1.3,1.35,0,2.3,0,1);for(let pt of[0,.33,.66,1])for(let St of[-1.32,1.32])X.caja(r.aluminio,St-.05,St+.05,0,2.35,pt-.012,pt+.012);X.a(z);let et=new oe(new bn(1.9,1.9,.3,18),r.puente),tt=new oe(new bn(.22,.3,1,8),r.aluminio),rt=new fn;L.add(z,et,tt,rt),I[B]={t:z,cab:et,pata:tt,rue:rt,E:S,k:-1}}U.a(L)}function P(U,B,J){let W=I[U],S=fe[U],v=B+(J?10:0);if(W.key===v)return;W.key=v;let D=4.7+(J?-.1:-1.25),V=W.E,z=.35+.65*B,X=[V[0]+(S.D[0]-V[0])*z,V[1]+(D-V[1])*B,V[2]+(S.D[1]-V[2])*z],et=X[0]-V[0],tt=X[2]-V[2],rt=Math.hypot(et,tt);W.B=X,W.k=B,W.t.position.set(...V),W.t.rotation.set(-Math.atan2(X[1]-V[1],rt),Math.atan2(et,tt),0,"YXZ"),W.t.scale.z=Math.hypot(rt,X[1]-V[1]);let pt=[S.f[1],-S.f[0]];W.cab.position.set(X[0]+pt[0]*2.62,X[1]-.17,X[2]+pt[1]*2.62),p.ponTunel(U,V,X,S.f),W.cab.rotation.y=Math.atan2(et,tt);let St=[V[0]+et*.72,V[2]+tt*.72],H=V[1]+(X[1]-V[1])*.72;W.pata.position.set(St[0],H/2,St[1]),W.pata.scale.y=H-.4,W.rue.position.set(St[0],.45,St[1]),W.rue.rotation.y=Math.atan2(et,tt)}let G={},N=(U,B,J,W=.025)=>{let S=J.map(([D,V,z,X])=>{let et=new Vn(V-D,X-z);return et.rotateX(-Math.PI/2),et.translate((D+V)/2,W,(z+X)/2),et}),v=new oe(ms(S),new an({toneMapped:!1,color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}));v.visible=!1,v.renderOrder=1,U.add(v),G[B]=v};for(let U in Ja)N(h,U,Ja[U]);for(let U in Ce)U!=="P"&&N(f,"S"+U,[Ce[U].r]);let F={},Y=new Ge(1,.12,.2),Q=new an({visible:!1});function Z(U,B,J,W,S){let v=new rn,D=U===h?2.2:2.6,V=Math.min(1.05,J.a/2-.15),z=J.a/2-V,X=new xi;for(let pt of[-1,1])z>.2&&!W&&X.caja(r.vsala,pt*V,pt*J.a/2,.05,D,-.04,.04),X.caja(r.aluminio,pt*V-.06,pt*V+.06,0,D,-.08,.08);X.caja(r.aluminio,-J.a/2,J.a/2,D,D+.1,-.08,.08),X.a(v);let et=new oe(new Ge(V*2+.1,.12,.2),new an({toneMapped:!1,color:"#888"}));et.position.y=D+.16,v.add(et);let tt=[-1,1].map(pt=>{let St=new rn;St.position.x=pt*V;let H=new oe(new Ge(V-.03,D-.1,.05),new Ve({color:"#cfe6ee",transparent:!0,opacity:.42,roughness:.08,depthWrite:!1}));H.position.set(-pt*(V-.03)/2,D/2,0),H.renderOrder=2;let dt=new oe(new Ge(.05,.9,.14),r.oscuro);dt.position.set(-pt*(V-.18),1.1,0);let wt=new oe(new Ge(V-.03,.12,.07),r.aluminio);return wt.position.set(-pt*(V-.03)/2,.08,0),St.add(H,dt,wt),v.add(St),{e:St,s:pt,h:H}});if(!S){let pt=U===h?.44:.55,St=Ka(B,"#1b2430"),H=new oe(new Vn(pt*2,pt),new an({toneMapped:!1,map:St}));H.position.set(0,D+.27+pt/2,.03);let dt=H.clone();dt.rotation.y=Math.PI,dt.position.z=-.03,v.add(H,dt)}v.position.set(J.x,0,J.z),J.e==="x"&&(v.rotation.y=Math.PI/2),U.add(v);let rt=new oe(new Ge(J.a,3.4,1.4),new an({toneMapped:!1,visible:!1}));rt.position.y=1.7,rt.userData.puerta=B,v.add(rt),F[B]={g:v,hojas:tt,tira:et,caja:rt,ab:0,quiere:0,G:U}}for(let U in Je)Z(h,U,Je[U]);for(let U in Re)Z(f,U,Re[U],1);for(let U in Sn)Z(f,U,Sn[U],1);for(let U in Rn)Z(f,U,Rn[U],1);for(let U in Ke)Z(h,U,Ke[U],1,1);for(let U in Le)Le[U].n[0]==="A"?Z(f,U,Le[U],1):nt(Le[U].f?f:h,U,Le[U]);for(let U in vn)Z(vn[U].f?f:h,U,vn[U],1,1);function nt(U,B,J){let W=new rn,S=2.12,v=J.a/2,D=new xi;for(let et of[-1,1])D.caja(r.aluminio,et*v-.05,et*v+.05,0,S,-.08,.08);D.caja(r.aluminio,-v,v,S,S+.1,-.08,.08),D.a(W);let V=new oe(Y,new an({toneMapped:!1,color:"#888"}));V.scale.x=J.a,V.position.y=S+.13,W.add(V);let z=[-1,1].map(et=>{let tt=new rn;tt.position.x=et*(v-.05);let rt=new xi;rt.caja(r.tapa,et>0?-(v-.07):0,et>0?0:v-.07,.02,S-.02,-.025,.025),rt.caja(r.oscuro,et>0?-(v-.12):v-.2,et>0?-(v-.2):v-.12,.95,1.08,-.07,.07),rt.a(tt);for(let pt of tt.children)pt.matrixAutoUpdate=!0;return W.add(tt),{e:tt,s:et}});W.position.set(J.x,0,J.z),J.e==="x"&&(W.rotation.y=Math.PI/2),U.add(W);let X=new oe(Y,Q);X.scale.set(J.a,14,4),X.position.y=1.2,X.userData.puerta=B,W.add(X),F[B]={g:W,hojas:z,tira:V,caja:X,ab:0,quiere:0,G:U}}function _t(U){let B=!1;for(let J in F){let W=F[J];if(W.ab!==W.quiere){let S=W.quiere-W.ab;W.ab=Math.abs(S)<.02?W.quiere:W.ab+Math.sign(S)*Math.min(Math.abs(S),U*1.6),B=!0;for(let v of W.hojas)v.e.rotation.y=v.s*-1.45*W.ab}}return B}let at={},mt=U=>U[0]==="B"?"#1457b8":"#e8710a";function vt(U,B,J,W,S,v,D=2.4,V=1.2){let z=new oe(new Vn(D,V),new an({toneMapped:!1}));z.position.set(J,W,S),z.rotation.y=v,B.add(z);let X=new oe(z.geometry,z.material);X.position.set(J-Math.sin(v)*.03,W,S-Math.cos(v)*.03),X.rotation.y=v+Math.PI,B.add(X),(at[U]=at[U]||{l:[],t:null}).l.push(z)}for(let U in Ce)if(U!=="P"){let B=fe[U].s;vt(U,f,Ce[U].g,3.25,B*11.6,B<0?0:Math.PI)}vt("PA",h,5.2,2.74,Ke.PA.z,Math.PI/2,1.5,.5),vt("PB",h,5.2,2.74,Ke.PB.z,Math.PI/2,1.5,.5),vt("P",h,20.5,2.6,.4,Math.PI/2,2,.8);function Tt(U,B,J){let W=at[U];if(!W||W.t===B)return;W.t=B;let S=Ka(B||"—",J||(B?B.includes("/")?"#4b5563":mt(B):"#4b5563"),"#fff",256,128);for(let v of W.l)v.material.map?.dispose(),v.material.map=S,v.material.needsUpdate=!0}for(let[U,B,J,W]of[[-11,"Migración","#1457b8","Llegadas internacionales"],[11.4,"Llegadas nacionales","#e8710a","Salida y equipaje"]]){let S=new oe(new Vn(5.4,1.1),new an({toneMapped:!1,map:Ka(B,J,"#fff",640,130,W),side:Ze}));S.position.set(149.6,2.5,U),S.rotation.y=-Math.PI/2,h.add(S)}let Mt={};function Ut(U,B,J,W,S,v=1){let D=new ji(new Li({toneMapped:!1,sizeAttenuation:!1,depthTest:!1,transparent:!0}));return D.userData={k:U,f:W,h:S,x:B,z:J,tam:v},D.renderOrder=9,u.add(D),Mt[U]=D,D}function Jt(U,B,J,W,S,v){let D=Mt[U],V=[B,J,W,S,v].join("|");if(v&&(D.userData.tam=v),D.userData.kk===V)return;D.userData.kk=V,D.material.map?.dispose();let z=Math.max(150,B.length*46+44,(S||"").length*17+30),X=S?120:84;D.material.map=vi(z,X,et=>{et.fillStyle=J,et.beginPath(),et.roundRect(2,2,z-4,X-4,22),et.fill(),et.lineWidth=4,et.strokeStyle="rgba(255,255,255,.85)",et.stroke(),et.fillStyle=W,et.textAlign="center",et.textBaseline="middle",et.font="800 56px system-ui,sans-serif",et.fillText(B,z/2,S?42:X/2+3),S&&(et.font="600 28px system-ui,sans-serif",et.fillText(S,z/2,92))}),D.material.needsUpdate=!0,D.userData.w=z,D.userData.h2=X,D.scale.set(z*34e-5*D.userData.tam,X*34e-5*D.userData.tam,1)}for(let U in Je)Ut(U,Je[U].x,Je[U].z,0,4.1);for(let U in Re)Ut(U,Re[U].x,Re[U].z,1,3.9);for(let U in Ke)Ut(U,Ke[U].x,Ke[U].z,0,3.6,.9);for(let U in fe){let B=fe[U];Ut("P"+U,B.D[0]-B.f[0]*3,B.D[1]-B.f[1]*3,0,7,1.15)}for(let U in Ce){let B=Ce[U].r;Ut("S"+U,U==="P"?14:(B[0]+B[1])/2,U==="P"?-6:(B[2]+B[3])/2,Ce[U].f,2.6,1.1)}Ut("mig",146,-11,0,3.8,.9),Ut("lln",146,11.4,0,3.8,.9),Jt("mig","Migración","#1457b8","#fff"),Jt("lln","Llegadas nal.","#b45309","#fff");let yt={};function Kt(U,B,J){let W=yt[U]=yt[U]||{},S=fe[U],v=null;for(let D in W)W[D].visible=!1;if(B){let D=W[B.tipo];if(!D){D=W[B.tipo]=tp(B.tipo),l.add(D),D.rotation.y=Math.atan2(S.f[0],S.f[1]);let z=D.userData.r+.15,X=S.f[1],et=-S.f[0];D.userData.o=[S.D[0]-X*z+S.f[0]*D.userData.p,S.D[1]-et*z+S.f[1]*D.userData.p]}let V=(1-J)*70;D.visible=!0,D.position.set(D.userData.o[0]-S.f[0]*V,0,D.userData.o[1]-S.f[1]*V),D.userData.ponAero(B.al),v=D}return P(U,B?Math.max(0,(J-.98)/.02):0,B&&B.ancho),v}C(0);let ee=[0,1].map(()=>{let U=new oe(new bn(.012,.012,1,5),r.goma);return U.visible=!1,t.add(U),U}),Pt=new it,jt=new it,te=new it(0,1,0);function Ae(U,B,J,W){let S=D=>4.7+D*(4+W);Pt.set(B[0]-Math.cos(B[3])*.22,S(B[2])+.86,B[1]+Math.sin(B[3])*.22),jt.set(J[0]+Math.sin(J[3])*.06,S(J[2])+.47,J[1]+Math.cos(J[3])*.06);let v=ee[U];v.visible=Pt.distanceTo(jt)<3,v.position.lerpVectors(Pt,jt,.5),v.scale.y=Pt.distanceTo(jt),v.quaternion.setFromUnitVectors(te,jt.sub(Pt).normalize())}let qt=U=>{for(let B=U;B<2;B++)ee[B].visible=!1},He=new re("#bcd7ea"),ne=new re("#0c1522"),Qe=new re("#e9a877");t.background=new re;let De=new oe(new Ta(600,24,12),new ii({side:mn,depthWrite:!1,uniforms:{h:{value:new re},c:{value:new re}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 d;uniform vec3 h,c;void main(){float y=clamp(normalize(d).y,0.,1.);gl_FragColor=vec4(mix(h,c,pow(y,.6)),1.);
#include <colorspace_fragment>
}`}));De.frustumCulled=!1,De.renderOrder=-10,t.add(De);let sn=new re("#3f86c6"),st=new re("#04070e");t.fog=new ca("#fff",190,420);function be(U){let B=(U/60%24+24)%24,J=Os.smoothstep(B,5.4,6.6)*(1-Os.smoothstep(B,17.5,18.7)),W=4*J*(1-J);t.background.copy(ne).lerp(He,J).lerp(Qe,W*.5),t.fog.color.copy(t.background),De.material.uniforms.h.value.copy(t.background),De.material.uniforms.c.value.copy(st).lerp(sn,J),a.intensity=.2+1.9*J,o.intensity=.55+.35*J,t.environmentIntensity=.4+.2*J,r.cielo.emissiveIntensity=1.25-.45*J,a.position.set(75+Math.cos((B-6)/12*Math.PI)*110,40+80*J,62),p.noche(1-J),d.foco.color.set(J>.6?"#8d9296":"#fff6df")}let _e=-1;function le(U){if(U===_e)return;_e=U;let B={piso:.1,losa:.04,muro:.22,tapa:.1,local:.2,alfombra:.3,tapete:.35};for(let J in B){let W=w[J],S=U>.01;W.transparent!==S&&(W.transparent=S,W.needsUpdate=!0),W.opacity=1-U*(1-B[J]),W.depthWrite=!S}}return{S:t,G0:l,G47:h,G87:f,GR:c,GP:L,letras:u,zonas:G,puertas:F,mueve:_t,ponSala:Tt,ponRot:Jt,rot:Mt,ponAvion:Kt,ponCorrea:Ae,correas:qt,rampas:C,CA:p,ponPisos:le,sol:a,muros:m,tele:I,hora:be,M:r,H4:x,H8:M}}var un=(i,t,...e)=>({n:i,f:t,ida:e,v:e[e.length-1]}),Cu={R2:[un("Baños del pasillo a migración",0,[139,-11.1],[139,-6.7],[142,-6.6],[141.9,-5.2],[142,-1.6]),un("Baño de mujeres del pasillo a migración",0,[138.9,-11.1],[138.9,-6.7],[135.9,-6.7],[135.9,-5.2],[136,-1.6]),un("Cuarto de aseo junto a migración",0,[127.5,-11.2],[127.5,.4],[131,.4],[132.6,.2]),un("Oficinas junto a migración",0,[127.4,-11.2],[127.4,2.4],[131,2.4],[135.6,2.6],[138.2,2.4],[139.6,4.4]),un("Hall de ascensor",0,[89.6,-11.2],[89.6,-6.2],[90,-3.4])],R1:[un("Depósito",0,[50.9,-11.5],[50.9,-6.4],[53.5,-6.4],[59,-6.3]),un("Cuarto de aseo de la punta",0,[50.8,-11.5],[50.8,-8.6],[48.14,-8.6],[46.9,-8.4],[46.8,-3])],L1:[un("Cuarto técnico de la punta",0,[50.85,11.9],[50.85,7.3],[48.14,7.3],[47.2,7.4])],L2:[un("Hall de escaleras",0,[80.6,11.3],[80.6,8.3],[80.4,1.7],[83.4,1.6]),un("Cuarto eléctrico",0,[83,11.3],[83,8.3],[82.8,5.4]),un("Oficina de operaciones",0,[85.7,11.3],[85.7,8.3],[86,5.9],[90,5.9])]},Ru=[un("Baño de hombres, lado internacional",1,[45.95,-4.7],[45.95,-2.5],[47.5,-2.4],[52,-2.2]),un("Baño de mujeres, lado internacional",1,[61.45,-4.7],[61.45,-2.5],[59.9,-2.4],[55.5,-2.2]),un("Baño accesible",1,[64.5,-4.7],[64.5,-2.6])],_p=[un("Baño accesible",1,[64.5,4.1],[64.5,1.4]),un("Baño de hombres, lado nacional",1,[66.25,4.1],[66.25,1.3],[67.8,1.2],[72,1]),un("Baño de mujeres, lado nacional",1,[81.35,4.1],[81.35,1.3],[79.8,1.2],[75.6,1])],wv={P:[un("Baño de mujeres de la sala",0,[38.5,2.7],[43.4,2.3],[43.4,3.75],[41.8,3.8],[41.6,5.2],[41.5,8.6]),un("Baño accesible de la sala",0,[38.5,2.6],[43.3,2.2],[47.2,2.1],[47.2,3.8]),un("Baño de hombres de la sala",0,[38.4,2.6],[38.5,-1.75],[43.1,-1.75],[43.1,-3],[41.4,-3.6],[41.3,-8])],22:Ru,24:Ru,17:_p},Un=(i,t,e,n,...s)=>un(i,1,[t,n],[t,e],...s),Ev={int:[...Ru,Un("Green Fire Jewelry",101.7,2.6,-2.6),Un("Precolombinos La Ermita",104,2.6,-2.6),Un("Cocosanta",108.4,1.5,-2.6),Un("Bodega",114.4,1.4,-2.6),Un("Attenza Duty Free",124.2,3.2,-2.6),Un("Bodega",127,4.5,-2.6),Un("Almacén Bacatá",131.3,3.4,-2.6),Un("Cuarto de aseo",133.8,2.4,-2.6),Un("Droguería PURA",136.7,1.8,-2.6),Un("Emprende 57",139.35,2.4,-2.6),Un("Cuarto técnico",142,2.4,-2.6)],nal:[..._p,un("Cuarto técnico",1,[98,4.4],[98,2.9],[98,1.7]),Un("Travel Market",115.2,7.4,11.6),Un("Café Don Pedro",124.7,8.9,11.6),Un("The Cookie Company",131.8,8.9,11.6),Un("Mundo Delicias",134.8,9,11.6),Un("Bodega",136.8,8.6,11.6)]},Rv=i=>{let t=i.ida.slice(0,-1).reverse();return[...i.ida.map((e,n)=>[e[0],e[1],i.f,0,n?1:0,n===i.ida.length-1?1:0]),...t.map((e,n)=>[e[0],e[1],i.f,0,n<t.length-1?1:0,0])]},Tc=i=>i.flatMap(Rv),Gs=i=>i.bloque?Ev[i.bloque].filter(t=>!i.tras||!/^Baño/.test(t.n)):i.nodos?i.nodos.flatMap(t=>Cu[t]||[]):wv[i.k]||[];var Br=70,xp=38,Qa=46;function Pu(i,t){let e=Math.round((i.x1-i.x0)/Or),n=[];for(let a=0;a<e;a++)n.push(i.x0+(a+.5)*Or);t&&n.reverse();let s=Math.abs(i.z0-i.a)>Math.abs(i.z1-i.a)?i.z0-.5:i.z1+.5,r=[];return n.forEach((a,o)=>{let l=o%2===0;r.push([a,l?i.a:s],[a,l?s:i.a])}),n.length%2&&r.push([n[n.length-1],i.a]),r}var zr=class{constructor(t,e,n={}){this.id=t,this.N=e.map(s=>s[4]||0),this.c=zi(e.map(s=>[s[0],s[1],s[2]??n.f??1,s[3]||0,0])),this.T=[],this.o=n,this.t=0,this.s=0}espera(t,e){return t>0&&(this.T.push([this.t,this.t+t,this.s,this.s,e||24]),this.t+=t),this}hasta(t,e){if(t=Math.min(this.c.L,t),t>this.s){let n=(t-this.s)/e;this.T.push([this.t,this.t+n,this.s,t,0]),this.t+=n,this.s=t}return this}s2(t){return this.c.S[t]}punto(t,e){let{P:n,S:s,L:r}=this.c;t=Math.max(0,Math.min(r,t));let a=1,o=n.length-1;for(;a<o;){let c=a+o>>1;s[c]<t?a=c+1:o=c}let l=n[a-1],h=n[a],f=s[a]>s[a-1]?(t-s[a-1])/(s[a]-s[a-1]):0;return e.x=l[0]+(h[0]-l[0])*f,e.z=l[1]+(h[1]-l[1])*f,e.f=l[2]+(h[2]-l[2])*f,e.h=0,e.ang=this.N[a]||this.N[a-1],e}visita(t,e,n,s){for(let r=e;r<=n;r++)this.hasta(this.s2(r),s),t[r][5]&&this.espera(.12,25);return this}en(t,e,n=0,s=0){let r=this.T;if(!r.length||t<r[0][0]||t>=r[r.length-1][1])return!1;let a=0;for(;a<r.length-1&&t>=r[a][1];)a++;let[o,l,h,f,c]=r[a],u=h+(f-h)*(l>o?(t-o)/(l-o):0)+n,d={},p={};this.punto(u-.45,d),this.punto(u+.45,p),this.punto(u,e);let x=p.x-d.x,m=p.z-d.z,g=Math.hypot(x,m);return e.g=g>.05?Math.atan2(x,m):0,e.ang&&(s*=.4),s&&g>.05&&(e.x+=m/g*s,e.z-=x/g*s),e.s=u,e.m=f>h?1:0,e.pose=c,e.sent=0,!0}},yp=(i,t)=>(e,n,s)=>e===0?t.en(n,s):e===1?t.en(n,s,-1.2,.6):e===2?i.en(n,s,-1.6,0):i.en(n,s,-.3,-.25);function Iu(i,t){let e=i.k,n=Ce[e],s=e==="P",r=n.f,a=Mc(s?"20":e,"nal").slice(-3).map(_=>[_[0],_[1],_[2],0]);e==="17"&&a.unshift([35,4.1,1,0]);let o=a.length,[l,h]=a[o-1],f;if(s){let[_,E]=n.bl;f=[[20.4,_.a],[_.x1,_.a],...Pu(_,!0),[6.8,_.a],[6.8,E.a],...Pu(E,!1),[E.x1,E.a],[20.4,E.a]]}else{let _=n.bl[0],E=l>(_.x0+_.x1)/2;f=[[E?_.x1:_.x0,_.a],...Pu(_,E),[n.g,_.a]]}let c=Tc(Gs(i)),u=[...a].reverse(),d=_=>[...a,..._.map(E=>[E[0],E[1],r]),...s?[[20.4,3,0],...c,[20.4,3,0]]:[],...u,...s?[]:[...c,[a[0][0],a[0][1],1]]],p=new zr("guia",d(f)),x=s?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{let _=n.bl[0],E=[],L=l>(_.x0+_.x1)/2,I=L?_.x1:_.x0,k=L?_.x0:_.x1;for(let O=0;O<=4;O++)E.push([I+(k-I)*O/4,_.a]);return E.push([n.g,_.a],[n.g,_.a+Math.sign(_.z0-_.a||1)*1.2],[n.g,_.a],[(n.g+l)/2,_.a]),E})(),m=new zr("ins",d(x)),g=p.s2(o-1);p.t=m.t=t,p.hasta(g,Br).hasta(p.s2(o-1+f.length),Qa),m.hasta(g,Br),x.forEach((_,E)=>{m.hasta(m.s2(o+E),xp),m.espera(E===x.length-1?0:E===x.length-3?.5:.28,E===x.length-3?25:24)}),m.hasta(m.s2(o+x.length),xp);let M=p.s2(o+f.length)-1.4,w=Math.max(p.t+(M-p.s)/Br,m.t);p.hasta(M,Br),m.espera(w-m.t+.4,25),p.espera(m.t-p.t+.03);let A=c.length+(s?1:0),b=(_,E,L)=>{s?(_.visita(E,L,L+A,Qa),_.hasta(_.c.L,Br)):(_.hasta(_.s2(L+u.length-1),Br),_.visita(E,L+u.length,E.length-1,Qa))};b(p,d(f),o+f.length),b(m,d(x),o+x.length);let y=Math.max(p.t,m.t);return m.espera(y-m.t,24),p.espera(y-p.t,24),{ini:t,dur:y-t,puerta:[a[0][0],a[0][1]],pos:yp(p,m)}}var vp=[["R2",[[142,-11.2],[126,-11],[122,-12.4],[93,-12.4],[89,-11.2],[56.8,-11.2]]],["R1",[[54.4,-11.4],[42,-12]]],["R0",[[39,-12],[3.4,-12],[1.6,-10.5],[1.6,-7.4]]],["T",[[1.6,-4.6],[1.6,1.5]]],["P",[[1.6,2.8],[1.6,6.2]]],["L0",[[1.6,9],[3.4,12],[22,12.1]]],["L1",[[24.6,12.1],[54,11.8]]],["L2",[[56.8,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[131,11.4]]]],Cv=(i,t)=>{let e=(Cu[i]||[]).map(a=>({s:a,x:a.ida[0][0]})),n=Math.sign(t[t.length-1][0]-t[0][0])||1,s=[];e.sort((a,o)=>(a.x-o.x)*n);let r=0;return t.forEach((a,o)=>{for(;o&&r<e.length&&(e[r].x-a[0])*n<=0;)s.push(...Tc([e[r++].s]));s.push([a[0],a[1],0])}),s},Pv=i=>{let t=[...Gs(i)].sort((r,a)=>a.ida[0][0]-r.ida[0][0]),e=i.bloque==="int"?-2.6:11.6,n=[[143,e,1]],s=1;for(let r of t)s&&r.ida[0][0]<99&&(s=0,n.push(...i.bloque==="int"?[[99,-2.6,1],[97.8,-4.8,1]]:[[98.9,11.6,1],[98.9,4.4,1]])),n.push(...Tc([r]));return n};function kr(i,t,e){let n;if(i.bloque)n=Pv(i);else{let c=vp.map((u,d)=>i.nodos.includes(u[0])?d:-1).filter(u=>u>=0);n=vp.slice(Math.min(...c),Math.max(...c)+1).flatMap(u=>Cv(...u))}let s=[n[0],n[n.length-1]],r=e?[...n].reverse():n,a=new zr("guia",r),o=new zr("ins",r),l=o.c.L,h=Math.max(1,Math.round(l/16));a.t=o.t=t,a.espera(.03);let f=c=>{let u=0;for(let d=1;d<r.length;d++){for(;!r[d][4]&&!r[d-1][4]&&c.s2(d)-u>16;)u+=16,c.hasta(u,Qa),c.espera(.05,24);c.visita(r,d,d,Qa),r[d][4]&&(u=c.s2(d))}};return f(a),f(o),o.espera(Math.max(0,a.t-o.t)+.35,25),a.espera(o.t-a.t),{ini:t,dur:o.t-t,cabos:s,sale:r[r.length-1],pos:yp(a,o)}}var Vs=[["ins",{ar:"#e9edf2",ab:"#1f2a3d"},"Inspector"],["seg",{ar:"#1d2b4a",ab:"#1d2b4a"},"Seguridad"],["seg",{ar:"#4a5138",ab:"#4a5138"},"Guía canino"],["can",{},"Canino"]];var to=new it;function ri(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;to.copy(t),to[n]=0,to.normalize();let h=.5*a/(a+o),f=1-to.angleTo(i)/l;return Math.sign(to[e])===1?f*h:o/(a+o)+h+h*(1-f)}var Ac=class i extends Ge{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new it,h=new it,f=new it(t,e,n).divideScalar(2).subScalar(r),c=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=c.length/6,x=new it,m=.5/a;for(let g=0,M=0;g<c.length;g+=3,M+=2)switch(l.fromArray(c,g),h.copy(l),h.x-=Math.sign(h.x)*m,h.y-=Math.sign(h.y)*m,h.z-=Math.sign(h.z)*m,h.normalize(),c[g+0]=f.x*Math.sign(l.x)+h.x*r,c[g+1]=f.y*Math.sign(l.y)+h.y*r,c[g+2]=f.z*Math.sign(l.z)+h.z*r,u[g+0]=h.x,u[g+1]=h.y,u[g+2]=h.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[M+0]=ri(x,h,"z","y",r,n),d[M+1]=1-ri(x,h,"y","z",r,e);break;case 1:x.set(-1,0,0),d[M+0]=1-ri(x,h,"z","y",r,n),d[M+1]=1-ri(x,h,"y","z",r,e);break;case 2:x.set(0,1,0),d[M+0]=1-ri(x,h,"x","z",r,t),d[M+1]=ri(x,h,"z","x",r,n);break;case 3:x.set(0,-1,0),d[M+0]=1-ri(x,h,"x","z",r,t),d[M+1]=1-ri(x,h,"z","x",r,n);break;case 4:x.set(0,0,1),d[M+0]=1-ri(x,h,"x","y",r,t),d[M+1]=1-ri(x,h,"y","x",r,e);break;case 5:x.set(0,0,-1),d[M+0]=ri(x,h,"x","y",r,t),d[M+1]=1-ri(x,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Iv=["#e4e1da","#2f4a6d","#7a2e34","#3f5f4a","#8f989f","#24282e","#b98f57","#5c7fa3","#6b5876","#a9503a","#cfd4d9","#394b3a","#7c8792","#8a664a"],Mp=["#262b35","#3a3f47","#2d3648","#4a4640","#5a2a35"],Lv=["#2c3e57","#1f2937","#4b4a45","#33415c","#5b6470","#6d6456","#22262c"],Dv=["#15181c","#7c2230","#20466e","#5d6368","#2f5a49","#b98330"],ts=(i,t)=>{let e=atob(i),n=e.length,s=new Uint8Array(n);for(let r=0;r<n;r++)s[r]=e.charCodeAt(r);return new t(s.buffer)},Nv={25:4,27:6},Uv=`uniform highp sampler2D uG;attribute vec3 hueso;attribute vec3 peso;attribute float parte;attribute vec3 iPose;attribute vec3 iAr;attribute vec3 iAb;varying vec3 vTinte;
mat3x4 filas(int b,int p){return mat3x4(texelFetch(uG,ivec2(b*3,p),0),texelFetch(uG,ivec2(b*3+1,p),0),texelFetch(uG,ivec2(b*3+2,p),0));}
mat3x4 pose(int p){return filas(int(hueso.x+.5),p)*peso.x+filas(int(hueso.y+.5),p)*peso.y+filas(int(hueso.z+.5),p)*peso.z;}`,Fv=matchMedia("(pointer:coarse)").matches,wc=class i{constructor(t,e=1800,n=60){let s=window.SG3DG;this.max=e,this.cerca=n,this.S=t,this.c=new re,this.per={},this.todas=[];for(let c of s.g){let u=ts(c.G,Float32Array),d=c.nb,p=new Cs(u,d*3,u.length/(d*12),Jn,En);p.needsUpdate=!0;let x=this.per[c.id]={id:c.id,mano:c.mano,alto:c.alto},m=c.id==="can"?4:c.id==="sen"?36:c.id.length>2?6:0,g=m||Math.min(n,40);x.pal=c.pal,x.h=this.malla(c.h,p,c.t,c.id==="sen"?14:g),c.l&&(x.l=this.malla(c.l,p,null,m||e>>1))}this.pas=s.g.filter(c=>c.id.length===2).map(c=>c.id);let r=(c,u,d)=>{let p=new ni(c,u,d);return p.frustumCulled=!1,p.count=0,p.instanceMatrix.setUsage(Fs),p.setColorAt(0,new re("#fff")),t.add(p),this.todas.push(p),p},a=(c={})=>new Ve({roughness:.55,...c}),o=[],l=(c,u,d,p,x,m,g=.03,M=2)=>{let w=new Ac(c,u,d,M,Math.min(g,c/2.01,u/2.01,d/2.01));w.translate(p,x,m),o.push(w)};l(.36,.54,.22,0,.35,0,.05,3);for(let c of[-.11,-.037,.037,.11])l(.026,.46,.236,c,.35,0,.012,1);this.maleta=r(ms(o),a({roughness:.42}),e>>1);{let c=new Ge(.36,.54,.22);c.translate(0,.35,0),this.maletaL=r(c,a({roughness:.42}),e>>1)}o.length=0;for(let c of[-.13,.13])for(let u of[-.07,.07]){let d=new bn(.035,.035,.03,8).toNonIndexed();d.rotateZ(Math.PI/2),d.translate(c,.035,u),o.push(d)}for(let c of[-.09,.09])l(.016,.4,.016,c,.82,-.08,.004,1);l(.21,.03,.03,0,1.02,-.08,.012,1),this.manija=r(ms(o.map(c=>c.index?c.toNonIndexed():c)),a({color:"#2b2f35",metalness:.4}),e>>1),o.length=0,l(.29,.44,.15,0,0,0,.06,3),l(.22,.2,.06,0,-.08,-.09,.03,2),this.morral=r(ms(o),a({roughness:.9}),e>>1),o.length=0,l(.075,.15,.012,0,0,0,.006,1),this.cel=r(ms(o),a({color:"#101215",roughness:.2,emissive:"#5b7fa8",emissiveIntensity:.25}),e>>2);let h=new bn(.036,.024,.46,8);h.translate(0,.2,0),this.paleta=r(h,new Ve({color:"#ff5a14",emissive:"#ff4a08",emissiveIntensity:1.1,roughness:.4}),40);let f=new pa(.36,16);f.rotateX(-Math.PI/2),f.translate(0,.03,0),this.sombra=r(f,this.ms=new an({transparent:!0,opacity:.25,depthWrite:!1,toneMapped:!1}),e+12),this.sombra.renderOrder=1,this.quien=[],this.px=new Float32Array(e*3),this.fr=new Di,this.mm=new Ue,this.es=new Pi(new it,1.1)}malla(t,e,n,s){let r=new Da,a=(p,x,m,g)=>r.setAttribute(p,new An(x,m,g)),o=ts(t.p,Int16Array),l=ts(t.nn,Int8Array),h=new Float32Array(o.length),f=ts(t.w,Uint8Array);for(let p=0;p<h.length;p++)h[p]=o[p]/8e3;a("position",h,3);let c=new Float32Array(l.length);for(let p=0;p<c.length;p++)c[p]=l[p]/127;a("normal",c,3),a("hueso",new Float32Array(ts(t.b,Uint8Array)),3),a("peso",new Float32Array(f).map(p=>p/255),3),a("parte",new Float32Array(ts(t.m,Uint8Array)),1),r.setIndex(new An(ts(t.f,Uint16Array),1));let u=new Ve({roughness:.78,side:Ze,alphaTest:n?.45:0});if(t.uv){a("uv",ts(t.uv,Uint16Array),2,!0);let p=new wn;p.flipY=!1,p.colorSpace=on,p.anisotropy=4;let x=new Image;x.onload=()=>{p.image=x,p.needsUpdate=!0,this.listo&&this.listo()},x.src="data:image/webp;base64,"+n,u.map=p}else{let p=ts(t.c,Uint8Array);a("color",new Float32Array(p).map(x=>Math.pow(x/255,2.2)),3),u.vertexColors=!0}u.onBeforeCompile=p=>{p.uniforms.uG={value:e},p.vertexShader=Uv+`
`+p.vertexShader.replace("#include <beginnormal_vertex>","mat3x4 G0=pose(int(iPose.x+.5));if(iPose.z>.01)G0=G0*(1.-iPose.z)+pose(int(iPose.y+.5))*iPose.z;vec3 objectNormal=vec4(normal,0.)*G0;vTinte=parte>.5&&parte<1.5?iAr:parte>1.5&&parte<2.5?iAb:vec3(1.);").replace("#include <begin_vertex>","vec3 transformed=vec4(position,1.)*G0;"),p.fragmentShader=`varying vec3 vTinte;
`+p.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=vTinte;`)};let d=new ni(r,u,s);return d.frustumCulled=!1,d.count=0,d.instanceMatrix.setUsage(Fs),d.at=["iPose","iAr","iAb"].map(p=>{let x=new ls(new Float32Array(s*3),3);return x.setUsage(Fs),r.setAttribute(p,x),x}),d.tope=s,this.S.add(d),this.todas.push(d),d}empieza(t,e,n,s={}){this.n=0,this.off=t,this.filtro=e,this.L=[],this.cam=n,this.tr=s,n.updateMatrixWorld(),this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));for(let r of this.todas)r.count=0}static m(t,e,n,s,r,a,o,l,h=0){let f=e*16,c=Math.sin(h),u=Math.cos(h);t[f]=o*l,t[f+1]=0,t[f+2]=-a*l,t[f+3]=0,t[f+4]=a*c*l,t[f+5]=u*l,t[f+6]=o*c*l,t[f+7]=0,t[f+8]=a*u*l,t[f+9]=-c*l,t[f+10]=o*u*l,t[f+11]=0,t[f+12]=n,t[f+13]=s,t[f+14]=r,t[f+15]=1}cosa(t,e,n,s,r,a,o=0,l=1){let h=t.count;h>=t.instanceMatrix.count||(i.m(t.instanceMatrix.array,h,e,n,s,Math.sin(r),Math.cos(r),l,o),a&&t.setColorAt(h,this.c.set(a)),t.count=h+1)}pon(t,e,n,s,r,a){if(!this.filtro(t.f))return;let o=4.7+t.h+t.f*(4+this.off);if(this.es.center.set(t.x,o+.9,t.z),!this.fr.intersectsSphere(this.es))return;let l=Math.sin(e*13.7+n*7.31)*43758.5,h=l-Math.floor(l),f=h*97.3%1,c=h*31.7%1,u=h*53.9%1,d=this.pas,p=d[f*d.length|0];t.banca&&(p==="f2"||p==="f3")&&(p=u>.5?"f1":"f4");let x=c>.45,m=!x||u>.6?u>.45:!1,g,M=0,w=0;if(t.sent)g=m?27:26;else if(!t.m)g=m?25:24;else{let y=((t.s/1.42+h)%1+1)%1*12;g=Math.floor(y),w=y-g,M=(g+1)%12,x&&(g+=12,M+=12)}let A,b;p==="m2"||p==="f2"?(A=Mp[h*89%5|0],b=u>.5?A:Mp[c*5|0]):(A=Iv[(h*89|0)%14],b=Lv[(h*61|0)%7]),a||(A=s),this.L.push({id:p,x:t.x,y:o,z:t.z,g:t.g,e:.96+h*.07,a:g,b:M,mz:w,ar:A,ab:b,d:this.cam.position.distanceToSquared(this.es.center),col:s,nat:a,mal:x,cm:Dv[f*47%6|0],mo:!x&&u>.3||x&&u>.85,sent:t.sent,mv:t.m,q:r*1e3+n})}ponE(t,e,{ar:n="#fff",ab:s="#fff",baja:r=0,col:a="#111827",q:o=-1,pal:l=0}={}){if(!this.filtro(e.f))return;let h=4.7+e.h+e.f*(4+this.off),f=t==="can",c,u=0,d=0,p=(e.s/(f?.62:1.42)%1+1)%1*12;e.m?(c=Math.floor(p),d=p-c,u=(c+1)%12,f&&r&&(c+=12,u+=12)):(c=e.pose||(f&&r?25:24),e.pose2&&(u=e.pose2,d=e.mz)),this.es.center.set(e.x,h+.9,e.z),this.L.push({id:t,x:e.x,y:h,z:e.z,g:e.g,e:1,a:c,b:u,mz:d,ar:n,ab:s,d:this.cam.position.distanceToSquared(this.es.center)*.2,col:a,nat:!0,q:o,per:t!=="sen",pal:l})}termina(){let t=this.L,e=Fv?361:676,n=t.filter(a=>a.d<e);n.length>this.cerca&&n.sort((a,o)=>a.d-o.d);let s=Math.min(n.length,this.cerca);for(let a=0;a<s;a++)n[a].h=1;let r=this.c;for(let a of t){let o=this.per[a.id],l=a.h||!o.l?o.h:o.l;if(l.count>=l.tope&&(l=o.l||l,l.count>=l.tope))continue;let h=l.count++,f=Math.sin(a.g),c=Math.cos(a.g),u=a.e;i.m(l.instanceMatrix.array,h,a.x,a.y,a.z,f,c,u);let[d,p,x]=l.at;d.array[h*3]=a.a,d.array[h*3+1]=a.b,d.array[h*3+2]=a.mz,r.set(a.ar),p.array[h*3]=r.r,p.array[h*3+1]=r.g,p.array[h*3+2]=r.b,r.set(a.ab),x.array[h*3]=r.r,x.array[h*3+1]=r.g,x.array[h*3+2]=r.b,this.cosa(this.sombra,a.x,a.y,a.z,0,a.nat?a.col:"#000000",0,a.id==="can"?.8:1);let m=(w,A)=>[a.x+c*w*u+f*A*u,a.z-f*w*u+c*A*u],g=a.d>4900;if(a.mal){let[w,A]=a.sent?m(-.33,.42):a.mv?m(-.3,-.72):m(-.46,.02),b=a.mv&&!a.sent?.52:0,y=a.g+(a.sent?1.57:0);this.cosa(g?this.maletaL:this.maleta,w,a.y,A,y,a.cm,b),g||this.cosa(this.manija,w,a.y,A,y,null,b)}if(a.mo&&!a.sent&&!g){let[w,A]=m(0,-.235);this.cosa(this.morral,w,a.y+o.alto*.715*u,A,a.g,a.cm)}if(a.pal&&o.pal)for(let w of[0,1]){let A=o.pal[a.a*2+w],b=o.pal[a.b*2+w],y=a.mz,_=P=>[0,1,2].map(G=>A[P][G]*(1-y)+b[P][G]*y),E=_(0),L=_(1),[I,k]=m(E[0],E[2]),O=this.paleta,T=O.count;if(T>=40)break;let C=this.vd||(this.vd=[new it,new it(0,1,0),new kn,new it(1,1,1),new Ue,new it]);C[0].set(c*L[0]+f*L[2],L[1],-f*L[0]+c*L[2]).normalize(),C[2].setFromUnitVectors(C[1],C[0]),C[5].set(I,a.y+E[1]*u,k),C[4].compose(C[5],C[2],C[3]),C[4].toArray(O.instanceMatrix.array,T*16),O.setColorAt(T,this.c.set("#ffffff")),O.count=T+1}let M=Nv[a.a];if(M!==void 0&&a.h&&o.mano.length&&a.id!=="sen"){let w=o.mano[M],A=o.mano[M+1],[b,y]=m((w[0]+A[0])/2,(w[2]+A[2])/2+.06);this.cosa(this.cel,b,a.y+(w[1]+A[1])/2*u+.07,y,a.g,a.per?"#e8eaed":"#101215",-.75,a.per?1.7:1)}if(a.q>=0&&this.n<this.max){let w=this.n++;this.px[w*3]=a.x,this.px[w*3+1]=a.y,this.px[w*3+2]=a.z,this.quien[w]=a.q}}for(let a of this.todas){if(a.visible=a.count>0,!a.count)continue;let o=(l,h)=>{l.clearUpdateRanges(),l.addUpdateRange(0,h),l.needsUpdate=!0};if(o(a.instanceMatrix,a.count*16),a.at)for(let l of a.at)o(l,a.count*3);else o(a.instanceColor,a.count*3)}}};var Ec=78,Rc=.12,yi={r0:[1.6,-12,0],r1:[50.85,-11.8,0],r2:[127.5,-11,0],r3:[149,-11,0],l0:[1.6,12.15,0],l1:[50.85,12.1,0],l2:[127.5,11.4,0],l3:[149,11.4,0],t0:[1.6,0,0],p0:[6.9,0,0],p1:[20.4,.4,0],s0:[34.8,4.1,1],s1:[37,4.1,1],s2:[94,4.1,1],h:[37,.4,1],e0:[32.6,.4,1],n0:[34.8,-4,1],n1:[37,-4.5,1],n2:[98.4,-4.8,1],v:[94,-1.7,1],w:[98.4,-1.7,1],c3:[130.5,-3.8,1],e:[149,-3.6,1]},Sp=[["r0","r1"],["r1","r2"],["r2","r3"],["l0","l1"],["l1","l2"],["l2","l3"],["r0","t0"],["t0","l0"],["r1","l1"],["r2","l2"],["t0","p0"],["p0","p1"],["p1","e0"],["e0","h"],["s0","s1"],["s1","s2"],["s1","h"],["h","n1"],["n0","n1"],["n1","n2"],["s2","v"],["v","w"],["w","n2"],["n2","c3"],["c3","e"],["e","r3"],["e","l3"]],Tp=(i,t)=>Math.hypot(i[0]-t[0],i[1]-t[1],(i[2]-t[2])*4),Cc=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Tp(i[e-1],i[e]);return t},io=Object.keys(yi),Kn={};for(let i of io){Kn[i]={};for(let t of io)Kn[i][t]=i===t?[0,i]:[1e9,null]}for(let[i,t]of Sp){let e=Tp(yi[i],yi[t])+(yi[i][2]!==yi[t][2]&&(i==="e"||t==="e")?20:0);Kn[i][t]=[e,t],Kn[t][i]=[e,i]}for(let i of io)for(let t of io)for(let e of io)Kn[t][i][0]+Kn[i][e][0]<Kn[t][e][0]&&(Kn[t][e]=[Kn[t][i][0]+Kn[i][e][0],Kn[t][i][1]]);var Ov=(i,t)=>{let e=[yi[i]];for(;i!==t;)i=Kn[i][t][1],e.push(yi[i]);return e};function no(i,t,e,n){let s=null;for(let[r,a]of Sp){let o=yi[r],l=yi[a];if(o[2]!==e||l[2]!==e)continue;let h=l[0]-o[0],f=l[1]-o[1],c=Math.max(0,Math.min(1,((i-o[0])*h+(t-o[1])*f)/(h*h+f*f))),u=[o[0]+h*c,o[1]+f*c,e],d=Math.hypot(u[0]-i,u[1]-t);(!s||d<s.l)&&(s={l:d,a:r,b:a,q:u})}return{x:i,z:t,f:e,g:n,a:s.a,b:s.b,ap:s.l>.05?[s.q,[i,t,e]]:[[i,t,e]]}}function eo(i,t){let e=[...i.ap].reverse();if(i.a===t.a&&i.b===t.b){let r=[...e,...t.ap];return{P:r,l:Cc(r)}}let n=null;for(let r of[i.a,i.b])for(let a of[t.a,t.b]){let o=Cc([e[e.length-1],yi[r]])+Kn[r][a][0]+Cc([yi[a],t.ap[0]]);(!n||o<n.l)&&(n={l:o,i:r,j:a})}let s=[...e,...Ov(n.i,n.j),...t.ap];return{P:s,l:Cc(s)}}var bp={A16:[34.8,-2.4],A17:[38.4,-2.4],A22:[38.4,3.2],A23:[34.8,5.2],A13:[48.1,-5.2],A10:[82,-5.2]},Gr={};{let i=(t,e,n,s,r)=>{Gr[t]=no(s,r,e,Math.atan2(n.x-s,n.z-r))};for(let t in Je){let e=Je[t],n=Math.min(e.a/2-.45,2.2);e.e==="x"?i(t,0,e,e.x+1,e.z+(e.z<0?n:-n)):i(t,0,e,e.x+n,e.z+(e.z<0?-1:1))}for(let t in bp)i(t,1,Re[t],...bp[t]);i("PA",0,Ke.PA,6.5,4.7),i("PB",0,Ke.PB,6.5,1.6)}var Bv=[[0,0],[-1.2,.6],[-3,0],[-1.7,-.25]],Pc=class{constructor(t,e,n){this.S=[],this.E={},this.R=[],this.J=t;for(let c of n)this.E[c]=[{h:-1e9,ab:1}];let s=t.map(c=>({...c,j:c,p:1,pre:[]})),r=e.map(c=>{let u=c.nodos?kr(c,0,!1):Iu(c,0),d={r:1,c,dur:u.dur,lo:c.t0+.1,hi:c.t1-u.dur-.3,pre:[]};return c.nodos||(d.B=no(...u.puerta,1)),d});for(let c of r)if(c.c.tras){let u=r.find(d=>d.c.id===c.c.tras);u&&c.pre.push(u)}for(let c of r){c.pt=[];for(let u of s)c.c.puertas.includes(u.id)&&(!u.ab&&u.t>=c.c.t0-5.01&&u.t<=c.c.t1+.01?(c.pre.push(u),u.lo0!==void 0&&(u.lo=Math.min(u.lo,Math.max(u.lo0,c.c.t0))),u.hi=Math.min(u.hi,Math.max(u.lo,c.hi-.5)),c.pt.push(u),u.pr=1):u.ab&&u.t>=c.c.t0&&u.t<=c.c.t1+5&&(u.pre.push(c),c.hi=Math.min(c.hi,u.hi-c.dur-.3),c.pt.push(u),u.pr=1))}let a={};for(let c of[...s].sort((u,d)=>u.t-d.t||u.ab-d.ab))a[c.id]&&c.pre.push(a[c.id]),a[c.id]=c;let o=[...s,...r],l=-60,h=no(147,-3.7,1,-Math.PI/2);this.S.push({t0:-1e9,t1:-60,c:zi([[148,-3.6,1,0,0],[147,-3.7,1,0,0]]),q:1});let f=c=>{if(c.p)return Gr[c.id];if(c.B)return c.B;let u=kr(c.c,0,!1).cabos.map(x=>no(x[0],x[1],c.c.bloque?1:0,0)),d=eo(h,u[0]).l,p=eo(h,u[1]).l;return c.inv=p<d,u[c.inv?1:0]};for(;o.length;){let c=o.filter(y=>y.pre.every(_=>_.h!==void 0));c.length||(c=o);for(let y of c)y.m=f(y),y.v=y.m===h?{l:0}:eo(h,y.m),y.d=y.v.l/Ec;let u=y=>Math.max(l+y.d,y.lo),d=y=>{let _=u(y)+y.dur;return c.some(E=>!(E.r&&E.c.tras)&&E.lo<_&&Math.max(_+eo(y.m,E.m).l/Ec,E.lo)>E.hi&&u(E)<=E.hi+3)},p=c.filter(y=>!(y.r&&y.c.tras&&d(y)));p.length&&(c=p);let x=Math.min(...c.map(y=>y.lo-y.d));x>l&&(l=x);let m=c.filter(y=>y.lo-y.d<=l+1e-6),g=m.reduce((y,_)=>_.hi<y.hi?_:y),M=g,w=l+g.d>g.hi?m.filter(y=>y.hi<=g.hi+3):0;if(w)M=w.reduce((y,_)=>_.d<y.d?_:y);else for(let y of[...m].sort((_,E)=>_.d-E.d)){if(y===g||y.d>=M.d&&M!==g)break;if(Math.max(l+y.d,y.lo)+(y.dur||Rc)+(y.m===g.m?0:eo(y.m,g.m).l/Ec)<=g.hi){M=y;break}}let A=l+M.d;M.v.P&&M.v.l>.05&&this.S.push({t0:l,t1:A,c:zi(M.v.P.map(y=>[y[0],y[1],y[2],0,0])),B:M.m,x:M});let b=Math.max(A,M.lo);if(M.sale=l,M.p)this.S.push({t0:A,t1:b+Rc,B:M.m,x:M,desde:b}),M.h=b+Rc,M.j.h=b+Rc/2,(this.E[M.id]=this.E[M.id]||[]).push({h:M.j.h,ab:M.ab}),l=M.h,h=M.m;else{let y=M.c.nodos?kr(M.c,b,M.inv):Iu(M.c,b);this.S.push({t0:A,t1:b,B:M.m,x:M}),this.S.push({t0:b,t1:b+y.dur,r:y,x:M}),M.h=b+y.dur,M.rev=y,l=M.h,h=M.c.nodos?no(y.sale[0],y.sale[1],M.c.bloque?1:0,0):M.m}o=o.filter(y=>y!==M)}for(let c in this.E)this.E[c].sort((u,d)=>u.h-d.h);for(let c of r){let u=c.c,d=c.pt.filter(M=>!M.ab),p=c.pt.filter(M=>M.ab),x=c.rev.ini,m=x+c.dur,g=Math.max(m,...p.map(M=>M.h));this.R.push({...u,sitios:Gs(u).map(M=>M.n),ini:x,listo:m,dur:c.dur,desde:Math.min(c.sale,...d.map(M=>M.sale)),hasta:g,cierra:d.map(M=>({id:M.id,h:M.h})).sort((M,w)=>M.h-w.h),abre:p.map(M=>({id:M.id,h:M.h})).sort((M,w)=>M.h-w.h),tarde:Math.max(0,g-u.t1),fase:M=>M<x?0:M<m?1:M<g?2:3})}this.R.sort((c,u)=>c.t0-u.t0)}abierta(t,e){let n=0;for(let s of this.E[t]||[]){if(s.h>e)break;n=s.ab}return!!n}seg(t){let e=this.S,n=0,s=e.length-1;for(;n<s;){let r=n+s+1>>1;e[r].t0<=t?n=r:s=r-1}return n}pos(t,e,n){let s=this.seg(e),r=this.S[s],a=.07;if(this.en(s,t,e,n),t&&s&&e<r.t0+a){let o={};this.en(s-1,t,r.t0-1e-6,o);let l=(e-r.t0)/a,h=Math.hypot(n.x-o.x,n.z-o.z);h>.15&&(n.x=o.x+(n.x-o.x)*l,n.z=o.z+(n.z-o.z)*l,n.f=o.f+(n.f-o.f)*l,n.m||(n.m=1,n.s=h*l))}return!0}en(t,e,n,s){let r=this.S[t];if(s.sent=0,s.h=0,r.r){r.r.pos(e,Math.min(n,r.t1-1e-6),s),n>=r.t1&&(s.m=0);return}let a=r,o=t;for(;!a.c&&!a.r&&o;)a=this.S[--o];if(a.r)a.r.pos(e,a.t1-1e-6,s),s.m=0,s.pose=24;else{let l=a.c.L,h=a===r?Math.min(l,(n-r.t0)*Ec):l,[f,c]=Bv[e],u=Math.max(0,h+f);Qi(a.c,u,0,s),c&&(s.x+=Math.cos(s.g)*c,s.z-=Math.sin(s.g)*c),s.s=u,s.m=h<l&&n<r.t1&&u>0?1:0,s.pose=24}!e&&r.B&&!r.c&&r.B.g!==void 0&&(s.g=r.B.g,r.desde!==void 0&&n>=r.desde&&n<r.t1&&(s.pose=25)),!e&&r.c&&n>=r.t1&&r.B&&(s.g=r.B.g||s.g)}salta(t){let e=this.seg(t),n=r=>r.x&&(r.x.r||r.x.pr);if(n(this.S[e])&&t<this.S[e].t1+.05)return t;let s=this.S.slice(e+1).find(n);return s?s.t0:null}hace(t){let e=this.seg(t),n=this.S[e],s=n.x;return!s||t>=n.t1?null:s.p?{va:!!n.c,id:s.id,ab:s.ab}:{va:!n.r,proc:s.c}}};var Fn=72,Ap={};for(let i in Ce)Ap[i]=sp(Ce[i]);var zv=/A33\d|A34\d|A35\d|B7[5678]\d|B78/,so=(i,t)=>t>0&&Gn(i+21,t)<.33&&!(t>1&&Gn(i+21,t-1)<.33)?t-1:t,Gn=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ic=class{constructor(t){this.api=t,this.k="",this.V=[],this.R=[],this.lista={}}arma(){let{api:t}=this,e=t.st(),n=t.firma();if(n===this.k)return!1;this.k=n,this.eq=new Pc(this.cambios(),t.procesos(),[]),this.R=this.eq.R,this.lista={};for(let s of this.R)s.nodos||(this.lista[s.b.i]=s.listo);return this.V=e.acc.map((s,r)=>this.vuelo(s,r)).filter(Boolean),!0}cambios(){let{api:t}=this,[e,n]=t.dia(),s=[],r=t.st().acc.filter(c=>c.acc==="emb"),a=t.procesos().filter(c=>!c.nodos).map(c=>({id:t.PRSALA[c.k],t0:c.t0,t1:c.t1})).filter(c=>!r.some(u=>u.ini<c.t1&&u.ini+u.dur>c.t0&&t.reglaEsc(u).ab.includes(c.id))),o=c=>{let u=t.rutear(c),d=new Set;if(c>=e&&c<n){for(let x of u.abiertas)Je[x]&&d.add(x);for(let x of u.esc)Re[x]&&d.add(x);let p=t.puntaSala(c);p.abre.A&&d.add("PA"),p.abre.B&&d.add("PB");for(let x of a)c>=x.t0&&c+4.9<x.t1&&d.delete(x.id)}return d},l=new Set,h=null,f={};for(let c=e;c<=n;c+=5){let u=o(c),d=t.rutear(c);for(let p of l)u.has(p)||s.push({id:p,ab:0,t:c,lo:c,lo0:f[p],hi:c+3});for(let p of u)if(!l.has(p)){let x=t.PUERTA[p],m=Ke[p]||h&&((h.cierre||{})[p]||x&&[x.a,x.b].some(g=>h.dueno[g]&&d.dueno[g]&&h.dueno[g]!==d.dueno[g])||Re[p]&&t.st().acc.some(g=>g.acc==="emb"&&g.ini<c&&g.ini+g.dur>=c&&(t.reglaEsc(g).ce||[]).includes(p)));s.push({id:p,ab:1,t:c,lo:m?c:c-4,hi:c})}for(let p of d.rutas)if(p.ok)for(let x of p.puertas)f[x]=c+5;for(let p of r)if(p.ini<=c&&p.ini+p.dur>c)for(let x of t.reglaEsc(p).ab)f[x]=c+5;l=u,h=d}return s}habil(t,e,n){let s=-1e9;for(let r of t){let a=this.ult(r,n);a&&a.ab&&(s=Math.max(s,a.h))}if(e){for(let r of this.eq.J)if(!r.ab&&r.t<=n&&r.t>n-5){let a=this.api.PUERTA[r.id];a&&(e.includes(a.a)||e.includes(a.b))&&(s=Math.max(s,r.h))}}return s}ult(t,e){let n=null;for(let s of this.eq.J)s.id===t&&s.t<=e&&(n=s);return n}revisiones(t){return this.R.filter(e=>t>=e.desde&&t<e.hasta+.4)}vuelo(t,e){let{api:n}=this,s=(t.v||"").match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),r=zv.test(t.v||""),a=r?240:150,o=t.ini+t.dur,l=t.acc==="des",h={a:t,i:e,ancho:r,N:a,fin:o,llega:l,c:t.tipo+(l?"D":"E"),nom:(t.v||"").split(" · ")[0].replace("?","").trim()||"sin número",al:s?s[1]:"",semilla:e*37%997};if(l&&t.bus)return h.N=0,h.remoto=!0,h;let f=[];for(let c=Math.floor(t.ini/5)*5;c<o;c+=5)f.push(c);if(l){let c={};h.tr=f.map(m=>{let g=n.rutear(m).rutas.find(w=>w.a.i===e);if(!g||!g.ok)return{t:m,ok:!1,aun:!g};let M=g.pasos.join();return{t:m,ok:!0,hab:this.habil(g.puertas,g.nodos,m),puertas:g.puertas,pasos:g.pasos,c:c[M]=c[M]||this.des(t,r,g)}});let u=h.tr.find(m=>m.ok);h.base=u?u.c:this.des(t,r,{nodos:["R3"],pasos:[]});let d=h.base.c.L/Fn,p=Math.max(2,Math.min(a/14,t.dur-d-1.5));h.T0=m=>{let g=so(h.semilla,m);return t.ini+.6+p*(g+Gn(h.semilla,g)*.6)/a+(m-g)*.006};let x=0;h.cola=0,h.pax=[];for(let m=0;m<a;m++){let g=h.T0(m),M=Math.max(0,Math.min(h.tr.length-1,Math.floor((g-f[0])/5)));if(h.tr[M]?.ok){let b=h.tr[M],y=Math.max(1,b.c.tope-1-h.cola*.55);if(b.hab>g+y/(Fn*(.86+.3*Gn(h.semilla+3,m))))h.pax.push({t0:g,c:b.c.c,alto:y,sale:b.hab+h.cola++*.04}),h.hab=Math.max(h.hab||0,b.hab);else{let _={t0:g,c:b.c.c},E=Gn(h.semilla+31,m),L=.25+E*2.2;E<.13&&so(h.semilla,m)===m&&so(h.semilla,m+1)===m+1&&g+_.c.L/(Fn*.84)+L<o-.6&&(_.pau={s:b.c.tope+(_.c.L-b.c.tope)*(.15+Gn(h.semilla+32,m)*.6),d:L}),h.pax.push(_)}continue}let w=h.tr.slice(M).find(b=>b.ok),A=x++;h.pax.push({t0:g,c:(w?w.c:h.base).c,alto:Math.max(1,(w?w.c:h.base).tope-1-A*.55),sale:w?w.t+A*.05:1/0})}h.espera=x}else{let c=t.psn,u=c==="19"||c==="20",d=Ce[u?"P":c];h.S=d,h.L=Ap[u?"P":c],h.ing=zi(Mc(c,t.tipo)),h.cruza=rp(h.ing.P),h.ab={};for(let k of d.bl)h.ab[k.a]=zi(ap(c,r,t.bus,k.a));let p=t.dur,x=Object.values(h.ab)[0].L/Fn,m=n.abordaIni(t),g=m;if(u){let k=Math.floor(m/5)*5,O=Math.max(...[k,k+5].map(T=>this.habil([c==="19"?"PA":"PB",...c==="19"?["B7"]:[]],["H","T","P","L0"],T)));O>m&&(O<m+30||O>1e5)&&(m=O+.1),g=O>1e5?g:m}let M=Math.max(o-2-x,m+1.5),w=this.lista[e],A=Math.max(t.ini-Math.min(h.ing.L/Fn,6),w===void 0?-1/0:w+.3-(h.ing.L-14)/(Fn*1.16),...n.reglaEsc(t).ab.map(k=>{let O=this.ult(k,Math.floor(t.ini/5)*5),T=Re[k],C=T&&O&&O.ab?h.ing.P.findIndex(P=>Math.hypot(P[0]-T.x,P[1]-T.z)<.4):-1;return C>0?O.h+.1-h.ing.S[C]/(Fn*1.16):-1/0})),b=Math.max(A+2,g+(Math.max(o-2-x,g+1.5)-g)*.35-h.ing.L/Fn*.6);h.iniAb=m;let y=n.reglaEsc(t).ab,_=y.find(k=>(n.st().danos||{})[k]==="c"),E=1/0;if(_){let k=Re[_],O=h.ing.P.findIndex(T=>Math.hypot(T[0]-k.x,T[1]-k.z)<.4);O>0&&(E=h.ing.S[O]-1)}h.roto=E<1/0?_:null;let L=u&&!t.bus&&f.every(k=>{let O=n.rutear(k).rutas.find(T=>T.a.i===e);return O&&!O.ok});h.sinCam=L;let I=e*53%h.L.sillas;h.pax=[];for(let k=0;k<a;k++){let O=h.L[k<h.L.sillas?(k+I)%h.L.sillas:Math.min(h.L.length-1,k)],T=so(h.semilla,k),C=A+(b-A)*(T+Gn(h.semilla,T))/a+(k-T)*.006,P=h.ab[O[4]],G=P.P[0],N=h.ing.P[h.ing.P.length-1],F=Math.hypot(O[0]-N[0],O[4]-N[1]),Y=Math.abs(O[1]-O[4]),Q=Math.abs(O[2]-O[0]),Z=Math.hypot(O[0]-G[0],O[4]-G[1]),nt=Gn(h.semilla+5,T);h.entro=Math.max(h.entro||0,C+h.ing.L/(Fn*.86)+.2);let _t=m+(M-m)*nt-(Q+Y+Z)/Fn;_t=Math.max(_t,C+(h.ing.L+F+Y+Q)/Fn+.3),h.pax.push({ta:C,tb:L?1/0:_t,l:O,ab:P,g:G,u:N,d1:F,d2:Y,d3:Q,e1:Z,alto:E-k*.45}),!L&&E===1/0&&O[5]&&this.paseo(h,h.pax[k],k,u)}}return h}paseo(t,e,n,s){let r=Gn(t.semilla+41,n);if(r>.2)return;let a=e.l,o=t.S.f,l=t.S.bl.find(x=>x.a===a[4])||t.S.bl[0],h=[[a[0],a[1]],[a[0],a[4]]];if(s)h.push(...a[4]<0?[[38.4,a[4]],[38.6,-1.75],[43,-1.75],[43.1,-3],[41.4,-3.5],[41.4,-4.6-r*18]]:[[38.4,a[4]],[38.6,2.4],[43.3,2.4],[43.3,3.75],[41.7,3.8],[41.6,5.2],[41.4,6-(r-.2)*17]]);else{let x=l.x0+(l.x1-l.x0)*Gn(t.semilla+42,n);h.push([Math.abs(x-a[0])<4?a[0]+(x<a[0]?-5:5):x,a[4]])}let f=zi(h.map(x=>[x[0],x[1],o,0,.15])),c=s?1+r*4:.4+r*3,u=2*f.L/(Fn*.8)+c,d=e.ta+(t.ing.L+e.d1+e.d2+e.d3)/(Fn*.8)+1,p=e.tb-1-u-d;p<=0||e.tb>1e5||(e.ps={t:d+p*Gn(t.semilla+43,n),d:c,c:f,b:s})}des(t,e,n){let{P:s,tope:r}=ip(t.psn,e,n.nodos,n.pasos),a=zi(s);return{c:a,tope:a.S[r]}}pos(t,e,n,s){let r=t.pax[e];if(!r)return!1;let a=so(t.semilla,e),o=Gn(t.semilla+9,a)*1.7-.85,l=Gn(t.semilla+11,e)*6.28,h=Fn*(.86+.3*Gn(t.semilla+3,a)),f=m=>Math.max(-1,Math.min(1,o+(e-a)*(o>0?-.7:.7)+.24*Math.sin(m*.16+l))),c=m=>m*h+2*Math.sin(m*5.5*(.8+.4*Gn(t.semilla+12,a)));if(s.pose=0,s.sent=0,s.m=1,s.banca=r.l?r.l[5]:0,t.llega){if(n<r.t0||n>t.fin+4)return!1;let m=c(n-r.t0);if(r.pau&&m>r.pau.s){let g=n-r.t0-r.pau.d,M=c(Math.max(0,g));if(M<=r.pau.s)return Qi(r.c,r.pau.s,f(r.pau.s)<0?-1:1,s),s.s=r.pau.s,s.m=0,!0;m=M}if(r.alto!==void 0)if(n<r.sale){if(m>=r.alto&&(m=r.alto,s.m=0),n>t.fin)return!1}else m=r.alto+c(n-r.sale);return m>=r.c.L?(s.fin=1,!1):(Qi(r.c,m,f(m),s),s.s=m,!0)}if(n<r.ta||n>t.fin)return!1;let u=c(n-r.ta),d=r.l;if(r.alto<1/0){let m=Math.max(1,r.alto);return u>=m&&(u=m,s.m=0),Qi(t.ing,u,f(u),s),s.s=u,!0}if(u<t.ing.L)return Qi(t.ing,u,f(u),s),s.s=u,!0;let p=t.S.f;if(s.f=p,s.h=0,n<r.tb){let m=u-t.ing.L;if(s.s=u,m<r.d1){let g=m/r.d1;return s.x=r.u[0]+(d[0]-r.u[0])*g,s.z=r.u[1]+(d[4]-r.u[1])*g+o*.35*Math.sin(g*3.1416),s.g=Math.atan2(d[0]-r.u[0],d[4]-r.u[1]),!0}if(m-=r.d1,m<r.d2)return s.x=d[0],s.z=d[4]+(d[1]-d[4])*m/r.d2,s.g=d[1]>d[4]?0:Math.PI,!0;if(r.ps&&n>r.ps.t){let g=r.ps,M=g.c.L,w=(n-g.t)*Fn*.8,A=g.d*Fn*.8;if(w<2*M+A){let b=w<M,y=b?w:w<M+A?M:2*M+A-w;return Qi(g.c,y,0,s),w>=M+A?s.g+=Math.PI:b||(s.m=0,g.b||(s.g=t.S.bl[0].z0<0?Math.PI:0)),s.s=w,!0}}return s.m=0,s.x=d[2],s.z=d[1],s.sent=d[5],s.g=d[5]?d[3]>0?Math.PI/2:-Math.PI/2:d[3],!0}let x=c(n-r.tb);if(s.s=x,x<r.d3+r.d2)return x=Math.max(0,x-r.d3),s.x=d[0],s.z=d[1]+(d[4]-d[1])*(r.d2?x/r.d2:1),s.g=d[1]>d[4]?Math.PI:0,!0;if(x-=r.d3+r.d2,x<r.e1){let m=x/r.e1;return s.x=d[0]+(r.g[0]-d[0])*m,s.z=d[4]+(r.g[1]-d[4])*m,s.g=Math.atan2(r.g[0]-d[0],r.g[1]-d[4]),!0}return x-=r.e1,x>=r.ab.L?(s.fin=1,!1):(Qi(r.ab,x,f(x),s),s.s=x,!0)}cuenta(t,e){if(e<t.a.ini-8)return{ya:0,va:0};if(e>=t.fin+4)return{ya:t.pax?t.N-(t.llega?this.sinSalir(t):t.roto||t.sinCam?t.N:0):0,va:0};let n=0,s=0,r={};for(let a=0;a<t.N;a++)r.fin=0,this.pos(t,a,e,r)?s++:r.fin&&n++;return{ya:n,va:s}}sinSalir(t){return t.pax.filter(e=>e.sale===1/0).length}enEscena(t){return this.V.filter(e=>t>=e.a.ini-6&&t<e.fin+4)}};var Qn=4.7+4,wp=.27,Ep=.5,kv={R3:"Pasillo a migración, final",R2:"Pasillo a migración",R1:"Pasillo 22–27, centro",R0:"Pasillo 22–27, punta",T:"Punta, puente 20",P:"Punta, puente 19",L0:"Pasillo 19–11, punta",L1:"Pasillo 19–11, centro",L2:"Pasillo a llegadas nacionales",L3:"Pasillo a llegadas nacionales, final",H:"Sala C7/B7"},Cp={22:"Sala C8/B6",24:"Sala C9/B5",27:"Sala B3",17:"Sala C6/B8",15:"Sala C5",P:"Sala C7/B7"},es={...Je,...Ke,...Re,...Sn,...Rn,...Le,...vn},ro=i=>!!(Re[i]||Sn[i]||Rn[i]||vn[i]&&vn[i].f||Le[i]&&Le[i].f),Gv=Object.keys(es),xs=(i,t,e,n,s,r)=>({map:[s,[[i,e],[t,e],[t,n],[i,n]]],x0:Math.min(i,t),x1:Math.max(i,t),z0:Math.min(e,n),z1:Math.max(e,n),n:r,en(a,o){return a>=this.x0&&a<=this.x1&&o>=this.z0&&o<=this.z1?s:null}}),Lc=(i,t,e,n,s=.2)=>{let r=t[0]-i[0],a=t[2]-i[2],o=Math.hypot(r,a)||1,l=-a/o*e,h=r/o*e;return{n,map:[i[1],[[i[0]+l,i[2]+h],[t[0]+l,t[2]+h],[t[0]-l,t[2]-h],[i[0]-l,i[2]-h]],t[1]],en(f,c){let u=f-i[0],d=c-i[2],p=(u*r+d*a)/o;return p<-s||p>o+s||Math.abs(u*a-d*r)/o>e?null:i[1]+(t[1]-i[1])*Math.max(0,Math.min(1,p/o))}}},Vv=(i,t,e,n,s)=>({n:s,en(r,a){return Math.hypot(r-i,a-e)<n?t:null}}),Nc=(()=>{let i=[["Entrada a las salas, lado nacional",148.5,Qn,11.6,-Math.PI/2],["Entrada a las salas, lado internacional",148.5,Qn,-3.6,-Math.PI/2]];for(let t of["P","22","24","27","17","15"]){let e=Ce[t].bl[0];i.push([Cp[t],e.x0-1.4,Ce[t].f?Qn:4.7,e.a,Math.PI/2])}for(let t in fe){let e=fe[t],n=e.fijo[0],s=e.s?[e.x,e.s*16.5]:[1.6,0];i.push(["Puente de la "+t,n[0],4.7-(e.fijo.length>1?.2:.5),n[1],Math.atan2(s[0]-n[0],s[1]-n[1])])}return i.push(["Pasillo, junto a migración",146,4.7,-11,-Math.PI/2],["Pasillo, junto a llegadas nacionales",146,4.7,11.4,-Math.PI/2]),i})(),Dc=class{constructor(t){this.E=t,this.C=new Map;for(let s of t.muros)for(let r=Math.floor((s[0]-.7)/2);r<=Math.floor((s[1]+.7)/2);r++)for(let a=Math.floor((s[2]-.7)/2);a<=Math.floor((s[3]+.7)/2);a++){let o=r*1e3+a,l=this.C.get(o);l||this.C.set(o,l=[]),l.push(s)}let e=this.S=[];e.push(xs(0,150,-14.3,14.3,4.7,"4"),xs(31.8,150,-14.3,14.3,Qn,"8"),xs(22,31.8,-14.3,-.3,Qn,"8"),xs(22,31.8,2.4,14.3,Qn,"8"),xs(0,22,-14.3,-1.2,Qn,"8"));for(let s of[.4,1.7])e.push(Lc([31.6,Qn,s],[22.6,4.7,s],.42,"Escalera de la sala C7/B7",.25));for(let s in fe){let r=fe[s],a=r.s,o=r.r,l=[r.s?[r.x,4.7,a*(r.r?18.7:14.3)]:[0,4.7,0]],h="Puente de la "+s;r.fijo.forEach((x,m)=>l.push([x[0],4.7-(m===r.fijo.length-1?.5:.2),x[1]]));for(let x=1;x<l.length;x++)e.push(Lc(l[x-1],l[x],.95,h,.3),Vv(l[x][0],l[x][1],l[x][2],x===l.length-1?1.6:1,h));if(!o)continue;let f="Rampa de la "+s,c=(4.7+Qn)/2,u=r.x+o*2.2,d=u+o*gi,p=d+o*2;for(let x of[4.7,Qn])e.push(xs(r.x-(o>0?1.8:2.2),r.x+(o>0?2.2:1.8),a*(14.3-.1),a*18.4,x,x===4.7?h:f));e.push(xs(r.x-1,r.x+1,a*18.3,a*18.9,4.7,h));for(let[x,m]of[[17.6,Qn],[15.5,4.7]])e.push(Lc([u,m,a*x],[d,c,a*x],.72,f,.2));e.push(xs(d-o*.1,d+o*1.7,a*14.8,a*18.3,c,f))}let n=t.pisosM=t.pisosM||[];for(let{map:s}of e)if(s){let r=s[1].map(o=>o[0]),a=s[1].map(o=>o[1]);n.push({y:s[0],P:s[1],x0:Math.min(...r),x1:Math.max(...r),z0:Math.min(...a),z1:Math.max(...a),...s[2]!==void 0&&Math.abs(s[2]-s[0])>.6?{r:1,a:Math.min(s[0],s[2]),b:Math.max(s[0],s[2])}:{}})}}suelo(t,e,n,s){let r=null,a;for(let o of this.S){let l=o.en(t,e);l!==null&&Math.abs(l-n)<=Ep&&(r===null||l>r+.001)&&(r=l,a=o.n)}if(!s)for(let o in this.E.tele){let l=this.E.tele[o];if(l.k<.9||!l.B)continue;let h=Lc(l.E,l.B,.95,"",.1).en(t,e);h!==null&&Math.abs(h-n)<=Ep&&(r===null||h>r+.001)&&(r=h,a="Puerta del avión de la "+o)}return r!==null&&(this.n=a),r}cerrada(t){return this.E.puertas[t].ab<.55}choca(t,e,n,s=wp){if(this.muro(t,e,n,s))return 1;let r=this.fijo(t,e,n,s,!0);return r&&r!==1&&(!this.cerrada(r)||this.libre&&this.libre(r))?0:r}muro(t,e,n,s){let r=this.C.get(Math.floor(t/2)*1e3+Math.floor(e/2));if(r){for(let a of r)if(t>a[0]-s&&t<a[1]+s&&e>a[2]-s&&e<a[3]+s&&n+.32<a[5]&&n+1.6>a[4])return!0}return!1}fijo(t,e,n,s=wp,r){if(!r&&this.muro(t,e,n,s))return 1;for(let a of Gv){let o=es[a],l=ro(a)?Qn:4.7;if(Math.abs(n-l)>1.2)continue;let h=o.e==="x"?e-o.z:t-o.x,f=o.e==="x"?t-o.x:e-o.z;if(Math.abs(f)>.09+s||Math.abs(h)>o.a/2+s)continue;let c=Math.min(1.05,o.a/2-.15);return o.a/2-c>.2&&Math.abs(h)>c-s?1:a}return 0}anda(t,e,n){let s=this.choca(t.x,t.z,t.y),r=(h,f)=>{let c=this.suelo(h,f,t.y);if(c===null)return!1;let u=this.choca(h,f,c);return u&&!s?(u!==1&&(t.tope=u),!1):(t.x=h,t.z=f,t.y=c,t.n=this.n,!0)};t.tope=null;let a=Math.hypot(e,n),o=Math.max(1,Math.ceil(a/.12)),l=0;for(let h=0;h<o;h++){let f=e/o,c=n/o,u=t.x,d=t.z;if(!(r(u+f,d+c)||Math.abs(f)>1e-5&&r(u+f,d)||Math.abs(c)>1e-5&&r(u,d+c)))break;l+=Math.hypot(t.x-u,t.z-d)}return l}cerca(t){let e=null;for(let n in es){let s=es[n],r=ro(n)?Qn:4.7;if(Math.abs(t.y-r)>1.2)continue;let a=s.e==="x",o=Math.max(0,Math.abs(a?t.z-s.z:t.x-s.x)-s.a/2),l=Math.abs(a?t.x-s.x:t.z-s.z),h=Math.hypot(o,l);h<2&&(!e||h<e.q)&&(e={id:n,q:h})}return e&&e.id}lugar(t){if(t.n!=="4"&&t.n!=="8")return{n:t.n||"",k:null};let e=n=>t.x>=n[0]&&t.x<=n[1]&&t.z>=n[2]&&t.z<=n[3];if(t.n==="4"){for(let n of["H","T","P","R0","R1","R2","R3","L0","L1","L2","L3"])if(Ja[n].some(e))return{n:kv[n],k:n,s:n==="H"?"P":null};return{n:Rp(t)||"Nivel 4.70",k:null}}for(let n in Ce)if(n!=="P"&&e(Ce[n].r))return{n:Cp[n],k:null,s:n};return{n:Rp(t)||(t.z<-3.6?"Circulación internacional del 8.70":t.z>2.4?"Circulación nacional del 8.70":"Circulación del 8.70"),k:null}}},Rp=i=>Eu.find(t=>t[0]===i.n&&i.x>t[1]&&i.x<t[2]&&i.z>t[3]&&i.z<t[4])?.[5],Pp=i=>vn[i]?`la puerta del puente ${vn[i].p}`+(fe[vn[i].p].r?vn[i].f?" (embarque)":" (desembarque)":""):Le[i]?Le[i].n[0]==="A"?Le[i].n:"la puerta de servicio":i;var vs=.5,Ip=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Uc=class{constructor(t){this.M=t,this.N=new Map}nodo(t,e,n){let s=this.M.suelo(t*vs,e*vs,n,!0);if(s===null)return null;let r=t+","+e+","+Math.round(s*2),a=this.N.get(r);if(a!==void 0)return a;let o=t*vs,l=e*vs,h=this.M.fijo(o,l,s);return a=h===1?null:{k:r,i:t,j:e,x:o,y:s,z:l,d:h||null,c:this.M.muro(o,l,s,.6)?1.7:1,v:null},this.N.set(r,a),a}vec(t){if(t.v)return t.v;let e=[],n=Ip.map(([s,r])=>this.nodo(t.i+s,t.j+r,t.y));for(let s=0;s<8;s++){let r=n[s];if(r){if(s>3){let[a,o]=Ip[s];if(!n[a>0?0:1]||!n[o>0?2:3])continue}e.push(r,s>3?vs*1.4142:vs)}}return t.v=e}cerca(t,e,n){let s=null,r=1e9,a=Math.round(t/vs),o=Math.round(n/vs);for(let l=0;l<7&&!s;l++)for(let h=-l;h<=l;h++)for(let f=-l;f<=l;f++){if(Math.max(Math.abs(h),Math.abs(f))!==l)continue;let c=this.nodo(a+h,o+f,e);if(!c)continue;let u=Math.hypot(c.x-t,c.z-n);u<r&&(r=u,s=c)}return s}busca(t,e,n,s){let r=this.cerca(...t),a=e.map(g=>this.cerca(...g)).filter(Boolean);if(!r||!a.length)return null;let o=new Set(a),l=new Map([[r,0]]),h=new Map,f=new Set,c=[[0,r]],u=s?this.franja(s):null,d=u?.5:1,p=g=>Math.min(...a.map(M=>Math.hypot(M.x-g.x,M.z-g.z)+Math.abs(M.y-g.y)*2))*d,x=(g,M)=>{let w=c.push([g,M])-1;for(;w;){let A=w-1>>1;if(c[A][0]<=c[w][0])break;[c[A],c[w]]=[c[w],c[A]],w=A}},m=()=>{let g=c[0],M=c.pop();if(c.length){c[0]=M;let w=0;for(;;){let A=w*2+1;if(A>=c.length||(A+1<c.length&&c[A+1][0]<c[A][0]&&A++,c[A][0]>=c[w][0]))break;[c[A],c[w]]=[c[w],c[A]],w=A}}return g};for(;c.length;){let g=m()[1];if(f.has(g))continue;if(f.add(g),o.has(g)){let A=[];for(let b=g;b;b=h.get(b))A.push(b);return this.alisa(A.reverse())}let M=this.vec(g),w=l.get(g);for(let A=0;A<M.length;A+=2){let b=M[A];if(f.has(b))continue;let y=0;if(b.d&&b.d!==g.d&&(y=n(b.d),y===1/0))continue;let _=w+y+M[A+1]*b.c*(u&&u.has((b.i>>1)+","+(b.j>>1)+","+(b.y>6.7))?.5:1),E=l.get(b);(E===void 0||_<E-1e-9)&&(l.set(b,_),h.set(b,g),x(_+p(b),b))}}return null}franja(t){let e=new Set;for(let n=1;n<t.length;n++){let s=t[n-1],r=t[n],a=Math.hypot(r[0]-s[0],r[1]-s[1]),o=Math.ceil(a)+1;for(let l=0;l<=o;l++){let h=s[0]+(r[0]-s[0])*l/o,f=s[1]+(r[1]-s[1])*l/o,c=s[2]+(r[2]-s[2])*l/o>.5;for(let u of[-1,0,1])for(let d of[-1,0,1])e.add(Math.round(h)+u+","+(Math.round(f)+d)+","+c)}}return e}alisa(t){let e=[t[0]],n=[];for(let a of t)a.d&&n[n.length-1]!==a.d&&n.push(a.d);let s=0;for(;s<t.length-1;){let a=Math.min(t.length-1,s+44);for(;a>s+1&&!this.libre(t[s],t[a]);a=a-s>8?a-4:a-1);e.push(t[a]),s=a}let r=e.map(a=>[a.x,a.y,a.z]);return r.pu=n,r}libre(t,e){let n=Math.hypot(e.x-t.x,e.z-t.z),s=Math.ceil(n/.3),r=t.y;for(let a=1;a<s;a++){let o=a/s,l=t.x+(e.x-t.x)*o,h=t.z+(e.z-t.z)*o,f=this.M.suelo(l,h,r,!0);if(f===null||Math.abs(f-(t.y+(e.y-t.y)*o))>.1||this.M.muro(l,h,f,.42)||this.M.fijo(l,h,f)===1)return!1;r=f}return Math.abs(e.y-r)<.4}},ao=i=>{let t=0;for(let e=1;e<i.length;e++)t+=Math.hypot(i[e][0]-i[e-1][0],i[e][2]-i[e-1][2]);return t};function Oc(i,t){let e={d:1e9};for(let s=1;s<i.length;s++){let r=i[s-1],a=i[s],o=a[0]-r[0],l=a[2]-r[2],h=Math.max(0,Math.min(1,((t.x-r[0])*o+(t.z-r[2])*l)/(o*o+l*l||1))),f=r[1]+(a[1]-r[1])*h,c=Math.hypot(r[0]+o*h-t.x,r[2]+l*h-t.z)+Math.abs(f-t.y);c<e.d-1e-6&&(e={d:c,i:s,p:[r[0]+o*h,f,r[2]+l*h]})}if(!e.i)return 0;let n=[e.p,...i.slice(e.i)];return i.length=0,i.push(...n),e.d}var Fc=class{constructor(t,e=90){let n=new We,s=.34,r=[[-s,-.3],[0,.12],[0,.42],[-s,0],[s,-.3],[s,0]],a=[[0,1,2],[0,2,3],[4,2,1],[4,5,2]],o=[];for(let l of a)for(let h of l)o.push(r[h][0],0,r[h][1]);n.setAttribute("position",new ge(o,3)),this.m=new ni(n,new an({toneMapped:!1,side:Ze,transparent:!0,opacity:.92,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),e),this.m.frustumCulled=!1,this.m.renderOrder=3,this.m.count=0,this.max=e,t.add(this.m),this.R=[],this.S=t,this.d=new fn}pinta(t,e){let n=this.m;if(n.count=0,!t||t.length<2){n.visible=!1;return}n.visible=!0,n.material.color.set(e);let r=.55+performance.now()*.0011%1,a=0,o=0,l=this.d;for(let h=1;h<t.length&&a<this.max;h++){let f=t[h-1],c=t[h],u=Math.hypot(c[0]-f[0],c[2]-f[2]);if(u<1e-4)continue;let d=Math.atan2(c[0]-f[0],c[2]-f[2]),p=-Math.atan2(c[1]-f[1],u);for(;r<=o+u&&a<this.max;){let x=(r-o)/u;l.position.set(f[0]+(c[0]-f[0])*x,f[1]+(c[1]-f[1])*x+(Math.abs(p)>.3?.14:.035),f[2]+(c[2]-f[2])*x),l.rotation.set(p,d,0,"YXZ"),l.updateMatrix(),n.setMatrixAt(a++,l.matrix),r+=1}o+=u}n.count=a,n.instanceMatrix.needsUpdate=!0}rotulos(t){for(let e=0;e<Math.max(t.length,this.R.length);e++){let n=this.R[e];n||(n=this.R[e]=new ji(new Li({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1})),n.renderOrder=11,n.center.set(.5,0),this.S.add(n));let s=t[e];if(n.visible=!!s,!s)continue;let r=s[0]+s[4];if(n.kk!==r){n.kk=r,n.material.map?.dispose();let o=document.createElement("canvas"),l=o.getContext("2d"),h="700 40px system-ui,sans-serif";l.font=h;let f=Math.ceil(l.measureText(s[0]).width)+44;o.width=f,o.height=84,l.font=h,l.fillStyle=s[4],l.beginPath(),l.roundRect(3,3,f-6,60,18),l.fill(),l.lineWidth=4,l.strokeStyle="#fff",l.stroke(),l.beginPath(),l.moveTo(f/2-10,64),l.lineTo(f/2+10,64),l.lineTo(f/2,82),l.closePath(),l.fillStyle="#fff",l.fill(),l.textAlign="center",l.textBaseline="middle",l.fillText(s[0],f/2,35);let c=new fi(o);c.colorSpace=on,n.material.map=c,n.material.needsUpdate=!0,n.r=f/84}let a=e?.034:.044;n.scale.set(a*n.r,a,1),n.position.set(s[1],s[2],s[3])}}};var Lp=1e6,oo=class{constructor(t,e){this.F=t,this.F.k="",t.arma(),this.empieza(e)}empieza(t){let e=this.eq=this.F.eq,n=new Set;this.extra=[],this.L=[];for(let s of e.S){let r=s.x;if(!(!r||n.has(r)))if(n.add(r),r.p)this.L.push({id:r.id,ab:r.ab,j:r.j,h:r.j.h,lo:r.lo,hi:r.hi,m:Gr[r.id]});else{let a=e.R.find(c=>c.id===r.c.id),o=r.c,l=o.nodos?null:Ce[o.k],h=o.bloque?[]:o.nodos?kr(o,0,r.inv).cabos.map(c=>[c[0],c[1],0]):l.bl.flatMap(c=>[[c.x0+1,c.a,l.f],[c.x1-1,c.a,l.f]]);o.nodos&&r.inv&&h.reverse();let f=Gs(o).map(c=>[c.v[0],c.v[1],c.f,c.n]);o.bloque&&f.sort((c,u)=>u[0]-c[0]),o.nodos&&h.length?h.splice(1,0,...h[0][0]>h[1][0]?f.sort((c,u)=>u[0]-c[0]):f.sort((c,u)=>c[0]-u[0])):h.push(...f),this.L.push({rev:a,h:a.listo,lo:r.lo,hi:a.t1,P:h,v:h.map(()=>0)})}}this.L.sort((s,r)=>s.h-r.h);for(let s of this.L)s.ok=s.h<=t;this.t=t,this.aplica(t)}aplica(t){let e=this.eq,n=this.F;for(let s in e.E)e.E[s]=[];for(let s of this.L)if(s.rev){let r=s.rev,a=e.R.indexOf(r),o=s.ok?s.h:Lp,l={...r,listo:o,hasta:o,tarde:s.ok?Math.max(0,o-r.t1):0,fase:h=>s.ok&&h>=o?3:1};a>=0&&(e.R[a]=l),s.rev=l,r.nodos||(n.lista[r.b.i]=o)}else s.j.h=s.ok?s.h:Lp,(e.E[s.id]=e.E[s.id]||[]).push({h:s.j.h,ab:s.ab});for(let s of this.extra)(e.E[s.id]=e.E[s.id]||[]).push(s);for(let s in e.E)e.E[s].sort((r,a)=>r.h-a.h);n.R=e.R,this.vuelos(t)}vuelos(t){this.tv=t;let e=this.F;e.api.st().acc.forEach((s,r)=>{s.ini<t+40&&s.ini+s.dur>t-5&&(e.V[r]=e.vuelo(s,r))})}pend(){return this.L.filter(t=>!t.ok)}esta(t,e){return this.eq.abierta(t,e)}maneja(t){return!!(Je[t]||Ke[t]||Re[t])}mueve(t,e,n){let s=this.L.find(r=>!r.ok&&r.id===t);return s&&!!s.ab===e&&n>=s.lo-.5?(s.ok=1,s.h=n,s.real=1,this.aplica(n),{hecha:s}):(this.extra.push({id:t,ab:e?1:0,h:n}),this.aplica(n),{pronto:s&&!!s.ab===e?s:null})}revisa(t,e){let n=null;if(Math.abs(t-this.t)>3||t<this.t-.2)return this.F.k="",this.F.arma(),this.empieza(t),{salto:1};this.t=t;let s=this.pend()[0];return s&&s.rev&&t>=s.lo-.5&&(s.P.forEach((r,a)=>{!s.v[a]&&Math.hypot(r[0]-e.x,r[1]-e.z)<(r[3]?1.5:2.6)&&Math.abs((r[2]?8.7:4.7)-e.y)<.8&&(s.v[a]=1,n={punto:s})}),s.v.every(r=>r))?(s.ok=1,s.h=t,this.aplica(t),{hecha:s}):s&&s.id&&t>=s.lo&&this.esta(s.id,t)===!!s.ab?(s.ok=1,s.h=t,this.aplica(t),{hecha:s}):(t-this.tv>5&&this.vuelos(t),n)}sig(t){let e=this.pend();if(!e.length)return null;let n=Math.min(e[0].lo,...e.slice(0,12).map(s=>s.hi-3))-.6;return n>t+2?n:null}};var ns={fondo:"#0d1624",piso:"#e9edf2",rampa:"#cfd8e3",muro:"#475569",puerta:"#f59e0b",tex:"#0f172a"},Hv=`.v3map{position:absolute;right:12px;top:62px;z-index:3;width:176px;height:176px;padding:0;border:2px solid rgba(255,255,255,.9);border-radius:16px;overflow:hidden;background:${ns.fondo};box-shadow:0 3px 14px rgba(0,0,0,.35);cursor:pointer;touch-action:manipulation}
.v3map[hidden]{display:none}.v3map canvas{display:block;width:100%;height:100%;pointer-events:none}.v3map:focus-visible{outline:3px solid #ffd21f}
.v3map.g{inset:8px!important;width:auto;height:auto;z-index:6}
@media(max-width:700px){.v3map{width:124px;height:124px;right:8px}}@media(max-height:500px){.v3map{width:116px;height:116px;right:8px}}
html body .pie .v3tar>div,html body .pie .v3avi{max-width:min(430px,calc(100% - 196px))}@media(max-width:700px),(max-height:500px){html body .pie .v3tar>div,html body .pie .v3avi{max-width:min(430px,calc(100% - 136px))}}`;function Dp({marco:i,antes:t,barra:e},n){{let T=document.createElement("style");T.textContent=Hv,document.head.append(T)}let s=document.createElement("canvas"),r=document.createElement("button");r.type="button",r.className="v3map",r.hidden=!0,r.append(s),r.setAttribute("aria-label","Mapa: dónde estás. Toca para ver el piso completo"),r.title="Toca para ver el piso completo",t.before(r);let a=s.getContext("2d"),o=document.createElement("canvas"),l=o.getContext("2d"),h=!1,f="",c=0,u=0,d=0,p="",x=[0,0],m=null,g=T=>n.niveles.reduce((C,P)=>Math.abs(P-T)<Math.abs(C-T)?P:C),M=new Map;function w(T){let C=M.get(T);if(C)return C;C={p:[],m:[]};for(let P of n.pisos)(P.r?P.a<T+2&&P.b>T-2:Math.abs(P.y-T)<1.3)&&C.p.push(P);C.p.sort((P,G)=>(P.r||0)-(G.r||0));for(let P of n.muros)P[4]<T+1.1&&P[5]>T+1&&C.m.push(P);for(let[P,G]of n.puertas)for(let N in P){let F=P[N];Math.abs(G-T)<.6&&C.m.push([F.e==="x"?F.x-.15:F.x-F.a/2,F.e==="x"?F.x+.15:F.x+F.a/2,F.e==="x"?F.z-F.a/2:F.z-.15,F.e==="x"?F.z+F.a/2:F.z+.15,0,0,null,1])}return M.set(T,C),C}function A(T,C,P,G){let{p:N,m:F}=w(C),Y=(Z,nt,_t,at)=>nt<P[0]||Z>P[1]||at<P[2]||_t>P[3];for(let Z of N)if(!Y(Z.x0,Z.x1,Z.z0,Z.z1)){T.beginPath(),Z.P.forEach((nt,_t)=>_t?T.lineTo(nt[0],nt[1]):T.moveTo(nt[0],nt[1])),T.closePath();for(let nt of Z.H||[])T.rect(nt[0],nt[2],nt[1]-nt[0],nt[3]-nt[2]);T.fillStyle=Z.r?ns.rampa:ns.piso,T.fill("evenodd")}T.fillStyle=ns.muro;let Q=[];for(let Z of F){if(Y(Z[0],Z[1],Z[2],Z[3]))continue;if(Z[7]){Q.push(Z);continue}let nt=Z[6];if(nt){let _t=nt.c*nt.hl,at=nt.s*nt.hl,mt=Math.max(nt.hg,G),vt=-nt.s*mt,Tt=nt.c*mt;T.beginPath(),T.moveTo(nt.x-_t-vt,nt.z-at-Tt),T.lineTo(nt.x+_t-vt,nt.z+at-Tt),T.lineTo(nt.x+_t+vt,nt.z+at+Tt),T.lineTo(nt.x-_t+vt,nt.z-at+Tt),T.fill()}else{let _t=(Z[0]+Z[1])/2,at=(Z[2]+Z[3])/2,mt=Math.max(Z[1]-Z[0],2*G),vt=Math.max(Z[3]-Z[2],2*G);T.fillRect(_t-mt/2,at-vt/2,mt,vt)}}T.fillStyle=ns.puerta;for(let Z of Q)T.fillRect(Z[0]-G/2,Z[2]-G/2,Z[1]-Z[0]+G,Z[3]-Z[2]+G)}function b(T,C,P,G,N,F){a.font=`700 ${G}px system-ui,sans-serif`;let Y=a.measureText(T).width+G*.7;return F&&(a.fillStyle=F,a.beginPath(),a.roundRect(C-Y/2,P-G*.72,Y,G*1.44,G*.4),a.fill()),a.fillStyle=N,a.fillText(T,C,P+G*.05),Y}function y(T,C,P,G){a.save(),a.translate(T,C),a.rotate(P),a.beginPath(),a.moveTo(0,0),a.arc(0,0,G*3.6,-Math.PI/2-.55,-Math.PI/2+.55),a.closePath();let N=a.createRadialGradient(0,0,G,0,0,G*3.6);N.addColorStop(0,"rgba(20,87,184,.45)"),N.addColorStop(1,"rgba(20,87,184,0)"),a.fillStyle=N,a.fill(),a.beginPath(),a.moveTo(0,-G*1.35),a.lineTo(G*.95,G),a.lineTo(0,G*.5),a.lineTo(-G*.95,G),a.closePath(),a.fillStyle="#1457b8",a.strokeStyle="#fff",a.lineWidth=G*.34,a.lineJoin="round",a.stroke(),a.fill(),a.restore()}function _(T,C,P,G){a.beginPath(),a.arc(T,C,P,0,7),a.fillStyle=G,a.strokeStyle="#fff",a.lineWidth=P*.4,a.fill(),a.stroke()}function E(T,C,P,G,N){if(!(!T||T.length<2)){a.lineJoin=a.lineCap="round";for(let[F,Y]of[["#fff",G+3],[N,G]])for(let Q of[0,1]){a.strokeStyle=F,a.lineWidth=Y,a.globalAlpha=Q?1:.35,a.beginPath();for(let Z=1;Z<T.length;Z++){let nt=T[Z-1],_t=T[Z],at=Math.abs(nt[1]-C)<2.2&&Math.abs(_t[1]-C)<2.2;!!Q===at&&(a.moveTo(...P(nt[0],nt[2])),a.lineTo(...P(_t[0],_t[2])))}a.stroke()}a.globalAlpha=1}}function L(){let T=Math.min(devicePixelRatio||1,2),C=s.clientWidth,P=s.clientHeight;return!C||!P?!1:((s.width!==Math.round(C*T)||s.height!==Math.round(P*T))&&(s.width=Math.round(C*T),s.height=Math.round(P*T),p=""),u=C,d=P,a.setTransform(T,0,0,T,0,0),a.textAlign="center",a.textBaseline="middle",!0)}function I(){let T=0;for(let C of e.children)!C.hidden&&!/v3(tar|avi)/.test(C.className)&&C.offsetHeight&&(T=Math.max(T,C.offsetTop+C.offsetHeight));T+=e.offsetTop+8,r._y!==T&&(r._y=T,r.style.top=T+"px")}function k(T,C){let P=Math.min(u,d)/2,G=P/34,N=u/2,F=d*.6,Y=C+"|"+Math.round(T.x/25)+"|"+Math.round(T.z/25);p!==Y&&(p=Y,x=[Math.round(T.x/25)*25,Math.round(T.z/25)*25],o.width=o.height=750,l.setTransform(5,0,0,5,(150/2-x[0])*5,(150/2-x[1])*5),A(l,C,[x[0]-150/2,x[0]+150/2,x[1]-150/2,x[1]+150/2],.16));let Q=T.mira-Math.PI,Z=Math.cos(Q),nt=Math.sin(Q),_t=(vt,Tt)=>{let Mt=(vt-T.x)*G,Ut=(Tt-T.z)*G;return[N+Mt*Z-Ut*nt,F+Mt*nt+Ut*Z]};a.fillStyle=ns.fondo,a.fillRect(0,0,u,d),a.save(),a.translate(N,F),a.rotate(Q),a.scale(G,G),a.drawImage(o,x[0]-150/2-T.x,x[1]-150/2-T.z,150,150),a.restore(),E(T.linea,C,_t,3.4,T.color);let at=[],mt=(vt,Tt,Mt,Ut)=>vt-Mt/2<2||vt+Mt/2>u-2||Tt-Ut/2<2||Tt+Ut/2>d-16||Math.hypot(vt-N,Tt-F)<16||at.some(Jt=>Math.abs(Jt[0]-vt)<(Jt[2]+Mt)/2&&Math.abs(Jt[1]-Tt)<(Jt[3]+Ut)/2)?!1:(at.push([vt,Tt,Mt,Ut]),!0);for(let vt of n.bano)if(Math.abs(vt[2]-C)<1.3){let[Tt,Mt]=_t(vt[0],vt[1]);mt(Tt,Mt,14,14)&&(a.font="11px system-ui,sans-serif",a.fillText("🚻",Tt,Mt))}for(let vt of n.rot){if(vt[4]>2||Math.abs(vt[3]-C)>1.3)continue;let[Tt,Mt]=_t(vt[1],vt[2]),Ut=vt[6]||vt[0];Tt<0||Mt<0||Tt>u||Mt>d||(a.font="700 10px system-ui,sans-serif",mt(Tt,Mt,a.measureText(Ut).width+7,14)&&b(Ut,Tt,Mt,10,"#fff",vt[5]))}if(T.meta){let[vt,Tt]=_t(T.meta[0],T.meta[2]),Mt=11;if(vt<Mt||Tt<Mt||vt>u-Mt||Tt>d-Mt-14){let Jt=vt-N,yt=Tt-F,Kt=Math.min(...[Jt>0?(u-Mt-N)/Jt:(Mt-N)/Jt,yt>0?(d-Mt-14-F)/yt:(Mt-F)/yt].filter(isFinite));vt=N+Jt*Kt,Tt=F+yt*Kt}_(vt,Tt,5,T.color)}y(N,F,0,7),a.fillStyle="rgba(13,22,36,.82)",a.fillRect(0,d-15,u,15),b(T.piso,u/2,d-7,10,"#fff")}function O(T,C){let P=n.cuadro(T),G=(Pt,jt)=>Pt>P[0]&&Pt<P[1]&&jt>P[2]&&jt<P[3],N=d>u!=P[3]-P[2]>P[1]-P[0],F=P[1]-P[0],Y=P[3]-P[2],Q=34,Z=N?Math.min((u-16)/Y,(d-Q-50)/F):Math.min((u-16)/F,(d-Q-50)/Y),nt=(P[0]+P[1])/2,_t=(P[2]+P[3])/2,at=u/2,mt=Q+(d-Q-42)/2,vt=N?(Pt,jt)=>[at-(jt-_t)*Z,mt+(Pt-nt)*Z]:(Pt,jt)=>[at+(Pt-nt)*Z,mt+(jt-_t)*Z],Tt=s.width/u,Mt="G"+C+P[0]+u+"x"+d;p!==Mt&&(p=Mt,o.width=s.width,o.height=s.height,l.fillStyle=ns.fondo,l.fillRect(0,0,o.width,o.height),N?l.setTransform(0,Z*Tt,-Z*Tt,0,(at+_t*Z)*Tt,(mt-nt*Z)*Tt):l.setTransform(Z*Tt,0,0,Z*Tt,(at-nt*Z)*Tt,(mt-_t*Z)*Tt),A(l,C,[P[0]-60,P[1]+60,P[2]-60,P[3]+60],.55/Z)),a.save(),a.setTransform(1,0,0,1,0,0),a.drawImage(o,0,0),a.restore(),E(T.linea,C,vt,3.6,T.color);let[Ut,Jt]=vt(T.x,T.z),yt=[[Ut,Jt,26,26]],Kt=Math.min(13,Math.max(10.5,u/70)),ee=(Pt,jt,te,Ae)=>Pt-te/2<3||Pt+te/2>u-3||yt.some(qt=>Math.abs(qt[0]-Pt)<(qt[2]+te)/2+1&&Math.abs(qt[1]-jt)<(qt[3]+Ae)/2+1)?!1:(yt.push([Pt,jt,te,Ae]),!0);for(let Pt of[0,2,3,4])for(let jt of n.rot){if(jt[4]!==Pt||Math.abs(jt[3]-C)>1.3||!G(jt[1],jt[2]))continue;let[te,Ae]=vt(jt[1],jt[2]),qt=Pt>2?Kt-1:Kt;a.font=`700 ${qt}px system-ui,sans-serif`;let He=a.measureText(jt[0]).width+qt*.7;for(let ne of Pt>2?[0,qt*1.6,-qt*1.6]:[0])if(ee(te,Ae+ne,He,qt*1.5)){b(jt[0],te,Ae+ne,qt,Pt>2?ns.tex:"#fff",Pt>2?"rgba(255,255,255,.86)":jt[5]);break}}if(Z>1.2){for(let Pt of n.bano)if(Math.abs(Pt[2]-C)<1.3&&G(Pt[0],Pt[1])){let[jt,te]=vt(Pt[0],Pt[1]);ee(jt,te,16,16)&&(a.font="13px system-ui,sans-serif",a.fillText("🚻",jt,te))}}T.meta&&_(...vt(T.meta[0],T.meta[2]),6.5,T.color),y(Ut,Jt,N?-T.mira-Math.PI/2:Math.PI-T.mira,8.5),a.fillStyle=ns.fondo,a.fillRect(0,0,u,Q),b(`Estás en: ${T.lugar} · ${T.piso}`,u/2,Q/2,Math.min(14,u/26),"#fff"),b("Toca para cerrar",u/2,d-20,13,"#cbd5e1")}return r.onclick=()=>{h=!h,r.classList.toggle("g",h),r.setAttribute("aria-expanded",h),p="",m=null,i.focus({preventScroll:!0})},{pinta(T){r.hidden&&(r.hidden=!1);let C=performance.now();if(C-c<(h?160:60))return;let P=[T.x.toFixed(2),T.z.toFixed(2),T.y.toFixed(1),T.mira.toFixed(2),T.linea&&T.linea.length,T.meta&&T.meta[0],T.piso,s.clientWidth,s.clientHeight].join();h||I(),P!==m&&(c=C,L()&&(m=P,(h?O:k)(T,g(T.y))))},quita(){r.hidden=!0,h=!1,r.classList.remove("g"),m=null},cierra(){return h?(r.onclick(),!0):!1},get grande(){return h},b:r}}var Vr=4.7+4,Wv=(()=>{let i=[];for(let t in Ce){let e=Ce[t].bl[0];i.push([{P:"C7 · B7",22:"C8 · B6",24:"C9 · B5",27:"B3",17:"C6 · B8",15:"C5"}[t]||t,(e.x0+e.x1)/2,e.a,Ce[t].f?Vr:4.7,0,"#1457b8"])}for(let t in fe){let e=fe[t],n=e.fijo[0];for(let s of e.r?[4.7,Vr]:[4.7])i.push(["Puente "+t,n[0],n[1],s,2,"#0f766e",t])}for(let[t,e]of[[Je,4.7],[Ke,4.7],[Re,Vr]])for(let n in t)i.push([n,t[n].x,t[n].z,e,3,"#334155"]);return i})(),Np=i=>({niveles:[4.7,Vr],pisos:i.pisosM,muros:i.muros,puertas:[[Je,4.7],[Ke,4.7],[Re,Vr]],rot:Wv,bano:Sc.map(t=>[t[0],t[1],t[2]?Vr:4.7]),cuadro:()=>[-38,154,-14.3-26,14.3+26]});var Up={nal:["🧳","Pasajero nacional"],int:["🌎","Pasajero internacional"],ins:["🦺","Inspector"]},Xv=1.9,qv=4.6,Hs=4.7+4,Fp="#ffd21f",Lu=i=>i[Math.floor(Math.random()*i.length)];function Op(i){let{marco:t,E:e,G:n,F:s,cam:r,api:a}=i,o=new Dc(e),l=new Uc(o),h=new Fc(e.S),f=document.createElement("div"),c=!1,u="nal",d="nal",p=0,x=!1,m=!1,g={},M=null,w=0,A=0,b=null,y=null,_=null,E=!1,L=null,I=null,k="",O=null,T=null,C=null,P=new Map,G=0;f.innerHTML=`<div class="v3que" hidden role="dialog" aria-label="Caminar por la terminal"><b>¿Quién quieres ser?</b><div class="v3rol">${Object.entries(Up).map(([q,[ot,xt]])=>`<button type="button" data-rol="${q}"><i>${ot}</i>${xt}</button>`).join("")}</div>
     <label class="v3vu">Tu vuelo<select></select></label>
     <label class="v3in">Empezar en<select>${Nc.map((q,ot)=>`<option value="${ot}">${q[0]}</option>`).join("")}</select></label>
     <p></p><div class="v3dos"><button type="button" class="v3b" data-a="no">Cancelar</button><button type="button" class="v3b v3si" data-a="si">Empezar a caminar</button></div></div>
   <div class="v3yo" hidden><span></span><button type="button" class="v3b" data-a="ojos"></button><button type="button" class="v3b" data-a="bano" aria-pressed="false" title="Ruta al baño más cercano">🚻 Baño</button><button type="button" class="v3b" data-a="cambia">Cambiar</button><button type="button" class="v3b" data-a="sale">✕ Salir</button>
     <div class="v3tar" hidden><div></div><button type="button" class="v3b" data-a="salta" hidden></button></div><div class="v3avi" hidden role="status"></div></div>
   <div class="v3joy" hidden aria-label="Palanca para caminar"><i></i></div>
   <div class="v3man" hidden><button type="button" class="v3b v3ha" data-a="habla" hidden>💬 Hablar</button><button type="button" class="v3b v3pu" data-a="puerta" hidden></button><button type="button" class="v3b" data-a="corre" aria-pressed="false">🏃 Correr</button></div>
   <div class="v3char" hidden role="dialog" aria-label="Conversación"><b></b><p aria-live="polite"></p><div></div></div>`;let N=q=>f.querySelector(q),F=N(".v3que"),Y=N(".v3yo"),Q=N(".v3avi"),Z=N(".v3tar"),nt=N(".v3joy"),_t=N(".v3man"),at=N(".v3pu"),mt=N(".v3ha"),vt=N(".v3char");for(;f.firstChild;)i.antes.before(f.firstChild);let Tt=Dp({marco:t,antes:F,barra:Y},Np(e)),Mt=["",""],Ut=F.querySelector(".v3vu select"),Jt=F.querySelector(".v3in select"),yt=Z.querySelector("button"),Kt=matchMedia("(any-pointer:coarse)").matches||navigator.maxTouchPoints>0,ee=q=>a.hhmm(Math.ceil(q-1e-6)),Pt=q=>q==="PA"||q==="PB"?(a.puntaSala(i.t()).tipo==="nal"?"C7":"B7")+q[1]:Pp(q),jt=q=>q.nom==="sin número"?"vuelo sin número":q.nom;function te(q=d){let ot=i.t(),xt=[];for(let At of s.V){if(!At||At.remoto||At.a.tipo!==q||At.sinCam||At.roto)continue;let Vt=At.llega?At.a.ini+1:At.pax[0].ta;Vt>1e5||(At.llega?At.fin-5<ot:At.fin-7<ot)||xt.push({v:At,h:Math.max(ot,Vt)})}return xt.sort((At,Vt)=>At.h-Vt.h).slice(0,14)}let Ae=()=>{for(let q of F.querySelectorAll("[data-rol]")){let ot=q.dataset.rol===d;q.classList.toggle("on",ot),q.setAttribute("aria-pressed",ot)}if(F.querySelector(".v3vu").hidden=d==="ins",d!=="ins"){y&&(y=null,s.k="",s.arma());let q=te();Ut.innerHTML=q.map(({v:ot,h:xt})=>`<option value="${ot.i}">${a.hhmm(Math.ceil(xt))} · ${ot.llega?"Llegas por la":"Sales por la"} ${ot.a.psn} · ${a.esc(jt(ot))}${ot.llega?"":" · sala "+a.esc(a.sala(ot.a))}</option>`).join("")+'<option value="">Sin vuelo: caminar libre</option>'}qt()},qt=()=>{let q=d==="ins"||!Ut.value;F.querySelector(".v3in").hidden=!q,F.querySelector("p").textContent=(d==="ins"?"En el piso verás la ruta a la puerta que sigue, y arriba el orden de los cambios. Las puertas esperan a que tú las muevas, y los pasajeros también. Es una práctica: no cambia el plan del día. ":q?"Solo pasas por las puertas que estén abiertas a esa hora. ":"Sigue la línea del piso. Solo pasas por las puertas que estén abiertas a esa hora. ")+(Kt?"Camina con la palanca y desliza el dedo para mirar.":"Camina con W, A, S y D o las flechas, mira arrastrando con el ratón, corre con Mayús, E para las puertas y H para hablar.")};Ut.onchange=qt;let He=()=>{Rt(),s.arma(),d=u,Ae(),F.hidden=!1};F.onclick=q=>{let ot=q.target.closest("button");ot&&(ot.dataset.rol?(d=ot.dataset.rol,Ae()):(F.hidden=!0,ot.dataset.a==="si"&&(p=+Jt.value,u=d,De(u!=="ins"&&Ut.value!==""?+Ut.value:null))))};let ne=(q,ot,xt=0)=>{Q.textContent=q,Q.hidden=!q,Q.classList.toggle("mal",!!ot),A=performance.now()+xt};function Qe(q){if(q.llega){let xt=e.tele[q.a.psn],At=xt.E,Vt=fe[q.a.psn],It=Vt.s?[Vt.x,Vt.s*16.5]:[1.6,0];return[0,At[0],At[1],At[2],Math.atan2(It[0]-At[0],It[1]-At[2])]}let ot=q.ing.P[0];return[0,148.5,Hs,ot[1],-Math.PI/2]}function De(q=null){let ot=c;y&&(s.k="",s.arma(),y=null),i.entra(ot),c=!0,_=null;let xt=Nc[p];if(q!==null){let Wt=te(u).find(de=>de.v.i===q);Wt&&(_={i:q},Wt.h>i.t()+.05&&i.salta(Wt.h),xt=Qe(Wt.v))}let[At,Vt,It,ft,$t]=xt,Lt=null;for(let Wt=0;Wt<4&&!Lt;Wt+=.3)for(let de=0;de<6.28&&!Lt;de+=Wt?.5:7){let Oe=Vt+Math.sin(de)*Wt,Ye=ft+Math.cos(de)*Wt,Ie=o.suelo(Oe,Ye,It);Ie!==null&&!o.choca(Oe,Ye,Ie)&&(Lt=[Oe,Ie,Ye])}Lt=Lt||[Vt,It,ft],o.suelo(Lt[0],Lt[2],Lt[1]),b={x:Lt[0],y:Lt[1],z:Lt[2],n:o.n,cy:Lt[1],g:$t,mira:$t,inc:-.1,s:0,m:!1,d:3.1,huella:[]},g={},M=null,m=!1,E=!1,L=null,k="",P.clear(),Rt(),G=i.t(),u==="ins"&&(y=new oo(s,i.t())),t.classList.add("pie"),Y.hidden=_t.hidden=!1,nt.hidden=!Kt,W.x=W.y=0,st(),ne(""),ve(!0),i.ensucia(),t.focus({preventScroll:!0})}function sn(){if(F.hidden=!0,!c)return!1;c=!1,t.classList.remove("pie"),Y.hidden=_t.hidden=nt.hidden=Q.hidden=Z.hidden=!0,Rt();for(let q in g)(Rn[q]||Le[q])&&(e.puertas[q].quiere=0);return g={},y&&(y=null,s.k=""),_=null,L=null,Tt.quita(),h.pinta(null),h.rotulos([]),P.clear(),X.clear(),b=null,i.sale(),!0}let st=()=>{Y.querySelector("[data-a=ojos]").textContent=x?"🧍 Desde atrás":"👁 Mis ojos";for(let[q,ot]of[[_t.querySelector("[data-a=corre]"),m],[Y.querySelector("[data-a=bano]"),E]])q.classList.toggle("on",ot),q.setAttribute("aria-pressed",ot)},be=q=>y&&y.maneja(q)?y.esta(q,i.t()):q in g?g[q]:Rn[q]||Le[q]?!1:Sn[q]?!0:vn[q]?i.puente(q):i.plan(q);function _e(){if(!M||u!=="ins")return;let q=M;if((a.st().danos||{})[q]){ne(`${le(Pt(q))} está dañada: no se puede mover.`,1);return}let xt=!be(q),At=xt?"Abriste":"Cerraste";if(!y.maneja(q))g[q]=xt,i.puertas(),ne(`${At} ${Pt(q)}.`);else{let Vt=!xt&&i.pasan(q),It=y.mueve(q,xt,i.t());i.puertas(),It.hecha?U(It.hecha):It.pronto?ne(`${At} ${Pt(q)} antes de tiempo: el plan la pide desde las ${ee(It.pronto.lo)}.`,1):ne(`${At} ${Pt(q)}, pero el plan no pide ese cambio ahora.`,1),Vt&&ne(Q.textContent+" Todavía hay pasajeros pasando.",1)}k="",ve(!0),i.ensucia()}let le=q=>q[0].toUpperCase()+q.slice(1);function U(q){let ot=q.h-q.hi,xt=y.pend()[0];ne(`✓ ${q.rev?`${q.rev.bloque?"Bloque central revisado":q.rev.nodos?"Pasillo revisado":"Sala "+q.rev.pasa+" revisada"}`:`${q.ab?"Abriste":"Cerraste"} ${Pt(q.id)}`}${ot>1?`, ${Math.ceil(ot)} min tarde`:" a tiempo"}.${xt?" Sigue: "+B(xt)+".":""}`,ot>1,1500),k=""}let B=q=>q.rev?q.rev.bloque?`revisar el ${q.rev.que}`:q.rev.nodos?"revisar el pasillo":"revisar la sala "+q.rev.pasa:`${q.ab?"abrir":"cerrar"} ${Pt(q.id)}`,J=q=>{q==="sale"&&i.fuera(),q==="cambia"&&He(),q==="ojos"&&(x=!x,st()),q==="corre"&&(m=!m,st()),q==="puerta"&&_e(),q==="habla"&&ie(),q==="bano"&&(E=!E,k="",st(),ve(!0)),q==="salta"&&yt.t&&(i.salta(yt.t),y&&(y.t=yt.t),k="",ve(!0)),i.ensucia()};Y.onclick=_t.onclick=q=>{let ot=q.target.closest("button")?.dataset.a;ot&&J(ot)};let W={x:0,y:0,id:null},S=nt.firstChild,v=q=>{let ot=nt.getBoundingClientRect(),xt=ot.width*.36,At=(q.clientX-ot.left-ot.width/2)/xt,Vt=(q.clientY-ot.top-ot.height/2)/xt,It=Math.hypot(At,Vt);It>1&&(At/=It,Vt/=It),W.x=At,W.y=Vt,S.style.transform=`translate(${At*xt}px,${Vt*xt}px)`},D=q=>{q.pointerId===W.id&&(W.x=W.y=0,W.id=null,S.style.transform="")};nt.addEventListener("pointerdown",q=>{q.preventDefault(),W.id=q.pointerId,nt.setPointerCapture(q.pointerId),v(q)}),nt.addEventListener("pointermove",q=>{q.pointerId===W.id&&v(q)}),nt.addEventListener("pointerup",D),nt.addEventListener("pointercancel",D),nt.addEventListener("contextmenu",q=>q.preventDefault());let V=null,z=i.cv;z.addEventListener("pointerdown",q=>{c&&!V&&(V={id:q.pointerId,x:q.clientX,y:q.clientY},z.setPointerCapture(q.pointerId))}),z.addEventListener("pointermove",q=>{if(!c||!V||q.pointerId!==V.id)return;let ot=q.pointerType==="mouse"?.0042:.0062;b.mira-=(q.clientX-V.x)*ot,b.inc=Math.max(-1,Math.min(.75,b.inc-(q.clientY-V.y)*ot*.7)),V.x=q.clientX,V.y=q.clientY,i.ensucia()});for(let q of["pointerup","pointercancel"])z.addEventListener(q,ot=>{V&&ot.pointerId===V.id&&(V=null)});let X=new Set,et={KeyW:1,KeyA:1,KeyS:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1};addEventListener("keydown",q=>{!c||!F.hidden||/^(SELECT|TEXTAREA)$/.test(q.target.tagName)||q.ctrlKey||q.metaKey||q.altKey||(q.repeat||(q.code==="KeyE"&&(_e(),q.preventDefault()),q.code==="KeyH"&&(ie(),q.preventDefault()),q.code==="KeyM"&&(Tt.b.onclick(),q.preventDefault())),et[q.code]&&(X.add(q.code),q.preventDefault(),q.stopPropagation()))},!0),addEventListener("keyup",q=>X.delete(q.code)),addEventListener("blur",()=>X.clear());function tt(q){if(!c)return;let ot=Lt=>X.has(Lt)?1:0,xt=ot("KeyW")+ot("ArrowUp")-ot("KeyS")-ot("ArrowDown")-W.y,At=ot("KeyD")-ot("KeyA")+W.x,Vt=ot("ArrowRight")-ot("ArrowLeft");Vt&&(b.mira-=Vt*2*q,i.ensucia());let It=Math.hypot(xt,At);if(b.m=!1,It>.12){It>1&&(xt/=It,At/=It,It=1),b.mira-=W.x*Math.abs(W.x)*1.25*q;let Lt=Math.sin(b.mira),Wt=Math.cos(b.mira),de=(m||ot("ShiftLeft")||ot("ShiftRight")?qv:Xv)*q,Oe=(Lt*xt-Wt*At)*de,Ye=(Wt*xt+Lt*At)*de,Ie=o.anda(b,Oe,Ye),ki=Math.atan2(Oe,Ye),me=Math.atan2(Math.sin(ki-b.g),Math.cos(ki-b.g));if(b.g+=me*(1-Math.exp(-q*11)),b.s+=Ie,b.m=Ie>de*.12,b.m){let bt=b.huella;(!bt.length||b.s-bt[bt.length-1].s>.15)&&bt.push({x:b.x,y:b.y,z:b.z,s:b.s}),bt.length>20&&bt.shift()}b.tope&&!Et(b.tope)&&ne(u==="ins"?`${le(Pt(b.tope))} está dañada y no abre.`:`${le(Pt(b.tope))} está cerrada: por aquí no puedes pasar.`,1),C&&Math.hypot(C.o.x-b.x,C.o.z-b.z)>3.6&&Rt(),i.ensucia()}Math.abs(b.cy-b.y)>.002&&(b.cy+=(b.y-b.cy)*(1-Math.exp(-q*12)),i.ensucia());let ft=i.t(),$t=ft-G;if(G=ft,Math.abs($t)>2)P.clear();else if($t>0)for(let[Lt,Wt]of P)Wt.q?Wt.d+=$t:(Wt.d-=$t*.35)<=0&&P.delete(Lt);if(u==="ins"&&(!y||y.eq!==s.eq)&&(y=new oo(s,ft)),y){let Lt=y.revisa(ft,b);Lt&&(Lt.hecha&&U(Lt.hecha),Lt.punto&&(k=""),i.puertas())}rt(q),performance.now()-A>4200&&!Q.hidden&&ne(""),ve(),L&&Oc(L,b),h.pinta(L,ht()),Tt.pinta({x:b.x,y:b.y,z:b.z,mira:b.mira,linea:L,meta:L&&L.length?L[L.length-1]:null,color:ht(),lugar:Mt[0],piso:Mt[1]})}function rt(q){let ot=Math.sin(b.mira),xt=Math.cos(b.mira),At=Math.cos(b.inc),Vt=Math.sin(b.inc),It=b.cy+1.6,ft=0;if(!x){for(ft=.3;ft<3.3;ft+=.15){let Lt=b.x-ot*ft*At,Wt=b.z-xt*ft*At,de=Math.max(b.cy+.35,It+.25-Vt*ft);if(o.choca(Lt,Wt,de-.9,.13)||de>b.cy+3.1)break}ft=Math.max(0,ft-.2),ft=ft>b.d?Math.min(ft,b.d+q*4):ft}b.d=ft,Math.abs((b.du??-1)-ft)>.004&&(b.du=ft,i.ensucia()),r.position.set(b.x-ot*ft*At+(ft?0:ot*.12),ft?Math.max(b.cy+.35,It+Math.min(.25,ft*.2)-Vt*ft):It,b.z-xt*ft*At+(ft?0:xt*.12)),r.lookAt(r.position.x+ot*At,r.position.y+Vt,r.position.z+xt*At)}function pt(){if(T=null,!c)return;let q={x:b.x,z:b.z,f:0,h:b.y-4.7,g:b.g,m:b.m,s:b.s,pose:24};if(!x&&b.d>.65)if(u==="ins")n.ponE("ins",q,Vs[0][1]);else{n.ponE(u==="nal"?"m1":"f1",q,{ar:u==="nal"?"#f2b632":"#d9486e",ab:"#26364f",col:Fp});let ot=n.L[n.L.length-1];ot.mal=!0,ot.mv=b.m,ot.cm="#20466e",b.m&&(ot.a+=12,ot.b+=12)}if(u==="ins"){let ot=null;for(let xt of b.huella)b.s-xt.s>=1&&(ot=xt);if(ot){let xt=b.huella.indexOf(ot),At=b.huella[xt+1]||ot,Vt=At.s>ot.s?Math.min(1,(b.s-1-ot.s)/(At.s-ot.s)):0,It=ot.y+(At.y-ot.y)*Vt,ft=ot.x+(At.x-ot.x)*Vt,$t=ot.z+(At.z-ot.z)*Vt,Lt=Math.atan2(b.x-ft,b.z-$t),Wt=0;for(let de of[1.15,.9,.65,-1.15,-.9]){let Oe=ft+Math.cos(Lt)*de,Ye=$t-Math.sin(Lt)*de;if(o.suelo(Oe,Ye,It)!==null&&!o.choca(Oe,Ye,It)){Wt=de;break}}b.lado=(b.lado??Wt)+(Wt-(b.lado??Wt))*.12,ft+=Math.cos(Lt)*b.lado,$t-=Math.sin(Lt)*b.lado,n.ponE("seg",{x:ft,z:$t,f:0,h:It-4.7,g:Lt,m:b.m,s:b.s+.5,pose:24},Vs[1][1])}}}let St=(q,ot)=>q.i*1e3+ot,H=(q,ot,xt)=>{let At=c&&P.size&&P.get(St(q,ot));return At?xt-At.d:xt};function dt(q,ot,xt){if(!c)return;let At=4.7+xt.h+xt.f*4,Vt=xt.x-b.x,It=xt.z-b.z,ft=Math.hypot(Vt,It);if(ft>2.6||Math.abs(At-b.y)>.9)return;let $t=P.get(St(q,ot));if($t&&$t.q)xt.m=0,xt.sent||(xt.g=Math.atan2(-Vt,-It),xt.pose||(xt.pose=24));else if(!xt.sent&&ft<.85&&ft>.01){let Lt=(.85-ft)/ft,Wt=xt.x+Vt*Lt,de=xt.z+It*Lt;o.muro(Wt,de,At,.2)||(xt.x=Wt,xt.z=de)}(!T||ft<T.d)&&(T={d:ft,v:q,k:ot,o:{...xt},y:At})}let wt=(q,ot)=>{let xt=Math.sin(q*127.1+ot*311.7)*43758.5453;return xt-Math.floor(xt)},Ct=(q,ot)=>wt(q.semilla+61,ot)<.22?["bano","sala","hora","maleta"][Math.floor(wt(q.semilla+62,ot)*4)]:null,Bt={bano:"Disculpe, ¿dónde queda el baño?",sala:"Disculpe, ¿voy bien por aquí?",hora:"Disculpe, ¿a qué hora es mi vuelo?",maleta:"Disculpe, ¿tengo que recoger mi maleta aquí?"};function Ft(q,ot,xt){let At=jt(q);if(q.llega){let It=q.a.tipo==="int"?"migración":"llegadas nacionales";return P.get(St(q,ot))?.m?Lu([`Acabo de llegar en el ${At}. Voy para ${It}.`,`Vengo del ${At} y sigo la fila hacia ${It}.`]):`Llegué en el ${At}. Estoy esperando a que abran la puerta para ir a ${It}.`}let Vt=a.sala(q.a);return i.t()>=q.iniAb&&!xt.sent?`Estoy abordando el ${At}, por la ${q.a.psn}.`:xt.sent||i.t()>q.pax[ot].ta+q.ing.L/62?`Espero el ${At} en la sala ${Vt}. Sale a las ${ee(q.fin)}.`:`Voy para la sala ${Vt}, a tomar el ${At}.`}function ie(){if(C){Rt();return}if(!T||T.d>2.5)return;let{v:q,k:ot,o:xt}=T,At=St(q,ot),Vt=P.get(At)||{d:0};Vt.m=xt.m,Vt.q=1,P.set(At,Vt),C={v:q,k:ot,o:xt,id:At,p:u==="ins"?Ct(q,ot):null},b.mira=Math.atan2(xt.x-b.x,xt.z-b.z),b.g=b.mira,b.ult=At,K(C.p?Bt[C.p]:Lu(u==="ins"?["Buenas, inspector. ¿Pasa algo?","Buenos días. ¿Todo en orden?","Dígame."]:["Hola.","Hola, ¿qué tal?","¿Sí?"]))}function Rt(q){if(C){let ot=P.get(C.id);ot&&!q&&(ot.q=0)}C=null,vt.hidden=!0}function j(){let q=b,ot=null;for(let xt of Sc){let At=xt[2]?Hs:4.7,Vt=l.busca([q.x,q.y,q.z],[[xt[0],At,xt[1]]],Gt);if(!Vt)continue;let It=ao(Vt);(!ot||It<ot.d)&&(ot={d:It,L:Vt,b:xt})}return ot}function K(q){let{v:ot,k:xt,o:At,p:Vt}=C;vt.hidden=!1,vt.querySelector("b").textContent=`${ot.a.tipo==="int"?"Pasajero internacional":"Pasajero nacional"} · ${jt(ot)}`,vt.querySelector("p").textContent="«"+q+"»";let It=[];u==="ins"?(Vt==="bano"&&It.push(["Indicarle el baño","rb"]),Vt==="sala"&&It.push(["Indicarle el camino","rs"]),Vt==="hora"&&It.push(["Decirle la hora","rh"]),Vt==="maleta"&&It.push(["Explicarle","rm"]),Vt||It.push(["¿Para dónde va?","va"]),It.push(["Espere aquí, por favor","es"],["Siga, por favor","si"])):It.push(["¿Para dónde va?","va"],["¿Voy bien por aquí?","yb"],["¿Dónde hay un baño?","yw"],["Gracias","si"]),vt.querySelector("div").innerHTML=It.map(([ft,$t])=>`<button type="button" class="v3b" data-c="${$t}">${ft}</button>`).join(""),i.ensucia()}vt.onclick=q=>{let ot=q.target.closest("button")?.dataset.c;if(!ot||!C)return;let{v:xt,k:At,o:Vt}=C;if(ot==="si"){Rt();return}if(ot==="es"){ne("Se queda esperando. Háblale otra vez y dile que siga."),Rt(!0);return}if(ot==="va"){K(Ft(xt,At,Vt));return}if(ot[0]==="r"){if(C.p=null,ot==="rb"){let It=j();K(It?Lu(["¡Ah, ya lo vi! Muchas gracias.","Gracias, muy amable."]):"Uy, entonces espero un poco. Gracias."),It||ne("Con las puertas como están, no hay un baño al que se llegue desde aquí.",1)}ot==="rs"&&K(xt.llega?`Entonces sigo derecho a ${xt.a.tipo==="int"?"migración":"llegadas nacionales"}. Gracias.`:`Listo, la sala ${a.sala(xt.a)}. Gracias.`),ot==="rh"&&K(xt.llega?"Ah, cierto, ya llegué. ¡Gracias!":`A las ${ee(xt.fin)}. Alcanzo sin problema, gracias.`),ot==="rm"&&K(xt.a.tipo==="int"&&xt.llega?"Ah, primero migración y después las maletas. Gracias.":xt.llega?"Listo, la recojo en llegadas. Gracias.":"Ah, la maleta ya va en el avión. Gracias.");return}if(ot==="yb"){let It=I&&L?ao(L):null;K(!_&&!E?"¿Y para dónde va? Mire los letreros de las salas.":O?`Creo que sí, pero ${Pt(O)} está cerrada. Toca esperar.`:It===null?"No sabría decirle. Pregúntele al inspector.":It<6?"Sí, ya casi llega.":`Sí, siga derecho por la línea. Le faltan unos ${Math.round(It/5)*5} metros.`)}if(ot==="yw"){let It=j();It?(E=!0,k="",st(),K(`Sí, los ${It.b[3].toLowerCase().replace("c7/b7","C7/B7")}, a unos ${Math.max(5,Math.round(It.d/5)*5)} metros. Siga la línea.`)):K("Por aquí no hay ninguno abierto. Toca esperar a que abran la puerta.")}};let ht=()=>E?"#38a3ff":u==="ins"?Fp:i.color(u+(gt()?.llega?"D":"E")),gt=()=>_&&s.V[_.i],Et=q=>c&&u==="ins"&&(a.st().danos||{})[q]!=="c"&&b&&(()=>{let ot=es[q],xt=ot.e==="x",At=Math.max(0,Math.abs(xt?b.z-ot.z:b.x-ot.x)-ot.a/2+.4),Vt=Math.abs(xt?b.x-ot.x:b.z-ot.z);return Math.abs(b.y-(ro(q)?Hs:4.7))<1&&At<.5&&Vt<(b.m?m||X.has("ShiftLeft")||X.has("ShiftRight")?3.4:2.2:1.2)})();o.libre=Et;let Gt=q=>u==="ins"?(a.st().danos||{})[q]==="c"?1/0:be(q)?0:Rn[q]||Le[q]?60:3:be(q)?0:1/0;function Fe(){let q=i.t(),ot=gt();if(y){let It=y.pend()[0];if(!It)return null;if(It.rev){let ft=It.v.findIndex(Lt=>!Lt),$t=It.P[ft<0?0:ft];return{P:[[$t[0],$t[2]?Hs:4.7,$t[1]]],n:$t[3]?"Revisa: "+$t[3]:"Revisa aquí",cl:"r"+It.rev.id+ft}}return{P:[[It.m.x,It.m.f?Hs:4.7,It.m.z]],n:"",cl:"p"+It.id+It.h}}if(!ot)return null;if(ot.llega){let It=[...ot.tr].reverse().find(ft=>ft.ok&&ft.t<=q+.01)||ot.tr.find(ft=>ft.ok);return{P:[[147.5,4.7,ot.a.tipo==="int"?-11:11.4]],n:ot.a.tipo==="int"?"Migración":"Llegadas nacionales",g:It?It.c.c.P:ot.base.c.P,cl:"l"}}let xt=ot.S;if(q<ot.iniAb){let It=xt.bl[xt.bl.length-1];return{P:[[(It.x0+It.x1)/2,xt.f?Hs:4.7,It.a]],n:"Sala "+a.sala(ot.a),g:ot.ing.P,cl:"s",sala:1}}let At=e.tele[ot.a.psn],Vt=At.k>=.9&&At.B&&!ot.a.bus;return{P:[[At.E[0],At.E[1],At.E[2]]],mas:Vt?[At.B[0],At.B[1],At.B[2]]:null,n:ot.a.bus?"Bus de la "+ot.a.psn:"Avión de la "+ot.a.psn,g:Object.values(ot.ab)[0].P,cl:"a"}}function Pe(){let q=Fe();if(E){if(k!=="b"||!L||Oc(L,b)>1.6){let At=j();At?(L=At.L,I={P:[At.L[At.L.length-1]],n:"Baños",cl:"b"},k="b",O=null):(E=!1,st(),ne("Con las puertas como están, no hay un baño al que se llegue desde aquí.",1))}if(E&&L&&ao(L)<1.5&&(E=!1,k="",st(),ne("Llegaste al baño.")),E)return}if(I=q,!q){L=null,O=null,k="";return}let ot=q.cl;for(let At in es)ot+=be(At)?1:0;if(ot===k&&L&&Oc(L,b)<1.6)return;k=ot,O=null;let xt=[b.x,b.y,b.z];L=l.busca(xt,q.P,Gt,q.g),!L&&u!=="ins"&&(L=l.busca(xt,q.P,At=>Rn[At]||Le[At]?1/0:be(At)?0:40,q.g),L&&(O=L.pu.find(At=>!be(At))||null)),L&&q.mas&&L.push(q.mas)}function ve(q){let ot=performance.now();if(!q&&ot-w<180)return;w=ot,Pe();let xt=o.lugar(b),At=b.y>4.7+3.8?"nivel 8.70":b.y>4.7+.3?"entre niveles":"nivel 4.70",Vt=o.cerca(b),It=i.t();Mt=[xt.n,At];let ft=`${Up[u][0]} ${xt.n} · ${At}`,$t=Y.firstChild;$t.textContent!==ft&&($t.textContent=ft);let Lt="",Wt=null,de=[],Oe=L?Math.max(0,Math.round(ao(L))):0;if(y){let me=y.pend().slice(0,4);Lt=me.length?me.map(($,ut)=>{let ct=It>$.hi+.5;return`<div class="${ut?"":"ya"}${ct?" tar":""}"><b>${ut+1}</b> ${le(B($))} · ${ct?`${Math.ceil(It-$.hi)} min tarde`:$.lo>It+1&&!ut?`desde las ${ee($.lo)}`:`antes de las ${ee($.hi)}`}${!ut&&Oe>2?` · a ${Oe} m`:""}</div>`}).join(""):'<div class="ya">No quedan cambios hoy.</div>';let bt=y.sig(It);bt&&(Wt=[bt,`⏩ Ir a las ${ee(bt)}`]);let R=new Set;me.forEach(($,ut)=>{if($.rev){!ut&&I&&de.push(["1 · Revisar",I.P[0][0],I.P[0][1]+1.9,I.P[0][2],"#b45309"]);return}if(R.has($.id))return;R.add($.id);let ct=es[$.id];de.push([`${ut+1} · ${$.ab?"Abrir":"Cerrar"} ${Pt($.id)}`,ct.x,(ro($.id)?Hs:4.7)+(ut?2.9:3),ct.z,ut?"#374151":$.ab?"#0b7a4b":"#b3261e"])})}else if(_){let me=gt();if(!me||It>me.fin+(me.llega?30:.2))Lt=`<div class="ya">${me&&me.llega?"Tu recorrido terminó.":"Tu vuelo ya salió. Toca «Cambiar» para elegir otro."}</div>`;else{let bt=I&&!E&&Oe<3&&!O;bt&&!I.sala&&!_.fin&&(_.fin=1,ne(me.llega?`Llegaste a ${me.a.tipo==="int"?"migración":"llegadas nacionales"}.`:"¡Listo, abordaste!",0,4e3)),Lt=`<div class="ya">${me.llega?"🛬":"🛫"} ${a.esc(jt(me))} · ${_.fin?"recorrido terminado":I.sala?bt?`estás en tu sala; embarcan a las ${ee(me.iniAb)}`:`ve a la sala ${a.esc(a.sala(me.a))}, a ${Oe} m`:me.llega?`sigue a ${me.a.tipo==="int"?"migración":"llegadas nacionales"}, a ${Oe} m`:`ya embarcan: ve a la ${me.a.psn}, a ${Oe} m · sale a las ${ee(me.fin)}`}</div>${O&&!_.fin?`<div class="tar">Espera: ${Pt(O)} está cerrada.</div>`:""}`,I.sala&&bt&&me.iniAb>It+1&&me.iniAb<1e5&&(Wt=[me.iniAb+.1,`⏩ Ir al embarque, ${ee(me.iniAb)}`])}}if(I&&!y&&L&&!(_&&_.fin&&!E)){let me=L[L.length-1];de.push([I.n,me[0],me[1]+2.1,me[2],"#1457b8"])}h.rotulos(de),_&&_.fin&&!E&&(L=null);let Ye=Z.firstChild;Z.hidden=!Lt,Ye._h!==Lt&&(Ye._h=Lt,Ye.innerHTML=Lt),yt.hidden=!Wt,Wt&&(yt.t=Wt[0],yt.textContent!==Wt[1]&&(yt.textContent=Wt[1])),M=Vt;let Ie=Vt&&be(Vt);if(at.hidden=!Vt,Vt){let me=u==="ins"?`${Ie?"Cerrar":"Abrir"} ${Pt(Vt)}`:`${le(Pt(Vt))}: ${Ie?"abierta":"cerrada"}`;at.textContent!==me&&(at.textContent=me),at.disabled=u!=="ins",at.classList.toggle("mal",u!=="ins"&&!Ie),at.classList.toggle("toca",!!y&&y.pend()[0]?.id===Vt&&It>=y.pend()[0].lo-.5)}let ki=T&&T.d<2.5&&!C;if(mt.hidden=!ki,ki){let me=u==="ins"&&Ct(T.v,T.k)&&b.ult!==St(T.v,T.k)?"💬 Quiere preguntarte":"💬 Hablar";mt.textContent!==me&&(mt.textContent=me)}if(u!=="ins"){let me=i.uso(xt);me&&me!==u?b.av!==xt.n&&(b.av=xt.n,ne(`A esta hora aquí van pasajeros ${me==="nal"?"nacionales":"internacionales"}. Un pasajero ${u==="nal"?"nacional":"internacional"} no debería estar en este lugar.`,1,2500)):b.av=null}}return{tactil:Kt,get on(){return c},get rol(){return u},get mias(){return g},pide:He,sale:sn,paso:tt,dibuja:pt,hora:H,trata:dt,abre:Et,M:o,R:l,TODAS:es,INICIOS:Nc,SALA:Ce,esta:be,vuelos:te,get tur(){return y},get yo(){return b},get linea(){return L},get cerr(){return O},get lado(){return T},get charla(){return C},pon(q,ot,xt,At=null){u=d=q,p=ot,x=!!xt,De(At)},accion:J,mPal:W,cha:vt}}var Bp=[["real","Edificio"],["todo","Dos niveles"],["470","4.70"],["870","8.70"]],jv=[["gen","Vista general"],["planta","Desde arriba"],["punta","Punta: puentes 19, 20 y 22"],["migra","Pasillo a migración"],["nal","Pasillo nacional"],["salaP","Dentro de la sala C7/B7"],["s22","Dentro de la sala C8/B6"],["s24","Dentro de la sala C9/B5"],["s27","Dentro de la sala B3"],["s17","Dentro de la sala C6/B8"],["s15","Dentro de la sala C5"],["esc","Esclusas A16, A17, A22 y A23"],["plat","Plataforma: 19 y 20"],["plat2","Plataforma: 22, 24 y 27"],["plat3","Plataforma: 17 y 15"]],zp=[[1,"Tiempo real"],[5,"×5"],[15,"×15"],[60,"×60"],[300,"×300"]];function Yv(i,t){let e=j=>i.querySelector(j),n=t.esc;i.innerHTML=`<div class="v3m" tabindex="-1"><canvas aria-label="Modelo 3D del swing gate con los pasajeros a la hora elegida"></canvas>
   <div class="v3t"><div class="seg v3vis" role="group" aria-label="Qué se ve">${Bp.map(([j,K])=>`<button type="button" data-k="${j}">${K}</button>`).join("")}</div>
    <select class="v3cam" aria-label="Cámara">${jv.map(([j,K])=>`<option value="${j}">${K}</option>`).join("")}<option value="libre" hidden>Cámara libre</option></select>
    <button type="button" class="v3b v3cam2">🚶 Caminar</button><button type="button" class="v3b v3full" aria-label="Pantalla completa" title="Pantalla completa">⛶</button></div>
   <div class="v3al" hidden role="status"></div>
   <div class="v3seg" hidden><span></span><button type="button" class="v3b" data-a="ojo">👁 Sus ojos</button><button type="button" class="v3b" data-a="fuera">🏢 Desde afuera</button><button type="button" class="v3b" data-a="otro">Otro pasajero</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3p"><label class="v3tr" hidden><span>Sólido</span><input type="range" min="0" max="100" step="1" aria-label="Transparencia del edificio"><span>Transparente</span></label><div class="v3ley">${[["nalD","Desemb. nal"],["nalE","Emb. nal"],["intD","Desemb. int"],["intE","Emb. int"]].map(([j,K])=>`<span><i style="background:var(--${j})"></i>${K}</span>`).join("")}</div><div class="v3f" aria-label="Vuelos a esta hora"></div>
    <div class="v3r"><button type="button" class="btn v3play" aria-label="Mover a los pasajeros">▶</button><b class="v3h">00:00</b><input type="range" class="v3ra" min="0" max="1440" step="1" aria-label="Hora"><select class="v3vel" aria-label="Velocidad">${zp.map(([j,K])=>`<option value="${j}">${K}</option>`).join("")}</select></div></div></div>
   <div class="v3inf"></div>`;let s=e("canvas"),r=e(".v3m"),a=matchMedia("(pointer:coarse)").matches,o=new dc({canvas:s,antialias:!0,powerPreference:"high-performance"});o.toneMapping=Fa,o.toneMappingExposure=.92;let l=Math.min(devicePixelRatio||1,a?1.6:2);o.setPixelRatio(l);let h=gp(o),f=new wc(h.S,2e3,a?26:70),c=new Ic(t),u=new Dn(48,1,.12,700),d=new _c(u,s);d.screenSpacePanning=!1,d.enableDamping=!0,d.dampingFactor=.12,d.maxPolarAngle=1.566,d.minDistance=1.5,d.maxDistance=260,d.zoomToCursor=!a,d.touches={ONE:di.PAN,TWO:di.DOLLY_ROTATE},d.mouseButtons={LEFT:si.PAN,MIDDLE:si.DOLLY,RIGHT:si.ROTATE};let p=t.st().t,x=15,m=!1,g="real",M=0,w=!0,A=1,b=1,y=null,_=0,E=70,L={},I=!0,k=0,O=-1,T="gen",C=null,P=0,G="todo",N=new yc(h.S,zs()),F=new bc(h,N,f);o.shadowMap.enabled=!0,o.shadowMap.type=Is,o.shadowMap.autoUpdate=!1;{let j=h.sol;j.castShadow=!0,j.shadow.mapSize.set(a?1024:2048,a?1024:2048);let K=j.shadow.camera;K.left=-115,K.right=125,K.top=105,K.bottom=-105,K.near=5,K.far=420,j.shadow.bias=-6e-4,j.shadow.normalBias=.06,j.target.position.set(65,0,0)}try{let j=JSON.parse(localStorage.getItem("swing3D")||"null");j&&(j.v===2&&Bp.some(K=>K[0]===j.vista)&&(g=j.vista),j.trans>=0&&j.trans<=100&&(E=+j.trans),zp.some(K=>K[0]===j.vel)&&(x=j.vel))}catch{}let Y=()=>{try{localStorage.setItem("swing3D",JSON.stringify({v:2,vista:g,vel:x,trans:E}))}catch{}},Q=document.createElement("i");Q.style.display="none",i.append(Q);let Z=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function nt(){for(let j of["nalD","nalE","intD","intE","ok","bad","warn"]){Q.style.color=`var(--${j})`,Z.clearRect(0,0,1,1),Z.fillStyle=getComputedStyle(Q).color,Z.fillRect(0,0,1,1);let K=Z.getImageData(0,0,1,1).data;L[j]="#"+[K[0],K[1],K[2]].map(ht=>ht.toString(16).padStart(2,"0")).join("")}}nt();let _t=j=>{let K=/--(\w+)/.exec(j||"");return K?L[K[1]]:null},at=()=>4.7+4+M,mt=(j,K,ht=!0)=>{C={p0:u.position.clone(),m0:d.target.clone(),p1:new it(...j),m1:new it(...K),k:ht?0:1},w=!0},vt=()=>b>A*1.05;function Tt(j,K){T=j,e(".v3cam").value=j,ne(!0);let ht=j[0]==="s"&&j!=="salaP"||j==="esc";(["migra","nal","salaP"].includes(j)||ht||j.startsWith("plat"))&&Mt("real",!0),j==="planta"&&g==="todo"&&Mt("470",!0);let gt=g,Et=gt==="870"?at():4.7,Gt=vt();if(j==="gen"&&gt==="real")Gt?mt([-74,64,78],[56,2,4],K):mt([-34,46,88],[44,1,4],K);else if(j==="gen")Gt?mt([gt==="todo"?-62:-48,gt==="todo"?78:62,8],[62,gt==="todo"?6:Et,0],K):mt([56,gt==="todo"?86:74,gt==="todo"?104:88],[60,gt==="todo"?7:Et,gt==="todo"?4:6],K);else if(j==="planta")Gt?mt([72.5,218,0],[73,Et,0],K):mt([73,A/b>1.6?128:170,.5],[73,Et,0],K);else if(j==="punta")mt([-34,36,38],[10,4.7,0],K);else if(j==="migra")mt([57,4.7+2.2,-9.2],[74,4.7+1.4,-11.6],K);else if(j==="nal")mt([25,4.7+2.2,11],[42,4.7+1.4,12.4],K);else if(j==="salaP")mt([34.6,4.7+2.4,8.6],[8,4.7+.6,-2],K);else if(j==="esc")mt([44.5,at()+7.5,9.5],[35.5,at(),0],K);else if(j==="plat")Gt?mt([12,13,98],[-24,2,42],K):mt([6,7.5,72],[-26,3,22],K);else if(j==="plat2")mt([4,13,-86],[62,3,-34],K);else if(j==="plat3")mt([-4,12,84],[56,3,38],K);else{let Fe=Ce[j.slice(1)],Pe=fe[j.slice(1)].s,ve=(Fe.bl[0].x0+Fe.bl[0].x1)/2,q=Fe.g<ve?1:-1;mt([Fe.g+q*20,at()+2.7,Pe*7.6],[Fe.g,at()+1,Pe*13],K)}}function Mt(j,K){g=j;let ht=j==="todo"?13:0;ht!==M&&(M=ht,h.G87.position.y=4.7+4+M,h.rampas(M)),h.G47.visible=j!=="870",h.G87.visible=j!=="470",h.GP.visible=!0,h.letras.visible=!0,h.CA.C.visible=h.CA.Q.visible=j==="real";for(let gt of e(".v3vis").children)gt.classList.toggle("on",gt.dataset.k===j);for(let gt in h.rot){let Et=h.rot[gt],Gt=Et.userData;Et.visible=j==="real"?gt[0]==="P"&&!Ke[gt]:j==="todo"&&gt!=="A18"&&gt!=="A21"||j!=="todo"&&(gt[0]==="P"?!0:j==="870"?Gt.f===1:Gt.f===0),Et.position.set(Gt.x,4.7+Gt.h+Gt.f*(4+M),Gt.z)}w=!0,O=-1,K||(Y(),Tt(["gen","planta"].includes(T)?T:"gen",!0))}let Ut=e(".v3tr"),Jt=e(".v3tr input");Jt.value=E,Jt.oninput=()=>{E=+Jt.value,w=!0},Jt.onchange=Y,e(".v3vis").onclick=j=>{let K=j.target.closest("button");K&&(ne(),Mt(K.dataset.k))},e(".v3cam").onchange=j=>Tt(j.target.value,!0),d.addEventListener("start",()=>{C=null,y||(T="libre",e(".v3cam").value="libre")}),d.addEventListener("change",()=>{w=!0}),addEventListener("keydown",j=>{j.key==="Escape"&&(y||qt.on)&&ne()});let yt={};function Kt(j=0){qt.sale(),y={eq:1,i:"eq",q:j,p:null},C=null,_=0,Mt("real",!0),d.enabled=!1,e(".v3cam").value="libre",x>5&&_e(5),m||le(!0),e(".v3seg").hidden=!1,Qe(),w=!0,et(!0)}function ee(j){let K=c.R[j];K&&((p<K.desde||p>=K.hasta)&&(p=K.desde,t.ponT(p,!0)),Kt())}function Pt(j,K){let ht=c.V.find(gt=>gt.i===j);if(!(!ht||!ht.N)){if(qt.sale(),K===void 0){K=-1;let gt=[];for(let Et=0;Et<ht.N;Et++)c.pos(ht,Et,p,yt)&&gt.push([yt.m?0:1,yt.s||0,Et]);if(!gt.length)return;gt.sort((Et,Gt)=>Et[0]-Gt[0]||Et[1]-Gt[1]),K=gt[Math.floor(Math.random()*Math.min(gt.length,25))][2]}y={i:j,k:K,p:null},C=null,Mt("real",!0),d.enabled=!1,e(".v3cam").value="libre",x>5&&_e(5),m||le(!0),e(".v3seg").hidden=!1,Qe(),w=!0,et(!0)}}let jt=null,te=!1,Ae=j=>{let{p:K,f:ht}=vn[j];return c.V.some(gt=>gt&&gt.a.psn===K&&!gt.remoto&&(gt.llega?!ht&&p>=gt.a.ini+.5&&p<gt.fin+2&&(()=>{let Et=gt.tr[Math.max(0,Math.min(gt.tr.length-1,Math.floor((p-gt.tr[0].t)/5)))];return Et.ok&&!(Et.hab>p)})():(ht||!fe[K].r)&&!gt.sinCam&&p>=gt.iniAb-.2&&p<gt.fin+.3))},qt=Op({marco:r,cv:s,E:h,G:f,F:c,cam:u,api:t,antes:e(".v3p"),t:()=>p,ensucia(){w=!0},puertas(){O=-1},fuera(){ne()},entra(j){j||(ne(!0),te=qt.tactil&&!H(),te&&e(".v3full").click(),C=null,Mt("real",!0),d.enabled=!1,e(".v3cam").value="libre",jt=x,_e(1),m||le(!0),w=!0,O=-1)},sale(){d.enabled=!0,te&&H()&&e(".v3full").click(),te=!1,jt&&_e(jt),jt=null,w=!0,O=-1},plan:j=>c.eq.abierta(j,p),puente:Ae,color:j=>L[j],salta(j){p=j,t.ponT(p,!1),w=!0,O=-1;let K=e(".v3ra");K.value=p},pasan(j){let K=Je[j]||Re[j]||Ke[j],ht=Re[j]?1:0;return!!K&&c.enEscena(p).some(gt=>{for(let Et=0;Et<gt.N;Et++)if(c.pos(gt,Et,p,yt)&&yt.m&&Math.abs(yt.f-ht)<.1&&Math.hypot(yt.x-K.x,yt.z-K.z)<3)return!0;return!1})},uso(j){if(j.s==="P")return c.enEscena(p).find(gt=>!gt.llega&&p<gt.fin&&["19","20"].includes(gt.a.psn))?t.puntaSala(p).tipo:null;if(j.s){let ht=c.enEscena(p).find(gt=>!gt.llega&&p<gt.fin&&gt.a.psn===j.s);return ht?ht.a.tipo:null}let K=j.k&&/--(nal|int)/.exec(t.rutear(p).color[j.k]||"");return K?K[1]:null}});e(".v3cam2").onclick=()=>qt.pide();let He=()=>qt.on||!!y&&_!==2;function ne(j){if(qt.sale()&&!j){Mt(G==="est"?"todo":"real",!0),Tt("gen",!0),et(!0);return}y&&(y=null,d.enabled=!0,e(".v3seg").hidden=!0,De.visible=!1,j||(Mt(G==="est"?"todo":"real",!0),Tt("gen",!0)),et(!0))}e(".v3seg").onclick=j=>{let K=j.target.closest("button")?.dataset.a;if(K==="sale"&&ne(),K==="otro"&&(y.eq?(y.q=((y.q||0)+1)%4,y.p=null,w=!0,et(!0)):Pt(y.i)),K==="ojo"||K==="fuera"){let ht=K==="ojo"?1:2;_=_===ht?0:ht,y.p=null,Qe(),w=!0}};function Qe(){e(".v3seg [data-a=ojo]").textContent=_===1?"🧍 Desde atrás":"👁 Sus ojos",e(".v3seg [data-a=fuera]").textContent=_===2?"🧍 Desde adentro":"🏢 Desde afuera"}let De=new ji(new Li({depthTest:!1,transparent:!0,sizeAttenuation:!1,toneMapped:!1,map:(()=>{let j=document.createElement("canvas");j.width=j.height=96;let K=j.getContext("2d");K.fillStyle="#ffd21f",K.strokeStyle="#111827",K.lineWidth=7,K.beginPath(),K.moveTo(48,90),K.lineTo(14,44),K.arc(48,38,34,Math.PI*.95,Math.PI*2.05),K.closePath(),K.fill(),K.stroke(),K.fillStyle="#111827",K.beginPath(),K.arc(48,38,12,0,7),K.fill();let ht=new fi(j);return ht.colorSpace=on,ht})()}));De.center.set(.5,.05),De.scale.set(.052,.052,1),De.renderOrder=12,De.visible=!1,h.S.add(De);let sn=new it,st=new it;function be(j){let K=y.eq,ht=K?null:c.V.find(ot=>ot.i===y.i);if(!(K?c.eq.pos(y.q||0,p,yt):ht&&c.pos(ht,y.k,p,yt))){if(ht&&p<ht.fin&&p>ht.a.ini-6){let xt=-1;for(let At=0;At<ht.N;At++)if(c.pos(ht,(At+y.k)%ht.N,p,yt)){xt=(At+y.k)%ht.N;break}if(xt>=0){y.k=xt,y.p=null;return}}ne();return}let Et=4.7+yt.h+yt.f*(4+M),Gt=m?Math.max(1,x*.8):1;if(!y.p)y.g=yt.g;else{let ot=Math.atan2(Math.sin(yt.g-y.g),Math.cos(yt.g-y.g));y.g+=ot*(1-Math.exp(-j*2.4*Gt))}let Fe=y.g,Pe=Math.sin(Fe),ve=Math.cos(Fe);if(_===2){let ot=yt.z<0?-1:1;(!y.l||Math.abs(yt.z)>4)&&(y.l=ot),sn.set(yt.x-15,Et+23,yt.z+y.l*31),st.set(yt.x,Et+1,yt.z),De.position.set(yt.x,Et+2,yt.z)}else if(_)sn.set(yt.x+Pe*.15,Et+(yt.sent?1.2:1.62),yt.z+ve*.15),st.set(yt.x+Pe*8,Et+(yt.sent?1:1.35),yt.z+ve*8);else{let ot=yt.sent?-2.7:K?3.9:3.1;sn.set(yt.x-Pe*ot+ve*.7,Et+2.25,yt.z-ve*ot-Pe*.7),yt.sent?(sn.y=Et+1.75,st.set(yt.x,Et+.85,yt.z)):st.set(yt.x+Pe*2.5,Et+1.25,yt.z+ve*2.5)}De.visible=_===2;let q=y.p?1-Math.exp(-j*(_===2?5:14)*Gt):1;u.position.lerp(sn,q),d.target.lerp(st,q),y.p=1,u.lookAt(d.target),w=!0}function _e(j){x=j,e(".v3vel").value=j,Y()}function le(j){let K=t.st().acc;j&&!K.length&&(j=!1);let ht=t.rango();j&&p>=ht[1]&&(p=ht[0]),m=j,e(".v3play").textContent=j?"⏸":"▶",e(".v3play").setAttribute("aria-label",j?"Pausar":"Mover a los pasajeros"),t.boton(j),j||t.ponT(p,!0),w=!0}e(".v3play").onclick=()=>le(!m),e(".v3vel").onchange=j=>_e(+j.target.value),e(".v3ra").oninput=j=>{p=+j.target.value,t.ponT(p,!1),w=!0,et()},e(".v3ra").onchange=()=>t.ponT(p,!0),_e(x);function U(){let j=t.rutear(p),K=t.st(),ht=K.danos||{},gt=Math.floor(p/5)*5,Et=(ft,$t,Lt)=>{let Wt=h.puertas[ft];ft in qt.mias&&($t=qt.mias[ft]),Wt.quiere=$t||qt.abre(ft)?1:0,Wt.tira.material.color.set(ht[ft]?L.warn:$t?Lt||L.ok:"#c0392b")},Gt=c.eq,Fe=c.revisiones(p),Pe=c.enEscena(p).filter(ft=>!ft.llega&&p<ft.fin),ve=G==="est",q=[];if(!(qt.on&&qt.rol==="ins"))for(let ft=0;ft<4;ft++)Gt.pos(ft,p,yt)&&yt.m&&q.push([yt.x,yt.z,yt.f]);let ot=ft=>ht[ft]==="c"||ht[ft]==="a",xt=(ft,$t,Lt)=>Gt.abierta(ft,p)||!ot(ft)&&q.some(Wt=>Math.abs(Wt[2]-Lt)<.1&&Math.hypot(Wt[0]-$t.x,Wt[1]-$t.z)<1.5);for(let ft in Je){let $t=ft==="A18"||ft==="A21",Lt=Gt.abierta(ft,p);Et(ft,xt(ft,Je[ft],0)),h.ponRot(ft,ft+(ht[ft]?" ✕":K.man[ft]?" ✋":""),ht[ft]?L.bad:Lt?L.ok:"#ffffff",ht[ft]||Lt?"#fff":$t?"#b91c1c":"#1f2937")}for(let ft in Re){let $t=Gt.abierta(ft,p),Lt=j.escMal.includes(ft),Wt=Pe.find(Oe=>Oe.cruza.includes(ft)),de=_t(j.escPor[ft])||(Wt?L[Wt.c]:L.ok);Et(ft,xt(ft,Re[ft],1),de),h.ponRot(ft,ft+(ht[ft]?" ✕":""),Lt||ht[ft]?L.bad:$t?de:"#ffffff",$t||Lt||ht[ft]?"#fff":"#1f2937")}for(let ft in vn)Et(ft,Ae(ft),L.ok);for(let ft in Le)Et(ft,!1);for(let ft in Rn)h.puertas[ft].quiere=qt.mias[ft]||qt.abre(ft)?1:0;for(let ft in Sn)Et(ft,!0);for(let ft of Fe)if(!ft.nodos&&ft.fase(p)<2){let $t=t.PRSALA[ft.k];Et($t,xt($t,Re[$t],1),L.warn),h.ponRot($t,$t,L.warn,"#fff")}let At=t.puntaSala(p),Vt=c.R.find(ft=>ft.k==="P"&&p>=ft.t0&&p<ft.listo),It=L[At.tipo+"E"];for(let[ft,$t]of[["PA","A"],["PB","B"]]){let Lt=Gt.abierta(ft,p),Wt=(At.tipo==="nal"?"C7":"B7")+$t;Et(ft,xt(ft,Ke[ft],0),It),h.ponSala(ft,Vt?"EN REVISIÓN":Wt,Vt?"#b45309":null),h.ponRot(ft,Wt,Lt?It:"#ffffff",Lt?"#fff":"#1f2937")}for(let ft in h.zonas){let $t=h.zonas[ft],Lt=null;if(ft[0]==="S"){let Wt=Pe.find(de=>de.a.psn===ft.slice(1));Wt&&(Lt=L[Wt.c])}else Lt=_t(j.color[ft]);if(ve){let Wt=Fe.find(de=>de.nodos?de.nodos.includes(ft):ft===(de.k==="P"?"H":"S"+de.k));Lt=Wt?Wt.fase(p)<2?L.warn:L.ok:null}$t.visible=!!Lt&&g!=="real",Lt&&$t.material.color.set(Lt)}for(let ft in Ce){let $t=ve?[]:Pe.filter(Ie=>ft==="P"?["19","20"].includes(Ie.a.psn):Ie.a.psn===ft),Lt=[...new Set($t.map(Ie=>t.sala(Ie.a)))],Wt=t.PSN[ft],de=ft==="P"?"Sala C7 / B7":[Wt.nal,Wt.int].filter(Boolean).join(" / "),Oe=Lt.length?ft==="P"?"Sala "+Lt[0].slice(0,2):Lt.length>1?Lt.map(Ie=>Ie.slice(0,3)).join(" "):Lt[0]:de,Ye=c.R.find(Ie=>Ie.k===ft&&p>=Ie.t0&&p<Math.max(Ie.listo+2,Ie.t1));if(Ye){let Ie=p>=Ye.listo;h.ponSala(ft,Ie?Ye.pasa:"EN REVISIÓN",Ie?null:"#b45309"),h.ponRot("S"+ft,Ie?Ye.pasa+" ✓ lista":"En revisión",Ie?L.ok:"#b45309","#fff",void 0,1)}else h.ponSala(ft,ft==="P"?At.tipo==="nal"?"C7A · C7B":"B7A · B7B":Lt.length?Lt[0]:de);Ye||h.ponRot("S"+ft,Oe,Lt.length?L[$t[0].c]:"#ffffff",Lt.length?"#fff":"#475569",void 0,Lt.length?1.1:.72)}for(let ft in fe){let $t=t.avion(ft,p),Lt=$t&&c.V.find(Wt=>Wt.i===$t.i);h.ponRot("P"+ft,ft,Lt&&!ve?"#0f172a":"#ffffff",Lt&&!ve?"#fff":"#64748b",ve?void 0:Lt?Lt.nom:"libre")}O=gt}function B(){N.empieza();for(let j in fe){let K=G==="est"?null:t.avion(j,p),ht=K&&c.V.find(Gt=>Gt.i===K.i),gt=h.ponAvion(j,ht?{ancho:ht.ancho,al:ht.al,tipo:Qd(ht.a.v,ht.ancho)}:null,K?K.entra:0);if(F.pinta(j,ht?K:null,gt,p),G!=="est"&&c.enEscena(p).some(Gt=>!Gt.llega&&p<Gt.fin&&Gt.a.bus&&Gt.a.psn===j)){let Gt=fe[j],Fe=Gt.fijo[Gt.fijo.length-1];N.pon("bus",Fe[0]+Gt.esc[0]*2.35,Fe[1]+Gt.esc[1]*2.35,Gt.esc[1],-Gt.esc[0])}}N.termina()}let J=!0,W=!1;function S(){let j=u.position,K=j.y<4.7+4+4.3&&j.y>4.7-1&&j.x>-1&&j.x<154&&Math.abs(j.z)<19.2;W=K,h.CA.C.visible=g==="real"&&!(K&&!(y&&_===2));let ht=g!=="real"||K&&!(y&&_===2)||He();Ut.hidden!==ht&&(Ut.hidden=ht);let gt=g!=="real"?0:y&&_===2?Math.max(.85,E/100):E/100;h.CA.ponTrans(g==="real"&&(K||He())?1:gt),h.ponPisos(g==="real"&&!K&&!He()?gt:0),J=g==="real"&&(K||gt<.3||He());for(let Et in h.rot)g==="real"&&Et[0]==="P"&&!Ke[Et]&&(h.rot[Et].material.opacity=1);h.letras.visible=g!=="real"||!K&&!y&&!qt.on}let v=-1,D=0;function V(){o.shadowMap.enabled&&(D++,!(Math.abs(p-v)<1e-4&&!z)&&(W&&D%30||a&&m&&D%3||(v=p,z=!1,o.shadowMap.needsUpdate=!0)))}let z=!0;function X(){let j=c.revisiones(p),K=g==="470"?.55:g==="870"?.45:-1;f.empieza(M,g==="470"?gt=>gt<K:g==="870"?gt=>gt>K:()=>!0,u),B(),qt.dibuja();let ht=null;for(let gt=0;gt<4;gt++)!(qt.on&&qt.rol==="ins")&&c.eq.pos(gt,p,yt)&&!(_===1&&y&&y.eq&&(y.q||0)===gt)&&(f.ponE(Vs[gt][0],yt,{...Vs[gt][1],baja:gt===3&&j.some(Et=>Et.fase(p)===1),q:1e7+gt}),gt===2&&(ht=[yt.x,yt.z,yt.f,yt.g]),gt===3&&ht&&h.ponCorrea(0,ht,[yt.x,yt.z,yt.f,yt.g],M));if(G!=="est")for(let gt of c.enEscena(p)){let Et=L[gt.c];for(let Gt=0;Gt<gt.N;Gt++)c.pos(gt,Gt,qt.hora(gt,Gt,p),yt)&&!(_===1&&y&&y.i===gt.i&&y.k===Gt)&&(qt.trata(gt,Gt,yt),f.pon(yt,gt.semilla,Gt,Et,gt.i,J))}h.correas(1),f.ms.opacity=g==="real"?.6:.25,f.termina()}function et(j){c.eq||c.arma(),e(".v3h").textContent=t.hhmm(Math.floor(p));let K=e(".v3ra");(document.activeElement!==K||m)&&(K.value=p);let ht=performance.now();if(!j&&ht-P<400)return;P=ht;let gt=t.rango();K.min=gt[0],K.max=gt[1];let Et=t.rutear(p),Gt=c.enEscena(p).filter(bt=>bt.remoto?p<bt.fin:!0),Fe=c.revisiones(p),Pe=G==="est"?[]:Gt.map(bt=>({v:bt,...bt.remoto?{ya:0,va:0}:c.cuenta(bt,p)})).filter(bt=>bt.v.remoto||bt.va||p<bt.v.fin),ve=bt=>{let R=bt.v;if(R.remoto)return"llega remoto, en bus";if(R.llega){let $=R.tr[Math.max(0,Math.min(R.tr.length-1,Math.floor(p/5)-Math.floor(R.a.ini/5)))];return $&&!$.ok&&p<R.fin?$.aun?"esperan a que abran las puertas":"sin camino: esperan en el puente":`${bt.ya} de ${R.N} ya salieron`}return R.roto?`detenidos en ${R.roto} dañada`:R.sinCam?"sin camino al puente":p<R.iniAb?`${bt.va} de ${R.N} en la sala`:`${bt.ya} de ${R.N} a bordo${R.a.bus?" del bus":""}`},q=e(".v3f"),ot=new Set([...Pe.map(bt=>String(bt.v.i)),"eq",...Fe.map(bt=>"r"+c.R.indexOf(bt))]);for(let bt of[...q.children])ot.has(bt.dataset.i)||bt.remove();for(let bt of[...q.querySelectorAll(".v3n")])bt.remove();let xt=c.eq.hace(p),At=bt=>bt==="PA"?t.puntaSala(p).tipo==="nal"?"C7A":"B7A":bt==="PB"?t.puntaSala(p).tipo==="nal"?"C7B":"B7B":bt,Vt=xt?xt.id?xt.va?`va a ${xt.ab?"abrir":"cerrar"} ${At(xt.id)}`:`${xt.ab?"abre":"cierra"} ${At(xt.id)}`:`${xt.va?"va a revisar":"revisa"} ${xt.proc.bloque?"el bloque central":xt.proc.nodos?"el pasillo":"la sala "+xt.proc.pasa}`:"espera el próximo cambio",It=(bt,R,$,ut,ct)=>{let lt=[...q.children].find(zt=>zt.dataset.i===bt);return lt||(lt=document.createElement("button"),lt.type="button",lt.dataset.i=bt,lt.title=ut,lt.style.setProperty("--c","var(--warn)"),lt.innerHTML=`${R}<small></small>`),q.children[ct]!==lt&&q.insertBefore(lt,q.children[ct]||null),lt.lastChild.textContent!==$&&(lt.lastChild.textContent=$),lt};if(It("eq","<b>🦮 Inspector y seguridad</b>",Vt,"Acompañar al inspector",0).classList.toggle("on",!!y?.eq),Fe.forEach((bt,R)=>{let $=bt.fase(p),ut=xt&&(xt.proc===bt||xt.id&&[...bt.cierra,...bt.abre].some(ct=>ct.id===xt.id));It("r"+c.R.indexOf(bt),bt.bloque?`<b>Bloque central</b> ${n(bt.pasa)}`:`<b>${bt.nodos?"Pasillo":"Cambio de sala"}</b> ${n(bt.de)} → ${n(bt.pasa)}`,$===0?ut?"cierra las puertas anteriores":"espera al inspector":$===1?`en revisión · termina a las ${t.hhmm(Math.ceil(bt.listo))}`:$===2?"revisado; faltan puertas por abrir":"listo, con el camino habilitado","Acompañar al inspector",R+1)}),!Pe.length&&!Fe.length){let bt=G==="est"&&c.R.filter(R=>R.desde>p).sort((R,$)=>R.desde-$.desde)[0];q.insertAdjacentHTML("beforeend",`<span class="v3n">${G!=="est"?"No hay vuelos a esta hora":bt?`Nada en esterilización. Sigue ${n(bt.de)} ${bt.bloque?"·":"→"} ${n(bt.pasa)}, a las ${t.hhmm(bt.t0)}`:c.R.length?"No quedan procesos de esterilización hoy":"Este día no tiene procesos de esterilización"}</span>`)}if(Pe.forEach((bt,R)=>{let $=bt.v.a,ut=ve(bt),ct=[bt.v.i,bt.v.c,$.psn,bt.v.nom].join("|"),lt=[...q.children].find(Dt=>Dt.dataset.i===String(bt.v.i));if(!lt||lt._id!==ct){let Dt=document.createElement("button");Dt.type="button",Dt.dataset.i=bt.v.i,Dt._id=ct,Dt.title="Acompañar a un pasajero",Dt.style.setProperty("--c",`var(--${bt.v.c})`),Dt.innerHTML=`<b>${bt.v.llega?"🛬":"🛫"} ${n($.psn)}${bt.v.llega?"":" · "+n(t.sala($))}</b> ${n(bt.v.nom)}<small></small>`,lt&&lt.replaceWith(Dt),lt=Dt}let zt=R+Fe.length+1;q.children[zt]!==lt&&q.insertBefore(lt,q.children[zt]||null);let Yt=lt.lastChild;Yt.textContent!==ut&&(Yt.textContent=ut),lt.classList.toggle("mal",/sin camino|detenidos/.test(ut)),lt.classList.toggle("on",!!y&&y.i===bt.v.i)}),e(".v3seg [data-a=otro]").textContent=y?.eq?"Otro del equipo":"Otro pasajero",y?.eq)e(".v3seg span").textContent=y.q?`${Vs[y.q][2]} · el inspector ${Vt}`:`Inspector · ${Vt}`;else if(y){let bt=Pe.find(R=>R.v.i===y.i);bt&&(e(".v3seg span").textContent=`${bt.v.llega?"Desembarca":"Embarca"} · ${bt.v.nom} · ${bt.v.a.tipo==="int"?"internacional":"nacional"}`)}let ft=Fe.filter(bt=>bt.tarde>.5&&p>=bt.t1&&p<bt.hasta).map(bt=>bt.bloque?`El ${bt.que} todavía está en revisión y ya empezó el ${bt.tras?"siguiente":"primer"} vuelo.`:bt.nodos?`El pasillo (${bt.que}) todavía está en revisión y ya hay un vuelo que lo usa.`:`La sala ${bt.pasa} todavía está en revisión: los pasajeros entran desde las ${t.hhmm(Math.ceil(bt.hasta))}.`),$t=G==="est"?ft:[...ft,...Et.mezcla,...Et.rutas.filter(bt=>!bt.ok).map(bt=>`La ${bt.a.psn} no tiene camino sin cruzarse: ${bt.a.acc==="des"?"los pasajeros esperan en el puente":"el embarque no puede salir"}.`),...Et.escMal.map(bt=>(t.st().danos||{})[bt]?`Esclusa ${bt} dañada: un embarque la necesita.`:`Esclusa ${bt} en conflicto: un embarque la pide abierta y otro cerrada.`)],Lt=e(".v3al");Lt.hidden=!$t.length;let Wt=$t.map(bt=>`<div>⚠ ${n(bt)}</div>`).join("");Lt._h!==Wt&&(Lt._h=Wt,Lt.innerHTML=Wt);let de={nalD:0,nalE:0,intD:0,intE:0};for(let bt of c.V){if(bt.remoto||p<bt.a.ini-8)continue;let R=Pe.find($=>$.v===bt);de[bt.c]+=R?R.ya:c.cuenta(bt,p).ya}let Oe=t.proximo(p),Ye={nal:0,int:0};for(let bt of Pe)Ye[bt.v.a.tipo]+=bt.va;let Ie=(bt,R,$)=>`<div class="v3k" style="--c:var(--${$})"><b>${R.toLocaleString("es-CO")}</b><span>${bt}</span></div>`,ki=[`<div class="v3ks">${Ie("nacionales que ya desembarcaron",de.nalD,"nalD")}${Ie("nacionales que ya embarcaron",de.nalE,"nalE")}${Ie("internacionales que ya llegaron a migración",de.intD,"intD")}${Ie("internacionales que ya embarcaron",de.intE,"intE")}</div>`,`<p><b>Ahora en los pasillos y salas:</b> ${Ye.nal} nacionales y ${Ye.int} internacionales.</p>`,`<p><b>Próximo cambio de puertas:</b> ${Oe?`${t.hhmm(Oe.t)} · ${[Oe.abre.length?"abrir "+Oe.abre.join(", "):"",Oe.cierra.length?"cerrar "+Oe.cierra.join(", "):""].filter(Boolean).join(" · ")} <button type="button" class="btn suave v3ir" data-t="${Oe.t}">Ver ese momento</button>`:"no hay más cambios en el día."}</p>`,c.R.length?`<details class="v3cs"><summary><b>Procesos de esterilización del día: ${c.R.length}</b></summary><ul>${c.R.map((bt,R)=>`<li><button type="button" class="btn suave v3rv" data-r="${R}">Ver</button><span><b>${t.hhmm(bt.t0)} · ${n(bt.de)} → ${n(bt.pasa)}</b> ${bt.nodos?"Listo":"Lista"} a las ${t.hhmm(Math.ceil(bt.hasta))}${bt.tarde>.5?`, <b class="tar">${Math.ceil(bt.tarde)} min después de la hora de ingreso</b>`:`; el ingreso es a las ${t.hhmm(bt.t1)}`}</span></li>`).join("")}</ul></details>`:"<p>No hay cambios de sala entre nacional e internacional en estos vuelos.</p>"],me=e(".v3inf");me.children.length||(me.innerHTML="<div></div>".repeat(4)),ki.forEach((bt,R)=>{let $=me.children[R];if($._h!==bt){let ut=$.querySelector("details")?.open;$._h=bt,$.innerHTML=bt,ut&&($.querySelector("details").open=!0)}})}e(".v3f").onclick=j=>{let K=j.target.closest("button");K&&(K.dataset.i==="eq"?Kt():K.dataset.i[0]==="r"?ee(+K.dataset.i.slice(1)):Pt(+K.dataset.i))},e(".v3inf").onclick=j=>{let K=j.target.closest(".v3rv");if(K){p=c.R[+K.dataset.r].desde,t.ponT(p,!0),ee(+K.dataset.r),r.scrollIntoView({block:"center",behavior:"smooth"});return}let ht=j.target.closest(".v3ir");ht&&(p=+ht.dataset.t-.4,t.ponT(p,!0),m||le(!0),w=!0,et(!0))};let tt=new Na,rt=new Nt,pt=null;s.addEventListener("pointerdown",j=>{pt=[j.clientX,j.clientY,performance.now(),j.isPrimary]}),s.addEventListener("pointerup",j=>{if(!pt||!pt[3]||y||qt.on||Math.hypot(j.clientX-pt[0],j.clientY-pt[1])>7||performance.now()-pt[2]>500)return;let K=s.getBoundingClientRect();rt.set((j.clientX-K.left)/K.width*2-1,1-(j.clientY-K.top)/K.height*2);let ht=new it,gt=null;if(h.letras.visible)for(let ve in h.rot){let q=h.rot[ve];if(!q.visible||!Je[ve]||q.userData.tapa)continue;ht.copy(q.position).project(u);let ot=(ht.x-rt.x)*K.width/2+q.userData.dx,xt=(ht.y-rt.y)*K.height/2+q.userData.dy,At=Math.hypot(ot,xt);ht.z<1&&Math.abs(ot)<30&&Math.abs(xt)<20&&(!gt||At<gt.d)&&(gt={d:At,k:ve})}if(gt){St(gt.k);return}let Et=null,Gt=f.px;for(let ve=0;ve<f.n;ve++){ht.set(Gt[ve*3],Gt[ve*3+1]+1.1,Gt[ve*3+2]).project(u);let q=Math.hypot((ht.x-rt.x)*K.width/2,(ht.y-rt.y)*K.height/2);ht.z<1&&q<20&&(!Et||ht.z<Et.z-5e-4||q<Et.d&&ht.z<Et.z+5e-4)&&(Et={d:q,z:ht.z,q:f.quien[ve]})}if(Et&&Et.q>=1e7){Kt(Et.q-1e7);return}if(Et){Pt(Math.floor(Et.q/1e3),Et.q%1e3);return}tt.setFromCamera(rt,u);let Fe=Object.values(h.puertas).filter(ve=>ve.G.visible).map(ve=>ve.caja),Pe=tt.intersectObjects(Fe)[0];Pe&&Je[Pe.object.userData.puerta]&&St(Pe.object.userData.puerta)});function St(j){t.ciclar(j),H()&&!document.getElementById("aviso").hidden&&e(".v3full").click()}let H=()=>document.fullscreenElement===r||r.classList.contains("v3todo");e(".v3full").onclick=()=>{H()?(document.fullscreenElement&&document.exitFullscreen(),r.classList.remove("v3todo")):r.requestFullscreen?r.requestFullscreen().catch(()=>r.classList.add("v3todo")):r.classList.add("v3todo"),setTimeout(dt,60)},document.addEventListener("fullscreenchange",()=>setTimeout(dt,60));function dt(){let j=r.clientWidth,K=r.clientHeight;if(!j||!K||j===A&&K===b)return;let ht=vt();A=j,b=K,o.setSize(j,K,!1),u.aspect=j/K,u.updateProjectionMatrix(),w=!0,ht!==vt()&&["gen","planta"].includes(T)&&Tt(T,!1)}new ResizeObserver(dt).observe(r);let wt=!0;new IntersectionObserver(j=>{wt=j[0].isIntersecting,w=!0}).observe(r);let Ct=new it;function Bt(){let j=b/(2*Math.tan(u.fov*Math.PI/360)),K=[],ht=[],gt=Et=>Ke[Et]?0:Je[Et]||Re[Et]?1:Et[0]==="P"?2:Et[0]==="S"?3:4;for(let Et in h.rot){let Gt=h.rot[Et];Gt.visible&&(Ct.copy(Gt.position).project(u),!(Ct.z>1)&&K.push({k:Et,s:Gt,x:Ct.x*A/2,y:Ct.y*b/2,w:Gt.scale.x*j,h:Gt.scale.y*j,p:gt(Et),z:Ct.z}))}K.sort((Et,Gt)=>Et.p-Gt.p||Et.z-Gt.z);for(let Et of K){let{w:Gt,h:Fe}=Et,Pe=null;for(let[At,Vt]of[[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2]]){let It=At*(Gt*.75+4),ft=Vt*(Fe*.8+3),$t=Et.x+It,Lt=Et.y+ft;if(!ht.some(Wt=>Math.abs(Wt.x-$t)<(Wt.w+Gt)/2-1&&Math.abs(Wt.y-Lt)<(Wt.h+Fe)/2-1)){Pe=[It,ft,$t,Lt];break}}Et.s.userData.tapa=!Pe;let[ve,q,ot,xt]=Pe||[1e5,0,0,0];Et.s.userData.dx=ve,Et.s.userData.dy=q,Et.s.center.set(.5-ve/Gt,.5-q/Fe),Pe&&ht.push({x:ot,y:xt,w:Gt,h:Fe})}}let Ft=0;function ie(j){requestAnimationFrame(ie);let K=Math.min(.1,(j-k)/1e3);k=j,!(!I||!wt||document.hidden||!i.offsetParent)&&(Rt(K),m&&(K>.05?Ft++:Ft=Math.max(0,Ft-.5),Ft>40&&l>.8&&(l=Math.max(.8,l*.8),o.setPixelRatio(l),o.setSize(A,b,!1),Ft=0,l<1&&o.shadowMap.enabled&&(o.shadowMap.enabled=!1,h.sol.castShadow=!1))))}function Rt(j){let K=w;if(m){p+=j*x/60;let gt=t.rango();if(p>=gt[1]&&(p=gt[1],le(!1)),G==="est"&&m){let Et=c.eq.salta(p);Et===null?le(!1):Et>p&&(p=Et,O=-1,y&&(y.p=null))}K=!0}if(c.arma()&&(O=-1,K=!0),C){C.k=Math.min(1,C.k+j/.9);let gt=C.k*C.k*(3-2*C.k);u.position.lerpVectors(C.p0,C.p1,gt),d.target.lerpVectors(C.m0,C.m1,gt),u.lookAt(d.target),C.k>=1&&(C=null),K=!0}if(qt.on?qt.paso(j):y?be(j):C||d.update(),h.mueve(j*(m?Math.max(1,Math.min(6,x/4)):1))&&(K=!0),!K&&!w)return;w=!1;let ht=Math.floor(p/5)*5;ht!==O||m?(ht!==O&&t.ponT(p,!1),(ht!==O||performance.now()-(U.u||0)>250)&&(U.u=performance.now(),U())):U(),h.hora(p),S(),X(),V(),h.letras.visible&&(u.updateMatrixWorld(),Bt()),o.render(h.S,u),et()}return dt(),Mt(g,!0),Tt("gen",!1),u.position.copy(C.p1),d.target.copy(C.m1),C=null,f.listo=()=>{w=!0},requestAnimationFrame(ie),{sync(){let j=t.st().t;(Math.floor(j)!==Math.floor(p)&&!m||m&&Math.abs(j-p)>1)&&(p=j),w=!0,O=-1,et(!0)},tema(){nt(),w=!0,O=-1},modo(j){j!==G&&(c.arma(),G=j,ne(!0),e(".v3inf").hidden=j==="est",e(".v3ley").hidden=j==="est",j==="est"&&x>5&&_e(5),w=!0,O=-1,e(".v3f").innerHTML="",Mt(j==="est"?"todo":"real",!0),Tt("gen",!1),et(!0),dt())},proceso(j){c.arma();let K=c.R.findIndex(ht=>ht.id===j);K<0||(p=c.R[K].desde,t.ponT(p,!0),ee(K))},orden(){return c.arma(),c.eq},ver(j){I=j,!j&&m&&le(!1),w=!0,j&&setTimeout(dt,30)},play(){le(!m)},anda:()=>m,prueba:{AN:qt,EQ:N,PL:F,set trans(j){E=j,w=!0},set ojo(j){_=j,y&&(y.p=null),w=!0},SALA:Ce,api:t,PUESTO:Gr,F:c,E:h,G:f,cam:u,ctl:d,render:o,camara:Tt,ponVista:Mt,seguir:Pt,seguirEq:Kt,seguirRev:ee,paso:Rt,ponT(j){p=j,w=!0,O=-1},get t(){return p},o:yt}}}window.SG3D={crea:Yv};})();

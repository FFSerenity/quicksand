(()=>{globalThis.__PAINTED__=!0;var Wh=0,Ql=1,Xh=2;var ts=1,qh=2,Fs=3,Oi=0,Ie=1,on=2,es=0,Os=1,jl=2,tc=3,ec=4,Yh=5;var ns=100,$h=101,Zh=102,Jh=103,Kh=104,Qh=200,jh=201,tu=202,eu=203,nc=204,ic=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,ba=0,Ea=1,wa=2,Ts=3,Ta=4,Aa=5,Ra=6,Ca=7,ro=0,uu=1,du=2,ni=0,sc=1,rc=2,ac=3,Tr=4,oc=5,lc=6,cc=7;var hc=300,is=301,Bs=302,ao=303,oo=304,fi=1e3,Kn=1001,Pa=1002,be=1003,fu=1004;var Ar=1005;var ye=1006,lo=1007;var In=1008;var pn=1009,uc=1010,dc=1011,zs=1012,co=1013,Vn=1014,Ln=1015,Wn=1016,ho=1017,uo=1018,ss=1020,fc=35902,pc=35899,mc=1021,gc=1022,Xn=1023,pi=1026,xi=1027,fo=1028,po=1029,Bi=1030,mo=1031;var go=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,xo=35840,_o=35841,vo=35842,yo=35843,Mo=36196,So=37492,bo=37496,Eo=37488,wo=37489,Lr=37490,To=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Io=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Ho=36492,Go=36494,Vo=36495,Wo=36283,Xo=36284,Dr=36285,qo=36286;var sr=2300,Ia=2301,Ma=2302,Wl=2303,Xl=2400,ql=2401,Yl=2402;var pu=3200;var Nr=0,mu=1,_i="",Be="srgb",rr="srgb-linear",ar="linear",ne="srgb";var Sa=7680;var gu=519,xu=512,_u=513,vu=514,xc=515,yu=516,Mu=517,_c=518,vc=519,Su=35044,Ur=35048;var yc="300 es",Rn=2e3,As=2001;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){let i=or("canvas");return i.style.display="block",i}var dh={},Rs=null;function Mc(...i){let t="THREE."+i.shift();Rs?Rs("log",t,...i):console.log(t,...i)}function Eu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Lt(...i){i=Eu(i);let t="THREE."+i.shift();if(Rs)Rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=Eu(i);let t="THREE."+i.shift();if(Rs)Rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ir(...i){let t=i.join(" ");t in dh||(dh[t]=!0,Lt(...i))}function wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Tu={[ba]:ba,[wa]:Ra,[Ta]:Ta,[Ts]:Aa,[Ea]:Ea,[Ra]:wa,[Ca]:Ca,[Aa]:Ts},jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,La=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function Xd(i,t){return(i%t+t)%t}function Sl(i,t,e){return(1-e)*i+e*t}function Au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qd(i,t){if(t.constructor===Float32Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yd(i,t){if(t.constructor===Float32Array)return i;let e=Sc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ac=class Ac{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ac.prototype.isVector2=!0;var Nt=Ac,Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||c!==f||l!==d||h!==p){let x=c*f+l*d+h*p+u*_;x<0&&(f=-f,d=-d,p=-p,_=-_,x=-x);let m=1-o;if(x<.9995){let v=Math.acos(x),w=Math.sin(v);m=Math.sin(m*v)/w,o=Math.sin(o*v)/w,c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o}else{c=c*m+f*o,l=l*m+d*o,h=h*m+p*o,u=u*m+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rc=class Rc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rc.prototype.isVector3=!0;var U=Rc,bl=new U,fh=new Pe,Cc=class Cc{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],x=s[3],m=s[6],v=s[1],w=s[4],b=s[7],S=s[2],y=s[5],g=s[8];return r[0]=a*_+o*v+c*S,r[3]=a*x+o*w+c*y,r[6]=a*m+o*b+c*g,r[1]=l*_+h*v+u*S,r[4]=l*x+h*w+u*y,r[7]=l*m+h*b+u*g,r[2]=f*_+d*v+p*S,r[5]=f*x+d*w+p*y,r[8]=f*m+d*b+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(t,e)),this}rotate(t){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-t)),this}translate(t,e){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;var Bt=Cc,El=new Bt,ph=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ne&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ne&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:t,whitePoint:n,transfer:ar,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ne,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var Jt=$d();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{us===void 0&&(us=or("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zd=0,Cs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Jd=0,Tl=new U,rn=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=ye,a=In,o=Xn,c=pn,l=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Fr(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=hc;rn.DEFAULT_ANISOTROPY=1;var Pc=class Pc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],x=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(d+1)/2,S=(m+1)/2,y=(h+f)/4,g=(u+_)/4,M=(p+x)/4;return w>b&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=y/n,r=g/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pc.prototype.isVector4=!0;var me=Pc,Na=class extends jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lr=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var so=class so{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,x)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,p,_,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new so().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ds.setFromMatrixColumn(t,0).length(),r=1/ds.setFromMatrixColumn(t,1).length(),a=1/ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,_=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Qd)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ti.crossVectors(n,gn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ti.crossVectors(n,gn)),Ti.normalize(),Jr.crossVectors(gn,Ti),s[0]=Ti.x,s[4]=Jr.x,s[8]=gn.x,s[1]=Ti.y,s[5]=Jr.y,s[9]=gn.y,s[2]=Ti.z,s[6]=Jr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],x=n[10],m=n[14],v=n[3],w=n[7],b=n[11],S=n[15],y=s[0],g=s[4],M=s[8],P=s[12],A=s[1],D=s[5],z=s[9],V=s[13],R=s[2],F=s[6],I=s[10],L=s[14],G=s[3],B=s[7],H=s[11],Y=s[15];return r[0]=a*y+o*A+c*R+l*G,r[4]=a*g+o*D+c*F+l*B,r[8]=a*M+o*z+c*I+l*H,r[12]=a*P+o*V+c*L+l*Y,r[1]=h*y+u*A+f*R+d*G,r[5]=h*g+u*D+f*F+d*B,r[9]=h*M+u*z+f*I+d*H,r[13]=h*P+u*V+f*L+d*Y,r[2]=p*y+_*A+x*R+m*G,r[6]=p*g+_*D+x*F+m*B,r[10]=p*M+_*z+x*I+m*H,r[14]=p*P+_*V+x*L+m*Y,r[3]=v*y+w*A+b*R+S*G,r[7]=v*g+w*D+b*F+S*B,r[11]=v*M+w*z+b*I+S*H,r[15]=v*P+w*V+b*L+S*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],x=t[11],m=t[15],v=c*d-l*f,w=o*d-l*u,b=o*f-c*u,S=a*d-l*h,y=a*f-c*h,g=a*u-o*h;return e*(_*v-x*w+m*b)-n*(p*v-x*S+m*y)+s*(p*w-_*S+m*g)-r*(p*b-_*y+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],x=t[14],m=t[15],v=e*o-n*a,w=e*c-s*a,b=e*l-r*a,S=n*c-s*o,y=n*l-r*o,g=s*l-r*c,M=h*_-u*p,P=h*x-f*p,A=h*m-d*p,D=u*x-f*_,z=u*m-d*_,V=f*m-d*x,R=v*V-w*z+b*D+S*A-y*P+g*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(o*V-c*z+l*D)*F,t[1]=(s*z-n*V-r*D)*F,t[2]=(_*g-x*y+m*S)*F,t[3]=(f*y-u*g-d*S)*F,t[4]=(c*A-a*V-l*P)*F,t[5]=(e*V-s*A+r*P)*F,t[6]=(x*b-p*g-m*w)*F,t[7]=(h*g-f*b+d*w)*F,t[8]=(a*z-o*A+l*M)*F,t[9]=(n*A-e*z-r*M)*F,t[10]=(p*y-_*b+m*v)*F,t[11]=(u*b-h*y-d*v)*F,t[12]=(o*P-a*D-c*M)*F,t[13]=(e*D-n*P+s*M)*F,t[14]=(_*w-p*S-x*v)*F,t[15]=(h*S-u*w+f*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,_=a*h,x=a*u,m=o*u,v=c*l,w=c*h,b=c*u,S=n.x,y=n.y,g=n.z;return s[0]=(1-(_+m))*S,s[1]=(d+b)*S,s[2]=(p-w)*S,s[3]=0,s[4]=(d-b)*y,s[5]=(1-(f+m))*y,s[6]=(x+v)*y,s[7]=0,s[8]=(p+w)*g,s[9]=(x-v)*g,s[10]=(1-(f+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ds.set(s[0],s[1],s[2]).length(),o=ds.set(s[4],s[5],s[6]).length(),c=ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let l=1/a,h=1/o,u=1/c;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Rn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Rn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===As)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Rn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Rn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===As)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};so.prototype.isMatrix4=!0;var Ut=so,ds=new U,On=new Ut,Kd=new U(0,0,0),Qd=new U(1,1,1),Ti=new U,Jr=new U,gn=new U,gh=new Ut,xh=new Pe,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,_h=new U,fs=new Pe,oi=new Ut,Kr=new U,Js=new U,tf=new U,ef=new Pe,vh=new U(1,0,0),yh=new U(0,1,0),Mh=new U(0,0,1),Sh={type:"added"},nf={type:"removed"},ps={type:"childadded",child:null},Al={type:"childremoved",child:null},Te=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Cn,n=new Pe,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Bt}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return _h.copy(t).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Js,Kr,this.up):oi.lookAt(Kr,Js,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(oi),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),ps.child=t,this.dispatchEvent(ps),ps.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nf),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,ef,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Te.DEFAULT_UP=new U(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},sf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let x=e.getJointPose(_,n),m=this._getHandJoint(l,_);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function Rl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Xd(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=Ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Jt.workingToColorSpace(je.copy(this),t),Math.round(Xt(je.r*255,0,255))*65536+Math.round(Xt(je.g*255,0,255))*256+Math.round(Xt(je.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Be){Jt.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Qr);let n=Sl(Ai.h,Qr.h,e),s=Sl(Ai.s,Qr.s,e),r=Sl(Ai.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Ft;Ft.NAMES=Ru;var Ki=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Li=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new U,li=new U,Cl=new U,ci=new U,ms=new U,gs=new U,bh=new U,Pl=new U,Il=new U,Ll=new U,Dl=new me,Nl=new me,Ul=new me,Ii=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),li.subVectors(n,e),Cl.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(li),c=Bn.dot(Cl),l=li.dot(li),h=li.dot(Cl),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(a,ci.y),c.addScaledVector(o,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),li.subVectors(t,e),Bn.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Bn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,n),gs.subVectors(r,n),Pl.subVectors(t,n);let c=ms.dot(Pl),l=gs.dot(Pl);if(c<=0&&l<=0)return e.copy(n);Il.subVectors(t,s);let h=ms.dot(Il),u=gs.dot(Il);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ms,a);Ll.subVectors(t,r);let d=ms.dot(Ll),p=gs.dot(Ll);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(gs,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return bh.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(bh,o);let m=1/(x+_+f);return a=_*m,o=f*m,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),ta.subVectors(this.max,Ks),xs.subVectors(t.a,Ks),_s.subVectors(t.b,Ks),vs.subVectors(t.c,Ks),Ri.subVectors(_s,xs),Ci.subVectors(vs,_s),Yi.subVectors(xs,vs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Yi.y,Yi.x,0];return!Fl(e,xs,_s,vs,ta)||(e=[1,0,0,0,1,0,0,0,1],!Fl(e,xs,_s,vs,ta))?!1:(ea.crossVectors(Ri,Ci),e=[ea.x,ea.y,ea.z],Fl(e,xs,_s,vs,ta))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new U,new U,new U,new U,new U,new U,new U,new U],zn=new U,jr=new ti,xs=new U,_s=new U,vs=new U,Ri=new U,Ci=new U,Yi=new U,Ks=new U,ta=new U,ea=new U,$i=new U;function Fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=t.dot($i),l=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var we=new U,na=new Nt,rf=0,Ye=class extends jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Su,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?Sc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.array)}};var hr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ur=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Et=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},af=new ti,Qs=new U,Ol=new U,ei=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):af.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Ol)),this.expandByPoint(Qs.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},of=0,An=new Ut,Bl=new Te,ys=new U,xn=new ti,js=new ti,Oe=new U,ie=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?ur:hr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(xn.min,js.min),xn.expandByPoint(Oe),Oe.addVectors(xn.max,js.max),xn.expandByPoint(Oe)):(xn.expandByPoint(js.min),xn.expandByPoint(js.max))}xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Oe.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(t,l),Oe.add(ys)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,c[P]=new U;let h=new U,u=new U,f=new U,d=new Nt,p=new Nt,_=new Nt,x=new U,m=new U;function v(P,A,D){l[P]=l[A]=l[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(z),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(z),o[P].add(x),o[A].add(x),o[D].add(x),c[P].add(m),c[A].add(m),c[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,A=w.length;P<A;++P){let D=w[P],z=D.start,V=D.count;for(let R=z,F=z+V;R<F;R+=3)v(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let b=new U,S=new U,y=new U,g=new U;function M(P){y.fromBufferAttribute(s,P),g.copy(y);let A=o[P];b.copy(A),b.sub(y.multiplyScalar(y.dot(A))).normalize(),S.crossVectors(g,A);let z=S.dot(c[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,z)}for(let P=0,A=n.count;P<A;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,x=c.length;_<x;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ye(f,h,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zl=new U,lf=new U,cf=new Bt,kn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zl.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cf.getNormalMatrix(t),s=this.coplanarPoint(zl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hf=0,Hn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Os,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sa,this.stencilZFail=Sa,this.stencilZPass=Sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ui=new U,kl=new U,ia=new U,sa=new U,Is=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kl.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(kl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=sa.dot(this.direction),c=-sa.dot(ia),l=sa.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kl).addScaledVector(ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,x=e.z-a.z,m=n.x-a.x,v=n.y-a.y,w=n.z-a.z,b=Math.abs(c),S=Math.abs(l),y=Math.abs(h),g,M,P,A,D,z,V,R,F,I,L,G;if(b>=S&&b>=y?(P=c,z=u,F=p,G=m,c>=0?(g=l,M=h,A=f,D=d,V=_,R=x,I=v,L=w):(g=h,M=l,A=d,D=f,V=x,R=_,I=w,L=v)):S>=y?(P=l,z=f,F=_,G=v,l>=0?(g=h,M=c,A=d,D=u,V=x,R=p,I=w,L=m):(g=c,M=h,A=u,D=d,V=p,R=x,I=m,L=w)):(P=h,z=d,F=x,G=w,h>=0?(g=c,M=l,A=u,D=f,V=p,R=_,I=m,L=v):(g=l,M=c,A=f,D=u,V=_,R=p,I=v,L=m)),P===0)return null;let B=g/P,H=M/P,Y=1/P,et=A-B*z,gt=D-H*z,$=V-B*F,nt=R-H*F,rt=I-B*G,yt=L-H*G,at=rt*nt-yt*$,Ct=et*yt-gt*rt,ce=$*gt-nt*et;if(s){if(at<0||Ct<0||ce<0)return null}else if((at<0||Ct<0||ce<0)&&(at>0||Ct>0||ce>0))return null;let Pt=at+Ct+ce;if(Pt===0)return null;let Qt=Y*(at*z+Ct*F+ce*G);return(Pt>0?Qt<0:Qt>0)?null:this.at(Qt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vn=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eh=new Ut,Zi=new Is,ra=new ei,wh=new U,aa=new U,oa=new U,la=new U,Hl=new U,ca=new U,Th=new U,ha=new U,Kt=class extends Te{constructor(t=new ie,e=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Hl.fromBufferAttribute(u,t),a?ca.addScaledVector(Hl,h):ca.addScaledVector(Hl.sub(e),h))}e.add(ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),Zi.copy(t.ray).recast(t.near),!(ra.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ra,wh)===null||Zi.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(Eh.copy(r).invert(),Zi.copy(t.ray).applyMatrix4(Eh),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let x=f[p],m=a[x.materialIndex],v=Math.max(x.start,d.start),w=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let b=v,S=w;b<S;b+=3){let y=o.getX(b),g=o.getX(b+1),M=o.getX(b+2);s=ua(this,m,t,n,l,h,u,y,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){let v=o.getX(x),w=o.getX(x+1),b=o.getX(x+2);s=ua(this,a,t,n,l,h,u,v,w,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){let x=f[p],m=a[x.materialIndex],v=Math.max(x.start,d.start),w=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let b=v,S=w;b<S;b+=3){let y=b,g=b+1,M=b+2;s=ua(this,m,t,n,l,h,u,y,g,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let x=p,m=_;x<m;x+=3){let v=x,w=x+1,b=x+2;s=ua(this,a,t,n,l,h,u,v,w,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function uf(i,t,e,n,s,r,a,o){let c;if(t.side===Ie?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Oi,o),c===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ha);return l<e.near||l>e.far?null:{distance:l,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,aa),i.getVertexPosition(c,oa),i.getVertexPosition(l,la);let h=uf(i,t,e,n,aa,oa,la,Th);if(h){let u=new U;Ii.getBarycoord(Th,aa,oa,la,u),s&&(h.uv=Ii.getInterpolatedAttribute(s,o,c,l,u,new Nt)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,c,l,u,new Nt)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new U,materialIndex:0};Ii.getNormal(aa,oa,la,f.normal),h.face=f,h.barycoord=u}return h}var un=class extends rn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=be,h=be,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new Ut,Ah=new Ut,da=[],Rh=new ti,df=new Ut,tr=new Kt,er=new ei,dn=class extends Kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),Rh.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Rh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),er.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),Ah.multiplyMatrices(n,Ms),tr.matrixWorld=Ah,tr.raycast(t,da);for(let a=0,o=da.length;a<o;a++){let c=da[a];c.instanceId=r,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new un(new Float32Array(s*this.count),s,this.count,fo,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ji=new ei,ff=new Nt(.5,.5),fa=new U,Di=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Rn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],x=r[10],m=r[11],v=r[12],w=r[13],b=r[14],S=r[15];if(s[0].setComponents(l-a,d-h,m-p,S-v).normalize(),s[1].setComponents(l+a,d+h,m+p,S+v).normalize(),s[2].setComponents(l+o,d+u,m+_,S+w).normalize(),s[3].setComponents(l-o,d-u,m-_,S-w).normalize(),n)s[4].setComponents(c,f,x,b).normalize(),s[5].setComponents(l-c,d-f,m-x,S-b).normalize();else if(s[4].setComponents(l-c,d-f,m-x,S-b).normalize(),e===Rn)s[5].setComponents(l+c,d+f,m+x,S+b).normalize();else if(e===As)s[5].setComponents(c,f,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=ff.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fa.x=s.normal.x>0?t.max.x:t.min.x,fa.y=s.normal.y>0?t.max.y:t.min.y,fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ch=new Ut,Fa=class i{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ch.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Ch,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ls=class extends Hn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oa=new U,Ba=new U,Ph=new Ut,nr=new Is,pa=new ei,Gl=new U,Ih=new U,za=class extends Te{constructor(t=new ie,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oa.fromBufferAttribute(e,s-1),Ba.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oa.distanceTo(Ba);t.setAttribute("lineDistance",new Et(n,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Ph.copy(s).invert(),nr.copy(t.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,x=p-1;_<x;_+=l){let m=h.getX(_),v=h.getX(_+1),w=ma(this,t,nr,c,m,v,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),x=h.getX(d),m=ma(this,t,nr,c,_,x,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let _=d,x=p-1;_<x;_+=l){let m=ma(this,t,nr,c,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=ma(this,t,nr,c,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ma(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Oa.fromBufferAttribute(o,s),Ba.fromBufferAttribute(o,r),e.distanceSqToSegment(Oa,Ba,Gl,Ih)>n)return;Gl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gl);if(!(l<t.near||l>t.far))return{distance:l,point:Ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lh=new U,Dh=new U,fr=class extends za{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lh.fromBufferAttribute(e,s),Dh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lh.distanceTo(Dh);t.setAttribute("lineDistance",new Et(n,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ka=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nh=new Ut,$l=new Is,ga=new ei,xa=new U,pr=class extends Te{constructor(t=new ie,e=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Nh.copy(s).invert(),$l.copy(t.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=f,_=d;p<_;p++){let x=l.getX(p);xa.fromBufferAttribute(u,x),Uh(xa,x,c,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,_=d;p<_;p++)xa.fromBufferAttribute(u,p),Uh(xa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uh(i,t,e,n,s,r,a){let o=$l.distanceSqToPoint(i);if(o<e){let c=new U;$l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var mr=class extends rn{constructor(t=[],e=is,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ds=class extends rn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends rn{constructor(t,e,n=Vn,s,r,a,o=be,c=be,l,h=pi,u=1){if(h!==pi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},gr=class extends mi{constructor(t,e=Vn,n=is,s,r,a=be,o=be,c,l=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},xr=class extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class i extends ie{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function p(_,x,m,v,w,b,S,y,g,M,P){let A=b/g,D=S/M,z=b/2,V=S/2,R=y/2,F=g+1,I=M+1,L=0,G=0,B=new U;for(let H=0;H<I;H++){let Y=H*D-V;for(let et=0;et<F;et++){let gt=et*A-z;B[_]=gt*v,B[x]=Y*w,B[m]=R,l.push(B.x,B.y,B.z),B[_]=0,B[x]=0,B[m]=y>0?1:-1,h.push(B.x,B.y,B.z),u.push(et/g),u.push(1-H/M),L+=1}}for(let H=0;H<M;H++)for(let Y=0;Y<g;Y++){let et=f+Y+F*H,gt=f+Y+F*(H+1),$=f+(Y+1)+F*(H+1),nt=f+(Y+1)+F*H;c.push(et,gt,nt),c.push(gt,$,nt),G+=6}o.addGroup(d,G,P),d+=G,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var gi=class i extends ie{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new U,h=new Nt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends ie{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],x=n/2,m=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(d,2));function v(){let b=new U,S=new U,y=0,g=(e-t)/n;for(let M=0;M<=r;M++){let P=[],A=M/r,D=A*(e-t)+t;for(let z=0;z<=s;z++){let V=z/s,R=V*c+o,F=Math.sin(R),I=Math.cos(R);S.x=D*F,S.y=-A*n+x,S.z=D*I,u.push(S.x,S.y,S.z),b.set(F,g,I).normalize(),f.push(b.x,b.y,b.z),d.push(V,1-A),P.push(p++)}_.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let A=_[P][M],D=_[P+1][M],z=_[P+1][M+1],V=_[P][M+1];(t>0||P!==0)&&(h.push(A,D,V),y+=3),(e>0||P!==r-1)&&(h.push(D,z,V),y+=3)}l.addGroup(m,y,0),m+=y}function w(b){let S=p,y=new Nt,g=new U,M=0,P=b===!0?t:e,A=b===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,x*A,0),f.push(0,A,0),d.push(.5,.5),p++;let D=p;for(let z=0;z<=s;z++){let R=z/s*c+o,F=Math.cos(R),I=Math.sin(R);g.x=P*I,g.y=x*A,g.z=P*F,u.push(g.x,g.y,g.z),f.push(0,A,0),y.x=F*.5+.5,y.y=I*.5*A+.5,d.push(y.x,y.y),p++}for(let z=0;z<s;z++){let V=S+z,R=D+z;b===!0?h.push(R,R+1,V):h.push(R+1,R,V),M+=3}l.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_r=class i extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ha=class i extends ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Et(r,3)),this.setAttribute("normal",new Et(r.slice(),3)),this.setAttribute("uv",new Et(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new U,b=new U,S=new U;for(let y=0;y<e.length;y+=3)d(e[y+0],w),d(e[y+1],b),d(e[y+2],S),c(w,b,S,v)}function c(v,w,b,S){let y=S+1,g=[];for(let M=0;M<=y;M++){g[M]=[];let P=v.clone().lerp(b,M/y),A=w.clone().lerp(b,M/y),D=y-M;for(let z=0;z<=D;z++)z===0&&M===y?g[M][z]=P:g[M][z]=P.clone().lerp(A,z/D)}for(let M=0;M<y;M++)for(let P=0;P<2*(y-M)-1;P++){let A=Math.floor(P/2);P%2===0?(f(g[M][A+1]),f(g[M+1][A]),f(g[M][A])):(f(g[M][A+1]),f(g[M+1][A+1]),f(g[M+1][A]))}}function l(v){let w=new U;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(v),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let v=new U;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let b=x(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;a.push(b,1-S)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let w=a[v+0],b=a[v+2],S=a[v+4],y=Math.max(w,b,S),g=Math.min(w,b,S);y>.9&&g<.1&&(w<.2&&(a[v+0]+=1),b<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,w){let b=v*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function p(){let v=new U,w=new U,b=new U,S=new U,y=new Nt,g=new Nt,M=new Nt;for(let P=0,A=0;P<r.length;P+=9,A+=6){v.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),y.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),M.set(a[A+4],a[A+5]),S.copy(v).add(w).add(b).divideScalar(3);let D=x(S);_(y,A+0,v,D),_(g,A+2,w,D),_(M,A+4,b,D)}}function _(v,w,b,S){S<0&&v.x===1&&(a[w]=v.x-1),b.x===0&&b.z===0&&(a[w]=S/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ga=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Lt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Nt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new Ut;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Xt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Xt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Fh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}var vr=class extends Ga{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fh(o,c.x,l.x,h.x,u.x),Fh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}};var Qi=class i extends Ha{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ns=class i extends ie{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Xt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new U,f=new Nt,d=new U,p=new U,_=new U,x=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-x,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:x=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-x,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let v=0;v<=e;v++){let w=n+v*h*s,b=Math.sin(w),S=Math.cos(w);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*b,u.y=t[y].y,u.z=t[y].x*S,a.push(u.x,u.y,u.z),f.x=v/e,f.y=y/(t.length-1),o.push(f.x,f.y);let g=c[3*y+0]*b,M=c[3*y+1],P=c[3*y+0]*S;l.push(g,M,P)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let b=w+v*t.length,S=b,y=b+t.length,g=b+t.length+1,M=b+1;r.push(S,y,M),r.push(g,M,y)}this.setIndex(r),this.setAttribute("position",new Et(a,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ji=class i extends ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],_=[],x=[];for(let m=0;m<h;m++){let v=m*f-a;for(let w=0;w<l;w++){let b=w*u-r;p.push(b,-v,0),_.push(0,0,1),x.push(w/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let w=v+l*m,b=v+l*(m+1),S=v+1+l*(m+1),y=v+1+l*m;d.push(w,b,y),d.push(b,S,y)}this.setIndex(d),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gn=class i extends ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new U,f=new U,d=[],p=[],_=[],x=[];for(let m=0;m<=n;m++){let v=[],w=m/n,b=a+w*o,S=t*Math.cos(b),y=Math.sqrt(t*t-S*S),g=0;m===0&&a===0?g=.5/e:m===n&&c===Math.PI&&(g=-.5/e);for(let M=0;M<=e;M++){let P=M/e,A=s+P*r;u.x=-y*Math.cos(A),u.y=S,u.z=y*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),x.push(P+g,1-w),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=h[m][v+1],b=h[m][v],S=h[m+1][v],y=h[m+1][v+1];(m!==0||a>0)&&d.push(w,b,y),(m!==n-1||c<Math.PI)&&d.push(b,S,y)}this.setIndex(d),this.setAttribute("position",new Et(p,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Oh(s))s.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var Cu={clone:rs,merge:tn},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ze=class extends Hn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ro,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Yl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,c=2*n-e;break;case Yl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,x=_*p,m=-f*x+2*f*_-f*p,v=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*p+1,w=(-1-d)*x+(1.5+d)*_+.5*p,b=d*x-d*_;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+v*a[l+S]+w*a[c+S]+b*a[u+S];return r}},Ya=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},$a=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Za=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let x=0;x!==o;++x)r[x]=a[l+x]*_+a[c+x]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[l+p],x=a[c+p],m=d*f+p*2,v=u[m],w=u[m+1],b=t*f+p*2,S=h[b],y=h[b+1],g=_f(n,e,v,S,s);r[p]=Pu(g,_,w,y,x)}return r}};function Pu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function _f(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Pu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=xf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ia:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ma;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ot("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ot("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Wd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ot("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ia;var Ui=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=sr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Pe.slerpFlat(r,0,a,l-o,a,l,c);return r}},yr=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=sr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="vector";var to=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Iu=new to,eo=class{constructor(t){this.manager=t!==void 0?t:Iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sr=class extends Mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vl=new Ut,kh=new U,Hh=new U,no=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Vl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new U,ya=new Pe,Jn=new U,br=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,ya,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,Jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(va,ya,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,Gh=new Nt,Vh=new Nt,sn=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Vh),e.subVectors(Vh,Gh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Er=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zl=class extends no{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=-90,Es=1,Us=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(bs,Es,t,e);s.layers=this.layers,this.add(s);let r=new sn(bs,Es,t,e);r.layers=this.layers,this.add(r);let a=new sn(bs,Es,t,e);a.layers=this.layers,this.add(a);let o=new sn(bs,Es,t,e);o.layers=this.layers,this.add(o);let c=new sn(bs,Es,t,e);c.layers=this.layers,this.add(c);let l=new sn(bs,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},io=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ec="\\[\\]\\.:\\/",vf=new RegExp("["+Ec+"]","g"),wc="[^"+Ec+"]",yf="[^"+Ec.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",wc),Sf=/(WCOD+)?/.source.replace("WCOD",yf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),wf=new RegExp("^"+Mf+Sf+bf+Ef+"$"),Tf=["material","materials","bones","map"],Jl=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(t){let e=wf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Jl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bx=new Float32Array(1);var Ic=class Ic{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ic.prototype.isMatrix2=!0;var Kl=Ic;function Tc(i,t,e,n){let s=Af(n);switch(e){case mc:return i*t;case fo:return i*t/s.components*s.byteLength;case po:return i*t/s.components*s.byteLength;case Bi:return i*t*2/s.components*s.byteLength;case mo:return i*t*2/s.components*s.byteLength;case gc:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case go:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(t,8)/4;case xo:case vo:return Math.max(i,8)*Math.max(t,8)/2;case Mo:case So:case Eo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Lr:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dr:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Af(i){switch(i){case pn:case uc:return{byteLength:1,components:1};case zs:case dc:case Wn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case Vn:case co:case Ln:return{byteLength:4,components:1};case fc:case pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ju(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cf(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,If=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jf=`#define PI 3.141592653589793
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
} // validated`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Mp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ap=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,jm=`#define STANDARD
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
}`,t0=`#define STANDARD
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
}`,e0=`#define TOON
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
}`,n0=`#define TOON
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,a0=`uniform vec3 color;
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
}`,o0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Pf,alphahash_pars_fragment:If,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Hf,bsdfs:Gf,iridescence_fragment:Vf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:$f,color_fragment:Zf,color_pars_fragment:Jf,color_pars_vertex:Kf,color_vertex:Qf,common:jf,defaultnormal_vertex:tp,displacementmap_pars_vertex:ep,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:xp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Ep,lights_phong_pars_fragment:wp,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Pp,lightprobes_pars_fragment:Ip,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Gp,morphcolor_vertex:Vp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:$p,normal_pars_fragment:Zp,normal_pars_vertex:Jp,normal_vertex:Kp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:xm,skinnormal_vertex:_m,specularmap_fragment:vm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:bm,transmission_pars_fragment:Em,uv_pars_fragment:wm,uv_pars_vertex:Tm,uv_vertex:Am,worldpos_vertex:Rm,background_vert:Cm,background_frag:Pm,backgroundCube_vert:Im,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Nm,depth_vert:Um,depth_frag:Fm,distance_vert:Om,distance_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Vm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:$m,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:Qm,meshphysical_vert:jm,meshphysical_frag:t0,meshtoon_vert:e0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:a0,sprite_vert:o0,sprite_frag:l0},_t={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},si={basic:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:tn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:tn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:tn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:tn([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:tn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:tn([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:tn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:tn([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distance:{uniforms:tn([_t.common,_t.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distance_vert,fragmentShader:Wt.distance_frag},shadow:{uniforms:tn([_t.lights,_t.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};si.physical={uniforms:tn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Yo={r:0,b:0,g:0},c0=new Ut,td=new Bt;td.set(-1,0,0,0,1,0,0,0,1);function h0(i,t,e,n,s,r){let a=new Ft(0),o=s===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let b=v.backgroundBlurriness>0;w=t.get(w,b)}return w}function p(v){let w=!1,b=d(v);b===null?x(a,o):b&&b.isColor&&(x(b,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,w){let b=d(w);b&&b.isCubeTexture?(l===void 0&&(l=new Kt(new yn(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:rs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,y,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(td),l.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ne,(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Kt(new ji(2,2),new an({name:"BackgroundMaterial",uniforms:rs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(b.colorSpace)!==ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function x(v,w){v.getRGB(Yo,bc(i)),e.buffers.color.setClear(Yo.r,Yo.g,Yo.b,w,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,w=1){a.set(v),o=w,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,x(a,o)},render:p,addToRenderList:_,dispose:m}}function u0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(D,z,V,R,F){let I=!1,L=u(D,R,V,z);r!==L&&(r=L,l(r.object)),I=d(D,R,V,F),I&&p(D,R,V,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,b(D,z,V,R),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,z,V,R){let F=R.wireframe===!0,I=n[z.id];I===void 0&&(I={},n[z.id]=I);let L=D.isInstancedMesh===!0?D.id:0,G=I[L];G===void 0&&(G={},I[L]=G);let B=G[V.id];B===void 0&&(B={},G[V.id]=B);let H=B[F];return H===void 0&&(H=f(c()),B[F]=H),H}function f(D){let z=[],V=[],R=[];for(let F=0;F<e;F++)z[F]=0,V[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:V,attributeDivisors:R,object:D,attributes:{},index:null}}function d(D,z,V,R){let F=r.attributes,I=z.attributes,L=0,G=V.getAttributes();for(let B in G)if(G[B].location>=0){let Y=F[B],et=I[B];if(et===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),Y===void 0||Y.attribute!==et||et&&Y.data!==et.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function p(D,z,V,R){let F={},I=z.attributes,L=0,G=V.getAttributes();for(let B in G)if(G[B].location>=0){let Y=I[B];Y===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor));let et={};et.attribute=Y,Y&&Y.data&&(et.data=Y.data),F[B]=et,L++}r.attributes=F,r.attributesNum=L,r.index=R}function _(){let D=r.newAttributes;for(let z=0,V=D.length;z<V;z++)D[z]=0}function x(D){m(D,0)}function m(D,z){let V=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;V[D]=1,R[D]===0&&(i.enableVertexAttribArray(D),R[D]=1),F[D]!==z&&(i.vertexAttribDivisor(D,z),F[D]=z)}function v(){let D=r.newAttributes,z=r.enabledAttributes;for(let V=0,R=z.length;V<R;V++)z[V]!==D[V]&&(i.disableVertexAttribArray(V),z[V]=0)}function w(D,z,V,R,F,I,L){L===!0?i.vertexAttribIPointer(D,z,V,F,I):i.vertexAttribPointer(D,z,V,R,F,I)}function b(D,z,V,R){_();let F=R.attributes,I=V.getAttributes(),L=z.defaultAttributeValues;for(let G in I){let B=I[G];if(B.location>=0){let H=F[G];if(H===void 0&&(G==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),G==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),H!==void 0){let Y=H.normalized,et=H.itemSize,gt=t.get(H);if(gt===void 0)continue;let $=gt.buffer,nt=gt.type,rt=gt.bytesPerElement,yt=nt===i.INT||nt===i.UNSIGNED_INT||H.gpuType===co;if(H.isInterleavedBufferAttribute){let at=H.data,Ct=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ce=H.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Pt=0;Pt<B.locationSize;Pt++)m(B.location+Pt,at.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Pt=0;Pt<B.locationSize;Pt++)x(B.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pt=0;Pt<B.locationSize;Pt++)w(B.location+Pt,et/B.locationSize,nt,Y,Ct*rt,(ce+et/B.locationSize*Pt)*rt,yt)}else{if(H.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)m(B.location+at,H.meshPerAttribute);D.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let at=0;at<B.locationSize;at++)x(B.location+at);i.bindBuffer(i.ARRAY_BUFFER,$);for(let at=0;at<B.locationSize;at++)w(B.location+at,et/B.locationSize,nt,Y,et*rt,et/B.locationSize*at*rt,yt)}}else if(L!==void 0){let Y=L[G];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(B.location,Y);break;case 3:i.vertexAttrib3fv(B.location,Y);break;case 4:i.vertexAttrib4fv(B.location,Y);break;default:i.vertexAttrib1fv(B.location,Y)}}}}v()}function S(){P();for(let D in n){let z=n[D];for(let V in z){let R=z[V];for(let F in R){let I=R[F];for(let L in I)h(I[L].object),delete I[L];delete R[F]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let V in z){let R=z[V];for(let F in R){let I=R[F];for(let L in I)h(I[L].object),delete I[L];delete R[F]}}delete n[D.id]}function g(D){for(let z in n){let V=n[z];for(let R in V){let F=V[R];if(F[D.id]===void 0)continue;let I=F[D.id];for(let L in I)h(I[L].object),delete I[L];delete F[D.id]}}}function M(D){for(let z in n){let V=n[z],R=D.isInstancedMesh===!0?D.id:0,F=V[R];if(F!==void 0){for(let I in F){let L=F[I];for(let G in L)h(L[G].object),delete L[G];delete F[I]}delete V[R],Object.keys(V).length===0&&delete n[z]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function d0(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Xn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==pn&&g!==Ln&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:S,samples:y}}function p0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let v=r?0:n,w=v*4,b=m.clippingState||null;c.value=b,b=h(p,f,w,d);for(let S=0;S!==w;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,x=null;if(_!==0){if(x=c.value,p!==!0||x===null){let m=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let w=0,b=d;w!==_;++w,b+=4)a.copy(u[w]).applyMatrix4(v,o),a.normal.toArray(x,b),x[b+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}var zr=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new mr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yn(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:es});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=ye),new Us(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Lu=256,m0=3,g0=20,ed=256,nd=16,x0=3,_0=new U,v0=new Ft,vi=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Kt(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=_0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(v0));let x=new Us(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lu,Au(t))}_fromTexture(t,e){t.mapping===is||t.mapping===Bs?this._setSize(t.image.length===0?Lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Du(t,!1,!1),n=Math.log2(t)-m0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Du(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===is||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y0(),this._integrationMaterial=M0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-x0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=S0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Du(i,t,e){return new zr(i,{minFilter:In,generateMipmaps:t,type:Wn,colorSpace:rr,depthBuffer:e})}function kr(i,t,e){return new an({name:i,uniforms:t,vertexShader:Wt.cube_vert,fragmentShader:e,side:Ie,blending:es,depthTest:!1,depthWrite:!1})}function y0(){return kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ed}u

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
	`)}function M0(){return kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nd}},`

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
	`)}function S0(){return kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g0}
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
	`)}function Nu(){return kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uu(){return kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ao||d===oo)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new zr(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===ao||d===oo,_=d===is||d===Bs;if(p||_){let x=e.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new vi(i)),x=p?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),x.texture;if(x!==void 0)return x.texture;{let v=f.image;return p&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new vi(i)),x=p?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,e.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,d){return d===ao?f.mapping=is:d===oo&&(f.mapping=Bs),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function E0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function w0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let x in _)t.update(_[x],i.ARRAY_BUFFER)}function u(p){let _=p.index,x=p.attributes.position,m=0;if(x===void 0)return;let v=_!==null?_.array.length:x.array.length/3-1,w=x.count>=65535?ur:hr,b=new w(Math.ceil(v/3)*6,1),S=b.array;if(_!==null){let g=_.array;m=_.version;for(let M=0,P=0;M<v;M+=3){let A=g[M+0],D=g[M+1],z=g[M+2];S[P++]=A,S[P++]=D,S[P++]=D,S[P++]=z,S[P++]=z,S[P++]=A}}else{m=x.version;for(let g=0,M=0;g<v;g+=3){let P=g+0,A=g+1,D=g+2;S[M++]=P,S[M++]=A,S[M++]=A,S[M++]=D,S[M++]=D,S[M++]=P}}b.version=m;let y=r.get(p);y&&t.remove(y),r.set(p,b)}function f(p){let _=r.get(p);if(_){let x=p.index;x!==null&&_.version<x.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function T0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let x=0;x<d;x++)_+=f[x];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function A0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function R0(i,t,e){let n=new WeakMap,s=new me;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let P=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;d===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let b=o.attributes.position.count*w,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*S*4*u),g=new lr(y,b,S,u);g.type=Ln,g.needsUpdate=!0;let M=w*4;for(let A=0;A<u;A++){let D=x[A],z=m[A],V=v[A],R=b*S*4*A;for(let F=0;F<D.count;F++){let I=F*M;d===!0&&(s.fromBufferAttribute(D,F),y[R+I+0]=s.x,y[R+I+1]=s.y,y[R+I+2]=s.z,y[R+I+3]=0),p===!0&&(s.fromBufferAttribute(z,F),y[R+I+4]=s.x,y[R+I+5]=s.y,y[R+I+6]=s.z,y[R+I+7]=0),_===!0&&(s.fromBufferAttribute(V,F),y[R+I+8]=s.x,y[R+I+9]=s.y,y[R+I+10]=s.z,y[R+I+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new Nt(b,S)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function C0(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var P0={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[Tr]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function I0(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ie;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));let u=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Kt(h,u),d=new Er(-1,1,1,-1,0,1),p=null,_=null,x=!1,m,v=null,w=[],b=!1;this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),c!==null&&c.setSize(S,y);for(let g=0;g<w.length;g++){let M=w[g];M.setSize&&M.setSize(S,y)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let y=a.width,g=a.height;w.length>0&&o===null&&(o=new _n(y,g,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new _n(y,g,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new mi(y,g),r===!0&&(l.format=xi,l.type=ss)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<w.length;P++){let A=w[P];A.setSize&&A.setSize(y,g),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(S,y){if(x||S.toneMapping===ni&&w.length===0)return!1;if(v=y,y!==null){let g=y.width,M=y.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return b===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return b},this.end=function(S,y){S.toneMapping=m,x=!0;let g=a,M=o;for(let P=0;P<w.length;P++){let A=w[P];A.enabled!==!1&&(A.render(S,M,g,y),A.needsSwap!==!1&&(g=M,M=M===o?c:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},Jt.getTransfer(p)===ne&&(u.defines.SRGB_TRANSFER="");let P=P0[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=g.texture,S.setRenderTarget(v),S.render(f,d),v=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var id=new rn,sd=new mi(1,1),rd=new gr(1),ad=new lr,od=new Ua,ld=new mr,Fu=[],Ou=[],Bu=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=Ou[t];e===void 0&&(e=new Int32Array(t),Ou[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function U0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function F0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),De(e,n)}}function O0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),De(e,n)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Bu.set(n),i.uniformMatrix4fv(this.addr,!1,Bu),De(e,n)}}function z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Ko(i){return i.version===0&&(i.compareFunction=vc,i.needsUpdate=!0),i}function Y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(sd):r=id,e.setTexture2D(t||r,s)}function $0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||od,s)}function Z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(rd):r=ld,e.setTextureCube(t||r,s)}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ad,s)}function K0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return H0;case 35669:case 35673:return G0;case 5125:return V0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}function Q0(i,t){i.uniform1fv(this.addr,t)}function j0(i,t){let e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function tg(i,t){let e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function eg(i,t){let e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function ng(i,t){let e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ig(i,t){let e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sg(i,t){let e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function rg(i,t){i.uniform1iv(this.addr,t)}function ag(i,t){i.uniform2iv(this.addr,t)}function og(i,t){i.uniform3iv(this.addr,t)}function lg(i,t){i.uniform4iv(this.addr,t)}function cg(i,t){i.uniform1uiv(this.addr,t)}function hg(i,t){i.uniform2uiv(this.addr,t)}function ug(i,t){i.uniform3uiv(this.addr,t)}function dg(i,t){i.uniform4uiv(this.addr,t)}function fg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ko(sd):a=id;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function pg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||od,r[a])}function mg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ko(rd):a=ld;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gg(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ad,r[a])}function xg(i){switch(i){case 5126:return Q0;case 35664:return j0;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=K0(e.type)}},Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function _g(i,t,e){let n=i.name,s=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),a=Lc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hu(e,l===void 0?new Nc(o,i,t):new Uc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Fc(o),Hu(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);_g(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Gu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vg=37297,yg=0;function Mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vu=new Bt;function Sg(i){Jt._getMatrix(Vu,Jt.workingColorSpace,i);let t=`mat3( ${Vu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Mg(i.getShaderSource(t),o)}else return r}function bg(i,t){let e=Sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[Tr]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function wg(i,t){let e=Eg[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $o=new U;function Tg(){Jt.getLuminanceCoefficients($o);let i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Cg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Br(i){return i!==""}function Xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(Pg,Ig)}function Ig(i,t){let e=Wt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oc(e)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(Lg,Dg)}function Dg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ng={[ts]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Ng[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fg={[Bs]:"ENVMAP_MODE_REFRACTION"};function Og(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bg={[ro]:"ENVMAP_BLENDING_MULTIPLY",[uu]:"ENVMAP_BLENDING_MIX",[du]:"ENVMAP_BLENDING_ADD"};function zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bg[i.combine]||"ENVMAP_BLENDING_NONE"}function kg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ug(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Og(e),u=zg(e),f=Ag(e),d=Rg(r),p=s.createProgram(),_,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Br).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Br).join(`
`),x.length>0&&(x+=`
`)):(_=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),x=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ni?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=Oc(a),a=Xu(a,e),a=qu(a,e),o=Oc(o),o=Xu(o,e),o=qu(o,e),a=Yu(a),o=Yu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let v=m+_+a,w=m+x+o,b=Gu(s,s.VERTEX_SHADER,v),S=Gu(s,s.FRAGMENT_SHADER,w);s.attachShader(p,b),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(b)||"",V=s.getShaderInfoLog(S)||"",R=D.trim(),F=z.trim(),I=V.trim(),L=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,S);else{let B=Wu(s,b,"vertex"),H=Wu(s,S,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+B+`
`+H)}else R!==""?Lt("WebGLProgram: Program Info Log:",R):(F===""||I==="")&&(G=!1);G&&(A.diagnostics={runnable:L,programLog:R,vertexShader:{log:F,prefix:_},fragmentShader:{log:I,prefix:x}})}s.deleteShader(b),s.deleteShader(S),g=new ks(s,p),M=Cg(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let M;this.getAttributes=function(){return M===void 0&&y(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,vg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=S,this}var Hg=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=Hg++,this.code=t,this.usedTimes=0}};function Gg(i){return i===Bi||i===Lr||i===Dr}function Vg(i,t,e,n,s,r){let a=new cr,o=new Bc,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return c.add(g),g===0?"uv":`uv${g}`}function p(g,M,P,A,D,z){let V=A.fog,R=D.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,I=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,L=t.get(g.envMap||F,I),G=f[g.type],B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&Lt("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let H=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Y=H!==void 0?H.length:0,et=0;R.morphAttributes.position!==void 0&&(et=1),R.morphAttributes.normal!==void 0&&(et=2),R.morphAttributes.color!==void 0&&(et=3);let gt,$,nt,rt;if(G){let xt=si[G];gt=xt.vertexShader,$=xt.fragmentShader}else{gt=g.vertexShader,$=g.fragmentShader;let xt=o.getVertexShaderStage(g),se=o.getFragmentShaderStage(g);o.update(g,xt,se),nt=xt.id,rt=se.id}let yt=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Ct=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,Pt=!!g.map,Qt=!!g.matcap,ae=!!L,Yt=ae&&L.isPMREMTexture===!0,Xe=!!g.aoMap,Re=!!g.lightMap,hn=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,Zn=!!g.displacementMap,Ne=!!g.emissiveMap,bn=!!g.metalnessMap,En=!!g.roughnessMap,wn=g.anisotropy>0,k=g.clearcoat>0,Tn=g.diffuseRoughness>0,fe=g.dispersion>0,pe=g.retroreflectivity>0,mt=g.iridescence>0,Ce=g.sheen>0,Dt=g.transmission>0,zt=wn&&!!g.anisotropyMap,C=k&&!!g.clearcoatMap,E=k&&!!g.clearcoatNormalMap,X=k&&!!g.clearcoatRoughnessMap,it=Tn&&!!g.diffuseRoughnessMap,tt=mt&&!!g.iridescenceMap,lt=mt&&!!g.iridescenceThicknessMap,ft=Ce&&!!g.sheenColorMap,K=Ce&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ht=!!g.specularColorMap,N=!!g.specularIntensityMap,j=Dt&&!!g.transmissionMap,J=Dt&&!!g.thicknessMap,ut=!!g.gradientMap,ot=!!g.alphaMap,ct=g.alphaTest>0,At=!!g.alphaHash,Vt=!!g.extensions,st=ni;g.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(st=i.toneMapping);let It=Yt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Gt={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:gt,fragmentShader:$,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&D.instanceColor!==null,instancingMorph:Ct&&D.morphTexture!==null,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pt,matcap:Qt,envMap:ae,envMapMode:ae&&L.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?It.length-1:null,envMapSize:Yt?It[0].width:null,aoMap:Xe,lightMap:Re,bumpMap:hn,normalMap:_e,displacementMap:Zn,emissiveMap:Ne,normalMapObjectSpace:_e&&g.normalMapType===mu,normalMapTangentSpace:_e&&g.normalMapType===Nr,packedNormalMap:_e&&g.normalMapType===Nr&&Gg(g.normalMap.format),metalnessMap:bn,roughnessMap:En,anisotropy:wn,anisotropyMap:zt,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:Tn,diffuseRoughnessMap:it,dispersion:fe,retroreflection:pe,iridescence:mt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Ce,sheenColorMap:ft,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ht,specularIntensityMap:N,transmission:Dt,transmissionMap:j,thicknessMap:J,gradientMap:ut,opaque:g.transparent===!1&&g.blending===Os&&g.alphaToCoverage===!1,alphaMap:ot,alphaTest:ct,alphaHash:At,combine:g.combine,mapUv:Pt&&d(g.map.channel),aoMapUv:Xe&&d(g.aoMap.channel),lightMapUv:Re&&d(g.lightMap.channel),bumpMapUv:hn&&d(g.bumpMap.channel),normalMapUv:_e&&d(g.normalMap.channel),displacementMapUv:Zn&&d(g.displacementMap.channel),emissiveMapUv:Ne&&d(g.emissiveMap.channel),metalnessMapUv:bn&&d(g.metalnessMap.channel),roughnessMapUv:En&&d(g.roughnessMap.channel),anisotropyMapUv:zt&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:ht&&d(g.specularColorMap.channel),specularIntensityMapUv:N&&d(g.specularIntensityMap.channel),transmissionMapUv:j&&d(g.transmissionMap.channel),thicknessMapUv:J&&d(g.thicknessMap.channel),alphaMapUv:ot&&d(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(_e||wn),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!R.attributes.uv&&(Pt||ot),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:et,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Pt&&g.map.isVideoTexture===!0&&Jt.getTransfer(g.map.colorSpace)===ne,decodeVideoTextureEmissive:Ne&&g.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(g.emissiveMap.colorSpace)===ne,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===on,flipSided:g.side===Ie,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Vt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&g.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function _(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)M.push(P),M.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(x(M,g),m(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function x(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function m(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let M=f[g.type],P;if(M){let A=si[M];P=Cu.clone(A.uniforms)}else P=g.uniforms;return P}function w(g,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new kg(i,M,g,s),l.push(P),h.set(M,P)),P}function b(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:y}}function Wg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,_,x,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:x,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=x,v.group=m),t++,v}function c(f,d,p,_,x,m,v){v.reversedDepth===!0&&(x=-x);let w=o(f,d,p,_,x,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function l(f,d,p,_,x,m){let v=o(f,d,p,_,x,m);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||Xg),n.length>1&&n.sort(d||Zu),s.length>1&&s.sort(d||Zu)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ju,i.set(n,[a])):s>=r.length?(a=new Ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Yg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ft};break;case"SpotLight":e={position:new U,direction:new U,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Zg=0;function Jg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Kg(i){let t=new Yg,e=$g(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Ut,a=new Ut;function o(l){let h=0,u=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let d=0,p=0,_=0,x=0,m=0,v=0,w=0,b=0,S=0,y=0,g=0,M=0,P=0,A=0;l.sort(Jg);for(let z=0,V=l.length;z<V;z++){let R=l[z],F=R.color,I=R.intensity,L=R.distance,G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Bi?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*I,u+=F.g*I,f+=F.b*I;else if(R.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(R.sh.coefficients[B],I);A++}else if(R.isSunLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=G;let et=H.getViewportCount();for(let gt=0;gt<et;gt++)n.sunShadowMatrix[_+gt]=H.getMatrix(gt),n.sunShadowCascade[_+gt]=H._cascadeData[gt];_+=et,p++}n.sun[d]=B,d++}else if(R.isDirectionalLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.directionalShadow[x]=Y,n.directionalShadowMap[x]=G,n.directionalShadowMatrix[x]=R.shadow.matrix,S++}n.directional[x]=B,x++}else if(R.isSpotLight){let B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(F).multiplyScalar(I),B.distance=L,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,n.spot[v]=B;let H=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,H.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[v]=H.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=G,g++}v++}else if(R.isRectAreaLight){let B=t.get(R);B.color.copy(F).multiplyScalar(I),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),n.rectArea[w]=B,w++}else if(R.isPointLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let H=R.shadow,Y=e.get(R);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=B,m++}else if(R.isHemisphereLight){let B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(I),B.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[b]=B,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.sunLength!==d||D.directionalLength!==x||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==w||D.hemiLength!==b||D.numSunShadows!==p||D.numDirectionalShadows!==S||D.numPointShadows!==y||D.numSpotShadows!==g||D.numSpotMaps!==M||D.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=x,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,D.sunLength=d,D.directionalLength=x,D.pointLength=m,D.spotLength=v,D.rectAreaLength=w,D.hemiLength=b,D.numSunShadows=p,D.numDirectionalShadows=S,D.numPointShadows=y,D.numSpotShadows=g,D.numSpotMaps=M,D.numLightProbes=A,n.version=Zg++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,x=0,m=h.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let b=l[v];if(b.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),u++}else if(b.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(b.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Ku(i){let t=new Kg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Qg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ku(i),t.set(s,[o])):r>=a.length?(o=new Ku(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ex=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],nx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Qu=new Ut,Or=new U,Dc=new U;function ix(i,t,e){let n=new Di,s=new Nt,r=new Nt,a=new me,o=new Wa,c=new Xa,l={},h=e.maxTextureSize,u={[Oi]:Ie,[Ie]:Oi,[on]:on},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:jg,fragmentShader:tx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ts;let m=this.type;this.render=function(y,g,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===qh&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ts);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(es),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let V=m!==this.type;V&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=y.length;R<F;R++){let I=y[R],L=I.shadow;if(L===void 0){Lt("WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let G=L.getFrameExtents();s.multiply(G),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,L.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=B,L.map===null||V===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Fs){if(I.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new _n(s.x,s.y,{format:Bi,type:Wn,minFilter:ye,magFilter:ye,generateMipmaps:!1}),L.map.texture.name=I.name+".shadowMap",L.map.depthTexture=new mi(s.x,s.y,Ln),L.map.depthTexture.name=I.name+".shadowMapDepth",L.map.depthTexture.format=pi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=be,L.map.depthTexture.magFilter=be}else I.isPointLight?(L.map=new zr(s.x),L.map.depthTexture=new gr(s.x,Vn)):(L.map=new _n(s.x,s.y),L.map.depthTexture=new mi(s.x,s.y,Vn)),L.map.depthTexture.name=I.name+".shadowMap",L.map.depthTexture.format=pi,this.type===ts?(L.map.depthTexture.compareFunction=B?_c:xc,L.map.depthTexture.minFilter=ye,L.map.depthTexture.magFilter=ye):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=be,L.map.depthTexture.magFilter=be);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let H=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();I.isPointLight!==!0&&L.updateMatrices(I,M);let Y=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let et=0;et<H;et++){let gt=L.getCamera(et);if(I.isPointLight){let $=L.camera,nt=L.matrix,rt=I.distance||$.far;rt!==$.far&&($.far=rt,$.updateProjectionMatrix()),Or.setFromMatrixPosition(I.matrixWorld),$.position.copy(Or),Dc.copy($.position),Dc.add(ex[et]),$.up.copy(nx[et]),$.lookAt(Dc),$.updateMatrixWorld(),nt.makeTranslation(-Or.x,-Or.y,-Or.z),Qu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Qu,$.coordinateSystem,$.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,et),i.clear();else{et===0&&(i.setRenderTarget(L.map),i.clear());let $=L.getViewport(et);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a)}n=L.getFrustum(et),b(g,M,gt,I,Y,this.type)}L.isPointLightShadow!==!0&&this.type===Fs&&v(L,M),L.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(P,A,D)};function v(y,g){let M=t.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new _n(s.x,s.y,{format:Bi,type:Wn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,M,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,M,d,_,null)}function w(y,g,M,P){let A=null,D=M.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=A.uuid,V=g.uuid,R=l[z];R===void 0&&(R={},l[z]=R);let F=R[V];F===void 0&&(F=A.clone(),R[V]=F,g.addEventListener("dispose",S)),A=F}if(A.visible=g.visible,A.wireframe=g.wireframe,P===Fs?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:u[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let z=i.properties.get(A);z.light=M}return A}function b(y,g,M,P,A,D){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===Fs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,y.matrixWorld);let R=t.update(y),F=y.material;if(Array.isArray(F)){let I=R.groups;for(let L=0,G=I.length;L<G;L++){let B=I[L],H=F[B.materialIndex];if(H&&H.visible){let Y=w(y,H,P,D);y.onBeforeShadow(i,y,g,M,R,Y,B),i.renderBufferDirect(M,null,R,Y,y,B),y.onAfterShadow(i,y,g,M,R,Y,B)}}}else if(F.visible){let I=w(y,F,P,D);y.onBeforeShadow(i,y,g,M,R,I,null),i.renderBufferDirect(M,null,R,I,y,null),y.onAfterShadow(i,y,g,M,R,I,null)}}let V=y.children;for(let R=0,F=V.length;R<F;R++)b(V[R],g,M,P,A,D)}function S(y){y.target.removeEventListener("dispose",S);for(let M in l){let P=l[M],A=y.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function sx(i,t){function e(){let N=!1,j=new me,J=null,ut=new me(0,0,0,0);return{setMask:function(ot){J!==ot&&!N&&(i.colorMask(ot,ot,ot,ot),J=ot)},setLocked:function(ot){N=ot},setClear:function(ot,ct,At,Vt,st){st===!0&&(ot*=Vt,ct*=Vt,At*=Vt),j.set(ot,ct,At,Vt),ut.equals(j)===!1&&(i.clearColor(ot,ct,At,Vt),ut.copy(j))},reset:function(){N=!1,J=null,ut.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,J=null,ut=null,ot=null;return{setReversed:function(ct){if(j!==ct){let At=t.get("EXT_clip_control");ct?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),j=ct;let Vt=ot;ot=null,this.setClear(Vt)}},getReversed:function(){return j},setTest:function(ct){ct?at(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ct){J!==ct&&!N&&(i.depthMask(ct),J=ct)},setFunc:function(ct){if(j&&(ct=Tu[ct]),ut!==ct){switch(ct){case ba:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ra:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=ct}},setLocked:function(ct){N=ct},setClear:function(ct){ot!==ct&&(ot=ct,j&&(ct=1-ct),i.clearDepth(ct))},reset:function(){N=!1,J=null,ut=null,ot=null,j=!1}}}function s(){let N=!1,j=null,J=null,ut=null,ot=null,ct=null,At=null,Vt=null,st=null;return{setTest:function(It){N||(It?at(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(It){j!==It&&!N&&(i.stencilMask(It),j=It)},setFunc:function(It,Gt,xt){(J!==It||ut!==Gt||ot!==xt)&&(i.stencilFunc(It,Gt,xt),J=It,ut=Gt,ot=xt)},setOp:function(It,Gt,xt){(ct!==It||At!==Gt||Vt!==xt)&&(i.stencilOp(It,Gt,xt),ct=It,At=Gt,Vt=xt)},setLocked:function(It){N=It},setClear:function(It){st!==It&&(i.clearStencil(It),st=It)},reset:function(){N=!1,j=null,J=null,ut=null,ot=null,ct=null,At=null,Vt=null,st=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,x=!1,m=null,v=null,w=null,b=null,S=null,y=null,g=null,M=new Ft(0,0,0),P=0,A=!1,D=null,z=null,V=null,R=null,F=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),L=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),L=G>=2);let H=null,Y={},et=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),$=new me().fromArray(et),nt=new me().fromArray(gt);function rt(N,j,J,ut){let ot=new Uint8Array(4),ct=i.createTexture();i.bindTexture(N,ct),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<J;At++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(j+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return ct}let yt={};yt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Ts),hn(!1),_e(Ql),at(i.CULL_FACE),Xe(es);function at(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ct(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ce(N,j){return f[N]!==j?(i.bindFramebuffer(N,j),f[N]=j,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=j),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Pt(N,j){let J=p,ut=!1;if(N){J=d.get(j),J===void 0&&(J=[],d.set(j,J));let ot=N.textures;if(J.length!==ot.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,At=ot.length;ct<At;ct++)J[ct]=i.COLOR_ATTACHMENT0+ct;J.length=ot.length,ut=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,ut=!0);ut&&i.drawBuffers(J)}function Qt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let ae={[ns]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ae[Jh]=i.MIN,ae[Kh]=i.MAX;let Yt={[Qh]:i.ZERO,[jh]:i.ONE,[tu]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[eu]:i.ONE_MINUS_SRC_COLOR,[ic]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[ou]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(N,j,J,ut,ot,ct,At,Vt,st,It){if(N===es){x===!0&&(Ct(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),N!==Yh){if(N!==m||It!==A){if((v!==ns||S!==ns)&&(i.blendEquation(i.FUNC_ADD),v=ns,S=ns),It)switch(N){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",N);break}else switch(N){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",N);break}w=null,b=null,y=null,g=null,M.set(0,0,0),P=0,m=N,A=It}return}ot=ot||j,ct=ct||J,At=At||ut,(j!==v||ot!==S)&&(i.blendEquationSeparate(ae[j],ae[ot]),v=j,S=ot),(J!==w||ut!==b||ct!==y||At!==g)&&(i.blendFuncSeparate(Yt[J],Yt[ut],Yt[ct],Yt[At]),w=J,b=ut,y=ct,g=At),(Vt.equals(M)===!1||st!==P)&&(i.blendColor(Vt.r,Vt.g,Vt.b,st),M.copy(Vt),P=st),m=N,A=!1}function Re(N,j){N.side===on?Ct(i.CULL_FACE):at(i.CULL_FACE);let J=N.side===Ie;j&&(J=!J),hn(J),N.blending===Os&&N.transparent===!1?Xe(es):Xe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ut=N.stencilWrite;o.setTest(ut),ut&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ne(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function hn(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function _e(N){N!==Wh?(at(i.CULL_FACE),N!==z&&(N===Ql?i.cullFace(i.BACK):N===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),z=N}function Zn(N){N!==V&&(L&&i.lineWidth(N),V=N)}function Ne(N,j,J){N?(at(i.POLYGON_OFFSET_FILL),(R!==j||F!==J)&&(R=j,F=J,a.getReversed()&&(j=-j,J=-J),i.polygonOffset(j,J))):Ct(i.POLYGON_OFFSET_FILL)}function bn(N){N?at(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function En(N){N===void 0&&(N=i.TEXTURE0+I-1),H!==N&&(i.activeTexture(N),H=N)}function wn(N,j,J){J===void 0&&(H===null?J=i.TEXTURE0+I-1:J=H);let ut=Y[J];ut===void 0&&(ut={type:void 0,texture:void 0},Y[J]=ut),(ut.type!==N||ut.texture!==j)&&(H!==J&&(i.activeTexture(J),H=J),i.bindTexture(N,j||yt[N]),ut.type=N,ut.texture=j)}function k(){let N=Y[H];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tn(){try{i.compressedTexImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function pe(){try{i.texSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function mt(){try{i.texSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function zt(){try{i.texStorage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function E(){try{i.texImage2D(...arguments)}catch(N){Ot("WebGLState:",N)}}function X(){try{i.texImage3D(...arguments)}catch(N){Ot("WebGLState:",N)}}function it(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function tt(N,j){u[N]!==j&&(i.pixelStorei(N,j),u[N]=j)}function lt(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function ft(N){nt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),nt.copy(N))}function K(N,j){let J=l.get(j);J===void 0&&(J=new WeakMap,l.set(j,J));let ut=J.get(N);ut===void 0&&(ut=i.getUniformBlockIndex(j,N.name),i.uniformBlockBinding(j,ut,ut),J.set(N,ut))}function Q(N,j,J){let ot=l.get(j).get(N);c[ot]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ot,J),c[ot]=J)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,Y={},f={},c={},d=new WeakMap,p=[],_=null,x=!1,m=null,v=null,w=null,b=null,S=null,y=null,g=null,M=new Ft(0,0,0),P=0,A=!1,D=null,z=null,V=null,R=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ct,bindFramebuffer:ce,drawBuffers:Pt,useProgram:Qt,setBlending:Xe,setMaterial:Re,setFlipSided:hn,setCullFace:_e,setLineWidth:Zn,setPolygonOffset:Ne,setScissorTest:bn,activeTexture:En,bindTexture:wn,unbindTexture:k,compressedTexImage2D:Tn,compressedTexImage3D:fe,texImage2D:E,texImage3D:X,pixelStorei:tt,getParameter:it,updateUBOMapping:K,uniformBlockBinding:Q,texStorage2D:zt,texStorage3D:C,texSubImage2D:pe,texSubImage3D:mt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Dt,scissor:lt,viewport:ft,reset:ht}}function rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return x?new OffscreenCanvas(C,E):or("canvas")}function v(C,E,X){let it=1,tt=zt(C);if((tt.width>X||tt.height>X)&&(it=X/Math.max(tt.width,tt.height)),it<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(it*tt.width),ft=Math.floor(it*tt.height);f===void 0&&(f=m(lt,ft));let K=E?m(lt,ft):f;return K.width=lt,K.height=ft,K.getContext("2d").drawImage(C,0,0,lt,ft),Lt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+ft+")."),K}else return"data"in C&&Lt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function w(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,X,it,tt,lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;it&&(ft=t.get("EXT_texture_norm16"),ft||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(X===i.FLOAT&&(K=i.R32F),X===i.HALF_FLOAT&&(K=i.R16F),X===i.UNSIGNED_BYTE&&(K=i.R8),X===i.UNSIGNED_SHORT&&ft&&(K=ft.R16_EXT),X===i.SHORT&&ft&&(K=ft.R16_SNORM_EXT)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.R8UI),X===i.UNSIGNED_SHORT&&(K=i.R16UI),X===i.UNSIGNED_INT&&(K=i.R32UI),X===i.BYTE&&(K=i.R8I),X===i.SHORT&&(K=i.R16I),X===i.INT&&(K=i.R32I)),E===i.RG&&(X===i.FLOAT&&(K=i.RG32F),X===i.HALF_FLOAT&&(K=i.RG16F),X===i.UNSIGNED_BYTE&&(K=i.RG8),X===i.UNSIGNED_SHORT&&ft&&(K=ft.RG16_EXT),X===i.SHORT&&ft&&(K=ft.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RG8UI),X===i.UNSIGNED_SHORT&&(K=i.RG16UI),X===i.UNSIGNED_INT&&(K=i.RG32UI),X===i.BYTE&&(K=i.RG8I),X===i.SHORT&&(K=i.RG16I),X===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGB8UI),X===i.UNSIGNED_SHORT&&(K=i.RGB16UI),X===i.UNSIGNED_INT&&(K=i.RGB32UI),X===i.BYTE&&(K=i.RGB8I),X===i.SHORT&&(K=i.RGB16I),X===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),X===i.UNSIGNED_INT&&(K=i.RGBA32UI),X===i.BYTE&&(K=i.RGBA8I),X===i.SHORT&&(K=i.RGBA16I),X===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_SHORT&&ft&&(K=ft.RGB16_EXT),X===i.SHORT&&ft&&(K=ft.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let Q=lt?ar:Jt.getTransfer(tt);X===i.FLOAT&&(K=i.RGBA32F),X===i.HALF_FLOAT&&(K=i.RGBA16F),X===i.UNSIGNED_BYTE&&(K=Q===ne?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ft&&(K=ft.RGBA16_EXT),X===i.SHORT&&ft&&(K=ft.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(C,E){let X;return C?E===null||E===Vn||E===ss?X=i.DEPTH24_STENCIL8:E===Ln?X=i.DEPTH32F_STENCIL8:E===zs&&(X=i.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Vn||E===ss?X=i.DEPTH_COMPONENT24:E===Ln?X=i.DEPTH_COMPONENT32F:E===zs&&(X=i.DEPTH_COMPONENT16),X}function M(C,E){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==be&&C.minFilter!==ye?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function P(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),_.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function D(C){V(C.target)}function z(C){R(C.target)}function V(C){C.removeEventListener("dispose",D),A(C),I(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function R(C){C.removeEventListener("dispose",z),A(C),G(C)}function F(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?R(E):V(E))}p.clear(),u.clear()}function I(C){let E=n.get(C);if(E.__webglInit===void 0)return;let X=C.source,it=d.get(X);if(it){let tt=it[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&L(C),Object.keys(it).length===0&&d.delete(X)}n.remove(C)}function L(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let X=C.source,it=d.get(X);delete it[E.__cacheKey],a.memory.textures--}function G(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&V(X),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let lt=0;lt<E.__webglFramebuffer[tt].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let it=C.textures;for(let tt=0,lt=it.length;tt<lt;tt++){let ft=n.get(it[tt]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(it[tt])}n.remove(C)}let B=0;function H(){B=0}function Y(){return B}function et(C){B=C}function gt(){let C=B;return C>=s.maxTextures&&Lt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function $(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function nt(C,E){let X=n.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let it=C.image;if(it===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(X,C,E);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function rt(C,E){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Re(X,C,E);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function yt(C,E){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){Re(X,C,E);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function at(C,E){let X=n.get(C);if(C.version>0&&X.__version!==C.version){hn(X,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let Ct={[fi]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Pa]:i.MIRRORED_REPEAT},ce={[be]:i.NEAREST,[fu]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Pt={[xu]:i.NEVER,[vc]:i.ALWAYS,[_u]:i.LESS,[xc]:i.LEQUAL,[vu]:i.EQUAL,[_c]:i.GEQUAL,[yu]:i.GREATER,[Mu]:i.NOTEQUAL};function Qt(C,E){if(E.type===Ln&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ye||E.magFilter===lo||E.magFilter===Ar||E.magFilter===In||E.minFilter===ye||E.minFilter===lo||E.minFilter===Ar||E.minFilter===In)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ct[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ct[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ct[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ce[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ce[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===be||E.minFilter!==Ar&&E.minFilter!==In||E.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ae(C,E){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",D),P(E));let it=E.source,tt=d.get(it);tt===void 0&&(tt={},d.set(it,tt));let lt=$(E);if(lt!==C.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),tt[lt].usedTimes++;let ft=tt[C.__cacheKey];ft!==void 0&&(tt[C.__cacheKey].usedTimes--,ft.usedTimes===0&&L(E)),C.__cacheKey=lt,C.__webglTexture=tt[lt].texture}return X}function Yt(C,E,X){return Math.floor(Math.floor(C/X)/E)}function Xe(C,E,X,it){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,it,E.data);else{lt.sort((N,j)=>N.start-j.start);let ft=0;for(let N=1;N<lt.length;N++){let j=lt[ft],J=lt[N],ut=j.start+j.count,ot=Yt(J.start,E.width,4),ct=Yt(j.start,E.width,4);J.start<=ut+1&&ot===ct&&Yt(J.start+J.count-1,E.width,4)===ot?j.count=Math.max(j.count,J.start+J.count-j.start):(++ft,lt[ft]=J)}lt.length=ft+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let N=0,j=lt.length;N<j;N++){let J=lt[N],ut=Math.floor(J.start/4),ot=Math.ceil(J.count/4),ct=ut%E.width,At=Math.floor(ut/E.width),Vt=ot,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,ct,At,Vt,st,X,it,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Re(C,E,X){let it=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=i.TEXTURE_3D);let tt=ae(C,E),lt=E.source;e.bindTexture(it,C.__webglTexture,i.TEXTURE0+X);let ft=n.get(lt);if(lt.version!==ft.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let st=Jt.getPrimaries(Jt.workingColorSpace),It=E.colorSpace===_i?null:Jt.getPrimaries(E.colorSpace),Gt=E.colorSpace===_i||st===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=v(E.image,!1,s.maxTextureSize);Q=Dt(E,Q);let ht=r.convert(E.format,E.colorSpace),N=r.convert(E.type),j=y(E.internalFormat,ht,N,E.normalized,E.colorSpace,E.isVideoTexture);Qt(it,E);let J,ut=E.mipmaps,ot=E.isVideoTexture!==!0,ct=ft.__version===void 0||tt===!0,At=lt.dataReady,Vt=M(E,Q);if(E.isDepthTexture)j=g(E.format===xi,E.type),ct&&(ot?e.texStorage2D(i.TEXTURE_2D,1,j,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,j,Q.width,Q.height,0,ht,N,null));else if(E.isDataTexture)if(ut.length>0){ot&&ct&&e.texStorage2D(i.TEXTURE_2D,Vt,j,ut[0].width,ut[0].height);for(let st=0,It=ut.length;st<It;st++)J=ut[st],ot?At&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,ht,N,J.data):e.texImage2D(i.TEXTURE_2D,st,j,J.width,J.height,0,ht,N,J.data);E.generateMipmaps=!1}else ot?(ct&&e.texStorage2D(i.TEXTURE_2D,Vt,j,Q.width,Q.height),At&&Xe(E,Q,ht,N)):e.texImage2D(i.TEXTURE_2D,0,j,Q.width,Q.height,0,ht,N,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,j,ut[0].width,ut[0].height,Q.depth);for(let st=0,It=ut.length;st<It;st++)if(J=ut[st],E.format!==Xn)if(ht!==null)if(ot){if(At)if(E.layerUpdates.size>0){let Gt=Tc(J.width,J.height,E.format,E.type);for(let xt of E.layerUpdates){let se=J.data.subarray(xt*Gt/J.data.BYTES_PER_ELEMENT,(xt+1)*Gt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,xt,J.width,J.height,1,ht,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,ht,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,j,J.width,J.height,Q.depth,0,J.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,J.width,J.height,Q.depth,ht,N,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,j,J.width,J.height,Q.depth,0,ht,N,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&ct&&e.texStorage2D(i.TEXTURE_2D,Vt,j,ut[0].width,ut[0].height);for(let st=0,It=ut.length;st<It;st++)J=ut[st],E.format!==Xn?ht!==null?ot?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,ht,J.data):e.compressedTexImage2D(i.TEXTURE_2D,st,j,J.width,J.height,0,J.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?At&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,J.width,J.height,ht,N,J.data):e.texImage2D(i.TEXTURE_2D,st,j,J.width,J.height,0,ht,N,J.data)}else if(E.isDataArrayTexture)if(ot){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,j,Q.width,Q.height,Q.depth),At)if(E.layerUpdates.size>0){let st=Tc(Q.width,Q.height,E.format,E.type);for(let It of E.layerUpdates){let Gt=Q.data.subarray(It*st/Q.data.BYTES_PER_ELEMENT,(It+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,ht,N,Gt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ht,N,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,ht,N,Q.data);else if(E.isData3DTexture)ot?(ct&&e.texStorage3D(i.TEXTURE_3D,Vt,j,Q.width,Q.height,Q.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ht,N,Q.data)):e.texImage3D(i.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,ht,N,Q.data);else if(E.isFramebufferTexture){if(ct)if(ot)e.texStorage2D(i.TEXTURE_2D,Vt,j,Q.width,Q.height);else{let st=Q.width,It=Q.height;for(let Gt=0;Gt<Vt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,j,st,It,0,ht,N,null),st>>=1,It>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Q.parentNode!==st){st.appendChild(Q),u.add(E),st.onpaint=It=>{let Gt=It.changedElements;for(let xt of u)Gt.includes(xt.image)&&(xt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let Gt=i.RGBA,xt=i.RGBA,se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Gt,xt,se,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ct){let st=zt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Vt,j,st.width,st.height)}for(let st=0,It=ut.length;st<It;st++)J=ut[st],ot?At&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,N,J):e.texImage2D(i.TEXTURE_2D,st,j,ht,N,J);E.generateMipmaps=!1}else if(ot){if(ct){let st=zt(Q);e.texStorage2D(i.TEXTURE_2D,Vt,j,st.width,st.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,N,Q)}else e.texImage2D(i.TEXTURE_2D,0,j,ht,N,Q);w(E)&&E.mipmapsAutoUpdate===!0&&b(it),ft.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function hn(C,E,X){if(E.image.length!==6)return;let it=ae(C,E),tt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let lt=n.get(tt);if(tt.version!==lt.__version||it===!0){e.activeTexture(i.TEXTURE0+X);let ft=Jt.getPrimaries(Jt.workingColorSpace),K=E.colorSpace===_i?null:Jt.getPrimaries(E.colorSpace),Q=E.colorSpace===_i||ft===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,N=E.image[0]&&E.image[0].isDataTexture,j=[];for(let xt=0;xt<6;xt++)!ht&&!N?j[xt]=v(E.image[xt],!0,s.maxCubemapSize):j[xt]=N?E.image[xt].image:E.image[xt],j[xt]=Dt(E,j[xt]);let J=j[0],ut=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),ct=y(E.internalFormat,ut,ot,E.normalized,E.colorSpace),At=E.isVideoTexture!==!0,Vt=lt.__version===void 0||it===!0,st=tt.dataReady,It=M(E,J);Qt(i.TEXTURE_CUBE_MAP,E);let Gt;if(E.isDepthTexture){if(ct=g(E.format===xi,E.type),Vt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,J.width,J.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,J.width,J.height,0,ut,ot,null)}else if(ht){At&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ct,J.width,J.height);for(let xt=0;xt<6;xt++){Gt=j[xt].mipmaps;for(let se=0;se<Gt.length;se++){let Ue=Gt[se];E.format!==Xn?ut!==null?At?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,0,0,Ue.width,Ue.height,ut,Ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,ct,Ue.width,Ue.height,0,Ue.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,0,0,Ue.width,Ue.height,ut,ot,Ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se,ct,Ue.width,Ue.height,0,ut,ot,Ue.data)}}}else{if(Gt=E.mipmaps,At&&Vt){Gt.length>0&&It++;let xt=zt(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,ct,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(N){At?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,j[xt].width,j[xt].height,ut,ot,j[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,j[xt].width,j[xt].height,0,ut,ot,j[xt].data);for(let se=0;se<Gt.length;se++){let Ei=Gt[se].image[xt].image;At?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,0,0,Ei.width,Ei.height,ut,ot,Ei.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,ct,Ei.width,Ei.height,0,ut,ot,Ei.data)}}else{At?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ut,ot,j[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,ut,ot,j[xt]);for(let se=0;se<Gt.length;se++){let Ue=Gt[se];At?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,0,0,ut,ot,Ue.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,se+1,ct,ut,ot,Ue.image[xt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function _e(C,E,X,it,tt,lt){let ft=r.convert(X.format,X.colorSpace),K=r.convert(X.type),Q=y(X.internalFormat,ft,K,X.normalized,X.colorSpace),ht=n.get(E),N=n.get(X);if(N.__renderTarget=E,!ht.__hasExternalTextures){let j=Math.max(1,E.width>>lt),J=Math.max(1,E.height>>lt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,Q,j,J,E.depth,0,ft,K,null):e.texImage2D(tt,lt,Q,j,J,0,ft,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,tt,N.__webglTexture,0,pe(E)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,tt,N.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zn(C,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let it=E.depthTexture,tt=it&&it.isDepthTexture?it.type:null,lt=g(E.stencilBuffer,tt),ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(E),lt,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,C)}else{let it=E.textures;for(let tt=0;tt<it.length;tt++){let lt=it[tt],ft=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),Q=y(lt.internalFormat,ft,K,lt.normalized,lt.colorSpace);mt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(E),Q,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(C,E,X){let it=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(E.depthTexture);tt.__renderTarget=E;let lt=it?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),it?at(E.depthTexture,0):nt(E.depthTexture,0);let ft=tt.__webglTexture,K=pe(E),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ht=E.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===pi)mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,ft,0);else if(E.depthTexture.format===xi)mt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Q,ft,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(C){let E=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",tt)};it.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=it}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let it=0;it<6;it++)Ne(E.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],C,0):Ne(E.__webglFramebuffer,C,0);else if(X){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=i.createRenderbuffer(),Zn(E.__webglDepthbuffer[it],C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Zn(E.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function En(C,E,X){let it=n.get(C);E!==void 0&&_e(it.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&bn(C)}function wn(C){let E=C.texture,X=n.get(C),it=n.get(E);C.addEventListener("dispose",z),P(C);let tt=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=E.version,a.memory.textures++),lt){X.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){X.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)X.__webglFramebuffer[K][Q]=i.createFramebuffer()}else X.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)X.__webglFramebuffer[K]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ft)for(let K=0,Q=tt.length;K<Q;K++){let ht=n.get(tt[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let K=0;K<tt.length;K++){let Q=tt[K];X.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[K]);let ht=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),j=y(Q.internalFormat,ht,N,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=pe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,j,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,X.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Zn(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)_e(X.__webglFramebuffer[K][Q],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else _e(X.__webglFramebuffer[K],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(E)?b(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let K=0,Q=tt.length;K<Q;K++){let ht=tt[K],N=n.get(ht),j=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,N.__webglTexture),Qt(j,ht),_e(X.__webglFramebuffer,C,ht,i.COLOR_ATTACHMENT0+K,j,0),w(ht)&&b(j)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),Qt(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)_e(X.__webglFramebuffer[Q],C,E,i.COLOR_ATTACHMENT0,K,Q);else _e(X.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,K,0);w(E)?b(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&bn(C)}function k(C){let E=C.textures;for(let X=0,it=E.length;X<it;X++){let tt=E[X];if(w(tt)&&tt.mipmapsAutoUpdate===!0){let lt=S(C),ft=n.get(tt).__webglTexture;e.bindTexture(lt,ft),b(lt),e.unbindTexture()}}}let Tn=[];function fe(C){if(C.samples>0){if(mt(C)===!1){let E=C.textures,X=C.width,it=C.height,tt=i.COLOR_BUFFER_BIT,lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(C),K=E.length>1;if(K)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let N=n.get(E[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,X,it,0,0,X,it,tt,i.NEAREST),c===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Tn.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let N=n.get(E[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function pe(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ce(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Dt(C,E){let X=C.colorSpace,it=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==rr&&X!==_i&&(Jt.getTransfer(X)===ne?(it!==Xn||tt!==pn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",X)),E}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=gt,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=et,this.setTexture2D=nt,this.setTexture2DArray=rt,this.setTexture3D=yt,this.setTextureCube=at,this.rebindTextures=En,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=mt,this.dispose=F}function ax(i,t){function e(n,s=_i){let r,a=Jt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===dc)return i.SHORT;if(n===zs)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===mc)return i.ALPHA;if(n===gc)return i.RGB;if(n===Xn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===po)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Ir)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===_o||n===vo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===So||n===bo||n===Eo||n===wo||n===Lr||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===So)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Go||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ho)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===Dr||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ox=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:ox,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",x=new kc,m={},v=e.getContextAttributes(),w=null,b=null,S=[],y=[],g=new Nt,M=null,P=null,A=new sn;A.viewport=new me;let D=new sn;D.viewport=new me;let z=[A,D],V=new io,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=S[$];return nt===void 0&&(nt=new Ps,S[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=S[$];return nt===void 0&&(nt=new Ps,S[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=S[$];return nt===void 0&&(nt=new Ps,S[$]=nt),nt.getHandSpace()};function I($){let nt=y.indexOf($.inputSource);if(nt===-1)return;let rt=S[nt];rt!==void 0&&(rt.update($.inputSource,$.frame,l||a),rt.dispatchEvent({type:$.type,data:$.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let $=0;$<S.length;$++){let nt=y[$];nt!==null&&(y[$]=null,S[$].disconnect(nt))}R=null,F=null,x.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(w),d=null,f=null,u=null,s=null,b=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,yt=null,at=null;v.depth&&(at=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?xi:pi,yt=v.stencil?ss:Vn);let Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new _n(f.textureWidth,f.textureHeight,{format:Xn,type:pn,depthTexture:new mi(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new _n(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G($){for(let nt=0;nt<$.removed.length;nt++){let rt=$.removed[nt],yt=y.indexOf(rt);yt>=0&&(y[yt]=null,S[yt].disconnect(rt))}for(let nt=0;nt<$.added.length;nt++){let rt=$.added[nt],yt=y.indexOf(rt);if(yt===-1){for(let Ct=0;Ct<S.length;Ct++)if(Ct>=y.length){y.push(rt),yt=Ct;break}else if(y[Ct]===null){y[Ct]=rt,yt=Ct;break}if(yt===-1)break}let at=S[yt];at&&at.connect(rt)}}function B($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,rt=$.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(rt=x.depthFar)),V.near=D.near=A.near=nt,V.far=D.far=A.far=rt,(R!==V.near||F!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),R=V.near,F=V.far),V.layers.mask=$.layers.mask|6,A.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let yt=$.parent,at=V.cameras;B(V,yt);for(let Ct=0;Ct<at.length;Ct++)B(at[Ct],yt);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),H($,V,yt)};function H($,nt,rt){rt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(rt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=La*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function($){return m[$]};let Y=null;function et($,nt){if(h=nt.getViewerPose(l||a),p=nt,h!==null){let rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let yt=!1;rt.length!==V.cameras.length&&(V.cameras.length=0,yt=!0);for(let Pt=0;Pt<rt.length;Pt++){let Qt=rt[Pt],ae=null;if(d!==null)ae=d.getViewport(Qt);else{let Xe=u.getViewSubImage(f,Qt);ae=Xe.viewport,Pt===0&&(t.setRenderTargetTextures(b,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(b))}let Yt=z[Pt];Yt===void 0&&(Yt=new sn,Yt.layers.enable(Pt),Yt.viewport=new me,z[Pt]=Yt),Yt.matrix.fromArray(Qt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Qt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ae.x,ae.y,ae.width,ae.height),Pt===0&&(V.matrix.copy(Yt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),yt===!0&&V.cameras.push(Yt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Pt=u.getDepthInformation(rt[0]);Pt&&Pt.isValid&&Pt.texture&&x.init(Pt,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<rt.length;Pt++){let Qt=rt[Pt].camera;if(Qt){let ae=m[Qt];ae||(ae=new xr,m[Qt]=ae);let Yt=u.getCameraImage(Qt);ae.sourceTexture=Yt}}}}for(let rt=0;rt<S.length;rt++){let yt=y[rt],at=S[rt];yt!==null&&at!==void 0&&at.update(yt,nt,l||a)}Y&&Y($,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let gt=new ju;gt.setAnimationLoop(et),this.setAnimationLoop=function($){Y=$},this.dispose=function(){}}},cx=new Ut,cd=new Bt;cd.set(-1,0,0,0,1,0,0,0,1);function hx(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,bc(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,v,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,b)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),_(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,v,w):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Ie&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Ie&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,b=v.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(cd),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,v,w){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*v,x.scale.value=w*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,v){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ie&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function _(x,m){let v=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ux(i,t,e,n){let s={},r={};function a(v,w){let b=w.program;n.uniformBlockBinding(v,b,s[v.id])}function o(v,w){let b=s[v.id];b===void 0&&(p(v),b=c(v),s[v.id]=b,v.addEventListener("dispose",x));let S=w.program;n.updateUBOMapping(v,S);let y=t.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let w=i.createBuffer(),b=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(v){let w=s[v.id],b=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let y=0,g=b.length;y<g;y++){let M=b[y];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)h(M[P],y,P,S);else h(M,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,b,S){if(f(v,w,b,S)===!0){let y=v.__offset,g=v.value;if(Array.isArray(g)){let M=0;for(let P=0;P<g.length;P++){let A=g[P],D=_(A,!0);u(A,v.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function f(v,w,b,S){let y=v.value,g=w+"_"+b;if(Array.isArray(y)){S[g]===void 0&&(S[g]=[]);let M=S[g],P=!1;for(let A=0;A<y.length;A++)d(y[A],M,A)===!0&&(P=!0);return P}return d(y,S,g)}function d(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let S=w[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let w=v.uniforms,b=0,S=16;for(let g=0,M=w.length;g<M;g++){let P=Array.isArray(w[g])?w[g]:[w[g]];for(let A=0,D=P.length;A<D;A++){let z=P[A],V=Array.isArray(z.value)?z.value:[z.value],R=Array.isArray(w[g])||Array.isArray(z.value),F=b;for(let L=0,G=V.length;L<G;L++){let B=V[L],H=_(B,R),Y=b%S,et=Y%H.boundary,gt=Y+et;b+=et,gt!==0&&S-gt<H.storage&&(b+=S-gt),L===0&&(F=b),b+=H.storage}let I=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new I((b-F)/Float32Array.BYTES_PER_ELEMENT),z.__offset=F}}let y=b%S;return y>0&&(b+=S-y),v.__size=b,v.__cache={},this}function _(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(v){let w=v.target;w.removeEventListener("dispose",x),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function fx(){return ii===null&&(ii=new un(dx,16,16,Bi,Wn),ii.name="DFG_LUT",ii.minFilter=ye,ii.magFilter=ye,ii.wrapS=Kn,ii.wrapT=Kn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Zo=class{constructor(t={}){let{canvas:e=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,x=new Set([go,mo,po]),m=new Set([pn,Vn,zs,ss,ho,uo]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,y=null,g=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,z=null,V=null,R=null,F=null;this._outputColorSpace=Be;let I=0,L=0,G=null,B=-1,H=null,Y=new me,et=new me,gt=null,$=new Ft(0),nt=0,rt=e.width,yt=e.height,at=1,Ct=null,ce=null,Pt=new me(0,0,rt,yt),Qt=new me(0,0,rt,yt),ae=!1,Yt=new Di,Xe=new Fa,Re=!1,hn=!1,_e=new Ut,Zn=new U,Ne=new me,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function wn(){return G===null?at:1}let k=n;function Tn(T,O){return e.getContext(T,O)}let fe,pe,mt,Ce,Dt,zt,C,E,X,it,tt,lt,ft,K,Q,ht,N,j,J,ut,ot,ct,At;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let O="webgl2";if(k=Tn(O,T),k===null)throw Tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+T.message),T}function Vt(){fe=new E0(k),fe.init(),ot=new ax(k,fe),pe=new f0(k,fe,t,ot),mt=new sx(k,fe),pe.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),V=k.createFramebuffer(),R=k.createFramebuffer(),F=k.createFramebuffer(),Ce=new A0(k),Dt=new Wg,zt=new rx(k,fe,mt,Dt,pe,ot,Ce),C=new b0(A),E=new Cf(k),ct=new u0(k,E),X=new w0(k,E,Ce,ct),it=new C0(k,X,E,ct,Ce),j=new R0(k,pe,zt),Q=new p0(Dt),tt=new Vg(A,C,fe,pe,ct,Q),lt=new hx(A,Dt),ft=new qg,K=new Qg(fe),N=new h0(A,C,mt,it,p,c),ht=new ix(A,it,pe),At=new ux(k,Ce,pe,mt),J=new d0(k,fe,Ce),ut=new T0(k,fe,Ce),Ce.programs=tt.programs,A.capabilities=pe,A.extensions=fe,A.properties=Dt,A.renderLists=ft,A.shadowMap=ht,A.state=mt,A.info=Ce}_!==pn&&(P=new I0(_,e.width,e.height,o,s,r));let st=new Hc(A,k);this.xr=st,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let T=fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(T){T!==void 0&&(at=T,this.setSize(rt,yt,!1))},this.getSize=function(T){return T.set(rt,yt)},this.setSize=function(T,O,Z=!0){if(st.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=T,yt=O,e.width=Math.floor(T*at),e.height=Math.floor(O*at),Z===!0&&(e.style.width=T+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(rt*at,yt*at).floor()},this.setDrawingBufferSize=function(T,O,Z){rt=T,yt=O,at=Z,e.width=Math.floor(T*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===pn){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,O,Z,W){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,O,Z,W),mt.viewport(Y.copy(Pt).multiplyScalar(wn()).round())},this.getScissor=function(T){return T.copy(Qt)},this.setScissor=function(T,O,Z,W){T.isVector4?Qt.set(T.x,T.y,T.z,T.w):Qt.set(T,O,Z,W),mt.scissor(et.copy(Qt).multiplyScalar(wn()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(T){mt.setScissorTest(ae=T)},this.setOpaqueSort=function(T){Ct=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let W=0;if(T){let q=!1;if(G!==null){let pt=G.texture.format;q=x.has(pt)}if(q){let pt=G.texture.type,Mt=m.has(pt),dt=N.getClearColor(),vt=N.getClearAlpha(),wt=dt.r,Ht=dt.g,$t=dt.b;Mt?(v[0]=wt,v[1]=Ht,v[2]=$t,v[3]=vt,k.clearBufferuiv(k.COLOR,0,v)):(w[0]=wt,w[1]=Ht,w[2]=$t,w[3]=vt,k.clearBufferiv(k.COLOR,0,w))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),N.dispose(),ft.dispose(),K.dispose(),zt.dispose(),Dt.dispose(),C.dispose(),it.dispose(),X.dispose(),ct.dispose(),At.dispose(),tt.dispose(),st.dispose(),st.removeEventListener("sessionstart",nh),st.removeEventListener("sessionend",ih),Wi.stop()};function It(T){T.preventDefault(),Mc("WebGLRenderer: Context Lost."),D=!0}function Gt(){Mc("WebGLRenderer: Context Restored."),D=!1;let T=Ce.autoReset,O=ht.enabled,Z=ht.autoUpdate,W=ht.needsUpdate,q=ht.type;Vt(),Ce.autoReset=T,ht.enabled=O,ht.autoUpdate=Z,ht.needsUpdate=W,ht.type=q}function xt(T){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let O=T.target;O.removeEventListener("dispose",se),Ue(O)}function Ue(T){Ei(T),Dt.remove(T)}function Ei(T){let O=Dt.get(T).programs;O!==void 0&&(O.forEach(function(Z){tt.releaseProgram(Z)}),T.isShaderMaterial&&tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,W,q,pt){O===null&&(O=bn);let Mt=q.isMesh&&q.matrixWorld.determinantAffine()<0,dt=kd(T,O,Z,W,q);mt.setMaterial(W,Mt);let vt=Z.index,wt=1;if(W.wireframe===!0){if(vt=X.getWireframeAttribute(Z),vt===void 0)return;wt=2}let Ht=Z.drawRange,$t=Z.attributes.position,St=Ht.start*wt,Zt=(Ht.start+Ht.count)*wt;pt!==null&&(St=Math.max(St,pt.start*wt),Zt=Math.min(Zt,(pt.start+pt.count)*wt)),vt!==null?(St=Math.max(St,0),Zt=Math.min(Zt,vt.count)):$t!=null&&(St=Math.max(St,0),Zt=Math.min(Zt,$t.count));let Ee=Zt-St;if(Ee<0||Ee===1/0)return;ct.setup(q,W,dt,Z,vt);let he,oe=J;if(vt!==null&&(he=E.get(vt),oe=ut,oe.setIndex(he)),q.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*wn()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if(q.isLine){let Je=W.linewidth;Je===void 0&&(Je=1),mt.setLineWidth(Je*wn()),q.isLineSegments?oe.setMode(k.LINES):q.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else q.isPoints?oe.setMode(k.POINTS):q.isSprite&&oe.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Je=q._multiDrawStarts,bt=q._multiDrawCounts,nn=q._multiDrawCount,ee=vt?E.get(vt).bytesPerElement:1,Xi=Dt.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<nn;Ke++)Xi.setValue(k,"_gl_DrawID",Ke),oe.render(Je[Ke]/ee,bt[Ke])}else if(q.isInstancedMesh)oe.renderInstances(St,Ee,q.count);else if(Z.isInstancedBufferGeometry){let Je=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,bt=Math.min(Z.instanceCount,Je);oe.renderInstances(St,Ee,bt)}else oe.render(St,Ee)};function eh(T,O,Z,W){z!==null&&T.isNodeMaterial&&z.setObject(W,T),Re===!0&&Q.setState(T,Z,!1),T.transparent===!0&&T.side===on&&T.forceSinglePass===!1?(T.side=Ie,T.needsUpdate=!0,Zs(T,O,W),T.side=Oi,T.needsUpdate=!0,Zs(T,O,W),T.side=on):Zs(T,O,W)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),z!==null&&z.renderStart(T,O,Z),y=K.get(Z),y.init(O),M.push(y),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),z!==null&&z.updateLights(y.state.lightsArray),hn=this.localClippingEnabled,Re=Q.init(this.clippingPlanes,hn),Re===!0&&Q.setGlobalState(this.clippingPlanes,O),z!==null&&ht.render(y.state.shadowsArray,Z,O);let W=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let pt=q.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let dt=pt[Mt];eh(dt,Z,O,q),W.add(dt)}else eh(pt,Z,O,q),W.add(pt)}),y=M.pop(),z!==null&&z.renderEnd(),W},this.compileAsync=function(T,O,Z=null){let W=this.compile(T,O,Z);return new Promise(q=>{function pt(){if(W.forEach(function(Mt){let vt=Dt.get(Mt).currentProgram;(vt===void 0||vt.isReady())&&W.delete(Mt)}),W.size===0){q(T);return}setTimeout(pt,10)}fe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let vl=null;function Bd(T){vl&&vl(T)}function nh(){Wi.stop()}function ih(){Wi.start()}let Wi=new ju;Wi.setAnimationLoop(Bd),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(T){vl=T,st.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},st.addEventListener("sessionstart",nh),st.addEventListener("sessionend",ih),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(T,O);let Z=st.enabled===!0&&st.isPresenting===!0,W=P!==null&&(G===null||Z)&&P.begin(A,G);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,O,G),y=K.get(T,M.length),y.init(O),y.state.textureUnits=zt.getTextureUnits(),M.push(y),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Xe.setFromArrayCamera(O):Yt.setFromProjectionMatrix(_e,Rn,O.reversedDepth),hn=this.localClippingEnabled,Re=Q.init(this.clippingPlanes,hn),S=ft.get(T,g.length),S.init(),g.push(S),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Mt=A.xr.getDepthSensingMesh();Mt!==null&&yl(Mt,O,-1/0,A.sortObjects)}yl(T,O,0,A.sortObjects),S.finish(),z!==null&&z.updateLights(y.state.lightsArray),A.sortObjects===!0&&S.sort(Ct,ce),En=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,En&&N.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Re===!0&&Q.beginShadows();let q=y.state.shadowsArray;if(ht.render(q,T,O),Re===!0&&Q.endShadows(),(W&&P.hasRenderPass())===!1){let Mt=S.opaque,dt=S.transmissive;if(y.setupLights(),O.isArrayCamera){let vt=O.cameras;if(dt.length>0)for(let wt=0,Ht=vt.length;wt<Ht;wt++){let $t=vt[wt];rh(Mt,dt,T,$t)}En&&N.render(T);for(let wt=0,Ht=vt.length;wt<Ht;wt++){let $t=vt[wt];sh(S,T,$t,$t.viewport)}}else dt.length>0&&rh(Mt,dt,T,O),En&&N.render(T),sh(S,T,O)}G!==null&&L===0&&(zt.updateMultisampleRenderTarget(G),zt.updateRenderTargetMipmap(G)),W&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,O),ct.resetDefaultState(),B=-1,H=null,M.pop(),M.length>0?(y=M[M.length-1],zt.setTextureUnits(y.state.textureUnits),Re===!0&&Q.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,z!==null&&z.renderEnd()};function yl(T,O,Z,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Mt=O.isArrayCamera?Xe:Yt;if(!T.frustumCulled||T.intersectsFrustum(Mt)){W&&Ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let dt=it.update(T),vt=T.material;vt.visible&&S.push(T,dt,vt,Z,Ne.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Mt=O.isArrayCamera?Xe:Yt;if(!T.frustumCulled||T.intersectsFrustum(Mt)){let dt=it.update(T),vt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ne.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ne.copy(dt.boundingSphere.center)),Ne.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(vt)){let wt=dt.groups;for(let Ht=0,$t=wt.length;Ht<$t;Ht++){let St=wt[Ht],Zt=vt[St.materialIndex];Zt&&Zt.visible&&S.push(T,dt,Zt,Z,Ne.z,St,O)}}else vt.visible&&S.push(T,dt,vt,Z,Ne.z,null,O)}}}let pt=T.children;for(let Mt=0,dt=pt.length;Mt<dt;Mt++)yl(pt[Mt],O,Z,W)}function sh(T,O,Z,W){let{opaque:q,transmissive:pt,transparent:Mt}=T;y.setupLightsView(Z),Re===!0&&Q.setGlobalState(A.clippingPlanes,Z),W&&mt.viewport(Y.copy(W)),q.length>0&&$r(q,O,Z),pt.length>0&&$r(pt,O,Z),Mt.length>0&&$r(Mt,O,Z),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function rh(T,O,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let St=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new _n(1,1,{generateMipmaps:!0,type:St?Wn:pn,minFilter:In,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let pt=y.state.transmissionRenderTarget[W.id],Mt=W.viewport||Y;pt.setSize(Mt.z*A.transmissionResolutionScale,Mt.w*A.transmissionResolutionScale);let dt=A.getRenderTarget(),vt=A.getActiveCubeFace(),wt=A.getActiveMipmapLevel();A.setRenderTarget(pt),A.getClearColor($),nt=A.getClearAlpha(),nt<1&&A.setClearColor(16777215,.5),A.clear(),En&&N.render(Z);let Ht=A.toneMapping;A.toneMapping=ni;let $t=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),Re===!0&&Q.setGlobalState(A.clippingPlanes,W),$r(T,Z,W),zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Zt=0,Ee=O.length;Zt<Ee;Zt++){let he=O[Zt],{object:oe,geometry:Je,material:bt,group:nn}=he;if(bt.side===on&&oe.layers.test(W.layers)){let ee=bt.side;bt.side=Ie,bt.needsUpdate=!0,ah(oe,Z,W,Je,bt,nn),bt.side=ee,bt.needsUpdate=!0,St=!0}}St===!0&&(zt.updateMultisampleRenderTarget(pt),zt.updateRenderTargetMipmap(pt))}A.setRenderTarget(dt,vt,wt),A.setClearColor($,nt),$t!==void 0&&(W.viewport=$t),A.toneMapping=Ht}function $r(T,O,Z){let W=O.isScene===!0?O.overrideMaterial:null;for(let q=0,pt=T.length;q<pt;q++){let Mt=T[q],{object:dt,geometry:vt,group:wt}=Mt,Ht=Mt.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),dt.layers.test(Z.layers)&&ah(dt,O,Z,vt,Ht,wt)}}function ah(T,O,Z,W,q,pt){z!==null&&q.isNodeMaterial&&z.setObject(T,q),T.onBeforeRender(A,O,Z,W,q,pt),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,O,Z,W,T,pt),q.transparent===!0&&q.side===on&&q.forceSinglePass===!1?(q.side=Ie,q.needsUpdate=!0,A.renderBufferDirect(Z,O,W,q,T,pt),q.side=Oi,q.needsUpdate=!0,A.renderBufferDirect(Z,O,W,q,T,pt),q.side=on):A.renderBufferDirect(Z,O,W,q,T,pt),T.onAfterRender(A,O,Z,W,q,pt)}function oh(T){let O=0;for(let Z of T)Z.texture!==null&&O++;return O}function Zs(T,O,Z){O.isScene!==!0&&(O=bn);let W=Dt.get(T),q=y.state.lights,pt=y.state.shadowsArray,Mt=q.state.version,dt=tt.getParameters(T,q.state,pt,O,Z,y.state.lightProbeGridArray),vt=tt.getProgramCacheKey(dt),wt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Ht=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=C.get(T.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,wt===void 0&&(T.addEventListener("dispose",se),wt=new Map,W.programs=wt,W.programVariants=new Map);let $t=wt.get(vt);if($t!==void 0){if(W.currentProgram===$t&&W.lightsStateVersion===Mt)return ch(T,dt),$t}else dt.uniforms=tt.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,Z,dt),T.onBeforeCompile(dt,A),$t=tt.acquireProgram(dt,vt),wt.set(vt,$t),W.uniforms=dt.uniforms;let St=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=Q.uniform),ch(T,dt),W.needsLights=Gd(T),W.lightsStateVersion=Mt,W.needsLights&&(St.ambientLightColor.value=q.state.ambient,St.lightProbe.value=q.state.probe,St.sunLights.value=q.state.sun,St.sunLightShadows.value=q.state.sunShadow,St.directionalLights.value=q.state.directional,St.directionalLightShadows.value=q.state.directionalShadow,St.spotLights.value=q.state.spot,St.spotLightShadows.value=q.state.spotShadow,St.rectAreaLights.value=q.state.rectArea,St.ltc_1.value=q.state.rectAreaLTC1,St.ltc_2.value=q.state.rectAreaLTC2,St.pointLights.value=q.state.point,St.pointLightShadows.value=q.state.pointShadow,St.hemisphereLights.value=q.state.hemi,St.sunShadowMatrix.value=q.state.sunShadowMatrix,St.sunShadowCascade.value=q.state.sunShadowCascade,St.directionalShadowMatrix.value=q.state.directionalShadowMatrix,St.spotLightMatrix.value=q.state.spotLightMatrix,St.spotLightMap.value=q.state.spotLightMap,St.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=oh(y.state.lightProbeGridArray),W.currentProgram=$t,W.uniformsList=null,$t}function zd(T,O,Z,W,q){let pt=Dt.get(T),Mt=pt.currentProgram.id+","+W+","+q,dt=pt.programVariants.get(Mt);return dt===void 0?(dt=Zs(T,O,Z),pt.programVariants.set(Mt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=W,pt.toneMapping=q),dt}function lh(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=ks.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function ch(T,O){let Z=Dt.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function kd(T,O,Z,W,q){O.isScene!==!0&&(O=bn),zt.resetTextureUnits();let pt=O.fog,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,dt=G===null?A.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Jt.workingColorSpace,vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,wt=C.get(W.envMap||Mt,vt),Ht=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$t=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!Z.morphAttributes.position,Zt=!!Z.morphAttributes.normal,Ee=!!Z.morphAttributes.color,he=ni;W.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(he=A.toneMapping);let oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Je=oe!==void 0?oe.length:0,bt=Dt.get(W),nn=y.state.lights;if(Re===!0&&(hn===!0||T!==H)){let ve=T===H&&W.id===B;Q.setState(W,T,ve)}let ee=!1,Xi=!1;W.version===bt.__version?bt.needsLights&&bt.lightsStateVersion!==nn.state.version||q.isBatchedMesh&&bt.batching===!1||!q.isBatchedMesh&&bt.batching===!0||q.isBatchedMesh&&bt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&bt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&bt.instancing===!1||!q.isInstancedMesh&&bt.instancing===!0||q.isSkinnedMesh&&bt.skinning===!1||!q.isSkinnedMesh&&bt.skinning===!0||q.isInstancedMesh&&bt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&bt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&bt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&bt.instancingMorph===!1&&q.morphTexture!==null||bt.envMap!==wt||W.fog===!0&&bt.fog!==pt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Ht||bt.vertexTangents!==$t||bt.morphTargets!==St||bt.morphNormals!==Zt||bt.morphColors!==Ee||bt.morphTargetsCount!==Je||bt.numLightProbeGrids!==oh(y.state.lightProbeGridArray)?ee=!0:(bt.outputColorSpace!==dt||bt.toneMapping!==he)&&(Xi=!0):(ee=!0,bt.__version=W.version);let Ke=bt.currentProgram;(ee===!0||Xi===!0)&&(Ke=Xi===!0?zd(W,O,q,dt,he):Zs(W,O,q),z&&W.isNodeMaterial&&z.onUpdateProgram(W,Ke,bt));let Zr=!1,wi=!1,qi=!1,te=Ke.getUniforms(),qe=bt.uniforms;if(mt.useProgram(Ke.program)&&(Zr=!0,wi=!0,qi=!0),W.id!==B&&(B=W.id,wi=!0),Zr||H!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),te.setValue(k,"projectionMatrix",T.projectionMatrix),te.setValue(k,"viewMatrix",T.matrixWorldInverse);let Fe=te.map.cameraPosition;Fe!==void 0&&Fe.setValue(k,Zn.setFromMatrixPosition(T.matrixWorld)),pe.logarithmicDepthBuffer&&te.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&te.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),H!==T&&(H=T,wi=!0,qi=!0)}if(bt.needsLights&&(nn.state.sunShadowMap.length>0&&te.setValue(k,"sunShadowMap",nn.state.sunShadowMap,zt),nn.state.directionalShadowMap.length>0&&te.setValue(k,"directionalShadowMap",nn.state.directionalShadowMap,zt),nn.state.spotShadowMap.length>0&&te.setValue(k,"spotShadowMap",nn.state.spotShadowMap,zt),nn.state.pointShadowMap.length>0&&te.setValue(k,"pointShadowMap",nn.state.pointShadowMap,zt)),q.isSkinnedMesh){te.setOptional(k,q,"bindMatrix"),te.setOptional(k,q,"bindMatrixInverse");let ve=q.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),te.setValue(k,"boneTexture",ve.boneTexture,zt))}q.isBatchedMesh&&(te.setOptional(k,q,"batchingTexture"),te.setValue(k,"batchingTexture",q._matricesTexture,zt),te.setOptional(k,q,"batchingIdTexture"),te.setValue(k,"batchingIdTexture",q._indirectTexture,zt),te.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&te.setValue(k,"batchingColorTexture",q._colorsTexture,zt));let Fn=Z.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&j.update(q,Z,Ke),(wi||bt.receiveShadow!==q.receiveShadow)&&(bt.receiveShadow=q.receiveShadow,te.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(qe.envMapIntensity.value=O.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=fx()),wi){if(te.setValue(k,"toneMappingExposure",A.toneMappingExposure),bt.needsLights&&Hd(qe,qi),pt&&W.fog===!0&&lt.refreshFogUniforms(qe,pt),lt.refreshMaterialUniforms(qe,W,at,yt,y.state.transmissionRenderTarget[T.id]),bt.needsLights&&bt.numLightProbeGrids>0){let ve=b,Fe=0;for(let ai of y.state.lightProbeGridArray)ai.texture!==null&&(ve.textures[Fe]=ai.texture,ve.min[Fe]=ai.boundingBox.min,ve.max[Fe]=ai.boundingBox.max,ve.resolution[Fe]=ai.resolution,Fe++);for(let ai in ve)ve[ai].length=Fe;qe.probesSH.value=ve.textures,qe.probesMin.value=ve.min,qe.probesMax.value=ve.max,qe.probesResolution.value=ve.resolution}ks.upload(k,lh(bt),qe,zt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ks.upload(k,lh(bt),qe,zt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&te.setValue(k,"center",q.center),te.setValue(k,"modelViewMatrix",q.modelViewMatrix),te.setValue(k,"normalMatrix",q.normalMatrix),te.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ve=W.uniformsGroups;for(let Fe=0,ai=ve.length;Fe<ai;Fe++){let uh=ve[Fe];At.update(uh,Ke),At.bind(uh,Ke)}}return Ke}function Hd(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Gd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(T,O,Z){let W=Dt.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Dt.get(T.texture).__webglTexture=O,Dt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=Dt.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){G=T,I=O,L=Z;let W=null,q=!1,pt=!1;if(T){let dt=Dt.get(T);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(k.FRAMEBUFFER,dt.__webglFramebuffer),Y.copy(T.viewport),et.copy(T.scissor),gt=T.scissorTest,mt.viewport(Y),mt.scissor(et),mt.setScissorTest(gt),B=-1;return}else if(dt.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(dt.__hasExternalTextures)zt.rebindTextures(T,Dt.get(T.texture).__webglTexture,Dt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ht=T.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&Dt.has(Ht)&&(T.width!==Ht.image.width||T.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let vt=T.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(pt=!0);let wt=Dt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(wt[O])?W=wt[O][Z]:W=wt[O],q=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?W=Dt.get(T).__webglMultisampledFramebuffer:Array.isArray(wt)?W=wt[Z]:W=wt,Y.copy(T.viewport),et.copy(T.scissor),gt=T.scissorTest}else Y.copy(Pt).multiplyScalar(at).floor(),et.copy(Qt).multiplyScalar(at).floor(),gt=ae;if(Z!==0&&(W=V),mt.bindFramebuffer(k.FRAMEBUFFER,W)&&mt.drawBuffers(T,W),mt.viewport(Y),mt.scissor(et),mt.setScissorTest(gt),q){let dt=Dt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,Z)}else if(pt){let dt=O;for(let vt=0;vt<T.textures.length;vt++){let wt=Dt.get(T.textures[vt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+vt,wt.__webglTexture,Z,dt)}}else if(T!==null&&Z!==0){let dt=Dt.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,Z)}B=-1};function hh(T){let O=Dt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=pe.textureFormatReadable(T.format),O.__typeReadable=pe.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,W,q,pt,Mt,dt=0){if(!(T&&T.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(vt=vt[Mt],Array.isArray(vt)&&(vt=vt[0])),vt){mt.bindFramebuffer(k.FRAMEBUFFER,vt);try{let wt=T.textures[dt],Ht=wt.format,$t=wt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let St=hh(wt);if(St.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-q&&k.readPixels(O,Z,W,q,ot.convert(Ht),ot.convert($t),pt)}finally{let wt=G!==null?Dt.get(G).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,W,q,pt,Mt,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Dt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(vt=vt[Mt],Array.isArray(vt)&&(vt=vt[0])),vt)if(O>=0&&O<=T.width-W&&Z>=0&&Z<=T.height-q){mt.bindFramebuffer(k.FRAMEBUFFER,vt);let wt=T.textures[dt],Ht=wt.format,$t=wt.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let St=hh(wt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(O,Z,W,q,ot.convert(Ht),ot.convert($t),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Ee=G!==null?Dt.get(G).__webglFramebuffer:null;mt.bindFramebuffer(k.FRAMEBUFFER,Ee);let he=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wu(k,he,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Zt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Zt),k.deleteSync(he),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(T.image.width*W),pt=Math.floor(T.image.height*W),Mt=O!==null?O.x:0,dt=O!==null?O.y:0;zt.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Mt,dt,q,pt),mt.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,W=null,q=0,pt=0){let Mt,dt,vt,wt,Ht,$t,St,Zt,Ee,he=T.isCompressedTexture?T.mipmaps[pt]:T.image;if(Z!==null)Mt=Z.max.x-Z.min.x,dt=Z.max.y-Z.min.y,vt=Z.isBox3?Z.max.z-Z.min.z:1,wt=Z.min.x,Ht=Z.min.y,$t=Z.isBox3?Z.min.z:0;else{let te=Math.pow(2,-q);Mt=Math.floor(he.width*te),dt=Math.floor(he.height*te),T.isDataArrayTexture?vt=he.depth:T.isData3DTexture?vt=Math.floor(he.depth*te):vt=1,wt=0,Ht=0,$t=0}W!==null?(St=W.x,Zt=W.y,Ee=W.z):(St=0,Zt=0,Ee=0);let oe=ot.convert(O.format),Je=ot.convert(O.type),bt;O.isData3DTexture?(zt.setTexture3D(O,0),bt=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(zt.setTexture2DArray(O,0),bt=k.TEXTURE_2D_ARRAY):(zt.setTexture2D(O,0),bt=k.TEXTURE_2D),mt.activeTexture(k.TEXTURE0),mt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let nn=mt.getParameter(k.UNPACK_ROW_LENGTH),ee=mt.getParameter(k.UNPACK_IMAGE_HEIGHT),Xi=mt.getParameter(k.UNPACK_SKIP_PIXELS),Ke=mt.getParameter(k.UNPACK_SKIP_ROWS),Zr=mt.getParameter(k.UNPACK_SKIP_IMAGES);mt.pixelStorei(k.UNPACK_ROW_LENGTH,he.width),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,he.height),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,wt),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,$t);let wi=T.isDataArrayTexture||T.isData3DTexture,qi=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let te=Dt.get(T),qe=Dt.get(O),Fn=Dt.get(te.__renderTarget),ve=Dt.get(qe.__renderTarget);mt.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Fe=0;Fe<vt;Fe++)wi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(T).__webglTexture,q,$t+Fe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Dt.get(O).__webglTexture,pt,Ee+Fe)),k.blitFramebuffer(wt,Ht,wt+Mt,Ht+dt,St,Zt,St+Mt,Zt+dt,k.DEPTH_BUFFER_BIT,k.NEAREST);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Dt.has(T)){let te=Dt.get(T),qe=Dt.get(O);mt.bindFramebuffer(k.READ_FRAMEBUFFER,R),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,F);for(let Fn=0;Fn<vt;Fn++)wi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.__webglTexture,q,$t+Fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,te.__webglTexture,q),qi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qe.__webglTexture,pt,Ee+Fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qe.__webglTexture,pt),q!==0?k.blitFramebuffer(wt,Ht,wt+Mt,Ht+dt,St,Zt,St+Mt,Zt+dt,k.COLOR_BUFFER_BIT,k.NEAREST):qi?k.copyTexSubImage3D(bt,pt,St,Zt,Ee+Fn,wt,Ht,Mt,dt):k.copyTexSubImage2D(bt,pt,St,Zt,wt,Ht,Mt,dt);mt.bindFramebuffer(k.READ_FRAMEBUFFER,null),mt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else qi?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(bt,pt,St,Zt,Ee,Mt,dt,vt,oe,Je,he.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(bt,pt,St,Zt,Ee,Mt,dt,vt,oe,he.data):k.texSubImage3D(bt,pt,St,Zt,Ee,Mt,dt,vt,oe,Je,he):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,St,Zt,Mt,dt,oe,Je,he.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,St,Zt,he.width,he.height,oe,he.data):k.texSubImage2D(k.TEXTURE_2D,pt,St,Zt,Mt,dt,oe,Je,he);mt.pixelStorei(k.UNPACK_ROW_LENGTH,nn),mt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ee),mt.pixelStorei(k.UNPACK_SKIP_PIXELS,Xi),mt.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),mt.pixelStorei(k.UNPACK_SKIP_IMAGES,Zr),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(bt),mt.unbindTexture()},this.initRenderTarget=function(T){Dt.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){I=0,L=0,G=null,mt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var ln=globalThis.__PAINTED__===!0,ge={walkSpeed:3.7,jumpSpeed:6.9,gravity:20,honey:{sinkShallow:.17,sinkDeep:.1,drag:7.5,tapLift:.12,tapLiftDeep:.105,tapHold:.9,popDepth:.32,popJump:.82,speed:.3},sand:{sinkShallow:.21,sinkDeep:.12,drag:6.6,tapLift:.13,tapLiftDeep:.115,tapHold:.8,popDepth:.32,popJump:.86,speed:.36},tapGap:.22,rimHelp:1.5,burpAfter:3.5,stickRate:7,washRate:.42,washHoney:.34,washMove:.9,dryTime:16,honeyRun:1.5,honeyFilm:.42,swimSpeed:2.7,floatDepth:ln?1.08:1.3,duckDepth:2.05},ud=[["sinkShallow",.02,.6,.01,"\u4E0B\u9677\u901F\u5EA6\uFF08\u521A\u8FDB\u53BB\uFF09"],["sinkDeep",.02,.6,.01,"\u4E0B\u9677\u901F\u5EA6\uFF08\u5F88\u6DF1\u65F6\uFF09"],["drag",3,16,.5,"\u963B\u529B\uFF08\u8D8A\u5927\u9677\u5F97\u8D8A\u6D45\uFF09"],["tapLift",.03,.5,.005,"\u8DF3\u4E00\u4E0B\u62F1\u591A\u9AD8\uFF08\u6D45\uFF09"],["tapLiftDeep",.03,.5,.005,"\u8DF3\u4E00\u4E0B\u62F1\u591A\u9AD8\uFF08\u6DF1\uFF09"],["tapHold",0,2.5,.1,"\u8DF3\u5B8C\u4E00\u4E0B\uFF0C\u6B47\u591A\u4E45\u518D\u62FD"],["popDepth",.1,.8,.02,'\u591A\u6D45\u5C31\u80FD"\u5575"\u5730\u8DF3\u51FA\u6765'],["speed",.05,.9,.05,"\u91CC\u9762\u8D70\u8DEF\u901F\u5EA6"]],Gc=[["\u8702\u871C",ud.map(([i,...t])=>["honey."+i,...t])],["\u6D41\u6C99",ud.map(([i,...t])=>["sand."+i,...t])],["\u5176\u4ED6",[["burpAfter",1,12,.5,"\u6C89\u5230\u5E95\u51E0\u79D2\u540E\u5410\u51FA\u6765"],["honeyRun",0,5,.1,"\u8702\u871C\u5F80\u4E0B\u6D41\u7684\u901F\u5EA6"],["washRate",.1,3,.02,"\u6D17\u6389\u6C99\u5B50\u7684\u901F\u5EA6"],["washHoney",.1,3,.02,"\u6D17\u6389\u8702\u871C\u7684\u901F\u5EA6"],["jumpSpeed",4,11,.1,"\u8DF3\u591A\u9AD8"],["walkSpeed",2,7,.1,"\u8D70\u8DEF\u901F\u5EA6"]]]],ri=1.8,Qo=.26;var as=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Vc=(i,t,e,n)=>({x:i,z:t,r:e,inside(s,r){let a=s-i,o=r-t,c=Math.atan2(o,a),l=e-Math.hypot(a,o);for(let[h,u,f]of n)l+=u*Math.sin(h*c+f);return l}}),Me=Object.assign(Vc(0,0,4.3,[[3,.32,1],[5,.16,.4]]),{kind:"honey",depth:3.2,y:-.12,sag:0}),ke=Object.assign(Vc(10.9,.4,4.4,[[2,.3,.6],[5,.15,2.1]]),{kind:"sand",depth:3.4,y:-.1,sag:.16}),Yn=[Me,ke];for(let i of Yn)i.level=(t,e)=>i.sag?i.y-i.sag*as(.2,3.4,i.inside(t,e)):i.y;var He=Object.assign(Vc(5.4,-8.7,3.9,[[2,.26,2],[5,.14,1.7]]),{depth:2.5,y:-.14}),Tt={x:5.4,z:-2.4},qn=14.6,Gs={x:5.4,z:7,yaw:Math.PI},Dn=(i,t)=>Me.inside(i,t)>0?Me:ke.inside(i,t)>0?ke:null,Ae=He.inside;function px(i,t){let e=i-Tt.x,n=t-Tt.z,s=Math.hypot(e,n),r=s-qn-.4;if(r<=0)return 0;let a=as(.35,.9,-n/s),o=.5+.5*Math.sin(i*.13+1.7*Math.sin(t*.09))*Math.cos(t*.11-.6),c=.5+.5*Math.sin(i*.045+2)*Math.cos(t*.05+1);return as(0,9,r)*(.35+o*1.5)*(1-a*.85)+as(6,34,r)*(2+6*c)*(1-a)-a*as(4,30,r)*3.4}function mx(i,t){if(Math.hypot(i-Tt.x,t-Tt.z)<qn+.4)return 0;let n=Math.floor(i/1.5),s=Math.floor(t/1.5),r=Math.sin(n*1.7+s*.9)*.5+Math.sin(n*.6-s*1.3+2)*.5,a=Math.hypot((n+.5)*1.5-Tt.x,(s+.5)*1.5-Tt.z),o=Math.floor(Math.max(0,(a-qn)*.42+r*.9+.5));return Math.min(6,o)*.75}function Ge(i,t){let e=Dn(i,t);if(e)return-e.depth*as(0,.55,e.inside(i,t));let n=Ae(i,t);return n>0?-He.depth*as(0,3,n):ln?px(i,t):mx(i,t)}var os=[{x:-3.9,z:-7.2,h:3.4,s:1.15},{x:.2,z:-12.6,h:2.8,s:1},{x:14.6,z:-9.6,h:3.2,s:1.1},{x:-3.6,z:7.4,h:2.9,s:1},{x:15.4,z:7,h:3.5,s:1.2}],Hr=[{x:9.6,z:-5.6,r:.42,h:.5},{x:16.6,z:-2.8,r:.55,h:.7},{x:10.2,z:6.4,r:.45,h:.45},{x:9.9,z:-11.2,r:.5,h:.6},{x:1.4,z:7.6,r:.38,h:.4}],Gr=[{x:-5.5,z:-2.2,s:1,n:2},{x:-5.9,z:-1.1,s:.9,n:1},{x:-4.7,z:-3.5,s:.85,n:1}],Wc=[...os.map(i=>({x:i.x,z:i.z,r:.34,h:i.h})),...Hr.map(i=>({x:i.x,z:i.z,r:i.r,h:i.h})),...Gr.map(i=>({x:i.x,z:i.z,r:i.s*.56,h:i.s*i.n}))];var Vs=class{constructor(t,e,n,s,r){this.cx=t,this.cz=e,this.half=n,this.n=s,this.dx=n*2/(s-1),this.h=new Float32Array(s*s),this.v=new Float32Array(s*s),this.tmp=new Float32Array(s*s),this.busy=0,this.tick=0,this.mask=new Float32Array(s*s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let c=r(this.wx(o),this.wz(a));this.mask[a*s+o]=Math.min(1,Math.max(0,c/.45))}}wx(t){return this.cx-this.half+t*this.dx}wz(t){return this.cz-this.half+t*this.dx}sample(t,e){let n=this.n,s=(t-this.cx+this.half)/this.dx,r=(e-this.cz+this.half)/this.dx;if(!(s>=0&&r>=0&&s<n-1&&r<n-1))return 0;let a=s|0,o=r|0,c=s-a,l=r-o,h=o*n+a,u=this.h;return(u[h]*(1-c)+u[h+1]*c)*(1-l)+(u[h+n]*(1-c)+u[h+n+1]*c)*l}near(t,e,n,s){let r=this.n,a=this.dx;this.busy=20;let o=Math.max(0,Math.ceil((t-n-this.cx+this.half)/a)),c=Math.min(r-1,Math.floor((t+n-this.cx+this.half)/a)),l=Math.max(0,Math.ceil((e-n-this.cz+this.half)/a)),h=Math.min(r-1,Math.floor((e+n-this.cz+this.half)/a));for(let u=l;u<=h;u++)for(let f=o;f<=c;f++){let d=Math.hypot(this.wx(f)-t,this.wz(u)-e);d<=n&&s(u*r+f,d)}}add(t,e,n,s){this.near(t,e,n,(r,a)=>{let o=1-a*a/(n*n);this.h[r]+=s*o*o*this.mask[r]})}slump(t,e,n,s){let r=this.n,a=this.h,o=this.v,c=e*this.dx;this.tick+=t*150;let l=Math.min(8,Math.floor(this.tick));for(this.tick-=Math.floor(this.tick);l-- >0;)for(let f=1;f<r-1;f++)for(let d=1;d<r-1;d++){let p=f*r+d,_=a[p]-a[p+1];if(_>c||_<-c){let x=(_>0?_-c:_+c)*.24;a[p]-=x,a[p+1]+=x,o[p]=Math.min(1,o[p]+Math.abs(x)*6)}if(_=a[p]-a[p+r],_>c||_<-c){let x=(_>0?_-c:_+c)*.24;a[p]-=x,a[p+r]+=x,o[p]=Math.min(1,o[p]+Math.abs(x)*6)}}let h=Math.exp(-n*t),u=Math.exp(-s*t);for(let f=0;f<a.length;f++)a[f]*=this.mask[f]>0?h:.8,o[f]*=u}ooze(t,e,n){let s=e*t/(this.dx*this.dx),r=Math.max(1,Math.ceil(s/.2)),a=s/r,o=this.n;for(let h=0;h<r;h++){let u=this.h,f=this.tmp;for(let d=1;d<o-1;d++)for(let p=1;p<o-1;p++){let _=d*o+p;f[_]=u[_]+a*(u[_-1]+u[_+1]+u[_-o]+u[_+o]-4*u[_])}this.h=f,this.tmp=u}let c=Math.exp(-n*t),l=this.h;for(let h=0;h<l.length;h++)l[h]*=this.mask[h]>0?c:.8}ripple(t,e,n){let s=Math.max(1,Math.ceil(e*t/(this.dx*.6))),r=t/s,a=e*e/(this.dx*this.dx),o=this.n,c=this.h,l=this.v,h=Math.exp(-n*r);for(let u=0;u<s;u++){for(let f=1;f<o-1;f++)for(let d=1;d<o-1;d++){let p=f*o+d;l[p]=(l[p]+r*a*(c[p-1]+c[p+1]+c[p-o]+c[p+o]-4*c[p]))*h}for(let f=0;f<c.length;f++)c[f]=Math.max(-.35,Math.min(.35,c[f]+l[f]*r))*(this.mask[f]>0?1:.9)}}};var dd=.04,gx=[{name:"torso",parent:-1,pivot:[0,.72,0],at:[0,.31,0],size:[.56,.62,.32]},{name:"head",parent:0,pivot:[0,.62,0],at:[0,.23,0],size:[.5,.46,.46]},{name:"armL",parent:0,pivot:[.385,.56,0],at:[0,-.25,0],size:[.2,.62,.24]},{name:"armR",parent:0,pivot:[-.385,.56,0],at:[0,-.25,0],size:[.2,.62,.24]},{name:"legL",parent:-1,pivot:[.14,.72,0],at:[0,-.36,0],size:[.26,.72,.28]},{name:"legR",parent:-1,pivot:[-.14,.72,0],at:[0,-.36,0],size:[.26,.72,.28]},{name:"hair",parent:1,pivot:[0,0,0],at:[0,.4,-.015],size:[.55,.18,.53]},{name:"hairBack",parent:1,pivot:[0,0,0],at:[0,.23,-.21],size:[.55,.3,.14]},{name:"tail",parent:1,pivot:[0,.38,-.29],at:[0,-.17,-.04],size:[.17,.4,.15]}],mn=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},fd=i=>{let t=mn(-.13,-.2,i[1]),e=1.06-.16*mn(.2,-.1,i[1])+.24*t;i[0]*=e,i[2]=i[2]*e+.035*t},pd=i=>{let t=mn(-.08,-.17,i[1]),e=.86+.3*mn(.2,-.02,i[1])*(1-t)+.12*t;i[0]*=e,i[2]*=e},md=i=>t=>{let e=(.27-t[1])/.54,n=.32+.8*mn(.08,.4,e)-.8*mn(.5,1,e);t[0]=t[0]*n+i*(.1*Math.sin(e*2.2)-.05),t[2]*=n},xx=[{name:"torso",parent:-1,pivot:[0,.42,0],at:[0,.29,0],size:[.5,.6,.38],round:.15,shape:i=>{let t=(i[1]+.3)/.6,e=1.08-.4*mn(.05,1,t)+.1*mn(.3,0,t);i[0]*=e,i[2]*=e}},{name:"head",parent:0,pivot:[0,.55,0],at:[0,.32,.01],size:[.7,.64,.64],round:.29,shape:i=>{let t=1-.1*mn(0,-.32,i[1]);i[0]*=t,i[2]*=t}},{name:"armL",parent:0,pivot:[.2,.47,0],at:[.015,-.19,0],size:[.17,.46,.17],round:.084,shape:pd},{name:"armR",parent:0,pivot:[-.2,.47,0],at:[-.015,-.19,0],size:[.17,.46,.17],round:.084,shape:pd},{name:"legL",parent:-1,pivot:[.12,.5,0],at:[0,-.25,0],size:[.19,.5,.2],round:.085,shape:fd},{name:"legR",parent:-1,pivot:[-.12,.5,0],at:[0,-.25,0],size:[.19,.5,.2],round:.085,shape:fd},{name:"hair",parent:1,pivot:[0,0,0],at:[0,.41,-.035],size:[.775,.7,.74],round:.31,shape:i=>{let[t,e,n]=i,s=.02+.05*Math.cos(t*13+.9)-.022*Math.cos(t*33)-mn(.19,.3,Math.abs(t))*.34,r=mn(s+.015,s-.03,e)*mn(.04,.2,n);i[2]=n+(.02-n)*r,i[0]=t*(1-.18*r);let a=mn(-.12,-.34,e);i[0]*=1-.1*a,i[2]=i[2]*(1-.06*a)}},{name:"hairBack",parent:1,pivot:[0,0,0],at:[0,.2,-.16],size:[.58,.36,.38],round:.17,shape:i=>{let t=1-.25*mn(0,-.18,i[1]);i[0]*=t}},{name:"tail",parent:1,pivot:[.33,.45,-.1],at:[.055,-.2,0],size:[.27,.54,.25],round:.115,shape:md(1)},{name:"tailR",parent:1,pivot:[-.33,.45,-.1],at:[-.055,-.2,0],size:[.27,.54,.25],round:.115,shape:md(-1)}],en=ln?xx:gx,cM=en[0].pivot[1]+en[2].pivot[1],Vr=Object.fromEntries(en.map((i,t)=>[i.name,t])),ls=[{n:"px",u:2,v:1,w:0,du:-1,dv:-1,out:1},{n:"nx",u:2,v:1,w:0,du:1,dv:-1,out:-1},{n:"py",u:0,v:2,w:1,du:1,dv:1,out:1},{n:"ny",u:0,v:2,w:1,du:1,dv:-1,out:-1},{n:"pz",u:0,v:1,w:2,du:1,dv:-1,out:1},{n:"nz",u:0,v:1,w:2,du:-1,dv:-1,out:-1}];function zi(i,t,e,n){let s=[0,0,0];s[t.u]=(e-.5)*i.size[t.u]*t.du,s[t.v]=(n-.5)*i.size[t.v]*t.dv,s[t.w]=.5*i.size[t.w]*t.out;let r=i.round,a=s.map((c,l)=>{let h=i.size[l]/2-r;return Math.max(-h,Math.min(h,c))}),o=Math.hypot(s[0]-a[0],s[1]-a[1],s[2]-a[2]);for(let c=0;c<3;c++)s[c]=a[c]+(s[c]-a[c])*r/o;return i.shape(s),s}var re=(()=>{let t=[];en.forEach((r,a)=>ls.forEach((o,c)=>t.push({pi:a,fi:c,nu:Math.max(3,Math.round(r.size[o.u]/dd)),nv:Math.max(3,Math.round(r.size[o.v]/dd))})));let e=0,n=0,s=0;for(let r of[...t].sort((a,o)=>o.nv-a.nv))e+r.nu>128&&(e=0,n+=s,s=0),r.x=e,r.y=n,e+=r.nu,s=Math.max(s,r.nv);return{w:128,h:Math.ceil((n+s)/4)*4,tiles:t}})(),tl=class{constructor(t){this.rnd=t;let e=this.n=re.tiles.reduce((s,r)=>s+r.nu*r.nv,0);this.part=new Uint8Array(e),this.pos=new Float32Array(e*3),this.slot=new Uint32Array(e),this.world=new Float32Array(e*3),this.vary=new Float32Array(e),this.sand=new Float32Array(e),this.wet=new Float32Array(e),this.honey=new Float32Array(e),this.runT=0,this.gather=0,this.drops=[],this.pixels=new Uint8Array(re.w*re.h*4),this.range=en.map(()=>[e,0]);let n=0;for(let s of re.tiles){let r=en[s.pi],a=ls[s.fi];this.range[s.pi][0]=Math.min(this.range[s.pi][0],n);for(let o=0;o<s.nv;o++)for(let c=0;c<s.nu;c++,n++){let l=[0,0,0];ln?l=zi(r,a,c/(s.nu-1),o/(s.nv-1)):(l[a.u]=(c/(s.nu-1)-.5)*r.size[a.u]*a.du,l[a.v]=(o/(s.nv-1)-.5)*r.size[a.v]*a.dv,l[a.w]=.5*r.size[a.w]*a.out),this.part[n]=s.pi,this.slot[n]=((s.y+o)*re.w+s.x+c)*4,this.pos[n*3]=l[0],this.pos[n*3+1]=l[1],this.pos[n*3+2]=l[2],this.vary[n]=t()}this.range[s.pi][1]=n}}update(t,e,n,s,r){let{n:a,part:o,pos:c,world:l,sand:h,wet:u,honey:f,vary:d}=this,p=n.kind==="honey",_=1-Math.exp(-s.stickRate*t),x=1-Math.exp(-3*t),m=1-Math.exp(-1.6*t),v=(1+s.washMove*r)*t,w=s.washRate*v,b=s.washHoney*v,S=t/s.dryTime,y=0,g=0,M=0,P=0;for(let A=0;A<a;A++){h[A]>.25&&M++,f[A]>.15&&P++;let D=e[o[A]].elements,z=A*3,V=c[z],R=c[z+1],F=c[z+2],I=l[z]=D[0]*V+D[4]*R+D[8]*F+D[12],L=l[z+1]=D[1]*V+D[5]*R+D[9]*F+D[13],G=l[z+2]=D[2]*V+D[6]*R+D[10]*F+D[14];if(n.gooAt&&L<.4&&L<n.gooAt(I,G)){p?(f[A]+=(1-f[A])*_,h[A]>.5&&(h[A]+=(.5-h[A])*m),u[A]-=u[A]*x):(h[A]+=(.8+.2*Math.max(u[A],Math.min(1,f[A]*3))-h[A])*_,f[A]>.3&&(f[A]+=(.3-f[A])*m),u[A]+=(.28-u[A])*x);continue}if(n.waterAt&&L<.6){let B=L-n.waterAt(I,G);if(B<.14){let H=(B<0?1:.4)*(.6+.8*d[A]),Y=Math.min(h[A],w*H),et=Math.min(f[A],b*H);h[A]-=Y,y+=Y,f[A]-=et,g+=et,u[A]=1;continue}}u[A]>0&&(u[A]=Math.max(0,u[A]-S*(.6+.8*d[A])))}return this.sandy=M/a,this.sticky=P/a,this.took={sand:y/a,honey:g/a},this.sticky>0&&this.run(t,s,n),this.took}run(t,e,n){if(this.runT+=t,this.runT<.05)return;let s=Math.min(.1,this.runT)*e.honeyRun;this.runT=0;let{honey:r,world:a,vary:o}=this,c=0;for(let l of re.tiles){let h=l.nu*l.nv,u=c;if(c+=h,l.fi===2||l.fi===3){if(ln)for(let m=u;m<c;m++)r[m]>e.honeyFilm&&(r[m]-=(r[m]-e.honeyFilm)*Math.min(1,s*1.1));continue}let f=a[u*3+1],d=a[(u+h-l.nu)*3+1],p=f-d;if(Math.abs(p)<.08)continue;let _=p>0?l.nu:-l.nu,x=Math.min(1,Math.abs(p)/(l.nv*.034));for(let m=0;m<l.nu;m++){let v=.15+1.7*o[l.pi*97+l.fi*31+(m>>1)]**2,w=p>0?u+(l.nv-1)*l.nu+m:u+m,b=r[w]-1.12;b>0&&!(n.gooAt&&a[w*3+1]<0)&&(r[w]-=b,(this.gather+=b)>26&&(this.gather=0,this.drops.push([a[w*3],a[w*3+1],a[w*3+2]])));for(let S=1;S<l.nv;S++){let y=w-_,g=r[y]-e.honeyFilm;if(g>0){let M=Math.min(g,s*9*v*x*g*(.4+g));r[y]-=M,r[w]+=M}w=y}}}}speckle(t,e,n,s){let r=s==="honey"?this.honey:this.sand;for(let a=0;a<t;a++){let o=-1;for(let d=0;d<12&&o<0;d++){let p=Math.floor(this.rnd()*this.n),_=this.world[p*3+1];_>e&&_<e+(n-e)*this.rnd()&&(o=p)}if(o<0)continue;let c=.045+.06*this.rnd(),l=this.pos,h=o*3,[u,f]=this.range[this.part[o]];for(let d=u;d<f;d++){let p=Math.hypot(l[d*3]-l[h],l[d*3+1]-l[h+1],l[d*3+2]-l[h+2]);p<c&&(r[d]=Math.max(r[d],.8*(1-(p/c)**3)))}}}douse(t,e){for(let n=0;n<this.n;n++)this.world[n*3+1]<t&&(this.wet[n]=1,this.sand[n]=Math.max(0,this.sand[n]-e*this.vary[n]),this.honey[n]=Math.max(0,this.honey[n]-e*.6*this.vary[n]))}coverage(t,e){let n=0,s=0;for(let r=0;r<this.n;r++)(!t||t(r))&&(s++,(e!=="honey"&&this.sand[r]>.25||e!=="sand"&&this.honey[r]>.15)&&n++);return s?n/s:0}toPixels(){let{pixels:t,slot:e,sand:n,wet:s,honey:r,n:a}=this;for(let o=0;o<a;o++){let c=e[o];t[c]=n[o]*255,t[c+1]=s[o]*255,t[c+2]=Math.min(255,r[o]*170),t[c+3]=255}return t}},_x=new Cn,vx=new Pe,yx=new U,Mx=new U,Sx=new U(1,1,1),jo=new Ut,gd=(i,t,e,n,s,r,a,o,c)=>(jo.compose(yx.set(e,n,s),vx.setFromEuler(_x.set(r,a,o,"YXZ")),c||Sx),t?i.multiplyMatrices(t,jo):i.copy(jo)),el=class{constructor(){this.pivots=en.map(()=>new Ut),this.mats=en.map(()=>new Ut),this.root=new Ut,this.t=0,this.phase=0,this.up=0,this.swim=0,this.air=0,this.deep=0,this.stretch=0,this.stretchV=0,this.push=0,this.stride=0,this.tail=0,this.tailV=0}kick(t){this.stretchV+=t}update(t,e){this.t+=t;let n=(S,y,g)=>S+(y-S)*(1-Math.exp(-g*t)),s=(S,y,g)=>Math.min(g,Math.max(y,S)),r=e.goo>.1,a=e.water>.5,o=this.t;this.up=n(this.up,e.spit?1:r?s((e.goo-(ln?.2:.45))/(ln?.25:.35),0,1):0,7),this.swim=n(this.swim,a?1:0,8),this.air=n(this.air,!e.grounded&&!r&&!a?1:0,12),this.deep=n(this.deep,s((e.goo-1)/.4,0,1),6),this.push=n(this.push,0,6),this.stride=n(this.stride,s(e.speed/3.2,0,1),12),this.phase+=t*(r?2.2+e.speed*3:a?5:e.speed*2.9);let c=Math.max(1,Math.ceil(t/.012)),l=t/c;for(let S=0;S<c;S++)this.stretchV+=(-this.stretch*190-this.stretchV*15)*l,this.stretch=s(this.stretch+this.stretchV*l,-.3,.25),this.tailV+=(-(this.tail-s(-e.vy*.12+e.speed*.13,-1.3,1.6))*90-this.tailV*9)*l,this.tail+=this.tailV*l;let h=1+this.stretch,u=1-this.stretch*.45,f=r?Math.sin(o*9)*(.02+.09*this.push+.03*this.stride):0,d=Math.sin(this.phase),p=Math.cos(this.phase),_=Math.sin(o*2.2)*.012;gd(this.root,null,e.x,e.y,e.z,(r?.03:.09)*this.stride+(e.spit?Math.sin(o*9)*.3:0),e.yaw,f,Mx.set(u,h,u));let x=this.pivots,m=(S,y,g,M)=>{let P=Vr[S],A=en[P];gd(x[P],A.parent<0?this.root:x[A.parent],...A.pivot,y,g,M)};m("torso",_+this.swim*.12*this.stride,f*1.5,0),m("head",-.3*this.deep-this.swim*.1-_+this.air*s(-e.vy*.03,-.15,.25),Math.sin(o*.7)*.12*(1-this.stride),f*-1.2);let v=1-Math.max(this.up,this.swim),w=Math.sin(o*6.5)*.22*this.up,b=this.push*.55;for(let S of[1,-1]){let y=S*d,g=v*(y*.85*this.stride+_)-this.up*(2.85+b*.5-w*S)-this.swim*(.75+p*S*.5),M=S*((ln?.2:.05)+v*this.air*1.25+this.up*(ln?.66+.25*this.push:.42+.3*this.push)+this.swim*(.75+.25*d));m(S>0?"armL":"armR",g,0,M);let P=this.swim*d*S*.55+(1-this.swim)*(-y*(r?.16:.85)*(r?.4+this.stride+this.push:this.stride))+this.air*S*.35;m(S>0?"legL":"legR",P,0,S*.02)}if(m("hair",0,0,0),m("hairBack",0,0,0),ln)for(let S of[1,-1])m(S>0?"tail":"tailR",s(this.tail,-.5,1.4)*.7,0,S*(.22+s(this.tail,-.4,1.5)*.55+Math.sin(this.phase*2+S)*.07*this.stride));else m("tail",.12+s(this.tail,-.5,2.2),0,Math.sin(this.phase)*.18*this.stride);en.forEach((S,y)=>{this.mats[y].copy(x[y]).multiply(jo.makeTranslation(...S.at))})}};var ki=(i,t,e)=>Math.min(e,Math.max(t,i)),Xc=(i,t,e)=>i+(t-i)*e;function cn(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var nl=class{constructor(t=7){this.rnd=cn(t),this.goo=Object.fromEntries(Yn.map(e=>[e.kind,new Vs(e.x,e.z,5.2,100,e.inside)])),this.water=new Vs(He.x,He.z,4.6,72,Ae),this.murk=new Vs(He.x,He.z,4.6,40,Ae),this.coat=new tl(this.rnd),this.pose=new el,this.events=[],this.time=0,this.p={x:Gs.x,y:0,z:Gs.z,vx:0,vy:0,vz:0,yaw:Gs.yaw,grounded:!0,goo:0,kind:null,water:0,spit:!1},this.lag=0,this.tapT=9,this.coyote=0,this.want=0,this.heldT=0,this.underT=0,this.bubbleT=0,this.stepD=0,this.air=0,this.stirred=0,this.happy=0,this.drip=0,this.duck=0,this.dirty=!1,this.murkHoney=0,this.washing=0,this.trickle=0,this.gooAt=Object.fromEntries(Yn.map(e=>[e.kind,(n,s)=>e.level(n,s)+this.goo[e.kind].sample(n,s)])),this.waterAt=(e,n)=>He.y+this.water.sample(e,n),this.pose.update(1/60,this.body()),this.coat.update(0,this.pose.mats,{},ge,0)}body(){let t=this.p;return{x:t.x,y:t.y+this.lag,z:t.z,yaw:t.yaw,speed:Math.hypot(t.vx,t.vz),vy:t.vy,goo:t.goo,water:t.water,grounded:t.grounded,spit:t.spit}}emit(t,e){this.events.push({type:t,x:this.p.x,y:this.p.y,z:this.p.z,...e})}blocked(t,e,n,s,r){let a=this.p,o=Math.hypot(n,s)||1,c=t+n/o*Qo,l=e+s/o*Qo;if(Math.hypot(t-Tt.x,e-Tt.z)>qn)return Math.hypot(t-Tt.x,e-Tt.z)>Math.hypot(a.x-Tt.x,a.z-Tt.z);if(Math.max(Ge(t,e),Ge(c,l))>a.y+r)return!0;for(let h of Wc){let u=Math.hypot(t-h.x,e-h.z),f=Math.hypot(a.x-h.x,a.z-h.z);if(u<h.r+Qo&&u<f&&a.y<h.h-.02)return!0}return!1}walk(t,e,n){if(!t&&!e)return!0;let s=this.p;for(let r of[0,.5,-.5,1,-1,1.4,-1.4]){let a=Math.cos(r),o=Math.sin(r),c=r?a*.9:1,l=(t*a-e*o)*c,h=(t*o+e*a)*c;if(!this.blocked(s.x+l,s.z+h,l,h,n))return s.x+=l,s.z+=h,r===0}return!1}step(t,e){this.events.length=0,this.time+=t;let n=this.p,s=Dn(n.x,n.z),r=Ae(n.x,n.z)>0,a=s?ge[s.kind]:null,o=n.goo,c=n.kind,l=n.water,h=n.vy,u=n.grounded;n.goo=s&&!n.spit?Math.max(0,s.level(n.x,n.z)-n.y):0,n.kind=n.goo>0?s.kind:null,n.water=r?Math.max(0,He.y-n.y):0;let f=n.goo,d=n.water;this.want=e.jump?.13:Math.max(0,this.want-t),this.heldT=e.held?this.heldT+t:0,this.heldT>.5&&(this.heldT=0,this.want=.13),this.tapT+=t,this.coyote=n.grounded?.1:Math.max(0,this.coyote-t);let p=e.x||0,_=e.z||0,x=Math.hypot(p,_);x>1&&(p/=x,_/=x);let m=f>0?ge.walkSpeed/(1+(1/a.speed-1)/.85*f):d>.2?Xc(ge.walkSpeed,ge.swimSpeed,ki(d/.9,0,1)):ge.walkSpeed;if(!n.spit){let I=1-Math.exp(-(f>0?9:d>.6?4.5:n.grounded?14:5)*t);if(n.vx+=(p*m-n.vx)*I,n.vz+=(_*m-n.vz)*I,x>.05){let L=Math.atan2(p,_)-n.yaw;L=Math.atan2(Math.sin(L),Math.cos(L)),n.yaw+=L*(1-Math.exp(-(f>.4?5:12)*t))}}let v=f>0||d>0||n.grounded?.36:.12,w=n.spit?(n.x+=n.vx*t,n.z+=n.vz*t,!0):this.walk(n.vx*t,n.vz*t,v),b=f>0&&x>.3&&s.inside(n.x+p*.6,n.z+_*.6)<0;if(!w&&!f&&!d&&(n.vx*=.8,n.vz*=.8),this.want>0&&!n.spit)if(f>0&&f>a.popDepth&&!n.grounded){if(this.tapT>=ge.tapGap){let I=ki(f/ri,0,1),L=Xc(a.tapLift,a.tapLiftDeep,I)*(b?ge.rimHelp:1);n.vy=Math.max(n.vy,L*a.drag),this.tapT=0,this.want=0,this.underT=0,this.pose.kick(1.5),this.pose.push=1,this.goo[s.kind].add(n.x,n.z,.95,.07),this.churn(s,.8,.5),this.emit("heave",{deep:I,kind:s.kind})}}else f>0?(n.vy=ge.jumpSpeed*a.popJump,this.want=0,this.tapT=0,n.grounded=!1,this.coyote=0,n.y=Math.max(n.y,s.level(n.x,n.z)-.02),this.pose.kick(2.4),this.pose.push=1,this.happy=1.2,this.goo[s.kind].add(n.x,n.z,.8,.1),this.churn(s,.8,1),this.emit("pop",{depth:f,kind:s.kind})):d>.35&&!(n.grounded&&d<.6)?this.duck<=0&&d<1.65&&(n.vy=5.1,this.want=0,this.tapT=0,this.duck=1.7,this.pose.kick(1.4),this.emit("stroke",{}),this.water.add(n.x,n.z,.8,-.1)):(n.grounded||this.coyote>0)&&(n.vy=ge.jumpSpeed,this.want=0,this.tapT=0,n.grounded=!1,this.coyote=0,this.pose.kick(1.8),this.emit("jump",{wet:d>0}));let S=Ge(n.x,n.z);if(n.spit)n.vy-=ge.gravity*t,n.vy<0&&!Dn(n.x,n.z)&&n.y<=S+.02&&(n.spit=!1),n.vy<0&&n.y<-.45&&(n.spit=!1);else if(f>0&&n.y>S){let I=Xc(a.sinkShallow,a.sinkDeep,ki(f/ri,0,1))*Math.min(1,this.tapT/Math.max(.01,a.tapHold));n.vy+=(-I-n.vy)*(1-Math.exp(-a.drag*t))}else if(d>0){this.duck=d>ge.duckDepth?0:Math.max(0,this.duck-t);let I=this.duck>0&&n.vy<.5?.45:1;n.vy+=(-ge.gravity+ge.gravity*Math.min(1.6,d/ge.floatDepth)*I)*t,n.vy*=Math.exp(-2.3*t)}else n.vy-=ge.gravity*t;n.y+=n.vy*t;let y=Ge(n.x,n.z);n.grounded=!1,(n.y<=y+.001||u&&n.vy<=0&&f===0&&d===0&&n.y-y<.12&&!Dn(n.x,n.z))&&(y>n.y+.03&&(this.lag+=n.y-y),n.y=y,n.vy<0&&(n.vy=0),n.grounded=!0,!u&&h<-3&&!o&&!l&&(this.pose.kick(h*.35),this.emit("land",{speed:-h}))),this.lag*=Math.exp(-13*t),this.air=n.grounded||f||d?0:this.air+t;let g=Dn(n.x,n.z),M=g&&!n.spit?Math.max(0,g.level(n.x,n.z)-n.y):0,P=Ae(n.x,n.z)>0?Math.max(0,He.y-n.y):0;if(M>0&&o===0){let I=Math.max(0,-n.vy);if(I>3){let L=ki(I/7,0,1.4),G=this.goo[g.kind];G.add(n.x,n.z,.8,-.3*L),this.churn(g,1.3,L),G.near(n.x,n.z,1.5,(B,H)=>{G.h[B]+=.11*L*Math.exp(-(((H-1)/.25)**2))*G.mask[B]}),this.pose.kick(-1.6*L),this.splats={n:Math.round((g.kind==="honey"?11:20)*L),at:.12,kind:g.kind,y:g.y}}this.emit("plunge",{speed:I,kind:g.kind})}if(this.splats&&(this.splats.at-=t)<=0&&(this.coat.speckle(this.splats.n,this.splats.y,1.5,this.splats.kind),this.splats=null),P>0&&l===0&&n.vy<-1.5){let I=ki(-n.vy/7,0,1.4);this.water.add(n.x,n.z,.9,-.3*I),this.coat.douse(He.y+.3+.9*I,.25*I),this.emit("splash",{speed:-n.vy})}P===0&&l>0&&(this.drip=2.5),M===0&&o>0&&this.emit("out",{depth:o,kind:c}),n.goo=M,n.kind=M>0?g.kind:null,n.water=P;let A=n.goo>ri;if(A){if(this.underT+=t,this.bubbleT-=t,this.bubbleT<=0){this.bubbleT=.35+this.rnd()*.45;let I=this.rnd()*6.28,L=this.rnd()*.3,G=n.x+Math.cos(I)*L,B=n.z+Math.sin(I)*L;this.goo[n.kind].add(G,B,.34,.16),this.emit("bubble",{x:G,z:B,y:g.level(G,B),kind:n.kind})}this.underT>ge.burpAfter&&this.burp()}else this.underT=0;if(n.goo>0&&!n.spit){let I=this.goo[n.kind],L=ki(n.vy*.07,-.24,.1)-(A?.02:.06),G=1-Math.exp(-8*t);n.kind==="sand"&&this.churn(g,.62,t*(.6+5*Math.hypot(n.vx,n.vz))),I.near(n.x,n.z,1.1,(B,H)=>{let Y=H<.55?1:(1-((H-.55)/.55)**2)**2,et=H<.42?L:L+(.05-L)*Math.min(1,(H-.42)/.25);I.h[B]+=(et-I.h[B])*Y*G*I.mask[B]})}(this.goo.honey.busy-=t)>0&&this.goo.honey.ooze(t,.05,.36),(this.goo.sand.busy-=t)>0&&this.goo.sand.slump(t,.6,.3,.11);let D=Math.hypot(n.vx,n.vz);n.water>.1&&n.water<ri+.3&&(this.stirred+=t*(D*1.6+Math.abs(n.vy)*1.5+.25),this.stirred>.35&&(this.stirred=0,this.water.add(n.x+(this.rnd()-.5)*.3,n.z+(this.rnd()-.5)*.3,.55,-.035-.02*Math.min(2,D)))),this.water.ripple(t,2.6,.9),n.grounded&&D>.6&&(this.stepD+=D*t,this.stepD>1.05&&(this.stepD=0,this.emit("step",{wet:n.water>.02,sandy:Yn[1].inside(n.x,n.z)>-1.1||Ae(n.x,n.z)>-.6,honey:this.coat.sticky>.03}))),n.goo>.15&&D>.15&&(this.stepD+=t,this.stepD>.55&&(this.stepD=0,this.emit("wade",{deep:ki(n.goo/ri,0,1),kind:n.kind}))),this.happy=Math.max(0,this.happy-t),this.drip=Math.max(0,this.drip-t),this.pose.update(t,this.body());let z=ki((D+Math.abs(n.vy))/2.5,0,1),V=n.kind||(n.spit&&n.y<0&&g?g.kind:null),R=this.coat.update(t,this.pose.mats,{kind:V,gooAt:V?this.gooAt[V]:null,waterAt:n.water>0?this.waterAt:null},ge,z);this.washing=R.sand+R.honey,this.washing>0&&(this.murk.add(n.x,n.z,1,this.washing*7),this.murkHoney+=(R.honey/this.washing-this.murkHoney)*Math.min(1,t*2.5));for(let[I,L,G]of this.coat.drops.splice(0))this.emit("drip",{x:I,y:L,z:G});if(this.trickle+=t*this.coat.sandy*(n.kind||n.water>.3?0:3+D*9+Math.abs(n.vy)*6),this.trickle>1){this.trickle=0;let I=Math.floor(this.rnd()*this.coat.n);this.coat.sand[I]>.4&&this.emit("trickle",{x:this.coat.world[I*3],y:this.coat.world[I*3+1],z:this.coat.world[I*3+2]})}this.murk.ooze(t,.16,.09);for(let I=0;I<this.murk.h.length;I++)this.murk.h[I]=Math.min(1,this.murk.h[I]);let F=Math.max(this.coat.sandy,this.coat.sticky);return F>.12&&(this.dirty=!0),this.dirty&&F<.004&&n.water<1.5&&(this.dirty=!1,this.happy=2,this.emit("clean",{})),this.mood=A||n.water>ri-.1?"shut":n.spit||n.goo>.55||this.air>.35&&n.vy<-3?"oh":this.happy>0||n.water>.4?"happy":"calm",this.events}churn(t,e,n){if(t.kind!=="sand")return;let s=this.goo.sand;s.near(this.p.x,this.p.z,e,(r,a)=>{s.v[r]=Math.min(1,s.v[r]+n*(1-a/e))})}burp(){let t=this.p,e=Dn(t.x,t.z);if(!e)return;let n=null;for(let o=0;o<32;o++){let c=o/32*Math.PI*2,l=Math.sin(c),h=Math.cos(c),u=0;for(;u<12&&e.inside(t.x+l*u,t.z+h*u)>-1;)u+=.1;let f=t.x+l*u,d=t.z+h*u;Ae(f,d)>-.4||Yn.some(p=>p!==e&&p.inside(f,d)>-.35)||Wc.some(p=>Math.hypot(p.x-f,p.z-d)<p.r+.9)||Ge(f,d)!==0||Math.hypot(f-Tt.x,d-Tt.z)>qn-.5||(!n||u<n.d)&&(n={d:u,s:l,c:h,a:c})}if(!n)return;let s=11.5,r=ge.gravity,a=(s+Math.sqrt(Math.max(0,s*s+2*r*t.y)))/r;t.vy=s,t.vx=n.s*n.d/a,t.vz=n.c*n.d/a,t.yaw=n.a,t.spit=!0,t.goo=0,t.kind=null,t.grounded=!1,this.underT=0,this.goo[e.kind].add(t.x,t.z,1.3,.3),this.churn(e,1.4,1),this.pose.kick(3),this.happy=2.5,this.emit("burp",{kind:e.kind})}};var jt=i=>new Ft(i),Rt=i=>{let t=jt(i);return`vec3(${t.r.toFixed(4)},${t.g.toFixed(4)},${t.b.toFixed(4)})`},il={value:0},bx=(()=>{let t=new Uint8Array(262144),e=cn(11),n=l=>{let h=Array.from({length:l*l},e);return(u,f)=>{let d=u/256*l,p=f/256*l,_=d|0,x=p|0,m=d-_,v=p-x,w=m*m*(3-2*m),b=v*v*(3-2*v),S=(y,g)=>h[g%l*l+y%l];return(S(_,x)*(1-w)+S(_+1,x)*w)*(1-b)+(S(_,x+1)*(1-w)+S(_+1,x+1)*w)*b}},s=[n(8),n(16),n(32)],r=[n(32),n(64),n(128)],a=[n(6),n(13),n(27)],o=(l,h,u)=>l[0](h,u)*.55+l[1](h,u)*.3+l[2](h,u)*.15;for(let l=0;l<256;l++)for(let h=0;h<256;h++){let u=(l*256+h)*4;t[u]=o(s,h,l)*255,t[u+1]=o(r,h,l)*255,t[u+2]=e()*255,t[u+3]=o(a,h,l)*255}let c=new un(t,256,256);return c.wrapS=c.wrapT=fi,c.magFilter=ye,c.minFilter=In,c.generateMipmaps=!0,c.anisotropy=4,c.needsUpdate=!0,c})(),Ex={value:bx},xd=.012,wx=(()=>{let t=new Uint8Array(262144),e=cn(77);for(let s=0;s<t.length;s++)t[s]=e()*256;let n=new un(t,256,256);return n.wrapS=n.wrapT=fi,n.magFilter=be,n.minFilter=In,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0,n})(),Tx={value:wx},Ax=new U(-16,18,14.5).normalize(),Se=i=>i.toFixed(3),Rx=i=>`vec3(${Se(i.x)}, ${Se(i.y)}, ${Se(i.z)})`,qc=`
uniform sampler2D uGrain; vec4 gG; vec4 gG2;
void grains(vec2 p) { gG = texture2D(uGrain, p * ${Se(1/(256*xd))}); gG2 = texture2D(uGrain, p.yx * ${Se(1/(256*xd*.62))} + .37); }
vec3 sandy(vec3 base) { vec3 c = base * (.85 + .20 * gG.r + .10 * gG2.r); c = mix(c, ${Rt("#96693a")}, smoothstep(.92, .95, gG.g) * .6); c = mix(c, ${Rt("#fff0cf")}, smoothstep(.90, .93, gG.b) * .5); return mix(c, ${Rt("#cf8d4a")}, smoothstep(.93, .95, gG2.g) * .45); }
float glint(vec3 w) { vec3 v = cameraPosition - w; float d = length(v); vec3 h = normalize(v / d + ${Rx(Ax)}), n = normalize(vec3(gG.r - .5, .42, gG2.b - .5)); return step(.80, gG2.a) * pow(max(dot(n, h), 0.), 90.) * smoothstep(13., 3., d); }`,yd={value:null},_d=5.2,vd=`
uniform sampler2D uHoneyH;
vec3 throughHoney(vec3 c, vec3 w) {
  vec2 q = w.xz - vec2(${Se(Me.x)}, ${Se(Me.z)}); if (max(abs(q.x), abs(q.y)) > ${Se(_d-.1)}) return c;
  float d = ${Se(Me.y)} + (texture2D(uHoneyH, q / ${Se(_d*2)} + .5).r - .502) * .8 - w.y; if (d <= 0.) return c;
  float path = d / max(.38, normalize(cameraPosition - w).y);
  vec3 glow = mix(${Rt("#eda21c")}, ${Rt("#b8690a")}, smoothstep(0., 2.4, path)) * vec3(1.02, 1.06, 1.);
  return c * .66 * exp(-path * vec3(1.5, 2.9, 9.)) + glow * (1. - exp(-path * 2.6));
}`,Cx=`
uniform sampler2D uNoise; uniform float uTime;
vec3 bumpIt(vec3 n, vec3 p, float h) {
  vec3 sx = dFdx(p), sy = dFdy(p), r1 = cross(sy, n), r2 = cross(n, sx); float det = dot(sx, r1) * (gl_FrontFacing ? 1. : -1.);
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2); return normalize(abs(det) * n - g);
}
// The bright windows you always see reflected in something wet and thick: one ahead of the viewer for flat surfaces, one up to the left for her
float pane(vec3 r, vec3 at, vec2 size) { vec3 x = normalize(cross(vec3(0., 1., 0.), at)), y = cross(at, x); if (dot(r, at) < 0.) return 0.; vec2 q = abs(vec2(dot(r, x), dot(r, y))) / size; float d = pow(pow(q.x, 4.) + pow(q.y, 4.), .25); return smoothstep(1., .72, d); }
float gloss(vec3 n, vec3 v) { vec3 r = reflect(-v, n); return pane(r, normalize(vec3(-.30, .60, -.74)), vec2(.34, .13)) + .55 * pane(r, normalize(vec3(.46, .50, -.74)), vec2(.10, .12)) + pane(r, normalize(vec3(-.50, .72, .48)), vec2(.30, .22)); }`;function Ve(i,{uniforms:t={},vPars:e="",vMain:n="",fPars:s="",color:r="",rough:a="",bump:o="",end:c="",key:l}){return i.onBeforeCompile=h=>{Object.assign(h.uniforms,{uNoise:Ex,uTime:il,uGrain:Tx,uHoneyH:yd},t),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
`+Cx+s).replace("#include <color_fragment>",`#include <color_fragment>
`+r).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+a).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+o).replace("#include <opaque_fragment>",c+`
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>l,i}var Ws=class{constructor(t,e){this.sim=e;let n=this.renderer=new Zo({canvas:t,antialias:!0,powerPreference:"high-performance"});n.shadowMap.enabled=!0,n.shadowMap.type=ts,n.toneMapping=Tr,n.toneMappingExposure=1.08,this.scale=Math.min(2,window.devicePixelRatio||1);let s=this.scene=new Li;s.fog=new Ki(13625070,30,66),this.camera=new sn(50,1,.1,140),this.sky(),this.lights(),this.ground(),this.hills(),this.plants(),this.mirror(),this.honey(),this.quicksand(),this.water(),this.girl(),this.bits(),this.goop(),this.bees(),this.resize()}resize(t=window.innerWidth,e=window.innerHeight){this.renderer.setPixelRatio(this.scale),this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=t<e?64:50,this.camera.updateProjectionMatrix()}sky(){let t=new an({side:Ie,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 d; void main(){ vec3 n = normalize(d); float y = n.y; vec3 c = mix(${Rt("#dcecea")}, ${Rt("#7fc0e6")}, smoothstep(-.02, .28, y)); c = mix(c, ${Rt("#3f8fd0")}, smoothstep(.22, .85, y));
        float s = max(0., dot(n, normalize(vec3(-.55, .62, .5)))); c += vec3(1., .82, .55) * (pow(s, 6.) * .12 + pow(s, 420.) * 3.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`}),e=new Kt(new Gn(100,24,16),t);e.renderOrder=-1,this.scene.add(e),this.dome=e;let n=new Li;n.add(new Kt(new Gn(40,24,16),t));let s=new Kt(new gi(40,24),new vn({color:10135658}));s.rotation.x=-Math.PI/2,s.position.y=-3,n.add(s);let r=new vi(this.renderer);this.scene.environment=r.fromScene(n,.02).texture,this.scene.environmentIntensity=.55,r.dispose();let a=new dn(new yn(1,1,1),new vn({color:16777215,transparent:!0,opacity:.82,fog:!1}),26),o=cn(5),c=new Ut;for(let l=0;l<26;l++){let h=l%9,u=h/9*6.28+.3;c.makeScale(6+o()*7,1.1,4+o()*5),c.setPosition(Tt.x+Math.cos(u)*58+o()*9,24+h%3*4+(o()<.4?1:0),Math.sin(u)*58+o()*9),a.setMatrixAt(l,c)}this.clouds=a,a.frustumCulled=!1,this.scene.add(a)}lights(){let t=this.sun=new wr(16771524,3.1);t.position.set(Tt.x-17.6,19.8,Tt.z+15.95),t.target.position.set(Tt.x,0,Tt.z),t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let e=t.shadow.camera;e.left=e.bottom=-17,e.right=e.top=17,e.near=4,e.far=58,t.shadow.bias=-6e-4,t.shadow.normalBias=.035,t.shadow.radius=3,this.scene.add(t,t.target,new Sr(13625599,9149013,.55))}get lawn(){return`vec2 px = floor(vW.xz * 8.) / 8.; vec4 nA = texture2D(uNoise, px * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, px * .43 + .3);
        vec3 grass = mix(${Rt("#5f9c3c")}, ${Rt("#86bf4e")}, smoothstep(.3, .7, nA.r)); grass *= .86 + .3 * nC.g; grass = mix(grass, ${Rt("#a9c65a")}, step(.72, nC.b) * .25);`}height(t,e){return 0}get groundMore(){return["","",""]}ground(){let t=this.fineness||236,e=17.4,n=e*2/t,s=[],r=[],a=[],o=[],c=[];for(let f=0;f<=t;f++)for(let d=0;d<=t;d++){let p=Tt.x-e+d*n,_=Tt.z-e+f*n;for(let w of Yn){let b=w.inside(p,_)-.06;if(Math.abs(b)<n*.52){let S=Math.hypot(p-w.x,_-w.z),y=(S+b)/S;p=w.x+(p-w.x)*y,_=w.z+(_-w.z)*y}}let x=Me.inside(p,_),m=ke.inside(p,_),v=Ae(p,_);s.push(p,x>0||m>0||v>0?Ge(p,_):this.height(p,_),_),r.push(x),a.push(m),o.push(v)}for(let f=0;f<t;f++)for(let d=0;d<t;d++){let p=f*(t+1)+d,_=p+t+1;c.push(p,_,p+1,_,_+1,p+1)}let l=new ie;for(let[f,d,p]of[["position",s,3],["aHoney",r,1],["aSand",a,1],["aPool",o,1]])l.setAttribute(f,new Et(d,p));l.setIndex(c),l.computeVertexNormals();let h=this.groundMat=Ve(new fn({roughness:.95}),{key:"ground",vPars:"attribute float aHoney; attribute float aSand; attribute float aPool; varying vec3 vIn; varying vec3 vW;"+this.groundMore[0],vMain:"vIn = vec3(aHoney, aSand, aPool); vW = (modelMatrix * vec4(position, 1.)).xyz;"+this.groundMore[1],fPars:this.groundMore[2]+"varying vec3 vIn; varying vec3 vW; float gSand; float gWax; float gSyrup; float gHex;"+qc+vd+`
        float hex(vec2 p) { vec2 s = vec2(1., 1.7320508), a = mod(p, s) - s * .5, b = mod(p - s * .5, s) - s * .5, g = abs(dot(a, a) < dot(b, b) ? a : b); return .5 - max(dot(g, s * .5), g.x); }`,color:`
        ${this.lawn}
        float edge = (nA.a - .5) * .9 + (nC.b - .5) * .3;
        // dry sand round the quicksand and the water
        gSand = max(smoothstep(-1.55, -1.1, vIn.y + edge * 1.3), smoothstep(-.8, -.5, vIn.z + edge)); grains(vW.xz);
        vec3 dry = sandy(mix(${Rt("#efcf92")}, ${Rt("#f8e2b2")}, nB.r)) * (.92 + .12 * nA.g); vec3 c = mix(grass, dry, gSand); c *= 1. - .3 * smoothstep(-.1, .1, vIn.y);
        // honeycomb round the honey: wax walls, some cells still full
        gWax = smoothstep(-1.02, -.98, vIn.x + (nC.b - .5) * .34); gHex = hex(vW.xz * 3.1); vec2 cell = floor(vW.xz * 1.55 + .5); float full = step(.5, texture2D(uNoise, cell * .137 + .05).b);
        float wall = smoothstep(.10, .05, gHex); vec3 wax = mix(mix(${Rt("#e2a93c")}, ${Rt("#c07a10")}, full), ${Rt("#f3cd72")}, wall) * (.9 + .2 * nB.g); c = mix(c, wax, gWax);
        // honey that has slopped over the edge
        gSyrup = smoothstep(-.02, .05, vIn.x + .10 + (texture2D(uNoise, vW.xz * .23).r - .5) * 1.1) * step(0., vIn.x + 1.); c = mix(c, ${Rt("#d17c0c")}, gSyrup * .88); gSyrup = max(gSyrup, gWax * full * (1. - wall) * .8);
        if (vIn.z > -.15) { float dep = clamp(-(vW.y + ${Se(-He.y)}) / 2.2, 0., 1.); vec2 q = vW.xz * .16;
          float ca = texture2D(uNoise, q + uTime * vec2(.011, .006)).r - texture2D(uNoise, q * 1.17 - uTime * vec2(.008, .012) + .4).r; ca = pow(1. - clamp(abs(ca) * 5.5, 0., 1.), 4.);
          c = mix(c, c * vec3(.62, .93, .98), smoothstep(0., .5, dep)) + ca * .4 * smoothstep(.02, .2, dep) * vec3(.8, 1., .95); }
        diffuseColor.rgb = c;`,rough:"roughnessFactor = mix(roughnessFactor, .12, gSyrup);",bump:"normal = bumpIt(normal, -vViewPosition, (gG.r * .0035 * gSand + smoothstep(.02, .12, gHex) * -.018 * gWax * (1. - gSyrup)) * smoothstep(16., 4., length(vViewPosition)));",end:"outgoingLight += glint(vW) * gSand * (1. - gWax) * 2.5; outgoingLight = throughHoney(outgoingLight, vW);"}),u=this.groundMesh=new Kt(l,h);u.receiveShadow=!0,this.scene.add(u)}blockMat(t,e,n){return Ve(new fn({roughness:.95}),{key:t,vPars:"varying vec3 vW; varying vec3 vN; varying float vTop;",vMain:`vec4 wp = vec4(position, 1.);
#ifdef USE_INSTANCING
wp = instanceMatrix * wp;
vTop = (.5 - position.y) * length(instanceMatrix[1].xyz);
#endif
vW = (modelMatrix * wp).xyz; vN = normal;`,fPars:"varying vec3 vW; varying vec3 vN; varying float vTop;",color:`vec3 sP = floor(vW * 8. + .01) / 8.; vec4 nA = texture2D(uNoise, vec2(sP.x + sP.y * .7, sP.z + sP.y * 1.3) * .43 + .3), nL = texture2D(uNoise, sP.xz * .11);
        ${e?`vec3 grass = mix(${Rt("#5f9c3c")}, ${Rt("#86bf4e")}, smoothstep(.3, .7, nL.r)) * (.86 + .3 * nA.g), dirt = mix(${Rt("#8a6040")}, ${Rt("#a97a50")}, nA.g); diffuseColor.rgb = mix(dirt, grass, step(vTop, .12 + .22 * nA.b));`:n?`vec3 an = abs(vN); vec2 hp = (an.y > .5 ? vW.xz : an.x > .5 ? vW.zy : vW.xy) * 3.4; vec2 hs = vec2(1., 1.7320508), ha = mod(hp, hs) - hs * .5, hb = mod(hp - hs * .5, hs) - hs * .5, hg = abs(dot(ha, ha) < dot(hb, hb) ? ha : hb); float he = .5 - max(dot(hg, hs * .5), hg.x); diffuseColor.rgb = mix(${Rt("#c67a12")}, ${Rt("#f5cf74")}, smoothstep(.13, .07, he)) * (.86 + .24 * nA.g);`:"diffuseColor.rgb *= .78 + .4 * nA.g + .1 * nA.b;"}`})}hills(){let t=[];for(let r=-23;r<20;r++)for(let a=-18;a<26;a++){let o=(a+.5)*1.5,c=(r+.5)*1.5,l=Math.hypot(o-Tt.x,c-Tt.z);if(l<qn-.8||l>30)continue;let h=Ge(o,c);(h>0||l>16)&&t.push([o,c,Math.max(.02,h)])}let n=new dn(new yn(1,1,1),this.blockMat("hill",!0),t.length),s=new Ut;t.forEach(([r,a,o],c)=>{s.makeScale(1.5,o+1,1.5),s.setPosition(r,(o-1)/2,a),n.setMatrixAt(c,s)}),n.receiveShadow=!0,n.castShadow=!0,this.scene.add(n)}plants(){let t=[],e=cn(21),n=(l,h,u,f,d,p,_,x=0)=>t.push([l,h,u,f,d,p,jt(_),x]);for(let l of os){n(l.x,l.h/2,l.z,.46*l.s,l.h,.46*l.s,"#7a5436");let h=["#4f8f3a","#5da045","#6cb04e"],u=(f,d,p,_,x)=>n(l.x+f*l.s,l.h+d*l.s,l.z+p*l.s,_*l.s,_*.8*l.s,_*l.s,h[x%3]);u(0,.1,0,1.9,0),u(.55,.5,.4,1.2,1),u(-.6,.35,-.3,1.25,2),u(.1,.95,-.1,1.25,2),u(-.3,-.05,.65,1,1),u(.5,.05,-.6,1.05,2)}for(let l of Hr)n(l.x,l.h*.42,l.z,l.r*1.7,l.h,l.r*1.5,"#9a9a94",e()),n(l.x+l.r*.5,l.h*.25,l.z+l.r*.4,l.r,l.h*.6,l.r,"#aaa9a0",e());let s=(l,h,u)=>{let f=new dn(new yn(1,1,1),h,l.length),d=new Ut,p=new Pe,_=new U(0,1,0);l.forEach(([x,m,v,w,b,S,y,g],M)=>{d.compose(new U(x,m,v),p.setFromAxisAngle(_,g),new U(w,b,S)),f.setMatrixAt(M,d),f.setColorAt(M,y)}),f.castShadow=u,f.receiveShadow=!0,this.scene.add(f)};s(t,this.blockMat("block",!1),!0);let r=[];for(let l of Gr)for(let h=0;h<l.n;h++)r.push([l.x+(h?.12:0),l.s*(h+.5),l.z-(h?.08:0),l.s,l.s,l.s,jt("#ffffff"),(l.x*7+h)%.7]);let a=this.blockMat("comb",!1,!0);a.roughness=.5,s(r,a,!0);let o=[],c=0;for(;o.length<520&&c++<4e3;){let l=e()*6.28,h=Math.sqrt(e())*(qn+.2),u=Tt.x+Math.cos(l)*h,f=Tt.z+Math.sin(l)*h;if(!(Me.inside(u,f)>-1.35||ke.inside(u,f)>-2||Ae(u,f)>-1.1))if(e()<.13){let d=["#fff3d6","#ffd257","#f28ba8","#b99cf0"][e()*4|0];o.push([u,.13,f,.035,.26,.035,jt("#5a9440"),0],[u,.29,f,.13,.08,.13,jt(d),e()])}else for(let d=0;d<3;d++){let p=.1+e()*.17;o.push([u+(e()-.5)*.22,p/2,f+(e()-.5)*.22,.045,p,.045,jt(["#6aa843","#7dbb50","#93cb5e"][d]),e()])}}s(o,new fn({roughness:1}),!1)}mirror(){let t=new vi(this.renderer);this.shine=t.fromScene(this.scene,0,.1,120,{size:256,position:new U(Tt.x,1.6,Tt.z)}).texture,t.dispose()}sheet(t,e,n,s,r){let a=t.n,o=new Float32Array(a*a*3),c=new Float32Array(a*a*3),l=new Float32Array(a*a),h=new Float32Array(a*a),u=[];for(let _=0;_<a;_++)for(let x=0;x<a;x++){let m=_*a+x,v=t.wx(x),w=t.wz(_);o[m*3]=v,o[m*3+1]=h[m]=e(v,w),o[m*3+2]=w,c[m*3+1]=1,l[m]=n(v,w)}for(let _=0;_<a-1;_++)for(let x=0;x<a-1;x++){let m=_*a+x,v=m+a;Math.max(l[m],l[m+1],l[v],l[v+1])>-.25&&u.push(m,v,m+1,v,v+1,m+1)}let f=new ie,d=(_,x)=>new Ye(_,x).setUsage(Ur);f.setAttribute("position",d(o,3)),f.setAttribute("normal",d(c,3)),f.setAttribute("aIn",new Ye(l,1)),r&&f.setAttribute("aChurn",d(t.v,1)),f.setIndex(u);let p=new Kt(f,s);return p.frustumCulled=!1,this.scene.add(p),p.userData.follow=()=>{let _=t.h,x=1/(2*t.dx);for(let m=0;m<_.length;m++)o[m*3+1]=h[m]+_[m];for(let m=1;m<a-1;m++)for(let v=1;v<a-1;v++){let w=m*a+v,b=(o[w*3-2]-o[w*3+4])*x,S=(o[(w-a)*3+1]-o[(w+a)*3+1])*x,y=1/Math.sqrt(1+b*b+S*S);c[w*3]=b*y,c[w*3+1]=y,c[w*3+2]=S*y}for(let m of r?["position","normal","aChurn"]:["position","normal"])f.attributes[m].needsUpdate=!0},p.userData.follow(),p}get glassy(){return"float shineA = clamp(max(max(totalSpecular.r, totalSpecular.g), totalSpecular.b), 0., 1.), bodyA = diffuseColor.a; diffuseColor.a = bodyA + (1. - bodyA) * shineA; outgoingLight = (totalDiffuse * bodyA + totalSpecular) / max(.001, diffuseColor.a);"}honey(){this.uMe={value:new U(0,0,0)};let t=this.sim.goo.honey;this.honeyPx=new Uint8Array(t.n*t.n*4).fill(128);let e=yd.value=this.honeyTex=new un(this.honeyPx,t.n,t.n);e.magFilter=e.minFilter=ye,e.needsUpdate=!0;let n=Ve(new fn({roughness:.05,transparent:!0,depthWrite:!1,envMap:this.shine,envMapIntensity:1.5}),{key:"honey",uniforms:{uMe:this.uMe},vPars:"attribute float aIn; varying float vIn; varying vec3 vW; varying vec3 vNormal2;",vMain:"vIn = min(1., aIn); vW = position; vNormal2 = normal;",fPars:`uniform vec3 uMe; varying float vIn; varying vec3 vW; varying vec3 vNormal2;
        // little air bubbles hanging in it, some way under the surface: a dark rim and a bright spot
        vec2 air(vec2 p, float size) { vec2 c = floor(p), f = fract(p); vec4 r = texture2D(uNoise, c * .0371 + .013); vec2 o = .3 + .4 * vec2(fract(r.r * 37.), fract(r.g * 53.)); float s = size * (.35 + .65 * fract(r.a * 91.)), d = length(f - o) / s; float on = step(.52, fract(r.b * 17.31 + c.x * .37 + c.y * .71)); return on * vec2(smoothstep(1., .82, d) * smoothstep(.55, .95, d), smoothstep(.42, .1, length(f - o + s * vec2(.32, -.3)) / s)); }`,color:`
        vec3 V = normalize(cameraPosition - vW); vec2 lean = -V.xz / max(.3, V.y), p = vW.xz - vec2(${Se(Me.x)}, ${Se(Me.z)});
        vec2 slow = vec2(-p.y, p.x) * .004 * uTime * .12; vec4 st = texture2D(uNoise, vW.xz * vec2(.085, .055) + slow * .1 + lean * .02), st2 = texture2D(uNoise, vW.xz * .16 + st.rg * .22 + lean * .05);
        vec3 c = mix(${Rt("#dc9110")}, ${Rt("#ffcb45")}, smoothstep(.35, .68, st2.r)); float a = mix(.16, .44, smoothstep(.3, .7, st.a));
        vec2 b1 = air((vW.xz + lean * .16 + uTime * .006) * 2.3, .20), b2 = air((vW.xz + lean * .42 - uTime * .004) * 1.5 + 7., .13); vec2 b = b1 * smoothstep(.45, .6, st.b * .0 + st2.a) + b2 * .7;
        c = mix(c, ${Rt("#8f4a06")}, b.x * .55); c += vec3(1., .85, .5) * b.y * 1.3; a = clamp(a + b.x * .35 + b.y * .6, 0., 1.);
        a = mix(a, .72, smoothstep(.5, .0, vIn)); float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.55, 1., smoothstep(.2, .7, q)), uMe.z);
        diffuseColor = vec4(c, a);`,bump:"normal = bumpIt(normal, -vViewPosition, (texture2D(uNoise, vW.xz * .045 + uTime * vec2(.0016, .0011)).r + texture2D(uNoise, vW.xz * .11 - uTime * vec2(.0012, .002)).a * .35) * .16);",end:"totalSpecular = mix(totalSpecular * vec3(1., .80, .42), totalSpecular, smoothstep(.5, 1.6, max(totalSpecular.r, totalSpecular.g))) + vec3(1., .90, .66) * gloss(normal, normalize(vViewPosition)) * mix(.05, .75, smoothstep(.0012, .02, 1. - normalize(vNormal2).y)) * (.6 + .4 * vIn);"+this.glassy});this.honeyMesh=this.sheet(t,Me.level,Me.inside,n),this.honeyMesh.receiveShadow=!0,this.honeyMesh.renderOrder=2}quicksand(){this.uMe2={value:new U(0,0,0)};let t=Ve(new fn({roughness:.96}),{key:"quicksand",uniforms:{uMe:this.uMe2},vPars:"attribute float aIn; attribute float aChurn; varying float vIn; varying float vCh; varying vec3 vW;",vMain:"vIn = aIn; vCh = aChurn; vW = position;",fPars:"uniform vec3 uMe; varying float vIn; varying float vCh; varying vec3 vW; float gB;"+qc,color:`
        vec2 p = vW.xz - vec2(${Se(ke.x)}, ${Se(ke.z)}); float rr = length(p); grains(vW.xz); vec4 n1 = texture2D(uNoise, vW.xz * .13), n2 = texture2D(uNoise, vW.xz * .41);
        // ripples like the wind makes, wound into a slow whirl that creeps to the middle; wiped out where the sand has been dug about in
        float ph = rr * 15. + atan(p.y, p.x) * 3. + (n1.r - .5) * 15. + (n2.r - .5) * 3.5 + uTime * .32, s = fract(ph / 6.28318), rip = smoothstep(0., .72, s) * (1. - smoothstep(.74, 1., s));
        float churn = smoothstep(.05, .55, vCh + (n2.g - .5) * .25), amp = (1. - churn) * smoothstep(.12, .75, vIn) * smoothstep(.25, 1.1, rr) * (.55 + .7 * n1.a);
        float lumps = texture2D(uNoise, vW.xz * 1.1).g * .6 + texture2D(uNoise, vW.xz * 2.7).g * .4;
        gB = rip * .034 * amp + lumps * churn * .075 + gG.r * .0045 + gG2.r * .002;
        vec3 c = sandy(mix(${Rt("#dfa95c")}, ${Rt("#f1c983")}, n2.r * .6 + n1.a * .4)); c *= mix(1., .80 + .28 * rip, amp); c *= mix(1., .80 + .22 * lumps, churn);
        c *= mix(.80, 1., smoothstep(0., .5, vIn)); float q = distance(vW.xz, uMe.xy); c *= mix(1., mix(.5, 1., smoothstep(.22, .62, q)), uMe.z); diffuseColor.rgb = c;`,bump:"normal = bumpIt(normal, -vViewPosition, gB * smoothstep(26., 5., length(vViewPosition)));",end:"outgoingLight += glint(vW) * 3.2;"});this.sandMesh=this.sheet(this.sim.goo.sand,ke.level,ke.inside,t,!0),this.sandMesh.receiveShadow=!0}water(){let t=this.sim.murk;this.murkPx=new Uint8Array(t.n*t.n*4);let e=this.murkTex=new un(this.murkPx,t.n,t.n);e.magFilter=e.minFilter=ye;let n=Ve(new fn({roughness:.07,transparent:!0,depthWrite:!1,envMap:this.shine,envMapIntensity:1.3}),{key:"water",end:this.glassy,uniforms:{uMurk:{value:e},uMurkC:this.uMurkC={value:jt("#b5a27c")}},vPars:"attribute float aIn; varying float vIn; varying vec3 vW;",vMain:"vIn = aIn; vW = position;",fPars:"uniform sampler2D uMurk; uniform vec3 uMurkC; varying float vIn; varying vec3 vW; float gFoam; float gMurk;",color:`
        gMurk = texture2D(uMurk, (vW.xz - vec2(${(t.cx-t.half).toFixed(3)}, ${(t.cz-t.half).toFixed(3)})) / ${(t.half*2).toFixed(3)}).r;
        vec4 n1 = texture2D(uNoise, vW.xz * .23 + uTime * vec2(.012, .007)), n2 = texture2D(uNoise, vW.xz * .31 - uTime * vec2(.009, .013));
        float murk = smoothstep(.02, .75, gMurk * (.75 + .6 * n1.r)); vec3 clear = mix(${Rt("#7fdcd6")}, ${Rt("#2aa6b8")}, smoothstep(0., 2.6, vIn));
        gFoam = smoothstep(.55, .8, n2.g + .55 * smoothstep(.38, .04, vIn) - .12) * smoothstep(.5, .1, vIn);
        float facing = clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.);
        diffuseColor.rgb = mix(mix(clear, uMurkC, murk), vec3(1.), gFoam * .8);
        diffuseColor.a = clamp(mix(.3 + .22 * smoothstep(0., 2.5, vIn), .86, murk) + .5 * pow(1. - facing, 3.) + gFoam * .5, 0., 1.);`,rough:"roughnessFactor = mix(roughnessFactor, .6, gFoam);",bump:"vec4 b1 = texture2D(uNoise, vW.xz * .19 + uTime * vec2(.021, .013)), b2 = texture2D(uNoise, vW.xz * .33 - uTime * vec2(.017, .024)); normal = bumpIt(normal, -vViewPosition, (b1.r + b2.r * .6 + b1.g * .1) * .11);"});this.waterMesh=this.sheet(this.sim.water,()=>He.y,Ae,n),this.waterMesh.renderOrder=2}get glow(){return""}skin(){let t=re.w,e=re.h,n=this.skinPx=new Uint8Array(t*e*4),s=cn(3),r={skin:[246,200,164],shirt:[38,166,160],stripe:[250,243,226],pants:[78,84,176],shoe:[248,238,232],sole:[232,104,120],hair:[92,52,34],tie:[240,98,112]};this.dot=(o,c,l,h=0,u=255)=>{let f=(c*t+o)*4,d=1+(s()-.5)*h;for(let p=0;p<3;p++)n[f+p]=Math.min(255,l[p]*d);n[f+3]=u};for(let o of re.tiles)for(let c=0;c<o.nv;c++)for(let l=0;l<o.nu;l++){let h=en[o.pi].name,u=o.fi!==2&&o.fi!==3,f=u?(c+.5)/o.nv:o.fi===2?0:1,d=r.skin,p=.035;h==="torso"?d=u&&(c===5||c===6)?r.stripe:r.shirt:h.startsWith("arm")?d=f<.36?r.shirt:f<.42?r.stripe:r.skin:h.startsWith("leg")?d=f>.95?r.sole:f>.8?r.shoe:r.pants:h.startsWith("hair")?(d=r.hair,p=.22):h==="tail"&&(d=f<.16?r.tie:r.hair,p=.18),this.dot(o.x+l,o.y+c,d,p)}this.faceTile=re.tiles.find(o=>o.pi===Vr.head&&o.fi===4),this.face("calm");let a=this.skinTex=new un(n,t,e);return a.colorSpace=Be,a.magFilter=a.minFilter=be,a.needsUpdate=!0,a}girl(){let t=re.w,e=re.h,n=this.skin(),s=this.coatTex=new un(this.sim.coat.pixels,t,e);s.magFilter=s.minFilter=ye,s.needsUpdate=!0;let r=Ve(new fn({map:n,roughness:.72,envMap:this.shine,envMapIntensity:.6}),{key:"girl",uniforms:{uCoat:{value:s}},vPars:"uniform sampler2D uCoat; uniform sampler2D uNoise; attribute vec2 aCoat; varying vec2 vCoat; varying vec3 vW;",vMain:`vCoat = aCoat; { vec4 s = texture2D(uCoat, aCoat); vec2 q = aCoat * vec2(${Se(t*.04)}, ${Se(e*.04)}); transformed += objectNormal * (smoothstep(.15, .85, s.r) * (.006 + .034 * smoothstep(.25, .8, texture2D(uNoise, q * .9).r)) + s.b * .034); } vW = (modelMatrix * vec4(transformed, 1.)).xyz;`,fPars:"uniform sampler2D uCoat; varying vec2 vCoat; varying vec3 vW; float gCov; float gWetS; float gGr; float gHon; float gH;"+qc+vd,color:`
        vec2 nu = vCoat * vec2(${Se(t*.04)}, ${Se(e*.04)}); vec4 m = texture2D(uCoat, vCoat), g1 = texture2D(uNoise, nu * .62), g3 = texture2D(uNoise, nu * 1.7); grains(nu * 1.7 + .5);
        float open = step(.5, diffuseColor.a); diffuseColor.a = 1.; gWetS = m.g;                // open eyes stay clear
        gCov = smoothstep(-.03, .05, m.r - .2 - (g1.g - .5) * .55 - (gG.b - .5) * .30) * smoothstep(.04, .16, m.r) * open; gGr = gG.r * .6 + gG2.r * .4;
        vec3 sandC = sandy(mix(${Rt("#e9b368")}, ${Rt("#f7d796")}, g1.r)) * (.82 + .32 * g3.g); sandC = mix(sandC, sandC * vec3(.72, .60, .47), smoothstep(.12, .8, gWetS));
        vec3 bare = diffuseColor.rgb * mix(1., .8, gWetS); vec3 c = mix(bare, sandC, gCov);
        gH = m.b * 1.5; gHon = smoothstep(.05, .13, gH) * mix(.35, 1., open); float thick = smoothstep(.05, 1.15, gH);      // honey: clothes shine through where it is thin
        vec3 tint = c * mix(vec3(1., .80, .42), vec3(.95, .50, .08), thick) + vec3(.05, .02, 0.); c = mix(c, mix(tint, ${Rt("#efa31a")}, .34 + thick * .54), gHon); diffuseColor.rgb = c;`,rough:"roughnessFactor = mix(mix(mix(.72, .2, gWetS), mix(1., .7, smoothstep(.2, .8, gWetS)), gCov), .07 + gCov * .12, gHon);",bump:"normal = bumpIt(normal, -vViewPosition, (gCov * .014 + gCov * gGr * .006 * (1. - gHon * .75) + gH * .020 * gHon) * smoothstep(15., 3., length(vViewPosition)));",end:`${this.glow}outgoingLight += totalSpecular * gHon * 1.4 + vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * gHon * .6 + ${Rt("#ff9a1a")} * gHon * smoothstep(.2, 1.3, gH) * .16; outgoingLight += glint(vW) * gCov * (1. - gHon) * 2.2; outgoingLight = throughHoney(outgoingLight, vW);`});this.parts=en.map((a,o)=>{let c=new Kt(this.boxFor(a,o),r);return c.castShadow=c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.frustumCulled=!1,this.scene.add(c),c}),this.blink=2}boxFor(t,e){let n=[],s=[],r=[],a=[],o=[],c=t.size.map(u=>u/2),l=Math.min(...c)*.32;for(let u of re.tiles)if(u.pi===e){let f=ls[u.fi],d=Math.max(4,u.nu),p=Math.max(4,u.nv),_=n.length/3;for(let x=0;x<=p;x++)for(let m=0;m<=d;m++){let v=[0,0,0],w=m/d,b=x/p;v[f.u]=(w-.5)*t.size[f.u]*f.du,v[f.v]=(b-.5)*t.size[f.v]*f.dv,v[f.w]=c[f.w]*f.out;let S=v.map((g,M)=>g-Math.max(-(c[M]-l),Math.min(c[M]-l,g))),y=Math.hypot(...S);v.forEach((g,M)=>{S[M]/=y,n.push(g-S[M]*(y-l))}),s.push(...S),r.push((u.x+Math.min(u.nu-.02,Math.max(.02,w*u.nu)))/re.w,(u.y+Math.min(u.nv-.02,Math.max(.02,b*u.nv)))/re.h),a.push((u.x+.5+w*(u.nu-1))/re.w,(u.y+.5+b*(u.nv-1))/re.h)}for(let x=0;x<p;x++)for(let m=0;m<d;m++){let v=_+x*(d+1)+m,w=v+d+1;o.push(v,w,v+1,w,w+1,v+1)}}let h=new ie;return h.setAttribute("position",new Et(n,3)),h.setAttribute("normal",new Et(s,3)),h.setAttribute("uv",new Et(r,2)),h.setAttribute("aCoat",new Et(a,2)),h.setIndex(o),h}face(t){if(this.mood===t)return;this.mood=t;let e=this.faceTile,n=[246,200,164],s=[58,36,40],r=[255,255,255],a=[176,62,66],o=[242,160,144],c=(l,h,u,f)=>this.dot(e.x+l,e.y+h,u,0,f?0:255);for(let l=0;l<e.nv;l++)for(let h=0;h<e.nu;h++)c(h,l,n);for(let l of[1,2,10,11])c(l,8,o);if(t==="shut")for(let l of[2,3,4,8,9,10])c(l,7,s);else for(let l of[3,8]){for(let h of[5,6,7])c(l,h,s,1),c(l+1,h,s,1);c(l,5,r,1),t==="oh"&&(c(l,4,s,1),c(l+1,4,s,1))}if(t==="oh")for(let l of[9,10])for(let h of[5,6,7])c(h,l,a);else if(t==="happy"){for(let l of[4,5,6,7,8])c(l,9,a);for(let l of[5,6,7])c(l,10,a)}else{c(4,9,a),c(8,9,a);for(let l of[5,6,7])c(l,10,a)}this.skinTex&&(this.skinTex.needsUpdate=!0)}bits(){let t=this.bN=1200;this.b={p:new Float32Array(t*3),v:new Float32Array(t*3),c:new Float32Array(t*4),s:new Float32Array(t),life:new Float32Array(t),max:new Float32Array(t),kind:new Uint8Array(t)},this.bi=0;let e=new ie;for(let[r,a,o]of[["position",this.b.p,3],["aCol",this.b.c,4],["aSize",this.b.s,1]])e.setAttribute(r,new Ye(a,o).setUsage(Ur));this.uPx={value:1};let n=new an({transparent:!0,depthWrite:!1,uniforms:{uPx:this.uPx},vertexShader:"attribute vec4 aCol; attribute float aSize; uniform float uPx; varying vec4 vC; void main(){ vC = aCol; vec4 p = modelViewMatrix * vec4(position, 1.); gl_PointSize = aSize * uPx / -p.z; gl_Position = projectionMatrix * p; }",fragmentShader:`varying vec4 vC; void main(){ float d = length(gl_PointCoord - .5); float a = vC.a > .36 ? vC.a * smoothstep(.5, .38, d) : vC.a * smoothstep(.5, .0, d); if (a < .01) discard;   /* the faint ones are clouds of sand in the water: soft all through */ gl_FragColor = vec4(vC.rgb * (1.12 - d * .5), a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),s=new pr(e,n);s.frustumCulled=!1,s.renderOrder=3,this.scene.add(s),this.bGeo=e}bit(t,e,n,s,r,a,o,c,l,h,u=1){let f=this.b,d=this.bi=(this.bi+1)%this.bN;f.p.set([e,n,s],d*3),f.v.set([r,a,o],d*3),f.c.set([h.r,h.g,h.b,u],d*4),f.s[d]=c,f.life[d]=f.max[d]=l,f.kind[d]=t}spray(t,e,n,s,r,a,o,c,l,h,u){for(let f=0;f<e;f++){let d=Math.random()*6.283,p=a*Math.sqrt(Math.random()),_=o*(.4+Math.random()*.8);this.bit(t,n+Math.cos(d)*p,s+Math.random()*.06,r+Math.sin(d)*p,Math.cos(d)*_,c*(.35+Math.random()*.8),Math.sin(d)*_,l*(.6+Math.random()*.8),h*(.7+Math.random()*.6),u[Math.random()*u.length|0])}}goop(){let t=this.goopMat=Ve(new fn({color:15770140,roughness:.06,envMap:this.shine,envMapIntensity:1.6,emissive:10113536,emissiveIntensity:.3}),{key:"goop",end:"outgoingLight += vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * .7;"}),e=Ve(new fn({color:16100906,roughness:.06,envMap:this.shine,envMapIntensity:1.6,emissive:10111488,emissiveIntensity:.5}),{key:"thread",end:"outgoingLight += vec3(1., .92, .72) * gloss(normal, normalize(vViewPosition)) * .5;",vMain:"float pin = abs(position.y * 2. - 1.); transformed.xz *= .22 + .78 * pin * pin * pin;"}),n=new Pn(1,1,1,8,14,!0);n.translate(0,.5,0),this.blobs=new dn(new Gn(1,12,9),t,90),this.threads=new dn(n,e,18),this.bl=Array.from({length:90},()=>({on:!1})),this.th=Array.from({length:18},()=>({on:!1})),this.bli=0;for(let s of[this.blobs,this.threads])s.frustumCulled=!1,s.castShadow=s===this.blobs,s.instanceMatrix.setUsage(Ur),this.scene.add(s)}blob(t,e,n,s,r,a,o){this.bli=(this.bli+1)%this.bl.length,Object.assign(this.bl[this.bli],{on:!0,x:t,y:e,z:n,vx:s,vy:r,vz:a,r:o,lie:0})}thread(t,e){let n=this.sim.coat,s=n.world,r=this.th.find(a=>!a.on);if(r)for(let a=0;a<40;a++){let o=Math.random()*n.n|0,c=s[o*3+1];if(n.honey[o]<.5||c<t||c>e)continue;let l=s[o*3],h=s[o*3+2];Object.assign(r,{on:!0,k:o,x:l+(l-this.sim.p.x)*.5,z:h+(h-this.sim.p.z)*.5,age:0,off:0,r:.02+Math.random()*.03,len:.7+Math.random()*1.1});return}}drawGoop(t){let e=new Ut,n=new Pe,s=new U,r=new U,a=new U(0,1,0),o=new U,c=new Ut().makeScale(0,0,0),l=(u,f)=>Me.inside(u,f)>0?Me.y+this.sim.goo.honey.sample(u,f):Dn(u,f)?ke.level(u,f):Ae(u,f)>0?He.y:0;this.bl.forEach((u,f)=>{if(!u.on){this.blobs.setMatrixAt(f,c);return}if(u.lie){u.lie+=t;let d=Math.min(1,u.lie*5),p=Math.max(0,1-Math.max(0,u.lie-7)/3);p||(u.on=!1),n.identity(),o.set(u.r*(1+1.3*d)*p,u.r*(1-.72*d)*p,u.r*(1+1.3*d)*p)}else{u.vy-=9*t,u.x+=u.vx*t,u.y+=u.vy*t,u.z+=u.vz*t;let d=l(u.x,u.z);if(u.y<d&&u.vy<0){if(d!==0){u.on=!1,Me.inside(u.x,u.z)>0&&u.r>.035&&this.sim.goo.honey.add(u.x,u.z,.3,.03),this.blobs.setMatrixAt(f,c);return}u.y=d+.004,u.lie=.001}let p=Math.hypot(u.vx,u.vy,u.vz);s.set(u.vx,u.vy,u.vz).normalize(),n.setFromUnitVectors(a,s);let _=1+Math.min(1.1,p*.16);o.set(u.r/Math.sqrt(_),u.r*_,u.r/Math.sqrt(_))}this.blobs.setMatrixAt(f,e.compose(r.set(u.x,u.y,u.z),n,o))});let h=this.sim.coat.world;this.th.forEach((u,f)=>{if(!u.on){this.threads.setMatrixAt(f,c);return}u.age+=t,s.set(h[u.k*3],h[u.k*3+1],h[u.k*3+2]),r.set(u.x,l(u.x,u.z)-.01,u.z);let d=s.distanceTo(r);if(!u.off&&(d>u.len||u.age>2.6)&&(u.off=.001,d>.25&&this.blob((s.x+r.x)/2,(s.y+r.y)/2,(s.z+r.z)/2,0,0,0,.018+u.r*.35)),u.off){if(u.off+=t*4,u.off>=1||s.y<r.y){u.on=!1,this.threads.setMatrixAt(f,c);return}s.lerp(r,u.off*u.off)}let p=s.distanceTo(r),_=u.r/(1+p*1.3);if(s.y<r.y||p<.02){this.threads.setMatrixAt(f,c);return}s.sub(r).normalize(),n.setFromUnitVectors(a,s),this.threads.setMatrixAt(f,e.compose(r,n,o.set(_,p,_)))}),this.blobs.instanceMatrix.needsUpdate=this.threads.instanceMatrix.needsUpdate=!0}bees(){let t=[[0,0,.09,.15,.13,.09,"#f7c53b"],[0,0,.01,.152,.132,.07,"#4a3222"],[0,0,-.06,.15,.13,.07,"#f7c53b"],[0,0,-.12,.13,.11,.05,"#4a3222"],[0,.01,.155,.11,.1,.05,"#4a3222"],[.1,.09,0,.17,.012,.09,"#f4fbff"],[-.1,.09,0,.17,.012,.09,"#f4fbff"]];this.beeP=t;let e=this.beeM=new dn(this.beeShape||new yn(1,1,1),new fn({roughness:.8}),t.length*3);for(let n=0;n<3;n++)t.forEach((s,r)=>e.setColorAt(n*t.length+r,jt(s[6])));e.castShadow=!0,e.frustumCulled=!1,this.scene.add(e)}drawBees(t){let e=new Ut,n=new Ut,s=this.beeP,r=(a,o)=>{let c=o*(.23+a*.05)+a*2.1;return[Me.x+Math.sin(c)*(3.6+a*.8)+Math.sin(c*2.7)*.5,2.15+a*.3+Math.sin(c*3.1)*.22,Me.z-1+Math.cos(c*1.3+a)*(3+a*.6)]};for(let a=0;a<3;a++){let o=r(a,t),c=r(a,t+.1);e.makeRotationY(Math.atan2(c[0]-o[0],c[2]-o[2])).setPosition(o[0],o[1]+Math.sin(t*9+a)*.012,o[2]),s.forEach((l,h)=>{n.makeScale(l[3],l[4],l[5]),h>4&&n.premultiply(new Ut().makeRotationZ(Math.sin(t*70+a)*.6*Math.sign(l[0]))),n.setPosition(l[0],l[1],l[2]),this.beeM.setMatrixAt(a*s.length+h,n.premultiply(e))})}this.beeM.instanceMatrix.needsUpdate=!0}happened(t){let e=this.S||(this.S=["#e8c284","#cf9f5c","#f7e0b0","#b98a4b","#fff0d2"].map(jt)),n=this.Wc||(this.Wc=["#e9fbff","#b5ecf2","#ffffff"].map(jt)),s=this.Gc||(this.Gc=["#fff6c9","#ffffff","#ffe08a"].map(jt)),r=He.y+.03;if(t.kind==="honey"){let a=Me.y+.03,o=(c,l,h,u,f)=>{for(let d=0;d<c;d++){let p=Math.random()*6.283,_=h*(.5+Math.random()*.8);this.blob(t.x+Math.cos(p)*l,a,t.z+Math.sin(p)*l,Math.cos(p)*_,u*(.5+Math.random()*.6),Math.sin(p)*_,f*(.6+Math.random()*.8))}};if(t.type==="plunge"&&t.speed>2.5&&o(4+t.speed*1.6|0,.42,.5+t.speed*.13,.8+t.speed*.27,.05),t.type==="heave"){o(2,.4,.5,1.1,.035);for(let c=0;c<3;c++)this.thread(a-.05,a+.3)}if(t.type==="pop"){o(6,.36,.9,2.4,.045);for(let c=0;c<11;c++)this.thread(a-.4,a+.5)}if(t.type==="out")for(let c=0;c<4;c++)this.thread(-.2,.5);if(t.type==="burp"){o(22,.45,1.7,6,.065);for(let c=0;c<8;c++)this.thread(-3,.3)}return}if(t.kind==="sand"){let a=ke.level(t.x,t.z)+.03,o=(c,l)=>{for(let h=0;h<c;h++){let u=Math.random()*6.283;this.bit(2,t.x+Math.cos(u)*.4,a+.1,t.z+Math.sin(u)*.4,Math.cos(u)*.9,l*Math.random(),Math.sin(u)*.9,.3,1.1,e[2])}};t.type==="plunge"&&t.speed>2.5&&(this.spray(0,40+t.speed*22|0,t.x,a,t.z,.42,.5+t.speed*.22,1+t.speed*.4,.036,1,e),o(6,.8)),t.type==="heave"&&this.spray(0,26,t.x,a,t.z,.4,.75,1.7,.032,.7,e),t.type==="pop"&&(this.spray(0,95,t.x,a,t.z,.36,1.3,3.4,.036,1,e),o(4,.8)),t.type==="wade"&&this.spray(0,8,t.x,a,t.z,.4,.4,.7,.03,.5,e),t.type==="bubble"&&this.spray(0,14,t.x,a+.05,t.z,.08,.5,1.3,.03,.5,e),t.type==="burp"&&(this.spray(0,330,t.x,a,t.z,.5,2,8,.042,1.6,e),o(9,2));return}if(t.type==="drip"&&this.blob(t.x,t.y,t.z,0,-.1,0,.022+Math.random()*.014),t.type==="trickle")for(let a=0;a<3;a++)this.bit(0,t.x+(Math.random()-.5)*.05,t.y,t.z+(Math.random()-.5)*.05,(Math.random()-.5)*.2,0,(Math.random()-.5)*.2,.024+Math.random()*.014,.9,e[Math.random()*5|0]);if(t.type==="land"&&this.sim.coat.sandy>.05&&this.spray(0,10+this.sim.coat.sandy*40|0,t.x,.25,t.z,.3,.6,.6,.03,.7,e),t.type==="step"&&t.sandy&&this.spray(0,4,t.x,.03,t.z,.15,.4,.6,.026,.4,e),t.type==="step"&&this.sim.coat.sticky>.05&&this.thread(0,.12),t.type==="splash"&&this.spray(1,24+t.speed*10|0,t.x,r,t.z,.4,.8+t.speed*.2,1.4+t.speed*.45,.06,1,n),t.type==="stroke"&&this.spray(1,26,t.x,r,t.z,.4,1.1,2.6,.05,.8,n),t.type==="clean")for(let a=0;a<26;a++){let o=a/26*6.283;this.bit(3,t.x+Math.cos(o)*.45,Math.max(0,t.y)+.3+a%5*.35,t.z+Math.sin(o)*.45,Math.cos(o)*.5,.5+a%3*.2,Math.sin(o)*.5,.075,1.3,s[a%3])}}drawBits(t){let e=this.b;for(let n=0;n<this.bN;n++){if(e.life[n]<=0){e.s[n]=0;continue}e.life[n]-=t;let s=n*3,r=e.kind[n];if(r<2)e.v[s+1]-=9.5*t;else{let o=Math.exp(-1.6*t);e.v[s]*=o,e.v[s+1]*=o,e.v[s+2]*=o}if(e.p[s]+=e.v[s]*t,e.p[s+1]+=e.v[s+1]*t,e.p[s+2]+=e.v[s+2]*t,r<2&&e.v[s+1]<0){let o=e.p[s],c=e.p[s+2],l=Dn(o,c),h=l?l.level(o,c):Ae(o,c)>0?He.y:.015;e.p[s+1]<h&&(e.p[s+1]=h+.004,e.v.fill(0,s,s+3),e.life[n]=Math.min(e.life[n],r?.06:.35))}let a=Math.max(0,e.life[n]/e.max[n]);e.c[n*4+3]=r===2?.26*Math.min(1,a*2)*Math.min(1,(1-a)*6):Math.min(1,a*4),r===2&&(e.s[n]+=t*.35)}for(let n of["position","aCol","aSize"])this.bGeo.attributes[n].needsUpdate=!0}draw(t,e){let n=this.sim,s=n.p;il.value=n.time,this.parts.forEach((c,l)=>{c.matrix.copy(n.pose.mats[l]),c.matrixWorldNeedsUpdate=!0}),n.coat.toPixels(),this.coatTex.needsUpdate=!0,this.blink-=t,this.blink<-.12&&(this.blink=1.8+Math.random()*3.5),this.face(this.blink<0&&n.mood!=="shut"?"shut":n.mood);let r=n.goo.honey;if(r.busy>-.5){this.honeyMesh.userData.follow();for(let c=0;c<r.h.length;c++)this.honeyPx[c*4]=Math.max(0,Math.min(255,128+r.h[c]*318.75));this.honeyTex.needsUpdate=!0}n.goo.sand.busy>-.5&&this.sandMesh.userData.follow(),this.waterMesh.userData.follow(),this.uMurkC.value.set(11903612).lerp(this.murkGold||(this.murkGold=jt("#d39a3a")),n.murkHoney);let a=n.murk.h;for(let c=0;c<a.length;c++)this.murkPx[c*4]=a[c]*255;this.murkTex.needsUpdate=!0;let o=Math.min(1,s.goo*3)*(s.goo>ri?Math.max(.35,1-(s.goo-ri)*3):1);this.uMe.value.set(s.x,s.z,s.kind==="honey"?o:0),this.uMe2.value.set(s.x,s.z,s.kind==="sand"?o:0),n.washing>4e-4&&Math.random()<t*40&&this.bit(2,s.x+(Math.random()-.5)*.7,He.y-Math.random()*.9,s.z+(Math.random()-.5)*.7,(Math.random()-.5)*.6,-.1,(Math.random()-.5)*.6,.26,1.8,this.uMurkC.value),n.drip>0&&Math.random()<t*14*n.drip&&this.bit(1,s.x+(Math.random()-.5)*.5,s.y+.3+Math.random()*1.1,s.z+(Math.random()-.5)*.4,0,0,0,.035,.6,jt("#d8f6fb")),this.drawBits(t),this.drawGoop(t),this.drawBees(n.time),this.clouds.position.x=Math.sin(n.time*.01)*6,this.camera.position.copy(e.pos),this.camera.lookAt(e.at),this.dome.position.copy(e.pos),this.uPx.value=this.renderer.domElement.height/(2*Math.tan(this.camera.fov*Math.PI/360)),this.renderer.render(this.scene,this.camera)}};var Yc=(i,t,e)=>i+(t-i)*e,Nn=(i,t,e)=>Math.min(e,Math.max(t,i)),de=(i,t,e)=>{let n=Nn((e-i)/(t-i),0,1);return n*n*(3-2*n)},sl="#bfdcea",rl=(()=>{let i=cn(404),t=Float32Array.from({length:4096},i);return(e,n)=>t[(e&63)<<6|n&63]})(),Un=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=de(0,1,i-e),r=de(0,1,t-n);return Yc(Yc(rl(e,n),rl(e+1,n),s),Yc(rl(e,n+1),rl(e+1,n+1),s),r)},Sn=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=Un(i,t)*s,r+=s,s*=.5,i=i*2.03+11.3,t=t*2.03+4.7;return n/r},$c=[[5.6,19],[5,12.5],[5.4,7],[5.75,2.5],[5.5,-1.5],[5.3,-5]],al=(i,t)=>{let e=9;for(let n=1;n<$c.length;n++){let[s,r]=$c[n-1],[a,o]=$c[n],c=a-s,l=o-r,h=Nn(((i-s)*c+(t-r)*l)/(c*c+l*l),0,1);e=Math.min(e,Math.hypot(i-s-c*h,t-r-l*h))}return de(.95,.35,e+(Un(i*1.3,t*1.3)-.5)*.55)},Md=(i,t)=>Math.max(Me.inside(i,t)+1.1,ke.inside(i,t)+1.35,Ae(i,t)+.75),Px=(i,t)=>de(.56,.66,Sn(i*.13+3,t*.13+8,3))*de(-1.1,-2.2,Math.max(Me.inside(i,t),ke.inside(i,t),Ae(i,t)))*(1-al(i,t)),Sd=`
uniform vec3 uWho; uniform float uTime;
vec3 blow(vec3 at, float t, float stiff) {
  float g = sin(uTime * 1.5 + at.x * .45 + at.z * .3) * .5 + sin(uTime * 2.7 + at.x * 1.1 - at.z * .8) * .25 + sin(uTime * .6 + at.x * .12) * .6; vec2 o = vec2(.8, .35) * g * .10 * t * t * stiff;
  vec2 d = at.xz - uWho.xz; float l = length(d), near = smoothstep(.75, .15, l) * step(abs(uWho.y - at.y), 1.2); o += d / max(l, .05) * near * .22 * t; return vec3(o.x, -dot(o, o) * 1.2 - near * t * .07, o.y);
}
// the same push, turned into the plant's own directions
vec3 mine(mat4 m, vec3 v) { mat3 r = mat3(m); return transpose(r) * v / dot(r[0], r[0]); }`,ol=class extends Ws{get lawn(){return`vec4 nA = texture2D(uNoise, vW.xz * .11), nB = texture2D(uNoise, vW.xz * .9), nC = texture2D(uNoise, vW.xz * .43 + .3);
        vec3 grass = mix(${Rt("#4c8a34")}, ${Rt("#7fb044")}, smoothstep(.3, .7, nA.r)); grass = mix(grass, ${Rt("#a5b84e")}, smoothstep(.55, .75, nA.a) * .5); grass *= .82 + .36 * nB.g;
        float way = smoothstep(.25, .75, vWay + (nB.r - .5) * .5); grass = mix(grass, mix(${Rt("#b98d5c")}, ${Rt("#dcb987")}, nB.g) * (.85 + .3 * nC.r), way);`}height(t,e){return Math.hypot(t-Tt.x,e-Tt.z)>qn+.4?Ge(t,e):0}sky(){let n=document.createElement("canvas");n.width=2048,n.height=640;let s=n.getContext("2d"),r=cn(12),a=s.createLinearGradient(0,0,0,640);[[0,"#2f7fd0"],[.38,"#5aa8e2"],[.7,"#a5d5ee"],[.88,"#dcEEF0"],[1,sl]].forEach(([_,x])=>a.addColorStop(_,x)),s.fillStyle=a,s.fillRect(0,0,2048,640);let o=(_,x,m,v,w,b=.86)=>{for(let S of[0,-2048,2048])if(_+S>-m&&_+S<2048+m){s.save(),s.translate(_+S,x),s.scale(1,b);let y=s.createRadialGradient(0,0,0,0,0,m);y.addColorStop(0,`rgba(${v},${w})`),y.addColorStop(.62,`rgba(${v},${w*.92})`),y.addColorStop(.86,`rgba(${v},${w*.32})`),y.addColorStop(1,`rgba(${v},0)`),s.fillStyle=y,s.beginPath(),s.arc(0,0,m,0,7),s.fill(),s.restore()}};for(let _=0;_<46;_++){let x=r()*2048,m=640*(.12+r()*.5),v=60+r()*220;for(let w=0;w<9;w++)o(x+(w/8-.5)*v,m+(r()-.5)*10,14+r()*26,"255,255,255",.1,.28)}let c=(_,x,m,v)=>{let w=16+m/9|0,b=[];for(let S=0;S<w;S++){let y=r()*2-1,g=(1-y*y)*m*v*(.55+.6*r());b.push([_+y*m*.5,x-r()*g,m*(.055+.085*r()*(1-Math.abs(y)*.55))])}b.sort((S,y)=>y[1]-S[1]);for(let[S,y,g]of b)o(S,y+g*.06,g*1.05,"196,215,239",.8);for(let[S,y,g]of b)o(S-g*.06,y-g*.12,g*1,"221,232,246",.92);for(let[S,y,g]of b)o(S-g*.16,y-g*.3,g*.8,"255,253,247",.96);for(let S=0;S<7;S++)o(_+(S/6-.5)*m*1.15,x+m*.05,m*.13,"205,228,238",.5,.35)};for(let _=0;_<15;_++)c((_+r()*.7)/15*2048,640*(.7+r()*.13),110+r()*150,.3);for(let _=0;_<9;_++)c((_+.2+r()*.6)/9*2048,640*(.5+r()*.22),190+r()*240,.36);let l=new Ds(n);l.colorSpace=Be,l.wrapS=fi,l.generateMipmaps=!1,l.minFilter=ye;let h=new an({side:Ie,depthWrite:!1,fog:!1,uniforms:{map:{value:l},uTime:il},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D map; uniform float uTime; varying vec3 d; void main(){ vec3 n = normalize(d); float el = asin(clamp(n.y, -1., 1.)), a = atan(n.x, -n.z) / 6.283185 + .5 + uTime * .00018; vec3 c = texture2D(map, vec2(a, clamp((el + .06) / 1.31, .002, .998))).rgb;
        c = mix(${Rt(sl)}, c, smoothstep(-.05, .05, n.y)); float s = max(0., dot(n, normalize(vec3(-.55, .62, .5)))); c += vec3(1., .86, .6) * (pow(s, 5.) * .16 + pow(s, 500.) * 4.); gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`}),u=this.dome=new Kt(new Gn(260,32,20),h);u.renderOrder=-1,this.scene.add(u);let f=new Li;f.add(new Kt(new Gn(40,24,16),h));let d=new Kt(new gi(40,24),new vn({color:10466410}));d.rotation.x=-Math.PI/2,d.position.y=-3,f.add(d);let p=new vi(this.renderer);this.scene.environment=p.fromScene(f,.02).texture,this.scene.environmentIntensity=.62,p.dispose(),this.clouds=new Te,this.scene.fog=new Ki(new Ft(sl),28,185),this.camera.far=320,this.uWho={value:new U}}lights(){super.lights(),this.sun.color.set("#ffe6bd"),this.sun.intensity=3.3;for(let t of this.scene.children)t.isHemisphereLight&&(t.color.set("#c5dcff"),t.groundColor.set("#a9b574"),t.intensity=.75)}ground(){this.fineness=190,super.ground();let t=this.groundMesh.geometry,e=t.attributes.position,n=new Float32Array(e.count);for(let a=0;a<e.count;a++)n[a]=al(e.getX(a),e.getZ(a));t.setAttribute("aWay",new Ye(n,1));let s=t.index.array,r=[];for(let a=0;a<s.length;a+=3)Math.hypot(e.getX(s[a])-Tt.x,e.getZ(s[a])-Tt.z)<17.2&&r.push(s[a],s[a+1],s[a+2]);t.setIndex(r)}get groundMore(){return["attribute float aWay; varying float vWay;","vWay = aWay;","varying float vWay;"]}hills(){let n=[],s=[];for(let c=0;c<=46;c++)for(let l=0;l<=150;l++){let h=16.6+(c/46)**1.7*92,u=l/150*Math.PI*2,f=Tt.x+Math.sin(u)*h,d=Tt.z+Math.cos(u)*h;n.push(f,Ge(f,d)-(c<2?.03:0),d)}for(let c=0;c<46;c++)for(let l=0;l<150;l++){let h=c*151+l,u=h+150+1;s.push(h,u,h+1,u,u+1,h+1)}let r=new ie;r.setAttribute("position",new Et(n,3)),r.setIndex(s),r.computeVertexNormals();let a=Ve(new ze,{key:"country",vPars:"varying vec3 vW;",vMain:"vW = position;",fPars:"varying vec3 vW;",color:`
        vec4 a = texture2D(uNoise, vW.xz * .021), b = texture2D(uNoise, vW.xz * .13), c = texture2D(uNoise, vW.xz * .9); vec3 g = mix(${Rt("#5c9a3c")}, ${Rt("#93bd52")}, smoothstep(.3, .7, a.r)); g = mix(g, ${Rt("#b9c464")}, smoothstep(.55, .72, b.r) * .55);
        float far = smoothstep(24., 40., length(vW.xz - vec2(${Se(Tt.x)}, ${Se(Tt.z)})));
        g = mix(g, ${Rt("#8d6fd0")}, smoothstep(.60, .66, a.a + (b.g - .5) * .12) * far * .8); g = mix(g, ${Rt("#e2c45c")}, smoothstep(.62, .67, a.g + (b.r - .5) * .12) * far * .75);      // fields of lavender and of corn
        diffuseColor.rgb = g * (.80 + .3 * c.g + .12 * b.g);`}),o=new Kt(r,a);o.receiveShadow=!0,this.scene.add(o),this.mountains(),this.valley()}mountains(){let t=new U(-.55,.62,.5).normalize(),e=jt(sl);for(let n of[{R:118,h:14,f:5,base:-7,lo:"#4f8a72",hi:"#83b57c",fog:.2,snow:9,s:1},{R:160,h:34,f:4,base:-8,lo:"#4a75a4",hi:"#86aac8",fog:.18,snow:.74,s:5},{R:215,h:62,f:3,base:-8,lo:"#5b88bd",hi:"#a3c0dc",fog:.36,snow:.58,s:9}]){let a=[],o=[],c=(S,y,g)=>[Math.cos(S)*y+20+g,Math.sin(S)*y+20+g*1.7],l=S=>{let y=1-Math.abs(2*Un(...c(S,n.f*.72,n.s))-1),g=1-Math.abs(2*Un(...c(S,n.f*2.1,n.s+9))-1),M=Un(...c(S,n.f*5.5,n.s+3));return n.h*(.22+.52*y+.24*g+.1*M)};for(let S=0;S<=16;S++)for(let y=0;y<=420;y++){let g=y/420*Math.PI*2,M=S/16,P=l(g),[A,D]=c(g,11,n.s),z=(Sn(A+M*2.3,D-M*3.1,3)-.5)*(1-M*.6),V=n.R-(1-M)*P*.95+z*n.h*.42;a.push(Tt.x+Math.sin(g)*V,n.base+P*M**1.15,Tt.z-Math.cos(g)*V)}for(let S=0;S<16;S++)for(let y=0;y<420;y++){let g=S*421+y,M=g+420+1;o.push(g,g+1,M,M,g+1,M+1)}let h=new ie;h.setAttribute("position",new Et(a,3)),h.setIndex(o),h.computeVertexNormals();let u=h.attributes.normal,f=[],d=jt(n.lo),p=jt(n.hi),_=jt("#ffffff"),x=jt("#5d7fae"),m=new Ft,v=new U,w=1;{v.set(u.getX(420*8),0,u.getZ(420*8));let S=420*8,y=Tt.x-a[S*3],g=Tt.z-a[S*3+2];v.x*y+v.z*g<0&&(w=-1)}for(let S=0;S<u.count;S++){v.set(u.getX(S),u.getY(S),u.getZ(S)).multiplyScalar(w);let y=Nn(v.dot(t)*.5+.5,0,1),g=Math.floor(S/421)/16,M=(a[S*3+1]-n.base)/n.h;m.copy(d).lerp(p,de(.35,.85,y));let P=de(n.snow-.06,n.snow+.08,M+(Sn(...c(S%421/420*6.28318,16,g*7),2)-.5)*.4+(v.y-.5)*.25);m.lerp(y>.5?_:jt("#c3d6ee"),P*.92),m.lerp(x,(1-de(.2,.6,y))*.45),m.lerp(e,Nn(n.fog+(1-de(0,.6,g))*.45,0,1)),f.push(m.r,m.g,m.b)}h.setAttribute("color",new Et(f,3));let b=new Kt(h,new vn({vertexColors:!0,fog:!1,side:on}));b.renderOrder=-.5,this.scene.add(b)}}valley(){let t=new Ut,e=new Pe,n=new U,s=new U,r=new U(0,1,0),a=cn(31),o=(S,y,g,M)=>{let P=new dn(S,y,g.length);return g.forEach(([A,D,z,V,R,F,I,L=0],G)=>{P.setMatrixAt(G,t.compose(n.set(A,D,z),e.setFromAxisAngle(r,L),s.set(V,R,F))),P.setColorAt(G,jt(I))}),P.castShadow=!!M,this.scene.add(P),P},c=new Kt(new gi(30,48),Ve(new vn({color:"#a9d8e6"}),{key:"lake",vPars:"varying vec3 vW;",vMain:"vW = (modelMatrix * vec4(position, 1.)).xyz;",fPars:"varying vec3 vW;",color:"float w = texture2D(uNoise, vec2(vW.x * .05, vW.z * .22) + uTime * vec2(.004, .01)).r; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), smoothstep(.62, .74, w) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, "+Rt("#6fb4d4")+", smoothstep(.5, .3, w) * .35);"}));c.rotation.x=-Math.PI/2,c.scale.set(1.5,.75,1),c.position.set(-3,-2.75,-64),this.scene.add(c);let l=[],h=[];for(let S=0;S<74;S++){let y=-52+a()*62,g=-88-a()*13,M=1.9+a()*1.3,P=2.1+a()*2.6,A=Math.max(-2.8,Ge(y,g))-.2+(g<-92?(-92-g)*.32:0),D=(a()-.5)*.8;l.push([y,A+P/2,g,M,P,M,["#f7e6cc","#f3d3bf","#efe3da","#f6dcb0"][a()*4|0],D]),h.push([y,A+P,g,M*.86,1.2+a()*.9,M*.86,["#c9685a","#d98468","#b8596a","#7f8fae"][a()*4|0],D+Math.PI/4])}l.push([-20,2.2,-90,2.4,10,2.4,"#f3e2cc"]),h.push([-20,7.2,-90,2,4.4,2,"#5f86a8",Math.PI/4]),o(new yn(1,1,1),new ze,l);let u=new _r(1,1,4);u.translate(0,.5,0),o(u,new ze({flatShading:!0}),h);let f=(S,y,g,M,P)=>{let A=new Pn(g*.86,g*1.1,M,26,12),D=A.attributes.position,z=[];for(let R=0;R<D.count;R++){let F=D.getX(R),I=D.getY(R),L=D.getZ(R),G=Math.atan2(L,F),B=1+(Sn(Math.cos(G)*2.2+P,Math.sin(G)*2.2+I*.1,3)-.5)*.7;D.setXYZ(R,F*B,I+(I>M*.49?Sn(F*.3+P,L*.3,2)*1.6:0),L*B);let H=jt(I>M*.36?"#79a65a":"#8fa0a0").lerp(jt("#6f8f86"),Sn(G*3+P,I*.5,2)*.7);z.push(H.r,H.g,H.b)}A.computeVertexNormals(),A.setAttribute("color",new Et(z,3));let V=new Kt(A,new ze({vertexColors:!0}));V.position.set(S,M/2-4,y),this.scene.add(V)};f(34,-66,9,21,2),f(46,-56,10,15,8),f(24,-78,8,17,14);let d=Ve(new vn({transparent:!0,depthWrite:!1,side:on}),{key:"fall",vPars:"varying vec2 vU;",vMain:"vU = uv;",fPars:"varying vec2 vU;",color:"float s = texture2D(uNoise, vec2(vU.x * .55, vU.y * .5 + uTime * .16)).g, e = smoothstep(0., .22, vU.x) * smoothstep(1., .78, vU.x); diffuseColor = vec4(mix("+Rt("#bfe0ee")+", vec3(1.), smoothstep(.35, .6, s)), e * (.72 + .28 * s) * smoothstep(0., .1, vU.y + s * .06));"});for(let[S,y,g,M,P]of[[31.5,-56.2,2.6,17,5.2],[36.4,-56.6,1.5,16,5],[41.5,-45.6,2,11,1.8],[21.5,-69.6,2,13,3]]){let A=new Kt(new ji(g,M,1,1),d);A.position.set(S,P,y),A.rotation.y=-.45,this.scene.add(A)}this.balloons=[[-19,15,-46,"#e9604f","#fff0d8",1],[25,20,-58,"#f3b13e","#fff3dc",1.1],[4,27,-84,"#5fa8b8","#fdf0da",1.2],[-38,23,22,"#e988a4","#fff0e4",1.1]].map(([S,y,g,M,P,A],D)=>{let z=[[.3,-2.6],[.55,-2.3],[1.25,-1.35],[1.9,-.2],[2.12,.7],[1.95,1.6],[1.35,2.4],[.6,2.85],[.01,2.95]].map(H=>new Nt(...H)),V=new Ns(new vr(z).getPoints(22),32).toNonIndexed(),R=V.attributes.position,F=[];for(let H=0;H<R.count;H+=3){let Y=(V.attributes.uv.getX(H)+V.attributes.uv.getX(H+1)+V.attributes.uv.getX(H+2))/3,et=(R.getY(H)+R.getY(H+1)+R.getY(H+2))/3,gt=jt(et>.45&&et<.95?"#c9903a":Math.floor(Y*16)%2?M:P);for(let $=0;$<3;$++)F.push(gt.r,gt.g,gt.b)}V.setAttribute("color",new Et(F,3));let I=new Qn;I.add(new Kt(V,new ze({vertexColors:!0})));let L=new Kt(new Pn(.42,.34,.6,10),new ze({color:"#8d5f38"}));L.position.y=-3.9,I.add(L);let G=new ie,B=[];for(let H=0;H<6;H++){let Y=H/6*6.283;B.push(Math.cos(Y)*.42,-2.5,Math.sin(Y)*.42,Math.cos(Y)*.38,-3.6,Math.sin(Y)*.38)}return G.setAttribute("position",new Et(B,3)),I.add(new fr(G,new Ls({color:"#6d4a30"}))),I.position.set(S,y,g),I.scale.setScalar(A),I.userData={y,x:S,n:D},this.scene.add(I),I});let p=[],_=(S,y,g,M)=>{let P=Ge(S,y);p.push([S,P+g*.62,y,g,g*.95,g,M,a()*6],[S+g*.62,P+g*.42,y+g*.25,g*.68,g*.62,g*.68,M,a()*6],[S-g*.5,P+g*.4,y-g*.35,g*.7,g*.66,g*.7,M,a()*6])};for(let S=0;S<1500&&p.length<780;S++){let y=a()*6.283,g=30+a()*68,M=Tt.x+Math.sin(y)*g,P=Tt.z+Math.cos(y)*g;Math.hypot((M+3)/47,(P+64)/25)<1||M>-56&&M<14&&P<-84||Un(M*.07,P*.07)<.44||_(M,P,1.7+a()*1.8,["#5a9446","#6ea64c","#4b8550","#86b356","#e8a3b6","#e9c78a"][Math.min(5,a()*6.6|0)%(a()<.8?4:6)])}let x=S=>{let y=new Qi(1,S),g=y.attributes.position;for(let M=0;M<g.count;M++){let P=g.getX(M),A=g.getY(M),D=g.getZ(M),z=1+(Sn(P*2.4+5+D,A*2.4+D*2.4,3)-.5)*.5;g.setXYZ(M,P*z,A*z,D*z)}return y},m=x(2),v=x(1),w=Array.from({length:8},()=>[]);for(let S of p)w[Math.floor((Math.atan2(S[0]-Tt.x,S[2]-Tt.z)/6.28319+1)*8)%8].push(S);let b=Ve(new ze,{key:"wood",vPars:"varying vec3 vP; varying vec3 vN2;",vMain:"vP = position; vN2 = mat3(instanceMatrix) * normal;",fPars:"varying vec3 vP; varying vec3 vN2;",bump:"normal = normalize((viewMatrix * vec4(normalize(vP * vec3(1., 1.3, 1.) + vec3(0., .25, 0.)), 0.)).xyz);",color:"vec4 t = texture2D(uNoise, vec2(atan(vP.x, vP.z) * .42, vP.y * .55)), t2 = texture2D(uNoise, vP.xz * 1.1 + vP.y * .7); float lf = t.g * .55 + t2.g * .45; diffuseColor.rgb *= mix(.46, 1.24, smoothstep(-.6, .9, vP.y + (lf - .5) * 2.2)) * (.74 + .52 * lf);"});for(let S of w)for(let[y,g]of[[m,S.filter(M=>Math.hypot(M[0]-Tt.x,M[2]-Tt.z)<60)],[v,S.filter(M=>Math.hypot(M[0]-Tt.x,M[2]-Tt.z)>=60)]])g.length&&o(y,b,g).computeBoundingSphere()}plants(){this.trees(),this.meadow(),this.stones()}sprig(){let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=cn(8);n.translate(128/2,128/2);for(let a=0;a<26;a++){let o=a<14?1:.5,c=a*2.4+s()*.5,l=38*o*(.75+.35*s()),h=15+s()*7,u=7.5+s()*3,f=176+o*-20+s()*74|0;n.save(),n.rotate(c),n.translate(l,0),n.rotate((s()-.5)*1.1),n.fillStyle=`rgb(${f},${f},${f})`,n.beginPath(),n.moveTo(-h,0),n.quadraticCurveTo(0,-u*1.5,h,0),n.quadraticCurveTo(0,u*1.5,-h,0),n.fill(),n.restore()}let r=new Ds(e);return r.anisotropy=4,r}trees(){let t=cn(17),e=new Ut,n=new Pe,s=new U,r=new U,a=new U(0,1,0),o=this.sprig(),c=os.map((f,d)=>[f.x,f.z,f.h*.4,["#7dbb4a","#ef9fbc","#67ab50","#f0b7c9","#8cc152"][d]]);for(let[f,d,p,_]of[[-13.5,-12,1.5,"#6fb04a"],[-14,3,1.35,"#f3cf94"],[-9.5,14,1.5,"#74b54e"],[24,-13,1.6,"#f0a4be"],[26,1,1.5,"#6cae4a"],[21,14.5,1.4,"#8fc255"],[2.5,18.6,1.4,"#efa6c0"],[13,20,1.5,"#6dad4c"],[-17,-5,1.6,"#64a44c"],[30,-8,1.7,"#78b651"],[-20,12,1.7,"#ee9dbb"],[31,10,1.7,"#6aab4b"]])c.push([f,d,p,_]);let l=Ve(new ze({map:o,alphaTest:.42,side:on,alphaToCoverage:!0}),{key:"leaf",uniforms:{uWho:this.uWho},vPars:"attribute float aIn; varying float vAo; varying vec3 vUpN;"+Sd,vMain:"vAo = aIn; vec3 at = (instanceMatrix * vec4(position, 1.)).xyz; float sw = sin(uTime * 1.7 + at.x * 1.3 + at.y * 2.1) * .5 + sin(uTime * 3.1 + at.z * 2.3) * .3; transformed += mine(instanceMatrix, vec3(sw, sw * .4, sw * .5) * .035);",fPars:"varying float vAo;",bump:"normal = normalize(vNormal);",color:"diffuseColor.rgb *= mix(vec3(.42, .50, .55), vec3(1.16, 1.12, .98), vAo);"}),h=Ve(new ze,{key:"core",color:"diffuseColor.rgb *= vec3(.40, .46, .46);"}),u=Ve(new ze({color:"#8a6244"}),{key:"bark",vPars:"varying vec3 vP;",vMain:"vP = position;",fPars:"varying vec3 vP;",color:"diffuseColor.rgb *= .62 + .75 * texture2D(uNoise, vec2(atan(vP.x, vP.z) * .35, vP.y * .12)).g;"});for(let f=0;f<3;f++){let d=c.filter((R,F)=>F%3===f),p=[[0,2.75,0,1]];for(let R=0;R<7;R++){let F=R/7*6.283+t()*.5,I=.72+t()*.3;p.push([Math.cos(F)*I,2.15+t()*.75,Math.sin(F)*I,.62+t()*.24])}p.push([.2-t()*.4,3.45,.2-t()*.4,.68]);let _=[],x=[],m=[],v=[],w=[],b=new U(0,2.55,0),S=new U,y=new U,g=new U,M=new U,P=new U;for(let[R,F,I,L]of p){let G=74*L|0;for(let B=0;B<G;B++){if(S.set(t()*2-1,t()*2-1,t()*2-1).normalize(),M.set(R,F,I).addScaledVector(S,L*(.8+t()*.26)),p.some(([$,nt,rt,yt])=>($!==R||nt!==F)&&Math.hypot(M.x-$,M.y-nt,M.z-rt)<yt*.74))continue;P.copy(M).sub(b).normalize().lerp(S,.45).normalize(),y.set(t()-.5,t()-.5,t()-.5).cross(S).normalize(),g.crossVectors(S,y);let H=(t()-.5)*.9;y.addScaledVector(S,H).normalize();let Y=.25+t()*.13,et=_.length/3,gt=Nn(de(1.5,3.7,M.y)*.65+de(-.5,.9,P.dot(this.sunDir))*.5+(t()-.5)*.22,0,1);for(let[$,nt]of[[-1,-1],[1,-1],[1,1],[-1,1]])_.push(M.x+(y.x*$+g.x*nt)*Y,M.y+(y.y*$+g.y*nt)*Y,M.z+(y.z*$+g.z*nt)*Y),x.push(P.x,P.y,P.z),m.push($*.5+.5,nt*.5+.5),v.push(gt);w.push(et,et+1,et+2,et,et+2,et+3)}}let A=new ie;A.setAttribute("position",new Et(_,3)),A.setAttribute("normal",new Et(x,3)),A.setAttribute("uv",new Et(m,2)),A.setAttribute("aIn",new Et(v,1)),A.setIndex(w);let D=this.merge(p.map(([R,F,I,L])=>{let G=new Qi(L*.8,2);return G.translate(R,F,I),G})),z=new Pn(.13,.27,2.5,9,7),V=z.attributes.position;for(let R=0;R<V.count;R++){let F=(V.getY(R)+1.25)/2.5,I=Math.atan2(V.getZ(R),V.getX(R)),L=1+Math.max(0,.22-F)*2.4*(1+.5*Math.sin(I*4+f));V.setXYZ(R,V.getX(R)*L+Math.sin(F*3+f*2)*.1,V.getY(R)+1.2,V.getZ(R)*L+Math.cos(F*2.6+f)*.07)}z.computeVertexNormals();for(let[R,F,I,L]of[[A,l,!1,!0],[D,h,!0,!0],[z,u,!0,!1]]){let G=new dn(R,F,d.length);d.forEach(([B,H,Y,et],gt)=>{G.setMatrixAt(gt,e.compose(s.set(B,Ge(B,H),H),n.setFromAxisAngle(a,gt*1.9+f),r.set(Y,Y,Y))),L&&G.setColorAt(gt,jt(et))}),G.castShadow=I,G.receiveShadow=!0,this.scene.add(G)}}}merge(t){let e=[],n=[];for(let r of t)r.index&&(r=r.toNonIndexed()),e.push(...r.attributes.position.array),n.push(...r.attributes.normal.array);let s=new ie;return s.setAttribute("position",new Et(e,3)),s.setAttribute("normal",new Et(n,3)),s}get sunDir(){return this._sd||(this._sd=new U(-.55,.62,.5).normalize())}meadow(){let t=cn(55),e="normal = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);",n=new Ut,s=new Pe,r=new U,a=new U,o=new U(0,1,0),c=R=>{let F=[],I=[],L=[],G=[];R((...Y)=>{for(let[et,gt,$,nt,rt]of Y)G.push(F.length/3),F.push(et,gt,$),I.push(nt),L.push(rt||0)});let H=new ie;return H.setAttribute("position",new Et(F,3)),H.setAttribute("normal",new Et(F.map((Y,et)=>et%3===1?1:0),3)),H.setAttribute("aT",new Et(I,1)),H.setAttribute("aTone",new Et(L,1)),H},l=(R,F,I,L,G,B,H,Y=0)=>{let et=Math.cos(L)*G,gt=Math.sin(L)*G,$=-Math.sin(L)*H,nt=Math.cos(L)*H,rt=(yt,at,Ct)=>[F+et*yt*at+$*Ct*Ct,B*Ct,I+gt*yt*at+nt*Ct*Ct,Ct,Y];R(rt(1,-1,0),rt(1,1,0),rt(.82,1,.5)),R(rt(1,-1,0),rt(.82,1,.5),rt(.82,-1,.5)),R(rt(.82,-1,.5),rt(.82,1,.5),rt(0,0,1))},h=c(R=>{for(let F=0;F<7;F++){let I=t()*6.283,L=Math.sqrt(t())*.16;l(R,Math.cos(I)*L,Math.sin(I)*L,t()*6.283,.011+t()*.007,.6+t()*.5,(t()-.5)*.7,t())}}),u=c(R=>{for(let F=0;F<8;F++){let I=t()*6.283,L=Math.sqrt(t())*.15,G=Math.cos(I)*L,B=Math.sin(I)*L,H=.78+t()*.3,Y=(t()-.5)*.16,et=(t()-.5)*.16;l(R,G,B,t()*6.283,.007,H*.72,.05);for(let gt=0;gt<2;gt++){let $=H*(.48+gt*.21),nt=$+H*.3,rt=.029-gt*.007,yt=($/H)**2,at=(nt/H)**2;for(let Ct=0;Ct<3;Ct++){let ce=Ct/3*6.283+I,Pt=ce+2.094,Qt=$+(nt-$)*.35;R([G+Y*yt,$,B+et*yt,.9,1],[G+Y*at+Math.cos(ce)*rt,Qt,B+et*at+Math.sin(ce)*rt,.95,1.3+gt*.2],[G+Y*at+Math.cos(Pt)*rt,Qt,B+et*at+Math.sin(Pt)*rt,.95,1.3+gt*.2]),R([G+Y*at+Math.cos(ce)*rt,Qt,B+et*at+Math.sin(ce)*rt,.95,1.4+gt*.2],[G+Y*at,nt,B+et*at,1,2],[G+Y*at+Math.cos(Pt)*rt,Qt,B+et*at+Math.sin(Pt)*rt,.95,1.4+gt*.2])}}}}),f=c(R=>{for(let F=0;F<5;F++){let I=t()*6.283,L=Math.sqrt(t())*.17,G=Math.cos(I)*L,B=Math.sin(I)*L,H=.8+t()*.3,Y=.04,et=H*.42,gt=H*.62;R([G-.008,0,B,0,0],[G+.008,0,B,0,0],[G,et,B,.8,0]);for(let $=0;$<3;$++){let nt=$/3*6.283+I,rt=nt+2.094,yt=[G+Math.cos(nt)*Y,gt,B+Math.sin(nt)*Y,.95,1.5],at=[G+Math.cos(rt)*Y,gt,B+Math.sin(rt)*Y,.95,1.5];R([G,et,B,.9,1],yt,at),R(yt,[G,H,B,1,2],at)}}}),d=c(R=>{for(let F=0;F<6;F++){let I=t()*6.283,L=Math.sqrt(t())*.17,G=Math.cos(I)*L,B=Math.sin(I)*L,H=t()*6.283,Y=.017,et=.62+t()*.5,gt=t(),$=(t()-.5)*.35,nt=(t()-.5)*.35;R([G-Math.cos(H)*Y,0,B-Math.sin(H)*Y,0,gt],[G+Math.cos(H)*Y,0,B+Math.sin(H)*Y,0,gt],[G+$,et,B+nt,1,gt])}}),p=c(R=>{l(R,0,0,.4,.008,.9,.04),l(R,.02,0,2,.02,.4,.2);for(let F=0;F<8;F++){let I=F/8*6.283,L=.26,G=.3,B=.9;R([0,B,0,1,1.05],[Math.cos(I-G)*L*.8,B+.06,Math.sin(I-G)*L*.8,1,1.5],[Math.cos(I)*L,B+.03,Math.sin(I)*L,1,1.7]),R([0,B,0,1,1.05],[Math.cos(I)*L,B+.03,Math.sin(I)*L,1,1.7],[Math.cos(I+G)*L*.8,B+.06,Math.sin(I+G)*L*.8,1,1.5]);let H=I+.39;R([0,B+.1,0,1,3],[Math.cos(I)*.075,B+.06,Math.sin(I)*.075,1,3],[Math.cos(H*1)*.075,B+.06,Math.sin(H)*.075,1,3])}}),_=(R,F)=>Ve(new ze({side:on}),{key:R,uniforms:{uWho:this.uWho},vPars:"attribute float aT; attribute float aTone; varying float vT; varying float vTone; varying vec3 vAt;"+Sd,vMain:"vT = aT; vTone = aTone; vec3 at = instanceMatrix[3].xyz; vAt = at; transformed += mine(instanceMatrix, blow(at, aT, "+(R==="lav"?"1.3":"1.")+"));",fPars:"varying float vT; varying float vTone; varying vec3 vAt;",bump:e,color:F}),x=_("tuft","vec3 tip = diffuseColor.rgb; diffuseColor.rgb = mix(tip * vec3(.42, .52, .40), tip * vec3(1.18, 1.14, .95), vT) * (.86 + .28 * vTone);"),m=_("lav",`diffuseColor.rgb = vTone < .5 ? mix(${Rt("#4b7a3c")}, ${Rt("#7ba65a")}, vT) : mix(${Rt("#6a4bc4")}, ${Rt("#c3a8f6")}, clamp(vTone - 1., 0., 1.)) * diffuseColor.rgb;`),v=_("daisy",`vec3 petal = diffuseColor.rgb; diffuseColor.rgb = vTone < .5 ? mix(${Rt("#3f7a30")}, ${Rt("#7fae4a")}, vT) : vTone > 2.5 ? ${Rt("#f4b52e")} : petal * mix(.72, 1.05, clamp((vTone - 1.) * 1.4, 0., 1.));`);this.patches=[];let w=(R,F,I,L,G)=>{let B=new Map;for(let H of I){let Y=Math.floor(H[0]/L)+","+Math.floor(H[1]/L);(B.get(Y)||B.set(Y,[]).get(Y)).push(H)}for(let H of B.values()){H.sort(()=>t()-.5);let Y=new dn(R,F,H.length);H.forEach(([et,gt,$,nt,rt],yt)=>{Y.setMatrixAt(yt,n.compose(r.set(et,Ge(et,gt)-.01,gt),s.setFromAxisAngle(o,t()*6.283),a.set($,nt,$))),Y.setColorAt(yt,rt)}),Y.receiveShadow=!0,Y.computeBoundingSphere(),this.scene.add(Y),this.patches.push({m:Y,all:H.length,far:G,at:Y.boundingSphere.center.clone()})}},b=jt("#6faa3e"),S=jt("#a6cf56"),y=jt("#d3d46c"),g=jt("#4f9a4a"),M=(R,F)=>{let I=Sn(R*.22,F*.22,3);return b.clone().lerp(S,de(.3,.7,I)).lerp(y,de(.58,.75,Un(R*.35+9,F*.35))*.6).lerp(g,de(.62,.8,Un(R*.18+30,F*.18+5))*.6)},P=[],A=[],D=[],z=[],V=[];for(let R=Tt.z-17;R<Tt.z+17;R+=.23)for(let F=Tt.x-17;F<Tt.x+17;F+=.23){let I=F+(t()-.5)*.23,L=R+(t()-.5)*.23;if(Math.hypot(I-Tt.x,L-Tt.z)>17||Md(I,L)>(Un(I*2,L*2)-.5)*.35||al(I,L)>.25+t()*.5)continue;let B=Px(I,L);if(t()<B*.85){t()<.55&&A.push([I,L,.9+t()*.35,.4+t()*.17,jt("#ffffff").multiplyScalar(.85+t()*.3)]);continue}let H=.15+t()*.08+Un(I*.5,L*.5)*.09;P.push([I,L,.95+t()*.35,H,M(I,L)])}for(let R=0;R<9e3&&D.length<640;R++){let F=t()*6.283,I=Math.sqrt(t())*17,L=Tt.x+Math.cos(F)*I,G=Tt.z+Math.sin(F)*I;if(Md(L,G)>-.15||al(L,G)>.2||Un(L*.55+50,G*.55)<.56)continue;let B=.26+t()*.12;D.push([L,G,B,.26+t()*.14,jt(["#ffffff","#fff6e0","#ffe27a","#ff9db4","#ff8068","#bcd0ff"][Un(L*.4,G*.4+70)*7.5%6|0])])}for(let R=0;R<9500;R++){let F=t()*6.283,I=16.8+t()**1.35*25,L=Tt.x+Math.cos(F)*I,G=Tt.z+Math.sin(F)*I,B=1.5+(I-16)*.05;Sn(L*.13+3,G*.13+8,3)>.6?V.push([L,G,B*1.1,.5+t()*.2,jt("#ffffff")]):z.push([L,G,B*1.25,.3+t()*.16,M(L,G)])}w(h,x,P,6.9,26),w(d,x,z,21,60),w(u,m,A,12,26),w(f,m,V,21,60),w(p,v,D,17,30),this.lush=1}stones(){let t={pos:[],nor:[],col:[]},e=(l,h,u,f,d=.72)=>{let p=new Qi(1,u>.2?4:1),_=p.attributes.position,x=[],m=new Ft;for(let y=0;y<_.count;y++){let g=_.getX(y),M=_.getY(y),P=_.getZ(y),A=.86+(Sn(g*1.3+f,M*1.3+P*1.1+f,3)-.4)*.75;_.setXYZ(y,g*A*u,Math.max(-.3,M)*A*u*d,P*A*u)}let v=this.weld(p),w=v.attributes.normal,b=v.attributes.position;for(let y=0;y<b.count;y++){let g=de(.55,.85,w.getY(y)+(Sn(b.getX(y)*5+f,b.getZ(y)*5,2)-.5)*.7);m.set("#a7a39b").lerp(jt("#7d7f86"),Sn(b.getX(y)*3,b.getY(y)*6+f,2)*.8).lerp(jt("#87a951"),g*.85),x.push(m.r,m.g,m.b)}v.setAttribute("color",new Et(x,3)),v.rotateY(f),v.translate(l,.02,h);let S=v.toNonIndexed();t.pos.push(...S.attributes.position.array),t.nor.push(...S.attributes.normal.array),t.col.push(...S.attributes.color.array)};Hr.forEach((l,h)=>{e(l.x,l.z,l.r*1.25,h*3.1+1,l.h/l.r*.72),e(l.x+l.r*1.15,l.z+l.r*.5,l.r*.5,h*2.3+5)});let n=cn(91);for(let l=0;l<34;l++){let h=n()*6.283,u=ke.x+Math.cos(h)*5.3,f=ke.z+Math.sin(h)*5.3,d=ke.inside(u,f);d<-.2&&d>-1.5&&e(u,f,.05+n()*.1,l)}{let l=new ie;l.setAttribute("position",new Et(t.pos,3)),l.setAttribute("normal",new Et(t.nor,3)),l.setAttribute("color",new Et(t.col,3));let h=new Kt(l,new ze({vertexColors:!0}));h.castShadow=h.receiveShadow=!0,this.scene.add(h)}let s=[];for(let l=0;l<=44;l++){let h=l/44,u=Math.sqrt(Math.max(0,1-Math.max(0,h*1.02-.02)**2.6));s.push(new Nt(Math.max(.001,.5*u*(1+.055*Math.abs(Math.sin(h*22)))),h*.86))}let r=new Ns(s,36),a=Ve(new ze({color:"#e2ac4c"}),{key:"straw",vPars:"varying vec3 vP;",vMain:"vP = position;",fPars:"varying vec3 vP;",color:"float turn = atan(vP.x, vP.z); diffuseColor.rgb *= (.70 + .55 * texture2D(uNoise, vec2(turn * 1.6 + vP.y * 3., vP.y * 1.2)).g) * (.72 + .36 * abs(sin(vP.y / .86 * 22.)));"}),o=new ze({color:"#94683f"}),c=new vn({color:"#3a2412"});for(let[l,h]of Gr.entries()){let u=h.s*(l?.95:1.25),f=new Qn,d=new Kt(r,a),p=new Kt(new Pn(.56,.56,.07,20),o),_=new Kt(new gi(.095,16),c);d.position.y=.42,p.position.y=.39,_.position.set(0,.62,.522),f.add(d,p,_);for(let x=0;x<4;x++){let m=new Kt(new Pn(.045,.055,.4,7),o);m.position.set(Math.cos(x*1.571+.78)*.4,.19,Math.sin(x*1.571+.78)*.4),f.add(m)}f.traverse(x=>{x.castShadow=x.receiveShadow=!0}),f.position.set(h.x,0,h.z),f.rotation.y=.9+l*.35,f.scale.setScalar(u),this.scene.add(f)}}weld(t){let e=t.attributes.position,n=new Map,s=[],r=[];for(let o=0;o<e.count;o++){let c=[e.getX(o),e.getY(o),e.getZ(o)].map(l=>Math.round(l*1e4)).join();n.has(c)||(n.set(c,s.length/3),s.push(e.getX(o),e.getY(o),e.getZ(o))),r.push(n.get(c))}let a=new ie;return a.setAttribute("position",new Et(s,3)),a.setIndex(r),a.computeVertexNormals(),a}bees(){this.beeShape=new Gn(.62,12,9),super.bees()}get glow(){return"float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.); outgoingLight += diffuseColor.rgb * (vec3(.13, .14, .17) + vec3(1., .93, .8) * rim * .55); "}skin(){let t=this.fine=7,e=re.w*t,n=re.h*t,s=this.skinPx=new Uint8Array(e*n*4),r=(d,p)=>Sn(d*9+3,p*9+5,2)-.5;this.faceTile=re.tiles.find(d=>d.pi===Vr.head&&d.fi===4);let a={skin:"#fbd3b0",shirt:"#2fa79c",deep:"#1f8a86",cream:"#fff1da",pants:"#5a62b8",shoe:"#e9695f",sole:"#fff1da",hair:"#5b3422",shine:"#a3663c",tie:"#f0626f"};for(let d in a){let p=parseInt(a[d].slice(1),16);a[d]=[p>>16,p>>8&255,p&255]}let o=(d,p,_)=>d.map((x,m)=>x+(p[m]-x)*_),c=.006,l=(d,p)=>de(p-c,p+c,d);this.paint=(d,p)=>{for(let _=0;_<d.nv*t;_++)for(let x=0;x<d.nu*t;x++){let[m,v]=p(zi(en[d.pi],ls[d.fi],Nn((x-t/2+.5)/((d.nu-1)*t),0,1),Nn((_-t/2+.5)/((d.nv-1)*t),0,1))),w=((d.y*t+_)*e+d.x*t+x)*4;s[w]=m[0],s[w+1]=m[1],s[w+2]=m[2],s[w+3]=v}};let h=(d,p)=>o(o(a.hair,a.shine,Nn(.35+r(Math.atan2(d[0],d[2])*1.5,d[1]*.12)*1.5,0,1)*.6),a.shine,de(.1,.02,Math.abs(d[1]-p))*.35),u={torso:d=>{let p=d[1]+.3,_=o(a.deep,a.shirt,de(0,.35,p));return _=o(_,a.cream,l(p,.075)-l(p,.115)),_=o(_,a.cream,l(p,.52)),o(_,a.cream,d[2]>0?de(.021,.015,Math.hypot(d[0],(p-.42)%.12-.02))*l(p,.2):0)},head:()=>a.skin,arm:d=>{let p=d[1]+.23,_=o(a.skin,a.shirt,l(p,.19));return o(_,a.cream,l(p,.165)-l(p,.2))},leg:d=>{let p=d[1]+.25,_=o(a.shoe,a.pants,l(p,.145));return _=o(_,a.cream,l(p,.13)-l(p,.165)),o(a.sole,_,l(p,.03))},hair:d=>h(d,.16),hairBack:d=>h(d,0),tai:d=>{let p=.27-d[1];return o(a.tie,h(d,.03),l(p,.085))}};for(let d of re.tiles)if(d!==this.faceTile){let p=en[d.pi].name,_=u[p]||u[p.slice(0,3)];this.paint(d,x=>{let m=_(x),v=1+r(x[0]+x[2],x[1])*.05;return[[Nn(m[0]*v,0,255),Nn(m[1]*v,0,255),Nn(m[2]*v,0,255)],255]})}this.K=a,this.face("calm");let f=this.skinTex=new un(s,e,n);return f.colorSpace=Be,f.magFilter=f.minFilter=ye,f.needsUpdate=!0,f}face(t){if(this.mood===t)return;this.mood=t;let e=this.K,n=(d,p,_)=>d.map((x,m)=>x+(p[m]-x)*_),s=(d,p)=>de(p+.004,p-.004,d),r=[58,34,34],a=[126,74,44],o=[255,255,255],c=[186,66,72],l=[246,134,134],h=[246,150,136],u=t==="oh"?1.12:1,f=(d,p,_,x,m,v,w,b)=>{let S=Math.atan2(p-x,d-_);return S>w&&S<b?s(Math.abs(Math.hypot(d-_,p-x)-m),v):0};this.paint(this.faceTile,([d,p])=>{let _=n(e.skin,[255,226,200],de(-.2,.25,p)*.25),x=255,m=Math.abs(d),v=Math.sign(d)||1;if(_=n(_,h,de(.085,.02,Math.hypot((m-.225)*.85,p+.135))*.62),t==="shut")_=n(_,r,f(m,p,.14,-.045,.058,.009,.35,2.8));else{let w=(m-.14)/(.052*u),b=(p+.035)/(.078*u),S=Math.hypot(w,b)*.06,y=s(S,.06);if(y>0){let g=n(r,a,de(.2,-.9,b));g=n(g,o,s(Math.hypot(d-v*.14+.018,p+.004),.019)),g=n(g,o,s(Math.hypot(d-v*.14-.018,p+.068),.009)*.85),_=n(_,g,y),y>.5&&(x=0)}_=n(_,r,f(m,p,.143,-.04,.083*u,.0075,.45,2.45))}if(_=n(_,e.hair,f(m,p,.145,t==="oh"?.055:.03,.075,.006,1,2.1)*.75),t==="oh"){let w=Math.hypot(d/.034,(p+.175)/.042)*.04;_=n(_,c,s(w,.04)),_=n(_,l,s(w,.04)*de(-.18,-.205,p))}else if(t==="happy"){let w=Math.hypot(d,p+.135);p<-.135&&(_=n(_,c,s(w,.062)),_=n(_,l,s(w,.062)*de(-.165,-.185,p)))}else _=n(_,c,f(d,p,0,-.105,.058,.0065,-2.55,-.6));return[_,x]}),this.skinTex&&(this.skinTex.needsUpdate=!0)}boxFor(t,e){let n=[],s=[],r=[],a=[],o=[],c=this.fine,l=new U,h=new U;for(let p of re.tiles)if(p.pi===e){let _=ls[p.fi],x=Math.max(8,Math.round(p.nu*1.3)),m=Math.max(8,Math.round(p.nv*1.3)),v=n.length/3,w=.004;for(let b=0;b<=m;b++)for(let S=0;S<=x;S++){let y=S/x,g=b/m,M=zi(t,_,y,g),P=zi(t,_,Math.max(0,y-w),g),A=zi(t,_,Math.min(1,y+w),g),D=zi(t,_,y,Math.max(0,g-w)),z=zi(t,_,y,Math.min(1,g+w));l.set(A[0]-P[0],A[1]-P[1],A[2]-P[2]),h.set(z[0]-D[0],z[1]-D[1],z[2]-D[2]),l.crossVectors(h,l).normalize(),n.push(...M),s.push(l.x,l.y,l.z),r.push((p.x+(.5+y*(p.nu-1)))/re.w,(p.y+(.5+g*(p.nv-1)))/re.h),a.push((p.x+.5+y*(p.nu-1))/re.w,(p.y+.5+g*(p.nv-1))/re.h)}for(let b=0;b<m;b++)for(let S=0;S<x;S++){let y=v+b*(x+1)+S,g=y+x+1;o.push(y,g,y+1,g,g+1,y+1)}}let u=new Map,f=p=>Math.round(n[p]*2e3)+","+Math.round(n[p+1]*2e3)+","+Math.round(n[p+2]*2e3);for(let p=0;p<n.length;p+=3){let _=f(p),x=u.get(_)||u.set(_,[0,0,0]).get(_);for(let m=0;m<3;m++)x[m]+=s[p+m]}for(let p=0;p<n.length;p+=3){let _=u.get(f(p)),x=Math.hypot(..._)||1;for(let m=0;m<3;m++)s[p+m]=_[m]/x}let d=new ie;return d.setAttribute("position",new Et(n,3)),d.setAttribute("normal",new Et(s,3)),d.setAttribute("uv",new Et(r,2)),d.setAttribute("aCoat",new Et(a,2)),d.setIndex(o),d}lighten(){return this.lush<.5?!1:(this.lush*=.72,!0)}draw(t,e){let n=this.sim.p,s=this.sim.time;this.uWho.value.set(n.x,n.y,n.z);for(let r of this.patches){let a=Math.hypot(r.at.x-e.pos.x,r.at.z-e.pos.z);r.m.count=Math.ceil(r.all*this.lush*Nn(1.25-a/r.far,.3,1))}for(let r of this.balloons){let{y:a,x:o,n:c}=r.userData;r.position.y=a+Math.sin(s*.25+c*2)*.7,r.position.x=o+Math.sin(s*.03+c)*5,r.rotation.y=s*.03+c}super.draw(t,e)}};var qt,yi,cl,hl,Gi={},Jc=!1,xe=(i,t)=>i+Math.random()*(t-i);function qs(){if(!qt){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}qt=new i;let t=qt.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,t.connect(qt.destination),yi=qt.createGain(),yi.gain.value=Jc?0:.9,yi.connect(t),cl=qt.createBuffer(1,qt.sampleRate*2,qt.sampleRate);let e=cl.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;hl=qt.createBuffer(1,qt.sampleRate*2,qt.sampleRate);let n=hl.getChannelData(0);for(let s=0;s<n.length;s++)n[s]*=0;for(let s=0;s<5200;s++){let r=Math.random()*(n.length-60)|0,a=Math.random()**3*(Math.random()<.5?-1:1),o=8+Math.random()*40|0;for(let c=0;c<o;c++)n[r+c]+=a*Math.exp(-c/(o*.3))*(Math.random()*2-1)}Gi.wind=ll("lowpass",420,.4),Gi.honey=ll("bandpass",210,1.6),Gi.sand=ll("bandpass",2600,.5,!0),Gi.water=ll("bandpass",900,.6),Gi.wind.gain.value=.02}qt.state!=="running"&&qt.resume().catch(()=>{})}function Ed(i){Jc=i,yi&&yi.gain.setTargetAtTime(i?0:.9,qt.currentTime,.03)}function wd(i){qt&&(i?qt.suspend():qt.resume()).catch(()=>{})}function ll(i,t,e,n){let s=qt.createBufferSource(),r=qt.createBiquadFilter(),a=qt.createGain();return s.buffer=n?hl:cl,s.loop=!0,r.type=i,r.frequency.value=t,r.Q.value=e,a.gain.value=0,s.connect(r).connect(a).connect(yi),s.start(0,Math.random()),a.filter=r,Object.assign(a,{f:r})}var Hi=(i,t,e,n,s=0,r=.6)=>We("bandpass",i,t,e,n,r,s,!0);function We(i,t,e,n,s,r=1,a=0,o){let c=qt.currentTime+a,l=qt.createBufferSource(),h=qt.createBiquadFilter(),u=qt.createGain();l.buffer=o?hl:cl,h.type=i,h.Q.value=r,h.frequency.setValueAtTime(t,c),h.frequency.exponentialRampToValueAtTime(e,c+n),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(s,c+Math.min(.02,n*.2)),u.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h).connect(u).connect(yi),l.start(c,Math.random()*1.5,n+.05)}function $e(i,t,e,n,s,r=0,a){let o=qt.currentTime+r,c=qt.createOscillator(),l=qt.createGain();c.type=i,c.frequency.setValueAtTime(t,o),c.frequency.exponentialRampToValueAtTime(e,o+(a||n)),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(s,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),c.connect(l).connect(yi),c.start(o),c.stop(o+n+.05)}var Xs=(i,t,e)=>$e("sine",i,i*xe(1.7,2.3),.07,e,t),Zc={heave(i){let t=1-.45*i.deep;if(i.kind==="sand"){Hi(1500,3400,.26,1.5),We("lowpass",700,220,.16,.3,1,.02),$e("sine",78*t,130*t,.15,.35);return}We("bandpass",210*t,640*t,.24,.55,6),We("lowpass",420,130,.2,.3,1,.06),$e("sine",70*t,150*t,.24,.55);for(let e=0;e<3;e++)Xs(xe(170,330)*t,.07+e*xe(.04,.08),.12)},pop(i){if(i.kind==="sand"){$e("sine",150,420,.11,.55,0,.07),Hi(1800,4200,.5,1.4,.02),Hi(3e3,1600,.5,.8,.3);return}$e("sine",150,700,.15,.8,0,.08),We("bandpass",420,1500,.11,.5,3);for(let t=0;t<5;t++)$e("sine",xe(300,420)+t*60,xe(140,200),.09,.09,.12+t*.06)},plunge(i){let t=Math.min(1,i.speed/7);if(i.kind==="sand"){Hi(3600,1300,.3+.4*t,.5+1.7*t),We("lowpass",1100,200,.2+.15*t,.12+.5*t),t>.35&&($e("sine",120,50,.2,.6*t),Hi(2600,1500,.6,.6*t,.3));return}if(We("lowpass",900,130,.3+.35*t,.2+.75*t),t>.35){$e("sine",115,40,.38,.75*t);for(let e=0;e<4;e++)Xs(xe(110,230),.22+e*xe(.07,.13),.12)}},wade(i){if(i.kind==="sand"){Hi(1700,2800,.34,.9);return}We("bandpass",xe(200,280),420,.26,.24,4),Math.random()<.6&&Xs(xe(140,240),.1,.09)},bubble(i){if(i.kind==="sand"){Hi(1400,2600,.16,.9),$e("sine",xe(110,150),xe(210,280),.09,.25);return}$e("sine",xe(95,150),xe(260,380),.14,.38),We("bandpass",380,800,.06,.12,3,.1)},drip(){Math.random()<.5&&Xs(xe(380,620),0,.03)},burp(i){let t=qt.currentTime,e=qt.createOscillator(),n=qt.createOscillator(),s=qt.createGain(),r=qt.createBiquadFilter(),a=qt.createGain();e.type="sawtooth",e.frequency.setValueAtTime(74,t),e.frequency.linearRampToValueAtTime(118,t+.16),e.frequency.linearRampToValueAtTime(68,t+.6),n.frequency.value=27,s.gain.value=16,n.connect(s).connect(e.frequency),r.type="lowpass",r.frequency.setValueAtTime(340,t),r.frequency.linearRampToValueAtTime(860,t+.2),r.frequency.linearRampToValueAtTime(260,t+.6),r.Q.value=5,a.gain.setValueAtTime(1e-4,t),a.gain.linearRampToValueAtTime(.5,t+.04),a.gain.setValueAtTime(.5,t+.4),a.gain.exponentialRampToValueAtTime(1e-4,t+.62),e.connect(r).connect(a).connect(yi),e.start(t),n.start(t),e.stop(t+.7),n.stop(t+.7),Zc.pop(i),$e("sine",260,900,.5,.16,.05),We("bandpass",700,2400,.6,.2,1,.02)},splash(i){let t=Math.min(1,i.speed/7);We("bandpass",2600,700,.35+.35*t,.7*t,.7),We("highpass",3e3,5200,.6,.16*t,1,.08),$e("sine",190,70,.2,.4*t);for(let e=0;e<5;e++)Xs(xe(420,950),.15+e*xe(.04,.09),.07)},stroke(){We("bandpass",1300,2600,.28,.35,.8);for(let i=0;i<3;i++)Xs(xe(500,900),.1+i*.06,.06)},jump(i){$e("triangle",230,430,.12,.16),i.wet&&We("bandpass",1500,2500,.18,.2,1)},land(i){$e("sine",120,55,.12,Math.min(.5,i.speed*.06)),We("lowpass",900,250,.1,.22)},step(i){i.honey&&(We("bandpass",xe(900,1300),2100,.07,.12,4,.04),$e("sine",180,320,.05,.05,.05)),i.wet?We("bandpass",1400,2300,.12,.16,1):i.sandy?Hi(2600,1500,.12,.6):We("bandpass",xe(700,900),480,.07,.13,1)},clean(){[784,988,1175,1568].forEach((i,t)=>$e("sine",i,i*1.002,.55,.13,t*.085))}};function Td(i){qt&&qt.state==="running"&&!Jc&&Zc[i.type]&&Zc[i.type](i)}var bd=3;function Ad(i,t){if(!qt||qt.state!=="running")return;let e=t.p,n=qt.currentTime,s=(o,c)=>o.gain.setTargetAtTime(c,n,.12),r=Math.hypot(e.vx,e.vz),a=.035+Math.min(.1,Math.abs(e.vy)*.12+r*.08);if(s(Gi.honey,e.kind==="honey"?a:0),s(Gi.sand,e.kind==="sand"?a*3.2:Math.min(.12,t.coat.sandy*r*.05)),s(Gi.water,e.water>.1?.03+Math.min(.12,r*.04+(t.washing||0)*14):.006),(bd-=i)<0){bd=xe(4,11);let o=xe(2300,3400),c=2+(Math.random()*3|0);for(let l=0;l<c;l++)$e("sine",o*xe(.94,1.06),o*xe(1.05,1.3),.08,.014,l*xe(.1,.15))}}var bi=i=>document.getElementById(i),hs=(i,t,e)=>Math.min(e,Math.max(t,i)),xl={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,t)=>{try{localStorage.setItem(i,t)}catch{}}},Cd=new URLSearchParams(location.search),Kc=i=>{let[t,e]=i.split(".");return e?[ge[t],e]:[ge,t]},Pd=Gc.flatMap(([,i])=>i.map(([t])=>t));if(Cd.has("tune"))try{let i=JSON.parse(xl.get("quicksandTune2")||"{}");for(let t of Pd)if(typeof i[t]=="number"){let[e,n]=Kc(t);e[n]=i[t]}}catch{}var Mi=new nl,$n=new(ln?ol:Ws)(bi("c"),Mi),kt={yaw:Gs.yaw,pitch:ln?.27:.4,dist:6.4,pos:new U,at:new U(Mi.p.x,1.1,Mi.p.z),near:6.4,touched:9},le={id:null,x0:0,y0:0,x:0,y:0},cs=new Map,_l=new Set,Xr=!1,$s=!1,Wr=0,pl=()=>hs(Math.min(innerWidth,innerHeight)*.085,44,78),Yr=()=>{let i=bi("stick"),t=bi("knob"),e=pl();if(i.style.width=i.style.height=e*2+"px",le.id===null){i.classList.remove("on"),i.style.left=i.style.top="",t.style.transform="";return}i.classList.add("on"),i.style.left=le.x0-e+"px",i.style.top=le.y0-e+"px",t.style.transform=`translate(${le.x*e}px,${le.y*e}px)`},qr=bi("touch");qr.addEventListener("pointerdown",i=>{qs();try{qr.setPointerCapture(i.pointerId)}catch{}i.pointerType!=="mouse"&&le.id===null&&i.clientX<innerWidth*.45&&i.clientY>innerHeight*.25?(le.id=i.pointerId,le.x0=hs(i.clientX,pl()+6,innerWidth),le.y0=hs(i.clientY,0,innerHeight-pl()-6),le.x=le.y=0,Id(i)):(cs.set(i.pointerId,[i.clientX,i.clientY]),Wr=0)});function Id(i){let t=pl(),e=(i.clientX-le.x0)/t,n=(i.clientY-le.y0)/t,s=Math.hypot(e,n);s>1&&(le.x0+=(e-e/s)*t*.25,le.y0+=(n-n/s)*t*.25,e/=s,n/=s),le.x=e,le.y=n,Yr()}qr.addEventListener("pointermove",i=>{if(i.pointerId===le.id)return Id(i);let t=cs.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(cs.set(i.pointerId,[i.clientX,i.clientY]),cs.size>=2){let[r,a]=[...cs.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);Wr&&(kt.dist=hs(kt.dist*Wr/o,3,11)),Wr=o;return}let s=3.6/Math.min(innerWidth,innerHeight);kt.yaw-=e*s,kt.pitch=hs(kt.pitch+n*s*.7,.08,1.25),kt.touched=0});var Lx=i=>{i.pointerId===le.id&&(le.id=null,le.x=le.y=0,Yr()),cs.delete(i.pointerId),Wr=0};for(let i of["pointerup","pointercancel","lostpointercapture"])qr.addEventListener(i,Lx);qr.addEventListener("wheel",i=>{kt.dist=hs(kt.dist*Math.exp(i.deltaY*.001),3,11)},{passive:!0});var Si=bi("jump"),ml=new Set;Si.addEventListener("pointerdown",i=>{i.preventDefault(),qs();try{Si.setPointerCapture(i.pointerId)}catch{}ml.add(i.pointerId),Xr=$s=!0,Si.classList.add("on")});var Dx=i=>{ml.delete(i.pointerId),ml.size||($s=!1,Si.classList.remove("on"))};for(let i of["pointerup","pointercancel","lostpointercapture"])Si.addEventListener(i,Dx);var Qc=bi("sound"),Ys=xl.get("quicksandQuiet")==="1",Ld=()=>{Qc.classList.toggle("off",Ys),Qc.setAttribute("aria-pressed",String(!Ys)),Ed(Ys)};Ld();Qc.addEventListener("click",()=>{Ys=!Ys,xl.set("quicksandQuiet",Ys?"1":"0"),qs(),Ld()});var jc={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",i=>{i.target.tagName==="INPUT"&&i.code!=="Space"||(qs(),i.code==="Space"?(i.preventDefault(),i.repeat||(Xr=$s=!0,Si.classList.add("on"))):jc[i.code]&&(i.preventDefault(),_l.add(i.code)))});addEventListener("keyup",i=>{i.code==="Space"&&($s=!1,Si.classList.remove("on")),_l.delete(i.code)});var Dd=()=>{_l.clear(),ml.clear(),$s=Xr=!1,le.id=null,le.x=le.y=0,cs.clear(),Yr(),Si.classList.remove("on")};addEventListener("blur",Dd);for(let i of["gesturestart","gesturechange","dblclick","contextmenu","selectstart"])document.addEventListener(i,t=>t.preventDefault());document.addEventListener("touchmove",i=>{(!i.target.closest||!i.target.closest("#tune"))&&i.preventDefault()},{passive:!1});document.addEventListener("touchend",i=>{(!i.target.closest||!i.target.closest("#sound,#tune"))&&i.preventDefault(),qs()},{passive:!1});var th=document.createElement("div");th.style.cssText="position:fixed;top:0;left:0;width:0;height:100lvh;visibility:hidden;pointer-events:none";document.body.append(th);var Nd=()=>{let i=Math.max(innerHeight,th.offsetHeight);$n.resize(innerWidth,i),bi("c").style.height=i+"px",Yr()},ul=new U,Rd="";function Nx(){ul.set(0,-1,.5).unproject($n.camera).sub(kt.pos);let i=-kt.pos.y/Math.min(-.01,ul.y),t=kt.pos.x+ul.x*i,e=kt.pos.z+ul.z*i,n=Dn(t,e),s=n?{honey:"#cf8a22",sand:"#d9b476"}[n.kind]:Ae(t,e)>0?"#7cc4c8":Yn[1].inside(t,e)>-1.2||Ae(t,e)>-.6?"#ddcaa0":Yn[0].inside(t,e)>-1?"#cf9440":"#74ad47";s!==Rd&&(Rd=s,document.documentElement.style.backgroundColor=document.body.style.backgroundColor=s)}setInterval(Nx,250);for(let i of[0,150,500,1200])setTimeout(()=>Nd(),i);var dl=new U,Vi=new U;function Ud(i){let t=Mi.p,e=Math.hypot(t.vx,t.vz);if(kt.touched+=i,kt.touched>1.4&&e>.7){let h=Math.atan2(t.vx,t.vz)-kt.yaw;kt.yaw+=Math.sin(h)*i*.75*Math.min(1,e/3)}let n=Math.max(t.y+Mi.lag+1.12,.42),s=1-Math.exp(-10*i);dl.set(t.x,n,t.z),kt.at.x+=(dl.x-kt.at.x)*(1-Math.exp(-14*i)),kt.at.z+=(dl.z-kt.at.z)*(1-Math.exp(-14*i)),kt.at.y+=(dl.y-kt.at.y)*s;let r=Math.cos(kt.pitch),a=-Math.sin(kt.yaw)*r,o=Math.sin(kt.pitch),c=-Math.cos(kt.yaw)*r,l=.8;for(;l<kt.dist&&(Vi.set(kt.at.x+a*l,kt.at.y+o*l,kt.at.z+c*l),!(Vi.y<Math.max(0,Ge(Vi.x,Vi.z))+.35||os.some(h=>Math.abs(Vi.x-h.x)<1.25*h.s&&Math.abs(Vi.z-h.z)<1.25*h.s&&Vi.y>h.h-1.1*h.s&&Vi.y<h.h+1.7*h.s)));l+=.2);l=Math.min(kt.dist,l),kt.near+=(l-kt.near)*(1-Math.exp(-(l<kt.near?18:4)*i)),kt.pos.set(kt.at.x+a*kt.near,kt.at.y+o*kt.near,kt.at.z+c*kt.near)}function Ux(){let i=le.x,t=le.y;Math.hypot(i,t)<.16&&(i=t=0);for(let a of _l)i+=jc[a][0],t+=jc[a][1];let n=Math.sin(kt.yaw),s=Math.cos(kt.yaw),r={x:-t*n-i*s,z:-t*s+i*n,jump:Xr,held:$s};return Xr=!1,r}var Ze={t:0,n:0,skip:90,full:$n.scale,first:0,off:!1};function Fx(i){if(Ze.off)return;if(Ze.skip>0){Ze.skip--;return}if(Ze.t+=i,++Ze.n<75)return;let t=Ze.t/Ze.n;if(Ze.t=Ze.n=0,t<=21)return;let e=n=>{$n.scale=n,Nd(),Ze.skip=40};if(Ze.first||(Ze.first=t),$n.lighten&&$n.lighten()){Ze.skip=40;return}$n.scale>.95?e(Math.max(.95,$n.scale*.82)):(Ze.off=!0,t>Ze.first*.9&&e(Ze.full))}var gl=0,fl=0;function Fd(i){requestAnimationFrame(Fd);let t=i-gl;if(gl=i,document.hidden)return;let e=hs(t/1e3,.001,.05);t<200&&Fx(t),Od(e),$n.draw(e,kt)}function Od(i){let t=i>.022222222222222223?2:1,e=Ux();for(let n=0;n<t;n++){for(let s of Mi.step(i/t,e))$n.happened(s),Td(s),(s.type==="heave"||s.type==="pop")&&(fl=0);e.jump=!1}fl=Mi.p.goo>.5?fl+i:0,Si.classList.toggle("hint",fl>2.2),Ad(i,Mi),Ud(i)}document.addEventListener("visibilitychange",()=>{wd(document.hidden),Dd(),gl=performance.now(),Ze.skip=90});Cd.has("tune")&&Ox();function Ox(){let i=bi("tune");i.hidden=!1;let t=()=>Object.fromEntries(Pd.map(s=>{let[r,a]=Kc(s);return[s,r[a]]}));for(let[s,r]of Gc){let a=document.createElement("details"),o=document.createElement("summary");o.textContent=s,a.open=s!=="\u5176\u4ED6",a.append(o),i.append(a);for(let[c,l,h,u,f]of r){let[d,p]=Kc(c),_=document.createElement("label"),x=document.createElement("span"),m=document.createElement("input"),v=document.createElement("b");x.textContent=f,Object.assign(m,{type:"range",min:l,max:h,step:u}),m.value=d[p],v.textContent=d[p],m.oninput=()=>{d[p]=+m.value,v.textContent=m.value,xl.set("quicksandTune2",JSON.stringify(t()))},_.append(x,m,v),a.append(_)}}let e=document.createElement("button");e.textContent="\u590D\u5236\u8FD9\u4E9B\u6570\u5B57",e.onclick=async()=>{let s=Object.entries(t()).map(([r,a])=>`${r}: ${a}`).join(", ");try{await navigator.clipboard.writeText(s),e.textContent="\u590D\u5236\u597D\u4E86"}catch{prompt("",s)}setTimeout(()=>{e.textContent="\u590D\u5236\u8FD9\u4E9B\u6570\u5B57"},1500)};let n=document.createElement("button");n.textContent="\u6062\u590D\u539F\u6837",n.onclick=()=>{try{localStorage.removeItem("quicksandTune2")}catch{}location.reload()},i.append(e,n)}bi("c").addEventListener("webglcontextrestored",()=>location.reload());window.game={sim:Mi,look:$n,cam:kt,advance:Od,T:ge};Yr();Ud(1);requestAnimationFrame(i=>{gl=i,Fd(i)});document.body.classList.add("ready");"serviceWorker"in navigator&&location.protocol==="https:"&&navigator.serviceWorker.register("sw.js").catch(()=>{});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
